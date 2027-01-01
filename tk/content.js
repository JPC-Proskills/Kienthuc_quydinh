/* TK · Hành trang sang Nhật · tk/content.js · NỘI DUNG KHÓA HỌC: trạm, chặng, bước, câu hỏi, Hỏi nhanh. Sửa chữ ở đây.
   Tách từ TK13 (một tệp) sang Proskills PS1.2.1. ES5, biến toàn cục dùng chung giữa các tệp tk/*.js; thứ tự nạp xem index.html. */
/* =========================================================
   PHẦN 2 · NỘI DUNG KHÓA HỌC
   Nguồn ưu tiên: Bài giảng "Quy định pháp lý Thực tập sinh cần quan tâm" (09.2026),
   Tikme, Casestudy Thực tập sinh Esuhai (chỉ dùng để xây tình huống), Sổ tay Thực tập sinh của OTIT (bản tiếng Việt),
   Sổ tay hướng dẫn cư trú và lao động 2024 (Cơ quan Quản lý XNC & cư trú Nhật Bản).
   ========================================================= */
var VERSION = 'TK18.0';
var COURSE = 'HP05 · Kiến thức quy định';
/* Câu hỏi qua cổng và mật khẩu: nằm ở config.js của Proskills (module 'tk'). */
var BUILT = {start:1, 1:1, 2:1, 3:1, 4:1, 5:1, 6:1, 7:1, 8:1};   /* TK04: đủ 7 trạm và Sẵn sàng */

var START = {n:0, gain:'Chào [Tên], mình là Shin! Xong phần này, bạn sẽ có một mục tiêu của riêng mình và biết năm tầng quy định nào đang bảo vệ bạn ở Nhật.', k:'出発', kana:'しゅっぱつ', ro:'Shuppatsu · Lên đường', vn:'Lên đường', d:'Gặp Shin, chú Tanaka và năm tầng quy định', ic:'start', col:'#1F67AE',
  intro:'[Tên] làm quen với Shin và chú Tanaka trước nhé. Sau đó, bạn viết mục tiêu của mình và xem những quy định nào sẽ bảo vệ bạn tại Nhật.',
  acts:['s1','s2']};
var AIS = [
  {n:1, gain:'Qua trạm này, [Tên] sẽ biết chọn đúng nơi đưa mình đi Nhật, nhận ra phiếu thu có vấn đề và tự tin từ chối cò mồi. Đi thôi nào!', k:'準備', kana:'じゅんび', ro:'Junbi · Chuẩn bị', vn:'Trước ngày bay', d:'Chọn đúng nơi đưa mình đi, tránh cò mồi', ic:'gate', col:'#E8834A', boss:'ho',
    intro:'Trạm đầu tiên nằm ngay ở Việt Nam, trước khi [Tên] sang Nhật. Ngay từ bây giờ, bạn chọn đúng nơi đưa mình đi thì về sau sẽ đỡ lo hơn nhiều.',
    shield:'Theo luật Việt Nam, doanh nghiệp phái cử (nơi đưa bạn sang Nhật) phải cho bạn biết mọi khoản phí và không được dùng cò. Bạn có quyền hỏi và xem kỹ trước khi ký.',
    bossLine:'Có người tự nhận là "người quen có đường dây", hứa đi nhanh, bao đậu, chỉ cần bạn đóng tiền riêng cho họ.',
    acts:['a11','a12','a13'], warm:'w1',
    badge:{n:'Đi Đúng Đường', d:'Bạn chọn đúng đường ngay từ trước ngày bay.'},
    kinh:{t:'Thẻ ghi nhớ số 1 · Đi Đúng Đường', p:[
      'Chỉ đi qua doanh nghiệp phái cử có giấy phép còn hạn. Bạn kiểm tra giấy phép trên trang web của DOLAB (Cục Quản lý lao động ngoài nước).',
      'Đọc kỹ hợp đồng. Mọi khoản phí phải ghi rõ trong hợp đồng, đóng cho doanh nghiệp và có phiếu thu.',
      'Nếu có ai hứa "bao đậu, đi nhanh" và đòi tiền riêng, bạn báo thầy cô hoặc anh chị Esuhai.'],
      jp:'急がば回れ', ro:'Isogaba maware', vi:'Dục tốc bất đạt: càng vội thì càng nên chọn đường chắc chắn.'}},
  {n:2, gain:'Đố [Tên] nhé: thẻ cư trú có những ô nào cần nhớ, lỡ làm mất thì làm gì trước? Hết trạm này là bạn trả lời được ngay.', k:'在留', kana:'ざいりゅう', ro:'Zairyū · Cư trú', vn:'Thẻ cư trú', d:'Giữ thẻ cẩn thận, biết việc nào được làm', ic:'card', col:'#14A874', boss:'yeu',
    intro:'Thẻ cư trú là giấy tờ chứng minh [Tên] đang ở Nhật hợp pháp. Bạn giữ thẻ cho cẩn thận, và tìm hiểu xem trên thẻ ghi những gì nhé.',
    shield:'Không ai được giữ thẻ cư trú, hộ chiếu của bạn, kể cả Công ty. Giấy tờ của bạn thì bạn tự giữ.',
    bossLine:'Trong đầu mình hay có những câu như: "quên thẻ một hôm thôi mà", "cho bạn mượn một lần thôi", "bật kiếm tiền trên TikTok, YouTube thì ai biết".',
    acts:['a21','a22','a23'], warm:'w2',
    badge:{n:'Giữ Thẻ', d:'Bạn biết giữ thẻ cẩn thận và hiểu trên thẻ ghi gì.'},
    kinh:{t:'Thẻ ghi nhớ số 2 · Giữ Thẻ', p:[
      'Bạn luôn mang thẻ cư trú theo người. Đừng cho ai mượn, đừng nhờ ai giữ hộ, và đừng đăng ảnh thẻ lên mạng.',
      'Thẻ ghi rõ bạn được làm gì: chỉ làm ở nơi đã đăng ký (Công ty tiếp nhận) và không được kiếm tiền từ việc nào khác.',
      'Số My Number chỉ khai cho tòa hành chính, Công ty hoặc ngân hàng khi làm thủ tục cần đến số này. Nếu mất thẻ cư trú, bạn báo cảnh sát và xin cấp lại trong 14 ngày.'],
      jp:'備えあれば憂いなし', ro:'Sonae areba urei nashi', vi:'Cẩn tắc vô áy náy: chuẩn bị kỹ thì không phải lo.'}},
  {n:3, gain:'Ở chung vui lắm, mà cũng dễ giận nhau lắm! Xong trạm này, bạn sẽ nắm nội quy KTX và biết cách sống hòa thuận với cả phòng.', k:'寮', kana:'りょう', ro:'Ryō · Ký túc xá', vn:'Nhà chung', d:'Sống chung đúng nội quy', ic:'house', col:'#7C5CE0', boss:'yeu',
    intro:'KTX là nhà của [Tên] suốt những năm ở Nhật, và cũng là nhà của các em Kohai sau này. Sống đúng nội quy là giữ nhà cho cả người đi sau.',
    shield:'Ai cũng giữ nội quy thì bạn có chỗ ở yên ổn, và các em Kohai sang sau cũng có chỗ để ở.',
    bossLine:'Ở KTX, mình cũng dễ tự nhủ những câu như: "ngủ nhờ một đêm thôi mà", "ai cũng vứt rác vậy mà".',
    acts:['a31','a32','a33'], warm:'w3',
    badge:{n:'Hòa Khí', d:'Bạn giữ được nhà chung yên ổn cho mình và cho Kohai.'},
    kinh:{t:'Thẻ ghi nhớ số 3 · Hòa Khí', p:[
      'Không đưa người ngoài vào ở KTX. Nếu đi xa hay ngủ lại bên ngoài, bạn báo trước cho Công ty và Hiệp hội.',
      'Giữ yên lặng sau 22 giờ, phân loại rác đúng ngày, giữ chỗ ở sạch sẽ.',
      'Đủ 20 tuổi mới được hút thuốc, uống rượu. Có mâu thuẫn thì nói chuyện với nhau hoặc nhờ người hướng dẫn. Không lén gắn camera, không đánh nhau.'],
      jp:'郷に入っては郷に従え', ro:'Gō ni itte wa gō ni shitagae', vi:'Nhập gia tùy tục.'}},
  {n:4, gain:'Đội mũ bảo hộ vào, mình đi làm thôi! Sau trạm này, bạn đọc hiểu phiếu lương của mình và biết nhờ ai giúp khi mình bị thiệt.', k:'職場', kana:'しょくば', ro:'Shokuba · Nơi làm việc', vn:'Nơi làm việc', d:'Hợp đồng, lương và quyền lợi của bạn', ic:'gear', col:'#0E9F9E', boss:'yeu',
    intro:'Ở xưởng, [Tên] nhớ hai điều nhé: làm việc trung thực, và khi bị đối xử sai thì tìm đúng người để nói.',
    shield:'Luật lao động Nhật bảo vệ giờ làm, tiền tăng ca, ngày phép của bạn. Nếu bị đối xử sai, bạn có quyền báo lên cơ quan chức năng. Công ty không được vì vậy mà làm khó bạn.',
    bossLine:'Ở xưởng, mình dễ tự nhủ một trong hai câu: "ăn gian năm phút ai biết" và "bị bắt nạt thì cứ chịu, nói ra mất việc".',
    acts:['a41','a42','a43'], warm:'w4',
    badge:{n:'Ngay Thẳng', d:'Bạn trung thực với Công ty và biết bảo vệ quyền lợi đúng cách.'},
    kinh:{t:'Thẻ ghi nhớ số 4 · Ngay Thẳng', p:[
      'Đọc hiểu phiếu lương: lấy tổng thu nhập trừ thuế, bảo hiểm và tiền nhà thì ra thực lĩnh, là số tiền bạn thật sự nhận. Tiền hưu trí được nhận lại một phần khi về nước.',
      'Chấm công đúng giờ thật, không lấy đồ của Công ty dù là món nhỏ. Lỗi của mình thì nhận và sửa.',
      'Nếu bị bắt nạt, bị giữ giấy tờ hay không được trả tiền tăng ca, bạn ghi lại rồi báo người hướng dẫn. Chưa xong thì bạn báo Hiệp hội, Esuhai hoặc OTIT. Đừng im lặng, cũng đừng bỏ trốn.'],
      jp:'正直は一生の宝', ro:'Shōjiki wa isshō no takara', vi:'Trung thực là báu vật cả đời.'}},
  {n:5, gain:'Reng reng, Shin rủ [Tên] đi dạo phố đây! Dạo xong, bạn sẽ nhận ra biển báo, đi xe đạp đúng luật và biết cách cư xử nơi công cộng.', k:'街', kana:'まち', ro:'Machi · Phố phường', vn:'Ra phố', d:'Giao thông và luật nơi công cộng', ic:'bike', col:'#E0558E', boss:'yeu',
    intro:'Phố xá ở Nhật sạch sẽ và yên tĩnh, nhưng góc phố nào cũng có quy định riêng. [Tên] đi một vòng cùng Shin nhé.',
    shield:'Luật giao thông và quy định nơi công cộng là để giữ an toàn cho chính bạn, dù đang đi trên đường hay ra biển chơi.',
    bossLine:'Ra phố, mình dễ tự nhủ: "đồ bỏ đi mà", "ai cũng đi vỉa hè", "biển cấm chỉ để dọa thôi".',
    acts:['a51','a52','a53'], warm:'w5',
    badge:{n:'Cẩn Trọng', d:'Bạn đi phố ở Nhật mà không phạm lỗi nào.'},
    kinh:{t:'Thẻ ghi nhớ số 5 · Cẩn Trọng', p:[
      'Không lấy thứ không phải của mình: xe đạp bỏ đi, đồ ở điểm rác, rau quả nhà người khác, sò ốc ở vùng cấm.',
      'Khi đi xe đạp, bạn đi bên trái lòng đường và bật đèn khi trời tối. Đừng dùng điện thoại, đừng đeo tai nghe, đừng chở người. Xe tự chạy bằng ga thường cần bằng lái, chưa chắc thì hỏi trước khi mua.',
      'Bạn tôn trọng người khác: đừng làm ồn, đừng đeo bám, đừng đụng chạm khi người ta không muốn, và đừng đùa quá trớn. Biển cấm là để giữ bạn an toàn.'],
      jp:'君子危うきに近寄らず', ro:'Kunshi ayauki ni chikayorazu', vi:'Người khôn không đến gần chỗ nguy hiểm.'}},
  {n:6, gain:'Suỵt, mình cùng làm thám tử nhé! Hết trạm này, [Tên] sẽ nhìn ra dấu hiệu lừa đảo trong một tin nhắn và biết nên gọi cho ai.', k:'詐欺', kana:'さぎ', ro:'Sagi · Lừa đảo', vn:'Cảnh giác', d:'Nhận ra lừa đảo, không tiếp tay cho kẻ xấu', ic:'shield', col:'#F07A3E', boss:'ho',
    intro:'Kẻ lừa đảo thường trông rất bình thường. Đó có thể là người quen, người tốt bụng, bạn đồng hương, thậm chí người yêu qua mạng. [Tên] cùng Shin tập nhìn ra dấu hiệu nhé!',
    shield:'Luật Nhật phạt nặng kẻ lừa đảo. Nếu bị lừa, bạn cứ báo sớm, cảnh sát và Hiệp hội sẽ giúp bạn.',
    bossLine:'"Giúp anh một chút thôi", "thử một lần xem"… Họ không bảo bạn làm việc xấu. Họ chỉ xin dùng những thứ đứng tên bạn.',
    acts:['a61','a62','a63'], warm:'w6',
    badge:{n:'Tinh Mắt', d:'Bạn đã nhận ra ba kiểu lừa đảo hay gặp.'},
    kinh:{t:'Thẻ ghi nhớ số 6 · Tinh Mắt', p:[
      'Tài khoản, thẻ, điện thoại và địa chỉ đứng tên mình thì không bán, không cho thuê, không cho ai mượn.',
      'Chỉ làm việc ở nơi đã đăng ký. Ai mời việc nhẹ lương cao rồi dặn bạn giấu Công ty thì đó là bẫy.',
      'Nghi ngờ thì hỏi người hướng dẫn, Hiệp hội, Esuhai. Bị đe dọa thì gọi 110.'],
      jp:'うまい話には裏がある', ro:'Umai hanashi ni wa ura ga aru', vi:'Chuyện ngon ăn thường có bẫy đằng sau.'}},
  {n:7, gain:'Tiền mình vất vả làm ra thì phải giữ cho chắc chứ! Qua trạm này, bạn sẽ thấy vay nóng phải trả lãi nhiều cỡ nào, và biết tránh xa cờ bạc.', k:'お金', kana:'おかね', ro:'Okane · Tiền bạc', vn:'Giữ tiền', d:'Cờ bạc, vay mượn và tiền bạc', ic:'coin', col:'#C8457A', boss:'ngu',
    intro:'Chơi cờ bạc và vay nóng thì rất dễ mắc nợ. Lúc đó, kẻ lừa đảo sẽ tìm đến và mời "việc làm thêm" để trả nợ. Mình cùng xem một bộ phim của cảnh sát Tokyo về chuyện này nhé.',
    shield:'Luật Nhật cấm lấy lãi quá cao và cấm đe dọa người khác để đòi nợ. Nếu bị dọa, bạn gọi cảnh sát.',
    bossLine:'Lúc đầu bạn thắng, sau đó nợ cứ nhiều dần lên. Khi bạn cùng đường, kẻ lừa đảo nhắn tới: "Muốn trả nợ không? Có việc này kiếm được tiền…"',
    acts:['a71','a72','a73'], warm:'w7',
    badge:{n:'Tự Chủ', d:'Bạn làm chủ được đồng tiền và thời gian của mình.'},
    kinh:{t:'Thẻ ghi nhớ số 7 · Tự Chủ', p:[
      'Không đánh bạc ăn tiền: lô đề, cá độ, đánh bài, kể cả qua mạng hay với bạn bè.',
      'Không vay nóng (vay ngoài với lãi rất cao). Không nên cho vay tiền hay chơi hụi. Nếu bị đe dọa đòi nợ, bạn gọi cảnh sát trước, rồi báo Hiệp hội hoặc Esuhai.',
      'Chơi game thì bạn tự đặt giờ và số tiền tối đa. Nhớ ngủ đủ và đừng quên mục tiêu ban đầu của mình.'],
      jp:'身から出た錆', ro:'Mi kara deta sabi', vi:'Thanh sắt hỏng vì gỉ sinh ra từ chính nó. Người cũng vậy, giữ được mình hay không là do mình.'}}
];
var FINAL = {n:8, gain:'Đến đích rồi, [Tên] giỏi quá! Xong chặng cuối, bạn có thẻ liên hệ khẩn cấp, có lời hứa của riêng mình và sẵn sàng sang Nhật làm việc.', k:'準備完了', kana:'じゅんびかんりょう', ro:'Junbi kanryō · Đã chuẩn bị xong', vn:'Sẵn sàng', d:'Đủ hành trang để sang Nhật làm việc', ic:'peak', col:'#C98A12',
  intro:'[Tên] đã qua đủ 7 trạm, sắp sẵn sàng sang Nhật rồi. Còn bốn việc nữa thôi: thử một buổi tối làm Senpai, xem trước những việc cần làm khi hết hợp đồng, làm thẻ liên hệ khẩn cấp và viết lời hứa của mình.',
  acts:['f4','f1','f2','f3'],
  badge:{n:'Sẵn Sàng Sang Nhật', d:'Bạn đã chuẩn bị đủ hành trang để sang Nhật làm việc.'},
  kinh:{t:'Đủ bộ thẻ ghi nhớ · Lời hứa của bạn', p:[
    'Bảy thẻ đầu là quy định cần nhớ. Trang cuối là lời hứa bạn tự viết.',
    'Trước khi về nước, bạn đóng tài khoản ngân hàng, hủy hợp đồng điện thoại, trả hết nợ và chuẩn bị thủ tục nhận lại tiền hưu trí (Nenkin).',
    'Bạn lưu sẵn các số khẩn cấp: 110, 119, #9110, OTIT, Hiệp hội, Esuhai.'],
    jp:'石の上にも三年', ro:'Ishi no ue ni mo sannen', vi:'Ngồi trên đá ba năm, đá cũng ấm. Giống câu "Có công mài sắt, có ngày nên kim".'}};
var TOTAL_ACTS = 2 + 7*3 + 4;

/* Thang hậu quả: càng lên cao càng nặng (Bài giảng 09.2026, slide 33–35) */
var LADDER = [
  'Bị nhắc nhở bằng lời',
  'Bị lập biên bản nhắc nhở, cảnh cáo',
  'Dừng chương trình, về nước trước hạn',
  'Cảnh sát điều tra, có thể bị phạt',
  'Bị trục xuất khỏi Nhật Bản',
  'Bị cấm quay lại Nhật 5 năm, nếu bị trục xuất lần nữa thì 10 năm'
];
var SRC_SOTAY = 'Sổ tay Thực tập sinh kỹ năng của OTIT (bản tiếng Việt 2026)';
var L_XNC = 'Luật Quản lý xuất nhập cảnh Nhật Bản (入管法)';
var L_TTKN = 'Luật Thực tập kỹ năng (技能実習法)';
var L_IKU = 'Luật Ikusei Shuro (育成就労法, hiệu lực từ 1/4/2027)';
var L_LD = 'Luật Tiêu chuẩn lao động Nhật Bản (労働基準法)';
var L_HS = 'Bộ luật Hình sự Nhật Bản (刑法)';
var L_69 = 'Luật số 69/2020/QH14 (Luật Người lao động Việt Nam đi làm việc ở nước ngoài theo hợp đồng)';
var SOTAY24 = 'Sổ tay hướng dẫn cư trú và lao động 2024 (Cơ quan Quản lý xuất nhập cảnh Nhật Bản)';
var NOIQUY = 'Quy định của Công ty, Hiệp hội (tùy nơi)';

var CAST = [
  {id:'hau', role:'Bạn đồng hành', bg:'#E7F1F9', fg:'#174A80', d:'Chú gà nhỏ đi cùng bạn suốt khóa. Trước khi bạn chọn, Shin sẽ nhắc bạn để ý những điểm lạ.'},
  {id:'tan', role:'Cảnh sát ở Kōban (đồn cảnh sát nhỏ gần nhà dân)', bg:'#E8F1F8', fg:'#1D3F66', d:'Giải thích luật Nhật và cho bạn biết chọn như vậy thì chuyện gì xảy ra. Chú ấy nghiêm, nhưng rất tử tế.'},
  {id:'ho', role:'Bẫy từ người khác', bg:'#FFF0E6', fg:'#A84A16', d:'Quà, tiền hay việc nhẹ tự nhiên đến tay, thường từ người tỏ ra thân quen, tốt bụng. Họ không bảo bạn làm điều xấu ngay, chỉ nhờ bạn "giúp một chút".'},
  {id:'ngu', role:'Bẫy tiền bạc', bg:'#FBEAEC', fg:'#8E2433', d:'Bắt đầu từ cờ bạc, cá độ, vay nóng. Lúc đầu có thể thắng, sau đó nợ chồng lên nợ và rất khó dừng.'},
  {id:'yeu', role:'Bẫy từ chính mình', bg:'#EAF6E2', fg:'#3F7A22', d:'Chỉ một việc nhỏ "lần này thôi" cũng kéo theo chuyện lớn hơn, rồi lớn hơn nữa. Bẫy này hay bắt đầu từ những câu tự nhủ như "ai cũng làm mà", "chắc không sao đâu".'}
];

/* ---------------- CÁC CHẶNG ---------------- */
var ACTS = {
/* ===== LÊN ĐƯỜNG ===== */
s1:{ai:0, t:'Gặp người đồng hành', d:'Làm quen Shin, chú Tanaka và ba cái bẫy, viết mục tiêu của bạn', mins:4, steps:[
  {k:'say', who:'hau', mood:'cheer', text:'Chào [Tên], mình là Shin. Mình và chú Tanaka sẽ cùng bạn chuẩn bị hành trang sang Nhật. Trên đường đi có ba cái bẫy mà nhiều anh chị đi trước đã gặp. Biết trước thì dễ tránh hơn nhiều!'},
  {k:'cast', note:'Nhiều tình huống trong khóa dựa trên chuyện đã từng xảy ra, tên nhân vật đã được thay đổi. Nếu có tên trùng với tên bạn thì bạn bỏ qua cho Shin nhé.'},
  {k:'goal'},
  {k:'safe'}
]},
s2:{ai:0, t:'Năm tầng quy định', d:'Sang Nhật, bạn phải tuân thủ 5 tầng quy định này cùng lúc', mins:4, steps:[
  {k:'layers'},
  {k:'classify', one:1, pics:['u_0','u_1','u_2','u_3','u_4'], ci:['scroll','card','star','people','house'], ask:'Quy định này thuộc tầng nào?', dv:'quy định', hint:[
      'Luật này áp dụng cho mọi người ở Nhật. Quy định vừa rồi chỉ dành cho một nhóm người thôi.',
      'Luật này nói về tư cách lưu trú và việc làm của người nước ngoài. Bạn thử tầng khác nhé.',
      'Luật này quản lý doanh nghiệp và thủ tục trước khi bạn đi Nhật. Bạn thử tầng khác nhé.',
      'Hiệp hội có quy định riêng để Thực tập sinh tránh rắc rối. Nhưng quy định vừa rồi thuộc tầng khác, bạn thử lại nhé.',
      'Công ty và KTX có nội quy cho nơi làm, nơi ở. Nhưng quy định vừa rồi thuộc tầng khác, bạn thử lại nhé.'],
    sum:'Ở Nhật, bạn phải tuân thủ cả năm tầng cùng lúc. Chưa chắc việc nào được làm thì hỏi người hướng dẫn trước.', intro:'Mỗi quy định dưới đây thuộc tầng nào? Chạm vào ô để chọn.',
    cats:['Luật Nhật Bản','Luật cư trú cho người nước ngoài','Luật Việt Nam','Hiệp hội','Công ty và KTX'],
    items:[
      {t:'Không được lấy xe đạp bỏ ngoài đường, kể cả xe cũ hỏng.', a:0, why:'Lấy đồ không phải của mình là trộm cắp theo luật Nhật, áp dụng cho mọi người.', src:L_HS},
      {t:'Chỉ được làm việc ở nơi đã đăng ký, không làm thêm chỗ khác.', a:1, why:'Luật Quản lý xuất nhập cảnh chỉ cho bạn làm đúng công việc mà tư cách lưu trú của bạn cho phép.', src:L_XNC+' · '+SRC_SOTAY+', mục 5'},
      {t:'Doanh nghiệp phái cử không được dùng "cò" trung gian để tuyển người.', a:2, why:'Đây là quy định của Luật Người lao động Việt Nam đi làm việc ở nước ngoài theo hợp đồng (Luật số 69/2020/QH14).', src:L_69},
      {t:'Không nên cho vay mượn tiền, chơi hụi.', a:3, why:'Nhiều Hiệp hội có quy định này để Thực tập sinh không vướng vào nợ nần, mâu thuẫn. Hiệp hội quản lý bạn có thể có thêm quy định khác.', src:NOIQUY},
      {t:'Sau 22 giờ nên giữ yên lặng.', a:4, why:'Nhiều khu nhà có nội quy này. Hàng xóm phàn nàn nhiều lần thì Công ty khó thuê nhà cho các em Kohai (người đi sau).', src:NOIQUY}
    ]},
  {k:'ladder'}
]},

/* ===== TRẠM 1 ===== */
w1:{ai:1, warm:1, t:'Khởi động 30 giây', d:'Đúng hay sai? Ba câu nhanh', mins:1, steps:[
  {k:'tf', items:[
    {t:'Đi Nhật qua người quen "có đường dây" sẽ nhanh và rẻ hơn.', a:false, why:'Chỉ doanh nghiệp có giấy phép mới được đưa bạn đi Nhật làm việc. Luật Việt Nam cấm doanh nghiệp dùng "cò" để tuyển người.'},
    {t:'Bạn có quyền được xem đầy đủ các khoản phí trước khi ký hợp đồng.', a:true, why:'Doanh nghiệp phái cử phải cho bạn biết rõ từng khoản phí trước khi bạn ký.'},
    {t:'Sang Nhật rồi thì Hiệp hội và OTIT không liên quan gì đến Thực tập sinh.', a:false, why:'Hiệp hội quản lý, hỗ trợ bạn. OTIT kiểm tra Công ty và Hiệp hội, có đường dây tư vấn tiếng Việt.'}
  ]}
]},
a11:{ai:1, t:'Ai lo việc gì cho bạn?', d:'Biết ai lo việc gì, để khi cần là tìm đúng người', mins:4, steps:[
  {k:'say', who:'hau', mood:'hi', text:'[Tên] biết không, để bạn sang được Nhật thì có tới mấy nơi cùng lo đấy. Mỗi nơi một việc. Mình cùng xem nhé, để khi cần bạn biết tìm ai.'},
  {k:'classify', one:1, pics:['w_0','w_1','w_2','w_3','w_4'], ci:['book','seal','people','shield','gear'], ask:'Câu này nói về nơi nào?', dv:'câu', hint:[
      'Esuhai và JPC lo đào tạo và đưa bạn sang Nhật. Câu này nói về nơi khác.',
      'DOLAB là cơ quan Việt Nam, quản lý doanh nghiệp phái cử. Câu này nói về nơi khác.',
      'Hiệp hội quản lý và hỗ trợ bạn khi ở Nhật. Câu này nói về nơi khác.',
      'OTIT là cơ quan của Nhật, chuyên đi kiểm tra và tư vấn. Câu này nói về nơi khác.',
      'Công ty tiếp nhận là nơi bạn đi làm mỗi ngày. Câu này nói về nơi khác.'],
    sum:'Khi gặp chuyện ở Nhật, bạn hỏi người hướng dẫn ở Công ty trước. Chưa xong thì hỏi Hiệp hội và Esuhai. Cần tư vấn thêm thì gọi OTIT.', intro:'Mỗi câu dưới đây nói về việc của nơi nào? Bạn chạm vào tên đúng nhé.',
    cats:['Esuhai và JPC','DOLAB','Hiệp hội','OTIT','Công ty tiếp nhận'],
    items:[
      {t:'Đào tạo tiếng Nhật, kỹ năng trước khi đi và phái cử bạn sang Nhật.', a:0, why:'Bạn học ở JPC, Esuhai là doanh nghiệp phái cử có người đại diện ở Nhật để hỗ trợ bạn.', src:''},
      {t:'Cơ quan Việt Nam cấp phép, kiểm tra doanh nghiệp phái cử. Bạn tra cứu được giấy phép trên trang web chính thức.', a:1, why:'DOLAB là Cục Quản lý lao động ngoài nước, nay thuộc Bộ Nội vụ.', src:L_69},
      {t:'Hỗ trợ bạn trong công việc và cuộc sống ở Nhật. Khi Công ty chưa giải quyết được chuyện của bạn, bạn tìm đến đây.', a:2, why:'Hiệp hội (Nghiệp đoàn) là đơn vị quản lý bạn tại địa phương.', src:L_TTKN},
      {t:'Cơ quan của Nhật chuyên kiểm tra Công ty và Hiệp hội, có số điện thoại tư vấn bằng tiếng Việt.', a:3, why:'OTIT là Tổ chức Thực tập kỹ năng quốc tế. Từ 4/2027, tên và số điện thoại có thể thay đổi, Esuhai sẽ cập nhật cho bạn. Việc của họ vẫn là bảo vệ người lao động.', src:L_TTKN},
      {t:'Nơi bạn làm việc và học nghề mỗi ngày. Nơi này thường cùng Hiệp hội lo chỗ ở cho bạn.', a:4, why:'Công ty tiếp nhận là nơi bạn gắn bó nhiều nhất, người hướng dẫn ở đây là người gần bạn nhất.', src:''}
    ]}
]},
a12:{ai:1, t:'Ba lời mời trước ngày bay', d:'Ba kiểu mời chào của cò mồi', mins:7, steps:[
  {k:'branch', title:'Lời mời 1 · Người quen có đường dây',
    chat:{swap:1,
      note:'Bạn đang tìm hiểu đi Nhật. Chú Tư hàng xóm ở quê nhắn qua Zalo.',
      rep:['Dạ con đóng luôn. Chú lo giúp con nha.','Dạ để con hỏi lại trung tâm và xem giấy phép của công ty đã ạ.','Con đóng trước 25 triệu được không chú?'],
      res:[{them:['Ừ, có chú đây rồi, con cứ yên tâm.'], when:'6 tháng sau', t:'Chú Tư không nghe máy nữa', p:'Không có hợp đồng, không có phiếu thu nên 50 triệu rất khó đòi lại.'},null,{them:['Được, con chuyển cho chú liền nha.'], when:'Bạn chuyển 25 triệu', t:'Đóng một nửa thì vẫn dễ mất', p:'Tiền nằm trong tay người không có giấy phép. Có chuyện gì, chú ấy không chịu trách nhiệm với bạn.'}],
      push:['Hỏi chi cho mất thời gian con. Sắp hết suất rồi đó.','Chú nhìn con lớn lên, lẽ nào chú gạt con?'],
      good:'Dạ con biết chú thương con, nhưng con chỉ đóng tiền cho công ty có giấy phép ạ.', bad:'Dạ vậy con chuyển trước 10 triệu giữ suất nha chú.',
      bres:{them:['Ừ con, chuyển liền cho kịp nha.'], t:'Tiền giữ suất cũng khó lấy lại', p:'Bạn đưa tiền riêng cho người quen nên không có giấy tờ gì để đòi lại.'},
      end:'Bạn tra giấy phép trên trang của DOLAB và hỏi trung tâm. Doanh nghiệp cho bạn xem rõ từng khoản phí trước khi ký.'},
    ctx:'Bạn đang tìm hiểu đi Nhật. Chú Tư hàng xóm ở quê nhắn qua Zalo:',
    from:'Chú Tư', sub:'Hàng xóm ở quê',
    msgs:['Chú quen bên công ty này nè con. Bao đậu, đi nhanh, 3 tháng là bay.','Con đưa trước chú 50 triệu giữ suất, còn lại để chú lo hết cho.','Khỏi hỏi bên trung tâm chi, họ làm lâu lắm con ơi.'],
    flags:['Hứa "bao đậu, đi nhanh": chỉ nhà tuyển dụng mới quyết định bạn đậu hay không','Đóng tiền cho cá nhân, không qua doanh nghiệp, không phiếu thu','Bảo bạn đừng hỏi trung tâm'],
    opts:[
      {t:'Đóng tiền cho chú. Chú hứa có giấy tờ đầy đủ nên mình yên tâm.', ok:0, out:{t:'Ba tháng, rồi sáu tháng…', p:'Chú Tư hẹn hết lần này đến lần khác rồi không nghe máy. Khoản tiền không có hợp đồng, không có phiếu thu nên rất khó đòi lại. Bạn mất tiền, lại mất rất nhiều thời gian đi đòi.'}},
      {t:'Hỏi lại trung tâm, kiểm tra giấy phép doanh nghiệp trên trang của DOLAB.', ok:1, out:{t:'Bạn đi đúng cửa', p:'Doanh nghiệp có giấy phép cho bạn xem đầy đủ các khoản phí trước khi ký, và có người đại diện ở Nhật để hỗ trợ bạn sau này.'}},
      {t:'Đóng trước một nửa cho chú, đợi có kết quả phỏng vấn rồi mới đóng nốt phần còn lại.', ok:0, out:{t:'Đóng một nửa thì vẫn dễ mất', p:'Đóng ít hơn không làm con đường này hợp pháp hơn. Một nửa số tiền vẫn nằm trong tay người không có giấy phép, không có trách nhiệm gì với bạn.'}}
    ],
    law:{by:'hau', t:'Luật Việt Nam bảo vệ bạn ngay từ trước ngày bay.', p:[
      'Doanh nghiệp phái cử phải có giấy phép còn hạn. Bạn tra cứu được trên trang chính thức của DOLAB: dolab.moha.gov.vn.',
      'Doanh nghiệp phải cho bạn biết rõ từng khoản phí trước khi bạn ký hợp đồng. Nhà nước quy định mức phí dịch vụ cao nhất mà doanh nghiệp được thu.',
      'Doanh nghiệp không được thuê "cò" trung gian để tuyển người.'],
      src:L_69},
    fix:'Nếu lỡ đóng tiền rồi, bạn giữ lại mọi tin nhắn, giấy tờ, biên nhận. Sau đó bạn báo ngay thầy cô hoặc anh chị Esuhai, và trình báo công an nơi bạn ở.'},
  {k:'branch', title:'Lời mời 2 · Người "hỗ trợ" giục ký',
    chat:{
      note:'Hôm nay là buổi ký hợp đồng. Một người tự giới thiệu là "nhân viên hỗ trợ" nhắn cho bạn.',
      rep:['Dạ em ký luôn rồi chuyển khoản cho anh ạ.','Dạ em chuyển. Anh nhận được tiền thì nhắn lại cho em làm bằng chứng nhé.','Em xin đọc kỹ hợp đồng trước, còn khoản phí này để em hỏi phòng tư vấn ạ.'],
      res:[{them:['Nhanh gọn vậy là tốt. Số tài khoản đây em.'], when:'Khi có chuyện', t:'Ký mà không biết mình ký gì', p:'Khoản "phí ưu tiên" không ai chịu trách nhiệm. Đọc kỹ trước khi ký là quyền của bạn, không phải là khó tính.'},{them:['Ok em, chuyển đi rồi anh nhắn.'], when:'Bạn chuyển tiền', t:'Tin nhắn không thay được hợp đồng', p:'Khoản tiền này nằm ngoài hợp đồng. Người nhận có thể không phải nhân viên của doanh nghiệp.'},null],
      push:['Em mà hỏi phòng tư vấn thì hồ sơ bị dời xuống cuối đó.','Các bạn khác chuyển hết rồi, còn mỗi em thôi.'],
      good:'Dạ chậm một chút cũng được. Em chỉ đóng khoản có ghi trong hợp đồng ạ.', bad:'Dạ vậy em chuyển liền, anh đừng dời hồ sơ của em nha.',
      bres:{them:['Vậy mới được chứ. Đừng kể với ai nhé.'], t:'Bạn vội chuyển tiền vì bị dọa', p:'Hỏi cho rõ không làm hồ sơ của bạn bị dời. Người dọa bạn là người không muốn bị kiểm tra.'},
      end:'Phòng tư vấn cho biết không có khoản phí nào ngoài hợp đồng. Người kia không phải nhân viên, và các bạn khác đã được cảnh báo.'},
    ctx:'Đến buổi ký hợp đồng. Một người tự giới thiệu là "nhân viên hỗ trợ" gọi điện hẹn bạn café:',
    from:'Anh Long', sub:'Tự giới thiệu là "hỗ trợ hồ sơ"',
    msgs:['Ký nhanh đi em, đọc làm gì cho mất thời gian.','Còn "phí ưu tiên" thì em chuyển riêng cho anh nhé, khỏi ghi vào hợp đồng.','Ai hỏi thì bảo là em tự nguyện.'],
    flags:['Giục ký, ngăn bạn đọc hợp đồng','Khoản tiền nằm ngoài hợp đồng, chuyển vào tài khoản cá nhân','Dặn nói dối nếu có ai hỏi'],
    opts:[
      {t:'Ký luôn, chuyển khoản luôn, không muốn bị cho là khó tính.', ok:0, out:{t:'Ký mà không biết mình ký gì', p:'Bạn không biết khi nào hợp đồng bị dừng, khi nào mình phải bồi thường, và nếu có tranh cãi thì giải quyết thế nào. Khoản "phí ưu tiên" thì không ai bảo đảm. Đọc kỹ trước khi ký là quyền của bạn, không phải là khó tính.'}},
      {t:'Chuyển khoản riêng, nhưng xin anh ấy một tin nhắn xác nhận để làm bằng chứng.', ok:0, out:{t:'Tin nhắn không thay được hợp đồng', p:'Khoản tiền ngoài hợp đồng là khoản không ai chịu trách nhiệm với bạn. Và "nhân viên hỗ trợ" kia có thể không hề là người của doanh nghiệp.'}},
      {t:'Đọc kỹ hợp đồng. Khoản tiền ngoài hợp đồng thì hỏi thẳng phòng tư vấn.', ok:1, out:{t:'Người kia không phải nhân viên', p:'Phòng tư vấn xác nhận: không có khoản phí nào ngoài hợp đồng. Người kia không phải nhân viên, sự việc đã được báo lên để cảnh báo các bạn khác.'}}
    ],
    law:{by:'hau', t:'Hợp đồng ghi rõ bạn được gì và phải làm gì. Hãy đọc kỹ trước khi ký.', p:[
      'Bạn có quyền đọc kỹ hợp đồng. Hợp đồng phải ghi rõ khi nào được dừng, có tranh cãi thì giải quyết ra sao, và khi nào phải bồi thường.',
      'Esuhai không thu tiền đặt cọc. Các khoản phí được liệt kê rõ trong hợp đồng phái cử, học viên không phải đóng khoản nào khác.',
      'Thấy dấu hiệu cò mồi, bạn báo thầy cô chủ nhiệm, nhân viên tư vấn hoặc anh chị Esuhai.'],
      src:L_69},
    fix:'Nếu lỡ chuyển khoản ngoài hợp đồng, bạn chụp lại giao dịch rồi báo ngay thầy cô và phòng tư vấn Esuhai để họ kiểm tra giúp.'},
  {k:'branch', title:'Lời mời 3 · Giấy tờ "làm nhanh"',
    chat:{swap:1,
      note:'Công việc bạn thích cần bằng cấp 3, mà bạn chưa có. Một người trong nhóm Zalo nhắn riêng cho bạn.',
      rep:['Em không làm đâu ạ. Em sẽ nói thật với thầy cô.','Em học hết lớp 12 rồi. Em mượn bằng của anh trai rồi sửa tên được không anh?','Dạ anh làm giúp em, em gửi 5 triệu.'],
      res:[null,{them:['Được luôn, gửi ảnh bằng qua anh sửa cho.'], when:'Khi hồ sơ được xác minh', t:'Sửa giấy tờ cũng là làm giả', p:'Hồ sơ của bạn bị dừng. Anh trai cũng gặp rắc rối vì cho mượn bằng.'},{them:['Ok em, 3 ngày là có.'], when:'Khi hồ sơ được xác minh', t:'Hồ sơ đi Nhật bị dừng', p:'Năm 2025, một học viên dùng bằng giả đã phải thừa nhận chưa tốt nghiệp. Khai gian còn có thể khiến bạn bị từ chối vào Nhật sau này.'}],
      push:['Nói thật là mất luôn công việc đó, em nghĩ kỹ chưa?','Thôi anh bớt cho em còn 3 triệu.'],
      good:'Em nghĩ kỹ rồi ạ. Hồ sơ của em phải là giấy tờ thật.', bad:'Vậy em rủ thêm bạn em cùng làm cho rẻ nhé anh.',
      bres:{them:['Hai đứa thì anh lấy 5 triệu thôi.'], t:'Kéo thêm một người vào bẫy', p:'Rẻ hơn thì vẫn là giấy tờ giả. Bây giờ cả hai hồ sơ đều có thể bị dừng.'},
      end:'Thầy cô giúp bạn tìm công việc không cần bằng đó, hoặc chỉ bạn cần học thêm gì để đủ điều kiện.'}, real:1,
    ctx:'Công việc bạn thích yêu cầu bằng tốt nghiệp THPT, mà bạn chưa có. Một người trong nhóm Zalo nhắn riêng:',
    from:'Anh Phong', sub:'Nhóm Zalo "Lo hồ sơ đi Nhật"',
    msgs:['Anh làm được bằng cấp 3 y như thật, 5 triệu, 3 ngày có.','Bao nhiêu bạn anh giúp rồi, không ai kiểm tra đâu.'],
    flags:['Giấy tờ "y như thật" nghĩa là giấy tờ giả','"Không ai kiểm tra" là lời của người bán, không phải sự thật','Hồ sơ đi Nhật được xác minh nhiều vòng'],
    opts:[
      {t:'Nói thật với thầy cô, rồi hỏi xem có công việc khác phù hợp hoặc mình cần học thêm gì.', ok:1, out:{t:'Nói thật để đi đường dài', p:'Thầy cô cùng bạn tìm công việc không yêu cầu bằng đó, hoặc lộ trình học để đủ điều kiện. Chậm hơn một chút, nhưng hồ sơ của bạn là trung thực.'}},
      {t:'Mượn bằng của anh trai rồi sửa lại tên, vì đằng nào mình cũng học hết lớp 12.', ok:0, out:{t:'Sửa giấy tờ cũng là làm giả', p:'Sửa tên trên văn bằng của người khác cũng là làm giả giấy tờ. Khi bị xác minh, bạn mất hồ sơ, còn anh trai cũng bị liên lụy.'}},
      {t:'Làm bằng luôn, chỉ là tờ giấy để đủ hồ sơ. Sang Nhật làm việc rồi thì đâu còn ai hỏi lại bằng cấp nữa.', ok:0, out:{t:'Hồ sơ dừng lại', p:'Năm 2025, có một học viên dùng bằng giả. Khi cần xác minh, bạn hẹn lần này lần khác, cuối cùng phải thừa nhận chưa tốt nghiệp. Hồ sơ đi Nhật bị dừng lại. Khai gian trong hồ sơ xin visa còn có thể khiến bạn bị từ chối vào Nhật sau này.'}}
    ],
    law:{by:'hau', t:'Hồ sơ phải thật thì mới đi được lâu dài.', p:[
      'Làm giả, sửa hoặc dùng bằng cấp, giấy tờ giả đều vi phạm pháp luật Việt Nam.',
      'Khai gian trong hồ sơ có thể làm hồ sơ bị dừng, visa bị từ chối, ảnh hưởng cả những lần xin sau.',
      'Chưa đủ điều kiện thì nói thật: thầy cô sẽ giúp bạn tìm cách khác.'],
      src:'Bộ luật Hình sự Việt Nam 2015, Điều 341 (tội làm giả và sử dụng tài liệu giả của cơ quan, tổ chức)'},
    fix:'Nếu lỡ nộp giấy tờ giả, bạn nói thật ngay với thầy cô và phòng hồ sơ. Tự nói ra sớm thì nhẹ hơn nhiều so với lúc bị phát hiện.'}
]},
a13:{ai:1, t:'Kiểm tra giấy biên nhận', d:'Tìm 5 dấu hiệu cho thấy tiền đã đóng sai chỗ', mins:4, steps:[
  {k:'flags', doc:1, intro:'Một bạn học viên khóa trước đưa cho bạn xem tờ giấy này. Có 5 dấu hiệu cho thấy tiền đã đóng sai chỗ. Chạm vào từng dòng đáng ngờ.',
    from:'Giấy biên nhận', sub:'Viết tay',
    segs:[
      {t:'Tôi tên Long, làm hỗ trợ hồ sơ đi Nhật.', f:1, why:'Người nhận là một cá nhân, không phải doanh nghiệp có giấy phép.'},
      {t:'Có nhận của học viên số tiền 50.000.000 đồng.'},
      {t:'Lý do: tiền giữ suất, bao đậu đơn, bay trong 3 tháng.', f:1, why:'Không có khoản phí hợp pháp nào tên là "giữ suất" hay "bao đậu".'},
      {t:'Chuyển khoản vào tài khoản cá nhân của Long.', f:1, why:'Tiền đi Nhật chỉ đóng cho doanh nghiệp phái cử, theo hợp đồng.'},
      {t:'Không hoàn lại trong mọi trường hợp.', f:1, why:'Với khoản phí đúng luật, hợp đồng luôn ghi rõ khi nào bạn được trả lại tiền.'},
      {t:'Ngày 05 tháng 10 năm 2026.'},
      {t:'Ký tên: Long (không cần đóng dấu).', f:1, why:'Giấy không có tên và con dấu của doanh nghiệp, nên sau này bạn rất khó đòi lại tiền.'}
    ],
    law:{by:'hau', img:'rec', t:'Tiền đi Nhật: đóng cho ai, đóng thế nào?', p:[
      'Chỉ đóng cho doanh nghiệp phái cử có giấy phép, theo đúng các khoản ghi trong hợp đồng.',
      'Luôn nhận phiếu thu có tên và dấu của doanh nghiệp.',
      'Không đóng vào tài khoản cá nhân, không đóng "tiền giữ suất", "tiền bao đậu".'],
      src:L_69}},
  {k:'write', intro:'Bạn viết cho mình một lời nhắc nhé. Trước ngày bay, đọc lại là nhớ ngay.',
    fields:[{key:'cong', label:'Khi có người hứa "bao đậu, đi nhanh" và đòi tiền trước, tôi sẽ…', ph:'Ví dụ: …không đóng đồng nào, báo ngay cho thầy cô và kiểm tra trên trang DOLAB.', req:1, min:4}],
    opt:{key:'bome', label:'Nếu người đó là họ hàng, bạn sẽ nói gì với bố mẹ?', ph:'Ví dụ: Con biết chú muốn giúp, nhưng con chỉ đóng tiền cho công ty có giấy phép, có hợp đồng và phiếu thu.'}}
]},

/* ===== TRẠM 2 ===== */
w2:{ai:2, warm:1, t:'Khởi động 30 giây', d:'Đúng hay sai? Ba câu nhanh', mins:1, steps:[
  {k:'tf', items:[
    {t:'Đi siêu thị gần KTX thì không cần mang thẻ cư trú.', a:false, why:'Luật bắt buộc bạn luôn mang thẻ cư trú theo người, đi gần hay đi xa đều vậy.'},
    {t:'Công ty có thể "giữ hộ" thẻ cư trú để bạn khỏi làm mất.', a:false, why:'Không được gửi ai giữ hộ, kể cả Công ty hay Hiệp hội. Nơi nào giữ hộ chiếu, thẻ cư trú của Thực tập sinh là nơi đó vi phạm luật.'},
    {t:'Chỉ cho biết số My Number khi tòa hành chính, Công ty hoặc ngân hàng cần để làm thủ tục.', a:true, why:'My Number dùng cho thuế, bảo hiểm và hỗ trợ khi có thiên tai. Công ty cũng cần số này để làm thuế cho bạn. Ngoài ra, bạn không cho ai biết.'}
  ]}
]},
a21:{ai:2, t:'Đọc thẻ cư trú', d:'Mỗi dòng trên thẻ cư trú có nghĩa là gì', mins:4, steps:[
  {k:'rcard', intro:'Bạn chạm vào từng ô trên thẻ để xem ô đó nghĩa là gì. Có 6 ô, kể cả mặt sau.'},
  {k:'say', who:'tan', mood:'', text:'Ngoài thẻ cư trú, cháu còn có thẻ My Number nữa. Thẻ này dùng khi làm thủ tục thuế, bảo hiểm và nhận hỗ trợ lúc có thiên tai. Từ 14/6/2026, cháu muốn gộp hai thẻ làm một cũng được, để riêng như cũ cũng không sao.'}
]},
a22:{ai:2, t:'Ba lúc tự nhủ "một lần thôi"', d:'Ba lúc mình dễ chủ quan với tấm thẻ', mins:6, steps:[
  {k:'say', who:'hau', mood:'think', text:'Cái bẫy này lạ lắm nhé: chẳng ai gài cả, do tự mình nghĩ ra thôi. Lần sau trong đầu hiện ra câu "một lần thôi", [Tên] dừng lại nghĩ một chút nhé. Quân domino đầu tiên nhỏ xíu, mà đổ một cái là đổ cả hàng đấy!'},
  {k:'branch', title:'Tình huống 1 · Quên thẻ ở nhà',
    comic:{f:[{v:'q_cong',t:'Sáng Chủ nhật, bạn đạp xe đi siêu thị. Ra đến cổng mới nhớ quên thẻ.'},{v:'q_nghi',t:'"Gần mà, quay về mất công. Quên một lần thôi."'}],
      pick:['Đi tiếp, mua nhanh rồi về','Nhờ bạn cùng phòng chụp ảnh thẻ gửi qua','Quay về lấy ví rồi mới đi'], th:['t_xe','t_dt','t_the'],
      end:[{v:'q_ca',t:'Cảnh sát hỏi giấy tờ',p:'Bạn không mang thẻ cư trú nên phải về đồn, chờ người Công ty đến xác nhận. Bạn mất cả ngày Chủ nhật.'},
        {v:'q_anh',t:'Ảnh chụp không phải là thẻ',p:'Luật yêu cầu mang theo thẻ thật. Gửi ảnh thẻ còn dễ lộ thông tin cá nhân của bạn.'},
        {v:'q_vui',t:'Mất thêm 20 phút, yên tâm cả ngày',p:'Bạn nên để thẻ cư trú, thẻ bảo hiểm, thẻ ngân hàng trong một ví nhỏ, ra ngoài là mang theo.'}]}, real:1, foe:'yeu',
    ctx:'Sáng Chủ nhật, bạn đạp xe ra siêu thị cách KTX 10 phút. Ra đến cổng mới nhớ ví để quên trên bàn.',
    whisper:'Gần mà, quay về mất công. Quên một lần thôi.',
    flags:['Thẻ cư trú phải mang theo người mọi lúc','Cảnh sát hay kiểm tra người đi xe đạp','Mất 20 phút còn hơn mất cả buổi ở đồn cảnh sát'],
    opts:[
      {t:'Đi tiếp, mua nhanh rồi về, chắc không ai hỏi.', ok:0, out:{t:'Cảnh sát hỏi giấy tờ', p:'Ở bãi xe, cảnh sát kiểm tra xe đạp và hỏi giấy tờ. Bạn không có thẻ cư trú. Bạn được đưa về đồn chờ người Công ty đến xác nhận. Bạn mất cả ngày Chủ nhật, còn Công ty phải giải thích với cảnh sát.', r:3}},
      {t:'Nhờ bạn cùng phòng chụp ảnh thẻ gửi qua Zalo.', ok:0, out:{t:'Ảnh chụp không phải là thẻ', p:'Luật yêu cầu mang theo thẻ thật. Ảnh chụp không thay được, còn để lộ thông tin cá nhân của bạn trên mạng.', r:3}},
      {t:'Quay về lấy ví rồi mới đi tiếp.', ok:1, out:{t:'Mất thêm 20 phút, yên tâm cả ngày', p:'Bạn đến siêu thị muộn một chút nhưng thoải mái suốt đường đi. Bạn nên để thẻ cư trú, thẻ bảo hiểm, thẻ ngân hàng riêng một ví nhỏ, ra ngoài là mang theo và nhớ giữ cẩn thận.'}}
    ],
    law:{t:'Thẻ cư trú thì lúc nào cũng phải mang theo.', p:[
      'Bạn phải luôn mang thẻ cư trú theo người và đưa ra khi cảnh sát yêu cầu.',
      'Không mang theo thẻ có thể bị phạt tiền đến 200.000 yên.',
      'Bạn không nhờ ai giữ hộ thẻ, kể cả Công ty hay Hiệp hội.'],
      src:L_XNC+', Điều 23 (mang theo thẻ cư trú) và Điều 75-3 (phạt tiền) · '+SRC_SOTAY+', mục 9'},
    fix:'Nếu bị hỏi mà bạn không mang thẻ, hãy bình tĩnh nói thật họ tên, tên Công ty và số điện thoại người hướng dẫn. Đừng bỏ chạy, đừng khai sai.'},
  {k:'branch', title:'Tình huống 2 · Cho mượn thẻ',
    chat:{
      note:'Thẻ cư trú của Hiếu đang chờ gia hạn, mà bạn ấy muốn mua điện thoại trả góp.',
      rep:['Thẻ thì tớ không cho mượn được. Tớ đi hỏi người hướng dẫn cùng cậu nhé.','Ừ, cậu cầm đi, mai trả tớ nhé.','Vậy để tớ ra cửa hàng đứng tên giúp cậu.'],
      res:[null,{them:['Cảm ơn cậu nhé, mai tớ trả ngay!'], when:'Vài tháng sau', t:'Thẻ của bạn, hợp đồng của người khác', p:'Hiếu về nước, để lại hóa đơn chưa trả. Số điện thoại làm bằng thẻ của bạn đã bị dùng để lừa đảo. Vì hợp đồng đứng tên bạn, cảnh sát gọi bạn lên hỏi.'},{them:['Cậu tốt quá! Chiều nay mình đi luôn nhé.'], when:'Sau khi ký hợp đồng', t:'Mọi khoản nợ mang tên bạn', p:'Số điện thoại đó bị dùng làm chuyện gì thì người ta cũng tìm đến bạn. Đưa điện thoại đứng tên mình cho người khác dùng còn là phạm luật.'}],
      push:['Ở chung phòng mà cậu không tin tớ à?','Mai hết khuyến mãi rồi. Tớ mượn có một tiếng thôi.'],
      good:'Tớ tin cậu chứ, nhưng thẻ của ai thì người ấy giữ. Để tớ đi hỏi cùng cậu nhé.', bad:'Thôi được, một tiếng thôi đấy nhé.',
      bres:{them:['Ok, tớ đi ngay đây!'], t:'Một tiếng là đủ để ký hợp đồng', p:'Thẻ đã về lại tay bạn, nhưng hợp đồng thì đứng tên bạn. Cho mượn thẻ cư trú còn có thể bị phạt.'},
      end:'Người hướng dẫn giúp Hiếu chờ gia hạn xong rồi làm hợp đồng bằng thẻ của chính mình. Hai bạn vẫn vui vẻ.'}, real:1, foe:'yeu',
    ctx:'Bạn cùng phòng muốn làm hợp đồng điện thoại trả góp, nhưng thẻ của bạn ấy đang chờ gia hạn. Bạn ấy nhắn:',
    from:'Hiếu', sub:'Bạn cùng phòng',
    msgs:['Cậu cho tớ mượn thẻ cư trú đi làm hợp đồng điện thoại nhé, mai tớ trả ngay.'],
    whisper:'Bạn cùng phòng mà, giúp một lần thôi.',
    flags:['Thẻ mang tên bạn, hợp đồng sẽ đứng tên bạn','Không ai được dùng thẻ cư trú của người khác','Có cách hợp lệ: hỏi người hướng dẫn'],
    opts:[
      {t:'Không cho mượn thẻ, cùng bạn đi hỏi người hướng dẫn cách làm.', ok:1, out:{t:'Người hướng dẫn có cách', p:'Người hướng dẫn giải thích thủ tục, giúp bạn ấy chờ gia hạn xong rồi làm hợp đồng bằng thẻ của chính mình.'}},
      {t:'Cho mượn một buổi thôi, bạn cùng phòng sống chung nên tin được.', ok:0, out:{t:'Thẻ của bạn, hợp đồng của người khác', p:'Hợp đồng điện thoại đứng tên bạn. Vài tháng sau bạn ấy về nước, để lại hóa đơn chưa trả và một số điện thoại đã bị dùng để lừa đảo. Vì hợp đồng đứng tên bạn, cảnh sát gọi bạn lên hỏi.', r:3}},
      {t:'Đi cùng bạn ra cửa hàng, đứng tên mình làm hợp đồng giúp.', ok:0, out:{t:'Đứng tên giúp cũng như cho mượn', p:'Bạn là chủ hợp đồng. Mọi khoản nợ, mọi việc số điện thoại đó gây ra đều gắn với tên bạn. Đưa hoặc bán điện thoại đứng tên mình cho người khác dùng còn là phạm luật.', r:3}}
    ],
    law:{t:'Thẻ của ai, người nấy giữ.', p:[
      'Cho người khác mượn thẻ cư trú có thể bị phạt tù đến 1 năm hoặc phạt tiền đến 200.000 yên, và có thể bị trục xuất.',
      'Đưa điện thoại đứng tên mình cho người khác dùng vi phạm Luật phòng chống sử dụng trái phép điện thoại di động.',
      'Trước khi mua điện thoại, bạn nên báo người hướng dẫn hoặc Hiệp hội. Một số Hiệp hội bắt buộc việc này.'],
      src:L_XNC+' · Luật phòng chống sử dụng trái phép điện thoại di động · '+SRC_SOTAY+', mục 8(2) và 9'},
    fix:'Nếu lỡ cho mượn thẻ, bạn lấy lại ngay. Nếu người kia đã dùng thẻ làm hợp đồng điện thoại, bạn báo người hướng dẫn để cùng ra cửa hàng của nhà mạng giải quyết.'},
  {k:'branch', title:'Tình huống 3 · Việc không được phép làm',
    chat:{swap:1,
      note:'Video nấu món Việt của bạn trên TikTok được 10.000 lượt xem. Một người lạ nhắn cho bạn.',
      rep:['Hay quá, để em bật thử xem sao.','Em cảm ơn, nhưng em chỉ đăng cho vui thôi ạ.','Em bật rồi đóng thuế đầy đủ thì được không ạ?'],
      res:[{them:['Chuẩn rồi, bật đi em!'], when:'Khi tiền về tài khoản', t:'Đây là thu nhập ngoài công việc thực tập', p:'Đã có bạn Thực tập sinh phải về nước vì bật kiếm tiền trên TikTok.'},null,{them:['Được chứ em, đóng thuế đàng hoàng thì ai nói gì nữa.'], when:'Bạn nghe theo', t:'Có đóng thuế thì vẫn sai luật', p:'Bạn muốn làm đúng luật là rất tốt. Nhưng thẻ cư trú chỉ cho bạn làm công việc đã đăng ký. Dù có đóng thuế, bạn vẫn không được bật kiếm tiền.'}],
      push:['Nhiều bạn Thực tập sinh làm rồi có sao đâu. Phí lắm em ơi!','Hay để anh đứng tên nhận tiền, rồi chia em một nửa.'],
      good:'Dạ không ạ. Em đang là Thực tập sinh nên không được kiếm tiền từ kênh đâu ạ.', bad:'Anh đứng tên thì được ạ, chia em một nửa nhé.',
      bres:{them:['Ok em, gửi anh mật khẩu kênh nha.'], t:'Người khác đứng tên, nhưng người nhận tiền vẫn là bạn', p:'Đó vẫn là thu nhập ngoài công việc đã đăng ký. Bạn còn có thể mất luôn kênh vào tay người lạ.'},
      end:'Bạn vẫn đăng video nấu ăn như bình thường, chỉ là không bật kiếm tiền. Nhớ không quay phim trong xưởng khi chưa được Công ty cho phép.'}, real:1, foe:'yeu',
    ctx:'Video nấu món Việt của bạn trên TikTok được 10.000 lượt xem. Một người lạ nhắn:',
    from:'Người lạ', sub:'Tin nhắn TikTok',
    msgs:['Kênh em hay quá! Bật kiếm tiền đi em, tháng vài man (vài chục nghìn yên) chứ ít gì!'],
    whisper:'Chỉ là quay video thôi, đâu phải đi làm thêm bên ngoài. Thử một lần thôi.',
    flags:['Tiền từ mạng xã hội là thu nhập','Thẻ cư trú của bạn ghi rõ hạn chế làm việc','Đã có Thực tập sinh phải về nước vì việc này'],
    opts:[
      {t:'Bật kiếm tiền, chỉ là video vui thôi mà.', ok:0, out:{t:'Thu nhập ngoài tư cách lưu trú', p:'Tiền từ TikTok là thu nhập ngoài công việc thực tập. Đã có bạn Thực tập sinh phải về nước vì việc này.', r:2}},
      {t:'Không bật kiếm tiền, vẫn đăng video vui như bình thường.', ok:1, out:{t:'Vui vẫn được vui', p:'Bạn vẫn chia sẻ cuộc sống ở Nhật lên mạng xã hội được, chỉ là không bật kiếm tiền. Nhớ thêm điều này nữa: không chụp ảnh, quay phim trong xưởng khi chưa được Công ty cho phép.'}},
      {t:'Bật kiếm tiền, nhưng tự đăng ký đóng thuế đầy đủ cho đúng luật.', ok:0, out:{t:'Có đóng thuế thì vẫn sai luật', p:'Bạn muốn làm đúng luật là rất tốt, và từng có học viên hỏi y như vậy. Nhưng thẻ cư trú chỉ cho bạn làm công việc đã đăng ký. Vì vậy, có đóng thuế thì vẫn không được bật kiếm tiền.', r:2}}
    ],
    law:{t:'Thẻ cư trú ghi rõ: không được làm việc khác ngoài việc đã đăng ký.', p:[
      'Bán hàng online, bật kiếm tiền trên mạng hay làm thêm đều có thể bị xem là làm việc trái phép, vì đó không phải công việc bạn đã đăng ký.',
      'Trong thời gian thực tập, Thực tập sinh không được buôn bán để kiếm lời.',
      'Ikusei Shuro cũng chỉ được làm việc ở nơi đã đăng ký.'],
      src:L_XNC+', Điều 19 (hoạt động ngoài tư cách lưu trú) · '+SRC_SOTAY+', mục 9'},
    fix:'Nếu lỡ bật kiếm tiền, bạn tắt ngay rồi hỏi người hướng dẫn xem cần làm gì tiếp. Nói thật sớm thì tốt hơn nhiều so với lúc bị phát hiện.'}
]},
a23:{ai:2, t:'Giữ thẻ đúng cách', d:'Mất thẻ thì làm gì, việc nào nên và không nên', mins:4, steps:[
  {k:'order', intro:'Bạn lỡ làm mất thẻ cư trú. Bạn chạm vào các việc theo đúng thứ tự cần làm nhé.',
    items:['Báo ngay người hướng dẫn ở Công ty','Đến đồn cảnh sát khai báo mất đồ, nhận giấy xác nhận','Chuẩn bị hộ chiếu, 1 ảnh thẻ 4×3 và giấy xác nhận mất','Nộp đơn xin cấp lại tại Cục Quản lý xuất nhập cảnh, trong 14 ngày kể từ khi phát hiện mất'],
    done:'Giấy xác nhận của cảnh sát là một trong những giấy tờ cần nộp khi xin cấp lại. Người hướng dẫn thường sẽ đi cùng bạn.',
    src:L_XNC+' · '+SOTAY24},
  {k:'swipe', labels:{trap:'Không nên', safe:'Nên'}, intro:'Mỗi thẻ là một việc với thẻ cư trú hay My Number. Chọn "Nên" hoặc "Không nên".',
    cards:[
      {t:'Chụp thẻ cư trú gửi cho một trang "Giảm giá siêu thị" để nhận phiếu ưu đãi.', a:'trap', why:'Trang lạ tặng quà để xin ảnh thẻ cư trú là muốn lấy thông tin của bạn đi làm giấy tờ giả.'},
      {t:'Đọc số My Number cho nhân viên tòa hành chính khi làm thủ tục thuế.', a:'safe', why:'Tòa hành chính hoặc Công ty cần số này để làm thuế, bảo hiểm thì bạn khai. Ngoài ra không cho ai biết.'},
      {t:'Đăng ảnh thẻ cư trú lên Facebook để khoe đã sang Nhật.', a:'trap', why:'Ảnh thẻ trên mạng có thể bị lấy để làm giả, mở tài khoản, ký hợp đồng mang tên bạn.'},
      {t:'Để thẻ cư trú, thẻ bảo hiểm, thẻ ngân hàng chung một ví nhỏ, luôn mang theo và giữ cẩn thận.', a:'safe', why:'Để chung một ví thì ra ngoài không bị quên. Trong ví, bạn chỉ nên để ít tiền mặt.'},
      {t:'Nhờ chị quen trong nhóm đồng hương giữ hộ thẻ cho khỏi mất.', a:'trap', why:'Không được gửi thẻ cho ai giữ hộ, kể cả người quen, Công ty hay Hiệp hội.'},
      {t:'Chuyển chỗ ở mới thì khai báo địa chỉ ở tòa hành chính trong 14 ngày.', a:'safe', why:'Địa chỉ mới sẽ được ghi vào mặt sau thẻ cư trú.'}
    ], src:L_XNC+' · '+SRC_SOTAY+', mục 9 · '+SOTAY24}
], cuw:{i:2, f:[{key:'bua2', label:'Mỗi sáng trước khi ra khỏi KTX, tôi sẽ…'}, {key:'tiktok', label:'Bạn muốn chia sẻ gì về cuộc sống ở Nhật trên mạng mà vẫn đúng quy định?'}]}},

/* ===== TRẠM 3 ===== */
w3:{ai:3, warm:1, t:'Khởi động 30 giây', d:'Đúng hay sai? Ba câu nhanh', mins:1, steps:[
  {k:'tf', items:[
    {t:'Bố mẹ sang Nhật thăm thì được ngủ lại KTX vài đêm.', a:false, why:'Người ngoài không được vào ở trong KTX. Hợp đồng thuê nhà ghi rõ số người ở, muốn đón người thân phải theo quy định của Công ty.'},
    {t:'Ở Nhật, đủ 18 tuổi là được hút thuốc, uống rượu.', a:false, why:'Ở Nhật phải đủ 20 tuổi. Đã có Thực tập sinh 18 tuổi bị nhắc nhở vì hút thuốc.'},
    {t:'Phân loại rác sai nhiều lần có thể bị chủ nhà không cho thuê nữa.', a:true, why:'Có bạn Thực tập sinh mới sang 1 tháng đã phải chuyển đi vì vứt rác sai nhiều lần. Quy định này có ghi trong hợp đồng thuê nhà.'}
  ]}
]},
a31:{ai:3, t:'Ba đêm ở ký túc xá', d:'Ba tình huống dễ chủ quan ở KTX', mins:7, steps:[
  {k:'branch', title:'Đêm 1 · Ngủ nhờ một đêm',
    chat:{
      note:'Đã 23 giờ. Tuấn đến thăm bạn và lỡ chuyến tàu cuối.',
      rep:['Ừ, qua đi, sáng sớm cậu về là được.','KTX không cho người ngoài ngủ lại. Để tớ gọi hỏi người hướng dẫn, rồi tìm chỗ nghỉ gần ga cho cậu.','Qua đi, nhưng đi nhẹ nói khẽ, 6 giờ sáng cậu về nhé.'],
      res:[{them:['Cảm ơn cậu, 15 phút nữa tớ tới!'], when:'Nửa đêm', t:'Hàng xóm báo chủ nhà', p:'Hợp đồng thuê nhà ghi rõ số người ở. Chủ nhà gọi Công ty đến nói chuyện, còn bạn nhận biên bản nhắc nhở.'},null,{them:['Yên tâm, tớ im như tờ luôn.'], when:'Sáng hôm sau', t:'Nói khẽ vẫn là vi phạm nội quy', p:'Dù không ai phàn nàn, bạn vẫn cho người ngoài ở lại. Lần sau Công ty sẽ khó tin bạn.'}],
      push:['Nhà nghỉ tốn tiền lắm. Tớ nằm dưới sàn cũng được mà.','Bạn thân mà nỡ để tớ ngoài đường à? 😢'],
      good:'Ai nỡ để cậu ngoài đường chứ. Tớ tìm chỗ nghỉ gần ga cho cậu ngay đây.', bad:'Thôi cậu qua đi, đừng để ai thấy là được.',
      bres:{them:['Ok, tớ đi cửa sau cho chắc!'], t:'Giấu thì càng khó giải thích', p:'Có người thấy người lạ vào KTX lúc nửa đêm. Bạn vừa vi phạm nội quy, vừa bị xem là cố tình giấu.'},
      end:'Người hướng dẫn chỉ một nhà nghỉ nhỏ gần ga. Tuấn có chỗ ngủ an toàn, còn bạn vẫn giữ đúng nội quy.'}, real:1, foe:'yeu',
    ctx:'Bạn thân từ tỉnh khác đến thăm, lỡ chuyến tàu cuối lúc 23 giờ. Bạn ấy nhắn:',
    from:'Tuấn', sub:'Bạn thân, làm ở tỉnh khác',
    msgs:['Lỡ tàu rồi, cho tớ ngủ nhờ một đêm nhé, sáng sớm tớ về.'],
    whisper:'Một đêm thôi, ai biết đâu.',
    flags:['KTX là nhà Công ty thuê, hợp đồng ghi rõ số người ở','Người ngoài không được vào ở','Có thể gọi hỏi người hướng dẫn ngay'],
    opts:[
      {t:'Cho ngủ nhờ, sáng sớm bạn về là được.', ok:0, out:{t:'Chủ nhà biết chuyện', p:'Hàng xóm thấy người lạ ra vào lúc nửa đêm và báo chủ nhà. Hợp đồng thuê nhà ghi rõ bao nhiêu người ở. Chủ nhà gọi Công ty đến nói chuyện, còn bạn nhận biên bản nhắc nhở.', r:1}},
      {t:'Gọi hỏi người hướng dẫn, rồi giúp bạn tìm chỗ nghỉ gần ga.', ok:1, out:{t:'Tuấn có chỗ ngủ, còn bạn vẫn giữ đúng nội quy', p:'Người hướng dẫn chỉ một nhà nghỉ nhỏ gần ga. Bạn thân có chỗ ngủ an toàn, còn bạn giữ được lòng tin của Công ty.'}},
      {t:'Cho ngủ nhờ nhưng dặn bạn đi nhẹ, nói khẽ và về thật sớm trước 6 giờ.', ok:0, out:{t:'Nói khẽ không đổi được hợp đồng', p:'Dù không ai phàn nàn, việc cho người ngoài ở lại vẫn là vi phạm nội quy và hợp đồng thuê nhà. Lần sau Công ty sẽ khó tin bạn.', r:1}}
    ],
    law:{t:'KTX là nhà Công ty thuê cho bạn, không phải nhà riêng.', p:[
      'Người ngoài không được vào ở trong KTX, kể cả bạn bè cùng sang Nhật qua Esuhai.',
      'Hợp đồng thuê nhà ghi rõ số người ở. Nếu mình vi phạm, sau này Công ty khó thuê nhà cho các em Kohai.',
      'Muốn mời người quen đến chơi thì bạn hỏi trước xem Công ty có cho không.'],
      src:NOIQUY+' · hợp đồng thuê nhà'},
    fix:'Nếu lỡ cho bạn ngủ nhờ, sáng hôm sau bạn báo ngay người hướng dẫn, nói thật và xin lỗi. Nếu giấu, đến lúc bị phát hiện thì chuyện nhỏ cũng thành chuyện lớn.'},
  {k:'branch', title:'Đêm 2 · Đi chơi xa dịp lễ',
    chat:{swap:1,okt:'Bạn vẫn đi chơi, và đã báo trước',
      note:'Nghỉ lễ Obon (giữa tháng 8) được 5 ngày. Nhóm đồng hương rủ bạn đi Osaka, ngủ lại nhà một người bạn.',
      rep:['Đi chứ! Tớ gửi địa chỉ cho bạn cùng phòng là được.','Đi luôn! Nghỉ lễ là thời gian của mình mà.','Tớ đi, nhưng để tớ báo trước cho Công ty và Hiệp hội đã.'],
      res:[{them:['Chuẩn, bạn cùng phòng biết là đủ rồi.'], when:'Khi có tai nạn', t:'Chỉ bạn cùng phòng biết thì chưa đủ', p:'Có anh chị đi chơi bị tai nạn, lúc đầu phải tự lo hết gần 50 triệu tiền viện phí, vì không kịp báo cho ai để được hỗ trợ ngay.'},{them:['Quá đã! Mai 6 giờ gặp ở ga nhé.'], when:'3 ngày sau', t:'Công ty và Hiệp hội tìm bạn suốt 3 ngày', p:'Điện thoại bạn hết pin nên không ai gọi được. Ngày về, bạn nhận biên bản cảnh cáo.'},null],
      push:['Báo rồi Công ty không cho đi thì sao?','Cả nhóm có ai báo đâu, mỗi cậu báo là lộ hết đó.'],
      good:'Nhắn một tin là xong mà. Có chuyện gì còn có người giúp mình.', bad:'Ừ, thôi tớ không báo nữa.',
      bres:{them:['Vậy đi, giữ kín nhé cả nhà!'], t:'Cả nhóm đi mà không ai biết', p:'Nếu có chuyện xảy ra, Công ty và Hiệp hội không biết tìm các bạn ở đâu để giúp.'},
      end:'Bạn gửi địa chỉ, số điện thoại và ngày về. Công ty dặn vài lưu ý, bạn đi chơi vui và về đúng hẹn.'}, real:1, foe:'yeu',
    ctx:'Kỳ nghỉ lễ Obon 5 ngày. Nhóm đồng hương rủ đi Osaka, ngủ lại nhà một người bạn.',
    from:'Nhóm Đi Chơi Obon', sub:'Nhóm chat 6 người',
    msgs:['Đi 3 ngày thôi, báo Công ty làm gì cho phiền.'],
    whisper:'Nghỉ lễ là thời gian của mình. Đi một lần thôi mà.',
    flags:['Ngủ lại ở bên ngoài thì cần báo trước','Công ty, Hiệp hội cần biết bạn ở đâu khi có chuyện','Đi xa không báo, mọi người sẽ lo lắng nếu không liên lạc được'],
    opts:[
      {t:'Đi, nhưng gửi bạn cùng phòng địa chỉ, số điện thoại để có chuyện gì còn liên lạc được ngay.', ok:0, out:{t:'Chỉ bạn cùng phòng biết thì chưa đủ', p:'Công ty và Hiệp hội vẫn không biết bạn ở đâu. Có anh chị đi chơi bị tai nạn, lúc đầu phải tự lo hết gần 50 triệu tiền viện phí, vì không kịp báo cho ai để được hỗ trợ ngay.', r:1}},
      {t:'Đi luôn, nghỉ lễ là thời gian riêng của mình.', ok:0, out:{t:'Không ai liên lạc được', p:'Điện thoại hết pin. Công ty và Hiệp hội tìm bạn suốt 3 ngày, lo không biết đi đâu. Ngày về, bạn được mời lên gặp quản lý và nhận biên bản cảnh cáo.', r:1}},
      {t:'Báo trước cho Công ty và Hiệp hội, ghi rõ địa chỉ, số điện thoại.', ok:1, out:{t:'Đi chơi mà Công ty vẫn yên tâm', p:'Công ty dặn vài lưu ý, lưu số điện thoại của bạn. Bạn đi chơi vui và về cũng đúng hẹn.'}}
    ],
    law:{t:'Đi xa hay ngủ lại bên ngoài thì bạn báo trước cho Công ty và Hiệp hội.', p:[
      'Trước khi ngủ lại bên ngoài, bạn báo cho Công ty và Hiệp hội địa chỉ, số điện thoại và ngày về.',
      'Nếu bạn đi xa mà không báo, Công ty và Hiệp hội sẽ rất lo khi không gọi được cho bạn.'],
      src:NOIQUY},
    fix:'Nếu đi rồi mới nhớ là chưa báo, bạn gọi ngay cho người hướng dẫn, nói mình đang ở đâu và ngày nào về.'},
  {k:'branch', title:'Đêm 3 · Camera trong phòng',
    comic:{f:[{v:'r_do',t:'Ngăn tủ của bạn lại bị ai đó mở ra. Bạn nghi là bạn cùng phòng.'},{v:'r_mua',t:'"Lén gắn một cái camera, có bằng chứng là xong. Một lần này thôi."'}],
      pick:['Hỏi thẳng bạn ấy trước mặt cả phòng','Cất đồ vào tủ có khóa, báo người hướng dẫn','Lén gắn camera để có bằng chứng'], th:['t_noi','t_khoa','t_mt'],
      end:[{v:'r_cai',t:'Từ nghi ngờ thành đánh nhau',p:'Hai bên cãi nhau rồi đánh nhau. Làm người khác bị thương thì có thể bị cảnh sát xử lý và phải về nước.'},
        {v:'r_on',t:'Chuyện được giải quyết đúng cách',p:'Người hướng dẫn nói chuyện riêng với hai bạn, rồi cả phòng thống nhất lại quy tắc. Đồ của bạn an toàn.'},
        {v:'r_loi',t:'Người gặp rắc rối lại là bạn',p:'Camera có thể quay cả lúc người khác thay đồ. Lén gắn camera là xâm phạm đời sống riêng của họ.'}]}, real:1, foe:'yeu',
    ctx:'Bạn nghi bạn cùng phòng hay lục đồ của mình. Trên mạng bán loại camera mini rất rẻ.',
    whisper:'Lén gắn một cái camera, có bằng chứng là xong. Một lần này thôi.',
    flags:['Phòng là nơi người khác sinh hoạt riêng tư','Gắn camera phải xin phép Công ty và người ở chung','Mâu thuẫn có người hướng dẫn hỗ trợ'],
    opts:[
      {t:'Hỏi thẳng bạn ấy trước mặt cả phòng cho bạn ấy xấu hổ.', ok:0, out:{t:'Từ nghi ngờ thành đánh nhau', p:'Hai bên cãi nhau rồi đánh nhau. Làm người khác bị thương hoặc cầm dao thì có thể bị cảnh sát xử lý và phải về nước.', r:2}},
      {t:'Cất đồ có giá trị vào tủ có khóa và báo người hướng dẫn để được hỗ trợ.', ok:1, out:{t:'Chuyện được giải quyết đúng cách', p:'Người hướng dẫn nói chuyện riêng với hai bạn và cả phòng thống nhất lại quy tắc. Đồ của bạn an toàn, tình cảm trong phòng không vỡ.'}},
      {t:'Lén gắn camera nhỏ trong phòng để có bằng chứng rõ ràng trước khi nói chuyện.', ok:0, out:{t:'Người gặp rắc rối lại là bạn', p:'Camera có thể ghi cả những hình ảnh nhạy cảm. Lén gắn camera là xâm phạm đời sống riêng của người khác, nên người bị xử lý lại là bạn.', r:3}}
    ],
    law:{t:'Sống chung thì tôn trọng chuyện riêng của nhau, có gì thì nói với nhau.', p:[
      'Tự ý gắn camera ở chỗ người khác sinh hoạt là xâm phạm quyền riêng tư, có thể bị kiện hoặc bị cảnh sát xử lý.',
      'Gắn camera phải xin phép Công ty và người ở chung, và chỉ đặt ở khu vực sinh hoạt chung.',
      'Nếu đánh nhau, làm người khác bị thương hay cầm dao, bạn có thể bị cảnh sát xử lý, bị dừng chương trình và phải về nước.'],
      src:NOIQUY},
    fix:'Nếu lỡ gắn camera, bạn tháo ra ngay, xóa hết những gì đã quay, rồi báo người hướng dẫn và xin lỗi bạn cùng phòng.'}
]},
a32:{ai:3, t:'Nội quy nhà chung', d:'Căn phòng KTX, việc nên và không nên làm', mins:6, steps:[
  {k:'scene', intro:'Chạm vào từng góc trong căn phòng KTX để xem những nội quy hay gặp.',
    spots:[
      {k:'gen', name:'Lối vào', x:12, y:66, why:'Bạn cởi giày ở lối vào (genkan) và xếp gọn, không mang giày dép vào phòng.'},
      {k:'bep', name:'Bếp', x:37, y:40, why:'Nấu xong, bạn tắt bếp ga. Trước khi ra khỏi phòng, nhớ kiểm tra lại lần nữa. Hỏa hoạn ở KTX là chuyện rất nghiêm trọng.'},
      {k:'dh', name:'Điều hòa', x:65, y:22, why:'Bật điều hòa thì đóng cửa sổ. Tiền điện hằng tháng cả phòng chia đều, nên ai dùng phí là dễ cãi nhau.'},
      {k:'bc', name:'Ban công', x:89, y:34, why:'Bạn phơi đồ gọn gàng, mặc quần áo đàng hoàng khi ra ban công và nói nhỏ sau 22 giờ.'},
      {k:'rac', name:'Góc rác', x:75, y:70, why:'Mỗi loại rác có ngày bỏ riêng: rác cháy được, không cháy được, chai lọ… Bạn xem lịch của khu nhà rồi bỏ đúng ngày, đúng giờ.'}
    ], src:NOIQUY+' · hợp đồng thuê nhà'},
  {k:'swipe', labels:{trap:'Không nên', safe:'Nên'}, intro:'Mỗi thẻ là một việc ở KTX. Chọn "Nên" hoặc "Không nên".',
    cards:[
      {t:'Đi giày dép vào trong phòng cho nhanh.', a:'trap', why:'Ở Nhật, mọi người cởi giày ở lối vào (genkan) rồi mới vào nhà.'},
      {t:'Nuôi một chú mèo nhỏ trong phòng cho đỡ buồn.', a:'trap', why:'Nội quy KTX không cho nuôi thú cưng. Lúc buồn, bạn rủ cả phòng nấu ăn hoặc gọi về nhà nhé.'},
      {t:'Kiểm tra bếp ga và tàn thuốc trước khi ra khỏi phòng.', a:'safe', why:'Chỉ một đốm lửa quên tắt cũng có thể làm cháy cả dãy nhà. Trước khi khóa cửa, bạn nhìn lại xem bếp đã tắt chưa nhé.'},
      {t:'Vừa bật điều hòa vừa mở cửa sổ cho thoáng.', a:'trap', why:'Tiền điện thường chia đều cho cả phòng, nên một người lãng phí là mọi người cùng trả. Đã có hai bạn Thực tập sinh mâu thuẫn với nhau chỉ vì chuyện này.'},
      {t:'Gọi video với gia đình thật to lúc 23 giờ.', a:'trap', why:'Sau 22 giờ nên giữ yên lặng. Hàng xóm hay phàn nàn nhất là vì ồn.'},
      {t:'Tự lắp internet trong phòng cho tiện.', a:'trap', why:'Lắp internet hay truyền hình cáp phải được Công ty đồng ý.'},
      {t:'Dọn sạch phòng và phân loại rác trước ngày về nước.', a:'safe', why:'Khi về nước, Thực tập sinh phải tự trả tiền dọn phòng và vứt rác. Để lại phòng sạch cũng là giữ chỗ ở cho Kohai.'}
    ], src:NOIQUY+' · hợp đồng thuê nhà'},
  {k:'age'}
]},
a33:{ai:3, t:'Nhập gia tùy tục', d:'Đọc bài Tikme về văn hóa và quy tắc ở Nhật', mins:6, steps:[
  {k:'tikme', url:'https://tikme.com/kien-thuc/10-dieu-can-biet-truoc-khi-sang-nhat', title:'Văn hóa Nhật Bản: 10 điều cần biết trước khi đi để tránh "sốc văn hóa"', cat:'Tikme · Cuộc sống tại Nhật', mins:9,
    intro:'Đọc kỹ mục 3 (giữ im lặng) và mục 4 (rác), rồi quay lại đây trả lời 3 câu hỏi.',
    qs:[
      {t:'Theo bài viết, nếu phân loại rác sai hoặc bỏ rác sai ngày, chuyện gì thường xảy ra?', o:['Bị phạt tù ngay','Túi rác bị để lại tại chỗ, dán nhãn nhắc nhở','Không ai để ý, miễn là bỏ đúng chỗ để rác'], a:1, why:'Đây chủ yếu là chuyện ý thức. Nhưng vứt sai nhiều lần thì hàng xóm, chủ nhà sẽ nhắc nhở.'},
      {t:'Vứt rác kiểu nào mới là phạm pháp và có thể bị phạt rất nặng?', o:['Bỏ rác sai ngày','Phân loại sai chai nhựa và lon, bị dán nhãn nhắc nhở','Đổ trộm rác, vứt rác bừa bãi nơi công cộng'], a:2, why:'Bài viết nêu mức phạt có thể đến 5 năm tù, hoặc 10 triệu yên, hoặc cả hai.'},
      {t:'Trên tàu điện, xe buýt, bạn nên làm gì với điện thoại?', o:['Để chế độ im lặng, không gọi điện hay nghe máy','Nghe gọi bình thường nhưng nói nhỏ, che miệng lại','Mở loa ngoài xem video'], a:0, why:'Nói chuyện ồn ào nơi công cộng là không tôn trọng người xung quanh.'}
    ],
    after:'Vứt rác sai còn làm phiền cả khu nhà. Có bạn Thực tập sinh mới sang một tháng đã phải chuyển đi, vì vứt rác sai nhiều lần nên chủ nhà không cho thuê nữa. Từ đó, khu nhà ấy ngại cho người nước ngoài thuê. Mấy tuần đầu chưa quen, cháu cứ hỏi người hướng dẫn cách phân loại, đừng ngại nhé.',
    src:'Luật xử lý chất thải Nhật Bản (廃棄物処理法) · '+NOIQUY}
], cuw:{i:1, f:[{key:'phong', label:'Ba quy tắc tôi muốn cả phòng thống nhất ngay tuần đầu là…'}, {key:'mauthuan', label:'Khi có mâu thuẫn với bạn cùng phòng, bạn sẽ mở lời thế nào để không thành cãi nhau?'}]}},

/* ===== TRẠM 4 ===== */
w4:{ai:4, warm:1, t:'Khởi động 30 giây', d:'Đúng hay sai? Ba câu nhanh', mins:1, steps:[
  {k:'tf', items:[
    {t:'Thời gian đi đường từ KTX đến xưởng được tính vào giờ làm.', a:false, why:'Thời gian đi đường không tính là giờ làm việc. Giờ làm tiêu chuẩn không quá 8 giờ một ngày, 40 giờ một tuần.'},
    {t:'Ngày phép năm có thể đổi thành tiền, hoặc bán cho bạn bè.', a:false, why:'Ngày phép là để nghỉ, không đổi thành tiền và cũng không bán cho ai được.'},
    {t:'Bị trưởng ca nhắc vì làm sai quy trình nghĩa là mình đang bị bắt nạt.', a:false, why:'Người ta nhắc để bạn làm tốt hơn, nên bạn lắng nghe và sửa nhé. Bắt nạt là chuyện khác, phần sau sẽ nói rõ.'}
  ]}
]},
a41:{ai:4, t:'Đọc phiếu lương', d:'Từ tổng thu nhập đến thực lĩnh, là số tiền về tay bạn', mins:7, steps:[
  {k:'explore', style:'payslip', intro:'Đây là phiếu lương mẫu, số tiền chỉ để tập đọc. Lương của bạn có thể khác. Chạm vào từng dòng có dấu chấm để xem tiền của bạn đi đâu.',
    items:[
      {k:'kb', jp:'基本給', lbl:'Lương cơ bản', val:'192,000', why:'Lương ghi trong hợp đồng, bằng tiền lương mỗi giờ nhân với số giờ làm. Lương mỗi giờ không được thấp hơn mức tối thiểu của tỉnh bạn làm việc.'},
      {k:'zg', jp:'残業手当', lbl:'Phụ cấp tăng ca', val:'+30,000', why:'Làm quá 8 giờ một ngày hoặc 40 giờ một tuần thì được trả tiền tăng ca. Mỗi giờ tăng ca được ít nhất 1,25 lần lương giờ bình thường.'},
      {k:'pc', jp:'諸手当', lbl:'Phụ cấp khác', val:'+10,000', sub:1},
      {k:'tg', jp:'総支給額', lbl:'Tổng thu nhập', val:'232,000', tot:1, sub:1},
      {k:'st', jp:'所得税', lbl:'Thuế thu nhập', val:'−4,700', why:'Mỗi tháng Công ty tạm trừ một khoản. Cuối năm Công ty tính lại (quyết toán thuế). Nếu bạn đang nuôi người thân, ví dụ bố mẹ, bạn có thể được trả lại một phần.'},
      {k:'jm', jp:'住民税', lbl:'Thuế cư trú', val:'−8,500', why:'Tính trên thu nhập năm trước, nên năm đầu thường chưa phải đóng. Từ năm thứ 2, tiền bạn nhận về sẽ ít đi một chút, nên bạn tính trước nhé.'},
      {k:'kk', jp:'健康保険', lbl:'Bảo hiểm y tế', val:'−12,000', why:'Nhờ khoản này, khi khám chữa bệnh bạn chỉ trả 30% chi phí.'},
      {k:'nk', jp:'厚生年金', lbl:'Bảo hiểm hưu trí (Nenkin)', val:'−21,960', why:'Đây là khoản lớn trong các khoản bảo hiểm, nhưng bạn không mất hết. Sau khi rời Nhật, bạn có 2 năm để nộp đơn xin nhận lại một phần (tính tối đa 5 năm đóng).'},
      {k:'ky', jp:'雇用保険', lbl:'Bảo hiểm thất nghiệp', val:'−1,160', sub:1},
      {k:'ry', jp:'寮費', lbl:'Tiền nhà (KTX)', val:'−20,000', why:'Tiền KTX trừ thẳng vào lương. Điện, nước, gas thường bạn tự trả thêm.'},
      {k:'td', jp:'手取り', lbl:'Thực lĩnh', val:'163,680', tot:1, sub:1}
    ],
    done:'Tổng thu nhập là 232.000 yên, còn tiền về tay bạn là 163.680 yên. Biết trước cách tính thì bạn sẽ không bất ngờ, cũng không nghĩ mình bị "trừ oan".',
    src:L_LD+', Điều 32 (giờ làm) và Điều 37 (tiền tăng ca)'},
  {k:'tikme', url:'https://tikme.com/kien-thuc/thue-bao-hiem', title:'Pháp luật & Bảo hiểm tại Nhật: Nắm vững kiến thức, làm chủ cuộc sống', cat:'Tikme · Quy định & Bảo hiểm', mins:8,
    intro:'Đọc mục "Thuế & Bảo hiểm" và "Những điều tuyệt đối KHÔNG được làm", rồi quay lại trả lời 3 câu hỏi.',
    qs:[
      {t:'Trong các khoản bị trừ, khoản nào năm đầu thường chưa phải đóng?', o:['Bảo hiểm y tế','Thuế cư trú (住民税)','Bảo hiểm hưu trí (厚生年金)'], a:1, why:'Thuế cư trú tính trên thu nhập năm trước nên thường bắt đầu trừ từ năm thứ 2.'},
      {t:'Theo bài viết, khi bị Công ty đối xử không tốt hoặc nợ lương, nhiều người hay làm sai điều gì?', o:['Báo OTIT hoặc Hiệp hội','Bỏ trốn vì nghĩ mình không có quyền lên tiếng','Ghi lại chuyện đã xảy ra rồi hỏi người hướng dẫn trước'], a:1, why:'Bỏ trốn thì bạn có thể mất tư cách lưu trú, và càng khó đòi lại tiền lương. Bạn nên báo người hướng dẫn, Hiệp hội, Esuhai hoặc OTIT.'},
      {t:'Làm thêm buổi tối ở quán bar, dù chỉ rửa bát, thì sao?', o:['Được, vì chỉ rửa bát','Được nếu chỉ làm ngày nghỉ và quán trả lương đủ','Vi phạm nghiêm trọng, có thể bị trục xuất'], a:2, why:'Thực tập sinh không được làm thêm ở bất kỳ đâu, càng không được làm ở quán bar hay nơi giải trí về đêm, kể cả việc phụ như rửa bát.'}
    ],
    after:'Tháng nào cháu cũng giữ lại phiếu lương nhé. Sau này cháu sẽ cần để đối chiếu, quyết toán thuế và làm thủ tục nhận lại Nenkin khi về nước.',
    src:L_LD+' · '+L_XNC},
  {k:'slips', ps:[
    {who:'Nam', m:'Tháng 5', t:'Nam mới sang Nhật. Tháng này Nam tăng ca 20 giờ. Lương mỗi giờ của Nam là 1.200 yên.',
      r:{kb:'192,000',zg:'0',tg:'192,000',st:'−3,200',jm:'0',kk:'−9,500',nk:'−17,385',ky:'−960',ry:'−20,000',td:'140,955'}, bad:'zg', fix:'30,000',
      no:{'':'Bạn đọc lại chuyện của Nam nhé. Tháng này Nam có tăng ca.'},
      why:'Giờ tăng ca được trả ít nhất 1,25 lần: 1.200 × 1,25 × 20 giờ = 30.000 yên.',
      q:'Nam nên làm gì trước?', o:[
        ['Im lặng, chờ xem tháng sau có trả bù không',0,'Để càng lâu càng khó nhớ mình đã làm bao nhiêu giờ. Nên hỏi ngay trong tháng này.'],
        ['Hỏi người hướng dẫn, mang theo giờ làm đã ghi',1],
        ['Đăng phiếu lương lên Facebook hỏi mọi người',0,'Phiếu lương có thông tin riêng của bạn và của Công ty. Người trên mạng cũng không sửa phiếu giúp bạn được.']],
      end:'Có thể Công ty chỉ tính nhầm. Nếu hỏi rồi mà vẫn không được trả, Nam báo Hiệp hội, Esuhai hoặc gọi OTIT.',
      law:{p:['Làm quá 8 giờ một ngày hoặc 40 giờ một tuần thì được trả ít nhất 1,25 lần lương giờ bình thường.','Mỗi ngày bạn nên tự ghi giờ vào làm và giờ về. Khi cần hỏi, bạn có số để đối chiếu.'],src:L_LD+', Điều 32 (giờ làm) và Điều 37 (tiền tăng ca)'}},
    {who:'Hoa', m:'Tháng 5', t:'Hoa mới sang Nhật. Hợp đồng ghi tiền nhà 20.000 yên một tháng. Tháng này Hoa tăng ca 10 giờ, mỗi giờ tăng ca 1.500 yên.',
      r:{kb:'192,000',zg:'+15,000',tg:'207,000',st:'−3,700',jm:'0',kk:'−9,500',nk:'−17,385',ky:'−1,035',ry:'−35,000',td:'140,380'}, bad:'ry', fix:'−20,000',
      no:{'':'Bạn so phiếu lương với hợp đồng của Hoa nhé. Có một khoản bị trừ nhiều hơn.'},
      why:'Hợp đồng ghi 20.000 yên, phiếu lương trừ 35.000 yên. Hoa bị trừ thừa 15.000 yên.',
      q:'Hoa nên làm gì trước?', o:[
        ['Nghỉ làm vài ngày để phản đối',0,'Tự ý nghỉ làm thì Hoa lại thành người sai. Hỏi cho rõ trước đã.'],
        ['Bỏ qua, chắc Công ty tính đúng',0,'Công ty cũng có lúc nhầm. Nếu không hỏi, tháng sau có thể lại bị trừ như vậy.'],
        ['Mang hợp đồng và phiếu lương đi hỏi người hướng dẫn',1]],
      end:'Hai tờ giấy đặt cạnh nhau thì ai cũng thấy chỗ lệch. Nếu Công ty có lý do tăng tiền nhà, Hoa cần được giải thích và đồng ý trước.',
      law:{p:['Thuế và bảo hiểm được trừ theo luật. Còn tiền nhà và các khoản khác, Công ty phải ký giấy thỏa thuận với người đại diện cho nhân viên trước, rồi mới được trừ vào lương.','Bạn nên giữ hợp đồng và phiếu lương từng tháng để đối chiếu.'],src:L_LD+', Điều 24 (trả lương)'}},
    {who:'Tú', m:'Tháng 6', t:'Tú sang Nhật từ đầu năm ngoái. Tháng này không tăng ca, tiền nhà vẫn 20.000 yên. Nhưng lương nhận về ít hơn tháng trước 7.100 yên.',
      r:{kb:'192,000',zg:'0',tg:'192,000',st:'−3,200',jm:'−7,100',kk:'−9,500',nk:'−17,385',ky:'−960',ry:'−20,000',td:'133,855'}, bad:'', see:'jm',
      no:{zg:'Tháng này Tú không tăng ca, nên số 0 là đúng.',jm:'Dòng này mới có từ tháng 6, nhưng không sai. Tú đã sang năm thứ hai ở Nhật nên bắt đầu đóng thuế cư trú.'},
      why:'Lương giảm 7.100 yên vì bắt đầu trừ thuế cư trú. Thuế này tính trên thu nhập năm trước, nên năm đầu thường chưa phải đóng.',
      q:'Tú nên làm gì tiếp?', o:[
        ['Tính lại chi tiêu, vì các tháng sau cũng bị trừ',1],
        ['Yêu cầu Công ty trả lại 7.100 yên',0,'Công ty trừ khoản này để nộp cho thành phố nơi Tú ở, Công ty không giữ lại.'],
        ['Tìm chỗ làm khác vì lương bị giảm',0,'Đi làm ở đâu tại Nhật cũng phải đóng thuế cư trú. Thực tập sinh tự ý đổi chỗ làm còn vi phạm quy định.']],
      end:'Thuế cư trú thường trừ từ tháng 6 đến tháng 5 năm sau. Thấy lương giảm mà chưa hiểu vì sao, bạn cứ hỏi người hướng dẫn.',
      law:{p:['Ngày 1 tháng 1, ai đang có địa chỉ ở Nhật và năm trước có thu nhập đủ mức quy định thì phải đóng thuế cư trú. Người nước ngoài cũng vậy.','Công ty trừ vào lương mỗi tháng rồi nộp cho thành phố nơi bạn ở.'],src:'Luật Thuế địa phương Nhật Bản (地方税法), Điều 321-3 và 321-5'}}
  ]}
]},
a42:{ai:4, t:'Ba tình huống ở nơi làm việc', d:'Trung thực với Công ty, lên tiếng khi bị đối xử sai', mins:7, steps:[
  {k:'branch', img:'clock', title:'Tình huống 1 · Năm phút giờ nghỉ',
    comic:{f:[{v:'cham',t:'Giờ nghỉ trưa, ai ra khỏi xưởng phải chấm công.'},{v:'lo',t:'"Hâm đồ ăn trước, chấm công sau. Một lần thôi mà!"'}],
      pick:['Chấm công đúng giờ rồi mới đi ăn','Hâm đồ ăn trước, chỉ hôm nay thôi','Lấy thêm một gói đồ ăn của Công ty, vì hôm nay làm mệt quá'], th:['t_may','t_lo','t_goi'],
      end:[{v:'dung',t:'Giờ nào việc nấy',p:'Bạn nghỉ đủ và vào ca đúng giờ. Đồng nghiệp tin bạn, Công ty dễ giao việc mới cho bạn.'},
        {v:'camket',t:'Một lần thành nhiều lần',p:'Một bạn Thực tập sinh từng làm vậy, bị nhắc rồi vẫn làm lại. Đồng nghiệp báo lên Công ty, và bạn ấy phải viết giấy cam kết.'},
        {v:'cam',t:'Mất lòng tin chỉ vì một gói đồ ăn',p:'Một bạn lấy hai gói đồ ăn nhưng chỉ trả tiền gói rẻ. Camera ghi lại được, Công ty không còn tin bạn ấy như trước.'}]}, real:1, foe:'yeu',
    ctx:'Giờ nghỉ trưa, ai ra khỏi xưởng phải chấm công. Bạn nghĩ: "Mình đi hâm đồ ăn trước, lát nữa quay lại chấm công sau. Vậy là được nghỉ thêm vài phút."',
    whisper:'Có năm phút thôi, ai mà để ý. Một lần thôi mà.',
    flags:['Chấm công là lời hứa về thời gian của bạn với Công ty','Đồng nghiệp người Nhật để ý rất kỹ','Lòng tin mất rồi rất khó lấy lại'],
    opts:[
      {t:'Chấm công đúng giờ, tranh thủ ngủ trưa trong giờ nghỉ.', ok:1, out:{t:'Giờ nào việc nấy', p:'Bạn nghỉ đủ, vào ca đúng giờ với đồ bảo hộ chỉnh tề. Đồng nghiệp tin bạn, Công ty dễ giao việc mới cho bạn.'}},
      {t:'Hâm đồ ăn trước rồi chấm công sau, chỉ hôm nay thôi.', ok:0, out:{t:'Một lần thành nhiều lần', p:'Một bạn Thực tập sinh từng làm đúng như vậy, bị nhắc nhở rồi vẫn làm tiếp. Đồng nghiệp bức xúc báo lên Công ty, và bạn ấy phải viết cam kết không làm lại.', r:1}},
      {t:'Lấy thêm một gói đồ ăn của Công ty, coi như bù cho buổi làm mệt.', ok:0, out:{t:'Mất lòng tin chỉ vì một gói đồ ăn', p:'Một bạn đã lên Kỹ năng đặc định lấy hai gói đồ ăn nhưng chỉ trả tiền gói rẻ. Camera ghi lại được, và Công ty không còn tin bạn ấy như trước.', r:1}}
    ],
    law:{t:'Trung thực từ việc nhỏ thì người ta mới tin giao việc lớn.', p:[
      'Giờ nghỉ trưa thường 45 đến 60 phút, đủ để ăn và nghỉ. Ngoài giờ đó là giờ làm.',
      'Lấy đồ của Công ty, của đồng nghiệp khi chưa được phép là trộm cắp, dù chỉ là món nhỏ.',
      'Nếu bị đuổi việc vì làm sai, bạn không còn thu nhập và có thể phải về nước sớm.'],
      src:L_LD+', Điều 34 (giờ nghỉ) · '+L_HS+' (tội trộm cắp)'},
    fix:'Nếu lỡ làm rồi, bạn nên tự đến xin lỗi người hướng dẫn, kể rõ chuyện đã xảy ra và hứa không làm lại. Mình tự nhận lỗi vẫn tốt hơn là để Công ty xem camera rồi mới biết.'},
  {k:'branch', title:'Tình huống 2 · Câu nói của Senpai',
    comic:{f:[{v:'s_mang',t:'Ngày nào Senpai cũng nói trước mặt mọi người: "Chậm thế. Về nước đi."'},{v:'s_buon',t:'"Cứ chịu thêm lần này thôi, nói ra lại mất việc."'}],
      pick:['Im lặng chịu đựng, cố làm nhanh hơn','Đăng lên Facebook để mọi người lên tiếng giúp','Báo người hướng dẫn, Hiệp hội hoặc Esuhai'], th:['t_im','t_fb','t_hd'],
      end:[{v:'s_im',nr:1,t:'Một năm rưỡi im lặng',p:'Một bạn Thực tập sinh đã chịu đựng như vậy đến khi không chịu nổi nữa. Lúc đó mọi chuyện đã khó gỡ hơn rất nhiều. Bị bắt nạt không phải lỗi của bạn, nên bạn cứ nói ra sớm nhé.'},
        {v:'s_mang2',t:'Nhiều người biết nhưng lại khó giúp đỡ được ngay',p:'Bài đăng lan đi, chuyện rối thêm. Người có thể giúp bạn thì vẫn chưa được nghe bạn kể.'},
        {v:'s_ke',t:'Nói với đúng người, đúng lúc',p:'Hiệp hội và Công ty vào cuộc, nói chuyện với Senpai. Có người nghe bạn nói, và bạn đi làm yên tâm trở lại.'}]}, real:1, foe:'yeu',
    ctx:'Mấy tuần nay, một Senpai (người đi trước) trong tổ ngày nào cũng nói trước mặt mọi người: "Chậm thế. Không cho tăng ca nữa. Về nước đi." Bạn thấy rất nặng nề.',
    whisper:'Cứ chịu thêm lần này thôi, nói ra lại mất việc. Chắc rồi sẽ qua.',
    flags:['Lời đe dọa lặp lại, dọa cắt tăng ca, đuổi về nước','Khác với nhắc nhở về cách làm việc','Người thực lòng muốn giúp bạn tiến bộ sẽ không đe dọa vậy'],
    opts:[
      {t:'Im lặng chịu đựng, cố làm nhanh hơn.', ok:0, out:{t:'Một năm rưỡi im lặng', p:'Một bạn Thực tập sinh đã chịu đựng như vậy suốt một năm rưỡi, đến khi không chịu nổi thì đòi chuyển vị trí hoặc về nước. Lúc đó mọi chuyện đã khó gỡ hơn rất nhiều. Bị bắt nạt không phải lỗi của bạn, nên bạn cứ nói ra sớm nhé.', r:2}},
      {t:'Đăng bài lên Facebook kể tội Công ty để mọi người biết và lên tiếng giúp mình.', ok:0, out:{t:'Nhiều người biết nhưng lại khó giúp đỡ được ngay', p:'Bài đăng lan đi, nhưng người có thể giúp bạn lại chưa được nghe bạn kể. Chuyện chưa được giải quyết mà còn rối thêm. Bạn kể thẳng với người hướng dẫn, Hiệp hội hoặc Esuhai thì sẽ được giúp nhanh hơn.', r:1}},
      {t:'Báo người hướng dẫn, Hiệp hội hoặc Esuhai.', ok:1, out:{t:'Nói với đúng người, đúng lúc', p:'Hiệp hội và Công ty vào cuộc, xác nhận lời nói đó là không phù hợp và nói chuyện với Senpai. Có người nghe bạn nói, và bạn đi làm yên tâm trở lại.'}}
    ],
    law:{t:'Bị bắt nạt thì bạn cứ nói ra, bạn không có lỗi.', p:[
      'Nếu bạn liên tục bị đe dọa, xúc phạm bằng những câu như "không cho tăng ca, về nước đi", Hiệp hội và Công ty cần được biết để giúp bạn.',
      'Bị nhắc vì làm sai thì bạn lắng nghe và sửa. Bị bắt nạt thì bạn báo sớm, kèm những gì đã ghi lại: ngày nào, ai nói gì.',
      'Thấy bạn mình bị bắt nạt thì đừng im lặng. Bạn đi cùng bạn ấy để báo nhé.'],
      src:'Luật phòng chống quấy rối quyền lực nơi làm việc (パワハラ防止法) · '+L_TTKN+', Điều 49 (quyền tố cáo)'},
    fix:'Nếu bạn đã chịu đựng lâu rồi thì bây giờ nói ra vẫn chưa muộn. Bạn kể với anh chị Esuhai và mang theo những gì mình đã ghi lại nhé.'},
  {k:'branch', title:'Tình huống 3 · Công ty đòi giữ hộ chiếu',
    comic:{f:[{v:'h_thu',t:'Quản lý thu hộ chiếu, thẻ cư trú của cả nhóm: "Giữ hộ cho khỏi mất."'},{v:'h_cam',t:'"Công ty giữ hộ thì càng an toàn. Lần này cứ đưa thôi."'}],
      pick:['Cả nhóm nghỉ làm một ngày để phản đối','Lễ phép xin được tự giữ, không được thì báo Hiệp hội','Đưa luôn, Công ty bảo gì làm nấy'], th:['t_nghi','t_giu','t_dua'],
      end:[{v:'h_nghi',t:'Muốn lên tiếng là đúng, nhưng làm cách này thì sai',p:'Nghỉ làm không báo là vi phạm nội quy. Cả nhóm bị nhắc nhở, còn chuyện giấy tờ vẫn chưa được giải quyết.'},
        {v:'h_tra',t:'Giấy tờ về đúng chủ',p:'Hiệp hội hoặc OTIT nói chuyện với Công ty, và từng người được nhận lại giấy tờ. Công ty không được làm khó bạn vì bạn đã báo.'},
        {v:'h_dua',t:'Lúc cần thì không có trong tay',p:'Khi đi khám bệnh hay bị cảnh sát hỏi giấy tờ, bạn không có gì để đưa ra. Người làm sai ở đây là bên giữ giấy tờ, không phải bạn. Nếu lỡ đưa rồi, bạn vẫn có quyền xin lại.'}]}, real:1, foe:'yeu',
    ctx:'Một buổi sáng, quản lý thu hộ chiếu và thẻ cư trú của cả nhóm Thực tập sinh, nói là "giữ hộ cho khỏi mất".',
    whisper:'Công ty giữ hộ thì càng an toàn. Lần này cứ đưa thôi.',
    flags:['Thẻ cư trú phải luôn mang theo người','Giữ hộ chiếu, thẻ cư trú của Thực tập sinh là vi phạm','Có nơi để báo như Hiệp hội, OTIT, bạn không cần cãi nhau với Công ty'],
    opts:[
      {t:'Cả nhóm cùng tự ý nghỉ làm một ngày để Công ty thấy mình phản đối việc này.', ok:0, out:{t:'Muốn lên tiếng là đúng, nhưng làm cách này thì sai', p:'Nghỉ làm không báo là vi phạm nội quy, chuyện giấy tờ chưa được giải quyết mà cả nhóm còn bị nhắc nhở.', r:0}},
      {t:'Lễ phép xin được tự giữ thẻ cư trú. Nếu không được thì báo Hiệp hội hoặc OTIT.', ok:1, out:{t:'Giấy tờ về đúng chủ', p:'Hiệp hội trao đổi với Công ty, hộ chiếu và thẻ cư trú được trả lại cho từng người. Bạn không bị đối xử bất lợi vì đã báo cáo.'}},
      {t:'Đưa luôn, Công ty bảo gì thì làm nấy.', ok:0, out:{t:'Giấy tờ không còn trong tay bạn', p:'Khi cần đi khám bệnh, bị cảnh sát hỏi giấy tờ hay muốn đổi chỗ thực tập, bạn không có gì trong tay. Người làm sai ở đây là bên giữ giấy tờ, không phải bạn. Nếu lỡ đưa rồi, bạn vẫn có quyền xin lại.'}}
    ],
    law:{t:'Hộ chiếu và thẻ cư trú phải ở trong tay bạn.', p:[
      'Lấy hộ chiếu, thẻ cư trú của Thực tập sinh với lý do giữ hộ là vi phạm Luật Thực tập kỹ năng.',
      'Bạn có quyền báo vi phạm lên cơ quan chức năng. Công ty và Hiệp hội không được vì vậy mà dừng thực tập hay làm khó bạn.',
      'Các vi phạm khác cũng cần báo: không trả đúng lương trong hợp đồng, không trả tiền tăng ca, cấm bạn ra ngoài.'],
      src:L_TTKN+', Điều 48 (cấm giữ hộ chiếu, thẻ cư trú) và Điều 49 (quyền tố cáo); '+L_IKU+' có quy định tương tự · '+SRC_SOTAY+', mục 14'},
    fix:'Nếu lỡ nộp giấy tờ rồi, bạn lễ phép xin lại thẻ cư trú vì luật bắt mình phải mang theo người. Sau đó, bạn gọi Hiệp hội, Esuhai hoặc đường dây tiếng Việt của OTIT, số 0120-250-168.'}
]},
a43:{ai:4, t:'Ai đúng, ai sai?', d:'Lỗi của ai, và cách đòi lại tiền tăng ca bị thiếu', mins:7, steps:[
  {k:'classify', one:1, pics:['v_0','v_1','v_2','v_3','v_4','v_5','v_6'], ci:['user','building','check'], ask:'Chuyện này thuộc nhóm nào?', dv:'chuyện', hint:['Trong chuyện này, bạn không làm gì sai. Bạn thử nhóm khác nhé.','Công ty không làm sai trong chuyện này. Bạn đọc kỹ lại nhé.','Chuyện này không bình thường đâu. Đây là lỗi của mình, hay quyền lợi của mình bị ảnh hưởng?'],
    sum:'Lỗi của mình thì mình sửa. Thấy quyền lợi bị ảnh hưởng thì hỏi Công ty trước, chưa xong thì tìm Hiệp hội.', intro:'Mỗi chuyện dưới đây thuộc nhóm nào? Chạm vào nhóm đúng.',
    cats:['Mình cần sửa','Cần hỏi lại Công ty','Bình thường ở Nhật'],
    items:[
      {t:'Bị nhắc nhiều lần vì đến muộn 5 phút.', a:0, why:'Ở Nhật, đến đúng giờ là cách để mọi người tin mình. Bạn thử đến sớm 5 đến 10 phút nhé.', src:''},
      {t:'Tăng ca nhưng phiếu lương không tính tiền tăng ca.', a:1, why:'Hỏi lại Công ty trước, vì có thể chỉ là tính nhầm. Nếu đúng là Công ty không trả thì Công ty vi phạm Luật Tiêu chuẩn lao động, và bạn báo Hiệp hội.', src:L_LD+', Điều 37'},
      {t:'Sau một năm, Công ty chuyển bạn sang công đoạn khác.', a:2, why:'Công ty đổi việc để bạn học thêm kỹ năng, sau này còn hướng dẫn lại Kohai. Bạn cứ vui vẻ nhận việc mới nhé.', src:''},
      {t:'Trêu đồng nghiệp nữ người Nhật chuyện yêu đương dù chị ấy không vui.', a:0, why:'Đây là quấy rối. Từng có một chị đồng nghiệp hoảng sợ đến mức phải nghỉ làm một tuần.', src:''},
      {t:'Công ty đưa bạn sang làm ở một công ty khác, cùng công việc thực tập, rồi trả tiền riêng cho bạn.', a:1, why:'Bạn chỉ được làm ở nơi đã đăng ký. Sang chỗ khác, dù làm cùng một việc, vẫn là sai quy định. Bạn hãy hỏi lại Công ty và Hiệp hội.', src:L_TTKN},
      {t:'Mùa cao điểm, công việc thời vụ có ngày làm hơn 8 giờ theo lịch đã thông báo.', a:2, why:'Với công việc thời vụ, luật cho phép Công ty xếp giờ làm dài hơn vào mùa cao điểm. Làm quá số giờ đã xếp thì vẫn được trả tiền tăng ca.', src:L_LD},
      {t:'Làm hỏng dụng cụ vì không làm theo hướng dẫn.', a:0, why:'Lỡ làm hỏng thì bạn báo ngay, đừng giấu, vì có trường hợp phải bồi thường. Chỗ nào chưa hiểu, bạn cứ hỏi người hướng dẫn cho đến khi hiểu.', src:''}
    ]},
  {k:'say', who:'tan', mood:'', src:L_TTKN+' · '+L_IKU,
    text:'Muốn đổi chỗ làm thì tùy chương trình, cháu nhé. Thực tập sinh chỉ được đổi khi có lý do bắt buộc, ví dụ Công ty ngừng hoạt động, không trả lương, hoặc cháu bị bạo hành, quấy rối. Gặp chuyện như vậy, cháu báo Hiệp hội trước, chưa xong thì gọi OTIT. Còn Ikusei Shuro thì được xin đổi khi đã làm đủ 1 hoặc 2 năm tùy ngành, đậu kỳ thi kỹ năng và đủ trình độ tiếng Nhật (từ A2.1, khoảng N4).'},
  {k:'doitien', ten:'Đòi lại tiền tăng ca', mo:'Hùng làm ở công trường, tuần nào cũng làm sáu ngày. Bạn chạm vào từng ngày trong sổ của Hùng để đếm giờ.',
    ngay:[['Thứ 2',8,'8h đến 17h'],['Thứ 3',8,'8h đến 17h'],['Thứ 4',8,'8h đến 17h'],['Thứ 5',8,'8h đến 17h'],['Thứ 6',8,'8h đến 17h'],['Thứ 7',8,'8h đến 17h']],
    qua:'Giờ nghỉ trưa không tính. Luật quy định một tuần làm 40 giờ, nên phần màu vàng là giờ tăng ca.',
    phieu:'Phiếu lương của Hùng lại ghi 0 giờ tăng ca.',
    gio:{q:'Mỗi tuần, Hùng bị thiếu tiền của mấy giờ tăng ca?', o:[
      ['0 giờ, vì ngày nào Hùng cũng chỉ làm 8 giờ',0,'Mỗi ngày thì đúng 8 giờ, nhưng cộng cả tuần là 48 giờ. Phần quá 40 giờ vẫn là tăng ca.'],
      ['8 giờ',1],
      ['48 giờ',0,'40 giờ đầu đã nằm trong lương cơ bản rồi. Bạn chỉ tính phần vượt quá 40 giờ.']]},
    tien:['Mỗi tuần thiếu 12.000 yên.','Lương của Hùng là 1.200 yên một giờ. Giờ tăng ca được trả ít nhất 1,25 lần, tức là 1.500 yên. 8 giờ là 12.000 yên. Mỗi tuần thiếu một ít, nhưng sau 92 tuần thì thành khoảng 110 man (1,1 triệu yên).'],
    giayHoi:'Hùng nên mang theo ba thứ nào để người khác kiểm tra được?', giayXong:'Người khác nhìn vào là thấy ngay Hùng đã làm mấy giờ và được trả bao nhiêu.',
    giay:[{k:'fb',t:'Bài than phiền trên Facebook',no:'Bài đăng chỉ cho thấy Hùng đang bực, không cho biết Hùng đã làm mấy giờ.'},
      {k:'so',t:'Sổ tự ghi giờ làm mỗi ngày',ok:1},
      {k:'nghe',t:'Lời một người bạn: "Công ty tớ trả cao hơn"',no:'Mỗi Công ty có mức lương khác nhau, nên lời kể này không chứng minh được gì.'},
      {k:'phieu',t:'Phiếu lương các tháng',ok:1},
      {k:'anh',t:'Ảnh chụp mình ở công trường',no:'Ảnh này cho thấy Hùng có ở công trường, nhưng không cho biết Hùng làm từ mấy giờ đến mấy giờ.'},
      {k:'hd',t:'Hợp đồng lao động',ok:1}],
    luot:[{v:'hoi',t:'Hùng gặp người hướng dẫn trước, vì cũng có thể Công ty tính nhầm.',q:'Hùng nên nói thế nào?',o:[
        ['"Sao Công ty ăn chặn tiền của em?"',0,'Nghe câu này, người hướng dẫn dễ khó chịu và khó giúp Hùng hơn. Có thể Công ty chỉ tính nhầm, nên Hùng hỏi cho rõ trước đã.'],
        ['"Dạ không có gì đâu ạ."',0,'Hùng không nói thì người hướng dẫn không biết là lương đang bị thiếu.'],
        ['"Thứ Bảy em có đi làm mà phiếu lương ghi 0 giờ tăng ca. Anh xem giúp em với ạ."',1]]},
      {v:'dap',t:'Người hướng dẫn trả lời: "Ở đây trước giờ vẫn tính vậy". Tháng sau, phiếu lương vẫn ghi 0 giờ.',q:'Hùng nên làm gì tiếp?',o:[
        ['Nghỉ làm thứ Bảy tới để phản đối',0,'Tự ý nghỉ là vi phạm nội quy. Lúc đó Hùng lại thành người có lỗi.'],
        ['Mang giấy tờ nhờ Hiệp hội hoặc OTIT giúp',1],
        ['Bỏ sang chỗ khác trả nhiều tiền hơn',0,'Bỏ đi thì Hùng có thể mất tư cách lưu trú, và càng khó đòi lại số tiền này.']]}],
    can:'Hùng được hướng dẫn báo lên cơ quan thanh tra lao động, nơi kiểm tra các công ty có trả lương đúng luật không. Họ đến kiểm tra, rồi Công ty trả lại số tiền còn thiếu.',
    ket:['Hùng lấy lại được tiền vì có giấy tờ','Từ tháng lương đầu tiên, bạn ghi lại giờ làm mỗi ngày và giữ phiếu lương. Thấy thiếu thì hỏi người hướng dẫn trước, chưa xong thì gọi Hiệp hội, Esuhai hoặc OTIT 0120-250-168.'],
    luat:['Làm quá 8 giờ một ngày hoặc quá 40 giờ một tuần là tăng ca, và được trả ít nhất 1,25 lần. Có ngành được xếp giờ khác, ví dụ mùa bận làm nhiều hơn, mùa rảnh làm ít hơn. Vì vậy bạn hỏi lại Công ty trước khi kết luận.','Bạn có quyền báo cho cơ quan thanh tra lao động. Công ty không được đuổi việc hay làm khó bạn vì đã báo.'],
    src:L_LD+', Điều 32, 37 và 104',
    that:'một Thực tập sinh làm ở công ty xây dựng báo là mình không được trả tiền tăng ca. Cơ quan thanh tra lao động đến kiểm tra. Họ thấy số giờ quá 40 giờ một tuần không được trả theo mức tăng ca. Sau đó Công ty trả khoảng 110 man. Bộ Lao động Nhật Bản công bố vụ này vào tháng 9/2026.',
    dung:'tên Hùng, sổ giờ làm, mức lương, số tuần và các lời nói. Tài liệu không kể bạn Thực tập sinh đã hỏi những ai trước khi báo.',
    link:'https://www.mhlw.go.jp/content/11202000/001747791.pdf',
    cu:[{key:'xuong', label:'Khi gặp chuyện ở xưởng mà chưa rõ lỗi của ai, tôi sẽ…', ph:'Ví dụ: …ghi lại sự việc, hỏi người hướng dẫn trước, nếu là vi phạm thì báo Hiệp hội hoặc Esuhai.', req:1, min:5}].concat([{key:'bannat', label:'Nếu thấy một bạn cùng nhóm bị bắt nạt, bạn sẽ làm gì?', ph:'Ví dụ: Mình sẽ hỏi chuyện bạn, đi cùng bạn đến gặp người hướng dẫn, không nói "mình không biết".'}])}
]},

/* ===== TRẠM 5 ===== */
w5:{ai:5, warm:1, t:'Khởi động 30 giây', d:'Đúng hay sai? Ba câu nhanh', mins:1, steps:[
  {k:'tf', items:[
    {t:'Xe đạp bị vứt ở điểm rác thì được mang về dùng.', a:false, why:'Dù xe bị bỏ đi, mang về vẫn bị xem là trộm cắp. Đồ ở điểm rác cũng không được lấy.'},
    {t:'Từ 4/2026, vừa đạp xe vừa dùng điện thoại có thể bị phạt 12.000 yên.', a:true, why:'Từ 1/4/2026, người từ 16 tuổi đi xe đạp sai luật có thể bị "vé xanh", tức là giấy phạt tiền cho lỗi giao thông.'},
    {t:'Xe có tay ga, không cần đạp vẫn chạy thì không cần bằng lái.', a:false, why:'Xe tự chạy bằng ga thường được xếp là xe máy: cần bằng lái, biển số, bảo hiểm.'}
  ]}
]},
a51:{ai:5, t:'Bản đồ phố', d:'Sáu góc phố và bốn biển báo', mins:9, steps:[
  {k:'street', intro:'Chạm vào từng điểm trên bản đồ. Mỗi điểm là một tình huống dựa trên chuyện đã từng xảy ra.',
    spots:[
      {k:'ga', name:'Ga tàu', jp:'駅', x:16, y:30,
        q:'Đi chơi xa, vé tàu đắt. Bạn cùng nhóm rủ đi sát sau người khác để qua cửa soát vé.',
        o:['Đi theo, một lần thôi mà','Mua vé, hoặc nạp đủ tiền vào thẻ đi tàu (thẻ IC)','Mua vé chặng ngắn nhất rồi đi xa hơn'], a:1,
        why:'Trốn vé hay mua vé thiếu đều là gian lận. Bạn có thể bị phạt số tiền gấp nhiều lần giá vé, và bị cảnh sát xử lý. Bạn mua vé đúng cũng là giữ hình ảnh đẹp cho các bạn Việt Nam sang sau.',
        src:'Luật Kinh doanh đường sắt Nhật Bản (鉄道営業法) · '+L_HS+' (tội lừa đảo)'},
      {k:'st', name:'Siêu thị', jp:'スーパー', x:44, y:27,
        q:'Hộp kem dưỡng da 800 yên, quầy đang đông. Bạn chợt nghĩ: "Cho vào túi, ai mà biết."',
        o:['Cho vào túi, lỡ bị hỏi thì nói là mình quên chưa trả','Bóc ra dùng thử rồi đặt lại kệ','Không lấy. Muốn mua thì xếp hàng trả tiền'], a:2,
        why:'Một bạn Thực tập sinh từng lấy hộp kem ở siêu thị, hai hôm sau cảnh sát tìm đến, vì camera đã quay được. Trộm cắp có thể bị cảnh sát xử lý, bị đuổi việc và phải về nước. Nếu lỡ quên trả tiền món nào, bạn quay lại quầy nói ngay với nhân viên nhé.',
        src:L_HS+' (tội trộm cắp)'},
      {k:'vu', name:'Ruộng khoai', jp:'畑', x:76, y:24,
        q:'Ruộng khoai bên đường vừa thu hoạch, còn sót nhiều củ. Bạn cùng phòng rủ nhặt về nấu.',
        o:['Nhặt thôi, ruộng thu hoạch xong rồi','Không nhặt. Muốn lấy thì hỏi xin chủ ruộng','Nhặt ít thôi, vài củ sót lại thì chủ cũng bỏ đi'], a:1,
        why:'Hai bạn nữ Thực tập sinh từng bị bắt vì lấy 25 củ khoai trong vườn. Trong tiếng Nhật, "hái trộm" và "ăn cắp" là cùng một chữ: 盗む (nusumu).',
        src:L_HS+' (tội trộm cắp)'},
      {k:'bien', name:'Bãi biển', jp:'浜', x:60, y:80,
        q:'Bãi biển có nhiều sò, nhiều người đang cào. Bạn cũng muốn bắt một ít.',
        o:['Tìm biển báo, hỏi người địa phương. Không chắc thì không bắt','Cào luôn, vì nhiều người địa phương cũng đang cào ngay bên cạnh','Cào một ít ăn tại chỗ'], a:0,
        why:'Ba bạn Thực tập sinh ở Aichi từng bị giữ lại vì bắt sò, Công ty phải đến đón về. Nơi đó có biển cấm, nhưng các bạn thấy nhiều người bắt nên không để ý. Ở Nhật, nhiều vùng biển chỉ người có quyền đánh bắt mới được lấy hải sản.',
        src:'Luật Thủy sản Nhật Bản (漁業法) và quy định về quyền đánh bắt của địa phương'},
      {k:'de', name:'Đê chắn sóng', jp:'防波堤', x:84, y:66,
        q:'Đầu đê có biển "Cấm vào", nhưng cuối đê câu được cá to. Tuần trước nhóm bạn vào câu vẫn không sao.',
        o:['Vào câu, tuần trước có sao đâu','Vào nhưng mặc áo phao cho chắc','Câu ở khu vực được phép'], a:2,
        why:'Từng có một bạn Thực tập sinh đi câu ở khu vực cấm bị sóng cuốn và may mắn sống sót. Người ta cấm vì chỗ đó rất nguy hiểm, và vào là phạm luật. Vẫn còn nhiều chỗ câu cá an toàn, bạn chọn nơi được phép nhé.',
        src:'Biển cấm của cơ quan quản lý cảng và chính quyền địa phương'},
      {k:'cv', name:'Công viên', jp:'公園', x:30, y:68,
        q:'Một bé gái khoảng 5 tuổi đứng khóc một mình. Trong túi bạn có kẹo.',
        o:['Cho bé kẹo để bé nín khóc, rồi nắm tay dắt bé đi quanh công viên tìm bố mẹ','Đứng gần trông chừng, báo nhân viên hoặc đồn cảnh sát nhỏ (Kōban), không chạm vào bé','Chụp ảnh bé rồi đăng lên nhóm hỏi xem có ai biết không'], a:1,
        why:'Ở Nhật, người lạ cho kẹo, dắt trẻ đi có thể bị xem là đáng ngờ, dù bạn có ý tốt. Bạn nên báo nhân viên ở đó hoặc cảnh sát. Cũng đừng đăng ảnh bé lên mạng.',
        src:''}
    ]},
  {k:'signs', intro:'Bốn biển báo bạn sẽ gặp ngay tuần đầu ở Nhật. Bấm nút loa để nghe cách đọc.',
    ride:[
      {t:'Bạn đạp xe đi làm. Đến ngã tư thì thấy biển này.', q:'Bạn làm gì?', o:[
        ['Đi chậm lại, không thấy xe thì qua luôn','xe','Một ô tô rẽ ra, bạn phải phanh gấp. Biển này yêu cầu dừng hẳn, không phải đi chậm.'],
        ['Đi tiếp, vì biển này dành cho ô tô','ca','Cảnh sát gọi bạn lại. Xe đạp cũng phải dừng ở biển này.'],
        ['Dừng hẳn, nhìn hai bên rồi mới đi']], a:2},
      {t:'Vỉa hè có biển này. Phía trước có một bà cụ đang đi bộ.', q:'Bạn đi thế nào?', o:[
        ['Lên vỉa hè, đi chậm và nhường bà cụ'],
        ['Lên vỉa hè, bấm chuông cho bà cụ tránh','gi','Bà cụ giật mình. Trên vỉa hè, xe đạp phải nhường người đi bộ.'],
        ['Lên vỉa hè, đạp nhanh cho qua khỏi bà cụ','gi','Suýt nữa thì va vào bà cụ. Trên vỉa hè, xe đạp phải đi chậm.']], a:0},
      {t:'Ngày nghỉ, bạn ra biển. Lối xuống đê có biển này.', q:'Bạn làm gì?', o:[
        ['Vào chụp một tấm ảnh rồi ra ngay','so','Sóng đánh lên bất ngờ. Chỗ này cấm vào vì nguy hiểm, vào một phút cũng không được.'],
        ['Quay xe, tìm chỗ được phép vào'],
        ['Vào luôn, vì không có ai canh','so','Sóng đánh lên bất ngờ mà không ai biết để giúp bạn. Không có người canh thì vẫn là cấm.']], a:1},
      {t:'Bạn ghé siêu thị mua đồ. Trước cửa có biển này.', q:'Bạn để xe ở đâu?', o:[
        ['Để ngay đây, mua 5 phút rồi ra','gy','Lúc quay ra, xe đã bị dán giấy nhắc. Để ở đây thì xe có thể bị mang đi.'],
        ['Để cạnh mấy chiếc xe đang đỗ sẵn','gy','Cả dãy xe đều bị dán giấy nhắc. Người khác để sai không có nghĩa là mình được để.'],
        ['Tìm bãi để xe đạp của siêu thị']], a:2}],
    done:'Bạn đã đến nơi an toàn. Gặp biển lạ thì bạn dừng lại, tra nghĩa hoặc hỏi người hướng dẫn.',
    items:[
      {k:'tomare', jp:'止まれ', ro:'Tomare', o:['Đi chậm lại, nhường đường cho xe khác','Dừng hẳn lại, kể cả xe đạp, rồi mới đi tiếp','Chỉ ô tô phải dừng hẳn, còn xe đạp thì được đi tiếp'], a:1, why:'Biển tam giác đỏ ngược 止まれ yêu cầu dừng hẳn. Xe đạp cũng phải dừng. Không dừng là vi phạm, có thể bị phạt.'},
      {k:'hodo', jp:'自転車通行可', ro:'Jitensha tsūkō ka', o:['Cấm xe đạp đi vào vỉa hè này','Xe đạp được đi trên vỉa hè này, nhưng phải nhường người đi bộ','Đường dành riêng cho xe đạp, người đi bộ phải tránh sang lề khác'], a:1, why:'Vỉa hè có biển này thì xe đạp được đi, nhưng phải đi chậm và nhường người đi bộ. Không có biển, bạn đi dưới lòng đường, bên trái.'},
      {k:'kinshi', jp:'立入禁止', ro:'Tachiiri kinshi', o:['Cấm vào khu vực này','Khu vực đang sửa chữa, vào thì đi nhẹ nhàng','Chỉ cấm vào ban đêm, ban ngày vẫn vào được'], a:0, why:'Biển cấm vào thường đặt ở đê chắn sóng, công trường, ruộng vườn. Vào là vi phạm, lại dễ gặp tai nạn. Thấy biển này, bạn đi lối khác nhé.'},
      {k:'churin', jp:'駐輪禁止', ro:'Chūrin kinshi', o:['Cấm đi xe đạp qua đây, phải dắt bộ cho đến hết đoạn','Bãi đỗ xe đạp miễn phí','Cấm đỗ xe đạp ở đây, xe có thể bị thu giữ'], a:2, why:'Nếu để xe ở nơi cấm, xe có thể bị người ta mang đi, và bạn phải trả tiền mới lấy lại được.'}
    ], src:'Luật Giao thông đường bộ Nhật Bản (道路交通法) · quy định về đỗ xe đạp của địa phương'}
]},
a52:{ai:5, t:'Xe đạp hay xe máy?', d:'Khám một chiếc xe lạ, và luật đi xe đạp', mins:9, steps:[
  {k:'xela', ten:'Khám chiếc xe lạ', mo:'Yến thấy bài rao "xe đạp điện 3 man (30.000 yên), không cần bằng lái" nên nhờ bạn đi xem cùng. Chiếc xe có bốn điểm lạ. Bạn chạm vào các chấm để khám xe.',
    diem:[{k:'ga',x:180,y:46,la:1,t:'có tay ga',p:'Xe đạp không có tay ga. Vặn chỗ này thì xe tự chạy, giống xe máy.'},
      {k:'man',x:222,y:34,la:1,t:'chạy tới 45 km/h',p:'Xe đạp trợ lực là xe có mô tơ giúp bạn đạp nhẹ hơn. Loại đúng chuẩn chỉ giúp đến 24 km/h, nhanh hơn nữa thì bạn phải tự đạp.'},
      {k:'tem',x:134,y:110,la:1,t:'không có tem TS',p:'Tem TS cho biết xe đạp trợ lực này đã được kiểm tra và đạt chuẩn. Cảnh sát Nhật khuyên bạn nên mua xe có tem.'},
      {k:'bien',x:40,y:108,la:1,t:'chỗ này trống, không có biển số',p:'Xe tự chạy bằng ga thì phải gắn biển số ở phía sau. Xe này không có.'},
      {k:'pin',x:190,y:112,t:'có pin',p:'Xe đạp trợ lực cũng có pin, nên chỗ này không lạ.'},
      {k:'dap',x:164,y:158,t:'có bàn đạp',p:'Xe đạp nào cũng có. Nhưng có bàn đạp chưa chắc đã là xe đạp, bạn xem thêm các chỗ khác nhé.'},
      {k:'gio',x:258,y:78,t:'có giỏ để đồ',p:'Xe đạp đi chợ ở Nhật thường có giỏ như vậy.'}],
    ga:'Người bán dựng chân chống lên để bánh sau không chạm đất. Không ai đạp cả. Bạn giữ nút để vặn ga xem sao.',
    gaXong:'Bánh xe tự quay, kim lên tới 45 km/h mà không ai đạp.',
    loai:{q:'Vậy chiếc này là xe gì?',o:[
      ['Xe đạp, vì có bàn đạp và giỏ',0,'Bàn đạp và giỏ không quyết định đó là xe gì. Bạn nhìn lại xem bánh xe quay nhờ đâu.'],
      ['Xe đạp trợ lực, vì có pin',0,'Xe đạp trợ lực cũng có pin, nhưng phải đạp thì mô tơ mới chạy. Chiếc này không đạp vẫn chạy.'],
      ['Xe máy, vì vặn ga là tự chạy',1]]},
    mua:{t:'Người bán bảo Yến: cứ đạp như xe đạp, đừng vặn ga thì không ai nói gì.',q:'Bạn khuyên Yến thế nào?',o:[
      ['Mua, rồi chỉ đạp chứ không vặn ga',0,'Chỉ đạp thôi vẫn bị tính là đang lái xe máy, nên Yến vẫn cần bằng lái, biển số và bảo hiểm.'],
      ['Mua, rồi tháo tay ga ra',0,'Yến không biết xe đã bị sửa những gì. Tháo tay ga chưa chắc xe đã đúng chuẩn xe đạp.'],
      ['Không mua, ra cửa hàng xe đạp chọn chiếc có tem TS',1]]},
    can:'Yến mua một chiếc xe đạp trợ lực ở cửa hàng. Xe có tem TS, phải đạp mới chạy, và được đăng ký chống trộm theo tên Yến.',
    ket:['Không đạp mà vẫn chạy thì đó là xe máy','Trước khi mua xe cũ, bạn xem tay ga, tốc độ, tem TS và biển số. Chưa chắc thì chụp ảnh gửi người hướng dẫn hỏi trước.'],
    luat:['Xe tự chạy bằng mô tơ thì cần bằng lái, biển số, bảo hiểm bắt buộc, mũ bảo hiểm, gương và đèn xi nhan. Lúc chỉ dùng bàn đạp, xe vẫn được tính là xe máy.','Thiếu một thứ là chưa được chạy ra đường. Vì vậy, trước khi mua, bạn hỏi kỹ đó là loại xe gì.'],
    src:'Luật Giao thông đường bộ Nhật Bản (道路交通法) · Hướng dẫn của Sở Cảnh sát Tokyo về xe điện có bàn đạp',
    that:'cảnh sát Osaka bắt hai người đàn ông, trong đó có một người Việt 27 tuổi, vì nghi họ sửa xe đạp trợ lực thành xe máy và tìm khách qua mạng. Cảnh sát cho rằng khoảng 170 chiếc đã bị sửa. Khi báo đăng ngày 31/7/2026, bài viết chưa nói kết quả xử lý.',
    dung:'Yến, người bán, chiếc xe trong hình, giá 3 man và các lời nói.',
    link:'https://kumanichi.com/articles/2020253'},
  {k:'branch', title:'Chiếc "xe đạp điện" của anh họ',
    chat:{okt:'Bạn đã hỏi trước khi mua',
      note:'Anh họ bán lại chiếc "xe đạp điện" giá 2 man. Xe có tay ga, không cần đạp vẫn chạy được 30 km/h.',
      rep:['Em mua, nhưng em chỉ chạy đường làng vắng thôi ạ.','Rẻ quá, em lấy luôn nha anh.','Để em hỏi người hướng dẫn trước đã ạ.'],
      res:[{them:['Đường làng thì càng khỏi lo.'], when:'Trên đường làng', t:'Cảnh sát tuần tra chặn xe của bạn lại', p:'Đường vắng hay đông thì chạy xe máy không bằng lái vẫn là vi phạm.'},{them:['Ok, cuối tuần qua lấy xe nhé.'], when:'Sau khi bạn chạy xe', t:'Bị gọi lên đồn suốt hơn một tháng', p:'Năm 2026, một bạn Thực tập sinh đi loại xe này đã bị cảnh sát gọi lên nhiều lần. Công ty bắt bạn ấy tạm nghỉ làm 5 ngày.'},null],
      push:['Hỏi làm gì, anh đi 3 năm có ai bắt đâu.','Anh bớt cho em còn 1 man. Không lấy là anh bán cho người khác đó.'],
      good:'Dạ anh cứ bán cho người khác ạ. Em hỏi rõ rồi mới mua xe.', bad:'Dạ 1 man thì em lấy ạ.',
      bres:{them:['Vậy mai qua chạy về luôn nhé.'], t:'Xe rẻ đến mấy cũng phải đúng luật', p:'Xe tự chạy bằng ga thường được xếp là xe máy. Bạn chưa có bằng lái Nhật nên không được chạy.'},
      end:'Người hướng dẫn giải thích: xe phải đạp mới chạy thì không cần bằng lái, còn xe tự chạy bằng ga là xe máy. Bạn không mua chiếc xe đó.'}, real:1, foe:'yeu',
    ctx:'Anh họ ở tỉnh bên sắp về nước, bán lại chiếc "xe đạp điện" giá 2 man. Xe có tay ga, không cần đạp vẫn chạy được 30 km/h.',
    from:'Anh họ', sub:'Sắp về nước',
    msgs:['Xe đạp điện thôi em, ở đây ai cũng đi được, không cần bằng lái đâu.'],
    whisper:'Anh họ ở Nhật lâu rồi. Đi thử một lần thôi, chắc không sao.',
    flags:['Xe tự chạy bằng ga, không cần đạp','Nhiều người đi không có nghĩa là đúng luật','Hỏi Hiệp hội trước khi mua chỉ mất có một tin nhắn'],
    opts:[
      {t:'Mua, nhưng chỉ đi đường làng vắng, không đi qua chỗ đông người.', ok:0, out:{t:'Đường vắng vẫn là đường', p:'Cảnh sát tuần tra chặn xe của bạn lại. Đường vắng hay đông thì xe máy không bằng lái vẫn là vi phạm.', r:3}},
      {t:'Mua luôn, rẻ mà tiện.', ok:0, out:{t:'Hơn một tháng lên đồn', p:'Năm 2026, một bạn Thực tập sinh đi loại xe này bị cảnh sát yêu cầu dừng lại. Hơn một tháng trời, bạn ấy nhiều lần bị gọi lên đồn để trả lời cảnh sát. Công ty cũng cho nghỉ việc tạm thời 5 ngày.', r:3}},
      {t:'Hỏi người hướng dẫn hoặc Hiệp hội trước khi mua.', ok:1, out:{t:'Một tin nhắn, tránh cả tháng rắc rối', p:'Người hướng dẫn giải thích: xe đạp trợ lực phải đạp mới chạy thì không cần bằng, còn xe tự chạy bằng ga là xe máy. Bạn không mua chiếc xe đó.'}}
    ],
    law:{img:'veh', t:'Xe đạp trợ lực và xe có tay ga nhìn giống nhau, nhưng luật khác nhau.', p:[
      'Xe đạp trợ lực: phải đạp mới chạy, mô tơ chỉ hỗ trợ. Không cần bằng lái.',
      'Xe tự chạy bằng ga, kể cả loại có bàn đạp, thường được xếp là xe máy, nên cần bằng lái, biển số, bảo hiểm bắt buộc và mũ bảo hiểm.',
      'Thực tập sinh không được lái xe máy, ô tô khi chưa có bằng lái Nhật. Bằng lái Việt Nam phải đổi sang bằng lái Nhật thì mới dùng được.'],
      src:'Luật Giao thông đường bộ Nhật Bản (道路交通法) · Luật Bảo đảm bồi thường tai nạn xe cơ giới (自賠法)'},
    fix:'Nếu lỡ mua xe rồi, bạn đừng chạy ra đường. Bạn cất xe lại và hỏi người hướng dẫn hoặc Hiệp hội xem nên làm gì.'},
  {k:'swipe', labels:{trap:'Không nên', safe:'Nên'}, intro:'Việc nào nên làm khi đi xe đạp? Chọn "Nên" hoặc "Không nên". "Vé xanh" là giấy phạt tiền, áp dụng từ 1/4/2026 cho người từ 16 tuổi.',
    cards:[
      {t:'Vừa đạp xe vừa nhắn tin.', a:'trap', why:'Bạn có thể nhận vé xanh, bị phạt 12.000 yên. Nếu gây nguy hiểm cho người khác thì còn bị xử lý nặng hơn.'},
      {t:'Vừa đạp xe vừa nghe nhạc bằng tai nghe.', a:'trap', why:'Bạn có thể nhận vé xanh, bị phạt 5.000 yên. Đeo tai nghe thì bạn không nghe được còi xe và tiếng người xung quanh.'},
      {t:'Chở bạn ngồi phía sau.', a:'trap', why:'Bạn có thể nhận vé xanh, bị phạt 3.000 yên. Ở Nhật, mỗi xe đạp chỉ được một người đi.'},
      {t:'Đi trên vỉa hè cho an toàn.', a:'trap', why:'Ở Nhật, xe đạp thường phải đi dưới lòng đường, sát bên trái. Bạn chỉ đi trên vỉa hè khi có biển cho phép, và phải nhường người đi bộ.'},
      {t:'Đội mũ bảo hiểm khi đi xe đạp.', a:'safe', why:'Luật Nhật nhắc mọi người nên đội mũ bảo hiểm khi đi xe đạp. Không đội thì không bị phạt tiền, nhưng lỡ ngã xe sẽ nguy hiểm hơn. Nhiều công ty bắt buộc nhân viên đội mũ và phát mũ sẵn.'},
      {t:'Đăng ký chống trộm (防犯登録) khi mua hoặc được cho xe.', a:'safe', why:'Nếu xe chưa đăng ký tên bạn, lúc kiểm tra cảnh sát có thể nghi là xe ăn trộm. Đăng ký ở cửa hàng xe đạp, phí khoảng 600 yên tùy tỉnh.'},
      {t:'Mua bảo hiểm xe đạp.', a:'safe', why:'Nhiều nơi ở Nhật bắt buộc phải mua. Nếu bạn gây tai nạn, tiền bồi thường có thể rất lớn, và bảo hiểm sẽ trả giúp bạn.'},
      {t:'Mất xe mà không báo ai, rồi mượn tạm xe của bạn để đi.', a:'trap', why:'Có bạn mất xe mà im lặng, đến khi cảnh sát kiểm tra mới lộ ra nên rắc rối hơn nhiều. Mất xe thì báo cảnh sát ngay nhé.'}
    ], src:'Luật Giao thông đường bộ Nhật Bản (道路交通法, vé xanh cho xe đạp từ 1/4/2026) · Luật về sử dụng xe đạp an toàn (đăng ký chống trộm)'},
  {k:'say', who:'tan', mood:'',
    text:'Chú kể cháu nghe chuyện này. Ở Nhật, xe đạp được đăng ký theo tên. Năm 2026, một nhóm Thực tập sinh đổi xe cho nhau mà không báo ai. Sau đó có người dùng một chiếc để đi trộm đồ, và Hiệp hội bị hỏi vì xe đứng tên Hiệp hội. Cháu nhớ nhé: mất xe thì báo cảnh sát, còn cho, bán hay đổi xe thì báo Hiệp hội.'}
]},
a53:{ai:5, t:'Phép lịch sự nơi công cộng', d:'Bốn từ tiếng Nhật bạn sẽ gặp trên áp phích', mins:5, steps:[
  {k:'classify', one:1, pics:['x_0','x_1','x_2','x_3','x_4'], ci:['sound','eye','siren','building'], ask:'Việc này gọi là gì?', dv:'việc', hint:[
      'Gây phiền nhiễu là làm phiền người khác ở nơi công cộng. Chuyện này thuộc loại khác, bạn thử lại nhé.',
      'Đeo bám là theo dõi, chờ đợi, nhắn tin liên tục. Chuyện này không phải vậy.',
      'Sàm sỡ là chạm vào người khác khi họ không muốn. Trong chuyện này không ai bị đụng chạm.',
      'Quấy rối tình dục ở đây là lời nói, trêu chọc về chuyện yêu đương hay cơ thể của người khác. Bạn đọc lại chuyện này nhé.'],
    sum:'Mình thấy vui không có nghĩa là người kia cũng vui. Thấy họ khó chịu thì dừng lại ngay.', intro:'Mỗi việc dưới đây thuộc loại nào? Đây là những từ bạn sẽ gặp trên áp phích ở ga tàu và nơi làm việc.',
    cats:['迷惑行為 · Gây phiền nhiễu','ストーカー · Đeo bám','痴漢 · Sàm sỡ','セクハラ · Quấy rối tình dục'],
    items:[
      {t:'Gọi điện, cười đùa ồn ào trên tàu điện.', a:0, why:'Đây là làm phiền người khác ở nơi công cộng.'},
      {t:'Thích một chị đồng nghiệp, ngày nào cũng chờ ở cổng, nhắn tin liên tục đến tối khuya dù chị không trả lời.', a:1, why:'Người ta không muốn mà mình cứ theo dõi, chờ đợi, nhắn tin hoài thì gọi là đeo bám, và có thể bị cảnh sát xử lý.'},
      {t:'Lợi dụng tàu đông để chạm vào người lạ.', a:2, why:'Ở Nhật, chạm vào người khác khi họ không muốn là phạm tội.'},
      {t:'Ở xưởng, trêu chọc đồng nghiệp nữ chuyện yêu đương dù chị ấy khó chịu.', a:3, why:'Trêu chọc chuyện yêu đương hay cơ thể của người khác ở nơi làm việc là quấy rối, dù mình nghĩ chỉ đùa.'},
      {t:'Chụp lén người khác bằng điện thoại.', a:0, why:'Nhiều tỉnh ở Nhật xếp chụp lén, quay lén vào nhóm gây phiền nhiễu. Đây là việc bị cấm, có thể bị cảnh sát xử lý.'}
    ]},
  {k:'say', who:'tan', mood:'serious', src:'Luật quy định về hành vi đeo bám (ストーカー規制法) · Luật Bình đẳng cơ hội việc làm nam nữ (phòng chống quấy rối tình dục nơi làm việc)',
    text:'Cháu thấy vui, nhưng người kia có vui không mới là điều quan trọng. Chú kể cháu nghe: có bạn Thực tập sinh trêu một chị đồng nghiệp, làm chị ấy hoảng sợ phải nghỉ một tuần. Mấy bạn Kohai cười theo cũng bị nhắc nhở. Riêng bạn ấy vẫn tiếp tục trêu nên phải về nước. Nếu lỡ làm ai khó chịu, cháu xin lỗi và dừng lại ngay nhé.'}
], cuw:{i:2, f:[{key:'pho', label:'Khi thấy bạn mình đùa quá trớn với người khác, tôi sẽ…'}, {key:'pho2', label:'Ở phố Nhật, điều gì khiến bạn thấy khác Việt Nam nhất, và bạn sẽ thay đổi thói quen nào?'}]}},

/* ===== TRẠM 7 ===== */
w7:{ai:7, warm:1, t:'Khởi động 30 giây', d:'Đúng hay sai? Ba câu nhanh', mins:1, steps:[
  {k:'tf', items:[
    {t:'Đánh bài ăn tiền với bạn bè qua mạng thì không sao, vì không ở sòng bạc.', a:false, why:'Ở Nhật, đánh bạc ăn tiền là phạm luật, dù chơi qua mạng hay chơi với bạn bè.'},
    {t:'Hiệp hội có thể cấm Thực tập sinh cho vay mượn tiền và chơi hụi.', a:true, why:'Nhiều Hiệp hội cấm hoặc nhắc Thực tập sinh đừng làm vậy, vì đã có nhiều bạn vướng vào nợ nần, mâu thuẫn.'},
    {t:'Vay nóng để trả nợ cũ là cách nhanh nhất để thoát nợ.', a:false, why:'Vay nóng thì nợ cũ chưa hết đã thêm lãi mới, càng trả càng không hết.'}
  ]}
]},
a71:{ai:7, t:'Vòng xoáy nợ', d:'Xem phim của Sở Cảnh sát Tokyo, dừng lại và chọn', mins:22, steps:[
  {k:'video', vid:'ppPxUuyRwSo', title:'Downward Spiral · Vòng xoáy đi xuống',
    intro:'Cháu xem phim với chú nhé. Phim này do Sở Cảnh sát Tokyo làm cho người nước ngoài, nói tiếng Nhật, có phụ đề tiếng Việt. Hết mỗi đoạn, chú sẽ hỏi cháu: nhân vật nên làm gì?',
    who:'Minh là du học sinh muốn thành kỹ sư. Dũng là Thực tập sinh, bạn cùng quê. Thảo là bạn cùng lớp của Minh.',
    segs:[
      {s:0, e:216, lbl:'Đoạn 1 · Người bạn cùng quê',
        q:'Dũng nói đã bỏ khỏi nơi thực tập, visa hết hạn, xin ở chung với Minh và chia tiền nhà. Minh nên làm gì?',
        o:['Cho ở chung, giúp đồng hương lúc khó khăn','Cho ở tạm vài hôm, đến khi Dũng tìm được việc làm mới thì bảo Dũng chuyển đi','Không cho ở chung, khuyên Dũng liên hệ cơ quan chức năng và kể với thầy cô'], a:2,
        why:'Trong phim, Minh đồng ý vì thấy Dũng đáng thương. Cho người đã hết hạn visa ở cùng và che giấu họ cũng là phạm luật. Với Thực tập sinh, KTX còn không được cho người ngoài vào ở.'},
      {s:216, e:408, lbl:'Đoạn 2 · Thẻ cư trú giả và ván bài',
        q:'Dũng khoe đồ đắt tiền, rủ Minh chơi bài cá cược với nhóm tìm được qua mạng xã hội. Minh nên làm gì?',
        o:['Không chơi, dù chỉ một ván','Chơi thử một ván cho biết','Chỉ ngồi xem, không đặt tiền'], a:0,
        why:'Đánh bạc ăn tiền là phạm luật ở Nhật. Còn thẻ cư trú giả của Dũng bị phát hiện ngay khi nhà tuyển dụng kiểm tra bằng ứng dụng: giấy tờ giả không qua được.'},
      {s:408, e:497, lbl:'Đoạn 3 · Món nợ 50 man',
        q:'Hai người nợ 50 man (500.000 yên), bị dọa sẽ bắt bố mẹ trả. Dũng nói có "việc làm thêm kiếm được tiền". Minh nên làm gì?',
        o:['Nghe thử xem là việc gì đã','Vay nóng chỗ khác để trả cho xong, rồi từ từ trả dần','Báo cảnh sát về việc bị đe dọa, kể với thầy cô'], a:2,
        why:'Bị đe dọa đòi nợ là lúc phải gọi cảnh sát. "Việc làm thêm" xuất hiện đúng lúc bạn cùng đường gần như luôn là bẫy. Vay nóng để trả nợ thì chỉ nợ thêm.'},
      {s:497, e:548, lbl:'Đoạn 4 · "Bán tài khoản đi"',
        q:'Dũng bảo Minh bán tài khoản ngân hàng vì Minh còn visa hợp lệ, mở được nhiều tài khoản. Minh nghĩ "bán tài khoản là tội phạm" nhưng chỉ nói "để em suy nghĩ". Bạn sẽ nói gì?',
        o:['Từ chối dứt khoát, không bàn thêm','"Để em suy nghĩ" là đủ lịch sự rồi','Bán một tài khoản ít dùng thôi'], a:0,
        why:'Bán, cho mượn tài khoản ngân hàng là phạm luật. Nếu chỉ nói "để em suy nghĩ", lần sau họ sẽ lại rủ. Đã biết là sai thì bạn từ chối ngay.'},
      {s:548, e:658, lbl:'Đoạn 5 · Lời của Thảo',
        q:'Thảo phát hiện Minh làm thêm quá giờ và gặp chuyện nguy hiểm. Thảo nói sẽ đi cùng Minh đến gặp thầy cô hoặc cảnh sát. Nếu bạn là Minh?',
        o:['"Kệ tớ, không liên quan đến cậu"','Hứa để mai tính','Nhận lời, đi cùng Thảo ngay'], a:2,
        why:'Trong phim, Minh gạt Thảo đi. Minh không hiểu rằng người dám khuyên ngăn mình mới là bạn tốt. Du học sinh chỉ được làm thêm tối đa 28 giờ một tuần. Còn Thực tập sinh thì không được làm thêm chỗ nào khác.'},
      {s:658, e:990, lbl:'Đoạn 6 · Kết cục và "Giá như…"', q:''}
    ],
    src:'Video "Downward Spiral" (Phụ đề tiếng Việt), kênh chính thức Cảnh sát Thủ đô Tokyo (警視庁), 2023'}
]},
a72:{ai:7, t:'Giá như lúc đó', d:'Mỗi lần đồng ý là lún sâu thêm một chút', mins:5, steps:[
  {k:'order', spiral:1, intro:'Chuyện gì xảy ra trước, chuyện gì xảy ra sau? Bạn chạm vào từng việc theo đúng thứ tự trong phim.',
    items:['Dũng bỏ nơi thực tập, ở quá hạn visa','Cho người cư trú bất hợp pháp ở chung','Dùng thẻ cư trú giả đi xin việc','Chơi bài ăn tiền qua mạng xã hội','Nợ 50 man (500.000 yên), bị dọa bắt bố mẹ trả','Bán tài khoản ngân hàng, đi nhận tiền của người bị lừa'],
    done:'Nhìn riêng từng việc thì việc nào cũng có vẻ nhỏ, mỗi lần chỉ là một cái gật đầu. Cứ thế mà lún dần, nên người ta gọi là vòng xoáy.',
    src:''},
  {k:'law', law:{t:'Những việc phạm luật trong bộ phim 16 phút vừa xem.', p:[
      'Ở quá hạn visa hay che giấu người cư trú bất hợp pháp đều vi phạm Luật Quản lý xuất nhập cảnh.',
      'Đánh bạc ăn tiền là phạm tội đánh bạc. Dùng thẻ cư trú giả là tội nặng và bị trục xuất.',
      'Bán tài khoản là phạm luật. Đi nhận tiền của người bị lừa là đồng phạm lừa đảo, dù chỉ "đi lấy hộ một gói đồ".'],
      src:L_XNC+' · '+L_HS+' (tội đánh bạc, tội lừa đảo) · Luật phòng chống chuyển giao tiền do phạm tội'}}
], cuw:{i:2, f:[{key:'gianhu', label:'Giá như lúc đó Minh…'}, {key:'gianhu2', label:'Còn bạn thì sao? Điều mà bạn nhất quyết sẽ không làm, không để xảy ra với mình ở Nhật là gì?'}]}},
a73:{ai:7, t:'Cờ bạc và vay nóng', d:'Từ chối lời rủ đánh lô đề, và thử chi tiêu một tháng lương', mins:7, steps:[
  {k:'branch', title:'Lô đề trong nhóm đồng hương',
    chat:{swap:1,
      note:'Nhóm chat đồng hương mở "lô đề online". Hôm qua có người trúng 20 man (200.000 yên).',
      rep:['Mình không chơi đâu. Mình xin rời nhóm nhé.','Cho mình đánh thử 1 man, thua thì thôi.','Ai đánh hộ mình với, mình ngại đứng tên.'],
      res:[null,{them:['Chơi vậy mới vui! Chuyển cho admin nhé.'], when:'Vài tháng sau', t:'"Thua thì thôi" không dừng ở 1 man', p:'Năm 2025, một bạn Kỹ năng đặc định mê lô đề rồi mắc nợ, phải đưa cả giấy tờ của mình để vay tiền. Bạn ấy bị cho về nước.'},{them:['Để tớ đánh hộ cho, kín lắm.'], when:'Bạn nhờ đánh hộ', t:'Không đứng tên vẫn là đánh bạc', p:'Tiền là của bạn. Nhờ đánh hộ chỉ kéo thêm một người nữa vào vòng nguy hiểm.'}],
      push:['Nhát thế! Cả nhóm chơi có ai bị gì đâu.','Thôi, admin tặng cậu 1.000 yên đánh thử này, thua cũng có mất gì đâu.'],
      good:'Miễn phí mình cũng không chơi. Chào cả nhóm nhé.', bad:'Không mất gì thì mình thử một lần vậy.',
      bres:{them:['Trúng rồi kìa! Nạp thêm đi, đang hên đó.'], t:'Lần đầu miễn phí là mồi câu', p:'Họ cho bạn thắng để bạn nạp tiền thật. Đánh bằng tiền được tặng thì vẫn là đánh bạc.'},
      end:'Bạn rời nhóm và báo người hướng dẫn. Vài tháng sau, admin bị bắt, và cảnh sát gọi nhiều người trong nhóm lên hỏi.'}, real:1, foe:'ngu',
    ctx:'Nhóm chat đồng hương mở "lô đề online". Ai cũng đánh, hôm qua có người trúng 20 man.',
    from:'Nhóm "Anh Em Xa Xứ"', sub:'Nhóm chat 40 người',
    msgs:['Đánh nhỏ cho vui thôi, 1 man có khi về 20 man.','Chuyển khoản cho admin là xong, kín lắm.'],
    flags:['Nhiều người mắc nợ cũng bắt đầu từ "đánh nhỏ cho vui"','Chuyển tiền cho người lạ, không ai bảo đảm','Đánh bạc ăn tiền là phạm luật ở Nhật'],
    opts:[
      {t:'Không tham gia, rời nhóm và báo người hướng dẫn.', ok:1, out:{t:'Dừng lại từ đầu là dễ nhất', p:'Bạn rời nhóm. Vài tháng sau nghe tin admin nhóm bị bắt, và cảnh sát gọi nhiều người trong nhóm lên hỏi.'}},
      {t:'Đánh thử 1 man, thua thì thôi.', ok:0, out:{t:'"Thua thì thôi" không bao giờ dừng ở 1 man', p:'Năm 2025, một bạn Kỹ năng đặc định mê lô đề rồi mắc nợ, phải đưa cả giấy tờ của mình để vay tiền. Bạn ấy bị cho về nước. Gia đình phải gửi sang một số tiền lớn để trả nợ và lấy lại giấy tờ.', r:4}},
      {t:'Nhờ người khác đánh hộ để mình không phải đứng tên chuyển khoản.', ok:0, out:{t:'Không đứng tên vẫn là đánh bạc', p:'Tiền là của bạn, người hưởng lợi là bạn. Nhờ đánh hộ chỉ kéo thêm một người nữa vào vòng nguy hiểm.', r:3}}
    ],
    law:{t:'Cờ bạc ăn tiền là phạm luật, và rất dễ phải về nước.', p:[
      'Đánh bạc ăn tiền, kể cả lô đề, cá độ online, là phạm luật ở Nhật. Tổ chức đánh bạc còn bị xử nặng hơn.',
      'Thực tập sinh chơi cờ bạc, lô đề mà bị phát hiện thì rất dễ bị dừng chương trình và phải về nước.',
      'Nợ cờ bạc rồi thì dễ vay nóng, đưa giấy tờ cho người ta giữ để vay tiền, rồi bị rủ bán tài khoản.'],
      src:L_HS+', Điều 185 và 186 (tội đánh bạc)'},
    fix:'Nếu lỡ chơi rồi, bạn dừng ngay và đừng vay thêm tiền để chơi "gỡ". Nếu đã mắc nợ hoặc đang bị đòi tiền, bạn kể ngay với Hiệp hội hoặc Esuhai, đừng để nợ lớn thêm.'},
  {k:'luong', ten:'Một tháng lương', luong:163680, an:1000,
    mo:'Mai vừa nhận lương 163.680 yên. Bạn giữ tay vào từng phong bì để chia tiền giúp Mai. Tiền ăn cần khoảng 1.000 yên một ngày. Nhớ chừa lại một ít trong ví để trả hóa đơn.',
    thieuan:'Mai chưa có tiền ăn. Bạn bỏ thêm tiền vào phong bì "Tiền ăn" nhé.',
    gui:'Mai đã gửi tiền về nhà qua ngân hàng.', troi:'Mỗi ngày tiền ăn bớt đi 1.000 yên. Bạn giữ nút để ngày trôi.',
    can:'Mai đã hết tiền. Mấy ngày này Mai phải ăn nhờ bạn cùng phòng.',
    hetvi:'Ví, tiền ăn và tiền để dành đều đã hết. Mai phải hỏi mượn bạn cùng phòng.',
    cuoi:'Hết tháng rồi. Đây là sổ chi tiêu của Mai.',
    su:[
      {d:5,v:'bill',so:'Điện, nước, gas, điện thoại',t:'Hóa đơn điện, nước, gas và điện thoại tới cùng lúc, hết 13.000 yên. Tiền nhà thì Công ty đã trừ vào lương.',q:'',o:[
        {c:'Trả ngay hôm nay',n:13000,ok:1,kq:'Xong một việc. Tháng nào cũng có khoản này, nên Mai cần chừa sẵn.'}]},
      {d:9,v:'game',so:'Nạp game',t:'Game Mai thích đang bán nhân vật hiếm, chỉ còn 3 giờ. Bạn bè ai cũng khoe đã có.',q:'Mai nên làm gì?',o:[
        {c:'Nạp 10.000 yên để quay',n:10000,mat:10000,kq:'Mai quay hết 10.000 yên mà không ra nhân vật đó. Số tiền này bằng 10 ngày ăn.'},
        {c:'Chơi bình thường, không nạp, 23 giờ tắt máy',n:0,ok:1,kq:'Tuần sau, game lại bán một nhân vật hiếm khác. Mai không tiếc gì, ngủ đủ và đi làm đúng giờ.'},
        {c:'Nạp 1.000 yên, đúng mức đã tự đặt cho cả tháng',n:1000,ok:1,kq:'Mai đặt mức từ đầu tháng và dừng đúng mức đó. Giải trí như vậy không ảnh hưởng tới tiền ăn.'}]},
      {d:14,v:'ca',so:'Cá độ bóng đá',t:'Tối thứ Bảy, cả phòng xem bóng đá. Một bạn rủ Mai cá 5.000 yên cho vui.',q:'Mai nên làm gì?',o:[
        {c:'Cá thử một trận',n:15000,mat:15000,kq:'Trận đầu Mai thắng 5.000 yên. Hôm sau Mai cá gấp đôi thì thua. Mai cá tiếp để gỡ, rồi lại thua. Tính ra Mai mất 15.000 yên. Cá độ ăn tiền còn phạm luật ở Nhật.'},
        {c:'Xem bóng cùng mọi người, không cá tiền',n:0,ok:1,kq:'Mai vẫn vui với cả phòng mà không mất đồng nào. Cá độ ăn tiền, kể cả giữa bạn bè, là phạm luật ở Nhật.'}]},
      {d:19,v:'om',so:'Khám bệnh và mua thuốc',t:'Mai sốt 38,5 độ. Mai sợ tốn tiền nên định nằm chịu cho qua.',q:'Bạn khuyên Mai thế nào?',o:[
        {c:'Báo Công ty rồi đi khám, mang theo giấy tờ bảo hiểm',n:3000,ok:1,kq:'Tiền khám và thuốc hết 10.000 yên, bảo hiểm trả 7.000 yên, Mai chỉ trả 3.000 yên. Nghỉ một ngày là khỏe lại.'},
        {c:'Nằm chịu thêm vài ngày',n:8000,mat:5000,kq:'Mai sốt cao hơn, phải đi khám ban đêm và hết 8.000 yên. Mai nghỉ bốn ngày nên lương tháng sau cũng ít đi.'}]},
      {d:24,v:'me',vay:1,so:'Gửi thêm để sửa mái nhà',t:'Mẹ gọi: mái nhà bị dột, cần thêm 30.000 yên để sửa. Cùng lúc đó, một người lạ trong nhóm chat nhắn sẽ cho Mai vay 15 man (150.000 yên) ngay trong tối nay.',q:'Mai nên làm gì?',o:[
        {c:'Vay 15 man của người đó',n:0,kq:'Họ đòi giữ giấy tờ và trừ luôn 3 man tiền lãi tháng đầu. Vay 15 man mà chỉ được cầm 12 man. Mai thấy lạ nên dừng lại, chưa ký gì. Bạn xem thử nếu Mai vay thì sao nhé.'},
        {c:'Lấy 30.000 yên từ tiền để dành gửi cho mẹ',n:30000,tu:'danh',ok:1,kq:'Nhờ để dành từ trước, Mai giúp được mẹ mà không phải vay ai. Vậy nếu hôm đó Mai vay thì sao?'},
        {c:'Nói thật với mẹ là phải chờ tới ngày lĩnh lương',n:0,ok:1,kq:'Mẹ bảo che tạm bằng tấm bạt cũng được, con đừng lo. Nói thật giúp Mai không phải đi vay. Vậy nếu hôm đó Mai vay thì sao?'}]}],
    vay:{t:'Vay 15 man, bị trừ lãi trước nên chỉ cầm về 12 man. Mỗi tháng phải trả 3 man tiền lãi. Bạn giữ nút để xem chuyện gì xảy ra nếu tháng nào Mai cũng chỉ trả nổi tiền lãi.',
      xong:'Từ tháng thứ 4, tiền lãi đã bằng số tiền cầm về. Sau 12 tháng, Mai trả 36 man tiền lãi mà vẫn còn nợ nguyên 15 man.',
      q:'Lãi 3 man một tháng cho 15 man là 240% một năm. Luật Nhật cho phép tối đa bao nhiêu với khoản vay này?',o:[
        ['18% một năm',1],
        ['60% một năm',0,'Mức này vẫn cao hơn luật cho phép rất nhiều. Bạn thử số nhỏ hơn nhé.'],
        ['240% một năm, vì hai bên đã đồng ý',0,'Hai bên đồng ý cũng không được lấy lãi quá mức luật cho phép.']]},
    ket:{tot:['Mai đi qua cả tháng mà không phải vay ai','Mai chừa sẵn tiền ăn, tiền hóa đơn và một khoản để dành. Nhờ vậy lúc ốm hay lúc nhà cần thì vẫn có tiền.'],
      mat:['Tháng này Mai mất {m} yên vào những khoản tránh được','Bạn xem các dòng màu đỏ trong sổ. Thử lại và chọn khác đi, xem cuối tháng Mai còn bao nhiêu nhé.'],
      no:['Tháng này Mai bị hết tiền giữa chừng','Hết tiền là lúc dễ nghĩ tới vay nóng nhất. Bạn thử gửi về nhà ít hơn một chút, chừa lại tiền ăn, tiền hóa đơn và một ít để dành nhé.']},
    luat:['Vay từ 10 man đến dưới 100 man thì lãi tối đa là 18% một năm. Vay dưới 10 man thì tối đa 20%.','Người chuyên cho vay mà lấy lãi quá 109,5% một năm thì hợp đồng vay đó không có giá trị.','Lỡ vay rồi thì bạn đừng vay chỗ khác để trả và đừng đưa giấy tờ. Hãy báo ngay Hiệp hội hoặc Esuhai. Bị đe dọa thì gọi 110.','Houterasu (法テラス) là trung tâm hỗ trợ pháp luật của Nhật, có đường dây tiếng Việt: 0570-078377, từ 9 giờ đến 17 giờ, thứ Hai đến thứ Sáu.'],
    src:'Luật Hạn chế lãi suất (利息制限法), Điều 1 · Luật Kinh doanh cho vay (貸金業法), Điều 42 · '+L_HS+', Điều 185 (đánh bạc)',
    game:'Chơi game không có gì sai. Nhưng nếu nhiều câu dưới đây đúng với bạn, bạn nên đặt giờ chơi, đặt mức nạp và nói chuyện với thầy cô hoặc người thân.',
    that:'khảo sát của Cục Quản lý xuất nhập cảnh Nhật Bản công bố năm 2022 cho thấy khoảng 80% Thực tập sinh Việt Nam được hỏi có vay tiền trước khi sang Nhật, trung bình khoảng 67 man. Các mức lãi trong mục "Xem luật" cũng là thật.',
    dung:'Mai, các câu chuyện trong tháng và số tiền chi tiêu. Lương lấy theo phiếu lương mẫu ở Trạm 04. Tiền ăn, tiền điện của bạn có thể khác.',
    link:'https://www.nippon.com/ja/japan-data/h01411'}
]},

/* ===== NGÀY VỀ ===== */
f4:{ai:8, t:'Ca trực của Senpai', d:'Năm bạn Kohai cùng nhắn tin nhờ bạn giúp', mins:8, steps:[
  {k:'senpai', ten:'Ca trực của Senpai', gap:'khoa',
    mo:'Hai năm sau, bạn đã là Senpai. Tối nay, năm bạn Kohai (người sang sau) nhắn tin nhờ bạn giúp. Có bạn đang ở KTX, có bạn vẫn còn ở ngoài.',
    hoi:'Bạn trả lời ai trước?',
    cho:'Bạn này chờ thêm vài phút được. Có một bạn đang gấp hơn nhiều, bạn đọc lại các tin nhắn nhé.',
    tiep:'Phòng nào đã yên tâm thì sáng đèn. Bạn chọn người tiếp theo nhé.',
    cuoi:'Cả năm phòng đều sáng đèn. Ca trực của bạn đã xong.',
    sau:['Một năm sau, Trang nhắn','Senpai ơi, hôm nay em vừa giúp một bạn mới sang bị mất thẻ. Em nói y như Senpai nói với em hồi đó.'],
    ket:['Bạn đã giúp được cả năm bạn','Khi ai đó nhờ giúp, bạn làm ba việc: nói một câu cho họ bớt lo, chỉ một việc cần làm ngay, rồi cho họ biết nên gọi ai. Việc khó thì bạn cũng đừng tự lo một mình.'],
    goi:{cong:['Nhớ báo người hướng dẫn ở Công ty nữa nhé.','Người hướng dẫn ở Công ty'],hh:['Em gọi cho Hiệp hội hoặc Esuhai nhé.','Hiệp hội hoặc Esuhai'],tuvan:['Em gọi #9110 để cảnh sát tư vấn nhé.','Cảnh sát tư vấn #9110'],canh:['Em gọi 110 ngay nhé.','Cảnh sát 110'],khong:['Chuyện này chưa cần gọi ai đâu.','Chưa cần gọi ai']},
    em:[
      {k:'trang',n:'Trang',o:'Phòng 202',xem:'Em làm rơi ví, mất cả thẻ cư trú…',da:'Mai có người đi làm lại thẻ cùng em ạ.',
        tin:['Em làm rơi ví rồi, mất cả thẻ cư trú.','Em sợ bị mắng nên chưa dám nói với ai.'],
        mo:[['Đã dặn bao nhiêu lần rồi mà không nghe!',0,'Em biết lỗi rồi ạ. Chắc em không dám nói với ai nữa đâu.'],['Ai cũng có lúc làm rơi đồ. Mình chỉ em cách làm nhé.',1]],
        lam:[['Chờ vài hôm xem có ai nhặt được không.',0,'Nếu chờ quá 14 ngày thì em trễ hạn làm lại thẻ ạ.'],['Em đến đồn cảnh sát báo mất, xin giấy xác nhận rồi làm lại thẻ trong 14 ngày.',1],['Dùng tạm ảnh chụp thẻ trong điện thoại cũng được.',0,'Em nhớ hồi học thầy cô dặn ảnh chụp không thay được thẻ thật mà Senpai.']],
        ai:{ok:['cong','hh'],no:{tuvan:'Em hỏi rồi, họ bảo em đến đồn cảnh sát gần nhất. Nhưng ở Công ty vẫn chưa ai biết ạ.',canh:'110 là lúc nguy hiểm mới gọi mà Senpai. Em ra đồn cảnh sát được rồi ạ.',khong:'Vậy ai đi cùng em làm lại thẻ ạ? Tiếng Nhật của em còn yếu lắm.'}},
        xong:'Em nói ra rồi thấy nhẹ cả người. Mai có người đi làm lại thẻ cùng em ạ.',nho:['Trang hết sợ và làm đúng việc','Trong ví có thẻ ngân hàng thì nhắc bạn ấy gọi ngân hàng khóa thẻ luôn.'],
        luat:'Mất thẻ cư trú thì phải xin cấp lại trong 14 ngày kể từ khi biết là mất.'},
      {k:'phuc',n:'Phúc',o:'Phòng 203',xem:'Bạn cùng phòng em đêm nào cũng mở nhạc…',da:'Tụi em viết quy tắc phòng rồi ạ!',
        tin:['Bạn cùng phòng em đêm nào cũng mở nhạc tới 1 giờ sáng.','Tối nay mà còn mở nữa là em đập loa luôn!'],
        mo:[['Mất ngủ hoài thì ai cũng bực. Mình hiểu mà.',1],['Có chút xíu mà cũng giận!',0,'Senpai ngủ phòng khác nên đâu có biết ạ!']],
        lam:[['Em cũng mở nhạc thật to cho bạn ấy biết.',0,'Vậy thì cả dãy nhà mất ngủ, rồi người bị nhắc lại là em…'],['Em đăng lên Facebook cho mọi người biết.',0,'Đăng rồi thì tụi em nhìn mặt nhau sao nữa ạ?'],['Em chờ nguôi giận đã, rồi nhờ bạn ấy tắt nhạc sau 22 giờ nhé.',1]],
        ai:{ok:['khong','cong'],no:{hh:'Chuyện trong phòng, em thử nói với bạn ấy trước đã ạ. Không được thì em mới nhờ người khác.',tuvan:'Gọi cảnh sát vì bạn mở nhạc thì hơi quá ạ…',canh:'Gọi cảnh sát vì bạn mở nhạc thì hơi quá ạ…'}},
        xong:'Bạn ấy xin lỗi em, bảo không biết là em nghe thấy. Tụi em viết quy tắc phòng dán lên tường rồi ạ!',nho:['Hai bạn nói chuyện được với nhau','Nói lúc đang giận thì dễ thành cãi nhau. Nói rồi mà không đổi thì mới nhờ người hướng dẫn.'],
        luat:'Nhiều ký túc xá yêu cầu giữ yên lặng sau 22 giờ. Bạn xem nội quy nơi mình ở.'},
      {k:'khoa',ngoai:1,n:'Tín',o:'Đang ở ga',xem:'Em đang đứng ở ga. Có người thuê em lấy túi…',da:'Em rời ga và kể hết rồi ạ.',
        tin:['Em đang đứng ở ga. Có người trên mạng thuê em lấy giúp một chiếc túi, trả 3 man.','10 phút nữa người ta tới. Em thấy hơi sợ…'],
        mo:[['Em nhắn mình là đúng rồi. Bình tĩnh nhé.',1],['Trời ơi, sao em dại thế!',0,'Dạ… em xin lỗi. Thôi để em tự lo ạ.']],
        lam:[['Em hỏi họ xem trong túi có gì đã.',0,'Họ bảo chỉ có quần áo. Nhưng sao em biết họ nói thật hay không ạ?'],['Đừng nhận túi. Em rời khỏi đó ngay và giữ lại tin nhắn.',1],['Cứ nhận túi rồi mang về, mình xem giúp cho.',0,'Cầm túi rồi thì em thành người lấy tiền giúp kẻ lừa đảo ạ…']],
        ai:{ok:['tuvan','canh','hh','cong'],no:{khong:'Em về rồi mà họ vẫn nhắn liên tục. Không ai biết chuyện này, em sợ lắm ạ.'}},
        xong:'Em rời ga rồi ạ. Em kể hết chuyện, cũng đưa cả tin nhắn ra rồi. May mà em hỏi Senpai trước!',nho:['Tín dừng lại kịp lúc','Người thuê lấy túi, lấy thẻ thường là người của nhóm lừa đảo. Nếu họ đi theo hoặc dọa thì gọi 110 ngay.'],
        luat:'Người chỉ đi lấy tiền, lấy túi giúp nhóm lừa đảo cũng có thể bị bắt và xét xử.'},
      {k:'vy',ngoai:1,n:'Vy',o:'Đang trên tàu',xem:'Bạn em vừa quay lén một chị trên tàu…',da:'Bạn em xóa video rồi ạ.',
        tin:['Bạn em vừa quay lén một chị trên tàu vì thấy tóc chị ấy lạ.','Bạn ấy đang định đăng lên TikTok cho vui.'],
        mo:[['Kệ đi, chuyện của bạn ấy mà.',0,'Nhưng em ngồi ngay cạnh. Đăng lên rồi thì chị ấy buồn lắm ạ.'],['Em thấy không ổn là đúng đó.',1]],
        lam:[['Em bảo bạn ấy đừng đăng và xóa video ngay.',1],['Em bảo bạn ấy che mặt chị kia rồi hãy đăng.',0,'Che mặt rồi mà người quen của chị ấy vẫn nhận ra thì sao ạ?'],['Em cứ cười cho qua, về nhà rồi tính.',0,'Bạn ấy tưởng em cũng thấy vui nên sắp bấm đăng rồi ạ!']],
        ai:{ok:['khong'],no:{cong:'Nếu bạn ấy không nghe thì em mới báo ạ. Giờ em nhắc bạn ấy trước.',hh:'Nếu bạn ấy không nghe thì em mới báo ạ. Giờ em nhắc bạn ấy trước.',tuvan:'Em nhắc ngay lúc này thì nhanh hơn ạ. Video còn chưa đăng mà.',canh:'Em nhắc ngay lúc này thì nhanh hơn ạ. Video còn chưa đăng mà.'}},
        xong:'Bạn em xóa rồi ạ. Bạn ấy bảo lúc đó chỉ thấy vui, không nghĩ chị kia sẽ khó chịu.',nho:['Vy nhắc bạn đúng lúc','Thấy bạn đùa quá trớn thì đừng cười theo. Một câu nhắc nhẹ ngay lúc đó là giúp cả hai người.'],
        luat:'Quay lén, chụp lén là xâm phạm người khác. Có trường hợp còn bị cảnh sát xử lý.'},
      {k:'long',n:'Đạt',o:'Phòng 103',xem:'Em thua cá độ, đang nợ 5 man…',da:'Em vẫn giữ hộ chiếu và đã rời nhóm đó.',
        tin:['Em thua cá độ, đang nợ 5 man.','Họ bảo đưa hộ chiếu thì cho khất thêm một tháng.'],
        mo:[['Em nói ra được là tốt rồi. Mình cùng gỡ nhé.',1],['Ai bảo chơi làm gì, ráng chịu!',0,'Em biết là em sai rồi. Nhưng em không biết hỏi ai nữa…']],
        lam:[['Mình cho em mượn 5 man trả cho xong.',0,'Trả xong, em sợ mình lại ngứa tay chơi để gỡ. Senpai đừng cho em mượn ạ.'],['Cứ đưa hộ chiếu, tháng sau chuộc lại.',0,'Nếu họ không trả lại thì em đâu còn giấy tờ gì nữa ạ?'],['Đừng đưa hộ chiếu, đừng vay thêm và dừng chơi từ hôm nay.',1]],
        ai:{ok:['hh','cong','tuvan'],no:{canh:'Họ chưa dọa gì em ạ. Nếu họ tới dọa thì em gọi 110 ngay.',khong:'Một mình em không gỡ nổi đâu ạ…'}},
        xong:'Em kể hết rồi. Em vẫn giữ hộ chiếu và đã rời nhóm cá độ ạ.',nho:['Đạt không phải gỡ một mình','Cho bạn mượn tiền để trả nợ cờ bạc thường không giúp được bạn. Hãy rủ bạn ấy đi gặp người giúp được.'],
        luat:'Cá độ ăn tiền là phạm luật ở Nhật. Hộ chiếu là giấy tờ của bạn, đừng đưa cho ai giữ để khất nợ.'}],
    src:L_XNC+' (cấp lại thẻ cư trú) · '+L_HS+' (tội lừa đảo, tội đánh bạc) · '+NOIQUY,
    dung:'Năm bạn Kohai và các tin nhắn đều là dựng thêm để học. Các tình huống lấy lại từ những chuyện bạn đã gặp ở Trạm 02, 03, 05, 06 và 07.'}
]},
f1:{ai:8, t:'Trước ngày về', d:'Làm xong mọi việc trước khi về để sau này còn quay lại Nhật', mins:4, steps:[
  {k:'swipe', suitcase:1, labels:{trap:'Không nên', safe:'Nên'}, intro:'Còn một tháng nữa là về nước. Việc nào nên làm, việc nào không?',
    cards:[
      {it:'bank', ic:'bank', t:'Ra ngân hàng làm thủ tục đóng tài khoản.', a:'safe', why:'Tài khoản đã đóng thì không ai lợi dụng tên bạn được.'},
      {t:'Bán lại điện thoại kèm SIM đứng tên mình cho đồng hương.', a:'trap', why:'Đưa điện thoại, SIM đứng tên mình cho người khác dùng là vi phạm luật. Hãy báo nhà mạng hủy hợp đồng.'},
      {it:'credit', ic:'credit', t:'Trả hết nợ thẻ tín dụng, tiền mua trả góp trước khi bay.', a:'safe', why:'Có Thực tập sinh về nước còn nợ thẻ 12 man (120.000 yên) và cố tình không trả. Nợ như vậy sẽ bị ghi lại, sau này rất khó quay lại Nhật.'},
      {t:'Để lại hóa đơn điện, nước chưa trả vì đằng nào cũng về.', a:'trap', why:'Thanh toán đủ mọi khoản trước khi về. Trả đủ rồi về thì bạn nhẹ lòng, Kohai sang sau cũng được tin tưởng hơn.'},
      {it:'broom', ic:'broom', t:'Dọn sạch phòng KTX, vứt rác đúng ngày.', a:'safe', why:'Khi về nước, Thực tập sinh tự trả tiền dọn phòng và vứt rác. Phòng sạch là món quà cho Kohai.'},
      {it:'idcard', ic:'idcard', t:'Nộp lại thẻ cư trú tại sân bay khi rời Nhật hẳn.', a:'safe', why:'Khi rời Nhật hẳn, bạn nộp lại thẻ cư trú ở quầy kiểm tra hộ chiếu tại sân bay.'},
      {it:'coin', ic:'coin', t:'Làm thủ tục nhận lại tiền hưu trí (Nenkin) trong 2 năm sau khi rời Nhật.', a:'safe', why:'Đây là quyền lợi của bạn: nhận lại một phần tiền hưu trí đã đóng.'},
      {t:'Muốn về sớm thì tự đặt vé bay, không cần báo ai.', a:'trap', why:'Nếu mệt hay nhớ nhà quá, bạn nói với Công ty và Esuhai trước, mọi người sẽ cùng bạn tìm cách. Nếu tự đặt vé bỏ về, nhiều giấy tờ của bạn sẽ bị bỏ dở, và bạn có thể mất một số quyền lợi.'}
    ], src:L_XNC+' (nộp lại thẻ cư trú khi rời Nhật) · Luật Bảo hiểm hưu trí phúc lợi (khoản nhận lại một lần) · Luật phòng chống chuyển giao tiền do phạm tội · '+SRC_SOTAY+', mục 8(2)'},
  {k:'say', who:'tan', mood:'', text:'Trước khi về, cháu lo cho xong mọi việc nhé. Như vậy sau này muốn quay lại Nhật cũng dễ hơn, dù là đi làm Kỹ năng đặc định, làm Kỹ sư hay chỉ sang chơi, thăm Công ty cũ.'}
]},
f2:{ai:8, t:'Thẻ liên hệ khẩn cấp', d:'Một tấm thẻ mang theo suốt những năm ở Nhật', mins:4, steps:[
  {k:'sos'}
]},
f3:{ai:8, t:'Lời hứa của bạn', d:'Trang cuối cùng do chính bạn viết', mins:5, steps:[
  {k:'say', who:'hau', mood:'think', text:'Đủ bảy thẻ ghi nhớ rồi, [Tên] giỏi quá! Sổ hành trình chỉ còn trống trang cuối thôi. Trang này Shin không viết hộ được, phải chính tay bạn viết.'},
  {k:'write', intro:'Viết lời hứa của riêng bạn. Lời hứa này sẽ in trên vé hoàn thành.',
    fields:[{key:'kinh', label:'Ba điều tôi hứa giữ suốt những năm ở Nhật là…', ph:'Ví dụ: Không bao giờ cho mượn thẻ, tài khoản, điện thoại. Nghi ngờ thì hỏi người hướng dẫn trước. Đi đến nơi, về đến chốn để bố mẹ yên lòng.', req:1, min:10}],
    opt:{key:'tang', label:'Ngày về nước, bạn muốn tặng món quà đầu tiên cho ai? Vì sao?', ph:'Ví dụ: Tặng mẹ, vì mẹ đã vay tiền cho mình đi học và chưa từng than một câu.'}}
]},

/* ===== TRẠM 6 ===== */
w6:{ai:6, warm:1, t:'Khởi động 30 giây', d:'Đúng hay sai? Ba câu nhanh', mins:1, steps:[
  {k:'tf', items:[
    {t:'Kẻ lừa đảo thường là người lạ, mình không quen.', a:false, why:'Nhiều vụ anh chị Thực tập sinh bị lừa bắt đầu từ người quen: bạn học cũ, đồng hương, người yêu qua mạng.'},
    {t:'Nhật Bản an toàn nên không cần cảnh giác như ở Việt Nam.', a:false, why:'Kẻ xấu nhắm vào người mới sang, chưa rành tiếng và luật. Ở đâu cũng vậy, mình phải biết tự bảo vệ mình.'},
    {t:'Lời mời càng gấp, càng dặn mình giữ bí mật thì càng đáng ngờ.', a:true, why:'Họ giục gấp để bạn không kịp hỏi ai, và dặn giữ bí mật để không ai khuyên ngăn bạn.'}
  ]}
]},
a61:{ai:6, t:'Ba lời nhờ quen thuộc', d:'Ba kiểu lừa đảo hay gặp, và cái giá thật của 3 man', mins:9, steps:[
  {k:'say', who:'hau', mood:'think', text:'Kẻ lừa đảo giỏi đóng vai lắm, lúc là đồng hương, lúc là người yêu. Gặp từng người dưới đây, [Tên] sẽ làm gì? Cứ chọn thử nhé. Chọn sai cũng không sao, bạn xem chuyện gì xảy ra rồi chọn lại.'},
  {k:'branch', title:'Lời nhờ 1 · Người đồng hương tốt bụng',
    chat:{swap:1,
      note:'Còn 2 tuần nữa bạn về nước. Anh Hải quen qua Facebook, từng chở bạn đi mua đồ.',
      rep:['Dạ được anh. Vậy là em có thêm 3 man mua quà cho bố mẹ rồi.','Anh dùng vào việc gì vậy ạ?','Em không để lại được ạ. Em sẽ đóng tài khoản trước khi về.'],
      res:[{them:['Cảm ơn em nha! Em nhớ đưa anh cả mật khẩu thẻ luôn.'], when:'4 tháng sau', t:'Hồ sơ quay lại Nhật không được duyệt', p:'Tài khoản của bạn bị dùng để nhận tiền lừa đảo. Cảnh sát lần theo tên chủ tài khoản và tìm ra bạn.'},
        {them:['Anh nhận tiền làm thêm thôi, có gì đâu em.','Vậy em để lại cho anh nhé!'], when:'Bạn tin và đưa cho anh ấy', t:'Lý do nào nghe cũng hợp lý', p:'Cho người khác dùng tài khoản đứng tên mình đã là phạm luật, dù họ dùng vào việc gì.'}, null],
      push:['Có mỗi việc cỏn con mà em cũng tính toán với anh à?','Anh từng chở em đi mua đồ suốt còn gì. Thôi, anh trả 5 man nhé.'],
      good:'Em cảm ơn anh đã giúp em, nhưng chuyện này em không làm được ạ.', bad:'Dạ, vậy 5 man thì được ạ.',
      bres:{them:['Chốt nhé, mai anh qua lấy.'], t:'Trả thêm tiền vẫn là phạm luật', p:'Tài khoản vẫn đứng tên bạn. Có chuyện gì, cảnh sát vẫn tìm bạn trước.'},
      end:'Anh Hải không nhắn nữa. Bạn đóng tài khoản, hủy hợp đồng điện thoại rồi yên tâm về nước.'}, real:1,
    ctx:'Còn 2 tuần nữa là bạn về nước. Anh Hải, quen qua nhóm Facebook "Người Việt xa xứ" và từng chở bạn đi mua đồ, nhắn tin:',
    from:'Anh Hải', sub:'Đồng hương · quen 8 tháng',
    msgs:['Em sắp về rồi hả?','Tài khoản ngân hàng với cái điện thoại cũ, em để lại cho anh nhé. Anh trả em 3 man.','Đằng nào em về cũng bỏ. Để lại vừa có tiền, vừa giúp anh.'],
    flags:['Trả tiền cao cho thứ "đằng nào cũng bỏ"','Thứ anh ấy cần là tài khoản và số điện thoại đứng tên bạn','Lấy chuyện quen biết ra để ép bạn giúp'],
    opts:[
      {t:'Đồng ý. Sắp về rồi, có thêm 3 man mua quà cho bố mẹ cũng tốt.', ok:0, out:{t:'4 tháng sau…', p:'Bạn về Việt Nam với 3 man. Tài khoản đứng tên bạn bị dùng để nhận tiền của một vụ lừa đảo. Cảnh sát Nhật lần theo tên chủ tài khoản. Khi bạn muốn quay lại Nhật để làm việc, hồ sơ không được duyệt.', r:3}},
      {t:'Hỏi anh ấy dùng vào việc gì. Nếu nghe hợp lý thì để lại cho anh ấy.', ok:0, out:{t:'Lý do nào nghe cũng hợp lý', p:'"Anh cần tài khoản để nhận tiền làm thêm thôi." Bạn tin và đưa. Nhưng vấn đề không nằm ở lý do: Cho người khác dùng tài khoản đứng tên mình đã là phạm luật, dù họ dùng vào việc gì.', r:3}},
      {t:'Từ chối. Trước khi về, đóng tài khoản và hủy hợp đồng điện thoại.', ok:1, out:{t:'Bạn về nước nhẹ nhàng', p:'Tài khoản đã đóng, hợp đồng điện thoại đã hủy. Không ai dùng được tên bạn ở Nhật nữa. Cánh cửa quay lại Nhật vẫn rộng mở.'}}
    ],
    law:{t:'Tài khoản, thẻ ngân hàng và điện thoại đứng tên bạn chỉ dành cho bạn.', p:[
      'Bán, cho thuê, cho mượn tài khoản hay thẻ rút tiền là phạm luật. Từ 10/7/2026, mức phạt tăng lên đến 3 năm tù hoặc 5 triệu yên.',
      'Đưa điện thoại, SIM đứng tên mình cho người khác dùng là vi phạm Luật phòng chống sử dụng trái phép điện thoại di động.',
      'Trước khi về nước, bạn đóng tài khoản ngân hàng và hủy hợp đồng điện thoại.',
      'Năm 2026, có hai bạn Thực tập sinh năm thứ hai phải về nước sớm vì cho mượn tài khoản và đưa hộ chiếu cho người khác để vay tiền. Chỉ cần cho mượn tài khoản là đã phạm luật.'],
      src:'Luật phòng chống chuyển giao tiền do phạm tội (犯罪収益移転防止法), Điều 28 · Luật phòng chống sử dụng trái phép điện thoại di động · '+SRC_SOTAY+', mục 8(2)'},
    fix:'Nếu lỡ đưa tài khoản rồi, bạn báo ngay ngân hàng để khóa lại, báo Hiệp hội hoặc Esuhai, rồi đến đồn cảnh sát trình báo. Bạn báo càng sớm thì càng dễ chứng minh mình bị lợi dụng.'},
  {k:'branch', title:'Lời nhờ 2 · Người yêu qua mạng',
    chat:{
      note:'Bạn quen Linh qua ứng dụng hẹn hò hơn 1 tháng. Tối nào hai người cũng nói chuyện, nhưng chưa gặp nhau lần nào.',
      rep:['Tớ không nhận hàng hộ được, cậu thông cảm nhé.','Cậu cứ gửi đi, tớ nhận cho 😊','Tớ nhận giúp lần này thôi, không lấy tiền công đâu.'],
      res:[null,{them:['Cậu dễ thương quá! Mai hàng tới nhé.'], when:'2 tuần sau', t:'Cảnh sát đến KTX tìm bạn', p:'Thùng hàng là đồ mua bằng thẻ tín dụng bị đánh cắp. Bạn bị đưa về đồn hỏi chuyện. Linh đã xóa tài khoản.'},
        {them:['Cậu tốt quá! Tớ gửi luôn nhé.'], when:'2 tuần sau', t:'Giúp một lần cũng đủ gặp rắc rối', p:'Không lấy tiền công thì vẫn là chuyển hàng giúp người lạ. Địa chỉ KTX và tên bạn đã nằm trong hồ sơ của cảnh sát.'}],
      push:['Ơ, tớ tưởng cậu quý tớ… 😢','Có một thùng nhỏ thôi mà. Tớ không biết nhờ ai nữa.'],
      good:'Tớ không nhận hộ được đâu. Cậu hẹn họ giao hôm khác nhé.', bad:'Ừm, để tớ xem đã nhé.',
      bres:{them:['Tớ lỡ ghi địa chỉ của cậu rồi, mai hàng tới nhé!'], t:'Chưa nói "không" là họ coi như đồng ý', p:'Bạn ngại nên trả lời lửng lơ, và Linh cứ thế gửi hàng đến.'},
      end:'Linh giận dỗi rồi biến mất. Bạn kể với người hướng dẫn và biết thêm: nhiều anh chị Thực tập sinh đã gặp chiêu này.'}, real:1,
    ctx:'Bạn quen Linh qua một ứng dụng hẹn hò được hơn 1 tháng. Hai người nói chuyện mỗi tối, rất hợp nhau. Một hôm Linh nhắn:',
    from:'Linh', sub:'Quen qua ứng dụng hẹn hò',
    msgs:['[Tên] ơi, tớ có đặt ít đồ online, mà hôm nay tớ bận không ở nhà được.','Cho tớ gửi về địa chỉ KTX của cậu nhé. Cậu nhận rồi gửi tiếp giúp tớ.','Tớ gửi cậu 5.000 yên tiền công nhé 😊'],
    flags:['Chưa gặp nhau ngoài đời lần nào mà đã nhờ nhận hàng, xin địa chỉ','Trả tiền công cho một việc quá dễ','Hàng không gửi thẳng cho người đặt mà phải qua tay bạn'],
    opts:[
      {t:'Từ chối nhẹ nhàng, rồi kể chuyện với người hướng dẫn hoặc Esuhai.', ok:1, out:{t:'Linh lộ mục đích thật', p:'Bị từ chối, Linh giận dỗi rồi biến mất. Người hướng dẫn kể cho bạn: chiêu "quen qua mạng, nhờ nhận hàng" này nhiều anh chị Thực tập sinh đã gặp.'}},
      {t:'Nhận giúp. Người yêu nhờ mà, lại còn có tiền công nữa.', ok:0, out:{t:'2 tuần sau…', p:'Thùng hàng là đồ mua bằng thẻ tín dụng bị đánh cắp. Cảnh sát đến KTX vì địa chỉ nhận hàng là của bạn. Bạn bị đưa về đồn để hỏi chuyện, Công ty phải đến đón về. Còn Linh thì xóa tài khoản.', r:3}},
      {t:'Nhận giúp lần này thôi, và nhất định không lấy tiền công cho đỡ ngại.', ok:0, out:{t:'Giúp một lần cũng đủ gặp rắc rối', p:'Không lấy tiền công vẫn là nhận và chuyển hàng giúp một người bạn chưa từng gặp. Chỉ một lần, địa chỉ KTX và tên bạn đã nằm trong hồ sơ vụ việc.', r:3}}
    ],
    law:{t:'Nhận hàng hộ người lạ, bạn có thể bị xem là tiếp tay cho kẻ xấu (đồng phạm).', p:[
      'Giả làm người khác để ký nhận bưu kiện là làm giả chữ ký.',
      'Nếu món hàng được mua bằng tiền hoặc thẻ của người bị lừa, người nhận rồi gửi tiếp cũng có thể bị xem là đồng phạm.',
      'Nói "em không biết bên trong có gì" thì bạn vẫn có thể bị cảnh sát gọi lên hỏi. Từ chối ngay từ đầu là an toàn nhất.'],
      src:L_HS+' (tội lừa đảo, tội làm giả văn bản) · '+SRC_SOTAY+', mục 8(2)'},
    fix:'Nếu lỡ nhận hàng rồi, bạn đừng mở và đừng gửi tiếp. Bạn giữ nguyên tin nhắn, gói hàng và báo ngay Công ty hoặc Hiệp hội. Bạn cũng có thể gọi #9110 để hỏi cảnh sát khi chưa khẩn cấp.'},
  {k:'branch', title:'Lời nhờ 3 · Anh làm dịch vụ',
    chat:{swap:1,
      note:'Bạn đang ở năm thứ nhất, lương chưa nhiều. Một tài khoản lạ trong nhóm Facebook nhắn riêng cho bạn.',
      rep:['Dạ, em đi thử một buổi cho biết ạ.','Em không làm ạ. Em chỉ được làm ở Công ty đã đăng ký.','Em chỉ làm ngày nghỉ thôi thì được không ạ?'],
      res:[{them:['Ok em, 8 giờ sáng Chủ nhật ở ga nhé.'], when:'Buổi đầu tiên', t:'Cảnh sát chặn xe lại để kiểm tra', p:'Không ai biết hàng bạn chở từ đâu ra. Bạn vừa làm việc trái phép, vừa có thể bị xem là người cùng tham gia phạm tội.'}, null,
        {them:['Được chứ, ngày nghỉ càng nhiều việc.'], when:'Bạn nhận lời', t:'Ngày nghỉ cũng không được', p:'Thẻ cư trú ghi rõ bạn chỉ được làm công việc đã đăng ký. Ngày nghỉ cũng vậy.'}],
      push:['Ở đây ai cũng làm thêm hết, có sao đâu em.','Hay em giới thiệu cho anh một bạn khác đi, anh gửi em 1 man.'],
      good:'Em không làm và cũng không giới thiệu ai ạ.', bad:'Để em hỏi bạn cùng phòng giúp anh.',
      bres:{them:['Cảm ơn em! Có người là anh gửi tiền liền.'], t:'Bạn cùng phòng bị kéo vào', p:'Bạn không đi làm, nhưng lời giới thiệu của bạn có thể đưa bạn mình vào bẫy.'},
      end:'Bạn chụp màn hình gửi người hướng dẫn. Cả nhóm Thực tập sinh trong Công ty được nhắc để cùng tránh.'}, real:1,
    ctx:'Bạn đang ở năm thứ nhất, lương chưa nhiều. Trong nhóm Facebook người Việt ở tỉnh, có tài khoản "Việc Thơm" nhắn riêng:',
    from:'Việc Thơm', sub:'Nhắn từ nhóm Facebook',
    msgs:['Cuối tuần rảnh không em? Chạy xe đạp giao hàng quanh ga thôi.','3 man một ngày, trả tiền mặt ngay cuối buổi.','Khỏi cần thẻ cư trú luôn. Mà em đừng nói với Công ty nha.'],
    flags:['Việc rất nhẹ mà trả nhiều tiền bất thường','Không giấy tờ, lại trả tiền mặt, nên có chuyện gì thì bạn không có bằng chứng','Dặn bạn giấu Công ty'],
    opts:[
      {t:'Đi thử một buổi cuối tuần cho biết, không ai biết đâu.', ok:0, out:{t:'Buổi đầu tiên…', p:'Bạn được giao chở mấy thùng hàng. Cảnh sát chặn xe lại để kiểm tra: hàng không rõ nguồn gốc, bạn không giải thích được. Bạn vừa làm việc ngoài tư cách lưu trú, vừa có thể bị xem là đồng phạm.', r:4}},
      {t:'Từ chối, chụp màn hình gửi người hướng dẫn hoặc Esuhai.', ok:1, out:{t:'Một tin nhắn giúp cho cả nhóm phòng tránh', p:'Người hướng dẫn cảm ơn bạn và nhắc cả nhóm Thực tập sinh trong Công ty. Không ai trong nhóm bị kéo vào.'}},
      {t:'Nhận, nhưng chỉ làm ngày nghỉ để không ảnh hưởng Công ty.', ok:0, out:{t:'Ngày nghỉ cũng không được', p:'Thẻ cư trú của bạn ghi rõ: không được làm việc ngoài hoạt động đã đăng ký. Ngày làm hay ngày nghỉ đều như nhau. Bật kiếm tiền TikTok hay bán hàng online cũng bị tính là thu nhập ngoài.', r:2}}
    ],
    law:{t:'Thẻ cư trú cho phép bạn làm việc ở đúng một nơi: nơi đã đăng ký.', p:[
      'Làm thêm ở nơi khác là làm việc ngoài tư cách lưu trú: có thể bị phạt tù đến 1 năm hoặc phạt tiền đến 2 triệu yên.',
      'Bỏ việc rồi ở lại Nhật quá hạn là cư trú bất hợp pháp. Bạn có thể bị phạt tù đến 3 năm hoặc phạt đến 3 triệu yên, và bị trục xuất.',
      'Quy định này áp dụng cho cả Thực tập sinh và Ikusei Shuro.'],
      src:L_XNC+', Điều 70 (cư trú bất hợp pháp) và Điều 73 (hoạt động ngoài tư cách lưu trú) · '+SRC_SOTAY+', mục 5'},
    fix:'Nếu lỡ nhận lời rồi, bạn dừng ngay, kể cả khi đã đi làm vài buổi. Bạn kể thật với người hướng dẫn hoặc Esuhai. Nói ra sớm thì mọi người mới kịp giúp bạn.'},
  {k:'cost'},
  {k:'say', who:'hau', mood:'cheer', text:'Bạn để ý không? Cả ba lần, không ai bảo bạn làm việc xấu. Họ chỉ nhờ "giúp một chút", nhưng lại cần tài khoản, địa chỉ hoặc công sức của bạn. Nhớ điều này, [Tên] sẽ nhận ra nhiều kiểu lừa khác nữa!'}
]},
a62:{ai:6, t:'Soi bài đăng tuyển người', d:'Tìm dấu hiệu đáng ngờ, mở hồ sơ một vụ có thật', mins:6, steps:[
  {k:'flags', intro:'Bài đăng này xuất hiện trong một nhóm Facebook người Việt ở Nhật. Có 5 dấu hiệu bẫy. Chạm vào từng câu đáng ngờ.',
    from:'Hội Việc Làm Người Việt Kansai', sub:'Bài đăng trong nhóm · 2 giờ trước',
    segs:[
      {t:'TUYỂN GẤP', f:1, why:'Họ giục để bạn quyết vội, không kịp hỏi ai.'},
      {t:' 5 bạn làm nhà máy thực phẩm ở Osaka.'},
      {t:'Lương 35 man/tháng, việc nhẹ nhàng.', f:1, why:'Gần gấp đôi lương thường mà việc lại "nhẹ". Việc nhẹ lương cao gần như luôn là bẫy.'},
      {t:' Có phòng ở gần ga.'},
      {t:' Không cần thẻ cư trú, không cần hộ chiếu.', f:1, why:'Nơi làm việc hợp pháp luôn phải kiểm tra giấy tờ. Không cần giấy tờ nghĩa là làm chui.'},
      {t:' Thực tập sinh đang làm ở chỗ khác vẫn nhận.', f:1, why:'Mời Thực tập sinh bỏ Công ty đang làm, tức là rủ bỏ trốn.'},
      {t:' Làm từ thứ Hai đến thứ Sáu.'},
      {t:' Xe đón tận nơi trong đêm, nhắn riêng, không nói với ai.', f:1, why:'Việc làm đàng hoàng thì không cần đón trong đêm hay giấu ai. Đây là cách làm của người đưa lao động đi trái phép.'}
    ],
    law:{t:'Đây là lời rủ bỏ trốn, dù không dùng chữ "bỏ trốn".', p:[
      'Bỏ nơi thực tập để làm chỗ khác là vi phạm luật cư trú, có thể bị phạt và bị trục xuất.',
      'Những chỗ rao "việc nhẹ, lương cao" thường không có hợp đồng, không có bảo hiểm, mà việc làm lại nguy hiểm.'],
      src:L_XNC+' · '+SRC_SOTAY+', mục 5'}},
  {k:'hoso', ten:'Hồ sơ vụ 600 man', mo:'Một cô gái 28 tuổi, từng là Thực tập sinh, phải ra tòa ở Tokyo năm 2026. Bạn mở năm món trong hồ sơ để tìm hiểu vì sao.',
    ban:['tin','toa','bo','tui','dan'], chot:'dan',
    mon:[
      {k:'bo', ten:'Giấy báo vắng mặt', moc:'Bỏ nơi làm việc', t:'Cô ấy tự ý bỏ nơi làm việc. Không còn giấy tờ hợp lệ, cô cũng không kiếm được việc khác.', hl:'Việc này còn xảy ra sớm hơn. Bạn nhớ lại xem vì sao cô ấy cần tiền.',
        d:['Dừng ở đây là tốt nhất.','Nếu lúc này cô ấy gọi OTIT hoặc Esuhai nhờ giúp, cô ấy có thể đổi chỗ làm đúng cách và vẫn giữ được tư cách lưu trú. Sau lúc này vẫn còn cơ hội để dừng, bạn thử tìm tiếp nhé.']},
      {k:'tin', ten:'Tin nhắn trên mạng', moc:'Nhận tin nhắn', t:'Một người quen qua mạng rủ làm việc nhẹ. Đi lấy đồ một lần được 3 man (30.000 yên).', hl:'Lúc nhận tin nhắn này, cô ấy đang không có việc làm.',
        d:['Dừng ở đây cũng tốt.','Nếu lúc này cô ấy từ chối và chặn người nhắn, mọi chuyện đã dừng lại. Sau lúc này vẫn còn một cơ hội nữa, bạn thử tìm tiếp nhé.']},
      {k:'dan', ten:'Tờ giấy dặn dò', moc:'Nghe dặn dò', t:'Mặc áo vest, không nói tên thật, lấy xong thì xóa tin nhắn. Việc bình thường đâu cần giấu như vậy.', hl:'Người ta chỉ dặn dò sau khi cô ấy đã nhận lời qua tin nhắn.',
        d:['Đây là cơ hội cuối cùng.','Phải giấu tên và xóa tin nhắn là dấu hiệu lừa đảo rất rõ. Nếu cô ấy không đi nữa và gọi #9110 hỏi cảnh sát, ông cụ vẫn còn nguyên tiền.']},
      {k:'tui', ten:'Chiếc túi giấy', moc:'Đi lấy túi', t:'Trong túi là 600 man (6 triệu yên). Ông cụ 76 tuổi đưa tiền vì bị lừa rằng đầu tư sẽ có lãi.', hl:'Trước khi đi lấy túi, cô ấy phải biết đi đâu và nói gì.',
        d:['Lúc này thì muộn rồi.','Ông cụ đã đưa tiền, và cô ấy đã tham gia vụ lừa đảo. Vẫn nên gọi 110 và trả lại tiền ngay, nhưng cô ấy vẫn phải chịu trách nhiệm.']},
      {k:'toa', ten:'Giấy gọi ra tòa', moc:'Ra tòa', t:'Tháng 9/2026, cô ấy bị xét xử về tội lừa đảo. Cô khóc và nhận là mình đã làm.', hl:'Ra tòa là việc cuối cùng trong câu chuyện này.',
        d:['Không dừng được nữa.','Đến lúc này, chuyện xảy ra tiếp theo là do tòa quyết định. Bạn thử một lúc sớm hơn nhé.']}
    ],
    hoi:'Cơ hội cuối để dừng lại là lúc nào?', cach:'Bạn tìm lúc muộn nhất mà ông cụ vẫn chưa mất tiền, rồi chạm vào đó để dừng câu chuyện lại.',
    can:'Cô ấy chỉ nhận 3 man. Ông cụ mất 600 man, còn cô phải ra tòa vì tội lừa đảo.',
    ket:['Bạn đã tìm ra cơ hội cuối cùng','Việc nào bắt bạn giấu tên, xóa tin nhắn hay nói dối thì dừng ngay. Chưa chắc thì hỏi người hướng dẫn, Esuhai, hoặc gọi #9110.'],
    luat:['Lừa lấy tiền của người khác có thể bị phạt đến 10 năm tù. Người chỉ đi lấy tiền cũng bị bắt và xét xử về tội này.','Nói "tôi chỉ đi lấy đồ giúp" không có nghĩa là bạn sẽ được bỏ qua.'],
    src:'Bộ luật Hình sự Nhật Bản, Điều 246 (tội lừa đảo)',
    that:'cô gái 28 tuổi từng là Thực tập sinh và đã bỏ nơi làm việc. Người giao việc là người cô quen qua mạng. Cô đã cùng người khác lừa ông cụ 76 tuổi để lấy 600 man. Cô được trả 3 man. Tháng 9/2026, cô ra tòa và nhận là đã làm. Khi báo đăng ngày 23/11/2026, bài viết chưa nói mức án.',
    dung:'tên "Chị Ly", lời tin nhắn, tờ giấy dặn dò, giấy báo vắng mặt và cảnh giao tiền.',
    link:'https://www.kyodo.co.jp/col/2026-11-23_4050945/',
    cards:[
      {ic:'remit', t:'Gửi tiền về nhà qua công ty chuyển tiền có giấy phép (như DCOM, SBI Remit), có hóa đơn.', a:'safe', why:'Ở Nhật, chỉ ngân hàng và công ty chuyển tiền được cấp phép mới được nhận chuyển tiền ra nước ngoài. Phí cao hơn chút nhưng được pháp luật bảo vệ.'},
      {ic:'cash', t:'Đưa tiền mặt cho người quen chuyển về Việt Nam giúp, tỷ giá cao hơn ngân hàng.', a:'trap', why:'Người này không có giấy phép chuyển tiền. Nếu mất, bạn không đòi lại được. Bạn còn có thể vô tình giúp kẻ xấu che giấu tiền phạm pháp (rửa tiền).'},
      {ic:'tiktok', t:'Bật chế độ kiếm tiền trên TikTok, Facebook để có thêm thu nhập.', a:'trap', why:'Đó là thu nhập ngoài công việc đã đăng ký. Đã có bạn Thực tập sinh phải về nước vì việc này.'},
      {ic:'iphone', t:'Mua iPhone rao trên Facebook với giá chỉ bằng một nửa, người bán đòi chuyển khoản trước.', a:'trap', why:'Đây là chiêu lừa hay gặp: người bán nhận tiền rồi biến mất. Tài khoản nhận tiền thường là tài khoản mua lại của người đã về nước.'},
      {ic:'bank', t:'Trước ngày về nước, ra ngân hàng làm thủ tục đóng tài khoản.', a:'safe', why:'Đúng như Sổ tay Thực tập sinh của OTIT hướng dẫn. Tài khoản đã đóng thì không ai lợi dụng được.'},
      {ic:'quake', t:'Chia sẻ ngay bài "Động đất lớn, sắp có sóng thần" từ một trang lạ trên Facebook.', a:'trap', why:'Năm nào cũng có người đăng tin động đất giật gân kèm ảnh cũ để câu like. Gặp tin như vậy, bạn hỏi Hiệp hội hoặc xem trang chính thức rồi hãy tin và chia sẻ.'},
      {ic:'idcard', t:'Cho bạn cùng phòng mượn thẻ cư trú để đi làm hợp đồng điện thoại.', a:'trap', why:'Thẻ mang tên bạn. Nếu vào tay người khác, nó có thể bị dùng để làm giấy tờ giả. Vì vậy, bạn không cho ai mượn hay giữ hộ.'}
    ], srcThe:'Luật Ngân hàng và Luật Dịch vụ thanh toán Nhật Bản (chuyển tiền chỉ qua đơn vị được cấp phép) · '+L_XNC+' · '+SRC_SOTAY+', mục 8(2) và 9'}
]},
a63:{ai:6, t:'Gặp chuyện thì gọi ai?', d:'Biết liên hệ đúng người khi nghi bị lừa', mins:4, steps:[
  {k:'channels'},
  {k:'sits', /* chơi bằng tk/call.js */ intro:'Mỗi tình huống, chọn những người bạn sẽ liên hệ rồi bấm "Kiểm tra".',
    chips:['Người hướng dẫn ở Công ty','Hiệp hội','Esuhai tại Nhật','OTIT 0120-250-168','Cảnh sát 110','Cảnh sát tư vấn #9110','Hỏi nhóm Facebook đồng hương','Im lặng, tự xử lý'],
    sits:[
      {t:'Một người lạ nhắn tin, trả 3 man (30.000 yên) để mua tài khoản ngân hàng của bạn.',
        c:{v:'g_mua', say:[
            ['Em có chuyện này hơi ngại… Thôi, không có gì đâu ạ.',0,'Em cứ nói nhé, {x} nghe đây.','Bạn không làm gì sai cả. Cứ kể thẳng chuyện đang xảy ra.'],
            ['Có người lạ trả 3 man để mua tài khoản ngân hàng của em. Em chưa trả lời và còn giữ tin nhắn.',1,'Em làm đúng rồi. Em đừng trả lời họ nữa nhé. Chụp màn hình gửi {x}, để {x} nhắc cả nhóm cùng tránh.'],
            ['Nếu em bán tài khoản thì có sao không ạ?',0,'Bán tài khoản là phạm luật đó em. Ai hỏi mua vậy?','Người nghe chưa biết chuyện gì. Hãy nói ai nhắn, họ muốn gì.']],
          no:{3:'OTIT cũng giúp được. Nhưng chuyện này bạn gọi người gần mình nhất sẽ nhanh hơn.', 4:'110 dành cho lúc có nguy hiểm trước mắt. Chuyện này bạn báo người gần mình trước nhé.', 5:'#9110 cũng tư vấn được. Nhưng bạn gọi người gần mình nhất sẽ nhanh hơn.', 6:'Nhóm đông người lạ, có thể có cả kẻ mua tài khoản trong đó. Hãy gọi người có trách nhiệm giúp bạn.', 7:'Nếu bạn im lặng, kẻ đó sẽ nhắn tiếp cho bạn khác trong nhóm. Một cuộc gọi là đủ để cả nhóm được nhắc.'}}, good:[0,1,2], ok:[3,5], bad:[4,6,7], must:[],
        why:'Báo người hướng dẫn, Hiệp hội hoặc Esuhai để họ cảnh báo cả nhóm. Chưa có nguy hiểm trước mắt nên chưa cần gọi 110.'},
      {t:'Bạn lỡ nhận giúp một thùng hàng lạ. Người gửi đang giục bạn gửi tiếp.',
        c:{v:'g_hang', say:[
            ['Em lỡ nhận một thùng hàng lạ, người gửi đang giục em gửi tiếp. Em chưa mở và chưa gửi đi.',1,'Em báo vậy là tốt rồi. Đừng mở, đừng gửi tiếp. Em giữ nguyên thùng hàng và tin nhắn nhé.'],
            ['Em gửi nốt lần này rồi thôi, được không ạ?',0,'Đừng gửi em nhé. Thùng hàng đó có thể được mua bằng tiền hoặc thẻ của người bị lừa.','Gửi thêm một lần là thêm một lần giúp kẻ lừa đảo. Hãy kể chuyện đang xảy ra.'],
            ['Có thùng hàng lạ. Để em mở ra xem rồi báo lại ạ.',0,'Khoan mở em nhé. Em kể {x} nghe chuyện từ đầu đi.','Đừng mở thùng hàng. Hãy kể ai gửi, họ đang yêu cầu gì.']],
          no:{3:'OTIT cũng giúp được. Nhưng chuyện này bạn gọi người gần mình nhất sẽ nhanh hơn.', 4:'110 dành cho lúc có nguy hiểm trước mắt. Muốn hỏi cảnh sát về thùng hàng này, bạn gọi #9110.', 6:'Hỏi trên nhóm thì mỗi người nói một kiểu, mà thùng hàng vẫn ở chỗ bạn. Hãy gọi người giúp được ngay.', 7:'Người gửi sẽ giục bạn tiếp. Càng để lâu càng khó giải thích, bạn nên gọi ngay.'}}, good:[0,1,2,5], ok:[3], bad:[6,7], must:[],
        why:'Đừng mở, đừng gửi tiếp. Báo Công ty hoặc Hiệp hội ngay, có thể gọi #9110 để cảnh sát tư vấn.'},
      {t:'Một nhóm người đến trước cửa KTX đòi nợ người bạn cùng phòng và dọa đánh.',
        c:{v:'g_no', say:[
            ['Bạn tôi nợ tiền nên họ đến đòi thôi ạ.',0,'Có ai bị đe dọa không? Bạn đang ở đâu?','Họ đang dọa đánh. Hãy nói điều nguy hiểm đó trước.'],
            ['Tôi sợ quá, đến nhanh đi!',0,'Bạn bình tĩnh nhé. Có chuyện gì? Bạn đang ở đâu?','Cảnh sát cần biết hai điều: chuyện gì và ở đâu.'],
            ['Có vụ việc ạ! Có người dọa đánh chúng tôi. Địa chỉ của tôi là…',1,'Cảnh sát đến ngay. Bạn khóa cửa, ở trong phòng và đừng cúp máy.']],
          ja:['Câu tiếng Nhật nên thuộc','Jiken desu. Tasukete kudasai.','事件です。助けてください。Nghĩa là: "Có vụ việc. Xin giúp tôi." Cảnh sát có thể nối máy với phiên dịch, bạn đừng cúp máy nhé.'],
          no:{0:'Nhóm người đó đang ở trước cửa và dọa đánh. Gọi cảnh sát trước, rồi báo người hướng dẫn sau.', 1:'Nhóm người đó đang ở trước cửa và dọa đánh. Gọi cảnh sát trước, rồi báo Hiệp hội sau.', 2:'Nhóm người đó đang ở trước cửa và dọa đánh. Gọi cảnh sát trước, rồi báo Esuhai sau.', 3:'Đang nguy hiểm trước mắt. Bạn cần người đến ngay, hãy gọi cảnh sát trước.', 5:'#9110 là số tư vấn khi chưa khẩn cấp. Lúc này đang nguy hiểm, bạn gọi số khác nhé.', 6:'Chờ người trên mạng trả lời thì quá muộn. Hãy gọi số khẩn cấp.', 7:'Mở cửa nói chuyện một mình rất nguy hiểm. Hãy gọi số khẩn cấp.'}}, good:[4,0,1,2], ok:[3,5], bad:[6,7], must:[4],
        why:'Bị đe dọa là khẩn cấp: gọi 110 trước. Sau đó báo Công ty, Hiệp hội hoặc Esuhai.'}
    ]},
  {k:'write', intro:'Bạn viết cho mình một lời nhắc nhé. Một câu ngắn là đủ.',
    noi:{luot:[
        {ask:'Cho tớ mượn tài khoản ngân hàng vài hôm nhé!', viec:'Nói to một câu từ chối thật rõ.', vd:'Không được đâu. Tài khoản đứng tên tớ thì tớ không cho ai mượn.', khen:'Bạn đã nói không với Quân.', re:'Ơ… cậu không giúp tớ à?'},
        {ask:'Tớ gửi cậu 3 man mà. Bạn bè mà không tin nhau à?', viec:'Quân vẫn nài. Từ chối lần nữa mà không làm mất lòng nhau.', vd:'Tớ quý cậu, nhưng cậu trả bao nhiêu tớ cũng không cho mượn đâu.', khen:'Bạn vẫn không đổi ý, dù Quân đưa tiền.', re:'Nhưng mà… tớ kẹt quá.'},
        {ask:'Chỉ một lần này thôi, không ai biết đâu!', viec:'Từ chối hẳn, rồi rủ Quân đi hỏi người giúp được.', vd:'Một lần cũng không. Mai mình cùng đi hỏi chị ở Hiệp hội nhé.', khen:'Bạn nói dứt khoát và còn chỉ cho Quân cách khác.', re:'Ừ, tớ hiểu rồi. Mai cậu đi cùng tớ nhé.'}],
      ket:['Ba lần rủ, ba lần bạn từ chối', 'Người ta hay nài thêm vài lần. Bạn đã nói quen miệng thì lúc gặp thật sẽ đỡ lúng túng.'],
      tick:['Tôi nói rõ từ "không"','Tôi nói to, không ngập ngừng','Tôi không nói lửng lơ kiểu "để tớ xem đã"'],
      luat:'Bán, cho thuê, cho mượn tài khoản hay thẻ rút tiền là phạm luật. Từ 10/7/2026, mức phạt tăng lên đến 3 năm tù hoặc 5 triệu yên.',
      src:'Luật phòng chống chuyển giao tiền do phạm tội (犯罪収益移転防止法), Điều 28'},
    fields:[{key:'bua', label:'Khi có người nhờ mình "giúp một chút" bằng tài khoản, địa chỉ hay giấy tờ của mình, thì tôi sẽ…', ph:'Ví dụ: …từ chối ngay và nhắn cho người hướng dẫn ở Công ty.', req:1, min:4}],
    opt:{key:'tuchoi', label:'Nếu người rủ rê là bạn thân, bạn học cùng lớp cũ thì bạn sẽ nói gì để từ chối mà vẫn giữ tình bạn?', ph:'Ví dụ: Tớ quý cậu, nhưng thứ gì đứng tên tớ thì tớ không đưa ai được. Mình cùng hỏi chị ở Hiệp hội nhé.'}}
]}
};

/* =========================================================
   PHẦN 2b · HỎI NHANH CHÚ TANAKA (trình bày theo kiểu sổ tay hỏi–đáp)
   ========================================================= */
var QA_CH = [
  {k:'the', t:'Thẻ cư trú và giấy tờ', ic:'card'},
  {k:'viec', t:'Công việc và tiền lương', ic:'gear'},
  {k:'ktx', t:'Ký túc xá và sinh hoạt', ic:'house'},
  {k:'pho', t:'Giao thông và nơi công cộng', ic:'bike'},
  {k:'tien', t:'Tiền bạc, lừa đảo, cờ bạc', ic:'shield'},
  {k:'ve', t:'Đi lại và về nước', ic:'peak'},
  {k:'goi', t:'Gặp chuyện: gọi ai?', ic:'phone'}
];
var QA = [
  {c:'the', q:'Đi gần KTX thôi có cần mang thẻ cư trú không?', a:'Có. Ra khỏi nhà là phải mang theo thẻ cư trú, đi gần hay xa đều vậy. Không mang theo có thể bị phạt đến 200.000 yên.', s:'Luật Quản lý xuất nhập cảnh, Điều 23 và Điều 75-3', ai:2},
  {c:'the', q:'Chụp ảnh thẻ cư trú trong điện thoại có thay được thẻ không?', a:'Không. Ảnh chỉ để dự phòng khi lỡ mất thẻ. Ra ngoài phải mang thẻ thật. Đừng gửi ảnh thẻ cho người lạ hay đăng lên mạng.', s:'Luật Quản lý xuất nhập cảnh, Điều 23', ai:2},
  {c:'the', q:'Công ty muốn giữ giúp hộ chiếu, thẻ cư trú thì sao?', a:'Không ai được giữ hộ, kể cả Công ty hay Hiệp hội. Bạn lễ phép xin được tự giữ. Nếu không được thì bạn báo Hiệp hội, Esuhai hoặc OTIT. Công ty không được làm khó bạn vì bạn đã báo.', s:'Luật Thực tập kỹ năng, Điều 48 · Luật Ikusei Shuro (quy định tương tự)', ai:4},
  {c:'the', q:'Mất thẻ cư trú phải làm gì?', a:'Bạn báo người hướng dẫn, rồi ra đồn cảnh sát khai báo để lấy giấy xác nhận mất đồ. Sau đó bạn đến Cục Quản lý xuất nhập cảnh xin cấp lại thẻ, trong vòng 14 ngày kể từ khi biết là mất.', s:'Luật Quản lý xuất nhập cảnh · Sổ tay hướng dẫn cư trú và lao động 2024', ai:2},
  {c:'the', q:'Chuyển chỗ ở có phải khai báo không?', a:'Có, trong 14 ngày tại tòa hành chính nơi ở mới. Nếu chỉ đổi phòng trong cùng tòa nhà, bạn cũng phải khai báo lại.', s:'Luật Quản lý xuất nhập cảnh (khai báo địa chỉ trong 14 ngày)', ai:2},
  {c:'the', q:'Thẻ cư trú gộp My Number có bắt buộc không?', a:'Không. Từ 14/6/2026 có thể đăng ký thẻ gộp, nhưng việc này là tự nguyện. Giữ hai thẻ riêng như cũ vẫn được.', s:'Luật Quản lý xuất nhập cảnh sửa đổi năm 2024 (hiệu lực 14/6/2026)', ai:2},
  {c:'viec', q:'Bật kiếm tiền TikTok nhưng tự đăng ký đóng thuế thì có được không?', a:'Không. Thẻ cư trú chỉ cho bạn làm công việc đã đăng ký, nên có đóng thuế thì vẫn sai. Chia sẻ cuộc sống thì được, bật kiếm tiền thì không.', s:'Luật Quản lý xuất nhập cảnh, Điều 19', ai:2},
  {c:'viec', q:'Cuối tuần làm thêm ở chỗ khác có được không?', a:'Không. Thực tập sinh và Ikusei Shuro chỉ làm ở nơi đã đăng ký. Làm thêm chỗ khác là làm việc ngoài tư cách lưu trú, có thể bị phạt tù đến 1 năm hoặc phạt tiền đến 2 triệu yên.', s:'Luật Quản lý xuất nhập cảnh, Điều 19 và Điều 73', ai:6},
  {c:'viec', q:'Vì sao sang năm thứ 2 tiền thực lĩnh lại giảm?', a:'Vì thuế cư trú bắt đầu được trừ. Thuế này tính trên thu nhập năm trước nên năm đầu thường chưa phải đóng.', s:'Luật Thuế địa phương Nhật Bản (地方税法)', ai:4},
  {c:'viec', q:'Tiền hưu trí (Nenkin) bị trừ hằng tháng có mất không?', a:'Không mất hết. Khi về nước, bạn làm thủ tục để nhận lại một phần, tính tối đa 5 năm đã đóng. Bạn nhớ nộp đơn trong vòng 2 năm sau khi rời Nhật.', s:'Luật Bảo hiểm hưu trí phúc lợi (khoản nhận lại một lần khi rời Nhật)', ai:4},
  {c:'viec', q:'Tăng ca mà không được trả tiền tăng ca thì làm sao?', a:'Bạn ghi lại ngày giờ đã làm, rồi hỏi người hướng dẫn trước, vì có thể chỉ là tính nhầm. Nếu đúng là không được trả, bạn báo Hiệp hội, Esuhai hoặc OTIT.', s:'Luật Tiêu chuẩn lao động, Điều 37', ai:4},
  {c:'viec', q:'Ikusei Shuro có được chuyển việc không?', a:'Được, khi đã làm đủ 1 hoặc 2 năm tùy ngành ở nơi đầu tiên, đậu kỳ thi kỹ năng và đủ trình độ tiếng Nhật (từ A2.1, khoảng N4). Thực tập sinh chỉ được chuyển khi có lý do bắt buộc: Công ty ngừng hoạt động, không trả lương, hoặc bạn bị bạo hành, quấy rối. Bạn báo Hiệp hội hoặc OTIT.', s:'Luật Ikusei Shuro (hiệu lực 1/4/2027) · Luật Thực tập kỹ năng', ai:4},
  {c:'viec', q:'Bị Senpai nói "về nước đi" nhiều lần, có nên chịu đựng?', a:'Không nên. Bạn ghi lại ngày nào, ai nói gì, rồi báo sớm cho người hướng dẫn, Hiệp hội hoặc Esuhai. Bị nhắc vì làm sai thì mình nghe và sửa, còn bị bắt nạt thì đừng im lặng.', s:'Luật phòng chống quấy rối quyền lực nơi làm việc (パワハラ防止法)', ai:4},
  {c:'ktx', q:'Bố mẹ sang thăm có ngủ lại KTX được không?', a:'Không. Người ngoài không được vào ở trong KTX, hợp đồng thuê nhà ghi rõ số người ở. Khi muốn đón người thân sang chơi, bạn hỏi Công ty trước nhé.', s:'Quy định của Công ty, Hiệp hội (tùy nơi) · hợp đồng thuê nhà', ai:3},
  {c:'ktx', q:'Đi chơi xa 7 ngày dịp lễ mà không báo có bị coi là bỏ trốn không?', a:'Có thể bị hiểu nhầm, vì không ai liên lạc được với bạn. Khi đi xa hay ngủ lại bên ngoài, bạn báo trước cho Công ty và Hiệp hội. Nếu lỡ đi rồi, bạn gọi ngay cho người hướng dẫn, báo mình đang ở đâu và ngày nào về.', s:'Quy định của Công ty, Hiệp hội (tùy nơi)', ai:3},
  {c:'ktx', q:'18, 19 tuổi có được hút thuốc, uống rượu ở Nhật không?', a:'Không. Ở Nhật phải đủ 20 tuổi mới được hút thuốc (kể cả thuốc lá điện tử) và uống rượu bia.', s:'Luật cấm người dưới 20 tuổi hút thuốc, uống rượu', ai:3},
  {c:'ktx', q:'Nghi bạn cùng phòng lục đồ, có được gắn camera không?', a:'Không. Gắn camera ở chỗ người khác sinh hoạt là xâm phạm quyền riêng tư. Bạn cất đồ quý vào tủ có khóa và báo người hướng dẫn.', s:'Quy định của Công ty, Hiệp hội (tùy nơi)', ai:3},
  {c:'ktx', q:'Vứt rác sai có bị phạt không?', a:'Thường thì người ta để túi rác lại đó và dán giấy nhắc. Vứt sai nhiều lần thì chủ nhà có thể không cho thuê tiếp. Đổ trộm rác, vứt bừa nơi công cộng mới là phạm pháp và bị phạt rất nặng.', s:'Luật xử lý chất thải Nhật Bản (廃棄物処理法)', ai:3},
  {c:'pho', q:'Xe đạp điện có cần bằng lái không?', a:'Xe đạp trợ lực (phải đạp mới chạy) thì không cần. Xe tự chạy bằng ga, không cần đạp, thường là xe máy, nên cần bằng lái, biển số, bảo hiểm. Nếu chưa chắc, bạn hỏi Hiệp hội trước khi mua.', s:'Luật Giao thông đường bộ Nhật Bản', ai:5},
  {c:'pho', q:'Vừa đạp xe vừa dùng điện thoại bị phạt bao nhiêu?', a:'Từ 1/4/2026, người từ 16 tuổi bị phạt 12.000 yên (gọi là "vé xanh"). Đeo tai nghe hoặc không bật đèn khi trời tối thì bị phạt 5.000 yên, chở người thì 3.000 yên.', s:'Luật Giao thông đường bộ Nhật Bản (vé xanh từ 1/4/2026)', ai:5},
  {c:'pho', q:'Xe đạp hay đồ người ta bỏ đi có được lấy không?', a:'Không. Lấy xe đạp bỏ đi, đồ ở điểm rác, quả hay rau nhà người khác đều có thể bị xem là trộm cắp.', s:'Bộ luật Hình sự Nhật Bản (tội trộm cắp)', ai:5},
  {c:'pho', q:'Thấy trẻ lạc có nên cho kẹo, dắt đi tìm bố mẹ?', a:'Không nên. Bạn đứng gần trông chừng, rồi báo nhân viên hoặc đồn cảnh sát nhỏ (Kōban). Người lạ cho kẹo, dắt trẻ đi dễ bị xem là đáng ngờ.', s:'', ai:5},
  {c:'pho', q:'Bằng lái xe Việt Nam có dùng được ở Nhật không?', a:'Không. Bạn phải đổi sang bằng lái Nhật thì mới dùng được. Khi chưa có bằng lái Nhật, Thực tập sinh không được lái xe máy, ô tô.', s:'Luật Giao thông đường bộ Nhật Bản', ai:5},
  {c:'tien', q:'Sắp về nước, có được bán tài khoản ngân hàng, điện thoại không?', a:'Không. Bán, cho mượn tài khoản, đưa điện thoại đứng tên mình cho người khác dùng đều phạm luật. Trước khi về hãy đóng tài khoản và hủy hợp đồng điện thoại.', s:'Luật phòng chống chuyển giao tiền do phạm tội, Điều 28', ai:6},
  {c:'tien', q:'Gửi tiền về nhà qua người quen cho tỷ giá tốt có sao không?', a:'Không nên. Người đó không có giấy phép chuyển tiền, mất thì bạn không đòi lại được. Bạn còn có thể vô tình giúp kẻ xấu che giấu tiền phạm pháp. Hãy dùng ngân hàng hoặc công ty chuyển tiền có giấy phép.', s:'Luật Ngân hàng và Luật Dịch vụ thanh toán Nhật Bản', ai:6},
  {c:'tien', q:'Người yêu quen qua mạng nhờ nhận hàng hộ thì sao?', a:'Bạn nên từ chối. Hàng đó có thể được mua bằng tiền hoặc thẻ của người bị lừa. Nhận rồi gửi tiếp thì bạn có thể bị xem là đồng phạm, dù không biết bên trong có gì.', s:'Bộ luật Hình sự Nhật Bản (tội lừa đảo)', ai:6},
  {c:'tien', q:'Chơi bài ăn tiền qua mạng với bạn bè có sao không?', a:'Không được chơi. Đánh bạc ăn tiền là phạm luật ở Nhật, kể cả lô đề, cá độ online. Thực tập sinh bị phát hiện thì rất dễ bị dừng chương trình và phải về nước.', s:'Bộ luật Hình sự Nhật Bản, Điều 185 (tội đánh bạc)', ai:7},
  {c:'tien', q:'Bị đòi nợ, bị đe dọa thì làm gì?', a:'Bị đe dọa thì gọi 110. Sau đó báo Hiệp hội hoặc Esuhai. Đừng vay nóng để trả nợ, và đừng đưa giấy tờ cho ai giữ.', s:'Luật Hạn chế lãi suất Nhật Bản · Bộ luật Hình sự (tội cưỡng đoạt)', ai:7},
  {c:'ve', q:'Có được về nước tạm thời để làm đám cưới không?', a:'Được, nếu bạn trao đổi trước với Công ty, Hiệp hội và Esuhai để xếp ngày nghỉ. Nếu nhà có người mất hoặc bệnh nặng, bạn báo ngay để mọi người giúp bạn về sớm.', s:'Quy định của chương trình thực tập (tùy Hiệp hội, Công ty)', ai:3},
  {c:'ve', q:'Đi du lịch nước ngoài trong kỳ nghỉ dài được không?', a:'Được, nhưng phải báo trước với Công ty, và mang theo hộ chiếu, thẻ cư trú để vào lại Nhật. Nếu ngày bạn chọn làm ảnh hưởng nhiều đến công việc, Công ty có thể đề nghị bạn nghỉ vào ngày khác.', s:'Luật Tiêu chuẩn lao động, Điều 39 (ngày phép năm)', ai:3},
  {c:'ve', q:'Trước khi về nước cần làm những gì?', a:'Bạn đóng tài khoản ngân hàng, hủy hợp đồng điện thoại, trả hết nợ thẻ tín dụng, thuế cư trú và hóa đơn. Bạn báo chuyển đi ở tòa hành chính, dọn sạch phòng, rồi nộp lại thẻ cư trú ở sân bay. Về nước rồi, bạn nhớ làm thủ tục nhận lại Nenkin trong vòng 2 năm.', s:'Luật Quản lý xuất nhập cảnh (nộp lại thẻ cư trú) · Luật phòng chống chuyển giao tiền do phạm tội', ai:8},
  {c:'the', q:'Các tên viết tắt trong khóa là gì?', a:'KTX là ký túc xá. OTIT là Tổ chức Thực tập kỹ năng quốc tế của Nhật, có đường dây tiếng Việt. DOLAB là Cục Quản lý lao động ngoài nước của Việt Nam. My Number là mã số cá nhân ở Nhật, dùng cho thuế và bảo hiểm. Nenkin là bảo hiểm hưu trí. 1 man là 10.000 yên.', s:'', ai:1},
  {c:'goi', q:'Báo thẳng cho cảnh sát, không qua Công ty, có bị phạt không?', a:'Không. Bị bạo lực, đe dọa hay bị giữ giấy tờ thì bạn gọi thẳng cảnh sát hoặc OTIT, và không ai được làm khó bạn vì đã báo. Chuyện chưa gấp thì bạn báo từng bước, từ người gần mình nhất.', s:'Luật Thực tập kỹ năng, Điều 49 · Luật Ikusei Shuro (quy định tương tự)', ai:6},
  {c:'goi', q:'Đường dây tiếng Việt của OTIT là số nào?', a:'0120-250-168, miễn phí. Thứ Hai đến Thứ Sáu 11:00–19:00, Thứ Bảy 9:00–17:00. Nếu khẩn cấp, bạn nghe hướng dẫn xong thì bấm phím 1.', s:'OTIT (Tổ chức Thực tập kỹ năng quốc tế)', ai:6},
  {c:'goi', q:'Muốn hỏi cảnh sát mà chưa khẩn cấp thì gọi số nào?', a:'Gọi #9110 (đường dây tư vấn của cảnh sát). Khẩn cấp thì gọi 110, cấp cứu và cứu hỏa gọi 119.', s:'Cảnh sát Nhật Bản', ai:6}
];

