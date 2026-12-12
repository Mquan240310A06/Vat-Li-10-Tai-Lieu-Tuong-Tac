/* ============================================================================
 * TỆP 3: data.js — CƠ SỞ DỮ LIỆU BIÊN TẬP & VẬT LÍ HỌC (VẬT LÍ 10 — NHÓM 1)
 * Chuyên đề Bài 1: Sơ lược về sự phát triển của Vật lí học
 * Tương thích 100% giao thức file:// và GitHub Pages (Không dùng ES Module)
 * ============================================================================ */

(function (global) {
  "use strict";

  var IMAGES = {
    galileo:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Galileo_Galilei_%281564-1642%29_RMG_BHC2700.tiff/lossy-page1-1280px-Galileo_Galilei_%281564-1642%29_RMG_BHC2700.tiff.jpg",
    pisa:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Italy_-_Pisa_-_Leaning_Tower.jpg/1280px-Italy_-_Pisa_-_Leaning_Tower.jpg",
    aristotle:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Aristotle_Altemps_Inv8575.jpg/1280px-Aristotle_Altemps_Inv8575.jpg",
    newton:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Portrait_of_Sir_Isaac_Newton%2C_1689_%28brightened%29.jpg/1280px-Portrait_of_Sir_Isaac_Newton%2C_1689_%28brightened%29.jpg",
    watt:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Watt_James_von_Breda.jpg/1280px-Watt_James_von_Breda.jpg",
    faradaySitting:
      "https://upload.wikimedia.org/wikipedia/commons/7/7e/Michael_Faraday_sitting_crop.jpg",
    faraday1842:
      "https://upload.wikimedia.org/wikipedia/commons/8/88/M_Faraday_Th_Phillips_oil_1842.jpg",
    faradayDisk:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Faraday_disk_generator.jpg/1280px-Faraday_disk_generator.jpg",
    galvani:
      "https://upload.wikimedia.org/wikipedia/commons/5/51/Luigi_Galvani%2C_oil-painting.jpg",
    davy:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Sir_Humphry_Davy%2C_Bt_by_Thomas_Phillips.jpg/1280px-Sir_Humphry_Davy%2C_Bt_by_Thomas_Phillips.jpg",
    volta:
      "https://upload.wikimedia.org/wikipedia/commons/5/52/Alessandro_Volta.jpeg",
    oersted:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/C.A._Jensen_-_Portrait_of_the_Physicist_Hans_Christian_%C3%98rsted_-_KMS8176_-_Statens_Museum_for_Kunst.jpg/960px-C.A._Jensen_-_Portrait_of_the_Physicist_Hans_Christian_%C3%98rsted_-_KMS8176_-_Statens_Museum_for_Kunst.jpg",
    ampere:
      "https://upload.wikimedia.org/wikipedia/commons/c/c0/Ampere_Andre_1825.jpg",
    grimaldi:
      "https://upload.wikimedia.org/wikipedia/commons/c/ca/Francesco_Maria_Grimaldi.jpg",
    maxwell:
      "https://upload.wikimedia.org/wikipedia/commons/b/b0/James-Clerk-Maxwell-1831-1879.jpg",
    planck:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Max_Planck_%281858-1947%29.jpg/1280px-Max_Planck_%281858-1947%29.jpg",
    einstein:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Albert_Einstein_Head_cleaned.jpg/1280px-Albert_Einstein_Head_cleaned.jpg",
    blackHoleM87:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Black_hole_-_Messier_87_crop_max_res.jpg/1280px-Black_hole_-_Messier_87_crop_max_res.jpg",
    tesla:
      "https://upload.wikimedia.org/wikipedia/commons/7/79/Tesla_circa_1890.jpeg"
  };

  global.PHYSICS_DATA = {
    meta: {
      code: "VL10-CĐ1-B01",
      subject: "VẬT LÍ 10 — CHUYÊN ĐỀ HỌC TẬP",
      lesson: "Bài 1: Sơ lược về sự phát triển của Vật lí học",
      groupName: "NHÓM 1",
      edition: "ẤN BẢN TƯƠNG TÁC HỌC THUẬT // 2025–2026",
      timezone: "Asia/Ho_Chi_Minh",
      greeting:
        "Xin chào thầy cô và các bạn! Nhóm 1 xin trân trọng giới thiệu hành trình hơn 26 thế kỉ của tư duy Vật lí học — từ những suy luận triết học tự nhiên cổ đại bên bờ Địa Trung Hải, qua cuộc cách mạng thực nghiệm của Galileo tại Tháp nghiêng Pisa, hệ thống Cơ học cổ điển của Newton, Điện từ học Faraday – Maxwell, cho đến cuộc khủng hoảng vùng tử ngoại mở ra kỉ nguyên Lượng tử và Thuyết tương đối hiện đại."
    },

    team: {
      presentersLabel: "Thuyết trình chính",
      presenters: ["Phan Nguyễn Minh Quân", "Vũ Nguyễn Tuấn Minh"],
      members: [
        {
          id: "01",
          name: "Nguyễn Trần Đăng Quang",
          role: "Editor + Team leader",
          roleVi: "Trưởng nhóm & Biên tập nội dung – thiết kế"
        },
        {
          id: "02",
          name: "Phan Nguyễn Minh Quân",
          role: "Presenter + Data collector",
          roleVi: "Thuyết trình & Thu thập dữ liệu lịch sử Vật lí"
        },
        {
          id: "03",
          name: "Nguyễn Phú Quang",
          role: "Data collector",
          roleVi: "Thu thập dữ liệu & Đối chiếu tư liệu khoa học"
        },
        {
          id: "04",
          name: "Vũ Nguyễn Tuấn Minh",
          role: "Presenter + Data collector",
          roleVi: "Thuyết trình & Biên soạn câu hỏi – thực hành"
        }
      ]
    },

    axes: [
      { index: "01", code: "TRỤC 1.1", title: "Khởi nguồn & Vật lí Thực nghiệm", period: "585 TCN – TK XVII", target: "#sec-origins" },
      { index: "02", code: "TRỤC 1.2", title: "Tháp Pisa & Điện từ học Faraday", period: "1564 – 1831", target: "#sec-experiment" },
      { index: "03", code: "TRỤC 1.3", title: "Cơ học Newton & Vật lí Cổ điển", period: "TK XVII – TK XIX", target: "#sec-classical" },
      { index: "04", code: "TRỤC 1.4", title: "Khủng hoảng Tử ngoại & Vật lí Hiện đại", period: "1900 – NAY", target: "#sec-modern" },
      { index: "05", code: "TRỤC 1.5", title: "Kiểm tra Nhận thức & Sân chơi Công thức", period: "TƯƠNG TÁC", target: "#sec-check" }
    ],

    images: IMAGES,

    clockMilestones: [
      {
        slot: 12,
        angle: 0,
        year: "585 TCN",
        shortYear: "585 TCN",
        tag: "KHỞI NGUỒN HY LẠP",
        scientist: "Thales & Pythagoras",
        title: "Triết học Tự nhiên & Toán học hóa",
        detail:
          "Thales dự đoán nhật thực năm 585 TCN; Pythagoras tìm ra mối liên hệ toán học giữa chiều dài dây đàn và cao độ âm thanh, mở đầu truyền thống tìm kiếm quy luật tự nhiên không dựa vào thần thoại.",
        formula: "Phương pháp: Quan sát trực quan & Tỉ số hình học"
      },
      {
        slot: 1,
        angle: 30,
        year: "350 TCN",
        shortYear: "350 TCN",
        tag: "SUY LUẬN CHỦ QUAN",
        scientist: "Aristotle (384–322 TCN)",
        title: "Vật lí học Aristotle & Giới hạn của trực giác",
        detail:
          "Aristotle xây dựng hệ thống triết học tự nhiên đồ sộ dựa trên quan sát thường ngày nhưng không kiểm chứng bằng thí nghiệm. Ông cho rằng vật nặng rơi nhanh hơn vật nhẹ tỉ lệ thuận với trọng lượng — một định kiến thống trị gần 2000 năm.",
        formula: "Quan niệm cũ (sai): v ~ P / R"
      },
      {
        slot: 2,
        angle: 60,
        year: "1589–1592",
        shortYear: "1589",
        tag: "CÁCH MẠNG THỰC NGHIỆM",
        scientist: "Galileo Galilei (1564–1642)",
        title: "Thí nghiệm Tháp nghiêng Pisa & Mặt phẳng nghiêng",
        detail:
          "Galileo thả các quả cầu có khối lượng khác nhau tại Tháp nghiêng Pisa và đo thời gian lăn trên máng nghiêng, chứng minh khi bỏ qua sức cản không khí, mọi vật tại cùng một nơi đều rơi tự do với cùng gia tốc g ≈ 9.81 m/s².",
        formula: "s = ½·g·t²  (g ≈ 9.81 m/s²)"
      },
      {
        slot: 3,
        angle: 90,
        year: "1609",
        shortYear: "1609",
        tag: "KỈ NGUYÊN VŨ TRỤ",
        scientist: "Galileo Galilei",
        title: "Chế tạo Kính thiên văn khúc xạ",
        detail:
          "Galileo tự cải tiến và chế tạo kính thiên văn có độ phóng đại tới 30 lần, lần đầu tiên quan sát các ngọn núi trên Mặt Trăng, 4 vệ tinh lớn của Sao Mộc và các pha của Sao Kim — củng cố thuyết Nhật tâm Copernicus.",
        formula: "Độ phóng đại quang học: G = f₁ / f₂"
      },
      {
        slot: 4,
        angle: 120,
        year: "1665–1678",
        shortYear: "1665",
        tag: "QUANG HỌC SÓNG",
        scientist: "F. M. Grimaldi & C. Huygens",
        title: "Hiện tượng Nhiễu xạ & Lí thuyết Sóng ánh sáng",
        detail:
          "Grimaldi phát hiện ánh sáng bị lệch khỏi phương truyền thẳng khi đi qua khe hẹp và đặt tên là 'nhiễu xạ' (1665). Tiếp đó Christiaan Huygens đề xuất nguyên lí truyền sóng ánh sáng (1678).",
        formula: "sin θ = m·λ / a  //  Nguyên lí Huygens"
      },
      {
        slot: 5,
        angle: 150,
        year: "1687",
        shortYear: "1687",
        tag: "CƠ HỌC CỔ ĐIỂN",
        scientist: "Sir Isaac Newton (1643–1727)",
        title: "Công bố bộ sách Principia Mathematica",
        detail:
          "Newton hệ thống hóa 3 định luật chuyển động và Định luật vạn vật hấp dẫn, chứng minh cùng một quy luật vật lí chi phối cả quả táo rơi trên mặt đất lẫn quỹ đạo của các hành tinh quanh Mặt Trời.",
        formula: "F = m·a  //  F_hd = G·(m₁m₂)/r²"
      },
      {
        slot: 6,
        angle: 180,
        year: "1765",
        shortYear: "1765",
        tag: "NHIỆT ĐỘNG LỰC HỌC",
        scientist: "James Watt (1736–1819)",
        title: "Cải tiến Máy hơi nước & Cách mạng Công nghiệp",
        detail:
          "Nghiên cứu về sự dãn nở vì nhiệt và biến đổi nhiệt năng thành cơ năng giúp James Watt cải tiến thành công máy hơi nước năm 1765 với bình ngưng riêng biệt, thúc đẩy Nhiệt động lực học và Cách mạng Công nghiệp lần I.",
        formula: "ΔU = Q + A  //  H = A / Q₁"
      },
      {
        slot: 7,
        angle: 210,
        year: "1780–1800",
        shortYear: "1800",
        tag: "NGUỒN ĐIỆN MỘT CHIỀU",
        scientist: "L. Galvani, H. Davy & A. Volta",
        title: "Điện sinh học, Điện phân & Pin Volta",
        detail:
          "Từ thí nghiệm đùi ếch của Galvani, Alessandro Volta chế tạo thành công cột pin Volta năm 1800, cung cấp dòng điện không đổi cho các nghiên cứu điện hóa của Humphry Davy.",
        formula: "U = E - I·r  (Đơn vị Volt — V)"
      },
      {
        slot: 8,
        angle: 240,
        year: "1820–1831",
        shortYear: "1831",
        tag: "ĐIỆN TỪ HỌC",
        scientist: "Ørsted, Ampère & Michael Faraday",
        title: "Từ tác dụng từ của dòng điện đến Cảm ứng điện từ",
        detail:
          "Năm 1820 Ørsted phát hiện dòng điện sinh ra từ trường và Ampère thiết lập định luật tương tác dòng điện. Năm 1831 Michael Faraday tìm ra hiện tượng cảm ứng điện từ và chế tạo đĩa phát điện Faraday.",
        formula: "e_c = -dΦ/dt  //  E_c = ½·B·ω·R²"
      },
      {
        slot: 9,
        angle: 270,
        year: "1865",
        shortYear: "1865",
        tag: "THỐNG NHẤT ĐIỆN – TỪ – QUANG",
        scientist: "James Clerk Maxwell (1831–1879)",
        title: "Hệ phương trình Maxwell & Sóng điện từ",
        detail:
          "Maxwell đúc kết toàn bộ các định luật điện và từ thành 4 phương trình vi phân, tiên đoán sự tồn tại của sóng điện từ truyền trong chân không với vận tốc ánh sáng c ≈ 3×10⁸ m/s.",
        formula: "∇ × E = -∂B/∂t  //  c = 1/√(ε₀μ₀)"
      },
      {
        slot: 10,
        angle: 300,
        year: "1900",
        shortYear: "1900",
        tag: "KHAI SINH VẬT LÍ LƯỢNG TỬ",
        scientist: "Max Planck (1858–1947)",
        title: "Giải quyết Khủng hoảng vùng tử ngoại",
        detail:
          "Trước sự thất bại của Vật lí cổ điển khi tính năng lượng bức xạ vật đen ở bước sóng ngắn (tai biến cực tím), Planck nêu giả thuyết năng lượng bức xạ phát ra hay hấp thụ theo từng lượng gián đoạn ε = h·f.",
        formula: "ε = h·f  (h = 6.626 × 10⁻³⁴ J·s)"
      },
      {
        slot: 11,
        angle: 330,
        year: "1905–2019",
        shortYear: "1905+",
        tag: "THUYẾT TƯƠNG ĐỐI & VŨ TRỤ HỌC",
        scientist: "Albert Einstein & Dự án EHT",
        title: "Không-Thời gian cong, Sóng hấp dẫn & Hố đen M87*",
        detail:
          "Einstein công bố Thuyết tương đối hẹp (1905, E = mc²), giải thích hiệu ứng quang điện và Thuyết tương đối rộng (1915). Hơn một thế kỉ sau, nhân loại thu được sóng hấp dẫn (2015) và chụp ảnh trực tiếp Hố đen M87* (2019).",
        formula: "E = m·c²  //  G_μν = (8πG/c⁴)·T_μν"
      }
    ],

    fanCards: [
      {
        id: "fan-01",
        index: "01",
        angleDeg: -37.5,
        era: "1780 – 1807",
        name: "Luigi Galvani & Sir Humphry Davy",
        field: "Điện sinh học & Điện hóa học",
        portrait: IMAGES.galvani,
        secondaryPortrait: IMAGES.davy,
        formula: "m = (1/F)·(A/n)·I·t",
        shortSummary: "Từ thí nghiệm đùi ếch co giật đến điện phân hóa học & đèn hồ quang.",
        fullDetail:
          "Năm 1780, bác sĩ và nhà vật lí người Ý Luigi Galvani phát hiện cơ đùi ếch co giật khi chạm vào hai kim loại khác nhau, mở ra khái niệm 'điện sinh học'. Đầu thế kỉ XIX, tại Viện Hoàng gia Anh, Sir Humphry Davy dùng nguồn pin điện phân tìm ra các kim loại kiềm (Na, K, Ca, Mg), chế tạo đèn hồ quang điện và dìu dắt thiên tài Michael Faraday."
      },
      {
        id: "fan-02",
        index: "02",
        angleDeg: -22.5,
        era: "1800",
        name: "Alessandro Volta (1745–1827)",
        field: "Phát minh Pin Volta — Nguồn điện một chiều",
        portrait: IMAGES.volta,
        formula: "U = E - I·r",
        shortSummary: "Chế tạo cột pin điện hóa đầu tiên cung cấp dòng điện ổn định liên tục.",
        fullDetail:
          "Nghiên cứu lại thí nghiệm của Galvani, Alessandro Volta nhận ra dòng điện phát sinh do sự tiếp xúc của hai kim loại khác nhau (kẽm và đồng) qua dung dịch dẫn điện. Năm 1800, ông chế tạo 'Cột Volta' (Pin Volta) — nguồn điện một chiều liên tục đầu tiên. Đơn vị hiệu điện thế Volt (V) được đặt theo tên ông."
      },
      {
        id: "fan-03",
        index: "03",
        angleDeg: -7.5,
        era: "1820",
        name: "Hans Christian Ørsted (1777–1851)",
        field: "Khám phá Tác dụng từ của Dòng điện",
        portrait: IMAGES.oersted,
        formula: "B = (μ₀·I) / (2π·r)",
        shortSummary: "Chứng minh dòng điện chạy qua dây dẫn làm quay kim nam châm đặt gần đó.",
        fullDetail:
          "Tháng 4 năm 1820, trong buổi giảng bài tại Đại học Copenhagen (Đan Mạch), Hans Christian Ørsted phát hiện khi đóng mạch cho dòng điện chạy qua dây dẫn đặt song song phía trên kim la bàn, kim nam châm lập tức bị lệch khỏi phương Bắc – Nam. Khám phá lịch sử này mở đầu cho kỉ nguyên Điện từ học."
      },
      {
        id: "fan-04",
        index: "04",
        angleDeg: 7.5,
        era: "1820 – 1826",
        name: "André-Marie Ampère (1775–1836)",
        field: "Định luật Tương tác Dòng điện & Điện động lực học",
        portrait: IMAGES.ampere,
        formula: "F = (μ₀·I₁·I₂·l) / (2π·d)",
        shortSummary: "Thiết lập định luật lực từ giữa hai dòng điện song song và giả thuyết dòng điện phân tử.",
        fullDetail:
          "Ngay sau phát hiện của Ørsted năm 1820, André-Marie Ampère tiến hành hàng loạt thí nghiệm chứng minh hai dây dẫn mang dòng điện cùng chiều thì hút nhau, ngược chiều thì đẩy nhau. Ông thiết lập biểu thức toán học cho lực điện từ và đặt nền móng ngành Điện động lực học. Đơn vị cường độ dòng điện Ampe (A) vinh danh tên tuổi ông."
      },
      {
        id: "fan-05",
        index: "05",
        angleDeg: 22.5,
        era: "1665",
        name: "Francesco Maria Grimaldi (1618–1663)",
        field: "Phát hiện & Đặt tên Hiện tượng Nhiễu xạ Ánh sáng",
        portrait: IMAGES.grimaldi,
        formula: "sin θ = m · λ / a",
        shortSummary: "Chứng minh ánh sáng vòng qua vật cản hẹp và tạo vân sáng tối ở rìa bóng tối.",
        fullDetail:
          "Francesco Maria Grimaldi chiếu chùm sáng qua lỗ nhỏ vào một thanh chắn mảnh và phát hiện bóng trên màn rộng hơn dự đoán truyền thẳng, kèm các dải vân màu ở rìa bóng. Ông gọi hiện tượng này là 'Diffractio' (Nhiễu xạ, công bố năm 1665) — bằng chứng thực nghiệm đầu tiên gợi ý bản chất sóng của ánh sáng."
      },
      {
        id: "fan-06",
        index: "06",
        angleDeg: 37.5,
        era: "1865",
        name: "James Clerk Maxwell (1831–1879)",
        field: "Hệ Phương trình Maxwell & Lí thuyết Sóng điện từ",
        portrait: IMAGES.maxwell,
        formula: "∇ × E = -∂B/∂t  //  c = 1/√(ε₀μ₀)",
        shortSummary: "Thống nhất Điện học, Từ học và Quang học thành một lí thuyết trường duy nhất.",
        fullDetail:
          "Kế thừa khái niệm đường sức và trường điện từ của Michael Faraday, James Clerk Maxwell bổ sung 'dòng điện dịch' và thiết lập hệ 4 phương trình Maxwell nổi tiếng (1865), chứng minh ánh sáng chính là một dạng sóng điện từ lan truyền với vận tốc c ≈ 3×10⁸ m/s."
      }
    ],

    gaugeTerms: [
      { id: 1, term: "TRIẾT HỌC TỰ NHIÊN", year: "585 TCN", modelIndex: 0 },
      { id: 2, term: "SUY LUẬN ARISTOTLE", year: "350 TCN", modelIndex: 0 },
      { id: 3, term: "THỰC NGHIỆM GALILEO", year: "1589", modelIndex: 1 },
      { id: 4, term: "RƠI TỰ DO PISA", year: "1590", modelIndex: 1 },
      { id: 5, term: "MẶT PHẲNG NGHIÊNG", year: "1604", modelIndex: 1 },
      { id: 6, term: "KÍNH THIÊN VĂN", year: "1609", modelIndex: 1 },
      { id: 7, term: "NHIỄU XẠ GRIMALDI", year: "1665", modelIndex: 2 },
      { id: 8, term: "TÁN SẮC ÁNH SÁNG", year: "1666", modelIndex: 2 },
      { id: 9, term: "SÓNG HUYGENS", year: "1678", modelIndex: 2 },
      { id: 10, term: "QUÁN TÍNH NEWTON", year: "1687", modelIndex: 2 },
      { id: 11, term: "ĐỘNG LỰC HỌC F=MA", year: "1687", modelIndex: 2 },
      { id: 12, term: "VẠN VẬT HẤP DẪN", year: "1687", modelIndex: 2 },
      { id: 13, term: "NHỊ THỨC NEWTON", year: "1665", modelIndex: 2 },
      { id: 14, term: "MÁY HƠI NƯỚC WATT", year: "1765", modelIndex: 3 },
      { id: 15, term: "ĐIỆN SINH HỌC GALVANI", year: "1780", modelIndex: 3 },
      { id: 16, term: "PIN ĐIỆN HÓA VOLTA", year: "1800", modelIndex: 3 },
      { id: 17, term: "TỪ TRƯỜNG ØRSTED", year: "1820", modelIndex: 3 },
      { id: 18, term: "LỰC TỪ AMPÈRE", year: "1820", modelIndex: 3 },
      { id: 19, term: "CẢM ỨNG FARADAY", year: "1831", modelIndex: 3 },
      { id: 20, term: "ĐĨA ĐỒNG FARADAY", year: "1832", modelIndex: 3 },
      { id: 21, term: "PHƯƠNG TRÌNH MAXWELL", year: "1865", modelIndex: 3 },
      { id: 22, term: "TAI BIẾN TỬ NGOẠI", year: "1899", modelIndex: 4 },
      { id: 23, term: "LƯỢNG TỬ PLANCK E=HF", year: "1900", modelIndex: 4 },
      { id: 24, term: "TƯƠNG ĐỐI HẸP E=MC²", year: "1905", modelIndex: 5 },
      { id: 25, term: "KHÔNG-THỜI GIAN CONG", year: "1915", modelIndex: 5 },
      { id: 26, term: "CHÂN TRỜI HỐ ĐEN M87*", year: "2019", modelIndex: 5 }
    ],

    gaugeModels: [
      { index: 0, code: "HÌNH THÁI 01 / 06", name: "Thiên cầu Cổ đại (Aristotle – Pythagoras)", type: "circle" },
      { index: 1, code: "HÌNH THÁI 02 / 06", name: "Tam giác Nghiêng & Rơi tự do Pisa (Galileo)", type: "triangle" },
      { index: 2, code: "HÌNH THÁI 03 / 06", name: "Lăng kính Tán sắc & Cơ học (Newton – Grimaldi)", type: "prism" },
      { index: 3, code: "HÌNH THÁI 04 / 06", name: "Hoa gió Cảm ứng Điện từ (Faraday – Maxwell)", type: "fieldLobes" },
      { index: 4, code: "HÌNH THÁI 05 / 06", name: "Phổ Bức xạ Lượng tử (Max Planck 1900)", type: "quantumStar" },
      { index: 5, code: "HÌNH THÁI 06 / 06", name: "Giếng Không-Thời gian & Hố đen M87* (Einstein)", type: "spacetimeRing" }
    ],

    matterChips: [
      { id: "chip-01", formula: "s = ½·g·t²", name: "Rơi tự do Pisa", scientist: "Galileo Galilei", year: "1589", shape: "rect", w: 176, h: 54, color: "#FFFFFF", textColor: "#000000" },
      { id: "chip-02", formula: "v = g · t", name: "Vận tốc rơi tự do", scientist: "Galileo Galilei", year: "1604", shape: "circle", w: 102, h: 102, color: "#E0DDBF", textColor: "#000000" },
      { id: "chip-03", formula: "T = 2π·√(l/g)", name: "Chu kì con lắc đơn", scientist: "Galileo & Huygens", year: "1656", shape: "rect", w: 186, h: 54, color: "#000000", textColor: "#FFFFFF" },
      { id: "chip-04", formula: "sin θ = m·λ / a", name: "Nhiễu xạ ánh sáng", scientist: "F. M. Grimaldi", year: "1665", shape: "hexagon", w: 126, h: 104, color: "#FFFFFF", textColor: "#000000" },
      { id: "chip-05", formula: "F = m · a", name: "Định luật II Newton", scientist: "Isaac Newton", year: "1687", shape: "rect", w: 164, h: 54, color: "#E63B2E", textColor: "#FFFFFF" },
      { id: "chip-06", formula: "F₁₂ = -F₂₁", name: "Định luật III Newton", scientist: "Isaac Newton", year: "1687", shape: "triangle", w: 124, h: 108, color: "#E0DDBF", textColor: "#000000" },
      { id: "chip-07", formula: "F = G·m₁m₂ / r²", name: "Vạn vật hấp dẫn", scientist: "Isaac Newton", year: "1687", shape: "rect", w: 196, h: 54, color: "#FFFFFF", textColor: "#000000" },
      { id: "chip-08", formula: "(a+b)ⁿ = ∑Cₖ·aⁿ⁻ᵏbᵏ", name: "Nhị thức Newton", scientist: "Isaac Newton", year: "1665", shape: "rect", w: 204, h: 54, color: "#000000", textColor: "#FFFFFF" },
      { id: "chip-09", formula: "ΔU = A + Q", name: "Nguyên lí I Nhiệt động lực", scientist: "Watt – Joule", year: "1765", shape: "hexagon", w: 128, h: 106, color: "#E0DDBF", textColor: "#000000" },
      { id: "chip-10", formula: "H = A / Q₁", name: "Hiệu suất máy hơi nước", scientist: "James Watt", year: "1765", shape: "circle", w: 104, h: 104, color: "#FFFFFF", textColor: "#000000" },
      { id: "chip-11", formula: "U = E - I · r", name: "Nguồn điện Pin Volta", scientist: "Alessandro Volta", year: "1800", shape: "rect", w: 176, h: 54, color: "#000000", textColor: "#FFFFFF" },
      { id: "chip-12", formula: "B = μ₀·I / (2π·r)", name: "Từ trường dòng điện", scientist: "H. C. Ørsted", year: "1820", shape: "rect", w: 192, h: 54, color: "#FFFFFF", textColor: "#000000" },
      { id: "chip-13", formula: "F = B·I·l·sinθ", name: "Lực điện từ Ampère", scientist: "A.-M. Ampère", year: "1820", shape: "triangle", w: 128, h: 110, color: "#E0DDBF", textColor: "#000000" },
      { id: "chip-14", formula: "e_c = -dΦ / dt", name: "Cảm ứng điện từ", scientist: "Michael Faraday", year: "1831", shape: "rect", w: 184, h: 54, color: "#E63B2E", textColor: "#FFFFFF" },
      { id: "chip-15", formula: "E = ½·B·ω·R²", name: "Đĩa đồng Faraday", scientist: "Michael Faraday", year: "1832", shape: "circle", w: 110, h: 110, color: "#FFFFFF", textColor: "#000000" },
      { id: "chip-16", formula: "c = 1 / √(ε₀·μ₀)", name: "Vận tốc sóng điện từ", scientist: "J. C. Maxwell", year: "1865", shape: "rect", w: 196, h: 54, color: "#000000", textColor: "#FFFFFF" },
      { id: "chip-17", formula: "ε = h · f", name: "Lượng tử năng lượng", scientist: "Max Planck", year: "1900", shape: "hexagon", w: 124, h: 106, color: "#E63B2E", textColor: "#FFFFFF" },
      { id: "chip-18", formula: "λ_max · T = b", name: "Định luật dịch chuyển Wien", scientist: "Wien & Planck", year: "1900", shape: "rect", w: 184, h: 54, color: "#E0DDBF", textColor: "#000000" },
      { id: "chip-19", formula: "h·f = A + ½mv²", name: "Phương trình Quang điện", scientist: "Albert Einstein", year: "1905", shape: "rect", w: 192, h: 54, color: "#FFFFFF", textColor: "#000000" },
      { id: "chip-20", formula: "E = m · c²", name: "Năng lượng – Khối lượng", scientist: "Albert Einstein", year: "1905", shape: "circle", w: 108, h: 108, color: "#000000", textColor: "#FFFFFF" },
      { id: "chip-21", formula: "G_μν = (8πG/c⁴)·T_μν", name: "Phương trình Trường hấp dẫn", scientist: "Albert Einstein", year: "1915", shape: "rect", w: 212, h: 54, color: "#E0DDBF", textColor: "#000000" }
    ]
  };
})(window);
