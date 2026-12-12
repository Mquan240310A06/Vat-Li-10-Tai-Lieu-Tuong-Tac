/*============================================================================DATA.JS — CƠ SỞ DỮ LIỆU VẬT LÍ 10 NHÓM
    1 (100% NỘI DUNG & LINK WIKIMEDIA)============================================================================*/
    window.PHYSICS_DATA={ /* 1. Danh mục 12 mốc trên mặt số lịch sử .clock (Cơ chế 04) */ clockMilestones: [ { num: "01"
    , year: "585 TCN" , label: "Triết học tự nhiên" , full: "585 TCN — Khởi nguồn Triết học tự nhiên Hy Lạp" }, {
    num: "02" , year: "1589" , label: "Galileo Pisa" , full: "1589 — Galileo Galilei & Thí nghiệm Tháp nghiêng Pisa" },
    { num: "03" , year: "1665" , label: "Grimaldi Sóng" ,
    full: "1665 — Francesco Maria Grimaldi phát hiện nhiễu xạ ánh sáng" }, { num: "04" , year: "1687" ,
    label: "Cơ học Newton" , full: "1687 — Isaac Newton công bố 3 định luật & Vạn vật hấp dẫn" }, { num: "05" ,
    year: "1765" , label: "James Watt" , full: "1765 — James Watt hoàn thiện máy hơi nước & Cách mạng công nghiệp" }, {
    num: "06" , year: "1800" , label: "Pin Volta" , full: "1800 — Alessandro Volta chế tạo cục pin điện hóa đầu tiên" },
    { num: "07" , year: "1820" , label: "Ørsted & Ampère" , full: "1820 — Ørsted và Ampère khám phá tương tác Điện – Từ"
    }, { num: "08" , year: "1831" , label: "Đĩa Faraday" ,
    full: "1831 — Michael Faraday phát hiện cảm ứng điện từ & Đĩa Faraday" }, { num: "09" , year: "1865" ,
    label: "Hệ pt Maxwell" , full: "1865 — James Clerk Maxwell thống nhất Điện – Từ – Ánh sáng" }, { num: "10" ,
    year: "1900" , label: "Lượng tử Planck" , full: "1900 — Max Planck đề xuất thuyết lượng tử năng lượng E = hf" }, {
    num: "11" , year: "1905" , label: "Tương đối Einstein" ,
    full: "1905–1916 — Albert Einstein công bố Thuyết tương đối & E = mc²" }, { num: "12" , year: "TK XXI" ,
    label: "Hố đen & Nano" , full: "Thế kỉ XXI — Vật lí hạt, Laser, Bán dẫn & Hố đen M87" } ], /* 2. Danh sách 6 thẻ
    quạt Nhà bác học tiêu biểu mở đường (.fan — Cơ chế 07) */ fanScientists: [ { id: "galvani-davy" ,
    period: "1737–1829 · Ý & ANH" , name: "Luigi Galvani (1737–1798) & Sir Humphry Davy (1778–1829)" ,
    shortTitle: "Galvani & Humphry Davy" ,
    photo: "https://upload.wikimedia.org/wikipedia/commons/5/51/Luigi_Galvani%2C_oil-painting.jpg" ,
    secondaryPhoto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Sir_Humphry_Davy%2C_Bt_by_Thomas_Phillips.jpg/1280px-Sir_Humphry_Davy%2C_Bt_by_Thomas_Phillips.jpg"
    , summary: "Hai nhà bác học đầu tiên để ý đến dòng điện, đặt nền tảng cho Volta chế tạo pin." ,
    detail: "Luigi Galvani (1737–1798, Ý) và Sir Humphry Davy (1778–1829, Anh) là hai nhà khoa học đầu tiên chú ý tới các hiện tượng của dòng điện và điện hóa, đặt nền tảng trực tiếp để Alessandro Volta chế tạo ra nguồn điện pin đầu tiên."
    }, { id: "volta" , period: "1745–1825 · NĂM 1800" , name: "Alessandro Volta (1745–1825)" ,
    shortTitle: "Alessandro Volta (1800)" ,
    photo: "https://upload.wikimedia.org/wikipedia/commons/5/52/Alessandro_Volta.jpeg" ,
    summary: "Năm 1800 chế tạo cục pin đầu tiên (tấm kẽm & đồng nhúng dung dịch acid sulfuric)." ,
    detail: "Năm 1800, Alessandro Volta chế tạo thành công cục pin đầu tiên trên thế giới — gọi là pin Volta — gồm 1 tấm kẽm và 1 tấm đồng nhúng trong dung dịch acid sulfuric, cung cấp dòng điện một chiều ổn định đầu tiên cho các thí nghiệm vật lí."
    }, { id: "oersted" , period: "1777–1851 · ĐAN MẠCH" , name: "Hans Christian Ørsted (1777–1851, Đan Mạch)" ,
    shortTitle: "H. C. Ørsted (1777–1851)" ,
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/C.A._Jensen_-_Portrait_of_the_Physicist_Hans_Christian_%C3%98rsted_-_KMS8176_-_Statens_Museum_for_Kunst.jpg/960px-C.A._Jensen_-_Portrait_of_the_Physicist_Hans_Christian_%C3%98rsted_-_KMS8176_-_Statens_Museum_for_Kunst.jpg"
    , summary: "Người có công đầu tìm ra mối liên hệ giữa điện và từ khi thấy dòng điện làm lệch kim nam châm." ,
    detail: "Hans Christian Ørsted (1777–1851, Đan Mạch) là người có công đầu phát hiện ra hiện tượng điện từ (1820) khi quan sát thấy dòng điện chạy qua dây dẫn làm quay kim nam châm đặt gần đó, chấm dứt quan niệm coi điện và từ là hai hiện tượng tách biệt."
    }, { id: "ampere" , period: "1775–1836 · PHÁP" , name: "André-Marie Ampère (1775–1836, Pháp)" ,
    shortTitle: "A.-M. Ampère (1775–1836)" ,
    photo: "https://upload.wikimedia.org/wikipedia/commons/c/c0/Ampere_Andre_1825.jpg" ,
    summary: "Cùng Ørsted có công đầu tìm ra hiện tượng điện từ; người phát biểu Định luật Ampère." ,
    detail: "André-Marie Ampère (1775–1836, Pháp) đã định lượng hóa lực tương tác giữa các dòng điện, phát biểu Định luật Ampère nổi tiếng và xây dựng nền móng toán học vững chắc cho điện động lực học cổ điển."
    }, { id: "grimaldi" , period: "1618–1663 · CÔNG BỐ 1665" , name: "Francesco Maria Grimaldi (1618–1663, Ý)" ,
    shortTitle: "F. M. Grimaldi (1665)" ,
    photo: "https://upload.wikimedia.org/wikipedia/commons/c/ca/Francesco_Maria_Grimaldi.jpg" ,
    summary: "Mô tả sự nhiễu xạ ánh sáng trắng (1665) — xác nhận sớm nhất ánh sáng có dạng sóng." ,
    detail: "Nhà toán học, thiên văn học và thầy tu người Ý. Trong tác phẩm 'Physicomathesis de lumine, coloribus, et iride, aliisque annexis' (xuất bản năm 1665), ông mô tả sự nhiễu xạ của ánh sáng trắng và kết luận ánh sáng chuyển động dưới dạng sóng — sự xác nhận sớm nhất về bản chất sóng của ánh sáng."
    }, { id: "maxwell" , period: "1831–1879 · SCOTLAND" , name: "James Clerk Maxwell (1831–1879, Scotland)" ,
    shortTitle: "J. C. Maxwell (1831–1879)" ,
    photo: "https://upload.wikimedia.org/wikipedia/commons/b/b0/James-Clerk-Maxwell-1831-1879.jpg" ,
    summary: "4 phương trình Maxwell nối liền điện – từ – ánh sáng (lần thống nhất vĩ đại thứ hai sau Newton)." ,
    detail: "James Clerk Maxwell thiết lập lí thuyết cổ điển về bức xạ điện từ, chứng minh điện học, từ học và ánh sáng đều là biểu hiện của cùng một trường điện từ. Hệ 4 phương trình Maxwell được tôn vinh là 'lần thống nhất vĩ đại thứ hai trong vật lí' sau Isaac Newton."
    } ], /* 3. Danh sách 26 thuật ngữ Vật lí trên cặp mặt số .gauge (Cơ chế 08) */ gaugeTerms: [ "585 TCN TRIẾT HỌC"
    , "ARISTOTLE" , "THÁP PISA 1589" , "GALILEO GALILEI" , "THỰC NGHIỆM" , "NHIỄU XẠ 1665" , "GRIMALDI" , "NEWTON 1687"
    , "VẠN VẬT HẤP DẪN" , "CƠ HỌC CỔ ĐIỂN" , "JAMES WATT 1765" , "NHIỆT ĐỘNG LỰC" , "PIN VOLTA 1800" , "ØRSTED 1820"
    , "ĐỊNH LUẬT AMPÈRE" , "FARADAY 1831" , "CẢM ỨNG ĐIỆN TỪ" , "ĐĨA FARADAY" , "MAXWELL 1865" , "SÓNG ĐIỆN TỪ"
    , "TAI BIẾN CỰC TÍM" , "PLANCK 1900 E=hf" , "EINSTEIN 1905" , "TƯƠNG ĐỐI E=mc²" , "VẬT LÍ NANO & LASER"
    , "HỐ ĐEN M87*" ], /* 4. 6 Hình thái đa giác của .gauge__shape (sẽ được lấy mẫu đều 72 đỉnh vào Float32Array) */
    gaugeModels: [ { name: "01 · NGUYÊN TỬ TRÒN (QUỸ ĐẠO CỔ ĐIỂN)" , type: "circle" }, {
    name: "02 · THÁP RƠI TỰ DO PISA (TRỤC ĐỨNG g = 9.81 m/s²)" , type: "tower" }, {
    name: "03 · SÓNG ĐIỆN TỪ MAXWELL (GIAO THOA NGANG)" , type: "waveCross" }, {
    name: "04 · LĂNG KÍNH TÁN SẮC & NHIỄU XẠ QUANG HỌC" , type: "prism" }, { name: "05 · CHÂN TRỜI SỰ KIỆN HỐ ĐEN M87*"
    , type: "blackHole" }, { name: "06 · KHỐI KHÔNG–THỜI GIAN TƯƠNG ĐỐI EINSTEIN" , type: "relativityCube" } ], /* 5. 4
    Câu Tự Kiểm Tra Nhận Thức (đối chiếu chuẩn MT1 – MT3) */ selfCheckQuestions: [ { id: "sc1" ,
    question: "Câu 1 (MT1): Cuộc cách mạng thực nghiệm do Galileo Galilei khởi xướng ở thế kỉ XVII đã thay đổi phương pháp tìm hiểu tự nhiên như thế nào so với thời Aristotle?"
    , options: [ { val: "a" , text: "Chỉ dùng suy luận triết học thuần túy, không cần đo đạc." }, { val: "b" ,
    text: "Dùng thí nghiệm có kiểm soát và phép đo định lượng để kiểm chứng giả thuyết thay vì chỉ tin vào quan sát trực quan chủ quan."
    }, { val: "c" , text: "Bác bỏ hoàn toàn toán học trong nghiên cứu vật lí." } ], correct: "b" ,
    hint: "Gợi ý (Mục 1.2): Trước TK XVII, các nhà triết học chỉ quan sát trực quan và suy luận chủ quan ('vật nặng rơi nhanh hơn'). Galileo đã dùng thí nghiệm Tháp nghiêng Pisa để kiểm chứng thực nghiệm."
    ,
    explanation: "Chính xác! Galileo Galilei là cha đẻ của phương pháp thực nghiệm: mọi lí thuyết đều phải được kiểm chứng bằng thí nghiệm đo đạc khách quan."
    }, { id: "sc2" ,
    question: "Câu 2 (MT2): Đâu là đối tượng nghiên cứu chính và 4 nhánh trụ cột của Hệ thống Vật lí Cổ điển?" ,
    options: [ { val: "a" ,
    text: "Các vật thể vĩ mô chuyển động với vận tốc rất nhỏ so với tốc độ ánh sáng (v ≪ c); gồm Cơ học, Âm học, Quang học, Nhiệt động lực học & Điện từ học."
    }, { val: "b" , text: "Chỉ nghiên cứu các hạt quark và hố đen vũ trụ ở vận tốc bằng tốc độ ánh sáng." }, { val: "c"
    , text: "Chỉ gồm duy nhất nhánh Cơ học của Aristotle." } ], correct: "a" ,
    hint: "Gợi ý (Mục 3.2): Xem lại phần Hệ thống Vật lí Cổ điển bên cạnh thẻ Isaac Newton." ,
    explanation: "Chính xác! Vật lí cổ điển nghiên cứu các vật thể vĩ mô (v ≪ c) với 4 trụ cột: Cơ học, Âm học, Quang học, Nhiệt động lực học & Điện từ học."
    }, { id: "sc3" ,
    question: "Câu 3 (MT2): Phát minh nào năm 1831 của Michael Faraday đã đặt nền móng trực tiếp cho máy phát điện và mạng lưới điện năng toàn cầu?"
    , options: [ { val: "a" , text: "Máy hơi nước đốt than đá." }, { val: "b" ,
    text: "Hiện tượng cảm ứng điện từ và Đĩa Faraday (máy phát điện đầu tiên tạo ra suất điện động từ từ thông biến thiên)."
    }, { val: "c" , text: "Kính thiên văn phản xạ." } ], correct: "b" ,
    hint: "Gợi ý (Mục 2.3): Xem lại Gương sáng khoa học Michael Faraday và Trạm thực hành số 2." ,
    explanation: "Chính xác! Năm 1831, Michael Faraday tìm ra hiện tượng cảm ứng điện từ và chế tạo Đĩa Faraday — máy phát điện đầu tiên của nhân loại."
    }, { id: "sc4" ,
    question: "Câu 4 (MT3): Sự kiện nào đánh dấu sự kết thúc của 'khủng hoảng vùng tử ngoại' cuối thế kỉ XIX và mở đường cho Vật lí Hiện đại?"
    , options: [ { val: "a" ,
    text: "Năm 1900, Max Planck đề xuất thuyết lượng tử năng lượng (E = hf), kết hợp cùng Thuyết tương đối của Albert Einstein (1905–1916)."
    }, { val: "b" , text: "Năm 1800, Alessandro Volta chế tạo pin kẽm – đồng." }, { val: "c" ,
    text: "Năm 1665, Grimaldi quan sát nhiễu xạ ánh sáng." } ], correct: "a" ,
    hint: "Gợi ý (Mục 4.1): Xem lại cửa sổ Khủng hoảng Vật lí Cổ điển và Trạm thực hành 03 về bức xạ vật đen." ,
    explanation: "Chính xác! Thuyết lượng tử năng lượng của Max Planck (1900) đã giải quyết trọn vẹn tai biến cực tím, cùng với Thuyết tương đối của Einstein khai sinh nền Vật lí Hiện đại."
    } ], /* 6. 3 Câu Quiz Nhanh (kèm Quiz 3 Nhận diện ảnh chân dung Michael Faraday) */ quickQuizzes: [ { id: "qz1" ,
    type: "text" , question: "QUIZ 01: Ai là người đã tìm ra định luật bảo toàn động lượng?" , options: [ { val: "A" ,
    text: "A. Stefan" }, { val: "B" , text: "B. Huygens" }, { val: "C" , text: "C. Planck" }, { val: "D" ,
    text: "D. Dalton" } ], correct: "B" ,
    hint: "Gợi ý: Nhà vật lí, toán học người Hà Lan thế kỉ XVII nghiên cứu va chạm các quả cầu (không phải Planck hay Dalton)."
    , explanation: "Đáp án đúng là B. Christiaan Huygens (cùng với các nghiên cứu về va chạm đàn hồi thế kỉ XVII)." }, {
    id: "qz2" , type: "text" ,
    question: "QUIZ 02: Vào cuối thế kỉ XIX, ai là người đã phát minh ra phương pháp truyền sóng vô tuyến?" , options: [
    { val: "A" , text: "A. Drake" }, { val: "B" , text: "B. Gagarin" }, { val: "C" , text: "C. Wade" }, { val: "D" ,
    text: "D. Popov" } ], correct: "D" ,
    hint: "Gợi ý: Nhà vật lí người Nga đã trình diễn máy thu phát sóng điện từ vô tuyến vào năm 1895." ,
    explanation: "Đáp án đúng là D. Alexander Stepanovich Popov — người tiên phong phát minh phương pháp truyền sóng vô tuyến cuối thế kỉ XIX."
    }, { id: "qz3" , type: "portrait" ,
    question: "QUIZ 03 (NHẬN DIỆN CHÂN DUNG): Trong 4 bức chân dung nhà khoa học dưới đây, ai là Michael Faraday (1791–1867)?"
    , options: [ { val: "A" , label: "A. Chân dung 01" , scientist: "Isaac Newton" ,
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Portrait_of_Sir_Isaac_Newton%2C_1689_%28brightened%29.jpg/1280px-Portrait_of_Sir_Isaac_Newton%2C_1689_%28brightened%29.jpg"
    }, { val: "B" , label: "B. Chân dung 02" , scientist: "Nikola Tesla" ,
    img: "https://upload.wikimedia.org/wikipedia/commons/7/79/Tesla_circa_1890.jpeg" }, { val: "C" ,
    label: "C. Chân dung 03" , scientist: "Michael Faraday" ,
    img: "https://upload.wikimedia.org/wikipedia/commons/8/88/M_Faraday_Th_Phillips_oil_1842.jpg" }, { val: "D" ,
    label: "D. Chân dung 04" , scientist: "James Clerk Maxwell" ,
    img: "https://upload.wikimedia.org/wikipedia/commons/b/b0/James-Clerk-Maxwell-1831-1879.jpg" } ], correct: "C" ,
    hint: "Gợi ý: Quan sát kỹ bức tranh sơn dầu năm 1842 của họa sĩ Thomas Phillips vẽ nhà bác học người Anh phát minh ra cảm ứng điện từ (Chân dung A là Newton, B là Tesla, D là Maxwell)."
    ,
    explanation: "Đáp án đúng là C! Đây là bức chân dung sơn dầu nổi tiếng vẽ Michael Faraday năm 1842 bởi Thomas Phillips."
    } ], /* 7. Danh mục 21 thiết kế thẻ công thức thả rơi trong Matter.js (.field — Cơ chế 09) */ matterCatalog: [ {
    shape: "rect" , w: 136, h: 52, tag: "EINSTEIN 1905" , formula: "E = mc²" }, { shape: "rect" , w: 132, h: 52,
    tag: "NEWTON 1687" , formula: "F = m·a" }, { shape: "circle" , r: 44, tag: "PLANCK 1900" , formula: "E = h·f" }, {
    shape: "rect" , w: 146, h: 52, tag: "GALILEI 1589" , formula: "g = 9.81 m/s²" }, { shape: "rect" , w: 152, h: 52,
    tag: "FARADAY 1831" , formula: "e_c = -dΦ/dt" }, { shape: "hex" , r: 48, tag: "WIEN 1893" , formula: "λ_max·T = b"
    }, { shape: "circle" , r: 46, tag: "ÁNH SÁNG" , formula: "c = 3×10⁸ m/s" }, { shape: "rect" , w: 154, h: 52,
    tag: "MAXWELL I" , formula: "∇·E = ρ/ε₀" }, { shape: "rect" , w: 154, h: 52, tag: "MAXWELL II" , formula: "∇·B = 0"
    }, { shape: "rect" , w: 162, h: 52, tag: "MAXWELL III" , formula: "∇×E = -∂B/∂t" }, { shape: "hex" , r: 48,
    tag: "HẤP DẪN" , formula: "F = G·m₁m₂/r²" }, { shape: "rect" , w: 142, h: 50, tag: "PISA 1589" ,
    formula: "h = ½·g·t²" }, { shape: "circle" , r: 44, tag: "VOLTA 1800" , formula: "Zn / H₂SO₄ / Cu" }, {
    shape: "rect" , w: 144, h: 50, tag: "WATT 1765" , formula: "ΔU = Q + A" }, { shape: "hex" , r: 46,
    tag: "AMPÈRE 1820" , formula: "∮B·dl = μ₀I" }, { shape: "rect" , w: 148, h: 50, tag: "GRIMALDI 1665" ,
    formula: "d·sinθ = k·λ" }, { shape: "circle" , r: 45, tag: "HUYGENS" , formula: "p = m·v = const" }, { shape: "rect"
    , w: 146, h: 50, tag: "POPOV 1895" , formula: "f = 1/(2π√LC)" }, { shape: "hex" , r: 47, tag: "ĐĨA FARADAY" ,
    formula: "E = ½·B·ω·R²" }, { shape: "rect" , w: 148, h: 50, tag: "LƯỢNG TỬ" , formula: "h = 6.626×10⁻³⁴" }, {
    shape: "circle" , r: 46, tag: "HỐ ĐEN M87*" , formula: "R_s = 2GM/c²" } ], /* 8. 18 Thẻ Ghi Chú Giảng Viên & Lời Dẫn
    Thuyết Trình (Notes Mode — Cơ chế 10) */ notesList: [ { anchor: "#anchor-intro-card" , side: "left" , dx: -235, dy:
    10, w: 220,
    text: "Lời dẫn mở đầu (Minh Quân): Chào cô và các bạn! Nhóm 1 xin mở đầu bằng bức chân dung Galileo Galilei — người đã đưa Vật lí thoát khỏi suy luận chủ quan."
    }, { anchor: "#anchor-ball-clock" , side: "right" , dx: 80, dy: -4, w: 215,
    text: "Kỹ thuật vật lí: Đồng hồ quỹ đạo chạy đúng múi giờ Việt Nam (UTC+7). Ba hạt giờ, phút, giây tự động tính hình học né va chạm hướng tâm."
    }, { anchor: "#anchor-flank-left" , side: "down" , dx: 0, dy: 132, w: 205,
    text: "Mốc 585 TCN: Các nhà triết học tự nhiên Hy Lạp bắt đầu giải thích tự nhiên không dựa vào thần thoại, nhưng thiếu thực nghiệm kiểm chứng."
    }, { anchor: "#anchor-flank-right" , side: "down" , dx: -40, dy: 132, w: 205,
    text: "Kỷ luật Typography Thụy Sĩ: Tiêu đề phụ xoay trục -90° giúp tạo nhịp điệu kiến trúc bảo tàng mà không làm ảnh hưởng văn bản đọc dài."
    }, { anchor: "#anchor-wide-stages" , side: "up" , dx: 20, dy: -78, w: 260,
    text: "Lời dẫn (Tuấn Minh): Hãy chú ý 3 giai đoạn lớn của Vật lí học và 3 mục tiêu bài học (MT1, MT2, MT3). Băng chữ bên phải tăng tốc theo chính tốc độ cuộn chuột!"
    }, { anchor: "#historyClock" , side: "right" , dx: 530, dy: 140, w: 230,
    text: "Mặt số Biên niên sử: Khi kim đồng hồ quét từ mốc 01 (585 TCN) tới mốc 12 (TK XXI), 3 vòng tròn đồng tâm sẽ bung ra từ đúng tâm mặt số để chuyển chương."
    }, { anchor: "#anchor-trio-tile" , side: "up" , dx: 0, dy: -84, w: 245,
    text: "Morph bo góc đối nghịch: Khi cuộn qua hàng này, khối Cơ học Newton duỗi vuông góc (79px → 0) trong khi khối Nhiệt học James Watt bo tròn ngược lại (0 → 79px)."
    }, { anchor: "#anchor-faraday-bio" , side: "up" , dx: 40, dy: -75, w: 250,
    text: "Điểm nhấn nhân văn: Michael Faraday xuất thân nghèo khó, phải nghỉ học đi đóng sách, nhưng nhờ tự học phi thường đã mở ra kỉ nguyên điện năng (1831)."
    }, { anchor: "#anchor-faraday-lab" , side: "up" , dx: 40, dy: -75, w: 255,
    text: "Trạm thực hành 02: Mời các bạn kéo thử thanh trượt RPM của Đĩa đồng Faraday (1831–1832) để thấy từ thông biến thiên sinh ra suất điện động cảm ứng."
    }, { anchor: "#anchor-pisa-lab" , side: "left" , dx: -150, dy: 30, w: 220,
    text: "Trạm thực hành 01 (Tháp Pisa): Nếu không loại bỏ sức cản không khí, nhận định của Aristotle đã đánh lừa trực giác con người suốt gần 2000 năm!"
    }, { anchor: "#deckCard" , side: "left" , dx: -175, dy: 20, w: 210,
    text: "Cơ chế Spatial Continuity: Bức tranh toàn màn hình Isaac Newton vừa thu nhỏ lọt khít từng pixel vào đúng ô số 3 của khay thẻ trượt .deck__reel."
    }, { anchor: "#anchor-newton-apple" , side: "up" , dx: 30, dy: -76, w: 265,
    text: "Tư liệu lịch sử: Câu chuyện quả táo Newton được cháu gái Catherine Barton kể cho Voltaire và ghi lại trong 'Essay on Epic Poetry' năm 1727."
    }, { anchor: "#scientistFan" , side: "up" , dx: 120, dy: -68, w: 250,
    text: "Quạt 6 nhà bác học: Xoay phẳng 2D (0° rotateY) quanh trục kính mờ để chữ tiếng Việt luôn sắc nét 100%. Bấm vào từng thẻ để đọc hồ sơ Galvani, Volta, Grimaldi..."
    }, { anchor: "#anchor-crisis-win" , side: "left" , dx: -180, dy: 35, w: 215,
    text: "Khủng hoảng cuối TK XIX: 'Tai biến cực tím' làm sụp đổ niềm tin tuyệt đối vào cơ học cổ điển, buộc Max Planck (1900) phải đưa ra thuyết lượng tử E = hf."
    }, { anchor: "#anchor-vee-triangle" , side: "right" , dx: 540, dy: 80, w: 225,
    text: "Hạt lượng tử .pip: Từ mũi nhọn dưới đáy tam giác này, hạt .pip tách ra và bay dọc đường cong Spline 20 điểm xuyên qua khe cặp mặt số bên dưới."
    }, { anchor: "#anchor-gauge-morph" , side: "up" , dx: 0, dy: -82, w: 255,
    text: "Đa giác 72 đỉnh (Float32Array): Biến hình mượt qua 6 mô hình vật lí từ Nguyên tử tròn → Tháp Pisa → Sóng điện từ → Lăng kính → Hố đen → Không-thời gian."
    }, { anchor: "#anchor-spacetime" , side: "up" , dx: 0, dy: -76, w: 240,
    text: "Tương tác trường hấp dẫn & từ trường: Rê chuột qua tiêu đề lớn 92px để đẩy từng chữ cái như từ trường, hoặc rê vào lưới đen để bẻ cong không-thời gian."
    }, { anchor: "#matterField" , side: "up" , dx: 20, dy: -68, w: 280,
    text: "Mẹo trình chiếu: Bấm chuột vào vùng lưới kỹ thuật để thả rơi 21 công thức vật lí. Cuộn chuột thật nhanh để kích hoạt phản trọng lực (gravity.y = -0.2)!"
    } ] };
