/* ============================================================================
 * TỆP 3: data.js — CƠ SỞ DỮ LIỆU BIÊN TẬP & VẬT LÍ HỌC (VẬT LÍ 10 — NHÓM 1)
 * Chuyên đề Bài 1: Sơ lược về sự phát triển của Vật lí học
 * Tương thích 100% giao thức file:// và GitHub Pages (Không dùng ES Module)
 * ============================================================================ */

(function (global) {
  "use strict";

  var IMAGES = {
    galileo:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Galileo_Galilei_%281564-1642%29_RMG_BHC2700.tiff/lossy-page1-1280px-Galileo_Galilei_%281564-1642%29_RMG_BHC2700.tiff.jpg",
    pisa:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Italy_-_Pisa_-_Leaning_Tower.jpg/1280px-Italy_-_Pisa_-_Leaning_Tower.jpg",
    aristotle:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Aristotle_Altemps_Inv8575.jpg/1280px-Aristotle_Altemps_Inv8575.jpg",
    newton:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Portrait_of_Sir_Isaac_Newton%2C_1689_%28brightened%29.jpg/1280px-Portrait_of_Sir_Isaac_Newton%2C_1689_%28brightened%29.jpg",
    watt:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Watt_James_von_Breda.jpg/1280px-Watt_James_von_Breda.jpg",
    faradaySitting:
      "https://upload.wikimedia.org/wikipedia/commons/7/7e/Michael_Faraday_sitting_crop.jpg",
    faraday1842:
      "https://upload.wikimedia.org/wikipedia/commons/8/88/M_Faraday_Th_Phillips_oil_1842.jpg",
    faradayDisk:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Faraday_disk_generator.jpg/1280px-Faraday_disk_generator.jpg",
    galvani:
      "https://upload.wikimedia.org/wikipedia/commons/5/51/Luigi_Galvani%2C_oil-painting.jpg",
    davy:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Sir_Humphry_Davy%2C_Bt_by_Thomas_Phillips.jpg/1280px-Sir_Humphry_Davy%2C_Bt_by_Thomas_Phillips.jpg",
    volta:
      "https://upload.wikimedia.org/wikipedia/commons/5/52/Alessandro_Volta.jpeg",
    oersted:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/C.A._Jensen_-_Portrait_of_the_Physicist_Hans_Christian_%C3%98rsted_-_KMS8176_-_Statens_Museum_for_Kunst.jpg/960px-C.A._Jensen_-_Portrait_of_the_Physicist_Hans_Christian_%C3%98rsted_-_KMS8176_-_Statens_Museum_for_Kunst.jpg",
    ampere:
      "https://upload.wikimedia.org/wikipedia/commons/c/c0/Ampere_Andre_1825.jpg",
    grimaldi:
      "https://upload.wikimedia.org/wikipedia/commons/c/ca/Francesco_Maria_Grimaldi.jpg",
    maxwell:
      "https://upload.wikimedia.org/wikipedia/commons/b/b0/James-Clerk-Maxwell-1831-1879.jpg",
    planck:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Max_Planck_%281858-1947%29.jpg/1280px-Max_Planck_%281858-1947%29.jpg",
    einstein:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Albert_Einstein_Head_cleaned.jpg/1280px-Albert_Einstein_Head_cleaned.jpg",
    blackHoleM87:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Black_hole_-_Messier_87_crop_max_res.jpg/1280px-Black_hole_-_Messier_87_crop_max_res.jpg",
    tesla:
      "https://upload.wikimedia.org/wikipedia/commons/7/79/Tesla_circa_1890.jpeg"
  };

  global.PHYSICS_DATA = {
    /* ------------------------------------------------------------------------
     * 1. THÔNG TIN BIÊN TẬP, NHÓM 1 & MỤC TIÊU BÀI HỌC (MT1 - MT3)
     * ------------------------------------------------------------------------ */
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
      {
        index: "01",
        code: "TRỤC 1.1",
        title: "Khởi nguồn & Vật lí Thực nghiệm",
        period: "585 TCN – TK XVII",
        target: "#sec-origin"
      },
      {
        index: "02",
        code: "TRỤC 1.2",
        title: "Chân dung Galileo & Tháp Pisa",
        period: "1564 – 1642",
        target: "#sec-galileo"
      },
      {
        index: "03",
        code: "TRỤC 1.3",
        title: "Cơ học Newton & Vật lí Cổ điển",
        period: "TK XVII – TK XIX",
        target: "#sec-classical"
      },
      {
        index: "04",
        code: "TRỤC 1.4",
        title: "Khủng hoảng Tử ngoại & Vật lí Hiện đại",
        period: "1900 – NAY",
        target: "#sec-modern"
      },
      {
        index: "05",
        code: "TRỤC 1.5",
        title: "Kiểm tra Nhận thức & Sân chơi Công thức",
        period: "TƯƠNG TÁC",
        target: "#sec-quiz"
      }
    ],

    objectives: [
      {
        code: "MT1",
        title: "Sự ra đời của Vật lí thực nghiệm",
        detail:
          "Nêu được sơ lược sự ra đời và những thành tựu ban đầu của Vật lí thực nghiệm; phân biệt được phương pháp suy luận chủ quan của triết học tự nhiên cổ đại với phương pháp thực nghiệm kiểm chứng của Galileo Galilei."
      },
      {
        code: "MT2",
        title: "Vai trò của Cơ học Newton & Vật lí cổ điển",
        detail:
          "Nêu được sơ lược vai trò nền tảng của cơ học Newton đối với sự phát triển của Vật lí học và trình bày được các nhánh nghiên cứu chính của Vật lí cổ điển (Cơ học, Âm học, Quang học, Nhiệt động lực học, Điện từ học)."
      },
      {
        code: "MT3",
        title: "Khủng hoảng cuối TK XIX & Vật lí hiện đại",
        detail:
          "Nêu được cuộc khủng hoảng của Vật lí cuối thế kỉ XIX (khủng hoảng vùng tử ngoại) là tiền đề cho sự ra đời của Vật lí hiện đại (Thuyết lượng tử Planck, Thuyết tương đối Einstein) và kể tên các lĩnh vực chính của Vật lí hiện đại."
      }
    ],

    stages: [
      {
        id: "stage-1",
        index: "GIAI ĐOẠN I",
        span: "585 TCN – Thế kỉ XVI",
        name: "Tiền Vật lí — Quan sát & Suy luận chủ quan",
        summary:
          "Các nhà triết học tự nhiên Hy Lạp cổ đại (Thales, Pythagoras, Aristotle) tìm cách giải thích thế giới tự nhiên thông qua quan sát trực quan và suy luận triết học, nhưng thiếu phép đo định lượng và thí nghiệm kiểm chứng. Sai lầm tiêu biểu là quan niệm của Aristotle cho rằng vật nặng rơi nhanh hơn vật nhẹ.",
        keyFigures: ["Pythagoras (khoảng 570–495 TCN)", "Aristotle (384–322 TCN)"]
      },
      {
        id: "stage-2",
        index: "GIAI ĐOẠN II",
        span: "Thế kỉ XVII – Cuối thế kỉ XIX",
        name: "Vật lí Thực nghiệm & Hệ thống Vật lí Cổ điển",
        summary:
          "Mở đầu bằng việc Galileo Galilei đưa phương pháp thực nghiệm vào nghiên cứu tự nhiên. Tiếp nối bởi hệ thống cơ học của Isaac Newton (1687), máy hơi nước của James Watt (1765), và các khám phá Điện – Từ – Quang học của Galvani, Volta, Ørsted, Ampère, Faraday, Grimaldi, Huygens và Maxwell.",
        keyFigures: [
          "Galileo Galilei (1564–1642)",
          "Isaac Newton (1643–1727)",
          "James Watt (1736–1819)",
          "Michael Faraday (1791–1867)",
          "James Clerk Maxwell (1831–1879)"
        ]
      },
      {
        id: "stage-3",
        index: "GIAI ĐOẠN III",
        span: "Cuối thế kỉ XIX – Nay",
        name: "Vật lí Hiện đại — Lí thuyết, Thực nghiệm & Công nghệ cao",
        summary:
          "Bắt nguồn từ sự bất lực của Vật lí cổ điển trước bức xạ vật đen (khủng hoảng vùng tử ngoại). Max Planck đề xuất thuyết lượng tử năng lượng (1900) và Albert Einstein xây dựng Thuyết tương đối (1905, 1915), đưa Vật lí tiến sâu vào thế giới vi mô lượng tử, công nghệ bán dẫn – laser và vũ trụ học vĩ mô.",
        keyFigures: [
          "Max Planck (1858–1947)",
          "Albert Einstein (1879–1955)",
          "Hợp tác Quốc tế EHT (Hố đen M87*, 2019)"
        ]
      }
    ],

    reelPhrases: [
      "585 TCN – TK XVI // QUAN SÁT & SUY LUẬN TRIẾT HỌC TỰ NHIÊN",
      "GALILEO GALILEI // CHA ĐẺ CỦA PHƯƠNG PHÁP VẬT LÍ THỰC NGHIỆM",
      "THÁP NGHIÊNG PISA // g ≈ 9.81 M/S² // MỌI VẬT RƠI TỰ DO CÙNG GIA TỐC",
      "ISAAC NEWTON 1687 // PRINCIPIA MATHEMATICA // BA ĐỊNH LUẬT & VẠN VẬT HẤP DẪN",
      "MICHAEL FARADAY 1831 // CẢM ỨNG ĐIỆN TỪ & MÁY PHÁT ĐIỆN ĐĨA ĐỒNG",
      "MAX PLANCK 1900 // E = h·f // LƯỢNG TỬ NĂNG LƯỢNG GIẢI QUYẾT TAI BIẾN CỰC TÍM",
      "ALBERT EINSTEIN 1905–1916 // THUYẾT TƯƠNG ĐỐI, QUANG ĐIỆN & SÓNG HẤP DẪN"
    ],

    /* ------------------------------------------------------------------------
     * 2. KHO 19 URL ẢNH THẬT WIKIMEDIA COMMONS (ĐÃ KIỂM CHỨNG HTTP 200)
     * ------------------------------------------------------------------------ */
    images: IMAGES,

    imageCatalog: [
      {
        key: "galileo",
        title: "Galileo Galilei (1564–1642)",
        caption: "Chân dung Galileo Galilei — Người khai sinh phương pháp thực nghiệm trong Vật lí học.",
        url: IMAGES.galileo
      },
      {
        key: "pisa",
        title: "Tháp nghiêng Pisa (Ý)",
        caption: "Tháp chuông Pisa cao 56m — biểu tượng cho thí nghiệm kiểm chứng sự rơi tự do của Galileo.",
        url: IMAGES.pisa
      },
      {
        key: "aristotle",
        title: "Aristotle (384–322 TCN)",
        caption: "Tượng bán thân Aristotle — đại diện cho phương pháp suy luận chủ quan thời cổ đại.",
        url: IMAGES.aristotle
      },
      {
        key: "newton",
        title: "Sir Isaac Newton (1643–1727)",
        caption: "Chân dung Isaac Newton năm 1689 của Godfrey Kneller — tác giả bộ sách Principia (1687).",
        url: IMAGES.newton
      },
      {
        key: "watt",
        title: "James Watt (1736–1819)",
        caption: "Kĩ sư người Scotland cải tiến máy hơi nước năm 1765, thúc đẩy Nhiệt động lực học và Cách mạng Công nghiệp.",
        url: IMAGES.watt
      },
      {
        key: "faradaySitting",
        title: "Michael Faraday (1791–1867)",
        caption: "Ảnh chụp Michael Faraday — nhà thực nghiệm vĩ đại khám phá hiện tượng cảm ứng điện từ (1831).",
        url: IMAGES.faradaySitting
      },
      {
        key: "faraday1842",
        title: "Michael Faraday (Tranh sơn dầu 1842)",
        caption: "Chân dung Michael Faraday do Thomas Phillips vẽ năm 1842.",
        url: IMAGES.faraday1842
      },
      {
        key: "faradayDisk",
        title: "Đĩa đồng Faraday (1831–1832)",
        caption: "Máy phát điện cảm ứng một chiều đầu tiên trên thế giới dùng đĩa đồng quay giữa hai cực nam châm móng ngựa.",
        url: IMAGES.faradayDisk
      },
      {
        key: "galvani",
        title: "Luigi Galvani (1737–1798)",
        caption: "Nhà bác học người Ý phát hiện hiện tượng điện sinh học qua thí nghiệm đùi ếch co giật (1780).",
        url: IMAGES.galvani
      },
      {
        key: "davy",
        title: "Sir Humphry Davy (1778–1829)",
        caption: "Nhà hóa học – vật lí học tiên phong về điện phân, đèn hồ quang điện và là người thầy của Michael Faraday.",
        url: IMAGES.davy
      },
      {
        key: "volta",
        title: "Alessandro Volta (1745–1827)",
        caption: "Nhà vật lí người Ý phát minh ra Pin Volta (1800) — nguồn điện một chiều liên tục đầu tiên.",
        url: IMAGES.volta
      },
      {
        key: "oersted",
        title: "Hans Christian Ørsted (1777–1851)",
        caption: "Nhà vật lí Đan Mạch phát hiện dòng điện sinh ra từ trường làm lệch kim nam châm (1820).",
        url: IMAGES.oersted
      },
      {
        key: "ampere",
        title: "André-Marie Ampère (1775–1836)",
        caption: "Nhà vật lí Pháp xây dựng định luật tương tác lực từ giữa các dòng điện và đặt nền móng Điện động lực học.",
        url: IMAGES.ampere
      },
      {
        key: "grimaldi",
        title: "Francesco Maria Grimaldi (1618–1663)",
        caption: "Nhà vật lí người Ý đầu tiên quan sát chính xác và đặt tên hiện tượng nhiễu xạ ánh sáng (công bố năm 1665).",
        url: IMAGES.grimaldi
      },
      {
        key: "maxwell",
        title: "James Clerk Maxwell (1831–1879)",
        caption: "Tác giả hệ 4 phương trình Maxwell thống nhất hoàn chỉnh Điện học, Từ học và Quang học.",
        url: IMAGES.maxwell
      },
      {
        key: "planck",
        title: "Max Planck (1858–1947)",
        caption: "Cha đẻ của Thuyết lượng tử năng lượng (1900) với giả thuyết E = h·f giải quyết khủng hoảng vùng tử ngoại.",
        url: IMAGES.planck
      },
      {
        key: "einstein",
        title: "Albert Einstein (1879–1955)",
        caption: "Tác giả Thuyết tương đối hẹp (1905), giải thích hiệu ứng quang điện và Thuyết tương đối rộng (1915).",
        url: IMAGES.einstein
      },
      {
        key: "blackHoleM87",
        title: "Hố đen siêu khối lượng Messier 87 (M87*)",
        caption: "Bức ảnh đầu tiên trong lịch sử chụp trực tiếp bóng của một hố đen (EHT công bố năm 2019), kiểm chứng Thuyết tương đối rộng.",
        url: IMAGES.blackHoleM87
      },
      {
        key: "tesla",
        title: "Nikola Tesla (1856–1943)",
        caption: "Nhà phát minh tiên phong về hệ thống dòng điện xoay chiều đa pha và truyền tải điện không dây.",
        url: IMAGES.tesla
      }
    ],

    /* ------------------------------------------------------------------------
     * 3. 12 MỐC MẶT SỐ ĐỒNG HỒ LỊCH SỬ (.clock) & 12 MỐC ĐĨA CỔ ĐIỂN (.dial)
     * ------------------------------------------------------------------------ */
    clockMilestones: [
      {
        slot: 12,
        angle: 0,
        year: "585 TCN",
        tag: "KHỞI NGUỒN HY LẠP",
        scientist: "Thales & Pythagoras",
        title: "Triết học Tự nhiên & Toán học hóa",
        detail:
          "Thales dự đoán nhật thực năm 585 TCN; Pythagoras tìm ra mối liên hệ toán học giữa chiều dài dây đàn và cao độ âm thanh, mở đầu truyền thống tìm kiếm quy luật tự nhiên không dựa vào thần thoại."
      },
      {
        slot: 1,
        angle: 30,
        year: "350 TCN",
        tag: "SUY LUẬN CHỦ QUAN",
        scientist: "Aristotle (384–322 TCN)",
        title: "Vật lí học Aristotle & Giới hạn của trực giác",
        detail:
          "Aristotle xây dựng hệ thống triết học tự nhiên đồ sộ dựa trên quan sát thường ngày nhưng không kiểm chứng bằng thí nghiệm. Ông cho rằng vật nặng rơi nhanh hơn vật nhẹ tỉ lệ thuận với trọng lượng của chúng — một định kiến thống trị gần 2000 năm."
      },
      {
        slot: 2,
        angle: 60,
        year: "1589–1592",
        tag: "CÁCH MẠNG THỰC NGHIỆM",
        scientist: "Galileo Galilei (1564–1642)",
        title: "Thí nghiệm Tháp nghiêng Pisa & Mặt phẳng nghiêng",
        detail:
          "Galileo thả các quả cầu có khối lượng khác nhau tại Tháp nghiêng Pisa và đo thời gian lăn trên máng nghiêng, chứng minh khi bỏ qua sức cản không khí, mọi vật tại cùng một nơi đều rơi tự do với cùng gia tốc g ≈ 9.81 m/s²."
      },
      {
        slot: 3,
        angle: 90,
        year: "1609",
        tag: "KỈ NGUYÊN VŨ TRỤ",
        scientist: "Galileo Galilei",
        title: "Chế tạo Kính thiên văn khúc xạ",
        detail:
          "Galileo tự cải tiến và chế tạo kính thiên văn có độ phóng đại tới 30 lần, lần đầu tiên quan sát các ngọn núi trên Mặt Trăng, 4 vệ tinh lớn của Sao Mộc và các pha của Sao Kim — củng cố thuyết Nhật tâm Copernicus."
      },
      {
        slot: 4,
        angle: 120,
        year: "1665–1678",
        tag: "QUANG HỌC SÓNG",
        scientist: "F. M. Grimaldi & C. Huygens",
        title: "Hiện tượng Nhiễu xạ & Lí thuyết Sóng ánh sáng",
        detail:
          "Grimaldi phát hiện ánh sáng bị lệch khỏi phương truyền thẳng khi đi qua khe hẹp và đặt tên là 'nhiễu xạ' (1665). Tiếp đó Christiaan Huygens đề xuất nguyên lí truyền sóng ánh sáng (1678)."
      },
      {
        slot: 5,
        angle: 150,
        year: "1687",
        tag: "CƠ HỌC CỔ ĐIỂN",
        scientist: "Sir Isaac Newton (1643–1727)",
        title: "Công bố bộ sách Principia Mathematica",
        detail:
          "Newton hệ thống hóa 3 định luật chuyển động và Định luật vạn vật hấp dẫn, chứng minh cùng một quy luật vật lí chi phối cả quả táo rơi trên mặt đất lẫn quỹ đạo của các hành tinh quanh Mặt Trời."
      },
      {
        slot: 6,
        angle: 180,
        year: "1765",
        tag: "NHIỆT ĐỘNG LỰC HỌC",
        scientist: "James Watt (1736–1819)",
        title: "Cải tiến Máy hơi nước & Cách mạng Công nghiệp",
        detail:
          "Nghiên cứu về sự dãn nở vì nhiệt và biến đổi nhiệt năng thành cơ năng giúp James Watt cải tiến thành công máy hơi nước năm 1765, cơ giới hóa sản xuất và thúc đẩy Nhiệt động lực học phát triển mạnh mẽ."
      },
      {
        slot: 7,
        angle: 210,
        year: "1780–1800",
        tag: "NGUỒN ĐIỆN MỘT CHIỀU",
        scientist: "L. Galvani, H. Davy & A. Volta",
        title: "Điện sinh học, Điện phân & Pin Volta",
        detail:
          "Từ cuộc tranh luận về điện sinh học ở đùi ếch của Galvani, Alessandro Volta chế tạo thành công cột pin Volta năm 1800, cung cấp dòng điện không đổi cho các nghiên cứu điện hóa của Humphry Davy."
      },
      {
        slot: 8,
        angle: 240,
        year: "1820–1831",
        tag: "ĐIỆN TỪ HỌC",
        scientist: "Ørsted, Ampère & Michael Faraday",
        title: "Từ tác dụng từ của dòng điện đến Cảm ứng điện từ",
        detail:
          "Năm 1820 Ørsted phát hiện dòng điện sinh ra từ trường và Ampère thiết lập định luật tương tác dòng điện. Năm 1831 Michael Faraday tìm ra hiện tượng cảm ứng điện từ (từ trường biến thiên sinh ra dòng điện) và chế tạo đĩa phát điện Faraday."
      },
      {
        slot: 9,
        angle: 270,
        year: "1865",
        tag: "THỐNG NHẤT ĐIỆN – TỪ – QUANG",
        scientist: "James Clerk Maxwell (1831–1879)",
        title: "Hệ phương trình Maxwell & Sóng điện từ",
        detail:
          "Maxwell đúc kết toàn bộ các định luật điện và từ thành 4 phương trình vi phân, tiên đoán sự tồn tại của sóng điện từ truyền trong chân không với vận tốc ánh sáng c ≈ 3×10⁸ m/s."
      },
      {
        slot: 10,
        angle: 300,
        year: "1900",
        tag: "KHAI SINH VẬT LÍ LƯỢNG TỬ",
        scientist: "Max Planck (1858–1947)",
        title: "Giải quyết Khủng hoảng vùng tử ngoại",
        detail:
          "Trước sự thất bại của Vật lí cổ điển khi tính năng lượng bức xạ vật đen ở bước sóng ngắn (tai biến cực tím), Planck nêu giả thuyết năng lượng bức xạ chỉ phát ra hoặc hấp thụ theo từng lượng gián đoạn ε = h·f."
      },
      {
        slot: 11,
        angle: 330,
        year: "1905–2019",
        tag: "THUYẾT TƯƠNG ĐỐI & VŨ TRỤ HỌC",
        scientist: "Albert Einstein & Dự án EHT",
        title: "Không-Thời gian cong, Sóng hấp dẫn & Hố đen M87*",
        detail:
          "Einstein công bố Thuyết tương đối hẹp (1905, E = mc²), giải thích hiệu ứng quang điện và Thuyết tương đối rộng (1915). Hơn một thế kỉ sau, nhân loại thu được sóng hấp dẫn (2015) và chụp ảnh trực tiếp Hố đen M87* (2019)."
      }
    ],

    dialMilestones: [
      { index: "01", angle: 0, label: "CƠ HỌC TĨNH & ĐỘNG HỌC", formula: "s = ½·g·t²" },
      { index: "02", angle: 30, label: "ĐỊNH LUẬT II NEWTON", formula: "F = m·a" },
      { index: "03", angle: 60, label: "VẠN VẬT HẤP DẪN", formula: "F = G·m₁m₂/r²" },
      { index: "04", angle: 90, label: "CÔNG & NĂNG LƯỢNG CƠ HỌC", formula: "W = ΔWđ" },
      { index: "05", angle: 120, label: "NGUYÊN LÍ I NHIỆT ĐỘNG LỰC", formula: "ΔU = A + Q" },
      { index: "06", angle: 150, label: "HIỆU SUẤT ĐỘNG CƠ NHIỆT WATT", formula: "H = A/Q₁" },
      { index: "07", angle: 180, label: "ĐỊNH LUẬT TƯƠNG TÁC AMPÈRE", formula: "F = B·I·l·sinθ" },
      { index: "08", angle: 210, label: "CẢM ỨNG ĐIỆN TỪ FARADAY", formula: "e = -dΦ/dt" },
      { index: "09", angle: 240, label: "SUẤT ĐIỆN ĐỘNG ĐĨA FARADAY", formula: "E = ½·B·ω·R²" },
      { index: "10", angle: 270, label: "VẬN TỐC SÓNG ĐIỆN TỪ MAXWELL", formula: "c = 1/√(ε₀μ₀)" },
      { index: "11", angle: 300, label: "NHIỄU XẠ & GIAO THOA QUANG HỌC", formula: "Δd = k·λ" },
      { index: "12", angle: 330, label: "BỨC XẠ NHIỆT & GIỚI HẠN CỔ ĐIỂN", formula: "u(f,T) → ∞" }
    ],

    /* ------------------------------------------------------------------------
     * 4. HỒ SƠ CHUYÊN SÂU CÁC NHÀ BÁC HỌC & CÂU CHUYỆN LỊCH SỬ (ĐỦ 100%)
     * ------------------------------------------------------------------------ */
    dossiers: {
      galileo: {
        name: "Galileo Galilei",
        lifespan: "1564 – 1642",
        nationality: "Pisa, Công quốc Florence (Ý)",
        epithet: "Cha đẻ của Vật lí Thực nghiệm & Thiên văn học Quan sát hiện đại",
        portrait: IMAGES.galileo,
        pisaPhoto: IMAGES.pisa,
        towerHeightM: 56,
        gravityMs2: 9.81,
        coreContribution:
          "Trước Galileo, học giới châu Âu tuân theo triết học tự nhiên của Aristotle: chỉ dùng lập luận logic mà không làm thí nghiệm, tin rằng vật nặng gấp 10 lần sẽ rơi nhanh gấp 10 lần vật nhẹ. Galileo đã thay đổi hoàn toàn phương pháp nhận thức bằng chu trình: Quan sát → Đặt giả thuyết → Thiết kế thí nghiệm định lượng → Rút ra định luật toán học.",
        experiments: [
          {
            year: "1589–1592",
            title: "Thí nghiệm rơi tự do tại Tháp nghiêng Pisa (cao 56m)",
            description:
              "Bằng thí nghiệm thả các quả cầu kim loại có trọng lượng khác nhau từ tầng chuông Tháp nghiêng Pisa, Galileo chứng minh hai vật chạm đất gần như cùng một lúc. Sự chênh lệch rất nhỏ trong thực tế chỉ do lực cản không khí, chứ không phải do khối lượng quyết định gia tốc rơi."
          },
          {
            year: "1604",
            title: "Thí nghiệm máng nghiêng & Định luật quãng đường tỉ lệ bình phương thời gian",
            description:
              "Để làm chậm chuyển động rơi giúp đo chính xác thời gian bằng đồng hồ nước và nhịp mạch đập, Galileo cho quả cầu đồng lăn trên rãnh gỗ nhẵn nghiêng và tìm ra quy luật s ~ t²."
          },
          {
            year: "1609–1610",
            title: "Chế tạo Kính thiên văn & Mở ra kỉ nguyên nghiên cứu Vũ trụ",
            description:
              "Năm 1609, Galileo chế tạo kính thiên văn phóng đại gấp 30 lần và hướng lên bầu trời đêm, phát hiện 4 vệ tinh quay quanh Sao Mộc, bề mặt lồi lõm của Mặt Trăng và dải Ngân Hà gồm vô số ngôi sao — đặt nền móng cho Vật lí thiên văn."
          }
        ]
      },

      classicalBranches: [
        {
          id: "branch-1",
          code: "NHÁNH 01",
          name: "Cơ học Cổ điển (Classical Mechanics)",
          pioneers: "Galileo Galilei, Isaac Newton, Christiaan Huygens",
          scope:
            "Nghiên cứu quy luật chuyển động, sự cân bằng của vật rắn, chất lưu, dao động cơ và lực hấp dẫn vũ trụ ở vận tốc nhỏ hơn rất nhiều so với vận tốc ánh sáng (v ≪ c).",
          milestone: "Ba định luật Newton & Định luật vạn vật hấp dẫn (1687)."
        },
        {
          id: "branch-2",
          code: "NHÁNH 02",
          name: "Âm học (Acoustics)",
          pioneers: "Pythagoras, Marin Mersenne, Ernst Chladni, Hermann von Helmholtz",
          scope:
            "Nghiên cứu sự phát sinh, lan truyền, phản xạ, giao thoa và cộng hưởng của sóng âm trong các môi trường chất rắn, chất lỏng và chất khí.",
          milestone: "Đo vận tốc âm thanh và phân tích phổ tần số họa âm."
        },
        {
          id: "branch-3",
          code: "NHÁNH 03",
          name: "Quang học (Optics)",
          pioneers: "Francesco Maria Grimaldi, Isaac Newton, Christiaan Huygens, Thomas Young",
          scope:
            "Nghiên cứu bản chất của ánh sáng, các định luật khúc xạ, phản xạ, tán sắc qua lăng kính, hiện tượng nhiễu xạ và giao thoa ánh sáng.",
          milestone: "Phát hiện nhiễu xạ ánh sáng (Grimaldi 1665), tán sắc ánh sáng trắng (Newton 1666) và lí thuyết sóng ánh sáng (Huygens 1678)."
        },
        {
          id: "branch-4",
          code: "NHÁNH 04",
          name: "Nhiệt động lực học & Điện từ học (Thermodynamics & Electromagnetism)",
          pioneers: "James Watt, Sadi Carnot, Volta, Ørsted, Ampère, Michael Faraday, James Clerk Maxwell",
          scope:
            "Nghiên cứu quá trình truyền nhiệt, biến đổi nhiệt năng thành công cơ học (máy hơi nước James Watt 1765), và sự thống nhất giữa điện trường, từ trường với sóng ánh sáng.",
          milestone: "Máy hơi nước James Watt (1765), cảm ứng điện từ Faraday (1831) và hệ phương trình Maxwell (1865)."
        }
      ],

      newton: {
        name: "Sir Isaac Newton",
        lifespan: "1643 – 1727",
        nationality: "Woolsthorpe, Lincolnshire (Anh)",
        portrait: IMAGES.newton,
        magnumOpus: "Philosophiæ Naturalis Principia Mathematica (Các nguyên lí toán học của triết học tự nhiên, 1687)",
        roleInPhysics:
          "Hệ thống cơ học của Newton đóng vai trò cột trụ cho toàn bộ Vật lí cổ điển: lần đầu tiên trong lịch sử, các hiện tượng dưới mặt đất (vật rơi, con lắc, thủy triều) và các hiện tượng trên bầu trời (quỹ đạo Mặt Trăng, các hành tinh và sao chổi) được giải thích thống nhất chỉ bằng một hệ phương trình toán học duy nhất.",
        keyAchievements: [
          {
            code: "ĐỊNH LUẬT I",
            title: "Định luật Quán tính",
            formula: "∑F = 0 ⇒ v = const",
            detail: "Một vật sẽ giữ nguyên trạng thái đứng yên hoặc chuyển động thẳng đều nếu không có lực tác dụng hoặc hợp lực tác dụng lên nó bằng không."
          },
          {
            code: "ĐỊNH LUẬT II",
            title: "Phương trình Động lực học cơ bản",
            formula: "a = F / m  (hay F = m·a)",
            detail: "Gia tốc của một vật cùng hướng với lực tác dụng lên vật. Độ lớn của gia tốc tỉ lệ thuận với độ lớn của lực và tỉ lệ nghịch với khối lượng của vật."
          },
          {
            code: "ĐỊNH LUẬT III",
            title: "Định luật Tác dụng và Phản tác dụng",
            formula: "F₁₂ = -F₂₁",
            detail: "Trong mọi trường hợp, khi vật A tác dụng lên vật B một lực, thì vật B cũng tác dụng lại vật A một lực cùng phương, cùng độ lớn nhưng ngược chiều."
          },
          {
            code: "VẠN VẬT HẤP DẪN",
            title: "Định luật Vạn vật hấp dẫn",
            formula: "F_hd = G · (m₁ · m₂) / r²",
            detail: "Mọi chất điểm trong vũ trụ đều hút nhau với một lực tỉ lệ thuận với tích hai khối lượng và tỉ lệ nghịch với bình phương khoảng cách giữa chúng."
          },
          {
            code: "QUANG HỌC & TOÁN HỌC",
            title: "Tán sắc ánh sáng, Giải tích & Nhị thức Newton",
            formula: "(a + b)ⁿ = ∑ C(n,k)·aⁿ⁻ᵏ·bᵏ",
            detail: "Newton dùng lăng kính chứng minh ánh sáng trắng là tập hợp của vô số ánh sáng đơn sắc từ đỏ đến tím; đồng thời phát triển phép tính vi tích phân và công thức khai triển Nhị thức Newton."
          }
        ],
        appleStory: {
          headline: "Hồ sơ Lịch sử: Sự thật về Quả táo của Newton (1665–1666)",
          period: "Thời kì Đại dịch hạch London (1665–1666) tại trang trại Woolsthorpe",
          narrative:
            "Năm 1665, Đại học Cambridge phải đóng cửa vì đại dịch hạch, chàng sinh viên trẻ Isaac Newton trở về quê nhà ở trang trại Woolsthorpe. Khi ngồi suy tư dưới bóng cây táo trong vườn, việc quan sát một quả táo rụng thẳng góc xuống mặt đất đã gợi cho ông câu hỏi mang tính bước ngoặt: 'Nếu lực hút của Trái Đất kéo quả táo rơi từ ngọn cây xuống đất, liệu lực đó có vươn xa tới tận quỹ đạo của Mặt Trăng và giữ Mặt Trăng chuyển động quanh Trái Đất hay không?'",
          historicalSources:
            "Câu chuyện quả táo không phải là huyền thoại bịa đặt về sau, mà được chính Newton kể lại vào những năm cuối đời cho người cháu gái sống cùng ông là bà Catherine Barton (phu nhân Conduitt). Bà Catherine Barton đã thuật lại câu chuyện này cho đại văn hào, nhà triết học Khai sáng người Pháp Voltaire khi ông sang Anh, và Voltaire đã ghi chép chính thức trong tác phẩm 'Essay on Epic Poetry' (Tiểu luận về Thơ Sử thi) xuất bản năm 1727 — ngay năm Newton qua đời."
        }
      },

      faraday: {
        name: "Michael Faraday",
        lifespan: "1791 – 1867",
        nationality: "Newington Butts, London (Anh)",
        portraitSitting: IMAGES.faradaySitting,
        portrait1842: IMAGES.faraday1842,
        diskImage: IMAGES.faradayDisk,
        biography:
          "Xuất thân từ một gia đình thợ rèn nghèo, chỉ được đi học phổ thông cơ bản và phải làm thợ học việc đóng sách từ năm 14 tuổi, Michael Faraday đã tự học khoa học bằng cách đọc ngấu nghiến những cuốn sách được gửi đến hiệu đóng sách. Năm 1813, ông trở thành trợ lí phòng thí nghiệm cho Sir Humphry Davy tại Viện Hoàng gia Anh và vươn lên thành một trong những nhà thực nghiệm vĩ đại nhất lịch sử nhân loại.",
        discoveries: [
          {
            year: "1821",
            title: "Động cơ điện quay đầu tiên (Homopolar Motor)",
            detail: "Sau khi Ørsted phát hiện dòng điện làm lệch kim nam châm, Faraday chế tạo thiết bị biến đổi năng lượng điện thành chuyển động quay cơ học liên tục của dây dẫn quanh cực nam châm."
          },
          {
            year: "29/08/1831",
            title: "Khám phá Hiện tượng Cảm ứng điện từ",
            detail: "Faraday chứng minh rằng từ trường biến thiên theo thời gian có thể sinh ra dòng điện cảm ứng trong mạch kín. Định luật cảm ứng Faraday chỉ rõ suất điện động cảm ứng tỉ lệ với tốc độ biến thiên từ thông qua mạch: e_c = -dΦ/dt."
          },
          {
            year: "1831–1832",
            title: "Đĩa đồng Faraday (Faraday Disk Generator)",
            detail: "Faraday chế tạo máy phát điện đầu tiên của loài người: một đĩa đồng hình tròn quay quanh trục nằm giữa hai cực của một nam châm hình móng ngựa. Khi quay đĩa, dòng điện một chiều xuất hiện giữa tâm đĩa và vành ngoài của đĩa với suất điện động E = ½·B·ω·R² — đặt nền móng cho toàn bộ ngành công nghiệp phát điện hiện đại."
          }
        ]
      },

      modernCrisisAndQuantum: {
        crisisTitle: "Cuộc khủng hoảng của Vật lí cuối thế kỉ XIX: Khủng hoảng vùng tử ngoại",
        crisisContext:
          "Cuối thế kỉ XIX, nhiều nhà vật lí từng nghĩ rằng tòa lâu đài Vật lí học đã hoàn tất với Cơ học Newton, Nhiệt động lực học và Điện từ học Maxwell. Tuy nhiên, khi áp dụng các định luật cổ điển (công thức Rayleigh–Jeans) để tính phân bố năng lượng trong phổ bức xạ của vật đen tuyệt đối, kết quả lí thuyết cổ điển lại phân kì ra vô cùng (u → ∞) khi bước sóng tiến về vùng tử ngoại (bước sóng ngắn, tần số cao) — hoàn toàn trái ngược với số liệu thực nghiệm luôn tiến về 0.",
        planck: {
          name: "Max Planck",
          lifespan: "1858 – 1947",
          portrait: IMAGES.planck,
          date: "14 tháng 12 năm 1900",
          formula: "ε = h · f",
          constantH: "h = 6.626 × 10⁻³⁴ J·s",
          breakthrough:
            "Để giải quyết 'tai biến cực tím' (Ultraviolet Catastrophe), ngày 14/12/1900 Max Planck đưa ra giả thuyết cách mạng mở đầu cho Thuyết lượng tử: Các nguyên tử, phân tử không phát xạ hay hấp thụ năng lượng bức xạ một cách liên tục như Vật lí cổ điển quan niệm, mà chỉ phát xạ hoặc hấp thụ theo từng phần nhỏ rời rạc, nguyên vẹn gọi là 'lượng tử năng lượng' ε = h·f (với f là tần số bức xạ và h là hằng số Planck)."
        },
        einstein: {
          name: "Albert Einstein",
          lifespan: "1879 – 1955",
          portrait: IMAGES.einstein,
          milestones: [
            {
              year: "1905",
              title: "Năm kì diệu (Annus Mirabilis): Thuyết tương đối hẹp, Photon quang điện & E = mc²",
              detail:
                "Năm 1905, ở tuổi 26, Einstein công bố 4 bài báo làm thay đổi tận gốc nền tảng Vật lí: (1) Thuyết lượng tử ánh sáng (photon) giải thích hiện tượng quang điện; (2) Giải thích chuyển động Brown khẳng định sự tồn tại thực của nguyên tử; (3) Thuyết tương đối hẹp xoá bỏ khái niệm không gian và thời gian tuyệt đối của Newton; (4) Hệ thức tương đương năng lượng – khối lượng E = m·c²."
            },
            {
              year: "1915–1916",
              title: "Thuyết tương đối rộng & Tiên đoán Sóng hấp dẫn",
              detail:
                "Einstein mở rộng nguyên lí tương đối cho các hệ quy chiếu phi quán tính và trường hấp dẫn: Hấp dẫn không phải là lực tác dụng tức thời từ xa như Newton mô tả, mà là sự uốn cong hình học của bản thân cấu trúc Không – Thời gian 4 chiều do vật chất và năng lượng gây ra. Năm 1916, ông tiên đoán sự tồn tại của Sóng hấp dẫn — những gợn sóng lan truyền trong không-thời gian."
            },
            {
              year: "1919",
              title: "Kiểm chứng thực nghiệm qua Nhật thực toàn phần (Đoàn thám hiểm Eddington)",
              detail:
                "Ngày 29/5/1919, nhà thiên văn học người Anh Sir Arthur Eddington quan sát nhật thực toàn phần tại đảo Príncipe và đo được góc lệch của tia sáng từ các ngôi sao ở xa khi đi ngang qua sát rìa Mặt Trời đúng bằng 1.75 giây cung như Thuyết tương đối rộng của Einstein tiên đoán (gấp đôi giá trị tính theo cơ học Newton)."
            }
          ],
          didYouKnow: [
            {
              badge: "BẠN CÓ BIẾT? #01",
              title: "Giải Nobel Vật lí năm 1921 của Einstein KHÔNG phải trao cho Thuyết tương đối",
              content:
                "Dù Thuyết tương đối hẹp (1905) và Thuyết tương đối rộng (1915) là công trình nổi tiếng nhất của Albert Einstein, Viện Hàn lâm Khoa học Hoàng gia Thụy Điển lại trao Giải Nobel Vật lí năm 1921 cho ông vì 'những cống hiến cho Vật lí lí thuyết, và đặc biệt là sự khám phá ra định luật của hiệu ứng quang điện' — công trình chứng minh ánh sáng mang bản chất hạt (photon) với năng lượng E = h·f, đặt nền móng cho tế bào quang điện, cảm biến camera và pin mặt trời ngày nay."
            },
            {
              badge: "BẠN CÓ BIẾT? #02",
              title: "Chiếc la bàn năm 5 tuổi & Giấc mơ chạy đuổi theo tia sáng năm 16 tuổi",
              content:
                "Trong hồi kí khoa học, Einstein kể rằng có hai trải nghiệm thời thơ ấu đã định hình toàn bộ tư duy vật lí của ông: Năm 5 tuổi, khi bị ốm nằm trên giường, cha ông tặng một chiếc la bàn bỏ túi; cậu bé Einstein kinh ngạc nhận ra kim nam châm dù bị lắc theo hướng nào vẫn luôn quay về phương Bắc, chứng tỏ khoảng không gian tưởng như 'trống rỗng' thực chất chứa đầy những trường lực vô hình. Đến năm 16 tuổi (1895), ông tự đặt thí nghiệm tưởng tượng nổi tiếng: 'Nếu một người chạy đuổi theo một tia sáng với vận tốc đúng bằng vận tốc ánh sáng c, người đó sẽ nhìn thấy sóng điện từ đứng yên hay chuyển động?' — câu hỏi dẫn thẳng tới Thuyết tương đối hẹp 10 năm sau."
            }
          ]
        }
      },

      modernFields: [
        {
          id: "modern-micro",
          index: "LĨNH VỰC 01 // VI MÔ",
          title: "Vật lí Lượng tử, Nguyên tử, Hạt nhân & Hạt cơ bản",
          scale: "10⁻¹⁰ m → 10⁻¹⁸ m",
          description:
            "Đi sâu khám phá cấu trúc của lớp vỏ electron, hạt nhân nguyên tử, lực tương tác mạnh – yếu và các hạt sơ cấp trong Mô hình Chuẩn (quark, lepton, boson Higgs), giải thích lưỡng tính sóng – hạt và nguyên lí bất định.",
          applications: "Năng lượng hạt nhân, y học bức xạ (PET/CT, xạ trị), kính hiển vi điện tử và đồng hồ nguyên tử."
        },
        {
          id: "modern-hightech",
          index: "LĨNH VỰC 02 // CÔNG NGHỆ CAO",
          title: "Vật lí Chất rắn, Bán dẫn, Laser, Nano & Máy tính Lượng tử",
          scale: "10⁻⁹ m → 10⁻³ m",
          description:
            "Ứng dụng trực tiếp cơ học lượng tử và điện từ học hiện đại để thiết kế các vật liệu có tính chất đặc biệt: tinh thể bán dẫn, nguồn phát bức xạ cưỡng bức (Laser), vật liệu siêu dẫn, cấu trúc nano và các bit lượng tử (qubit).",
          applications: "Vi mạch bán dẫn (chip xử lí), cáp quang viễn thông, phẫu thuật bằng tia laser, pin mặt trời và máy tính lượng tử."
        },
        {
          id: "modern-macro",
          index: "LĨNH VỰC 03 // VĨ MÔ & VŨ TRỤ HỌC",
          title: "Vật lí Thiên văn, Sóng hấp dẫn & Hố đen Siêu khối lượng M87*",
          scale: "10⁹ m → 10²⁶ m",
          image: IMAGES.blackHoleM87,
          description:
            "Kết hợp Thuyết tương đối rộng với Vật lí hạt để nghiên cứu sự hình thành và tiến hóa của vũ trụ từ Vụ Nổ Lớn (Big Bang), sao neutron, sóng hấp dẫn (đài LIGO thu nhận năm 2015) và chân trời sự kiện của hố đen. Ngày 10/4/2019, dự án Kính thiên văn Chân trời Sự kiện (Event Horizon Telescope – EHT) đã công bố bức ảnh lịch sử đầu tiên chụp trực tiếp bóng của Hố đen siêu khối lượng ở tâm thiên hà Messier 87 (M87*), cách Trái Đất 55 triệu năm ánh sáng, có khối lượng gấp 6.5 tỉ lần Mặt Trời.",
          applications: "Hệ thống định vị vệ tinh toàn cầu GPS (phải hiệu chỉnh độ giãn thời gian tương đối tính hàng ngày), viễn thám không gian và thiên văn học đa tín hiệu."
        }
      ]
    },

    /* ------------------------------------------------------------------------
     * 5. QUẠT 6 NHÀ BÁC HỌC ĐIỆN TỪ – QUANG HỌC (.fan: 246 × 234*s)
     * ------------------------------------------------------------------------ */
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
          "Năm 1780, bác sĩ và nhà vật lí người Ý Luigi Galvani phát hiện cơ đùi ếch co giật khi chạm vào hai kim loại khác nhau, mở ra khái niệm 'điện động vật' (điện sinh học). Đầu thế kỉ XIX, tại Viện Hoàng gia Anh, Sir Humphry Davy sử dụng nguồn pin lớn để điện phân tìm ra hàng loạt nguyên tố kim loại kiềm (Na, K, Ca, Mg), chế tạo đèn hồ quang điện và phát hiện, bồi dưỡng thiên tài Michael Faraday."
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
          "Khi nghiên cứu lại thí nghiệm của Galvani, nhà vật lí người Ý Alessandro Volta nhận ra dòng điện không phát sinh từ mô cơ của con ếch mà do sự tiếp xúc của hai kim loại khác nhau (như kẽm và đồng) qua dung dịch dẫn điện. Năm 1800, ông xếp chồng các đĩa kẽm và đồng xen kẽ các miếng dạ tẩm nước muối tạo nên 'Cột Volta' (Pin Volta) — nguồn dòng điện một chiều liên tục đầu tiên, giúp các nhà vật lí thoát khỏi sự phụ thuộc vào tia lửa tĩnh điện ngắn ngủi. Đơn vị hiệu điện thế Volt (V) được đặt theo tên ông."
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
          "Trước năm 1820, Điện học và Từ học vẫn được coi là hai lĩnh vực hoàn toàn tách biệt. Tháng 4 năm 1820, trong một buổi giảng bài tại Đại học Copenhagen (Đan Mạch), Hans Christian Ørsted phát hiện khi đóng mạch cho dòng điện chạy qua sợi dây dẫn đặt song song phía trên một kim la bàn, kim nam châm lập tức bị lệch khỏi phương Bắc – Nam. Khám phá lịch sử này mở đầu cho kỉ nguyên Điện từ học."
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
          "Ngay sau khi nghe tin về thí nghiệm của Ørsted vào tháng 9/1820, nhà vật lí và toán học người Pháp André-Marie Ampère chỉ trong vài tuần đã tiến hành hàng loạt thí nghiệm tinh vi, chứng minh hai dây dẫn mang dòng điện cùng chiều thì hút nhau, ngược chiều thì đẩy nhau. Ông xây dựng biểu thức toán học cho lực điện từ, đưa ra quy tắc bàn tay trái/bàn tay phải và đặt nền móng cho ngành Điện động lực học. Đơn vị cường độ dòng điện Ampe (A) vinh danh tên tuổi ông."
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
          "Nhà toán học và vật lí học người Ý Francesco Maria Grimaldi cho một chùm ánh sáng Mặt Trời đi qua một lỗ nhỏ trong phòng tối, chiếu vào một thanh chắn mảnh và quan sát bóng của nó trên màn. Ông nhận thấy bề rộng của bóng khác với tính toán theo định luật truyền thẳng của tia sáng và xuất hiện các dải vân màu sáng tối ở rìa bóng. Ông gọi hiện tượng này là 'Diffractio' (Nhiễu xạ, công bố trong sách in năm 1665) — bằng chứng thực nghiệm đầu tiên gợi ý bản chất sóng của ánh sáng trước khi Christiaan Huygens phát triển lí thuyết sóng ánh sáng."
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
          "Kế thừa trực tiếp khái niệm đường sức và trường điện từ của Michael Faraday, nhà vật lí người Scotland James Clerk Maxwell đã bổ sung 'dòng điện dịch' và thiết lập hệ 4 phương trình Maxwell nổi tiếng (1865). Ông chứng minh điện trường biến thiên sinh ra từ trường xoáy và ngược lại, tạo thành sóng điện từ lan truyền trong không gian với vận tốc tính từ các hằng số điện từ đúng bằng vận tốc ánh sáng c ≈ 3×10⁸ m/s, từ đó khẳng định: Ánh sáng chính là một dạng sóng điện từ."
      }
    ],

    /* ------------------------------------------------------------------------
     * 6. 26 THUẬT NGỮ MẶT SỐ (.gauge) & 6 HÌNH THÁI ĐA GIÁC 72 ĐỈNH (.gauge__shape)
     * ------------------------------------------------------------------------ */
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
      {
        index: 0,
        code: "MÔ HÌNH 01 // 585 TCN – TK XVI",
        name: "Thiên cầu Cổ đại (Aristotle – Pythagoras)",
        type: "circle",
        caption: "Quỹ đạo tròn hoàn hảo theo quan niệm suy luận hình học Hy Lạp cổ đại."
      },
      {
        index: 1,
        code: "MÔ HÌNH 02 // 1589 – 1642",
        name: "Tam giác Nghiêng & Rơi tự do Pisa (Galileo)",
        type: "triangle",
        caption: "Mặt phẳng nghiêng và quỹ đạo rơi có gia tốc không đổi g = 9.81 m/s²."
      },
      {
        index: 2,
        code: "MÔ HÌNH 03 // 1665 – 1727",
        name: "Đa giác Lăng kính & Cơ học (Newton – Grimaldi)",
        type: "prism",
        caption: "Lăng kính tán sắc ánh sáng trắng và cấu trúc hình học của Principia (1687)."
      },
      {
        index: 3,
        code: "MÔ HÌNH 04 // 1765 – 1865",
        name: "Hoa gió Cảm ứng Điện từ (Faraday – Maxwell)",
        type: "fieldLobes",
        caption: "Đường sức từ trường biến thiên và sóng điện từ lan truyền vuông góc."
      },
      {
        index: 4,
        code: "MÔ HÌNH 05 // 14/12/1900",
        name: "Phổ Bức xạ Lượng tử (Max Planck)",
        type: "quantumStar",
        caption: "Sự gián đoạn của các lượng tử năng lượng ε = h·f khử sự phân kì tử ngoại."
      },
      {
        index: 5,
        code: "MÔ HÌNH 06 // 1905 – 2019",
        name: "Giếng Không-Thời gian & Chân trời Hố đen (Einstein – M87*)",
        type: "spacetimeRing",
        caption: "Độ cong không-thời gian 4 chiều và vòng bức xạ quanh bóng hố đen M87*."
      }
    ],

    /* ------------------------------------------------------------------------
     * 7. 18 THẺ GHI CHÚ LỀ (NOTES MODE: #E0DDBF, 50ms * idx MASK-SIZE WAVE)
     * ------------------------------------------------------------------------ */
    notes: [
      {
        id: "note-01",
        index: "01",
        anchor: ".block-one",
        side: "left",
        dx: -245,
        dy: 14,
        w: 225,
        h: 148,
        label: "(GHI CHÚ 01 // PHƯƠNG PHÁP LUẬN)",
        title: "Từ 'Tại sao?' sang 'Như thế nào?'",
        body:
          "Aristotle tìm nguyên nhân mục đích ('vật rơi vì muốn trở về vị trí tự nhiên ở tâm vũ trụ'). Ngược lại, Galileo đặt câu hỏi định lượng: 'Quãng đường rơi s phụ thuộc vào thời gian t theo hàm số toán học nào?' — đó chính là ranh giới khai sinh Vật lí học."
      },
      {
        id: "note-02",
        index: "02",
        anchor: ".block-one",
        side: "right",
        dx: 24,
        dy: 190,
        w: 225,
        h: 142,
        label: "(GHI CHÚ 02 // NHÓM 1)",
        title: "Cấu trúc Biên tập 4 Trục của Nhóm 1",
        body:
          "Bài thuyết trình được Nhóm 1 (Đăng Quang, Minh Quân, Phú Quang, Tuấn Minh) biên soạn bám sát 3 mục tiêu chuẩn chương trình Vật lí 10 (MT1, MT2, MT3) kết hợp 3 trạm thí nghiệm kiểm chứng trực tiếp."
      },
      {
        id: "note-03",
        index: "03",
        anchor: ".wide",
        side: "left",
        dx: -180,
        dy: 28,
        w: 215,
        h: 156,
        label: "(GHI CHÚ 03 // 585 TCN)",
        title: "Vì sao chọn mốc 585 TCN?",
        body:
          "Ngày 28/5/585 TCN, nhà hiền triết Thales xứ Miletus dự đoán nhật thực bằng quy luật chu kì thiên văn thay vì giải thích bằng cơn giận của thần linh. Đây được xem là điểm khởi đầu của tư duy khoa học tự nhiên phương Tây."
      },
      {
        id: "note-04",
        index: "04",
        anchor: ".wide",
        side: "right",
        dx: -45,
        dy: 250,
        w: 220,
        h: 152,
        label: "(GHI CHÚ 04 // ARISTOTLE)",
        title: "Thí nghiệm tưởng tượng bác bỏ Aristotle",
        body:
          "Galileo lập luận: Nếu buộc một viên đá nặng (rơi nhanh) vào một viên đá nhẹ (rơi chậm), viên nhẹ sẽ kìm hãm làm hệ rơi chậm hơn, nhưng tổng hai viên lại nặng hơn nên phải rơi nhanh hơn! Mâu thuẫn logic này đập tan học thuyết Aristotle."
      },
      {
        id: "note-05",
        index: "05",
        anchor: ".clock",
        side: "left",
        dx: -250,
        dy: 60,
        w: 225,
        h: 148,
        label: "(GHI CHÚ 05 // 1609)",
        title: "Kính thiên văn Galileo & 4 vệ tinh Sao Mộc",
        body:
          "Tháng 1/1610, qua kính thiên văn tự chế, Galileo phát hiện 4 ngôi sao nhỏ (Io, Europa, Ganymede, Callisto) quay quanh Sao Mộc, chứng minh Trái Đất không phải là tâm quay duy nhất của mọi thiên thể trong vũ trụ."
      },
      {
        id: "note-06",
        index: "06",
        anchor: ".clock",
        side: "right",
        dx: 28,
        dy: 220,
        w: 225,
        h: 148,
        label: "(GHI CHÚ 06 // 1765)",
        title: "Bình ngưng tách biệt của James Watt",
        body:
          "Máy hơi nước Newcomen trước đó làm lạnh ngay trong xi-lanh gây thất thoát hơn 80% nhiệt lượng. Năm 1765, James Watt phát minh 'bình ngưng hơi riêng biệt' giữ xi-lanh luôn nóng, giảm 75% lượng than tiêu thụ."
      },
      {
        id: "note-07",
        index: "07",
        anchor: ".dial",
        side: "left",
        dx: 16,
        dy: -86,
        w: 230,
        h: 142,
        label: "(GHI CHÚ 07 // 4 NHÁNH CỔ ĐIỂN)",
        title: "Sự hoàn chỉnh của Vật lí Cổ điển",
        body:
          "Đến cuối thế kỉ XIX, Vật lí cổ điển định hình vững chắc trên 4 trụ cột: Cơ học (Newton), Âm học (sóng cơ), Quang học (Grimaldi – Huygens – Young) và Nhiệt động lực học – Điện từ học (Watt – Faraday – Maxwell)."
      },
      {
        id: "note-08",
        index: "08",
        anchor: ".side-a",
        side: "right",
        dx: -245,
        dy: -86,
        w: 230,
        h: 154,
        label: "(GHI CHÚ 08 // ĐĨA FARADAY 1831)",
        title: "Cơ chế Vật lí của Đĩa đồng Faraday",
        body:
          "Khi đĩa đồng bán kính R quay với tốc độ góc ω trong từ trường đều B vuông góc mặt đĩa, các electron tự do trong đồng chịu lực Lorentz F = q(v × B) dịch chuyển dọc theo bán kính, sinh ra suất điện động cảm ứng E = ½·B·ω·R²."
      },
      {
        id: "note-09",
        index: "09",
        anchor: ".tri",
        side: "left",
        dx: 20,
        dy: 32,
        w: 225,
        h: 152,
        label: "(GHI CHÚ 09 // LỰC CẢN KHÔNG KHÍ)",
        title: "Chân không vs Khí quyển thực tế tại Pisa",
        body:
          "Trong không khí, lực cản khí động học F_d = ½·ρ·C_d·A·v² phụ thuộc diện tích mặt cắt A nhưng không phụ thuộc khối lượng m. Do đó gia tốc thực a = g - F_d/m của quả cầu nặng lớn hơn quả cầu nhẹ một lượng rất nhỏ."
      },
      {
        id: "note-10",
        index: "10",
        anchor: ".deck",
        side: "left",
        dx: -248,
        dy: 16,
        w: 228,
        h: 160,
        label: "(GHI CHÚ 10 // QUẢ TÁO & VOLTAIRE)",
        title: "Chứng cứ sử học: Catherine Barton & Voltaire",
        body:
          "Người cháu gái Catherine Barton chăm sóc Newton lúc tuổi già đã trực tiếp nghe ông kể chuyện cây táo ở Woolsthorpe và truyền lại cho Voltaire. Voltaire in câu chuyện trong cuốn 'Essay on Epic Poetry' (1727, trang 104)."
      },
      {
        id: "note-11",
        index: "11",
        anchor: ".deck",
        side: "right",
        dx: 20,
        dy: 210,
        w: 228,
        h: 152,
        label: "(GHI CHÚ 11 // NHỊ THỨC NEWTON)",
        title: "Nhị thức Newton với số mũ hữu tỉ",
        body:
          "Năm 1665, Newton mở rộng công thức nhị thức (1 + x)ⁿ từ số mũ nguyên dương sang số mũ phân số và số âm bất kì thành chuỗi vô hạn — công cụ toán học giúp ông tính diện tích dưới đường cong và phát minh phép tính vi tích phân."
      },
      {
        id: "note-12",
        index: "12",
        anchor: ".fan",
        side: "right",
        dx: -242,
        dy: 18,
        w: 228,
        h: 154,
        label: "(GHI CHÚ 12 // GRIMALDI 1665)",
        title: "Tác phẩm 'Physico-Mathesis de Lumine' (1665)",
        body:
          "Cuốn sách của linh mục – nhà vật lí Francesco Maria Grimaldi được xuất bản 2 năm sau khi ông mất (1665) tại Bologna. Thuật ngữ Latinh 'Diffractio' (bẻ gãy/tách tia) do ông đặt vẫn được dùng trong mọi ngôn ngữ khoa học hiện đại."
      },
      {
        id: "note-13",
        index: "13",
        anchor: ".win",
        side: "left",
        dx: -178,
        dy: 20,
        w: 218,
        h: 158,
        label: "(GHI CHÚ 13 // TAI BIẾN CỰC TÍM)",
        title: "Định luật Rayleigh–Jeans vs Định luật Planck",
        body:
          "Theo định luật phân bố đều năng lượng cổ điển, mật độ bức xạ tỉ lệ với f² (tần số bình phương), nên ở vùng tử ngoại năng lượng tích phân bằng vô cực! Công thức lượng tử của Planck nhân thêm thừa số 1/(e^(hf/kT) - 1) làm triệt tiêu sự phân kì."
      },
      {
        id: "note-14",
        index: "14",
        anchor: ".win",
        side: "right",
        dx: -42,
        dy: 235,
        w: 222,
        h: 158,
        label: "(GHI CHÚ 14 // EINSTEIN 1919)",
        title: "Nhật thực ngày 29/5/1919 tại đảo Príncipe",
        body:
          "Ảnh chụp cụm sao Hyades gần rìa Mặt Trời bị che khuất của Arthur Eddington xác nhận ánh sáng bị trường hấp dẫn Mặt Trời làm lệch 1.75 giây cung. Báo chí thế giới hôm sau giật tít: 'Cách mạng trong Khoa học — Quan niệm mới về Vũ trụ'."
      },
      {
        id: "note-15",
        index: "15",
        anchor: ".vee",
        side: "left",
        dx: 24,
        dy: 24,
        w: 228,
        h: 150,
        label: "(GHI CHÚ 15 // HỐ ĐEN M87*)",
        title: "8 Đài thiên văn kết nối thành Kính cỡ Trái Đất",
        body:
          "Để chụp được bóng hố đen M87* có kích thước góc chỉ 42 micro-giây cung (tương đương nhìn một quả cam trên bề mặt Mặt Trăng từ Trái Đất), dự án EHT đã dùng kĩ thuật giao thoa VLBI kết nối 8 kính thiên văn vô tuyến trên khắp địa cầu."
      },
      {
        id: "note-16",
        index: "16",
        anchor: ".gauge",
        side: "right",
        dx: -255,
        dy: 90,
        w: 230,
        h: 148,
        label: "(GHI CHÚ 16 // TÍNH LIÊN TỤC)",
        title: "Vật lí Hiện đại không phủ định sạch trơn Cổ điển",
        body:
          "Khi vận tốc v ≪ c và kích thước vật thể lớn hơn rất nhiều so với bước sóng de Broglie (h → 0), các phương trình của Thuyết tương đối và Cơ học lượng tử tự động suy biến chính xác về các định luật của Cơ học Newton."
      },
      {
        id: "note-17",
        index: "17",
        anchor: ".poster",
        side: "left",
        dx: 24,
        dy: 40,
        w: 230,
        h: 148,
        label: "(GHI CHÚ 17 // QUANG ĐIỆN 1921)",
        title: "Công thức Einstein cho Hiệu ứng Quang điện",
        body:
          "Phương trình h·f = A + ½·m·v₀max² của Einstein (1905) giải thích hoàn hảo vì sao hiện tượng quang điện chỉ xảy ra khi tần số ánh sáng kích thích lớn hơn tần số giới hạn f₀ = A/h, bất kể cường độ chùm sáng mạnh đến đâu."
      },
      {
        id: "note-18",
        index: "18",
        anchor: ".field",
        side: "right",
        dx: -250,
        dy: 28,
        w: 228,
        h: 144,
        label: "(GHI CHÚ 18 // SÂN CHƠI MATTER.JS)",
        title: "Tương tác Động lực học & Phản trọng lực",
        body:
          "Bấm trực tiếp vào vùng sân chơi phía dưới để thả rơi 21 thẻ phương trình nền tảng từ Galileo đến Einstein. Khi bạn cuộn chuột nhanh, hệ số trọng lực tạm thời đảo chiều (g_y = -0.2) mô phỏng trạng thái vi trọng lực."
      }
    ],

    /* ------------------------------------------------------------------------
     * 8. CẤU HÌNH 3 TRẠM THỰC HÀNH VẬT LÍ (PISA, ĐĨA FARADAY, BỨC XẠ PLANCK)
     * ------------------------------------------------------------------------ */
    labs: {
      pisa: {
        id: "lab-pisa",
        code: "TRẠM THỰC HÀNH 01 // THÁP NGHIÊNG PISA (1589)",
        title: "Mô phỏng Sự rơi tự do & Kiểm chứng Giả thuyết Aristotle vs Galileo",
        towerHeightM: 56.0,
        gravity: 9.81,
        airDensity: 1.225,
        dragCoeffSphere: 0.47,
        ironDensity: 7870,
        fixedLightMassKg: 2.0,
        defaultHeavyMassKg: 25.0,
        minHeavyMassKg: 2.0,
        maxHeavyMassKg: 50.0,
        hypotheses: [
          {
            id: "hyp-aristotle",
            label: "Giả thuyết A (Aristotle): Quả cầu nặng rơi nhanh gấp nhiều lần quả cầu nhẹ tỉ lệ thuận với khối lượng.",
            isCorrect: false,
            feedback:
              "Chưa chính xác! Kết quả đo thời gian rơi từ độ cao 56m cho thấy quả cầu nặng KHÔNG rơi nhanh gấp bội quả cầu 2kg như Aristotle suy luận chủ quan. Trong chân không, cả hai chạm đất đúng tại t = √(2h/g) ≈ 3.38 giây! Hãy chọn lại giả thuyết của Galileo dựa trên kết quả thực nghiệm."
          },
          {
            id: "hyp-galileo",
            label: "Giả thuyết B (Galileo Galilei): Trong chân không mọi vật rơi với cùng gia tốc g ≈ 9.81 m/s²; trong không khí sự lệch nhỏ chỉ do lực cản khí quyển.",
            isCorrect: true,
            feedback:
              "Chính xác hoàn toàn! Phép đo thực nghiệm xác nhận định luật rơi tự do của Galileo: s = ½·g·t² ⇒ t = √(2h/g) = √(2×56 / 9.81) ≈ 3.38 s không phụ thuộc vào khối lượng m. Trong không khí thực tế, lực cản F_d = ½·ρ·C_d·A·v² chỉ tạo ra độ lệch vài phần trăm giây."
          },
          {
            id: "hyp-lighter",
            label: "Giả thuyết C: Quả cầu nhẹ 2kg luôn chạm đất sớm hơn quả cầu nặng trong cả chân không lẫn không khí.",
            isCorrect: false,
            feedback:
              "Chưa chính xác! Trong chân không hai quả cầu chạm đất cùng lúc (t ≈ 3.38 s). Trong không khí có lực cản F_d, vì gia tốc hiệu dụng a = g - F_d/m nên quả cầu nhẹ bị lực cản làm chậm nhiều hơn một chút so với quả cầu nặng. Hãy đối chiếu lại số đo trên màn hình và chọn giả thuyết của Galileo."
          }
        ],
        emptyWarning:
          "Cảnh báo trạng thái rỗng: Bạn chưa chọn Giả thuyết vật lí trước khi xác nhận kết luận! Vui lòng chọn 1 trong 3 giả thuyết (A, B hoặc C) rồi bấm nút [Kiểm chứng Giả thuyết]."
      },

      faraday: {
        id: "lab-faraday",
        code: "TRẠM THỰC HÀNH 02 // ĐĨA ĐỒNG FARADAY (1831–1832)",
        title: "Máy phát điện Cảm ứng Một chiều Đầu tiên: E_c = ½ · B · ω · R²",
        defaultRpm: 180,
        minRpm: 0,
        maxRpm: 600,
        defaultB: 0.45,
        radiusM: 0.22,
        predictionOptions: [
          {
            id: "pred-zero",
            label: "Phương án A: Dòng điện cảm ứng luôn xuất hiện ngay cả khi đĩa đồng đứng yên (0 RPM) vì có từ trường nam châm.",
            isCorrect: false,
            feedback:
              "Chưa chính xác! Theo định luật cảm ứng điện từ Faraday (1831), từ trường tĩnh không biến thiên và đĩa đứng yên (ω = 0) thì từ thông cắt qua bán kính đĩa bằng 0, suất điện động E_c = ½·B·ω·R² = 0 mV. Hãy kéo thanh trượt tốc độ quay > 0 RPM và chọn lại quy luật đúng."
          },
          {
            id: "pred-linear",
            label: "Phương án B (Định luật Faraday): Suất điện động cảm ứng E_c tỉ lệ thuận với tốc độ góc ω và cảm ứng từ B theo công thức E_c = ½·B·ω·R².",
            isCorrect: true,
            feedback:
              "Chính xác! Khi đĩa đồng quay cắt các đường sức từ của nam châm móng ngựa, mỗi bán kính đóng vai trò một thanh dẫn chuyển động tạo ra suất điện động cảm ứng E_c = ½·B·ω·R² (với ω = 2π·RPM/60). Khi tăng gấp đôi RPM, suất điện động cảm ứng tăng đúng gấp đôi."
          },
          {
            id: "pred-inverse",
            label: "Phương án C: Khi tăng tốc độ quay RPM của đĩa đồng, suất điện động cảm ứng E_c giảm dần về 0.",
            isCorrect: false,
            feedback:
              "Chưa chính xác! Hãy quan sát đồng hồ đo điện áp khi kéo thanh trượt RPM từ 100 lên 600 RPM: tốc độ cắt đường sức từ càng lớn thì suất điện động cảm ứng E_c = ½·B·ω·R² càng tăng chứ không giảm. Vui lòng chọn lại phương án B."
          }
        ],
        emptyWarning:
          "Cảnh báo trạng thái rỗng: Bạn chưa chọn phương án kết luận cho thí nghiệm Đĩa đồng Faraday! Vui lòng chọn 1 phương án dự đoán rồi bấm [Xác nhận Định luật]."
      },

      planck: {
        id: "lab-planck",
        code: "TRẠM THỰC HÀNH 03 // BỨC XẠ VẬT ĐEN & KHỦNG HOẢNG TỬ NGOẠI (1900)",
        title: "So sánh Phổ Cổ điển Rayleigh–Jeans và Phổ Lượng tử Max Planck",
        defaultTempK: 5000,
        minTempK: 3000,
        maxTempK: 7000,
        wienConstantNmK: 2897771.9,
        checkpointOptions: [
          {
            id: "chk-classical",
            label: "Nhận định A: Công thức cổ điển Rayleigh–Jeans hoàn toàn trùng khớp với thực nghiệm ở vùng tử ngoại (bước sóng ngắn λ → 0).",
            isCorrect: false,
            feedback:
              "Chưa chính xác! Nhìn vào đường nét đứt màu đỏ (Rayleigh–Jeans) trên đồ thị phía bên trái (vùng tử ngoại λ < 400 nm): đường cổ điển vọt thẳng lên vô cùng (u → ∞), trái ngược hoàn toàn với đường thực nghiệm giảm về 0. Đó chính là 'Khủng hoảng vùng tử ngoại'. Hãy chọn nhận định đúng về giả thuyết lượng tử của Planck."
          },
          {
            id: "chk-planck",
            label: "Nhận định B (Max Planck 1900): Nhờ giả thuyết năng lượng bức xạ phát ra gián đoạn theo từng lượng tử ε = h·f, đường cong Planck khử hoàn toàn sự phân kì ở vùng tử ngoại và có đỉnh dịch chuyển về bước sóng ngắn khi tăng nhiệt độ T.",
            isCorrect: true,
            feedback:
              "Chính xác! Giả thuyết lượng tử ε = h·f (h = 6.626×10⁻³⁴ J·s) của Max Planck ngày 14/12/1900 làm mật độ năng lượng tiến về 0 khi λ → 0, giải quyết triệt để cuộc khủng hoảng cuối thế kỉ XIX. Đồng thời định luật dịch chuyển Wien cho λ_max = 2.898×10⁶ / T (nm)."
          },
          {
            id: "chk-wien-wrong",
            label: "Nhận định C: Khi tăng nhiệt độ tuyệt đối T từ 3000K lên 7000K, bước sóng ứng với đỉnh bức xạ cực đại λ_max dịch chuyển sang vùng hồng ngoại (bước sóng dài hơn).",
            isCorrect: false,
            feedback:
              "Chưa chính xác! Theo định luật dịch chuyển Wien λ_max = b / T (với b ≈ 2.898×10⁶ nm·K), bước sóng cực đại tỉ lệ nghịch với nhiệt độ T. Khi bạn kéo thanh trượt tăng T từ 3000K (λ_max ≈ 966 nm) lên 7000K (λ_max ≈ 414 nm), đỉnh đồ thị dịch chuyển sang trái (về phía bước sóng ngắn/tử ngoại). Hãy chọn lại Nhận định B."
          }
        ],
        emptyWarning:
          "Cảnh báo trạng thái rỗng: Bạn chưa chọn nhận định phân tích đồ thị bức xạ vật đen! Vui lòng chọn 1 nhận định (A, B hoặc C) trước khi bấm [Kiểm tra Kết luận]."
      }
    },

    /* ------------------------------------------------------------------------
     * 9. 4 CÂU TỰ KIỂM TRA NHẬN THỨC (MT1–MT3) & 3 CÂU QUIZ CHÍNH THỨC NHÓM 1
     * ------------------------------------------------------------------------ */
    selfChecks: [
      {
        id: "sc-01",
        objective: "MT1",
        code: "TỰ KIỂM TRA 01 // MỤC TIÊU MT1",
        question:
          "Sự khác biệt cốt lõi nhất giữa phương pháp nghiên cứu của Galileo Galilei (thế kỉ XVII) so với phương pháp của Aristotle (thời cổ đại) là gì?",
        options: [
          {
            key: "A",
            text: "Galileo chỉ sử dụng suy luận triết học thuần túy, còn Aristotle sử dụng máy móc cơ khí để đo đạc.",
            hint: "Gợi ý sửa sai: Bạn đang nhớ ngược hai nhân vật! Aristotle mới là người dựa vào quan sát trực quan và suy luận chủ quan không làm thí nghiệm, còn Galileo là người thiết lập phương pháp thực nghiệm định lượng."
          },
          {
            key: "B",
            text: "Galileo kết hợp việc đặt giả thuyết với thiết kế thí nghiệm kiểm chứng định lượng (như thí nghiệm rơi tự do tại Tháp nghiêng Pisa và máng nghiêng), thay vì chỉ suy luận chủ quan.",
            hint: ""
          },
          {
            key: "C",
            text: "Galileo bác bỏ hoàn toàn vai trò của Toán học trong Vật lí, chỉ ghi chép mô tả bằng lời văn.",
            hint: "Gợi ý sửa sai: Galileo từng khẳng định 'Cuốn sách tự nhiên được viết bằng ngôn ngữ Toán học' và tìm ra hệ thức toán học s ~ t². Hãy xem lại phần Trục 1.1 & 1.2."
          },
          {
            key: "D",
            text: "Galileo chứng minh rằng vật nặng luôn rơi nhanh gấp nhiều lần vật nhẹ trong chân không.",
            hint: "Gợi ý sửa sai: Quan niệm 'vật nặng rơi nhanh hơn vật nhẹ' là sai lầm của Aristotle mà chính Galileo đã bác bỏ tại Tháp nghiêng Pisa."
          }
        ],
        correctKey: "B",
        emptyMessage: "Bạn chưa chọn đáp án cho Câu tự kiểm tra 01 (MT1). Vui lòng chọn một phương án A, B, C hoặc D.",
        explanation:
          "Đáp án đúng là B (Đạt MT1): Galileo Galilei (1564–1642) được tôn vinh là cha đẻ của Vật lí thực nghiệm vì ông lấy thí nghiệm kiểm chứng định lượng làm tiêu chuẩn tối cao để xác nhận hay bác bỏ giả thuyết khoa học, đồng thời chế tạo kính thiên văn năm 1609 mở đầu kỉ nguyên nghiên cứu vũ trụ."
      },
      {
        id: "sc-02",
        objective: "MT2",
        code: "TỰ KIỂM TRA 02 // MỤC TIÊU MT2",
        question:
          "Vai trò nền tảng của hệ thống Cơ học Newton (1687) đối với Vật lí cổ điển và câu chuyện lịch sử về sự ra đời của Định luật vạn vật hấp dẫn được ghi nhận như thế nào?",
        options: [
          {
            key: "A",
            text: "Cơ học Newton chỉ áp dụng được cho quả táo rơi trên mặt đất nhưng không thể tính được quỹ đạo của Mặt Trăng hay các hành tinh.",
            hint: "Gợi ý sửa sai: Thành tựu vĩ đại nhất của Newton chính là chứng minh cùng một lực hấp dẫn F = G·m₁m₂/r² chi phối cả quả táo rơi trên Trái Đất lẫn chuyển động của Mặt Trăng và các hành tinh."
          },
          {
            key: "B",
            text: "Ba định luật Newton và Định luật vạn vật hấp dẫn tạo nền móng thống nhất cho Cơ học cổ điển; câu chuyện quả táo tại Woolsthorpe được cháu gái của ông là Catherine Barton thuật lại và được Voltaire ghi chép trong 'Essay on Epic Poetry' (1727).",
            hint: ""
          },
          {
            key: "C",
            text: "Newton phát minh ra máy hơi nước năm 1765 và phát hiện ra hiện tượng cảm ứng điện từ năm 1831.",
            hint: "Gợi ý sửa sai: Máy hơi nước được James Watt cải tiến năm 1765, còn cảm ứng điện từ do Michael Faraday phát hiện năm 1831. Hãy xem lại hồ sơ Isaac Newton ở Trục 1.3."
          },
          {
            key: "D",
            text: "Câu chuyện quả táo rơi của Newton chỉ là truyền thuyết dân gian thế kỉ XX, không có bất kì ghi chép lịch sử nào từ người đương thời.",
            hint: "Gợi ý sửa sai: Tư liệu lịch sử xác nhận chính cháu gái Newton là bà Catherine Barton đã nghe ông kể lại và truyền cho nhà triết học Pháp Voltaire ghi vào sách xuất bản năm 1727."
          }
        ],
        correctKey: "B",
        emptyMessage: "Bạn chưa chọn đáp án cho Câu tự kiểm tra 02 (MT2). Vui lòng chọn một phương án A, B, C hoặc D.",
        explanation:
          "Đáp án đúng là B (Đạt MT2): Bộ sách Principia (1687) của Isaac Newton với 3 định luật chuyển động và Định luật vạn vật hấp dẫn là trụ cột của Vật lí cổ điển (cùng các nhánh Âm học, Quang học, Nhiệt động lực học và Điện từ học). Câu chuyện quả táo gợi mở ý tưởng hấp dẫn vươn tới Mặt Trăng được lưu truyền xác thực qua Catherine Barton và Voltaire (1727)."
      },
      {
        id: "sc-03",
        objective: "MT2",
        code: "TỰ KIỂM TRA 03 // MỤC TIÊU MT2 (ĐIỆN TỪ HỌC)",
        question:
          "Chuỗi phát minh từ Pin Volta (1800), thí nghiệm Ørsted – Ampère (1820), Đĩa đồng cảm ứng của Faraday (1831) đến Hệ phương trình Maxwell (1865) đã dẫn tới kết luận trọng đại nào của Vật lí cổ điển?",
        options: [
          {
            key: "A",
            text: "Điện học, Từ học và Quang học là ba lĩnh vực hoàn toàn độc lập, không có bất kì mối liên hệ vật lí nào với nhau.",
            hint: "Gợi ý sửa sai: Ngược lại hoàn toàn! Ørsted chứng minh dòng điện sinh ra từ trường, Faraday chứng minh từ trường biến thiên sinh ra dòng điện, và Maxwell thống nhất cả Điện – Từ – Quang học."
          },
          {
            key: "B",
            text: "Từ trường tĩnh không đổi theo thời gian luôn tự động sinh ra dòng điện xoay chiều trong mọi dây dẫn đứng yên.",
            hint: "Gợi ý sửa sai: Định luật Faraday chỉ rõ dòng điện cảm ứng chỉ xuất hiện khi có sự BIẾN THIÊN từ thông (hoặc dây dẫn/đĩa đồng chuyển động cắt các đường sức từ)."
          },
          {
            key: "C",
            text: "Điện trường và từ trường biến thiên gắn kết chặt chẽ tạo thành trường điện từ thống nhất, lan truyền dưới dạng sóng điện từ với vận tốc ánh sáng (ánh sáng có bản chất là sóng điện từ).",
            hint: ""
          },
          {
            key: "D",
            text: "Pin Volta (1800) là máy phát điện xoay chiều chạy bằng năng lượng hạt nhân đầu tiên.",
            hint: "Gợi ý sửa sai: Pin Volta là nguồn điện một chiều dựa trên phản ứng hóa học giữa các đĩa kẽm và đồng, còn máy phát điện cảm ứng đầu tiên là đĩa đồng của Faraday (1831)."
          }
        ],
        correctKey: "C",
        emptyMessage: "Bạn chưa chọn đáp án cho Câu tự kiểm tra 03 (MT2). Vui lòng chọn một phương án A, B, C hoặc D.",
        explanation:
          "Đáp án đúng là C (Đạt MT2): Nhờ những đóng góp nối tiếp của Galvani, Davy, Volta, Ørsted, Ampère, Faraday và đỉnh cao là hệ 4 phương trình Maxwell (1865), Vật lí cổ điển đã thống nhất thành công Điện học, Từ học và Quang học."
      },
      {
        id: "sc-04",
        objective: "MT3",
        code: "TỰ KIỂM TRA 04 // MỤC TIÊU MT3",
        question:
          "Sự kiện nào đánh dấu cuộc khủng hoảng của Vật lí cổ điển cuối thế kỉ XIX và mở đường cho sự ra đời của Vật lí hiện đại?",
        options: [
          {
            key: "A",
            text: "Sự thất bại của Vật lí cổ điển khi giải thích phổ bức xạ vật đen ở vùng bước sóng ngắn ('khủng hoảng vùng tử ngoại'), được Max Planck giải quyết năm 1900 bằng thuyết lượng tử năng lượng (ε = h·f), tiếp nối bởi Thuyết tương đối của Albert Einstein (1905, 1915).",
            hint: ""
          },
          {
            key: "B",
            text: "Việc Galileo thả hai quả cầu từ Tháp nghiêng Pisa vào năm 1589.",
            hint: "Gợi ý sửa sai: Thí nghiệm Tháp nghiêng Pisa (1589) là mốc mở đầu cho Vật lí thực nghiệm và Vật lí cổ điển ở thế kỉ XVI–XVII, không phải cuộc khủng hoảng cuối thế kỉ XIX."
          },
          {
            key: "C",
            text: "Việc James Watt cải tiến máy hơi nước vào năm 1765.",
            hint: "Gợi ý sửa sai: Máy hơi nước James Watt (1765) thuộc giai đoạn phát triển Nhiệt động lực học cổ điển thế kỉ XVIII. Hãy xem lại phần Khủng hoảng vùng tử ngoại năm 1900."
          },
          {
            key: "D",
            text: "Vật lí cổ điển hoàn toàn chính xác ở mọi cấp độ nguyên tử và vận tốc ánh sáng nên không hề xảy ra cuộc khủng hoảng nào.",
            hint: "Gợi ý sửa sai: Ở vùng tử ngoại, công thức cổ điển Rayleigh–Jeans dẫn tới năng lượng bức xạ tiến ra vô cùng (tai biến cực tím). Chính bế tắc này đã thúc đẩy Max Planck và Albert Einstein khai sinh Vật lí hiện đại."
          }
        ],
        correctKey: "A",
        emptyMessage: "Bạn chưa chọn đáp án cho Câu tự kiểm tra 04 (MT3). Vui lòng chọn một phương án A, B, C hoặc D.",
        explanation:
          "Đáp án đúng là A (Đạt MT3): 'Khủng hoảng vùng tử ngoại' cuối thế kỉ XIX chứng tỏ các định luật cổ điển không còn đúng ở thế giới vi mô. Thuyết lượng tử năng lượng của Max Planck (1900) và Thuyết tương đối của Albert Einstein (1905, 1915) đã mở ra kỉ nguyên Vật lí hiện đại (Vi mô lượng tử, Công nghệ cao bán dẫn/laser và Vũ trụ học vĩ mô như ảnh chụp Hố đen M87*)."
      }
    ],

    quizzes: [
      {
        id: "quiz-01",
        number: "QUIZ 01 // QUANG HỌC SÓNG",
        type: "text",
        question:
          "Nhà bác học nào được ghi nhận phát hiện/nghiên cứu hiện tượng nhiễu xạ ánh sáng và xây dựng lí thuyết sóng ánh sáng trong giai đoạn hình thành Quang học cổ điển?",
        options: [
          {
            key: "A",
            label: "A. Isaac Newton",
            hint: "Gợi ý kiến thức: Isaac Newton nổi tiếng với thí nghiệm tán sắc ánh sáng qua lăng kính và bảo vệ thuyết hạt ánh sáng, không phải tác giả của lí thuyết sóng ánh sáng."
          },
          {
            key: "B",
            label: "B. Christiaan Huygens",
            hint: ""
          },
          {
            key: "C",
            label: "C. James Watt",
            hint: "Gợi ý kiến thức: James Watt là kĩ sư người Scotland cải tiến máy hơi nước (1765) trong lĩnh vực Nhiệt động lực học, không nghiên cứu nhiễu xạ và sóng ánh sáng."
          },
          {
            key: "D",
            label: "D. Alessandro Volta",
            hint: "Gợi ý kiến thức: Alessandro Volta là người phát minh ra Pin Volta (1800) trong lĩnh vực Điện học."
          }
        ],
        correctKey: "B",
        emptyMessage: "Cảnh báo: Bạn chưa chọn phương án trả lời cho Quiz 01! Hãy chọn A, B, C hoặc D rồi bấm [Chấm điểm Quiz 01].",
        explanation:
          "Chính xác — Đáp án B (Christiaan Huygens)! Theo hệ thống kiến thức của bài học: Năm 1665, Francesco Maria Grimaldi là người đầu tiên quan sát và đặt tên hiện tượng nhiễu xạ ánh sáng; tiếp nối thành tựu đó, nhà vật lí người Hà Lan Christiaan Huygens (1629–1695) đã đề xuất Nguyên lí Huygens (1678) và xây dựng hoàn chỉnh Lí thuyết Sóng ánh sáng để giải thích sự truyền sóng, khúc xạ và nhiễu xạ."
      },
      {
        id: "quiz-02",
        number: "QUIZ 02 // ỨNG DỤNG SÓNG ĐIỆN TỪ",
        type: "text",
        question:
          "Dựa trên lí thuyết sóng điện từ của Maxwell và thí nghiệm của Hertz, nhà bác học nào đã chế tạo thành công máy thu thanh (máy thu sóng vô tuyến) đầu tiên vào năm 1895?",
        options: [
          {
            key: "A",
            label: "A. André-Marie Ampère",
            hint: "Gợi ý kiến thức: Ampère (1775–1836) nghiên cứu lực tương tác từ giữa các dòng điện từ năm 1820, trước khi sóng điện từ được tiên đoán."
          },
          {
            key: "B",
            label: "B. Luigi Galvani",
            hint: "Gợi ý kiến thức: Galvani (1737–1798) phát hiện hiện tượng điện sinh học qua thí nghiệm đùi ếch vào thế kỉ XVIII."
          },
          {
            key: "C",
            label: "C. Max Planck",
            hint: "Gợi ý kiến thức: Max Planck là cha đẻ của Thuyết lượng tử năng lượng (1900) giải quyết khủng hoảng vùng tử ngoại."
          },
          {
            key: "D",
            label: "D. Aleksandr Stepanovich Popov",
            hint: ""
          }
        ],
        correctKey: "D",
        emptyMessage: "Cảnh báo: Bạn chưa chọn phương án trả lời cho Quiz 02! Hãy chọn A, B, C hoặc D rồi bấm [Chấm điểm Quiz 02].",
        explanation:
          "Chính xác — Đáp án D (Aleksandr Stepanovich Popov)! Ngày 7/5/1895, nhà vật lí người Nga A. S. Popov đã trình diễn chiếc máy thu sóng vô tuyến (máy thu thanh) đầu tiên sử dụng ống mạt giũa kim loại (coherer) và ăng-ten, mở đầu cho kỉ nguyên thông tin liên lạc vô tuyến hiện đại dựa trên lí thuyết điện từ của Faraday – Maxwell."
      },
      {
        id: "quiz-03",
        number: "QUIZ 03 // NHẬN DIỆN CHÂN DUNG LỊCH SỬ",
        type: "image",
        question:
          "Quan sát 4 bức chân dung lưu trữ dưới đây. Đâu là chân dung của nhà bác học Michael Faraday (1791–1867) — người khám phá hiện tượng cảm ứng điện từ và chế tạo máy phát điện đĩa đồng?",
        options: [
          {
            key: "A",
            label: "Chân dung A",
            personName: "Sir Isaac Newton (1643–1727)",
            image: IMAGES.newton,
            hint: "Gợi ý nhận diện: Bức chân dung A (vẽ năm 1689 bởi Godfrey Kneller) là Sir Isaac Newton — tác giả của 3 định luật cơ học và Định luật vạn vật hấp dẫn. Hãy quan sát lại trang phục thế kỉ XIX của Michael Faraday."
          },
          {
            key: "B",
            label: "Chân dung B",
            personName: "Nikola Tesla (1856–1943)",
            image: IMAGES.tesla,
            hint: "Gợi ý nhận diện: Bức ảnh B chụp năm 1890 là nhà phát minh Nikola Tesla (với bộ ria mép đặc trưng), nổi tiếng với hệ thống điện xoay chiều. Hãy tìm bức tranh sơn dầu năm 1842 vẽ nhà bác học rẽ ngôi giữa của Viện Hoàng gia Anh."
          },
          {
            key: "C",
            label: "Chân dung C",
            personName: "Michael Faraday (1791–1867)",
            image: IMAGES.faraday1842,
            hint: ""
          },
          {
            key: "D",
            label: "Chân dung D",
            personName: "James Clerk Maxwell (1831–1879)",
            image: IMAGES.maxwell,
            hint: "Gợi ý nhận diện: Bức ảnh D có bộ râu quai nón dày là nhà vật lí người Scotland James Clerk Maxwell — người phát triển hệ phương trình Maxwell dựa trên các thí nghiệm của Faraday."
          }
        ],
        correctKey: "C",
        emptyMessage: "Cảnh báo: Bạn chưa chọn bức chân dung nào cho Quiz 03! Vui lòng bấm chọn 1 trong 4 khung ảnh (A, B, C hoặc D).",
        explanation:
          "Chính xác — Đáp án C là chân dung nhà bác học Michael Faraday (bức sơn dầu nổi tiếng do họa sĩ Thomas Phillips vẽ năm 1842, hiện lưu giữ tại Phòng trưng bày Chân dung Quốc gia London)! Từ một người thợ học việc đóng sách tự học, ông đã tìm ra hiện tượng cảm ứng điện từ (1831) và chế tạo đĩa phát điện Faraday."
      }
    ],

    /* ------------------------------------------------------------------------
     * 10. DANH MỤC 21 THẺ CÔNG THỨC RƠI MATTER.JS (.field CLICK-CLACK)
     * ------------------------------------------------------------------------ */
    matterChips: [
      {
        id: "chip-01",
        formula: "s = ½·g·t²",
        name: "Rơi tự do Pisa",
        scientist: "Galileo Galilei",
        year: "1589",
        shape: "rect",
        w: 196,
        h: 54,
        color: "#FFFFFF",
        textColor: "#000000"
      },
      {
        id: "chip-02",
        formula: "v = g · t",
        name: "Vận tốc rơi tự do",
        scientist: "Galileo Galilei",
        year: "1604",
        shape: "circle",
        w: 112,
        h: 112,
        color: "#E0DDBF",
        textColor: "#000000"
      },
      {
        id: "chip-03",
        formula: "T = 2π·√(l/g)",
        name: "Chu kì con lắc đơn",
        scientist: "Galileo & Huygens",
        year: "1656",
        shape: "rect",
        w: 210,
        h: 54,
        color: "#000000",
        textColor: "#FFFFFF"
      },
      {
        id: "chip-04",
        formula: "sin θ = m·λ / a",
        name: "Nhiễu xạ ánh sáng",
        scientist: "F. M. Grimaldi",
        year: "1665",
        shape: "hexagon",
        w: 132,
        h: 116,
        color: "#FFFFFF",
        textColor: "#000000"
      },
      {
        id: "chip-05",
        formula: "F = m · a",
        name: "Định luật II Newton",
        scientist: "Isaac Newton",
        year: "1687",
        shape: "rect",
        w: 184,
        h: 56,
        color: "#E63B2E",
        textColor: "#FFFFFF"
      },
      {
        id: "chip-06",
        formula: "F₁₂ = -F₂₁",
        name: "Định luật III Newton",
        scientist: "Isaac Newton",
        year: "1687",
        shape: "triangle",
        w: 136,
        h: 122,
        color: "#E0DDBF",
        textColor: "#000000"
      },
      {
        id: "chip-07",
        formula: "F = G·m₁m₂ / r²",
        name: "Vạn vật hấp dẫn",
        scientist: "Isaac Newton",
        year: "1687",
        shape: "rect",
        w: 224,
        h: 56,
        color: "#FFFFFF",
        textColor: "#000000"
      },
      {
        id: "chip-08",
        formula: "(a+b)ⁿ = ∑Cₖ·aⁿ⁻ᵏbᵏ",
        name: "Nhị thức Newton",
        scientist: "Isaac Newton",
        year: "1665",
        shape: "rect",
        w: 238,
        h: 54,
        color: "#000000",
        textColor: "#FFFFFF"
      },
      {
        id: "chip-09",
        formula: "ΔU = A + Q",
        name: "Nguyên lí I Nhiệt động lực",
        scientist: "Watt – Joule – Clausius",
        year: "1765",
        shape: "hexagon",
        w: 136,
        h: 118,
        color: "#E0DDBF",
        textColor: "#000000"
      },
      {
        id: "chip-10",
        formula: "H = A / Q₁",
        name: "Hiệu suất máy hơi nước",
        scientist: "James Watt",
        year: "1765",
        shape: "circle",
        w: 114,
        h: 114,
        color: "#FFFFFF",
        textColor: "#000000"
      },
      {
        id: "chip-11",
        formula: "U = E - I · r",
        name: "Nguồn điện Pin Volta",
        scientist: "Alessandro Volta",
        year: "1800",
        shape: "rect",
        w: 196,
        h: 54,
        color: "#000000",
        textColor: "#FFFFFF"
      },
      {
        id: "chip-12",
        formula: "B = μ₀·I / (2π·r)",
        name: "Từ trường dòng điện",
        scientist: "H. C. Ørsted",
        year: "1820",
        shape: "rect",
        w: 214,
        h: 54,
        color: "#FFFFFF",
        textColor: "#000000"
      },
      {
        id: "chip-13",
        formula: "F = B·I·l·sinθ",
        name: "Lực điện từ Ampère",
        scientist: "A.-M. Ampère",
        year: "1820",
        shape: "triangle",
        w: 138,
        h: 124,
        color: "#E0DDBF",
        textColor: "#000000"
      },
      {
        id: "chip-14",
        formula: "e_c = -dΦ / dt",
        name: "Cảm ứng điện từ",
        scientist: "Michael Faraday",
        year: "1831",
        shape: "rect",
        w: 206,
        h: 56,
        color: "#E63B2E",
        textColor: "#FFFFFF"
      },
      {
        id: "chip-15",
        formula: "E = ½·B·ω·R²",
        name: "Đĩa đồng Faraday",
        scientist: "Michael Faraday",
        year: "1832",
        shape: "circle",
        w: 122,
        h: 122,
        color: "#FFFFFF",
        textColor: "#000000"
      },
      {
        id: "chip-16",
        formula: "c = 1 / √(ε₀·μ₀)",
        name: "Vận tốc sóng điện từ",
        scientist: "J. C. Maxwell",
        year: "1865",
        shape: "rect",
        w: 218,
        h: 54,
        color: "#000000",
        textColor: "#FFFFFF"
      },
      {
        id: "chip-17",
        formula: "ε = h · f",
        name: "Lượng tử năng lượng",
        scientist: "Max Planck",
        year: "1900",
        shape: "hexagon",
        w: 134,
        h: 118,
        color: "#E63B2E",
        textColor: "#FFFFFF"
      },
      {
        id: "chip-18",
        formula: "λ_max · T = b",
        name: "Định luật dịch chuyển Wien",
        scientist: "Wien & Planck",
        year: "1900",
        shape: "rect",
        w: 204,
        h: 54,
        color: "#E0DDBF",
        textColor: "#000000"
      },
      {
        id: "chip-19",
        formula: "h·f = A + ½mv²",
        name: "Phương trình Quang điện",
        scientist: "Albert Einstein",
        year: "1905",
        shape: "rect",
        w: 216,
        h: 54,
        color: "#FFFFFF",
        textColor: "#000000"
      },
      {
        id: "chip-20",
        formula: "E = m · c²",
        name: "Năng lượng – Khối lượng",
        scientist: "Albert Einstein",
        year: "1905",
        shape: "circle",
        w: 120,
        h: 120,
        color: "#000000",
        textColor: "#FFFFFF"
      },
      {
        id: "chip-21",
        formula: "G_μν = (8πG/c⁴)·T_μν",
        name: "Phương trình Trường hấp dẫn",
        scientist: "Albert Einstein",
        year: "1915",
        shape: "rect",
        w: 244,
        h: 56,
        color: "#E0DDBF",
        textColor: "#000000"
      }
    ]
  };
})(window);