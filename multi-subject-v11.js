(function(){
"use strict";
const catalog=[
{id:"math",name:"Toán",abbr:"TOÁN",detail:"Đa thức · Hằng đẳng thức · Hình học · Thống kê",book:"Toán 8 · Tập 1 và Tập 2",outline:true,url:"https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-toan-tap-1.4491608918"},
{id:"literature",name:"Ngữ văn",abbr:"VĂN",detail:"Đọc hiểu nghị luận · Tiếng Việt · Bài viết",book:"Ngữ văn 8 · Tập 1 và Tập 2",outline:true,url:"https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-ngu-van-8-tap-1.4503093279"},
{id:"english",name:"Tiếng Anh",abbr:"ENG",detail:"Pronunciation · Vocabulary · Grammar · Reading · Writing",book:"Tiếng Anh 8 · Global Success",outline:true,url:"https://sachdientu.nxbgd.vn/thu-vien-so"},
{id:"science",name:"Khoa học tự nhiên",abbr:"KHTN",detail:"Vật lí · Hóa học · Sinh học",book:"Khoa học tự nhiên 8",outline:true,url:"https://sachdientu.nxbgd.vn/thu-vien-so"},
{id:"history",name:"Lịch sử",abbr:"SỬ",detail:"Đề cương HKI · Các chủ đề trong phạm vi",book:"Lịch sử và Địa lí 8",outline:true,url:"https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495351297"},
{id:"geography",name:"Địa lí",abbr:"ĐỊA",detail:"Đề cương HKI · Tự nhiên Việt Nam",book:"Lịch sử và Địa lí 8",outline:true,url:"https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495351297"},
{id:"technology",name:"Công nghệ",abbr:"CN",detail:"Bản vẽ · Vật liệu · Dụng cụ · Truyền động",book:"Công nghệ 8",outline:true,url:"https://sachdientu.nxbgd.vn/thu-vien-so"},
{id:"civics",name:"Giáo dục công dân",abbr:"GDCD",detail:"Cần cù sáng tạo · Lẽ phải · Mục tiêu · Môi trường",book:"Giáo dục công dân 8",outline:true,url:"https://sachdientu.nxbgd.vn/thu-vien-so"},
{id:"informatics",name:"Tin học",abbr:"TIN",detail:"Máy tính · Thông tin số · Bảng tính",book:"Tin học 8",outline:false,url:"https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-tin-hoc-8.4485956123"},
{id:"physical",name:"Giáo dục thể chất",abbr:"GDTC",detail:"Rèn luyện vận động và sức khỏe",book:"Giáo dục thể chất 8",outline:false,url:"https://truonghocsoquocgia.nxbgd.vn/"},
{id:"music",name:"Âm nhạc",abbr:"NHẠC",detail:"Hát · Nhạc cụ · Nghe nhạc",book:"Âm nhạc 8",outline:false,url:"https://truonghocsoquocgia.nxbgd.vn/"},
{id:"art",name:"Mĩ thuật",abbr:"MĨ THUẬT",detail:"Tạo hình · Mĩ thuật Việt Nam hiện đại",book:"Mĩ thuật 8",outline:false,url:"https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-mi-thuat.4492527352"},
{id:"experience",name:"Hoạt động trải nghiệm, hướng nghiệp",abbr:"HĐTN",detail:"Bản thân · Gia đình · Cộng đồng · Nghề nghiệp",book:"Hoạt động trải nghiệm, hướng nghiệp 8",outline:false,url:"https://truonghocsoquocgia.nxbgd.vn/"}
];
const lessonAdd=[
{id:"m1",sub:"math",n:1,title:"Đơn thức, đa thức và các phép toán với đa thức"},
{id:"m2",sub:"math",n:2,title:"Hằng đẳng thức và phân tích đa thức thành nhân tử"},
{id:"m3",sub:"math",n:3,title:"Tứ giác và các hình đặc biệt"},
{id:"m4",sub:"math",n:4,title:"Định lí Thalès, đường trung bình và đường phân giác"},
{id:"m5",sub:"math",n:5,title:"Dữ liệu, thu thập và phân tích số liệu"},
{id:"v1",sub:"literature",n:1,title:"Đọc hiểu văn bản nghị luận ngoài sách giáo khoa"},
{id:"v2",sub:"literature",n:2,title:"Tiếng Việt: kiểu đoạn văn, từ Hán Việt và sắc thái nghĩa"},
{id:"v3",sub:"literature",n:3,title:"Viết bài văn nghị luận về một vấn đề đời sống"},
{id:"e1",sub:"english",n:1,title:"Pronunciation and vocabulary: customs, community, traditions"},
{id:"e2",sub:"english",n:2,title:"Grammar, word forms and sentence transformation"},
{id:"e3",sub:"english",n:3,title:"Reading comprehension and writing"},
{id:"p1",sub:"science",n:1,part:"Vật lí",title:"Áp suất chất lỏng, lực đẩy Archimedes và áp suất"},
{id:"p2",sub:"science",n:2,part:"Vật lí",title:"Moment lực, đòn bẩy và nhiễm điện do cọ xát"},
{id:"c1",sub:"science",n:3,part:"Hóa học",title:"Phản ứng hóa học, mol, dung dịch và nồng độ"},
{id:"b1",sub:"science",n:4,part:"Sinh học",title:"Hệ hô hấp, bài tiết, cân bằng nội môi và hệ thần kinh"},
{id:"t1",sub:"technology",n:1,title:"Bản vẽ kĩ thuật, hình chiếu và bản vẽ nhà"},
{id:"t2",sub:"technology",n:2,title:"Vật liệu cơ khí, dụng cụ và ngành nghề"},
{id:"t3",sub:"technology",n:3,title:"Truyền và biến đổi chuyển động"},
{id:"d1",sub:"civics",n:1,title:"Lao động cần cù, sáng tạo"},
{id:"d2",sub:"civics",n:2,title:"Tôn trọng và bảo vệ lẽ phải"},
{id:"d3",sub:"civics",n:3,title:"Mục tiêu cá nhân, bảo vệ môi trường và tài nguyên"}
];
lessons.push(...lessonAdd);
const mcqData=[
["m1-01","m1","Thu gọn A = 5x³y²(−2x−5y).",["−10x⁴y²−25x³y³","−10x³y²−25x⁴y³","−7x⁴y²−10x³y³","−10x⁴y²+25x³y³"],0,"Nhân đơn thức với từng hạng tử: 5x³y²·(−2x) và 5x³y²·(−5y)."],
["m1-02","m1","Tính giá trị A = 5x³y²(−2x−5y) tại x = −1, y = 2.",["160","−160","80","−80"],0,"Thay số: 5·(−1)³·2²·(2−10) = 160."],
["m1-03","m1","Khai triển (2x−3y)(x+4y) được kết quả nào?",["2x²+5xy−12y²","2x²+11xy−12y²","2x²−5xy+12y²","2x²+8xy−3y²"],0,"Nhân từng hạng tử rồi thu gọn: 2x²+8xy−3xy−12y²."],
["m1-04","m1","Bậc của đa thức 4x²y−3xy²+7 là bao nhiêu?",["2","3","4","7"],1,"Bậc lớn nhất của các hạng tử là 3."],
["m1-05","m1","Rút gọn 3x(2x²−x+5)−(x³+2x) được gì?",["5x³−3x²+13x","5x³−x²+17x","7x³−3x²+13x","5x³+3x²+13x"],0,"Khai triển rồi thu gọn: 6x³−3x²+15x−x³−2x."],
["m2-01","m2","Khai triển (a−2b)² được biểu thức nào?",["a²−4ab+4b²","a²−2ab+4b²","a²+4ab+4b²","a²−4b²"],0,"Dùng (u−v)² = u²−2uv+v²."],
["m2-02","m2","Biểu thức 9x²−24xy+16y² viết dưới dạng bình phương nào?",["(3x−4y)²","(3x+4y)²","(9x−16y)²","(x−4y)²"],0,"Hai hạng tử đầu và cuối là bình phương; hạng tử giữa bằng −2·3x·4y."],
["m2-03","m2","Phân tích x²−25 thành nhân tử.",["(x−5)(x+5)","(x−25)(x+1)","(x−5)²","(x+5)²"],0,"Đây là hiệu hai bình phương."],
["m2-04","m2","Phân tích x²+7x+12 thành nhân tử.",["(x+3)(x+4)","(x+2)(x+6)","(x−3)(x−4)","(x+1)(x+12)"],0,"Hai số có tổng 7 và tích 12 là 3 và 4."],
["m2-05","m2","Phân tích 6x²−9x thành nhân tử chung.",["3x(2x−3)","6x(x−9)","3(2x²−9x)","x(6x−9x)"],0,"Ước chung lớn nhất của hai hạng tử là 3x."],
["m3-01","m3","Ba góc của một tứ giác lần lượt là 82°, 96° và 104°. Góc còn lại bằng bao nhiêu?",["78°","68°","88°","98°"],0,"Tổng bốn góc trong tứ giác bằng 360°."],
["m3-02","m3","Trong hình bình hành ABCD, hai đường chéo AC và BD cắt nhau tại O. Tính chất nào luôn đúng?",["OA=OC và OB=OD","AC vuông góc BD trong mọi trường hợp","AB=AC trong mọi trường hợp","Một đường chéo luôn phân giác mọi góc"],0,"Hai đường chéo hình bình hành cắt nhau tại trung điểm mỗi đường."],
["m3-03","m3","Dấu hiệu nào đủ để kết luận một hình bình hành là hình chữ nhật?",["Có một góc vuông","Có hai cạnh kề bằng nhau","Hai đường chéo vuông góc","Có một đường chéo là phân giác"],0,"Hình bình hành có một góc vuông thì bốn góc đều vuông."],
["m3-04","m3","Tính chất nào đúng với mọi hình thoi?",["Hai đường chéo vuông góc và cắt nhau tại trung điểm","Hai đường chéo luôn bằng nhau","Hai cạnh kề luôn vuông góc","Các góc đều bằng 90°"],0,"Hai đường chéo hình thoi vuông góc và cắt nhau tại trung điểm."],
["m4-01","m4","Trong tam giác ABC, M thuộc AB, N thuộc AC và MN song song BC. Hệ thức nào đúng?",["AM/AB=AN/AC=MN/BC","AM/MB=AC/AN=BC/MN","AM/AB=AC/AN=BC/MN","AM+AN=AB+AC"],0,"Theo định lí Thalès, các đoạn tương ứng tỉ lệ."],
["m4-02","m4","M và N lần lượt là trung điểm AB và AC của tam giác ABC. Kết luận nào đúng?",["MN song song BC và MN=BC/2","MN vuông góc BC và MN=BC","MN=BC","MN song song BC và MN=2BC"],0,"Đường trung bình bằng một nửa cạnh thứ ba và song song cạnh đó."],
["m4-03","m4","Tia phân giác AD của góc A trong tam giác ABC cắt BC tại D. Hệ thức nào đúng?",["BD/DC=AB/AC","BD/DC=AC/AB","AB/BC=AC/BD","AB+AC=BD+DC"],0,"Định lí đường phân giác cho BD/DC = AB/AC."],
["m4-04","m4","Trong tam giác ABC, MN là đường trung bình. Biết MN=3,5 cm. BC bằng bao nhiêu?",["7 cm","3,5 cm","10,5 cm","14 cm"],0,"Đường trung bình bằng một nửa cạnh thứ ba."],
["m5-01","m5","Điểm kiểm tra của 5 học sinh là 6, 7, 7, 8, 10. Số trung bình cộng bằng bao nhiêu?",["7,6","7,4","7,8","8"],0,"Tổng 38 chia cho 5 bằng 7,6."],
["m5-02","m5","Dãy số đã sắp xếp 2, 4, 4, 5, 9, 12 có trung vị bằng bao nhiêu?",["4,5","4","5","6"],0,"Có 6 giá trị nên trung vị là trung bình của giá trị thứ ba và thứ tư."],
["m5-03","m5","Dữ liệu nào sau đây là dữ liệu định tính?",["Loại phương tiện học sinh dùng để đến trường","Số phút đi từ nhà đến trường","Số quyển sách trong cặp","Chiều cao tính bằng xăng-ti-mét"],0,"Loại phương tiện là dữ liệu phân loại."],
["m5-04","m5","Một khảo sát hỏi 30 học sinh về thời gian đọc sách. Nhóm 30 học sinh được hỏi là gì?",["Mẫu dữ liệu","Tổng thể nghiên cứu","Biến định tính","Tần số tích lũy"],0,"Mẫu là một phần của tổng thể được chọn để khảo sát."],
["v1-01","v1","Một văn bản nêu ý kiến trung tâm, dùng luận điểm, lí lẽ và bằng chứng để thuyết phục người đọc. Đó là kiểu văn bản nào?",["Văn bản nghị luận","Văn bản miêu tả","Văn bản tự sự thuần túy","Văn bản biểu cảm thuần túy"],0,"Văn bản nghị luận trình bày quan điểm và dùng lập luận, bằng chứng để thuyết phục."],
["v1-02","v1","Trong đoạn về tiết kiệm nước, câu nào thường thể hiện luận đề?",["Mỗi học sinh cần có ý thức tiết kiệm nước","Khóa vòi là thao tác cơ học","Nguồn nước chỉ có ở trường học","Kiểm tra rò rỉ là việc của người lớn"],0,"Luận đề là vấn đề trung tâm được các câu sau triển khai."],
["v1-03","v1","Câu “Theo số liệu đo tại trường, lượng nước dùng giảm 12% sau một tháng” gần với loại nào?",["Bằng chứng khách quan có thể kiểm chứng","Ý kiến chủ quan không có căn cứ","Lời khuyên mang tính cảm xúc","Luận đề khái quát"],0,"Dữ liệu có nguồn và cách đo cụ thể có thể được kiểm chứng."],
["v1-04","v1","Câu nào là ý kiến đánh giá chủ quan thay vì bằng chứng khách quan?",["Hoạt động ấy là cách làm tuyệt vời nhất","Bảng thống kê ghi nhận 25 lớp tham gia","Biên bản ghi ngày tổ chức là 12 tháng 11","Có 180 kg giấy được thu gom"],0,"“Tuyệt vời nhất” là nhận định đánh giá, không phải dữ kiện."],
["v1-05","v1","Vai trò chính của bằng chứng trong văn bản nghị luận là gì?",["Làm rõ và tăng sức thuyết phục cho luận điểm","Thay thế hoàn toàn luận đề","Làm văn bản dài hơn mà không cần liên quan","Chỉ tạo nhịp điệu cho câu văn"],0,"Bằng chứng hỗ trợ luận điểm và giúp người đọc kiểm tra lập luận."],
["v1-06","v1","Khi rút ra thông điệp từ văn bản nghị luận, thao tác nào phù hợp nhất?",["Đối chiếu luận đề, luận điểm, lí lẽ và bằng chứng toàn văn bản","Chỉ chọn từ xuất hiện nhiều nhất","Chỉ đọc câu cuối và bỏ qua phần còn lại","Đưa lời khuyên không liên quan nội dung"],0,"Thông điệp phải xuất phát từ mạch lập luận và nội dung chính."],
["v1-07","v1","Người viết nêu quan niệm sai lệch rồi chỉ ra điểm chưa hợp lí bằng lí lẽ. Đây là thao tác gì?",["Phản biện ý kiến khác","Miêu tả nhân vật","Kể lại sự việc","Liệt kê số liệu không liên quan"],0,"Phản biện giúp xem xét vấn đề đa chiều và củng cố quan điểm."],
["v1-08","v1","Một bằng chứng phù hợp với luận điểm cần đáp ứng yêu cầu nào?",["Liên quan trực tiếp và có thể kiểm tra nguồn gốc","Càng dài càng tốt dù không liên quan","Chỉ cần tạo cảm xúc mạnh","Không cần xác định nguồn hoặc ngữ cảnh"],0,"Bằng chứng liên quan và đáng tin mới làm lập luận thuyết phục."],
["v2-01","v2","Đoạn văn diễn dịch thường triển khai theo trật tự nào?",["Câu chủ đề ở đầu, sau đó là các câu triển khai","Các ý cụ thể trước, câu khái quát ở cuối","Các câu không cùng chủ đề","Chỉ có câu kết luận, không có triển khai"],0,"Đoạn diễn dịch đi từ ý khái quát đến các ý cụ thể."],
["v2-02","v2","Đặc điểm nổi bật của đoạn văn quy nạp là gì?",["Các câu triển khai ý rồi câu cuối khái quát nội dung","Câu đầu nêu kết luận, các câu sau lặp lại","Mọi câu độc lập, không thống nhất chủ đề","Chỉ dùng câu hỏi tu từ"],0,"Đoạn quy nạp đi từ ý cụ thể đến nhận định khái quát."],
["v2-03","v2","Từ “quốc gia” là từ Hán Việt. Yếu tố “quốc” gần nghĩa nhất với từ nào?",["Nước","Nhà","Người","Đất ruộng"],0,"“Quốc” có nghĩa là nước."],
["v2-04","v2","Trong câu “Bạn ấy trả lời cụt lủn”, từ “cụt lủn” có sắc thái nào?",["Gợi cách nói ngắn, cộc lốc và thiếu mềm mại","Chỉ độ dài vật lí của đồ vật","Hoàn toàn trung tính, không có sắc thái","Chỉ âm thanh nhỏ và xa"],0,"Từ này có sắc thái biểu cảm, thường mang ý phê bình."],
["v3-01","v3","Trong bài văn nghị luận về một vấn đề đời sống, nhiệm vụ chính của mở bài là gì?",["Nêu vấn đề cần nghị luận và thể hiện quan điểm","Liệt kê toàn bộ dẫn chứng","Đưa mọi giải pháp chi tiết","Kể chuyện không liên quan"],0,"Mở bài giới thiệu vấn đề và định hướng quan điểm."],
["v3-02","v3","Một luận điểm ở thân bài thuyết phục hơn khi nào?",["Có lí lẽ hợp lí và bằng chứng phù hợp","Chỉ viết bằng câu cảm thán","Không liên quan tới luận đề","Lặp lại nguyên văn nhan đề"],0,"Lí lẽ và bằng chứng làm sáng tỏ luận điểm."],
["e1-01","e1","Choose the word whose underlined part has a different vowel sound: A. noise B. choice C. join D. mountain.",["noise","choice","join","mountain"],3,"“Noise”, “choice” and “join” contain /ɔɪ/; “mountain” has a different vowel sound."],
["e1-02","e1","Choose the word whose first consonant sound is different: A. custom B. culture C. cousin D. ceremony.",["custom","culture","cousin","ceremony"],3,"The first three begin with /k/; “ceremony” begins with /s/."],
["e1-03","e1","Which word means “a traditional way of behaving in a community”?",["custom","appliance","notification","landscape"],0,"A custom is a traditional practice or way of behaving."],
["e1-04","e1","Choose the best word: “The village holds a yearly ______ to honour older people.”",["celebration","appliance","notification","landscape"],0,"A celebration is an event held to mark or honour something."],
["e1-05","e1","Choose the correct collocation: “take part ___ a festival”.",["in","on","at","for"],0,"The correct expression is “take part in” an event."],
["e1-06","e1","Which phrase means “people who live near your home”?",["neighbours","passengers","customers","visitors"],0,"Neighbours are people who live nearby."],
["e2-01","e2","Choose the correct form: “My sister enjoys ______ DIY projects.”",["doing","do","to doing","did"],0,"“Enjoy” is followed by a gerund (V-ing)."],
["e2-02","e2","Choose the correct structure.",["be interested in + noun/V-ing","be interested + to V","interested + V-ing without a preposition","be interesting in + bare infinitive"],0,"The standard structure is “be interested in + noun/V-ing”."],
["e2-03","e2","Choose the correct comparative: “Hoa dances ______ than Lan.”",["more beautifully","beautiful","most beautifully","beautifully more"],0,"Use “more + adverb” for the comparative of “beautifully”."],
["e2-04","e2","Choose the correct question tag: “They enjoy folk games, ______?”",["don't they","do they","aren't they","didn't they"],0,"The main clause is present simple affirmative, so the tag is negative."],
["e2-05","e2","Choose the best connector: “They practised every day; ______, their performance improved.”",["therefore","although","unless","despite"],0,"“Therefore” introduces a result."],
["e2-06","e2","Choose the correct word form: “The village is famous for its ______ houses.”",["traditional","tradition","traditionally","traditions"],0,"An adjective is needed before the noun “houses”."],
["e3-01","e3","In a passage about a longevity celebration, what is the main purpose of the event?",["To show respect and good wishes to elderly people","To choose a new village leader","To sell traditional food","To celebrate the beginning of school"],0,"The passage describes a celebration that honours older people."],
["e3-02","e3","According to the passage, how do families travel to the village temple?",["By car or motorbike","Only by boat","On foot for every family","By train"],0,"The passage says families travel to the temple by car or motorbike."],
["e3-03","e3","Which detail is mentioned as part of the celebration?",["A longevity flag and flowers","A football competition","A science exhibition","A school graduation"],0,"The passage mentions a longevity flag and flowers."],
["p1-01","p1","Áp suất chất lỏng tại một điểm phụ thuộc trực tiếp vào yếu tố nào?",["Độ sâu và trọng lượng riêng của chất lỏng","Màu sắc của bình chứa","Diện tích đáy bình trong mọi trường hợp","Nhiệt độ phòng mà không phụ thuộc độ sâu"],0,"Áp suất chất lỏng tăng theo độ sâu và phụ thuộc trọng lượng riêng."],
["p1-02","p1","Công thức tính áp suất khi biết áp lực F và diện tích bị ép S là gì?",["p=F/S","p=F×S","p=S/F","p=F+S"],0,"Áp suất bằng áp lực chia cho diện tích bị ép."],
["p1-03","p1","Một vật nhúng trong chất lỏng đứng yên chịu tác dụng của hai lực chính nào?",["Trọng lực hướng xuống và lực đẩy Archimedes hướng lên","Lực ma sát và lực đàn hồi cùng hướng lên","Hai lực đẩy cùng hướng xuống","Chỉ có trọng lực"],0,"Vật trong chất lỏng chịu trọng lực và lực đẩy Archimedes."],
["p1-04","p1","Lực đẩy Archimedes có phương và chiều như thế nào?",["Phương thẳng đứng, chiều từ dưới lên","Phương nằm ngang, chiều sang phải","Phương thẳng đứng, chiều từ trên xuống","Cùng chiều chuyển động của vật"],0,"Lực đẩy Archimedes hướng thẳng đứng lên trên."],
["p1-05","p1","Công thức độ lớn lực đẩy Archimedes là gì?",["Fₐ=d·V","Fₐ=F/S","Fₐ=m/V","Fₐ=d/V"],0,"Lực đẩy bằng trọng lượng riêng chất lỏng nhân thể tích phần chất lỏng bị chiếm chỗ."],
["p1-06","p1","Một vật chìm hoàn toàn trong cùng chất lỏng ở hai độ sâu khác nhau. Nếu thể tích không đổi, lực đẩy thay đổi thế nào?",["Không đổi","Tăng gấp đôi","Giảm một nửa","Bằng không ở vị trí sâu hơn"],0,"Khi chìm hoàn toàn và thể tích không đổi, lực đẩy không phụ thuộc độ sâu."],
["p2-01","p2","Moment lực đặc trưng cho tác dụng nào của lực?",["Làm quay vật quanh trục hoặc điểm tựa","Làm vật nóng lên","Làm đổi màu vật","Chỉ làm vật chuyển động thẳng đều"],0,"Moment lực đặc trưng cho tác dụng làm quay của lực."],
["p2-02","p2","Moment lực đối với trục quay được tính bằng công thức nào?",["M=F·d","M=F/d","M=F+d","M=d/F"],0,"Moment lực bằng độ lớn lực nhân cánh tay đòn."],
["p2-03","p2","Cánh tay đòn của lực là gì?",["Khoảng cách vuông góc từ trục quay đến giá của lực","Khoảng cách từ điểm đặt lực đến đầu vật","Chiều dài toàn bộ vật","Khoảng cách giữa hai vật bất kì"],0,"Đây là định nghĩa cánh tay đòn."],
["p2-04","p2","Giữ nguyên lực, muốn moment lực tăng lên thì cần làm gì?",["Tăng cánh tay đòn","Giảm cánh tay đòn","Đưa giá lực đi qua trục quay","Giảm cả lực và cánh tay đòn"],0,"M=F·d; khi F không đổi thì tăng d làm M tăng."],
["p2-05","p2","Đòn bẩy có những bộ phận cơ bản nào?",["Điểm tựa, lực tác dụng và vật chịu tác dụng","Nguồn điện, công tắc và bóng đèn","Nam châm, cuộn dây và lõi sắt","Thấu kính, màn chắn và nguồn sáng"],0,"Đòn bẩy hoạt động quanh điểm tựa với lực tác dụng và tải."],
["p2-06","p2","Một cách làm nhiễm điện cho vật được học ở lớp 8 là gì?",["Cọ xát hai vật thích hợp với nhau","Đặt vật trong bóng tối","Đo chiều dài vật bằng thước","Làm lạnh vật bằng nước đá"],0,"Cọ xát có thể làm một số vật nhiễm điện."],
["c1-01","c1","Trong phản ứng hóa học, các chất ban đầu tham gia phản ứng gọi là gì?",["Chất phản ứng","Sản phẩm","Chất chỉ thị","Chất kết tủa"],0,"Chất phản ứng được viết ở vế trái phương trình."],
["c1-02","c1","Trong phương trình 2H₂+O₂→2H₂O, tỉ lệ H₂:O₂:H₂O là bao nhiêu?",["2:1:2","1:2:2","2:2:1","1:1:1"],0,"Các hệ số cân bằng cho biết tỉ lệ lượng chất."],
["c1-03","c1","Công thức tính số mol khi biết khối lượng m và khối lượng mol M là gì?",["n=m/M","n=M/m","n=m·M","n=m+M"],0,"Số mol bằng khối lượng chia khối lượng mol."],
["c1-04","c1","Ở điều kiện chuẩn 25°C và 1 bar, thể tích mol khí xấp xỉ bằng bao nhiêu?",["24,79 L/mol","22,4 L/mol","2,479 L/mol","247,9 L/mol"],0,"Ở 25°C và 1 bar, thể tích mol khí xấp xỉ 24,79 lít."],
["c1-05","c1","Công thức nồng độ phần trăm là gì?",["C%=m chất tan/m dung dịch×100%","C%=m dung dịch/m chất tan×100%","C%=n/V","C%=V/n"],0,"Nồng độ phần trăm là khối lượng chất tan chia khối lượng dung dịch rồi nhân 100%."],
["c1-06","c1","Hòa tan 10 g muối vào 90 g nước. Nồng độ phần trăm bằng bao nhiêu?",["10%","9%","11,1%","90%"],0,"Khối lượng dung dịch là 100 g, nên C%=10/100×100%=10%."],
["c1-07","c1","Phương trình nào cân bằng đúng?",["4Al+3O₂→2Al₂O₃","Al+O₂→Al₂O₃","2Al+O₂→Al₂O₃","4Al+O₂→2Al₂O₃"],0,"Hai vế đều có 4 nguyên tử Al và 6 nguyên tử O."],
["b1-01","b1","Trao đổi khí giữa không khí và máu trong phổi diễn ra chủ yếu ở đâu?",["Các phế nang","Khí quản","Thanh quản","Khoang mũi"],0,"Phế nang có thành mỏng, diện tích trao đổi lớn và mạng mao mạch dày."],
["b1-02","b1","Đường đi đúng của không khí khi hít vào là gì?",["Mũi→hầu→thanh quản→khí quản→phế quản→phế nang","Mũi→thực quản→dạ dày→phế nang","Khí quản→mũi→thanh quản→phế nang","Mũi→phế nang→khí quản→phế quản"],0,"Không khí qua đường dẫn khí trước khi tới phế nang."],
["b1-03","b1","Cơ quan nào lọc máu và tạo nước tiểu?",["Thận","Phổi","Gan","Tim"],0,"Thận là cơ quan chính của hệ bài tiết nước tiểu."],
["b1-04","b1","Nội môi cần được duy trì tương đối ổn định vì sao?",["Để tế bào và cơ quan hoạt động bình thường","Để mọi phản ứng trong cơ thể dừng lại","Vì tế bào không chịu ảnh hưởng môi trường","Để cơ thể không cần trao đổi chất"],0,"Cân bằng nội môi duy trì điều kiện phù hợp cho hoạt động sống."],
["b1-05","b1","Hệ thần kinh có vai trò chính nào trong điều hòa cơ thể?",["Thu nhận, xử lí thông tin và điều khiển, phối hợp hoạt động cơ quan","Vận chuyển oxygen trong máu","Lọc chất thải khỏi máu","Tiêu hóa thức ăn"],0,"Hệ thần kinh điều khiển, điều hòa và phối hợp hoạt động cơ thể."],
["t1-01","t1","Trong bản vẽ kĩ thuật, nét liền đậm thường dùng biểu diễn gì?",["Đường bao thấy và cạnh thấy","Đường tâm","Đường kích thước","Đường bao khuất"],0,"Nét liền đậm biểu diễn đường bao thấy và cạnh thấy."],
["t1-02","t1","Tỉ lệ 1:100 trên bản vẽ có nghĩa là gì?",["Một đơn vị trên bản vẽ bằng 100 đơn vị ngoài thực tế","Bản vẽ lớn gấp 100 lần vật thật","Mọi kích thước đều bằng 100 mm","Kích thước thật bằng kích thước vẽ cộng 100"],0,"Tỉ lệ là tỉ số giữa kích thước trên bản vẽ và kích thước thực."],
["t1-03","t1","Bản vẽ nhà thường gồm những hình biểu diễn chính nào?",["Mặt bằng, mặt đứng và mặt cắt","Biểu đồ tròn, cột và bản đồ","Chỉ ảnh chụp mặt tiền","Chỉ sơ đồ điện"],0,"Các hình biểu diễn giúp mô tả bố trí, hình dáng và cấu tạo ngôi nhà."],
["t1-04","t1","Mặt bằng trong bản vẽ nhà chủ yếu cho biết nội dung nào?",["Bố trí phòng, tường, cửa và kích thước trên mặt phẳng cắt ngang","Hình dáng bên ngoài nhìn từ phía trước","Cấu tạo móng theo phương đứng","Màu sơn từng phòng"],0,"Mặt bằng thể hiện bố trí không gian nhìn từ trên xuống."],
["t1-05","t1","Khi đọc bản vẽ kĩ thuật, trình tự nào hợp lí?",["Khung tên, hình biểu diễn, kích thước, yêu cầu kĩ thuật","Kích thước, bỏ khung tên, rồi đoán hình","Chỉ xem khung tên và kết luận","Đọc ngẫu nhiên mọi kí hiệu"],0,"Đọc từ thông tin tổng quát đến chi tiết."],
["t2-01","t2","Gang và thép đều thuộc nhóm vật liệu nào?",["Hợp kim có nền sắt","Chất dẻo nhiệt rắn","Gốm kĩ thuật","Vật liệu gỗ"],0,"Gang và thép là hợp kim của sắt."],
["t2-02","t2","Đặc điểm thường gặp của thép so với gang là gì?",["Thép thường dẻo và chịu kéo tốt hơn gang","Thép luôn giòn hơn mọi loại gang","Thép không thể gia công cơ khí","Thép không chứa sắt"],0,"Thành phần carbon và tổ chức vật liệu làm thép thường dẻo hơn gang."],
["t2-03","t2","Chất dẻo nhiệt dẻo thường có đặc điểm nào?",["Mềm ra khi đun nóng và có thể tạo hình lại","Không biến dạng khi gia nhiệt","Luôn dẫn điện rất tốt","Chỉ dùng làm lưỡi cắt"],0,"Chất dẻo nhiệt dẻo có thể mềm khi nung và tạo hình lại."],
["t2-04","t2","Khi chọn dụng cụ cơ khí, nguyên tắc nào phù hợp?",["Chọn đúng dụng cụ theo vật liệu, công việc và an toàn","Chọn dụng cụ nặng nhất trong mọi trường hợp","Dùng một dụng cụ cho mọi thao tác","Bỏ qua tình trạng dụng cụ"],0,"Dụng cụ phải phù hợp công việc và được kiểm tra an toàn."],
["t3-01","t3","Bộ truyền bánh răng có bánh dẫn 25 răng, bánh bị dẫn 50 răng. Theo i=z₂/z₁, tỉ số truyền là bao nhiêu?",["2","0,5","25","75"],0,"i=50/25=2."],
["t3-02","t3","Bộ truyền đai có D₁=10 cm, D₂=30 cm, n₁=900 vòng/phút. Bỏ qua trượt, n₂ bằng bao nhiêu?",["300 vòng/phút","900 vòng/phút","2 700 vòng/phút","3 000 vòng/phút"],0,"n₂=n₁·D₁/D₂=900·10/30=300 vòng/phút."],
["t3-03","t3","Nếu đường kính bánh bị dẫn gấp đôi bánh dẫn trong bộ truyền đai không trượt, tốc độ bánh bị dẫn thế nào?",["Bằng một nửa tốc độ bánh dẫn","Gấp đôi tốc độ bánh dẫn","Bằng tốc độ bánh dẫn","Luôn bằng không"],0,"Tốc độ quay tỉ lệ nghịch với đường kính bánh đai."],
["t3-04","t3","Cơ cấu tay quay – con trượt biến đổi dạng chuyển động nào?",["Chuyển động quay thành tịnh tiến qua lại","Chuyển động nhiệt thành ánh sáng","Chuyển động thẳng thành điện năng","Chuyển động âm thành quay"],0,"Cơ cấu biến đổi chuyển động quay thành chuyển động tịnh tiến qua lại."],
["t3-05","t3","Trong bộ truyền hai bánh răng ngoài ăn khớp trực tiếp, hai bánh quay như thế nào?",["Ngược chiều nhau","Cùng chiều nhau","Luôn có tốc độ bằng nhau","Một bánh không quay"],0,"Hai bánh răng ngoài tiếp xúc tại chỗ ăn khớp nên quay ngược chiều."],
["d1-01","d1","Biểu hiện nào thể hiện lao động cần cù?",["Kiên trì, chăm chỉ và hoàn thành công việc được giao","Chỉ làm khi có người giám sát","Bỏ dở việc khó để tránh cố gắng","Nhận công của người khác"],0,"Cần cù thể hiện ở sự chăm chỉ, bền bỉ và có trách nhiệm."],
["d1-02","d1","Lao động sáng tạo khác với chỉ làm theo thói quen ở điểm nào?",["Biết tìm cách làm mới, hợp lí và hiệu quả hơn","Luôn từ chối mọi cách làm khác","Không cần kiến thức hay kĩ năng","Chỉ làm nhanh mà không quan tâm chất lượng"],0,"Sáng tạo hướng tới cải tiến quy trình và tăng hiệu quả."],
["d1-03","d1","Khi gặp bài tập khó, hành động nào thể hiện cần cù và sáng tạo?",["Kiên trì tìm cách giải và thử phương pháp phù hợp","Chép lời giải mà không tìm hiểu","Bỏ qua vì chưa làm được ngay","Đổ lỗi cho đề bài"],0,"Kiên trì kết hợp tìm phương pháp phù hợp thể hiện cả hai phẩm chất."],
["d1-04","d1","Vì sao lao động cần cù, sáng tạo có ý nghĩa với học sinh?",["Giúp nâng cao năng lực, chất lượng học tập và giải quyết vấn đề","Giúp không cần tuân thủ nội quy","Thay thế hoàn toàn việc hợp tác","Đảm bảo luôn đạt điểm tuyệt đối"],0,"Thói quen học tập tích cực giúp tiến bộ và chủ động hơn."],
["d2-01","d2","Lẽ phải được hiểu phù hợp nhất là gì?",["Điều đúng đắn, phù hợp đạo lí và lợi ích chung","Điều có lợi riêng cho mình trong mọi trường hợp","Ý kiến của người nói to nhất","Điều nhiều người làm dù sai"],0,"Lẽ phải gắn với sự đúng đắn, công bằng và chuẩn mực đạo đức."],
["d2-02","d2","Khi biết một bạn bị đổ lỗi oan, hành động nào thể hiện bảo vệ lẽ phải?",["Bình tĩnh nêu sự việc mình biết và khuyến khích xác minh","Im lặng dù biết sự thật","Chia sẻ tin đồn chưa kiểm chứng","Tự ý xúc phạm người bị nghi ngờ"],0,"Bảo vệ lẽ phải cần trung thực, tôn trọng sự thật và ứng xử phù hợp."],
["d2-03","d2","Trước thông tin gây tranh cãi trên mạng, cách ứng xử nào đúng?",["Kiểm tra nguồn và đối chiếu bằng chứng trước khi chia sẻ","Chuyển tiếp ngay vì nhiều người đã gửi","Chỉ tin tiêu đề và hình ảnh","Thêm suy đoán để thông tin hấp dẫn"],0,"Kiểm chứng thông tin giúp hạn chế lan truyền tin sai."],
["d2-04","d2","Bảo vệ lẽ phải không đồng nghĩa với hành động nào?",["Dùng lời xúc phạm hoặc bạo lực để ép người khác đồng ý","Lắng nghe các bên và tìm hiểu sự thật","Trình bày ý kiến bằng lí lẽ","Tuân thủ quy định chung"],0,"Bảo vệ lẽ phải phải tôn trọng pháp luật và người khác."],
["d3-01","d3","Mục tiêu cá nhân là gì?",["Kết quả cụ thể muốn đạt được trong một thời hạn","Việc người khác bắt buộc làm thay mình","Mong muốn không cần kế hoạch","Điều không thể đánh giá"],0,"Mục tiêu cần cụ thể và có thể xác định mức độ hoàn thành."],
["d3-02","d3","Mục tiêu ngắn hạn thường có đặc điểm nào?",["Có thể thực hiện trong khoảng thời gian tương đối gần","Luôn cần nhiều năm mới đạt được","Không thể đo lường kết quả","Không cần hành động cụ thể"],0,"Mục tiêu ngắn hạn có thời gian thực hiện gần và các bước rõ ràng."],
["d3-03","d3","Một kế hoạch thực hiện mục tiêu tốt nên gồm nội dung nào?",["Việc cần làm, thời hạn, nguồn lực và cách tự đánh giá","Chỉ ghi mong muốn chung chung","Chỉ nêu kết quả không cần thời gian","Chờ người khác quyết định"],0,"Kế hoạch rõ ràng giúp theo dõi tiến độ và điều chỉnh."],
["d3-04","d3","Hành động nào góp phần bảo vệ tài nguyên thiên nhiên?",["Sử dụng tiết kiệm nước, điện và giảm chất thải","Đốt rác bừa bãi","Khai thác tài nguyên vượt nhu cầu","Xả chất thải chưa xử lí ra nguồn nước"],0,"Tiết kiệm tài nguyên và giảm ô nhiễm là hành động thiết thực."]
];
const tfData=[
{id:"tf-math-v11",type:"tf",lesson:"m2",sub:"math",stem:"Đánh giá các nhận định về hằng đẳng thức, hình học và dữ liệu.",items:[["(a−b)²=a²−2ab+b².",true,"Đây là hằng đẳng thức bình phương một hiệu."],["x²−16=(x−4)(x+4).",true,"Đây là hiệu hai bình phương."],["Hai đường chéo của mọi hình bình hành vuông góc.",false,"Không phải mọi hình bình hành đều có đường chéo vuông góc."],["Mốt là giá trị xuất hiện nhiều nhất.",true,"Đây là định nghĩa mốt."]]},
{id:"tf-literature-v11",type:"tf",lesson:"v1",sub:"literature",stem:"Đánh giá các nhận định về văn bản nghị luận và tiếng Việt.",items:[["Luận đề nêu vấn đề trung tâm mà văn bản bàn luận.",true,"Luận đề là nội dung khái quát của văn bản."],["Bằng chứng có nguồn và dữ liệu cụ thể thường dễ kiểm chứng.",true,"Nguồn xác định giúp người đọc kiểm tra."],["Đoạn quy nạp thường đặt câu chủ đề ở đầu đoạn.",false,"Đoạn quy nạp thường khái quát ở cuối."],["Từ Hán Việt luôn mang sắc thái tiêu cực.",false,"Sắc thái nghĩa phụ thuộc từ và ngữ cảnh."]]},
{id:"tf-english-v11",type:"tf",lesson:"e2",sub:"english",stem:"Check the statements about grammar and reading.",items:[["“Enjoy” is followed by a gerund.",true,"Use enjoy + V-ing."],["“Interested in” is followed by a noun or V-ing.",true,"The preposition “in” takes a noun or gerund."],["“Therefore” introduces a result.",true,"Therefore links a cause to its result."],["A reading answer may add facts that are not in the passage.",false,"Answers should be supported by the passage."]]},
{id:"tf-science-v11",type:"tf",lesson:"c1",sub:"science",stem:"Đánh giá các nhận định về Vật lí, Hóa học và Sinh học.",items:[["Áp suất bằng áp lực chia cho diện tích bị ép.",true,"p=F/S."],["Lực đẩy Archimedes hướng thẳng đứng từ dưới lên.",true,"Đây là chiều của lực đẩy."],["Khi cân bằng PTHH, có thể thay đổi chỉ số trong công thức chất.",false,"Chỉ thay hệ số, không thay chỉ số công thức."],["Phế nang là nơi trao đổi khí giữa không khí và máu.",true,"Phế nang thích hợp cho trao đổi khí."]]},
{id:"tf-technology-v11",type:"tf",lesson:"t1",sub:"technology",stem:"Đánh giá các nhận định về bản vẽ, vật liệu và truyền động.",items:[["Bản vẽ nhà thường có mặt bằng, mặt đứng và mặt cắt.",true,"Ba hình biểu diễn mô tả bố trí, hình dáng và cấu tạo."],["Tỉ lệ 1:100 nghĩa là hình vẽ lớn gấp 100 lần vật thật.",false,"Kích thước hình vẽ bằng 1/100 kích thước thực."],["Hai bánh răng ngoài ăn khớp trực tiếp quay ngược chiều.",true,"Hai bánh răng ngoài tiếp xúc tại vị trí ăn khớp."],["Gang và thép đều là hợp kim có nền sắt.",true,"Đây là hai nhóm vật liệu cơ khí phổ biến."]]},
{id:"tf-civics-v11",type:"tf",lesson:"d1",sub:"civics",stem:"Đánh giá các nhận định về lao động, lẽ phải và mục tiêu cá nhân.",items:[["Cần cù thể hiện ở sự chăm chỉ và bền bỉ.",true,"Đây là biểu hiện cơ bản của cần cù."],["Lao động sáng tạo là làm khác đi dù không hiệu quả.",false,"Sáng tạo cần hướng đến cách làm hợp lí và hiệu quả."],["Kiểm chứng thông tin trước khi chia sẻ thể hiện trách nhiệm.",true,"Việc kiểm chứng hạn chế lan truyền tin sai."],["Mục tiêu cá nhân không cần thời hạn hoặc cách đánh giá.",false,"Mục tiêu nên cụ thể, có thời hạn và cách theo dõi."]]}
];
const shortData=[
{id:"sm-v11-1",type:"short",lesson:"m1",sub:"math",stem:"Thu gọn A=3x(2x−5)−2(x²+x). Viết rõ các bước biến đổi.",guide:"Khai triển từng tích, bỏ ngoặc rồi thu gọn hạng tử đồng dạng.",key:"A=6x²−15x−2x²−2x=4x²−17x.",keywords:["4x","17x"]},
{id:"sm-v11-2",type:"short",lesson:"m4",sub:"math",stem:"Trong tam giác ABC, MN song song BC, AM=3 cm, AB=9 cm, AC=12 cm. Tính AN.",guide:"Dùng định lí Thalès: AM/AB=AN/AC.",key:"AN=12×3/9=4 cm.",keywords:["4","cm"]},
{id:"sv-v11-1",type:"short",lesson:"v1",sub:"literature",stem:"Với đoạn nghị luận về tiết kiệm nước, hãy nêu luận đề và một lí lẽ hỗ trợ luận đề.",guide:"Luận đề là ý trung tâm; lí lẽ giải thích vì sao hành động được nêu có ích.",key:"Luận đề: học sinh cần tiết kiệm nước. Lí lẽ: khóa vòi và kiểm tra rò rỉ giúp giảm lãng phí, bảo vệ nguồn nước chung.",keywords:["tiết kiệm nước","khóa vòi","rò rỉ","nguồn nước"]},
{id:"sv-v11-2",type:"short",lesson:"v3",sub:"literature",stem:"Viết bài nghị luận ngắn về trách nhiệm của học sinh đối với cộng đồng và đất nước.",guide:"Có mở bài nêu quan điểm; thân bài giải thích, phân tích biểu hiện, ý nghĩa, giải pháp và xem xét góc nhìn khác; kết bài khẳng định và liên hệ.",key:"Tự đối chiếu theo tiêu chí: quan điểm rõ; có lí lẽ và bằng chứng; phân tích tác động với cá nhân, cộng đồng, đất nước; giải pháp và liên hệ phù hợp.",keywords:["trách nhiệm","cộng đồng","đất nước","giải pháp","bằng chứng"]},
{id:"se-v11-1",type:"short",lesson:"e2",sub:"english",stem:"Rewrite without changing the meaning: “The Tay people hold the festival in spring.” Begin with “The festival …”.",guide:"Use the present simple passive: be + past participle.",key:"The festival is held by the Tay people in spring.",keywords:["festival","is held","tay people","spring"]},
{id:"se-v11-2",type:"short",lesson:"e3",sub:"english",stem:"Combine these ideas using “therefore”: “Mai practised speaking every day. Her pronunciation improved.”",guide:"Use a semicolon or a full stop before “therefore”.",key:"Mai practised speaking every day; therefore, her pronunciation improved.",keywords:["therefore","pronunciation","improved"]},
{id:"ss-v11-1",type:"short",lesson:"p1",sub:"science",stem:"Vật chiếm chỗ 0,002 m³ chất lỏng có trọng lượng riêng 10 000 N/m³. Tính lực đẩy Archimedes.",guide:"Dùng Fₐ=d·V, thay số và ghi đơn vị.",key:"Fₐ=10 000×0,002=20 N.",keywords:["20","n"]},
{id:"ss-v11-2",type:"short",lesson:"c1",sub:"science",stem:"Cân bằng phương trình Al+O₂→Al₂O₃ và giải thích cách chọn hệ số.",guide:"Đếm nguyên tử Al, O ở hai vế; chọn hệ số nguyên tối giản.",key:"4Al+3O₂→2Al₂O₃. Hai vế đều có 4 Al và 6 O.",keywords:["4al","3o2","2al2o3"]},
{id:"st-v11-1",type:"short",lesson:"t3",sub:"technology",stem:"Bộ truyền bánh răng có bánh dẫn 25 răng và bánh bị dẫn 50 răng. Tính tỉ số truyền i=z₂/z₁.",guide:"Thay số vào công thức và ghi phép chia.",key:"i=50/25=2.",keywords:["2"]},
{id:"st-v11-2",type:"short",lesson:"t1",sub:"technology",stem:"Nêu ba loại hình biểu diễn thường gặp trong bản vẽ nhà và nội dung chính của mỗi loại.",guide:"Nêu mặt bằng, mặt đứng, mặt cắt; giải thích thông tin mỗi hình thể hiện.",key:"Mặt bằng thể hiện bố trí phòng và cửa; mặt đứng thể hiện hình dáng bên ngoài; mặt cắt thể hiện cấu tạo bên trong theo mặt phẳng cắt.",keywords:["mặt bằng","mặt đứng","mặt cắt"]},
{id:"sd-v11-1",type:"short",lesson:"d1",sub:"civics",stem:"Nêu hai biểu hiện của lao động cần cù, sáng tạo trong học tập và đời sống.",guide:"Nêu một biểu hiện về sự bền bỉ và một biểu hiện về cải tiến cách làm.",key:"Cần cù: chủ động, kiên trì hoàn thành việc được giao. Sáng tạo: tìm cách giải quyết phù hợp, cải tiến cách làm để tăng hiệu quả.",keywords:["kiên trì","chủ động","hoàn thành","sáng tạo","cải tiến"]},
{id:"sd-v11-2",type:"short",lesson:"d2",sub:"civics",stem:"Em sẽ làm gì khi biết một bạn bị lan truyền thông tin sai sự thật trong lớp?",guide:"Nêu cách xác minh, không phát tán thêm, trao đổi tôn trọng và nhờ giáo viên hỗ trợ khi cần.",key:"Kiểm tra thông tin, không chia sẻ tiếp nội dung chưa xác thực, trao đổi bình tĩnh với người liên quan và nhờ giáo viên hỗ trợ để bảo vệ sự thật, danh dự của bạn.",keywords:["kiểm tra","xác minh","không chia sẻ","giáo viên","tôn trọng"]}
];
mcqData.forEach(function(item){
 const lesson=lessonAdd.find(x=>x.id===item[1]);
 const q=Q(item[0],item[1],item[2],item[3],item[4],item[5],'advanced');
 q.sub=lesson?lesson.sub:'history';bank.push(q);
});
tfBank.push(...tfData);shortBank.push(...shortData);

const activeLessons=new Set(['h3','h7','h8','h9','h11','g2','g3','g4','g5','g6','g7'].concat(lessonAdd.map(x=>x.id)));

const moreMCQ=[
["d3-05","d3","Một mục tiêu cá nhân được xem là rõ ràng khi nào?",["Nêu kết quả cụ thể, thời hạn và cách kiểm tra tiến độ","Chỉ nói muốn cố gắng hơn trong tương lai","Không xác định thời điểm cần hoàn thành","Phụ thuộc hoàn toàn vào quyết định của người khác"],0,"Mục tiêu rõ ràng cần cụ thể và có thể theo dõi."],
["d3-06","d3","Khi nguồn nước ở địa phương bị ô nhiễm, hành động nào phù hợp với trách nhiệm công dân?",["Không xả rác, báo cơ quan có trách nhiệm và tham gia bảo vệ nguồn nước","Tiếp tục xả thải vì một cá nhân không thể thay đổi","Che giấu hành vi gây ô nhiễm để tránh rắc rối","Khai thác nước ngầm tùy ý để thay thế nguồn nước"],0,"Bảo vệ môi trường cần hành động cá nhân và phối hợp cộng đồng."],
["d3-07","d3","Một kế hoạch học tập bị chậm tiến độ. Cách xử lí hợp lí nhất là gì?",["Xem nguyên nhân, điều chỉnh thời gian và tiếp tục theo dõi","Bỏ mục tiêu ngay vì kế hoạch đã không hoàn hảo","Che giấu kết quả và không thay đổi cách làm","Đổ lỗi cho người khác rồi dừng thực hiện"],0,"Theo dõi và điều chỉnh giúp mục tiêu thực tế, khả thi hơn."]
];
moreMCQ.forEach(function(item){const q=Q(item[0],item[1],item[2],item[3],item[4],item[5],'advanced');q.sub='civics';bank.push(q);});
const moreTF=[
{id:"tf-math-v11-2",type:"tf",lesson:"m1",sub:"math",stem:"Đánh giá các nhận định về phép toán với đa thức.",items:[["Khi nhân đơn thức với đa thức, cần nhân đơn thức với từng hạng tử.",true,"Đây là quy tắc phân phối phép nhân."],["Bậc của đa thức luôn bằng số hạng tử của đa thức.",false,"Bậc đa thức là bậc lớn nhất của các hạng tử."],["Các hạng tử đồng dạng có cùng phần biến với cùng số mũ.",true,"Đây là điều kiện để thu gọn hạng tử đồng dạng."],["Khi trừ một đa thức, phải đổi dấu tất cả hạng tử trong ngoặc bị trừ.",true,"Quy tắc bỏ ngoặc có dấu trừ phía trước." ]]},
{id:"tf-math-v11-3",type:"tf",lesson:"m3",sub:"math",stem:"Đánh giá các nhận định về tứ giác đặc biệt.",items:[["Mọi hình vuông đều là hình chữ nhật và hình thoi.",true,"Hình vuông đồng thời có tính chất của cả hai hình."],["Hình chữ nhật luôn có hai đường chéo vuông góc.",false,"Hai đường chéo hình chữ nhật bằng nhau, không nhất thiết vuông góc."],["Hình thoi có bốn cạnh bằng nhau.",true,"Đây là định nghĩa hình thoi."],["Tổng các góc trong tứ giác bằng 180 độ.",false,"Tổng các góc trong tứ giác bằng 360 độ."]]},
{id:"tf-math-v11-4",type:"tf",lesson:"m4",sub:"math",stem:"Đánh giá các nhận định về Thalès và đường phân giác.",items:[["Đường trung bình của tam giác song song với cạnh thứ ba.",true,"Đây là định lí đường trung bình."],["Đường trung bình của tam giác bằng đúng cạnh thứ ba.",false,"Độ dài đường trung bình bằng một nửa cạnh thứ ba."],["Tia phân giác chia cạnh đối diện thành hai đoạn tỉ lệ với hai cạnh kề.",true,"Đây là định lí đường phân giác trong tam giác."],["Nếu hai đoạn thẳng tương ứng tỉ lệ thì bất cứ đường thẳng nào cũng song song.",false,"Cần đủ điều kiện về vị trí các điểm trong tam giác theo định lí đảo."]]},
{id:"tf-lit-v11-2",type:"tf",lesson:"v2",sub:"literature",stem:"Đánh giá các nhận định về kiểu đoạn văn và lựa chọn từ ngữ.",items:[["Đoạn diễn dịch thường nêu câu chủ đề ở đầu đoạn.",true,"Các câu sau triển khai ý của câu chủ đề."],["Đoạn quy nạp thường kết thúc bằng câu khái quát.",true,"Các ý cụ thể dẫn tới nhận định chung."],["Từ Hán Việt có thể mang sắc thái khác nhau tùy ngữ cảnh.",true,"Cần xét cấu tạo và ngữ cảnh để hiểu đúng."],["Các từ gần nghĩa luôn có thể thay thế nhau trong mọi câu.",false,"Từ gần nghĩa có thể khác sắc thái và phạm vi sử dụng."]]},
{id:"tf-lit-v11-3",type:"tf",lesson:"v3",sub:"literature",stem:"Đánh giá các nhận định về bài văn nghị luận đời sống.",items:[["Mở bài cần giới thiệu vấn đề cần nghị luận.",true,"Đây là nhiệm vụ cơ bản của mở bài."],["Thân bài cần có luận điểm và lí lẽ làm rõ quan điểm.",true,"Các luận điểm triển khai vấn đề."],["Bằng chứng càng xa vấn đề càng làm bài viết thuyết phục.",false,"Bằng chứng phải liên quan trực tiếp đến luận điểm."],["Kết bài có thể khẳng định ý nghĩa và liên hệ hành động.",true,"Kết bài tổng kết và mở ra bài học phù hợp."]]},
{id:"tf-lit-v11-4",type:"tf",lesson:"v1",sub:"literature",stem:"Đánh giá việc đọc hiểu và phản biện văn bản nghị luận.",items:[["Luận điểm là ý kiến cụ thể triển khai luận đề.",true,"Luận điểm làm rõ từng phương diện của vấn đề."],["Ý kiến cá nhân tự động trở thành số liệu khách quan.",false,"Ý kiến và dữ kiện kiểm chứng được là hai loại khác nhau."],["Có thể dùng phản đề để làm rõ giới hạn của một quan điểm.",true,"Phản đề giúp lập luận có chiều sâu."],["Thông điệp phải được rút ra từ nội dung và mạch lập luận.",true,"Không nên suy diễn ngoài văn bản."]]},
{id:"tf-eng-v11-2",type:"tf",lesson:"e1",sub:"english",stem:"Check the vocabulary and pronunciation statements.",items:[["“Custom” can mean a traditional practice in a community.",true,"A custom is a usual or traditional practice."],["“Neighbour” means a person who buys goods in a shop.",false,"A customer buys goods; a neighbour lives nearby."],["The words “noise” and “choice” contain the /ɔɪ/ sound.",true,"Both contain the diphthong /ɔɪ/."],["A “longevity celebration” can honour older people.",true,"The celebration expresses respect and good wishes."]]},
{id:"tf-eng-v11-3",type:"tf",lesson:"e3",sub:"english",stem:"Check the reading and sentence transformation statements.",items:[["A reading answer should be supported by details in the passage.",true,"Answers should not invent facts."],["Present simple passive uses am/is/are + past participle.",true,"This is the standard passive structure."],["“Although” and “therefore” always have the same meaning.",false,"Although introduces contrast; therefore introduces a result."],["A sentence transformation should keep the original meaning.",true,"The form changes but the meaning stays the same."]]},
{id:"tf-eng-v11-4",type:"tf",lesson:"e2",sub:"english",stem:"Check the grammar and word-form statements.",items:[["“Enjoy” is followed by V-ing.",true,"Use enjoy + gerund."],["“More beautifully” is a comparative adverb phrase.",true,"Use more + adverb ending in -ly."],["A question tag after an affirmative present-simple clause is normally affirmative too.",false,"It is normally negative: They enjoy it, don't they?"],["An adjective can describe a noun.",true,"For example, traditional houses."]]},
{id:"tf-science-v11-2",type:"tf",lesson:"p2",sub:"science",stem:"Đánh giá các nhận định về moment lực và đòn bẩy.",items:[["Moment lực phụ thuộc độ lớn lực và cánh tay đòn.",true,"M=F·d."],["Cánh tay đòn là khoảng cách vuông góc từ trục quay đến giá lực.",true,"Đây là định nghĩa cánh tay đòn."],["Giữ nguyên lực, giảm cánh tay đòn thì moment lực tăng.",false,"Moment lực giảm khi cánh tay đòn giảm."],["Đòn bẩy hoạt động quanh một điểm tựa.",true,"Điểm tựa là bộ phận cơ bản của đòn bẩy."]]},
{id:"tf-science-v11-3",type:"tf",lesson:"c1",sub:"science",stem:"Đánh giá các nhận định về mol, phương trình và dung dịch.",items:[["Trong phương trình hóa học cân bằng, số nguyên tử mỗi nguyên tố được bảo toàn.",true,"Số nguyên tử mỗi nguyên tố ở hai vế phải bằng nhau."],["Có thể thay chỉ số trong công thức hóa học để cân bằng phương trình.",false,"Chỉ thay hệ số trước công thức."],["n=m/M là công thức tính số mol từ khối lượng.",true,"Lấy khối lượng chia khối lượng mol."],["C% được tính bằng khối lượng dung dịch chia khối lượng chất tan.",false,"C%=m chất tan/m dung dịch×100%."]]},
{id:"tf-science-v11-4",type:"tf",lesson:"b1",sub:"science",stem:"Đánh giá các nhận định về hô hấp, bài tiết và điều hòa cơ thể.",items:[["Phế nang là nơi diễn ra trao đổi khí với máu.",true,"Mạng mao mạch bao quanh phế nang."],["Thận tham gia lọc máu và tạo nước tiểu.",true,"Thận là cơ quan chính của hệ bài tiết nước tiểu."],["Hệ thần kinh không tham gia điều hòa hoạt động các cơ quan.",false,"Hệ thần kinh điều khiển và phối hợp hoạt động."],["Ổn định nội môi giúp tế bào hoạt động trong điều kiện phù hợp.",true,"Cân bằng nội môi là điều kiện quan trọng cho hoạt động sống."]]},
{id:"tf-tech-v11-2",type:"tf",lesson:"t1",sub:"technology",stem:"Đánh giá các nhận định về hình biểu diễn và kích thước bản vẽ.",items:[["Mặt bằng thể hiện cách bố trí phòng và cửa nhìn từ trên xuống.",true,"Mặt bằng thể hiện bố trí không gian."],["Mặt đứng thể hiện cấu tạo bên trong theo mặt phẳng cắt.",false,"Mặt cắt mới thể hiện cấu tạo bên trong."],["Tỉ lệ 1:100 nghĩa là kích thước vẽ bằng 1/100 kích thước thực.",true,"Đây là ý nghĩa của tỉ lệ thu nhỏ."],["Có thể bỏ qua kích thước khi đọc bản vẽ chế tạo.",false,"Kích thước là thông tin kỹ thuật bắt buộc."]]},
{id:"tf-tech-v11-3",type:"tf",lesson:"t2",sub:"technology",stem:"Đánh giá các nhận định về vật liệu và dụng cụ cơ khí.",items:[["Gang và thép đều là hợp kim nền sắt.",true,"Cả hai đều thuộc nhóm vật liệu kim loại đen."],["Mọi loại chất dẻo đều có thể nung nóng tạo hình lại vô hạn.",false,"Chất dẻo nhiệt rắn không mềm chảy như nhiệt dẻo."],["Dụng cụ phải phù hợp với vật liệu và thao tác.",true,"Chọn đúng dụng cụ giúp làm việc hiệu quả và an toàn."],["Có thể dùng dụng cụ nứt gãy nếu thao tác nhẹ.",false,"Dụng cụ hỏng cần được thay hoặc sửa đúng cách."]]},
{id:"tf-tech-v11-4",type:"tf",lesson:"t3",sub:"technology",stem:"Đánh giá các nhận định về truyền chuyển động.",items:[["Hai bánh răng ngoài ăn khớp quay ngược chiều.",true,"Các răng tác động trực tiếp tại chỗ ăn khớp."],["Trong bộ truyền đai không trượt, tốc độ quay tỉ lệ thuận với đường kính bánh.",false,"Tốc độ quay tỉ lệ nghịch với đường kính bánh."],["Tay quay – con trượt biến đổi quay thành tịnh tiến qua lại.",true,"Đây là công dụng cơ cấu."],["Tăng đường kính bánh bị dẫn, giữ các yếu tố khác, sẽ làm tốc độ bánh bị dẫn tăng.",false,"Bánh bị dẫn lớn hơn quay chậm hơn."]]},
{id:"tf-civics-v11-2",type:"tf",lesson:"d1",sub:"civics",stem:"Đánh giá các nhận định về cần cù và sáng tạo trong lao động.",items:[["Cần cù thể hiện ở sự bền bỉ và hoàn thành việc được giao.",true,"Đây là biểu hiện của trách nhiệm và chăm chỉ."],["Sáng tạo là thay đổi cách làm dù làm giảm chất lượng.",false,"Sáng tạo cần hướng đến hiệu quả và chất lượng."],["Chủ động tìm phương pháp học phù hợp thể hiện tính sáng tạo.",true,"Biết cải tiến cách học là biểu hiện sáng tạo."],["Trì hoãn và để người khác làm thay thể hiện cần cù.",false,"Đó là biểu hiện thiếu trách nhiệm."]]},
{id:"tf-civics-v11-3",type:"tf",lesson:"d2",sub:"civics",stem:"Đánh giá các nhận định về tôn trọng và bảo vệ lẽ phải.",items:[["Bảo vệ lẽ phải cần dựa vào sự thật và lí lẽ.",true,"Cần kiểm chứng thông tin và ứng xử bình tĩnh."],["Ý kiến của số đông luôn đúng trong mọi trường hợp.",false,"Cần đánh giá bằng chứng và nguyên tắc đúng đắn."],["Không chia sẻ tin chưa kiểm chứng là hành động có trách nhiệm.",true,"Điều này hạn chế lan truyền thông tin sai."],["Có thể dùng bạo lực để buộc người khác chấp nhận lẽ phải.",false,"Bảo vệ lẽ phải phải tôn trọng pháp luật và người khác."]]},
{id:"tf-civics-v11-4",type:"tf",lesson:"d3",sub:"civics",stem:"Đánh giá các nhận định về mục tiêu cá nhân và bảo vệ môi trường.",items:[["Mục tiêu cá nhân nên cụ thể và có thời hạn.",true,"Mục tiêu rõ giúp theo dõi kết quả."],["Kế hoạch không cần bước thực hiện.",false,"Kế hoạch cần các hành động và mốc thời gian."],["Tiết kiệm nước và điện góp phần bảo vệ tài nguyên.",true,"Đây là hành động thiết thực."],["Khi gặp trở ngại, có thể điều chỉnh kế hoạch phù hợp.",true,"Điều chỉnh giúp mục tiêu khả thi hơn."]]}
];
tfBank.push(...moreTF);


const v12MCQ=[
["m1-v12-01","m1","Cho P(x)=2x²−3x+4 và Q(x)=−x²+5x−7. P(x)+Q(x) bằng?",["x²+2x−3","3x²+2x−3","x²−8x+11","x²+2x+11"],0,"Cộng các hệ số của hạng tử cùng bậc: (2−1)x²+(−3+5)x+(4−7)."],
["m1-v12-02","m1","Tính (x−2)(x+2)−(x−1)².",["2x−5","2x+5","x²−5","3x−5"],0,"Hiệu hai bình phương là x²−4; trừ (x²−2x+1) được 2x−5."],
["m1-v12-03","m1","Đa thức nào sau đây có bậc bằng 4?",["3x²y²−2xy+1","x³+2x","5x²−x+4","7xy²−3"],0,"Bậc hạng tử 3x²y² là 2+2=4 và là bậc lớn nhất."],
["m1-v12-04","m1","Tìm hệ số của x² trong (2x−1)(x²+3x−4).",["5","6","−5","−2"],0,"Khai triển: 2x³+6x²−8x−x²−3x+4, hệ số x² là 5."],
["m2-v12-01","m2","Phân tích 4x²−12xy+9y² thành nhân tử.",["(2x−3y)²","(2x+3y)²","(4x−3y)²","(2x−9y)²"],0,"Đây là bình phương của hiệu 2x và 3y."],
["m2-v12-02","m2","Phân tích x³−8 thành nhân tử.",["(x−2)(x²+2x+4)","(x−2)(x²−2x+4)","(x+2)(x²−2x+4)","(x−4)(x²+2x+2)"],0,"Dùng hiệu hai lập phương a³−b³=(a−b)(a²+ab+b²)."],
["m2-v12-03","m2","Giá trị của biểu thức x²−6x+9 tại x=−2 là bao nhiêu?",["25","1","13","−7"],0,"Biểu thức bằng (x−3)²; thay x=−2 được (−5)²=25."],
["m2-v12-04","m2","Phân tích 3x(x−2)−5(x−2) thành nhân tử.",["(x−2)(3x−5)","(x+2)(3x−5)","(x−2)(3x+5)","(3x−2)(x−5)"],0,"Đặt nhân tử chung (x−2)."],
["m3-v12-01","m3","Một hình thang cân có hai góc kề một đáy lần lượt là 3x+10° và 5x−20°. Giá trị x là?",["15","20","30","35"],0,"Hai góc kề một đáy của hình thang cân bằng nhau: 3x+10=5x−20, suy ra 30=2x và x=15."],
["m3-v12-02","m3","Một hình bình hành có hai cạnh kề dài 7 cm và 11 cm. Chu vi bằng?",["36 cm","18 cm","77 cm","22 cm"],0,"Chu vi hình bình hành bằng 2(7+11)=36 cm."],
["m3-v12-03","m3","Hình chữ nhật có hai cạnh 6 cm và 8 cm. Độ dài mỗi đường chéo là?",["10 cm","12 cm","14 cm","7 cm"],0,"Áp dụng định lí Pythagore: căn(6²+8²)=10 cm."],
["m3-v12-04","m3","Một hình thoi có hai đường chéo dài 10 cm và 24 cm. Cạnh hình thoi dài bao nhiêu?",["13 cm","12 cm","17 cm","26 cm"],0,"Hai đường chéo vuông góc và cắt nhau tại trung điểm; cạnh là căn(5²+12²)=13 cm."],
["m4-v12-01","m4","Trong tam giác ABC, DE song song BC, AD/AB=2/5. Tỉ số DE/BC bằng?",["2/5","3/5","5/2","1/5"],0,"Theo định lí Thalès, DE/BC=AD/AB=2/5."],
["m4-v12-02","m4","Tia phân giác của góc A cắt BC tại D. Biết AB=6 cm, AC=9 cm, BC=10 cm. BD bằng?",["4 cm","5 cm","6 cm","3 cm"],0,"BD/DC=6/9=2/3 và BD+DC=10 nên BD=4 cm."],
["m4-v12-03","m4","Trong tam giác ABC, M và N lần lượt là trung điểm AB, AC. Nếu BC=18 cm thì MN bằng?",["9 cm","18 cm","6 cm","36 cm"],0,"Đường trung bình bằng một nửa cạnh thứ ba."],
["m5-v12-01","m5","Dãy số 4, 6, 6, 8, 11, 13 có khoảng biến thiên bằng?",["9","7","8","17"],0,"Khoảng biến thiên bằng giá trị lớn nhất trừ nhỏ nhất: 13−4=9."],
["m5-v12-02","m5","Bảng tần số có các giá trị 1,2,3 với tần số 2,5,3. Tổng số quan sát là?",["10","8","3","15"],0,"Tổng tần số là 2+5+3=10."],
["m5-v12-03","m5","Nếu một biểu đồ cột biểu diễn số sách đọc được theo từng tháng, chiều cao mỗi cột thể hiện gì?",["Số sách tương ứng với tháng đó","Tên tháng","Tỉ lệ bản đồ","Thứ tự chữ cái"],0,"Trục tung biểu diễn đại lượng, chiều cao cột thể hiện giá trị tương ứng."],
["v1-v12-01","v1","Đọc đoạn: “Thói quen đọc mỗi ngày không chỉ mở rộng vốn hiểu biết mà còn giúp người đọc kiểm tra thông tin trước khi tin vào một kết luận.” Nhận định nào là luận điểm chính?",["Đọc thường xuyên góp phần phát triển hiểu biết và tư duy kiểm chứng.","Mọi thông tin trên mạng đều sai.","Chỉ cần đọc sách giấy mới có kiến thức.","Đọc sách không liên quan đến tư duy."],0,"Câu nêu khái quát lợi ích của đọc thường xuyên; các ý sau cần làm rõ."],
["v1-v12-02","v1","Trong nghị luận, một phản đề phù hợp có tác dụng gì?",["Làm rõ giới hạn của quan điểm và tăng tính đa chiều.","Thay thế hoàn toàn luận đề.","Loại bỏ nhu cầu đưa bằng chứng.","Chuyển văn bản thành truyện kể."],0,"Phản đề được xem xét, phản biện hợp lí giúp lập luận chặt chẽ."],
["v1-v12-03","v1","Một văn bản đưa số liệu nhưng không nêu nguồn. Cách tiếp nhận nào phù hợp?",["Thận trọng, tìm nguồn và phương pháp thu thập để kiểm chứng.","Mặc nhiên coi số liệu là chính xác.","Chia sẻ ngay vì có con số cụ thể.","Bỏ qua toàn bộ văn bản mà không đọc."],0,"Số liệu cần nguồn và ngữ cảnh mới đánh giá được độ tin cậy."],
["v2-v12-01","v2","Trong câu “Dù trời đã khuya, bạn vẫn miệt mài học tập”, quan hệ giữa hai vế là gì?",["Tương phản/nhượng bộ","Nguyên nhân – kết quả","Liệt kê","Giải thích đồng nghĩa"],0,"Từ “dù” biểu thị quan hệ nhượng bộ giữa hoàn cảnh và hành động."],
["v2-v12-02","v2","Từ nào có sắc thái trang trọng hơn trong cặp “chết – hi sinh” khi nói về người ngã xuống vì Tổ quốc?",["Hi sinh","Chết","Cả hai luôn đồng sắc thái","Không từ nào phù hợp"],0,"“Hi sinh” mang sắc thái trang trọng, thể hiện sự trân trọng."],
["v3-v12-01","v3","Khi viết nghị luận về một vấn đề đời sống, điều nào giúp tránh lập luận phiến diện?",["Xem xét nhiều phía và cân nhắc ý kiến khác trước khi kết luận.","Chỉ tìm ví dụ ủng hộ ý kiến của mình.","Dùng cảm xúc thay cho lí lẽ.","Không cần phân biệt nguyên nhân và hậu quả."],0,"Nhìn đa chiều giúp đánh giá vấn đề đầy đủ hơn."],
["v3-v12-02","v3","Bằng chứng trải nghiệm cá nhân nên được sử dụng thế nào?",["Gắn với luận điểm, nêu rõ bối cảnh và không khái quát quá mức.","Coi một trải nghiệm là đúng cho mọi người.","Thay thế mọi dữ liệu khách quan.","Chỉ kể dài mà không phân tích."],0,"Trải nghiệm là minh họa hữu ích nhưng cần đúng phạm vi."],
["e1-v12-01","e1","Choose the correct word: “Many young people enjoy learning about their ethnic ______.”",["heritage","appliance","deadline","traffic"],0,"Heritage refers to traditions, culture and history passed down through generations."],
["e1-v12-02","e1","Choose the correct phrase: “be proud ___ your culture”.",["of","for","at","with"],0,"The fixed structure is “be proud of”."],
["e1-v12-03","e1","Which word is a noun?",["tradition","traditional","traditionally","traditioned"],0,"“Tradition” is a noun; “traditional” is an adjective."],
["e2-v12-01","e2","Choose the correct sentence.",["Although the road was crowded, we arrived on time.","Although the road was crowded, but we arrived on time.","Despite the road was crowded, we arrived on time.","Although was crowded the road, arrived we."],0,"“Although” introduces a clause; do not add “but” in the same structure."],
["e2-v12-02","e2","Choose the correct form: “She speaks English ______ than last year.”",["more confidently","confident","most confidently","confidentlier"],0,"The comparative adverb is “more confidently”."],
["e2-v12-03","e2","Choose the correct passive form: “People celebrate the festival every year.”",["The festival is celebrated every year.","The festival celebrated every year.","The festival is celebrate every year.","People are celebrated by the festival."],0,"Present simple passive: is + past participle."],
["e3-v12-01","e3","Read: “The community library opens at weekends. Volunteers organise reading sessions, and students can borrow books without paying a fee.” What can students do?",["Borrow books for free.","Buy books at a discount.","Attend only on weekdays.","Work as paid librarians."],0,"The passage directly states borrowing is free."],
["e3-v12-02","e3","Which detail shows community participation in the library?",["Volunteers organise reading sessions.","The library sells school uniforms.","Students must pay a fee.","The building closes permanently."],0,"Volunteers are described as organising sessions."],
["p1-v12-01","p1","Một lực 120 N tác dụng lên diện tích 0,04 m². Áp suất tạo ra là?",["3 000 Pa","480 Pa","30 Pa","12 000 Pa"],0,"p=F/S=120/0,04=3 000 Pa."],
["p1-v12-02","p1","Một vật có trọng lượng 18 N, lực đẩy Archimedes tác dụng lên vật là 12 N. Hợp lực theo phương thẳng đứng hướng nào?",["Hướng xuống, độ lớn 6 N","Hướng lên, độ lớn 6 N","Hướng xuống, độ lớn 30 N","Cân bằng"],0,"Trọng lực lớn hơn lực đẩy 6 N nên hợp lực hướng xuống."],
["p1-v12-03","p1","Khi tăng diện tích bị ép lên 2 lần, giữ nguyên áp lực, áp suất thay đổi thế nào?",["Giảm còn một nửa","Tăng gấp đôi","Không đổi","Tăng gấp bốn"],0,"p=F/S nên diện tích tăng gấp đôi làm áp suất giảm một nửa."],
["p2-v12-01","p2","Một lực 20 N có cánh tay đòn 0,15 m. Moment lực là?",["3 N·m","0,75 N·m","20,15 N·m","133,3 N·m"],0,"M=F·d=20×0,15=3 N·m."],
["p2-v12-02","p2","Khi giá của lực đi qua trục quay, moment lực đối với trục đó bằng?",["0","Bằng độ lớn lực","Lớn nhất","Không xác định"],0,"Cánh tay đòn bằng 0 nên moment lực bằng 0."],
["p2-v12-03","p2","Hai vật nhiễm điện cùng loại đặt gần nhau thường có hiện tượng gì?",["Đẩy nhau","Hút nhau","Không tác dụng lực","Luôn trung hòa ngay"],0,"Hai điện tích cùng dấu đẩy nhau."],
["c1-v12-01","c1","Theo định luật bảo toàn khối lượng, tổng khối lượng chất tham gia phản ứng so với tổng khối lượng sản phẩm như thế nào?",["Bằng nhau","Luôn lớn hơn","Luôn nhỏ hơn","Không có mối liên hệ"],0,"Trong hệ kín, tổng khối lượng được bảo toàn."],
["c1-v12-02","c1","Cho 0,5 mol chất có khối lượng mol 40 g/mol. Khối lượng chất là?",["20 g","80 g","40,5 g","0,0125 g"],0,"m=n·M=0,5×40=20 g."],
["c1-v12-03","c1","Hòa tan 20 g muối vào 180 g nước. Nồng độ phần trăm là?",["10%","20%","11,1%","90%"],0,"Khối lượng dung dịch 200 g; C%=20/200×100%=10%."],
["b1-v12-01","b1","Khi cơ thể vận động, nhịp thở thường tăng vì sao?",["Cơ thể cần trao đổi O₂ và CO₂ nhanh hơn.","Phế nang ngừng hoạt động.","Thận ngừng lọc máu.","Hệ tuần hoàn dừng vận chuyển khí."],0,"Hoạt động cơ tăng làm nhu cầu oxygen và thải carbon dioxide tăng."],
["b1-v12-02","b1","Đơn vị chức năng của thận là gì?",["N nephron (đơn vị thận)","Phế nang","Nơron","Tiểu cầu"],0,"Nephron là đơn vị cấu tạo và chức năng của thận."],
["b1-v12-03","b1","Phản xạ là gì?",["Phản ứng của cơ thể trả lời kích thích thông qua hệ thần kinh.","Sự co cơ không liên quan thần kinh.","Quá trình lọc máu ở thận.","Sự trao đổi khí ở phế nang."],0,"Phản xạ có sự tham gia của hệ thần kinh và cung phản xạ."],
["t1-v12-01","t1","Trong phép chiếu vuông góc, hình chiếu bằng thu được khi nhìn vật từ hướng nào?",["Từ trên xuống","Từ dưới lên","Từ trái sang phải","Từ phía sau"],0,"Hình chiếu bằng biểu diễn vật thể khi nhìn từ trên xuống."],
["t1-v12-02","t1","Kí hiệu kích thước trên bản vẽ thường gồm những thành phần nào?",["Đường gióng, đường kích thước và con số kích thước","Chỉ màu sắc của chi tiết","Tên nhà sản xuất và giá thành","Ảnh chụp vật thể"],0,"Đường gióng và đường kích thước xác định phạm vi, con số ghi trị số."],
["t2-v12-01","t2","Vật liệu nào thường có khả năng dẫn điện tốt?",["Đồng","Cao su","Gỗ khô","Nhựa"],0,"Đồng là kim loại dẫn điện tốt và được dùng làm dây dẫn."],
["t2-v12-02","t2","Mục đích chính của việc bảo hộ lao động trong xưởng cơ khí là gì?",["Giảm nguy cơ tai nạn và bảo vệ sức khỏe người lao động.","Tăng tốc độ bất kể rủi ro.","Thay thế mọi quy trình kỹ thuật.","Làm sản phẩm nặng hơn."],0,"Bảo hộ và quy trình an toàn nhằm giảm rủi ro trong sản xuất."],
["t3-v12-01","t3","Một cặp bánh răng có z₁=18, z₂=54. Tỉ số truyền i=z₂/z₁ bằng?",["3","2","0,3","72"],0,"i=54/18=3."],
["t3-v12-02","t3","Trong bộ truyền xích, bộ phận nào ăn khớp với xích?",["Đĩa xích","Bánh đà trơn","Trục vít","Con trượt"],0,"Xích ăn khớp với răng của đĩa xích."],
["d1-v12-01","d1","Biểu hiện nào cho thấy sự cần cù trong học tập?",["Chủ động ôn tập đều đặn và hoàn thành nhiệm vụ đúng hạn.","Chỉ học khi sắp kiểm tra.","Chép bài mà không hiểu.","Bỏ dở khi gặp câu khó."],0,"Cần cù thể hiện qua tính bền bỉ và trách nhiệm."],
["d1-v12-02","d1","Một cách thể hiện lao động sáng tạo là gì?",["Đề xuất cách làm mới giúp tiết kiệm thời gian mà vẫn bảo đảm chất lượng.","Làm khác quy trình dù gây lỗi.","Che giấu sai sót.","Không tiếp nhận góp ý."],0,"Sáng tạo hướng đến hiệu quả và chất lượng."],
["d2-v12-01","d2","Khi phát hiện bạn bị hiểu lầm, cách bảo vệ lẽ phải phù hợp là gì?",["Trình bày sự việc mình biết một cách bình tĩnh và khuyến khích kiểm chứng.","Đăng bài công kích người khác.","Lan truyền tin chưa kiểm chứng.","Im lặng để tránh mọi trách nhiệm."],0,"Bảo vệ lẽ phải cần trung thực, có căn cứ và ứng xử tôn trọng."],
["d2-v12-02","d2","Tại sao cần kiểm chứng thông tin trước khi chia sẻ?",["Tránh lan truyền thông tin sai và gây ảnh hưởng đến người khác.","Để tin đồn lan nhanh hơn.","Để không cần đọc nội dung.","Vì mọi thông tin đều sai."],0,"Kiểm chứng giúp tôn trọng sự thật và trách nhiệm cộng đồng."],
["d3-v12-01","d3","Một mục tiêu học tập có thể đo lường được là mục tiêu nào?",["Hoàn thành 20 bài luyện trong 4 tuần và kiểm tra kết quả mỗi tuần.","Học thật giỏi vào một ngày nào đó.","Cố gắng nhiều hơn nếu có thời gian.","Trở thành người giỏi nhất mà không có tiêu chí."],0,"Mục tiêu có con số và mốc thời gian dễ theo dõi."],
["d3-v12-02","d3","Hành động nào thể hiện tiết kiệm tài nguyên ở trường?",["Tắt đèn, quạt khi rời lớp và dùng nước vừa đủ.","Để vòi nước chảy khi không sử dụng.","In mọi tài liệu một mặt dù không cần.","Vứt đồ còn dùng được."],0,"Tiết kiệm điện, nước và vật liệu là hành động thiết thực."]
];
const v12TF=[
{id:"tf-math-v12",type:"tf",lesson:"m1",sub:"math",stem:"Kiểm tra các nhận định về đa thức và hình học.",items:[["Bậc của đơn thức 3x²y³ là 5.",true,"Tổng số mũ là 2+3=5."],["(a+b)²=a²+b².",false,"Còn thiếu hạng tử giữa 2ab."],["Hai đường chéo hình chữ nhật bằng nhau.",true,"Đây là tính chất của hình chữ nhật."],["Trong mọi hình bình hành, hai đường chéo vuông góc.",false,"Chỉ một số hình bình hành đặc biệt có tính chất đó."]]},
{id:"tf-literature-v12",type:"tf",lesson:"v1",sub:"literature",stem:"Kiểm tra cách nhận diện và đánh giá lập luận.",items:[["Luận đề là vấn đề trung tâm của văn bản nghị luận.",true,"Luận đề bao quát vấn đề được bàn luận."],["Bằng chứng cần liên quan tới luận điểm.",true,"Bằng chứng lạc đề không tăng sức thuyết phục."],["Ý kiến cá nhân luôn là bằng chứng khách quan.",false,"Ý kiến cần phân biệt với dữ kiện kiểm chứng được."],["Phản biện có thể giúp làm rõ giới hạn của một quan điểm.",true,"Phản biện hợp lí làm lập luận đa chiều."]]},
{id:"tf-english-v12",type:"tf",lesson:"e2",sub:"english",stem:"Check the grammar and vocabulary statements.",items:[["“Be proud of” is a correct expression.",true,"The adjective proud is followed by of."],["“Although” should normally be paired with “but” in the same clause.",false,"Use although without adding but in the same clause."],["“The festival is celebrated” is present simple passive.",true,"It uses is + past participle."],["“Tradition” is an adjective.",false,"Tradition is a noun; traditional is an adjective."]]},
{id:"tf-science-v12",type:"tf",lesson:"p1",sub:"science",stem:"Kiểm tra các nhận định về áp suất và lực.",items:[["Áp suất bằng áp lực chia cho diện tích bị ép.",true,"p=F/S."],["Tăng diện tích bị ép khi lực không đổi sẽ làm áp suất tăng.",false,"Diện tích tăng thì áp suất giảm."],["Lực đẩy Archimedes hướng thẳng đứng lên trên.",true,"Đây là hướng của lực đẩy."],["Khi vật chìm hoàn toàn, lực đẩy phụ thuộc vào độ sâu của vật.",false,"Nếu thể tích chiếm chỗ và chất lỏng không đổi thì lực đẩy không đổi."]]},
{id:"tf-technology-v12",type:"tf",lesson:"t1",sub:"technology",stem:"Kiểm tra kiến thức về hình chiếu và an toàn.",items:[["Hình chiếu bằng được quan sát từ trên xuống.",true,"Đó là hướng quan sát của hình chiếu bằng."],["Con số kích thước trên bản vẽ có thể bị bỏ qua khi chế tạo.",false,"Kích thước là thông tin kỹ thuật thiết yếu."],["Đồng là vật liệu dẫn điện tốt.",true,"Đồng được dùng phổ biến làm dây dẫn."],["Trang bị bảo hộ giúp giảm nguy cơ tai nạn.",true,"Đây là mục tiêu cơ bản của an toàn lao động."]]},
{id:"tf-civics-v12",type:"tf",lesson:"d1",sub:"civics",stem:"Kiểm tra các nhận định về phẩm chất và mục tiêu cá nhân.",items:[["Cần cù gắn với sự chăm chỉ và bền bỉ.",true,"Đây là biểu hiện cơ bản của cần cù."],["Sáng tạo không cần quan tâm đến chất lượng.",false,"Sáng tạo cần hướng đến hiệu quả và chất lượng."],["Mục tiêu cụ thể có thể có con số và thời hạn.",true,"Các tiêu chí giúp theo dõi tiến độ."],["Kiểm chứng thông tin góp phần tôn trọng lẽ phải.",true,"Kiểm chứng giúp hạn chế tin sai."]]}
];
v12MCQ.forEach(item=>{
 const q=Q(item[0],item[1],item[2],item[3],item[4],item[5],"advanced");
 q.sub=lessonAdd.find(x=>x.id===item[1]).sub;
 bank.push(q);
});
v12TF.forEach(q=>tfBank.push(q));

function subjectName(id){const s=catalog.find(x=>x.id===id);return s?s.name:'Tổng hợp';}
function lessonName(id){const l=lessons.find(x=>x.id===id);if(!l)return 'Tổng hợp';return (l.part||subjectName(l.sub))+' · '+(l.n?'Mạch '+l.n+' · ':'')+l.title;}
function buildLesson(item){const title=item.title.length>78?item.title.slice(0,75)+'…':item.title;return '<div class="lesson-row" data-lesson="'+item.id+'"><div class="lesson-no">'+String(item.n).padStart(2,'0')+'</div><div class="lesson-name" title="'+item.title+'">'+title+'</div><button type="button" aria-label="Luyện '+item.title+'">LUYỆN ↗</button></div>';}
function renderCatalog(){
 const active=catalog.filter(x=>x.outline);
 $('subjectLibraryGrid').innerHTML=catalog.map(function(s){
  const n=lessons.filter(x=>x.sub===s.id).length;
  const badge=s.outline?'<span class="subject-status">CÓ ĐỀ CƯƠNG</span>':'<span class="subject-status pending">CHỜ ĐỀ CƯƠNG</span>';
  const start=s.outline?'<button type="button" class="subject-start" data-start-subject="'+s.id+'">BẮT ĐẦU ÔN ↗</button>':'<button class="subject-start" disabled>CHƯA MỞ ĐỀ THI</button>';
  return '<article class="subject-card"><div class="subject-card-top"><div class="subject-code">'+s.abbr+'</div>'+badge+'</div><h3>'+s.name+'</h3><p>'+s.detail+'</p><div class="subject-book">SGK: '+s.book+(n?' · '+n+' mạch':'')+'</div><div class="subject-card-actions">'+start+'<a class="subject-reader" href="'+s.url+'" target="_blank" rel="noopener">MỞ SGK SỐ ↗</a></div></article>';
 }).join('');
 $('syllabusTabs').innerHTML='<button class="subject-tab active" data-tab="all">TẤT CẢ</button>'+active.map(x=>'<button class="subject-tab" data-tab="'+x.id+'">'+x.name.toUpperCase()+'</button>').join('');
 $('lessonGroups').innerHTML=active.map(function(s){const rows=lessons.filter(x=>x.sub===s.id);return rows.length?'<div class="lesson-group" data-subject="'+s.id+'"><h3>'+s.name.toUpperCase()+' / '+rows.length+' MẠCH</h3>'+rows.map(buildLesson).join('')+'</div>':'';}).join('');
 $('lessonSelect').innerHTML='<option value="">Chọn mạch kiến thức</option>'+lessons.map(x=>'<option value="'+x.id+'">'+lessonName(x.id)+'</option>').join('');
 document.querySelectorAll('.subject-tab').forEach(button=>button.addEventListener('click',function(){document.querySelectorAll('.subject-tab').forEach(x=>x.classList.remove('active'));button.classList.add('active');document.querySelectorAll('.lesson-group').forEach(g=>g.classList.toggle('hidden',button.dataset.tab!=='all'&&g.dataset.subject!==button.dataset.tab));}));
 document.querySelectorAll('[data-start-subject]').forEach(button=>button.addEventListener('click',()=>openSetup(button.dataset.startSubject)));
 document.querySelectorAll('[data-lesson]').forEach(row=>row.addEventListener('click',()=>openLesson(row.dataset.lesson)));
 $('statQuestions').textContent=bank.length;
}
function poolsFor(scope){const pools={mcq:bank.filter(q=>activeLessons.has(q.lesson)),tf:tfBank.filter(q=>activeLessons.has(q.lesson)),short:shortBank.filter(q=>activeLessons.has(q.lesson))};if(scope!=='all')Object.keys(pools).forEach(k=>pools[k]=pools[k].filter(q=>q.sub===scope));return pools;}
function pickScoped(list,count,scope,level){
 const subjects=scope==='all'?[...new Set(list.map(q=>q.sub))]:[scope],grouped=new Map(subjects.map(s=>[s,list.filter(q=>q.sub===s)])),out=[];let i=0,remain=count,guard=0;
 while(remain>0&&guard<count*subjects.length+10){const s=subjects[i%subjects.length],arr=grouped.get(s)||[];if(arr.length){const q=levelPick(arr,1,level)[0];if(q){out.push(q);grouped.set(s,arr.filter(x=>x.id!==q.id));remain--;}}i++;guard++;if(subjects.every(s=>(grouped.get(s)||[]).length===0))break;}
 return shuffle(out);
}
function countsFor(total){if(total===20)return{mcq:14,tf:4,short:2};if(total===40)return{mcq:32,tf:5,short:3};if(total===60)return{mcq:50,tf:7,short:3};if(total===80)return{mcq:68,tf:8,short:4};if(total===100)return{mcq:85,tf:10,short:5};return{mcq:14,tf:4,short:2};}
function updateFormatOptions(){
 const scope=$('scopeSelect').value;
 if(scope!=='literature'&&$('formatSelect').value==='literature-paper')$('formatSelect').value='mixed';
 const format=$('formatSelect').value,p=poolsFor(scope),a={mcq:p.mcq.length,tf:p.tf.length,short:p.short.length};let opts=[];
 if(format==='mixed')opts=[20,40,60,80,100].filter(n=>a.mcq+a.tf+a.short>=n);
 if(format==='mcq')opts=[10,14,20,30,40,60,80,100].filter(n=>a.mcq>=n);
 if(format==='tf')opts=[2,4,6,8,10,12,16,20].filter(n=>a.tf>=n);
 if(format==='short')opts=[1,2,3,4,6,8,10].filter(n=>a.short>=n);
 if(format==='literature-paper')opts=scope==='literature'&&p.mcq.filter(q=>q.lesson==='v1').length>=7&&p.short.some(q=>q.id==='sv-v11-2')?[8]:[];
 const labels={mixed:n=>n+' câu · đề hỗn hợp',mcq:n=>n+' câu · trắc nghiệm',tf:n=>n+' nhóm nhận định',short:n=>n+' câu tự luận','literature-paper':n=>'8 phần · đọc hiểu + viết'};
 if(!opts.length)opts=[0];const old=Number($('countSelect').value);
 $('countSelect').innerHTML=opts.map(n=>'<option value="'+n+'">'+(labels[format]||labels.mixed)(n)+'</option>').join('');
 $('countSelect').value=String(opts.includes(old)?old:(opts.includes(20)?20:(opts.includes(14)?14:(opts.includes(4)?4:opts[0]))));
 $('countField').style.display=setupMode==='lesson'||format==='literature-paper'?'none':'block';
 $('countSelect').disabled=opts[0]===0||format==='literature-paper';
 const lit=$('formatSelect').querySelector('option[value="literature-paper"]');if(lit)lit.disabled=scope!=='literature';
 if(scope!=='literature'&&format==='literature-paper')$('formatSelect').value='mixed';
}
function openSetup(mode,lessonId){
 setupMode=mode;presetLesson=lessonId||null;$('setupOverlay').classList.add('show');$('lessonField').style.display=mode==='lesson'?'grid':'none';
 const subject=catalog.find(x=>x.id===mode&&x.outline);$('scopeSelect').value=subject?subject.id:'all';
 if(mode==='lesson'&&lessonId){const l=lessons.find(x=>x.id===lessonId);$('lessonSelect').value=lessonId;$('scopeSelect').value=l?l.sub:'all';}
 $('formatSelect').value=(mode!=='lesson'&&$('scopeSelect').value==='literature')?'literature-paper':'mixed';
 $('setupTitle').textContent=mode==='lesson'?'Luyện tập theo mạch kiến thức.':subject?'Ôn tập môn '+subject.name+'.':mode==='random'?'Tạo đề ngẫu nhiên.':'Thi thử học kì I · 8 môn.';
 $('timeSelect').value=mode==='lesson'?'15':$('scopeSelect').value==='literature'?'90':subject?'30':'60';
 updateFormatOptions();updateSetupSummary();
}
function openLesson(id){openSetup('lesson',id);}
function updateSetupSummary(){
 const scope=$('scopeSelect').value,format=$('formatSelect').value,count=Number($('countSelect').value),time=Number($('timeSelect').value),lesson=$('lessonSelect').value;let text='';
 if(setupMode==='lesson'&&lesson){const n=[...bank,...tfBank,...shortBank].filter(q=>q.lesson===lesson).length;text='Luyện riêng '+lessonName(lesson)+'. Ngân hàng có '+n+' câu không trùng nhau.';}
 else if(format==='literature-paper')text='Đề Ngữ văn mô phỏng ma trận trường: đọc hiểu 5 điểm + bài viết nghị luận 5 điểm. Bài viết tự đối chiếu theo tiêu chí, không thay thế chấm của giáo viên.';
 else if(format==='mixed')text='Đề '+count+' câu · '+time+' phút · '+(scope==='all'?'tổng hợp 8 môn có đề cương':'môn '+subjectName(scope))+'. Có trắc nghiệm, đúng/sai và tự luận ngắn.';
 else if(format==='mcq')text='Đề '+count+' câu trắc nghiệm 4 lựa chọn · '+time+' phút. Không trộn môn khác.';
 else if(format==='tf')text='Đề '+count+' nhóm đúng/sai, mỗi nhóm có nhiều nhận định và giải thích từng ý.';
 else text='Đề '+count+' câu tự luận ngắn. Viết trước khi mở tiêu chí và tự đối chiếu.';
 text+=' Mức độ: '+$('levelSelect').selectedOptions[0].text.toLowerCase()+'.';$('setupSummary').textContent=text;
}
function startExam(){
 const scope=$('scopeSelect').value,format=$('formatSelect').value,count=Number($('countSelect').value),mins=Number($('timeSelect').value),lesson=setupMode==='lesson'?$('lessonSelect').value:null,p=poolsFor(scope);
 if(setupMode==='lesson'&&!lesson){alert('Bạn hãy chọn mạch kiến thức.');return;}
 let selected=[];
 if(format==='literature-paper'){
  if(scope!=='literature'){alert('Đề 50/50 dành riêng cho Ngữ văn.');return;}
  const reading=balancedPick(p.mcq.filter(q=>q.lesson==='v1'),7),essay=p.short.find(q=>q.id==='sv-v11-2');
  if(reading.length!==7||!essay){alert('Chưa đủ thành phần đề Ngữ văn.');return;}
  selected=reading.map(q=>({...q,points:5/7}));selected.push({...essay,points:5});
 }else if(lesson){
  const src=[...bank,...tfBank,...shortBank].filter(q=>q.lesson===lesson);
  selected=shuffle(src.filter(q=>format==='mixed'||q.type===format));
 }else{
  const counts=format==='mixed'?countsFor(count):{mcq:format==='mcq'?count:0,tf:format==='tf'?count:0,short:format==='short'?count:0};
  const required=counts.mcq+counts.tf+counts.short,available=format==='mcq'?p.mcq:format==='tf'?p.tf:format==='short'?p.short:[...p.mcq,...p.tf,...p.short];
  if(available.length<required){alert('Phạm vi hiện có '+available.length+' mục dạng này. Hãy giảm số lượng.');return;}
  const used=new Set();
  ['mcq','tf','short'].forEach(type=>{if(counts[type])pickScoped(p[type],counts[type],scope,$('levelSelect').value).forEach(q=>{if(!used.has(q.id)){used.add(q.id);selected.push(q);}});});
  if(selected.length<required){const rest=[...p.mcq,...p.tf,...p.short].filter(q=>!used.has(q.id));pickScoped(rest,required-selected.length,scope,$('levelSelect').value).forEach(q=>{used.add(q.id);selected.push(q);});}
  selected=shuffle(selected);
 }
 if(!selected.length){alert('Chưa có câu hỏi cho phạm vi và dạng đề này.');return;}
 selected=selected.map(q=>({...q,uid:q.id+'-'+Math.random().toString(36).slice(2,7)}));selected=prepareExamQuestions(selected);
 const name=(document.getElementById('studentName')?.value||localStorage.getItem('atelier_student')||'').trim();
 exam={questions:selected,answers:{},flags:{},scope,lesson,total:selected.length,mins,mode:setupMode,format,level:$('levelSelect').value,studentName:name,shortGrades:{},startedAt:Date.now(),code:'SA-'+String(Math.floor(1000+Math.random()*8999))};
 currentIndex=0;examFinished=false;remainingSeconds=mins*60;submittedData=null;exam.shortSubmitted={};
 $('setupOverlay').classList.remove('show');$('homeApp').classList.add('hidden');$('examApp').classList.add('active');$('resultApp').classList.remove('active');document.body.classList.add('exam-mode');
 const subject=catalog.find(x=>x.id===scope);$('examCode').textContent='MÃ ĐỀ · '+exam.code;
 $('examTitle').textContent=lesson?'Ôn tập '+lessonName(lesson):format==='literature-paper'?'Ngữ văn · Đọc hiểu + viết 50/50':scope==='all'?'Đề tổng hợp 8 môn':'Đề luyện tập '+(subject?subject.name:scope);
 $('examModeLabel').textContent=setupMode==='lesson'?'LUYỆN THEO MẠCH':format==='literature-paper'?'SCHOOL MATRIX · 50 / 50':'GRADE 8 · '+format.toUpperCase()+' · CHẤM NGAY';
 $('examSub').textContent=exam.total+' mục · '+mins+' phút · Chạm chọn để nhận phản hồi và giải thích';
 renderQuestion();renderNav();updateExamStats();updateTimer();clearInterval(timerId);
 timerId=setInterval(()=>{if(examFinished)return;remainingSeconds--;updateTimer();if(remainingSeconds<=0){clearInterval(timerId);finishExam(true);}},1000);
 window.scrollTo(0,0);
}
function gradeWeighted(){
 let total=exam.total,earned=0,possible=0,mcqCorrect=0,tfCorrect=0,tfPossible=0,shortCount=0,shortEarned=0,correct=0,wrong=0;
 for(const q of exam.questions){
  const weight=Number.isFinite(q.points)?q.points:1;possible+=weight;const a=exam.answers[q.uid];
  if(q.type==='mcq'){if(a===q.answer){earned+=weight;mcqCorrect++;correct++;}else wrong++;}
  else if(q.type==='tf'){let got=0;q.items.forEach((it,i)=>{if(Array.isArray(a)&&a[i]===it[1])got++;});earned+=(got/q.items.length)*weight;tfCorrect+=got;tfPossible+=q.items.length;if(got===q.items.length)correct++;else wrong++;}
  else{shortCount++;const mark=exam.shortGrades?.[q.uid]??0;earned+=mark*weight;shortEarned+=mark;if(mark===1)correct++;else wrong++;}
 }
 const score=possible?earned/possible*10:0;return{total,earned,objective:earned,possible,score,mcqCorrect,tfCorrect,tfPossible,shortCount,shortEarned,correct,wrong};
}
window.studyGetExamSubmission=function(){
 if(!exam)return null;
 const responses=exam.questions.filter(q=>q.type==='mcq'||q.type==='tf').map(q=>{
  const value=exam.answers[q.uid];
  return {id:q.id,type:q.type,subject:q.sub,selected:q.type==='mcq'?(Number.isInteger(value)?q.options[value]:null):(Array.isArray(value)?value:[])};
 });
 return {
  subject:exam.scope||'all',
  mode:exam.format==='mixed'||exam.format==='mcq'||exam.format==='tf'||exam.format==='short'||exam.format==='literature-paper'?exam.format:'lesson-practice',
  durationSeconds:Math.max(0,Math.min(14400,Math.floor((Date.now()-exam.startedAt)/1000))),
  responses:responses
 };
};
window.getLessonName=lessonName;window.fillLessons=renderCatalog;window.openSetup=openSetup;window.openLesson=openLesson;window.updateSetupSummary=updateSetupSummary;window.updateFormatOptions=updateFormatOptions;window.startExam=startExam;window.scopedPick=pickScoped;window.getQuestionCounts=countsFor;window.gradeExam=gradeWeighted;
window.finishExam=function(auto){if(examFinished)return;examFinished=true;clearInterval(timerId);closeConfirm();const scores=gradeWeighted();submittedData={scores,auto,finishedAt:Date.now()};saveScore(scores);$('examApp').classList.remove('active');$('resultApp').classList.add('active');document.body.classList.remove('exam-mode');renderResults();window.scrollTo(0,0);};
renderCatalog();updateFormatOptions();updateSetupSummary();
['scopeSelect','countSelect','timeSelect','lessonSelect','levelSelect'].forEach(id=>$(id).addEventListener('change',updateSetupSummary));
$('scopeSelect').addEventListener('change',()=>{updateFormatOptions();updateSetupSummary();});
$('formatSelect').addEventListener('change',()=>{updateFormatOptions();updateSetupSummary();});
})();
