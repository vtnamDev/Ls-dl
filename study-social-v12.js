import { createAuthClient } from "https://esm.sh/@neon/auth@0.9.0";

const API = "/api/study?path="
const AUTH_URL = "https://ep-bitter-rice-bigw5lxt.neonauth.c-5.ap-southeast-1.aws.neon.tech/study_atelier/auth";
let authClient = null;
let currentUser = null;
let currentProfile = null;
let pendingAttempt = null;
let activePanel = null;
let authMode = "signin";
let pendingVerificationEmail = "";
let feedCache = [];
let busy = false;

try { authClient = createAuthClient(AUTH_URL); } catch (e) { console.error("Study auth init", e); }

const css = String.raw`
:root{--sa-glass:rgba(248,250,245,.72);--sa-deep:#244638;--sa-ink:#263b31;--sa-muted:#738174;--sa-line:rgba(255,255,255,.78);--sa-shadow:0 22px 70px rgba(36,60,45,.18)}
.sa-account-button{display:inline-flex;align-items:center;gap:8px;border:1px solid rgba(255,255,255,.8);background:rgba(244,248,240,.68);color:#2d4f3d;border-radius:999px;padding:7px 12px 7px 7px;font-family:inherit;font-weight:800;font-size:9px;line-height:1.1;letter-spacing:.06em;backdrop-filter:blur(18px) saturate(170%);-webkit-backdrop-filter:blur(18px) saturate(170%);box-shadow:0 5px 18px rgba(47,69,52,.08);cursor:pointer}
.sa-account-avatar{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(145deg,#dae8d4,#9eb89b);color:#31553f;font-size:11px;font-weight:900}
.sa-bottom-nav{position:fixed;z-index:10000;left:50%;bottom:calc(12px + env(safe-area-inset-bottom));transform:translateX(-50%);width:min(690px,calc(100vw - 22px));display:grid;grid-template-columns:repeat(5,1fr);align-items:center;gap:4px;padding:9px 10px;border:1px solid rgba(255,255,255,.82);border-radius:26px;background:linear-gradient(135deg,rgba(250,252,247,.84),rgba(226,237,222,.68));backdrop-filter:blur(28px) saturate(190%);-webkit-backdrop-filter:blur(28px) saturate(190%);box-shadow:0 18px 55px rgba(38,64,46,.20),inset 0 1px rgba(255,255,255,.95)}
.sa-bottom-nav:before{content:"";position:absolute;inset:1px 18% auto;height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.95),transparent)}
.sa-nav-item{position:relative;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:7px 2px 6px;border:0;border-radius:18px;background:transparent;color:#778477;cursor:pointer;font-family:inherit;font-weight:800;font-size:8px;line-height:1.1;letter-spacing:.04em;transition:background .2s,color .2s,transform .2s}
.sa-nav-item svg{width:19px;height:19px;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.sa-nav-item.active{color:#244638;background:rgba(255,255,255,.7);box-shadow:inset 0 1px rgba(255,255,255,.95),0 4px 12px rgba(39,63,47,.07)}
.sa-nav-item:active{transform:scale(.96)}
.sa-nav-item.sa-nav-primary{margin-top:-22px;color:#fff}
.sa-nav-primary .sa-primary-orb{width:48px;height:48px;border-radius:18px;display:grid;place-items:center;background:linear-gradient(145deg,#446e55,#234b39);border:1px solid rgba(255,255,255,.7);box-shadow:0 8px 22px rgba(40,74,51,.25),inset 0 1px rgba(255,255,255,.3)}
.sa-nav-primary .sa-primary-orb svg{width:22px;height:22px}
.sa-nav-primary span:last-child{color:#31543e}
body.exam-mode .sa-bottom-nav{display:none}
body.sa-panel-open{overflow:hidden}
.sa-panel-backdrop{position:fixed;z-index:10020;inset:0;background:rgba(24,41,31,.24);backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px);display:flex;align-items:flex-end;justify-content:center;padding:14px}
.sa-panel{width:min(720px,100%);max-height:min(86dvh,850px);overflow:auto;border:1px solid rgba(255,255,255,.85);border-radius:30px;background:linear-gradient(145deg,rgba(250,252,247,.96),rgba(233,241,228,.92));box-shadow:var(--sa-shadow);padding:22px;color:var(--sa-ink);animation:saSheetIn .25s ease-out}
@keyframes saSheetIn{from{opacity:0;transform:translateY(22px) scale(.985)}to{opacity:1;transform:translateY(0) scale(1)}}
.sa-panel-head{display:flex;justify-content:space-between;align-items:flex-start;gap:15px;margin-bottom:18px}
.sa-kicker{font-size:9px;font-weight:900;letter-spacing:.18em;color:#7a927c}
.sa-panel-title{margin:5px 0 0;font:clamp(25px,5vw,35px)/1.05 Georgia,serif;letter-spacing:-.04em;color:#244638}
.sa-close{width:38px;height:38px;flex:none;border:1px solid #dfe8dc;border-radius:50%;background:rgba(255,255,255,.75);color:#47644d;font-size:23px;cursor:pointer}
.sa-panel-sub{font-size:11px;line-height:1.65;color:#718071;margin:0 0 18px}
.sa-form-grid{display:grid;grid-template-columns:1fr 1fr;gap:11px}
.sa-field{display:grid;gap:6px;min-width:0}
.sa-field.full{grid-column:1/-1}
.sa-field label{font-size:9px;font-weight:900;letter-spacing:.1em;color:#687b68}
.sa-field input,.sa-field select,.sa-field textarea{width:100%;box-sizing:border-box;border:1px solid #dce6d9;border-radius:14px;background:rgba(255,255,255,.84);color:#274638;padding:12px 13px;outline:none;font-family:inherit;font-weight:500;font-size:13px;line-height:1.4}
.sa-field textarea{min-height:90px;resize:vertical}
.sa-field input:focus,.sa-field select:focus,.sa-field textarea:focus{border-color:#8eac8a;box-shadow:0 0 0 3px rgba(134,170,128,.16)}
.sa-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:42px;padding:11px 16px;border-radius:999px;border:1px solid #244638;background:#244638;color:#fff;font-family:inherit;font-weight:900;font-size:9px;line-height:1;letter-spacing:.1em;cursor:pointer}
.sa-btn:disabled{opacity:.5;cursor:not-allowed}
.sa-btn.secondary{background:rgba(255,255,255,.7);border-color:#d5e0d1;color:#426047}
.sa-btn.ghost{background:transparent;border-color:transparent;color:#647b65}
.sa-btn-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
.sa-message{min-height:20px;margin:10px 0 0;font-size:11px;color:#557151;line-height:1.5}
.sa-message.error{color:#a84d46}
.sa-user-card{display:flex;align-items:center;gap:12px;padding:14px;border:1px solid #dce6d9;border-radius:18px;background:rgba(255,255,255,.62)}
.sa-user-avatar{width:44px;height:44px;border-radius:16px;display:grid;place-items:center;background:#dce9d7;color:#33573e;font:900 16px Georgia,serif}
.sa-user-copy{min-width:0;flex:1}
.sa-user-name{font:22px/1 Georgia,serif;color:#274638;overflow-wrap:anywhere}
.sa-user-meta{margin-top:5px;font-size:9px;letter-spacing:.08em;color:#829080}
.sa-switch-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 0;border-bottom:1px solid #e3eae0;font-size:11px;color:#526b55}
.sa-switch-row input{width:20px;height:20px;accent-color:#3d6a4b}
.sa-stats-row{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;margin:16px 0}
.sa-stat{border:1px solid #e0e9dd;border-radius:16px;padding:12px;background:rgba(255,255,255,.54)}
.sa-stat strong{display:block;font:26px/1 Georgia,serif;color:#315840}
.sa-stat span{display:block;margin-top:6px;font-size:8px;font-weight:900;letter-spacing:.1em;color:#7d8b7a}
.sa-rank-list,.sa-feed-list{display:grid;gap:9px;margin-top:14px}
.sa-rank-row{display:grid;grid-template-columns:35px minmax(0,1fr) auto;align-items:center;gap:10px;padding:12px;border:1px solid #e1e9dd;border-radius:16px;background:rgba(255,255,255,.68)}
.sa-rank-no{width:32px;height:32px;border-radius:12px;display:grid;place-items:center;background:#e6eee1;color:#446548;font:900 12px Georgia,serif}
.sa-rank-row:nth-child(1) .sa-rank-no{background:#e8dfbe;color:#886d33}
.sa-rank-row:nth-child(2) .sa-rank-no{background:#e4e8e5;color:#63736a}
.sa-rank-row:nth-child(3) .sa-rank-no{background:#ead9cd;color:#936c4d}
.sa-rank-name{font-size:12px;font-weight:900;color:#304b38;overflow-wrap:anywhere}
.sa-rank-meta{margin-top:4px;font-size:9px;color:#879184}
.sa-rank-score{font:23px/1 Georgia,serif;color:#315840;text-align:right;white-space:nowrap}
.sa-rank-score small{display:block;margin-top:4px;font-family:inherit;font-weight:800;font-size:8px;color:#879184}
.sa-feed-card{border:1px solid #dfe8dc;border-radius:18px;background:rgba(255,255,255,.7);padding:14px}
.sa-feed-top{display:flex;align-items:center;gap:9px}
.sa-feed-avatar{width:34px;height:34px;border-radius:13px;display:grid;place-items:center;background:#e2ebde;color:#426148;font:900 12px Georgia,serif;flex:none}
.sa-feed-name{font-size:11px;font-weight:900;color:#31523d}
.sa-feed-date{font-size:9px;color:#929b90;margin-top:3px}
.sa-feed-body{white-space:pre-wrap;overflow-wrap:anywhere;margin:12px 0;font-size:12px;line-height:1.7;color:#405443}
.sa-feed-actions{display:flex;gap:7px;flex-wrap:wrap}
.sa-text-btn{border:1px solid #e0e8dc;border-radius:999px;background:#f6f8f3;color:#657d66;padding:8px 11px;font-size:9px;font-weight:900;cursor:pointer}
.sa-empty{padding:25px 15px;border:1px dashed #d4dfd0;border-radius:18px;text-align:center;font-size:11px;line-height:1.7;color:#879485}
.sa-rules{margin-top:14px;padding:12px 14px;background:rgba(238,244,233,.85);border-radius:14px;font-size:9px;line-height:1.65;color:#738371}
.sa-post-compose{margin-bottom:12px;padding:14px;border:1px solid #dce6d9;border-radius:18px;background:rgba(255,255,255,.68)}
.sa-post-compose textarea{width:100%;box-sizing:border-box;min-height:78px;border:0;outline:0;background:transparent;resize:vertical;font-family:inherit;font-size:12px;line-height:1.65;color:#314a37}
.sa-post-compose textarea::placeholder{color:#9aa596}
.sa-feed-foot{display:flex;justify-content:space-between;gap:12px;align-items:center;margin-top:8px;font-size:9px;color:#8b9887}
.sa-tabs{display:flex;gap:7px;overflow:auto;padding-bottom:4px;margin:10px 0 14px}
.sa-tab{white-space:nowrap;border:1px solid #dce6d9;background:rgba(255,255,255,.58);border-radius:999px;padding:9px 13px;color:#698069;font-size:9px;font-weight:900;cursor:pointer}
.sa-tab.active{background:#2e5940;color:white;border-color:#2e5940}
.sa-verify-wrap{padding:14px;border:1px solid #dfe8dc;border-radius:18px;background:rgba(255,255,255,.65);margin-top:12px}
.sa-verify-wrap p{font-size:11px;line-height:1.6;color:#6d7c6b}
@media(min-width:760px){.sa-panel-backdrop{align-items:center}.sa-panel{max-height:82vh}}
@media(max-width:520px){.sa-panel{padding:17px 15px;border-radius:25px 25px 22px 22px}.sa-form-grid{grid-template-columns:1fr}.sa-field.full{grid-column:auto}.sa-bottom-nav{bottom:calc(8px + env(safe-area-inset-bottom));padding:7px 7px}.sa-nav-item{font-size:7px}.sa-nav-primary .sa-primary-orb{width:44px;height:44px;border-radius:16px}.sa-stats-row{gap:6px}.sa-stat{padding:10px 8px}.sa-stat strong{font-size:22px}}
@media(prefers-reduced-motion:reduce){.sa-panel{animation:none}.sa-nav-item{transition:none}}

.sa-toast{position:fixed;z-index:10060;left:50%;bottom:calc(105px + env(safe-area-inset-bottom));transform:translate(-50%,12px);opacity:0;pointer-events:none;max-width:min(90vw,520px);padding:12px 17px;border:1px solid rgba(255,255,255,.8);border-radius:999px;background:rgba(37,68,49,.92);color:white;box-shadow:0 10px 35px rgba(28,48,34,.25);font-size:11px;line-height:1.4;transition:opacity .2s,transform .2s;text-align:center}.sa-toast.show{opacity:1;transform:translate(-50%,0)}.sa-toast.error{background:rgba(135,64,57,.94)}
`;
const style = document.createElement("style");
style.id = "study-social-liquid-v12";
style.textContent = css;
document.head.appendChild(style);

const icons = {
 home:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7"/><path d="M5 9v12h14V9M9 21v-7h6v7"/></svg>',
 subjects:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21z"/><path d="M4 5.5V21M8 7h8M8 11h8"/></svg>',
 exam:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4h8M9 3h6v3H9zM6 5H4v16h16V5h-2"/><path d="m8 13 2.5 2.5L16 10"/></svg>',
 rank:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h16M6 20v-6h4v6M14 20V5h4v15M6 10l4-3 4 1 4-5"/></svg>',
 community:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM17 10a2.5 2.5 0 1 0 0-5"/><path d="M2.5 20v-1.2A5.8 5.8 0 0 1 8.3 13h1.4a5.8 5.8 0 0 1 5.8 5.8V20M15.5 13.5a5 5 0 0 1 6 4.8V20"/></svg>'
};

function el(tag,cls,text){
  const node=document.createElement(tag);
  if(cls)node.className=cls;
  if(text!==undefined)node.textContent=text;
  return node;
}
function notify(message,isError=false){
  let toast=document.getElementById("sa-toast");
  if(!toast){toast=el("div","sa-toast");toast.id="sa-toast";document.body.appendChild(toast);}
  toast.textContent=message;
  toast.classList.toggle("error",!!isError);
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer=setTimeout(()=>toast.classList.remove("show"),3600);
}
async function accessToken(){
  if(!authClient)throw new Error("Không khởi tạo được hệ thống tài khoản.");
  const r=await authClient.token();
  const token=r?.data?.token;
  if(!token)throw new Error(r?.error?.message||"Phiên đăng nhập đã hết hạn.");
  return token;
}
async function api(path,options={}){
  const headers={"content-type":"application/json",...(options.headers||{})};
  if(!options.public)headers.authorization="Bearer "+await accessToken();
  let response;try{response=await fetch(API+encodeURIComponent(path),{method:options.method||"GET",headers,body:options.body?JSON.stringify(options.body):undefined,cache:"no-store"});}catch(error){throw new Error("Không kết nối được máy chủ học tập. Hãy kiểm tra mạng rồi thử lại.");}
  let result={};
  try{result=await response.json();}catch{}
  if(!response.ok)throw new Error(result.error||("API lỗi "+response.status));
  return result;
}
async function refreshSession(){
  if(!authClient)return;
  const r=await authClient.getSession();
  const data=r?.data;
  currentUser=data?.user||data?.session?.user||null;
  currentProfile=null;
  if(currentUser){
    try{const me=await api("/api/me");currentProfile=me.profile||null;}catch(e){console.warn("Profile load",e);}
  }
  updateAccountButton();
}
function initials(name){
  const s=String(name||"?").trim().split(/\s+/);
  return (s.length>1?s[0][0]+s[s.length-1][0]:s[0].slice(0,2)).toUpperCase();
}
function updateAccountButton(){
  const btn=document.getElementById("sa-account-button");
  if(!btn)return;
  const name=currentProfile?.nickname||currentUser?.name||"TÀI KHOẢN";
  btn.querySelector(".sa-account-avatar").textContent=initials(name);
  btn.querySelector(".sa-account-label").textContent=currentUser?(currentProfile?.nickname||"HOÀN TẤT HỒ SƠ"):"ĐĂNG NHẬP";
}
let backdrop=null;
function closePanel(){
  if(backdrop){backdrop.remove();backdrop=null;}
  document.body.classList.remove("sa-panel-open");
  activePanel=null;
}
function panelShell(kicker,title,subtitle){
  closePanel();
  backdrop=el("div","sa-panel-backdrop");
  backdrop.addEventListener("click",e=>{if(e.target===backdrop)closePanel();});
  const panel=el("section","sa-panel");
  panel.setAttribute("role","dialog");panel.setAttribute("aria-modal","true");
  const head=el("div","sa-panel-head");
  const copy=el("div");
  copy.append(el("div","sa-kicker",kicker),el("h2","sa-panel-title",title));
  const close=el("button","sa-close","×");close.type="button";close.setAttribute("aria-label","Đóng");close.addEventListener("click",closePanel);
  head.append(copy,close);
  panel.append(head);
  if(subtitle)panel.append(el("p","sa-panel-sub",subtitle));
  backdrop.append(panel);document.body.append(backdrop);document.body.classList.add("sa-panel-open");
  activePanel=panel;
  return panel;
}
function field(label,id,placeholder,type="text"){
  const box=el("div","sa-field");
  const lab=el("label","",label);lab.htmlFor=id;
  const input=el("input");input.id=id;input.type=type;input.placeholder=placeholder;input.autocomplete=type==="password"?"current-password":"off";
  box.append(lab,input);return box;
}
function message(panel,text,error=false){
  let node=panel.querySelector(".sa-message");
  if(!node){node=el("div","sa-message");panel.append(node);}
  node.textContent=text;node.classList.toggle("error",!!error);
}
function button(text,action,variant=""){
  const b=el("button","sa-btn"+(variant?" "+variant:""),text);b.type="button";b.addEventListener("click",action);return b;
}
async function openAccount(){
  const panel=panelShell("STUDY IDENTITY","Tài khoản học tập","Đăng nhập để đồng bộ nickname, lưu lượt thi và tham gia cộng đồng. Email đăng nhập không hiển thị công khai.");
  if(!currentUser){
    const tabRow=el("div","sa-tabs");
    const signInTab=el("button","sa-tab"+(authMode==="signin"?" active":""),"ĐĂNG NHẬP");
    const signUpTab=el("button","sa-tab"+(authMode==="signup"?" active":""),"TẠO TÀI KHOẢN");
    signInTab.type=signUpTab.type="button";
    signInTab.addEventListener("click",()=>{authMode="signin";openAccount();});
    signUpTab.addEventListener("click",()=>{authMode="signup";openAccount();});
    tabRow.append(signInTab,signUpTab);panel.append(tabRow);
    const form=el("div","sa-form-grid");
    form.append(field("EMAIL","sa-email","name@example.com","email"));
    form.append(field("MẬT KHẨU","sa-password","Tối thiểu 8 ký tự","password"));
    if(authMode==="signup")form.append(field("NICKNAME CÔNG KHAI","sa-new-nickname","Ví dụ: NamCoder08"));
    panel.append(form);
    const actions=el("div","sa-btn-row");
    const primary=button(authMode==="signup"?"TẠO TÀI KHOẢN":"ĐĂNG NHẬP",async()=>{
      if(primary.disabled)return;
      const email=panel.querySelector("#sa-email").value.trim();
      const password=panel.querySelector("#sa-password").value;
      primary.disabled=true;
      try{
        if(authMode==="signup"){
          if(password.length<8)throw new Error("Mật khẩu cần ít nhất 8 ký tự.");
          const nickname=panel.querySelector("#sa-new-nickname").value.trim();
          if(!/^[A-Za-z0-9_]{3,18}$/.test(nickname))throw new Error("Nickname dài 3–18 ký tự, dùng chữ, số hoặc dấu gạch dưới.");
          const r=await authClient.signUp.email({email,password,name:nickname});
          if(r?.error)throw new Error(r.error.message||"Không thể tạo tài khoản.");
          pendingVerificationEmail=email;
          renderVerification(panel,email,password,nickname);
          message(panel,"Đã yêu cầu gửi mã xác minh đến email. Kiểm tra cả thư mục thư rác nếu chưa thấy.",false);
        }else{
          const r=await authClient.signIn.email({email,password});
          if(r?.error)throw new Error(r.error.message||"Đăng nhập thất bại.");
          await refreshSession();
          if(!currentUser)throw new Error("Chưa xác lập được phiên đăng nhập.");
          closePanel();notify("Đăng nhập thành công.");
          if(!currentProfile)openProfileSetup();
          else if(pendingAttempt)await flushPendingAttempt();
        }
      }catch(e){message(panel,e.message,true);}
      finally{primary.disabled=false;}
    });
    primary.classList.add("sa-btn");
    actions.append(primary,button("ĐÓNG",closePanel,"secondary"));panel.append(actions);
    panel.append(el("div","sa-rules","Cần email hợp lệ và xác minh email. Không dùng tên thật hoặc thông tin liên hệ làm nickname."));
  }else{
    const box=el("div","sa-user-card");
    box.append(el("div","sa-user-avatar",initials(currentProfile?.nickname||currentUser.name)));
    const copy=el("div","sa-user-copy");
    copy.append(el("div","sa-user-name",currentProfile?.nickname||"Chưa có nickname"),el("div","sa-user-meta","TÀI KHOẢN ĐÃ ĐĂNG NHẬP · EMAIL KHÔNG CÔNG KHAI"));
    box.append(copy);panel.append(box);
    const stats=el("div","sa-stats-row");
    stats.append(stat("ĐÃ XÁC MINH","EMAIL"),stat("ĐỒNG BỘ","ĐA THIẾT BỊ"),stat(currentProfile?"ĐÃ CÓ":"CHƯA CÓ","HỒ SƠ"));
    panel.append(stats);
    if(!currentProfile){
      const nick=field("NICKNAME CÔNG KHAI","sa-profile-nick","Ví dụ: NamCoder08");
      panel.append(nick);
      panel.append(button("LƯU NICKNAME",async()=>{
        const b=panel.querySelector(".sa-btn");b.disabled=true;
        try{await api("/api/profile",{method:"POST",body:{nickname:panel.querySelector("#sa-profile-nick").value.trim()}});await refreshSession();openAccount();notify("Đã lưu nickname.");}
        catch(e){message(panel,e.message,true);}finally{b.disabled=false;}
      }));
    }else{
      const row=el("label","sa-switch-row");
      const text=el("span","","Cho phép hiển thị nickname và điểm trên bảng xếp hạng");
      const check=el("input");check.type="checkbox";check.checked=!!currentProfile.leaderboard_opt_in;
      check.addEventListener("change",async()=>{try{const r=await api("/api/profile",{method:"PATCH",body:{leaderboardOptIn:check.checked}});currentProfile={...currentProfile,...r.profile};notify("Đã cập nhật quyền hiển thị.");}catch(e){check.checked=!check.checked;notify(e.message,true);}});
      row.append(text,check);panel.append(row);
    }
    panel.append(el("div","sa-rules","Cộng đồng dùng nickname công khai. Không có nhắn tin riêng; không đăng số điện thoại, email, tài khoản mạng xã hội hoặc đường dẫn cá nhân."));
    const row=el("div","sa-btn-row");
    row.append(button("ĐỔI NICKNAME",()=>{
      panel.querySelector(".sa-profile-edit")?.remove();
      const box=el("div","sa-profile-edit");
      box.append(field("NICKNAME MỚI","sa-new-profile-nick","3–18 ký tự"));
      box.append(button("LƯU",async()=>{
        try{await api("/api/profile",{method:"POST",body:{nickname:box.querySelector("input").value.trim()}});await refreshSession();openAccount();notify("Đã đổi nickname.");}
        catch(e){message(panel,e.message,true);}
      }));
      panel.append(box);
    },"secondary"));
    row.append(button("ĐĂNG XUẤT",async()=>{
      try{await authClient.signOut();currentUser=null;currentProfile=null;pendingAttempt=null;closePanel();updateAccountButton();notify("Đã đăng xuất.");}
      catch(e){notify(e.message,true);}
    },"secondary"));
    panel.append(row);
  }
}
function stat(value,label){const box=el("div","sa-stat");box.append(el("strong","",value),el("span","",label));return box;}
function renderVerification(panel,email,password,nickname){
  panel.querySelector(".sa-tabs")?.remove();
  panel.querySelector(".sa-form-grid")?.remove();
  panel.querySelector(".sa-btn-row")?.remove();
  const wrap=el("div","sa-verify-wrap");
  wrap.append(el("p","", "Nhập mã OTP đã gửi đến "+email+". Sau khi xác minh, hãy đăng nhập nếu hệ thống chưa tự tạo phiên."));
  const code=field("MÃ XÁC MINH","sa-otp","6 chữ số","text");
  wrap.append(code);
  wrap.append(button("XÁC MINH EMAIL",async()=>{
    try{
      const otp=wrap.querySelector("input").value.trim();
      if(!/^\d{6}$/.test(otp))throw new Error("Mã OTP cần đủ 6 chữ số.");
      const r=await authClient.emailOtp.verifyEmail({email,otp});
      if(r?.error)throw new Error(r.error.message||"Mã xác minh không hợp lệ.");
      const login=await authClient.signIn.email({email,password});
      if(login?.error)throw new Error(login.error.message||"Email đã xác minh. Hãy đăng nhập lại.");
      await refreshSession();
      if(currentUser){closePanel();notify("Email đã xác minh.");if(!currentProfile){await api("/api/profile",{method:"POST",body:{nickname}});await refreshSession();}if(pendingAttempt)await flushPendingAttempt();}
    }catch(e){message(panel,e.message,true);}
  }));
  wrap.append(button("GỬI LẠI MÃ",async()=>{
    try{
      const r=await authClient.emailOtp.sendVerificationOtp({email,type:"email-verification"});
      if(r?.error)throw new Error(r.error.message);
      message(panel,"Đã gửi yêu cầu gửi lại mã.",false);
    }catch(e){message(panel,e.message,true);}
  },"secondary"));
  panel.append(wrap);
}
function openProfileSetup(){
  const panel=panelShell("PUBLIC PROFILE","Chọn nickname","Nickname này xuất hiện trên bảng xếp hạng và bài đăng. Không nhập họ tên thật hoặc thông tin liên hệ.");
  panel.append(field("NICKNAME","sa-first-nickname","Ví dụ: NamCoder08"));
  panel.append(button("TẠO HỒ SƠ",async()=>{
    const btn=panel.querySelector(".sa-btn");btn.disabled=true;
    try{
      await api("/api/profile",{method:"POST",body:{nickname:panel.querySelector("input").value.trim()}});
      await refreshSession();closePanel();notify("Đã tạo hồ sơ học tập.");
      if(pendingAttempt)await flushPendingAttempt();
    }catch(e){message(panel,e.message,true);}finally{btn.disabled=false;}
  }));
}
function openLeaderboard(){
  const panel=panelShell("STUDY RANKING","Bảng xếp hạng","Xếp hạng theo điểm khách quan đã được máy chủ đối chiếu. Mỗi người chỉ hiện thành tích tốt nhất trong bộ lọc đang chọn.");
  const grid=el("div","sa-form-grid");
  const subject=el("div","sa-field");subject.append(el("label","","MÔN HỌC"));
  const subjectSelect=el("select");subjectSelect.innerHTML='<option value="all">Tất cả môn</option><option value="math">Toán</option><option value="literature">Ngữ văn</option><option value="english">Tiếng Anh</option><option value="science">KHTN</option><option value="history">Lịch sử</option><option value="geography">Địa lí</option><option value="technology">Công nghệ</option><option value="civics">GDCD</option>';subject.append(subjectSelect);
  const mode=el("div","sa-field");mode.append(el("label","","DẠNG ĐỀ"));
  const modeSelect=el("select");modeSelect.innerHTML='<option value="all">Tất cả dạng đề</option><option value="mixed">Hỗn hợp</option><option value="mcq">Trắc nghiệm</option><option value="tf">Đúng / sai</option><option value="literature-paper">Văn 50/50</option><option value="lesson-practice">Luyện theo bài</option>';mode.append(modeSelect);
  const period=el("div","sa-field");period.append(el("label","","THỜI GIAN"));
  const periodSelect=el("select");periodSelect.innerHTML='<option value="week">7 ngày</option><option value="month">30 ngày</option><option value="all">Toàn thời gian</option>';period.append(periodSelect);
  grid.append(subject,mode,period);panel.append(grid);
  const list=el("div","sa-rank-list");panel.append(list);
  const summary=el("div","sa-message");
  panel.append(summary);
  async function load(){
    list.innerHTML='<div class="sa-empty">Đang tải bảng xếp hạng…</div>';
    try{
      const query=new URLSearchParams({subject:subjectSelect.value,mode:modeSelect.value,period:periodSelect.value});
      const result=await api("/api/leaderboard?"+query.toString(),{public:!currentUser});
      list.replaceChildren();
      const rows=result.rows||[];
      if(!rows.length){list.append(el("div","sa-empty","Chưa có lượt thi đủ điều kiện. Hoàn thành một đề có chấm khách quan và đăng nhập để ghi tên."));}
      rows.forEach(row=>{
        const item=el("div","sa-rank-row");
        item.append(el("div","sa-rank-no",String(row.rank)));
        const middle=el("div");
        middle.append(el("div","sa-rank-name",row.nickname+(row.is_you?" · BẠN":"")));
        middle.append(el("div","sa-rank-meta",String(row.correct_count)+"/"+String(row.total_count)+" ý đúng · "+Math.floor(row.duration_seconds/60)+" phút"));
        const score=el("div","sa-rank-score",Number(row.score).toFixed(2));
        score.append(el("small","","/ 10"));
        item.append(middle,score);list.append(item);
      });
      summary.textContent="Điểm xếp hạng là điểm trắc nghiệm/đúng-sai được đối chiếu với đáp án máy chủ; phần tự luận không tự chấm.";
    }catch(e){list.innerHTML='<div class="sa-empty"></div>';list.firstChild.textContent=e.message;summary.textContent="Không thể tải dữ liệu.";}
  }
  [subjectSelect,modeSelect,periodSelect].forEach(select=>select.addEventListener("change",load));
  load();
}
async function openCommunity(){
  const panel=panelShell("STUDY COMMUNITY","Góc học tập","Chia sẻ mẹo học và câu hỏi học tập bằng nickname. Không có nhắn tin riêng hoặc chia sẻ thông tin liên hệ.");
  if(currentUser&&currentProfile){
    const composer=el("div","sa-post-compose");
    const text=el("textarea");text.maxLength=360;text.placeholder="Chia sẻ cách giải bài, lịch ôn tập hoặc câu hỏi học tập…";
    const foot=el("div","sa-feed-foot");const counter=el("span","","0/360");text.addEventListener("input",()=>counter.textContent=text.value.length+"/360");
    const send=button("ĐĂNG BÀI",async()=>{
      send.disabled=true;
      try{await api("/api/posts",{method:"POST",body:{body:text.value}});text.value="";counter.textContent="0/360";notify("Đã đăng bài.");await loadFeed();}
      catch(e){message(panel,e.message,true);}finally{send.disabled=false;}
    });
    foot.append(counter,send);composer.append(text,foot);panel.append(composer);
  }else if(currentUser){
    panel.append(el("div","sa-empty","Tài khoản đã đăng nhập nhưng chưa có nickname công khai."));
    panel.append(button("TẠO NICKNAME",()=>openAccount(),"secondary"));
  }else{
    panel.append(el("div","sa-empty","Đăng nhập và tạo nickname để đăng bài, bình luận hoặc thích bài viết."));
    panel.append(button("ĐĂNG NHẬP",()=>openAccount(),"secondary"));
  }
  const feed=el("div","sa-feed-list");panel.append(feed);
  const rules=el("div","sa-rules","Quy tắc: chia sẻ nội dung học tập, tôn trọng người khác, không đăng email, số điện thoại, địa chỉ, đường dẫn cá nhân, lời xúc phạm hoặc nội dung không phù hợp. Bài bị báo cáo nhiều lần sẽ tự ẩn để xem xét.");
  panel.append(rules);
  async function loadFeed(){
    feed.innerHTML='<div class="sa-empty">Đang tải bảng tin…</div>';
    try{
      const result=await api("/api/feed",{public:!currentUser});
      feedCache=result.posts||[];feed.replaceChildren();
      if(!feedCache.length){feed.append(el("div","sa-empty","Chưa có bài đăng. Hãy bắt đầu bằng một mẹo học tập hữu ích."));return;}
      feedCache.forEach(post=>{
        const card=el("article","sa-feed-card");
        const top=el("div","sa-feed-top");top.append(el("div","sa-feed-avatar",initials(post.nickname)));
        const author=el("div");author.append(el("div","sa-feed-name",post.nickname),el("div","sa-feed-date",new Date(post.created_at).toLocaleString("vi-VN")));
        top.append(author);card.append(top);
        card.append(el("div","sa-feed-body",post.body));
        const actions=el("div","sa-feed-actions");
        const like=el("button","sa-text-btn",(post.liked_by_me?"♥":"♡")+" "+post.likes);like.type="button";
        like.addEventListener("click",async()=>{
          if(!currentUser){openAccount();return;}
          try{
            if(post.liked_by_me)await api("/api/reactions?postId="+encodeURIComponent(post.id),{method:"DELETE"});
            else await api("/api/reactions",{method:"POST",body:{postId:post.id,reaction:"like"}});
            await loadFeed();
          }catch(e){notify(e.message,true);}
        });
        const comments=el("button","sa-text-btn","BÌNH LUẬN · "+post.comments);comments.type="button";comments.addEventListener("click",()=>openComments(post));
        const report=el("button","sa-text-btn","BÁO CÁO");report.type="button";report.addEventListener("click",()=>openReport(post.id,"post"));
        actions.append(like,comments,report);
        if(currentUser&&currentProfile&&post.nickname!==currentProfile.nickname){
          const block=el("button","sa-text-btn","CHẶN");block.type="button";block.addEventListener("click",async()=>{try{await api("/api/blocks",{method:"POST",body:{blockedNickname:post.nickname}});notify("Đã chặn tài khoản.");await loadFeed();}catch(e){notify(e.message,true);}});
          actions.append(block);
        }
        card.append(actions);feed.append(card);
      });
    }catch(e){feed.innerHTML='<div class="sa-empty"></div>';feed.firstChild.textContent=e.message;}
  }
  async function openComments(post){
    const commentsPanel=panelShell("COMMUNITY DISCUSSION","Bình luận", "Trao đổi về nội dung học tập, không chia sẻ thông tin cá nhân.");
    commentsPanel.append(el("div","sa-feed-body",post.body));
    const list=el("div","sa-feed-list");commentsPanel.append(list);
    try{
      const result=await api("/api/comments?postId="+encodeURIComponent(post.id),{public:true});
      if(!result.comments.length)list.append(el("div","sa-empty","Chưa có bình luận."));
      result.comments.forEach(c=>{const item=el("div","sa-feed-card");item.append(el("div","sa-feed-name",c.nickname),el("div","sa-feed-body",c.body));item.append(button("BÁO CÁO",()=>openReport(c.id,"comment"),"secondary"));list.append(item);});
    }catch(e){list.append(el("div","sa-empty",e.message));}
    if(currentUser&&currentProfile){
      const area=el("textarea");area.maxLength=240;area.placeholder="Viết bình luận học tập…";area.style.cssText="width:100%;min-height:72px;border:1px solid #dce6d9;border-radius:14px;padding:12px;margin-top:12px;";
      commentsPanel.append(area,button("GỬI BÌNH LUẬN",async()=>{try{await api("/api/comments",{method:"POST",body:{postId:post.id,body:area.value}});notify("Đã gửi bình luận.");await openCommunity();}catch(e){message(commentsPanel,e.message,true);}}));
    }
  }
  async function openReport(targetId,targetType){
    const reportPanel=panelShell("COMMUNITY SAFETY","Báo cáo nội dung","Chọn lý do phù hợp. Báo cáo lặp hoặc sai mục đích có thể bị hạn chế.");
    const select=el("select");select.innerHTML='<option value="personal_info">Thông tin cá nhân</option><option value="bullying">Bắt nạt / xúc phạm</option><option value="spam">Spam</option><option value="inappropriate">Nội dung không phù hợp</option><option value="other">Khác</option>';
    const note=el("textarea");note.maxLength=180;note.placeholder="Ghi chú ngắn (không bắt buộc)…";
    reportPanel.append(el("div","sa-field","LÝ DO"),select,note);
    reportPanel.append(button("GỬI BÁO CÁO",async()=>{try{await api("/api/reports",{method:"POST",body:{targetId,targetType,reason:select.value,note:note.value}});notify("Đã gửi báo cáo để xem xét.");closePanel();}catch(e){message(reportPanel,e.message,true);}}));
  }
  await loadFeed();
}
async function openComments(post){ /* defined by community sheet implementation */ }
async function flushPendingAttempt(){
  if(!pendingAttempt||!currentUser||!currentProfile)return;
  const submission=pendingAttempt;pendingAttempt=null;
  try{
    const result=await api("/api/attempts",{method:"POST",body:submission});
    notify("Đã lưu điểm xếp hạng: "+Number(result.attempt.score).toFixed(2)+"/10.");
  }catch(e){notify("Không lưu được lượt thi: "+e.message,true);}
}
function buildNav(){
  if(document.getElementById("sa-bottom-nav"))return;
  const nav=el("nav","sa-bottom-nav");nav.id="sa-bottom-nav";nav.setAttribute("aria-label","Điều hướng học tập");
  function showHome(targetId){
    closePanel();
    document.getElementById("homeApp")?.classList.remove("hidden");
    document.getElementById("examApp")?.classList.remove("active");
    document.getElementById("resultApp")?.classList.remove("active");
    document.body.classList.remove("exam-mode");
    const target=document.getElementById(targetId||"home");
    if(target)setTimeout(()=>target.scrollIntoView({behavior:"smooth",block:"start"}),70);
  }
  const items=[
    ["home","Trang chủ",icons.home,()=>showHome("home")],
    ["subjects","Môn học",icons.subjects,()=>showHome("subjects")],
    ["exam","Thi thử",icons.exam,()=>{showHome("home");setTimeout(()=>{if(typeof window.openSetup==="function")window.openSetup("random");},80);}],
    ["rank","Xếp hạng",icons.rank,openLeaderboard],
    ["community","Cộng đồng",icons.community,openCommunity]
  ];
  items.forEach(item=>{
    const btn=el("button","sa-nav-item"+(item[0]==="exam"?" sa-nav-primary":""));
    btn.type="button";btn.dataset.panel=item[0];if(item[0]==="home")btn.classList.add("active");
    if(item[0]==="exam"){const orb=el("span","sa-primary-orb");orb.innerHTML=item[2];btn.append(orb,el("span","","Thi thử"));}
    else btn.innerHTML=item[2]+'<span>'+item[1]+'</span>';
    btn.addEventListener("click",()=>{
      nav.querySelectorAll(".sa-nav-item").forEach(x=>x.classList.remove("active"));
      btn.classList.add("active");item[3]();
    });
    nav.append(btn);
  });
  document.body.append(nav);
}
function buildAccountButton(){
  const top=document.querySelector(".topbar .top-right");
  if(!top||document.getElementById("sa-account-button"))return;
  const btn=el("button","sa-account-button");btn.id="sa-account-button";btn.type="button";
  btn.innerHTML='<span class="sa-account-avatar">?</span><span class="sa-account-label">ĐĂNG NHẬP</span>';
  btn.addEventListener("click",openAccount);
  top.insertBefore(btn,top.firstChild);
}
function observeExam(){
  const exam=document.getElementById("examApp");
  if(!exam)return;
  const observer=new MutationObserver(()=>{
    document.body.classList.toggle("exam-mode",exam.classList.contains("active"));
  });
  observer.observe(exam,{attributes:true,attributeFilter:["class"]});
}
function wrapFinishExam(){
  if(typeof window.finishExam!=="function"||window.finishExam.__studyWrapped)return;
  const original=window.finishExam;
  const wrapped=function(auto){
    const payload=typeof window.studyGetExamSubmission==="function"?window.studyGetExamSubmission():null;
    const result=original.call(this,auto);
    if(payload&&Array.isArray(payload.responses)&&payload.responses.length){
      if(currentUser&&currentProfile){
        api("/api/attempts",{method:"POST",body:payload})
          .then(r=>notify("Đã lưu điểm khách quan: "+Number(r.attempt.score).toFixed(2)+"/10."))
          .catch(e=>notify("Không lưu được điểm: "+e.message,true));
      }else{
        pendingAttempt=payload;
        setTimeout(()=>{notify("Đăng nhập và tạo nickname để lưu kết quả vào bảng xếp hạng.");openAccount();},450);
      }
    }
    return result;
  };
  wrapped.__studyWrapped=true;
  window.finishExam=wrapped;
}
function bindUi(){
  buildNav();buildAccountButton();observeExam();wrapFinishExam();
  const footer=document.querySelector(".footer");
  if(footer&&footer.innerHTML.includes("Dữ liệu điểm được lưu trên thiết bị."))footer.innerHTML=footer.innerHTML.replace("Dữ liệu điểm được lưu trên thiết bị.","Hồ sơ và lượt thi được đồng bộ khi đăng nhập.");
  const profileLine=document.getElementById("profileGreeting");
  if(profileLine)profileLine.textContent="Nickname công khai tách biệt email đăng nhập.";
}
async function init(){
  bindUi();
  if(authClient){
    try{await refreshSession();}catch(e){console.warn("Study session",e);}
  }
  updateAccountButton();
  if(pendingAttempt&&currentUser&&currentProfile)await flushPendingAttempt();
}
window.studySocial={
  openAccount,openLeaderboard,openCommunity,refreshSession,notify,
  get profile(){return currentProfile;},
  get user(){return currentUser;}
};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
