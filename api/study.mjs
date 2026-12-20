import { Pool } from "pg";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { Readable } from "node:stream";

const ORIGIN = "https://study-atelier-anime.vercel.app";
const BASE_URL = process.env.NEON_AUTH_BASE_URL;
const JWKS_URL = process.env.NEON_AUTH_JWKS_URL;
if (!process.env.DATABASE_URL || !BASE_URL || !JWKS_URL) throw new Error("Missing Neon runtime configuration.");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 3,
  idleTimeoutMillis: 10000,
  connectionTimeoutMillis: 5000
});
const jwks = createRemoteJWKSet(new URL(JWKS_URL));
const answerKey = JSON.parse(process.env.STUDY_QUESTION_KEYS || "{}");
if (!answerKey.questions || typeof answerKey.questions !== "object") throw new Error("Missing server-side question key.");
const SUBJECTS = new Set(["all","math","literature","english","science","history","geography","technology","civics"]);
const MODES = new Set(["all","mixed","mcq","tf","short","literature-paper","lesson-practice"]);
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const RESERVED = new Set(["admin","administrator","moderator","teacher","system","support","studyatelier","study_atelier"]);
const CORS = {
  "access-control-allow-origin": ORIGIN,
  "access-control-allow-methods": "GET,POST,DELETE,OPTIONS",
  "access-control-allow-headers": "Authorization,Content-Type",
  "access-control-max-age": "86400",
  "vary": "Origin"
};

function json(data,status=200,extra={}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...CORS, "content-type":"application/json; charset=utf-8", "cache-control":"no-store", ...extra }
  });
}
function fail(message,status=400) { return json({error:message},status); }
function bearer(request) {
  const match=/^Bearer\s+(.+)$/i.exec(request.headers.get("authorization")||"");
  return match ? match[1] : null;
}
async function readBody(request) {
  const length=Number(request.headers.get("content-length")||0);
  if(length>64000) throw Object.assign(new Error("Payload quá lớn."),{status:413});
  try { return await request.json(); }
  catch { throw Object.assign(new Error("JSON không hợp lệ."),{status:400}); }
}
async function authUser(request,required=true) {
  const token=bearer(request);
  if(!token) {
    if(!required) return null;
    throw Object.assign(new Error("Đăng nhập để sử dụng tính năng này."),{status:401});
  }
  try {
    const verified=await jwtVerify(token,jwks,{issuer:BASE_URL});
    const id=String(verified.payload.sub||"");
    if(!UUID.test(id)) throw new Error("Invalid subject.");
    const result=await pool.query(
      'SELECT id, "emailVerified", banned FROM neon_auth."user" WHERE id=$1 LIMIT 1',
      [id]
    );
    const user=result.rows[0];
    if(!user || user.banned===true || user.emailVerified!==true) {
      throw Object.assign(new Error("Tài khoản chưa xác minh email hoặc đã bị khóa."),{status:403});
    }
    return {id};
  } catch(error) {
    if(error.status) throw error;
    throw Object.assign(new Error("Phiên đăng nhập không hợp lệ hoặc đã hết hạn."),{status:401});
  }
}
async function profileFor(userId) {
  const result=await pool.query(
    "SELECT user_id,nickname,community_suspended,leaderboard_opt_in,created_at FROM public.study_profiles WHERE user_id=$1",
    [userId]
  );
  return result.rows[0]||null;
}
function nicknameValue(value) {
  if(typeof value!=="string") return null;
  const valueTrimmed=value.trim();
  if(!/^[A-Za-z0-9_]{3,18}$/.test(valueTrimmed) || RESERVED.has(valueTrimmed.toLowerCase())) return null;
  return valueTrimmed;
}
function publicText(value,max) {
  if(typeof value!=="string") return null;
  const text=value.trim().replace(/\s+/g," ");
  if(!text || text.length>max) return null;
  if(/(https?:\/\/|www\.|[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}|@[A-Za-z0-9_]{2,})/i.test(text)) return null;
  if(text.replace(/\D/g,"").length>=9) return null;
  return text;
}
async function requireProfile(userId) {
  const profile=await profileFor(userId);
  if(!profile) throw Object.assign(new Error("Hãy tạo nickname trước khi dùng tính năng này."),{status:409});
  if(profile.community_suspended) throw Object.assign(new Error("Tài khoản tạm khóa tính năng cộng đồng."),{status:403});
  return profile;
}
async function dailyLimit(userId,table,maximum,interval) {
  if(!["study_attempts","study_posts","study_comments"].includes(table)) throw new Error("Invalid table.");
  const result=await pool.query(
    "SELECT count(*)::int AS n FROM public."+table+" WHERE user_id=$1 AND created_at>=now()-$2::interval",
    [userId,interval]
  );
  if(Number(result.rows[0]?.n||0)>=maximum) throw Object.assign(new Error("Bạn đã đạt giới hạn thao tác trong khoảng thời gian này."),{status:429});
}
async function loadFeed(viewerId) {
  const blockClause=viewerId
    ? "AND NOT EXISTS (SELECT 1 FROM public.study_user_blocks b WHERE (b.user_id=$1 AND b.blocked_user_id=p.user_id) OR (b.user_id=p.user_id AND b.blocked_user_id=$1))"
    : "";
  const likedByMe=viewerId
    ? "(SELECT count(*)::int FROM public.study_post_reactions r WHERE r.post_id=p.id AND r.user_id=$1 AND r.reaction='like')"
    : "0";
  const result=await pool.query(
    "SELECT p.id,p.body,p.created_at,pr.nickname,"+
    "(SELECT count(*)::int FROM public.study_post_reactions r WHERE r.post_id=p.id AND r.reaction='like') AS likes,"+
    "(SELECT count(*)::int FROM public.study_comments c WHERE c.post_id=p.id AND c.status='visible') AS comments,"+
    likedByMe+" AS liked_by_me "+
    "FROM public.study_posts p JOIN public.study_profiles pr ON pr.user_id=p.user_id "+
    "WHERE p.status='visible' AND pr.community_suspended=false "+blockClause+
    " ORDER BY p.created_at DESC LIMIT 40",
    viewerId?[viewerId]:[]
  );
  return result.rows;
}
async function getLeaderboard(url,viewerId) {
  const subject=url.searchParams.get("subject")||"all";
  const mode=url.searchParams.get("mode")||"all";
  const period=url.searchParams.get("period")||"all";
  if(!SUBJECTS.has(subject)||!MODES.has(mode)||!["week","month","all"].includes(period)) {
    throw Object.assign(new Error("Bộ lọc bảng xếp hạng không hợp lệ."),{status:400});
  }
  const values=[];
  const where=["p.leaderboard_opt_in=true","p.community_suspended=false","a.verified_objective=true"];
  if(subject!=="all") {
    values.push(subject);
    where.push("a.subject=$"+values.length);
  }
  if(mode!=="all") {
    values.push(mode);
    where.push("a.exam_mode=$"+values.length);
  }
  if(period==="week") where.push("a.created_at>=now()-interval '7 days'");
  if(period==="month") where.push("a.created_at>=now()-interval '30 days'");
  const viewerExpr=viewerId?"user_id=$"+(values.length+1):"false";
  const sql=
    "WITH best AS ("+
      "SELECT DISTINCT ON (a.user_id) a.user_id,pr.nickname,a.score,a.correct_count,a.total_count,a.duration_seconds,a.created_at "+
      "FROM public.study_attempts a JOIN public.study_profiles p ON p.user_id=a.user_id "+
      "JOIN public.study_profiles pr ON pr.user_id=a.user_id "+
      "WHERE "+where.join(" AND ")+
      " ORDER BY a.user_id,a.score DESC,a.duration_seconds ASC,a.created_at ASC"+
    "), ranked AS ("+
      "SELECT row_number() OVER (ORDER BY score DESC,duration_seconds ASC,created_at ASC)::int AS rank,"+
      "user_id,nickname,score,correct_count,total_count,duration_seconds,created_at FROM best"+
    ") SELECT rank,nickname,score::float8,correct_count,total_count,duration_seconds,created_at,"+
       viewerExpr+" AS is_you FROM ranked ORDER BY rank LIMIT 50";
  if(viewerId) values.push(viewerId);
  const result=await pool.query(sql,values);
  return {subject,mode,period,rows:result.rows};
}
async function saveAttempt(userId,data) {
  await profileFor(userId).then(profile=>{
    if(!profile) throw Object.assign(new Error("Hãy tạo nickname trước khi lưu điểm."),{status:409});
  });
  const subject=String(data?.subject||"");
  const mode=String(data?.mode||"");
  const duration=Number(data?.durationSeconds);
  const responses=data?.responses;
  if(!SUBJECTS.has(subject)||!MODES.has(mode)||!Array.isArray(responses)||responses.length<1||responses.length>140) {
    throw Object.assign(new Error("Bài thi gửi lên không hợp lệ."),{status:400});
  }
  if(!Number.isInteger(duration)||duration<0||duration>14400) {
    throw Object.assign(new Error("Thời lượng bài thi không hợp lệ."),{status:400});
  }
  await dailyLimit(userId,"study_attempts",60,"1 day");
  const recent=await pool.query(
    "SELECT count(*)::int AS n FROM public.study_attempts WHERE user_id=$1 AND created_at>=now()-interval '15 seconds'",
    [userId]
  );
  if(Number(recent.rows[0]?.n||0)>0) throw Object.assign(new Error("Hãy đợi một chút trước khi lưu lượt thi tiếp theo."),{status:429});
  const seen=new Set();
  let correct=0,total=0,objectiveQuestions=0;
  for(const item of responses) {
    if(!item||typeof item.id!=="string"||seen.has(item.id)) throw Object.assign(new Error("Câu hỏi trùng hoặc dữ liệu bài thi sai."),{status:400});
    seen.add(item.id);
    const key=answerKey.questions[item.id];
    if(!key||!["mcq","tf"].includes(key.type)||item.type!==key.type) throw Object.assign(new Error("Câu hỏi không thuộc ngân hàng đã phát hành."),{status:400});
    if(subject!=="all"&&key.subject!==subject) throw Object.assign(new Error("Câu hỏi không đúng môn thi đã chọn."),{status:400});
    if(item.subject&&item.subject!==key.subject) throw Object.assign(new Error("Dữ liệu môn học không khớp."),{status:400});
    objectiveQuestions++;
    if(key.type==="mcq") {
      total++;
      if(typeof item.selected==="string"&&item.selected===key.answer) correct++;
    } else {
      if(!Array.isArray(item.selected)||item.selected.length!==key.answers.length||item.selected.some(v=>typeof v!=="boolean")) {
        throw Object.assign(new Error("Dữ liệu đúng/sai không hợp lệ."),{status:400});
      }
      total+=key.answers.length;
      for(let i=0;i<key.answers.length;i++) if(item.selected[i]===key.answers[i]) correct++;
    }
  }
  if(!objectiveQuestions||!total) throw Object.assign(new Error("Đề chỉ có tự luận không được đưa vào bảng xếp hạng tự chấm."),{status:422});
  const score=Math.round(correct/total*1000)/100;
  const insert=await pool.query(
    "INSERT INTO public.study_attempts(user_id,subject,exam_mode,score,max_score,correct_count,total_count,duration_seconds,verified_objective) "+
    "VALUES($1,$2,$3,$4,10,$5,$6,$7,true) "+
    "RETURNING id,subject,exam_mode,score::float8,correct_count,total_count,duration_seconds,created_at",
    [userId,subject,mode,score,correct,total,duration]
  );
  return insert.rows[0];
}
async function createPost(userId,data) {
  const profile=await requireProfile(userId);
  await dailyLimit(userId,"study_posts",3,"1 day");
  const body=publicText(data?.body,360);
  if(!body) throw Object.assign(new Error("Bài viết phải từ 1–360 ký tự và không chứa đường dẫn hoặc thông tin liên hệ."),{status:400});
  const result=await pool.query("INSERT INTO public.study_posts(user_id,body) VALUES($1,$2) RETURNING id,body,created_at",[userId,body]);
  return {...result.rows[0],nickname:profile.nickname,likes:0,comments:0};
}
async function createComment(userId,data) {
  const profile=await requireProfile(userId);
  await dailyLimit(userId,"study_comments",20,"1 day");
  const postId=String(data?.postId||"");
  const body=publicText(data?.body,240);
  if(!UUID.test(postId)||!body) throw Object.assign(new Error("Bình luận không hợp lệ. Không gửi thông tin liên hệ."),{status:400});
  const post=await pool.query("SELECT id FROM public.study_posts WHERE id=$1 AND status='visible'",[postId]);
  if(!post.rows[0]) throw Object.assign(new Error("Bài viết không tồn tại hoặc đã bị ẩn."),{status:404});
  const result=await pool.query("INSERT INTO public.study_comments(post_id,user_id,body) VALUES($1,$2,$3) RETURNING id,post_id,body,created_at",[postId,userId,body]);
  return {...result.rows[0],nickname:profile.nickname};
}
async function loadComments(postId,viewerId) {
  const result=await pool.query(
    "SELECT c.id,c.post_id,c.body,c.created_at,pr.nickname FROM public.study_comments c "+
    "JOIN public.study_profiles pr ON pr.user_id=c.user_id "+
    "WHERE c.post_id=$1 AND c.status='visible' "+
    "AND NOT EXISTS (SELECT 1 FROM public.study_user_blocks b WHERE "+
    "(b.user_id=$2 AND b.blocked_user_id=c.user_id) OR (b.user_id=c.user_id AND b.blocked_user_id=$2)) "+
    "ORDER BY c.created_at ASC LIMIT 30",
    [postId,viewerId]
  );
  return result.rows;
}
async function reportContent(userId,data) {
  const type=String(data?.targetType||""),id=String(data?.targetId||""),reason=String(data?.reason||"");
  const note=typeof data?.note==="string"?data.note.trim().slice(0,180):null;
  if(!["post","comment"].includes(type)||!UUID.test(id)||!["personal_info","bullying","spam","inappropriate","other"].includes(reason)) {
    throw Object.assign(new Error("Báo cáo không hợp lệ."),{status:400});
  }
  const table=type==="post"?"study_posts":"study_comments";
  const item=await pool.query("SELECT user_id FROM public."+table+" WHERE id=$1",[id]);
  if(!item.rows[0]) throw Object.assign(new Error("Nội dung không còn tồn tại."),{status:404});
  if(item.rows[0].user_id===userId) throw Object.assign(new Error("Không thể báo cáo nội dung của chính mình."),{status:400});
  await pool.query(
    "INSERT INTO public.study_reports(reporter_user_id,target_type,target_id,reason,note) VALUES($1,$2,$3,$4,$5) ON CONFLICT DO NOTHING",
    [userId,type,id,reason,note]
  );
  const count=await pool.query("SELECT count(*)::int AS n FROM public.study_reports WHERE target_type=$1 AND target_id=$2",[type,id]);
  const hidden=Number(count.rows[0]?.n||0)>=3;
  if(hidden) await pool.query("UPDATE public."+table+" SET status='hidden' WHERE id=$1 AND status='visible'",[id]);
  return {reported:true,reviewThresholdReached:hidden};
}
async function blockUser(userId,data,remove=false) {
  const nickname=nicknameValue(data?.blockedNickname);
  if(!nickname) throw Object.assign(new Error("Nickname cần chặn không hợp lệ."),{status:400});
  const found=await pool.query("SELECT user_id FROM public.study_profiles WHERE nickname_normalized=lower($1)",[nickname]);
  const target=found.rows[0]?.user_id;
  if(!target||target===userId) throw Object.assign(new Error("Không tìm thấy tài khoản hoặc không thể tự chặn."),{status:404});
  if(remove) await pool.query("DELETE FROM public.study_user_blocks WHERE user_id=$1 AND blocked_user_id=$2",[userId,target]);
  else await pool.query("INSERT INTO public.study_user_blocks(user_id,blocked_user_id) VALUES($1,$2) ON CONFLICT DO NOTHING",[userId,target]);
  return {ok:true};
}
async function handle(request) {
  if(request.method==="OPTIONS") return new Response(null,{status:204,headers:CORS});
  const origin=request.headers.get("origin");
  if(origin&&origin!==ORIGIN) return fail("Origin không được phép.",403);
  const requestUrl=new URL(request.url);
  const routeValue=requestUrl.searchParams.get("path")||requestUrl.pathname;
  const url=new URL(routeValue,"https://study-api.internal");
  const path=url.pathname.replace(/\/+$/,"")||"/";
  const method=request.method;
  try {
    if(path==="/health"&&method==="GET") return json({ok:true,service:"study-atelier-api",version:"1.0"});
    if(path==="/api/leaderboard"&&method==="GET") {
      const viewer=await authUser(request,false);
      return json(await getLeaderboard(url,viewer?.id||null));
    }
    if(path==="/api/feed"&&method==="GET") {
      const viewer=await authUser(request,false);
      return json({posts:await loadFeed(viewer?.id||null)});
    }
    if(path==="/api/comments"&&method==="GET") {
      const viewer=await authUser(request,false);
      const postId=url.searchParams.get("postId")||"";
      if(!UUID.test(postId)) return fail("Mã bài viết không hợp lệ.");
      return json({comments:await loadComments(postId,viewer?.id||null)});
    }
    const user=await authUser(request,true);
    if(path==="/api/me"&&method==="GET") return json({profile:await profileFor(user.id)});
    if(path==="/api/profile"&&method==="POST") {
      const data=await readBody(request),nickname=nicknameValue(data?.nickname);
      if(!nickname) return fail("Nickname dài 3–18 ký tự, chỉ dùng chữ, số hoặc dấu gạch dưới.");
      try {
        const result=await pool.query(
          "INSERT INTO public.study_profiles(user_id,nickname) VALUES($1,$2) "+
          "ON CONFLICT(user_id) DO UPDATE SET nickname=EXCLUDED.nickname,updated_at=now() "+
          "RETURNING user_id,nickname,leaderboard_opt_in,community_suspended",
          [user.id,nickname]
        );
        return json({profile:result.rows[0]});
      } catch(e) {
        if(e.code==="23505") return fail("Nickname này đã được sử dụng.",409);
        throw e;
      }
    }
    if(path==="/api/profile"&&method==="PATCH") {
      const data=await readBody(request);
      if(typeof data?.leaderboardOptIn!=="boolean") return fail("Thiếu lựa chọn bảng xếp hạng.");
      const result=await pool.query(
        "UPDATE public.study_profiles SET leaderboard_opt_in=$2,updated_at=now() WHERE user_id=$1 "+
        "RETURNING nickname,leaderboard_opt_in,community_suspended",
        [user.id,data.leaderboardOptIn]
      );
      if(!result.rows[0]) return fail("Hãy tạo nickname trước.",409);
      return json({profile:result.rows[0]});
    }
    if(path==="/api/attempts"&&method==="POST") return json({attempt:await saveAttempt(user.id,await readBody(request))},201);
    if(path==="/api/posts"&&method==="POST") return json({post:await createPost(user.id,await readBody(request))},201);
    if(path==="/api/comments"&&method==="POST") return json({comment:await createComment(user.id,await readBody(request))},201);
    if(path==="/api/reactions"&&method==="POST") {
      await requireProfile(user.id);
      const data=await readBody(request),postId=String(data?.postId||"");
      if(!UUID.test(postId)) return fail("Mã bài viết không hợp lệ.");
      const reaction=data?.reaction==="helpful"?"helpful":"like";
      const exists=await pool.query("SELECT id FROM public.study_posts WHERE id=$1 AND status='visible'",[postId]);
      if(!exists.rows[0]) return fail("Bài viết không tồn tại.",404);
      await pool.query(
        "INSERT INTO public.study_post_reactions(post_id,user_id,reaction) VALUES($1,$2,$3) "+
        "ON CONFLICT(post_id,user_id) DO UPDATE SET reaction=EXCLUDED.reaction,created_at=now()",
        [postId,user.id,reaction]
      );
      return json({ok:true});
    }
    if(path==="/api/reactions"&&method==="DELETE") {
      const postId=url.searchParams.get("postId")||"";
      if(!UUID.test(postId)) return fail("Mã bài viết không hợp lệ.");
      await pool.query("DELETE FROM public.study_post_reactions WHERE post_id=$1 AND user_id=$2",[postId,user.id]);
      return json({ok:true});
    }
    if(path==="/api/reports"&&method==="POST") return json(await reportContent(user.id,await readBody(request)),201);
    if(path==="/api/blocks"&&method==="POST") return json(await blockUser(user.id,await readBody(request)),201);
    if(path==="/api/blocks"&&method==="DELETE") return json(await blockUser(user.id,{blockedNickname:url.searchParams.get("nickname")},true));
    return fail("Không tìm thấy API.",404);
  } catch(e) {
    console.error("[study-api]",e?.code||e?.name||"error",e?.message||String(e));
    return fail(e?.message||"Lỗi máy chủ.",e?.status||500);
  }
}

function toWebRequest(req) {
  const protocol = String(req.headers["x-forwarded-proto"] || "https").split(",")[0].trim();
  const host = String(req.headers.host || "study-atelier-anime.vercel.app");
  const url = new URL(req.url || "/", protocol + "://" + host);
  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers || {})) {
    if (value !== undefined && value !== null) {
      headers.set(key, Array.isArray(value) ? value.join(", ") : String(value));
    }
  }
  const method = String(req.method || "GET").toUpperCase();
  const init = { method, headers };
  if (!["GET", "HEAD", "OPTIONS"].includes(method)) {
    init.body = Readable.toWeb(req);
    init.duplex = "half";
  }
  return new Request(url, init);
}
export default async function handler(req, res) {
  try {
    const response = await handle(toWebRequest(req));
    res.statusCode = response.status;
    response.headers.forEach((value, key) => res.setHeader(key, value));
    res.end(Buffer.from(await response.arrayBuffer()));
  } catch (error) {
    console.error("[study-api-adapter]", error?.message || String(error));
    res.statusCode = 500;
    res.setHeader("content-type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ error: "Máy chủ học tập gặp lỗi. Vui lòng thử lại." }));
  }
}

