/**
 * =========================================================================
 * CẤU HÌNH TRUNG TÂM NGOẠI NGỮ YENA — LỊCH KHAI GIẢNG ĐẦU NĂM 2027
 * (Tham khảo bố cục lịch khai giảng trực quan kiểu bke.edu.vn/lich/)
 * =========================================================================
 * Toàn bộ thông tin dưới đây là DỮ LIỆU GIẢ ĐỊNH để xem trước tổng thể.
 * Khi có lịch thực tế, bạn chỉ cần chỉnh trực tiếp trong file này.
 */

window.YENA_CONFIG = {
  /**
   * 1. KẾT NỐI GOOGLE SHEETS
   * Dán URL Web App từ Google Apps Script (kết thúc bằng /exec) vào đây.
   * Để trống '' để chạy Chế độ Demo (lưu tạm trên trình duyệt & xem bảng mô phỏng).
   */
  GOOGLE_SHEET_WEBHOOK_URL: 'https://script.google.com/macros/s/AKfycbymm0r-gQ6Xaycyg4ka3xD0GdrHFZrTroF_mYAAFGTDF3R4nO2W0AxMZjkHRQQOzv2v/exec',

  /**
   * 2. THÔNG TIN TRUNG TÂM (GIẢ ĐỊNH — CHỈNH SỬA SAU)
   */
  CENTER_INFO: {
    brandName: 'Yena Language Center',
    shortName: 'Trung tâm Ngoại ngữ Yena',
    heroTitle: 'Lịch khai giảng và các khóa học đầu năm 2027 tại Yena',
    heroSubtitle:
      'Cập nhật liên tục lịch khai giảng các lớp Tiếng Anh Giao Tiếp, Tiếng Hàn TOPIK và Tiếng Trung HSK theo mô hình sĩ số nhỏ 10–14 học viên, thực hành phản xạ chuyên sâu.',
    hotline: '0901 234 567',
    hotlineRaw: '0901234567',
    zaloUrl: 'https://zalo.me/0901234567',
    messengerUrl: 'https://m.me/yenalanguagecenter',
    email: 'tuyensinh@yena.edu.vn',
    workingHours: '08:00 – 21:00 (Thứ 2 – Chủ nhật)',
    addresses: [
      {
        label: 'Cơ sở 1 (Quận 5)',
        detail: 'Số 128 Nguyễn Văn Cừ, Quận 5, TP. HCM (Giả định)'
      },
      {
        label: 'Cơ sở 2 (Phú Nhuận)',
        detail: 'Số 45 Lê Văn Sỹ, Quận Phú Nhuận, TP. HCM (Giả định)'
      }
    ]
  },

  /**
   * 3. BA NHÓM NGÔN NGỮ CHỦ ĐẠO (Gắn liền 3 chấm màu trên logo Yena)
   */
  LANGUAGES: {
    en: {
      id: 'en',
      name: 'Tiếng Anh Giao Tiếp',
      shortName: 'Tiếng Anh',
      badge: 'Tiếng Anh',
      dotColor: '#7DCBD5',
      accent: '#238B99',
      softBg: '#EAF7F9',
      gradient: 'linear-gradient(155deg, #2897A6 0%, #1F6F80 100%)'
    },
    kr: {
      id: 'kr',
      name: 'Tiếng Hàn TOPIK',
      shortName: 'Tiếng Hàn',
      badge: 'Tiếng Hàn TOPIK',
      dotColor: '#E77B8A',
      accent: '#C4485A',
      softBg: '#FDF0F2',
      gradient: 'linear-gradient(155deg, #E26B7C 0%, #BA4153 100%)'
    },
    cn: {
      id: 'cn',
      name: 'Tiếng Trung HSK',
      shortName: 'Tiếng Trung',
      badge: 'Tiếng Trung HSK',
      dotColor: '#DEC96C',
      accent: '#9A7914',
      softBg: '#FCF7E3',
      gradient: 'linear-gradient(155deg, #D5B342 0%, #A98419 100%)'
    }
  },

  /**
   * 4. ĐỘI NGŨ GIẢNG VIÊN (GIẢ ĐỊNH — THAM KHẢO MỤC NGƯỜI GIẢNG BKE)
   */
  INSTRUCTORS: [
    {
      id: 'yena',
      name: 'Cô Yena',
      role: 'Giám đốc học thuật · Tiếng Hàn TOPIK',
      tag: 'Giảng viên sáng lập',
      lang: 'kr',
      initials: 'YN',
      avatarBg: 'linear-gradient(145deg, #E77B8A, #B84354)',
      stats: [
        { value: '8+ năm', label: 'Giảng dạy tiếng Hàn' },
        { value: 'TOPIK 6', label: 'Chuẩn phát âm Seoul' }
      ],
      bio: [
        'Tốt nghiệp chuyên ngành Ngôn ngữ & Văn hóa Hàn Quốc, từng sinh sống và làm việc tại Seoul.',
        'Trực tiếp biên soạn giáo trình luyện thi TOPIK I & II rút gọn, tập trung thực hành phản xạ nói và chấm sửa bài viết câu 51–54 sát đề thi thật.',
        'Đã đồng hành cùng hơn 1.200 học viên đạt TOPIK 3–5 phục vụ du học và làm việc tại doanh nghiệp Hàn Quốc.'
      ]
    },
    {
      id: 'minh-quan',
      name: 'Thầy Minh Quân',
      role: 'Trưởng bộ môn Tiếng Anh Giao Tiếp',
      tag: 'IELTS 8.5 · TESOL',
      lang: 'en',
      initials: 'MQ',
      avatarBg: 'linear-gradient(145deg, #7DCBD5, #1E7B88)',
      stats: [
        { value: '7+ năm', label: 'Đào tạo giao tiếp & IELTS' },
        { value: 'IELTS 8.5', label: 'Chứng chỉ TESOL quốc tế' }
      ],
      bio: [
        'Chuyên gia chuẩn hóa phát âm IPA và xây dựng phản xạ nói tiếng Anh cho người mất gốc và người đi làm.',
        'Phương pháp học qua tình huống mô phỏng công sở, thuyết trình và phỏng vấn thực tế giúp học viên vượt qua rào cản tâm lý chỉ sau 8 tuần.'
      ]
    },
    {
      id: 'thanh-truc',
      name: 'Cô Thanh Trúc',
      role: 'Trưởng bộ môn Tiếng Trung HSK',
      tag: 'Thạc sĩ · HSK 6',
      lang: 'cn',
      initials: 'TT',
      avatarBg: 'linear-gradient(145deg, #DEC96C, #9A7914)',
      stats: [
        { value: '6+ năm', label: 'Giảng dạy HSK & Thương mại' },
        { value: 'HSK 6', label: 'Tốt nghiệp ĐH tại Thượng Hải' }
      ],
      bio: [
        'Sở hữu phương pháp dạy nhớ chữ Hán theo bộ thủ và chiết tự logic giúp người mới thuộc 300–600 chữ Hán nhẹ nhàng.',
        'Giàu kinh nghiệm thực chiến về tiếng Trung thương mại, đàm phán nhà cung cấp và luyện thi HSK/HSKK chuẩn mới.'
      ]
    },
    {
      id: 'jihoon',
      name: 'Thầy Park Ji-hoon',
      role: 'Giảng viên bản ngữ · Giao tiếp & Luyện nói',
      tag: 'Giảng viên bản ngữ',
      lang: 'kr',
      initials: 'JH',
      avatarBg: 'linear-gradient(145deg, #2E3B5E, #1F2944)',
      stats: [
        { value: '5+ năm', label: 'Giảng dạy tại Việt Nam' },
        { value: '100%', label: 'Sửa phát âm & ngữ điệu tự nhiên' }
      ],
      bio: [
        'Phụ trách các buổi thực hành giao tiếp chuyên sâu, sửa ngữ điệu tự nhiên như người bản xứ và văn hóa ứng xử công sở Hàn Quốc.',
        'Phong cách lớp học năng động, gần gũi giúp học viên tự tin mở lời ngay từ những buổi đầu tiên.'
      ]
    }
  ],

  /**
   * 5. DANH SÁCH KHÓA HỌC KHAI GIẢNG ĐẦU NĂM 2027 (GIẢ ĐỊNH)
   * - startDateISO: 'YYYY-MM-DD' dùng để gắn trực tiếp lên Lịch Mini-Calendar!
   * - formatType: 'offline' | 'zoom' | 'hybrid'
   */
  COURSES_2027: [
    // ================= THÁNG 01 / 2027 (Đợt 1 - Trước Tết) =================
    {
      id: 'en-reflex-0106',
      lang: 'en',
      code: 'EN-GT01',
      title: 'Tiếng Anh Giao Tiếp Phản Xạ (Mất gốc – A2)',
      subtitle: 'Chuẩn hóa phát âm IPA, phá bỏ nỗi sợ nói và phản xạ 30+ tình huống đời sống',
      startDateISO: '2027-01-06',
      endDateShort: '03/03',
      schedule: 'T2 – T4 – T6 · 18:30 – 20:30',
      defaultSlot: 'Tối T2-T4-T6 (18:30 – 20:30)',
      duration: '24 buổi (2 tháng)',
      instructorId: 'minh-quan',
      formatType: 'hybrid',
      formatLabel: 'Tại lớp & Zoom',
      location: 'Cơ sở Quận 5 & Online qua Zoom',
      originalPrice: '4.200.000đ',
      promoPrice: '3.590.000đ',
      seatsLeft: 4,
      totalSeats: 12,
      promoBadge: 'Ưu đãi -15%',
      highlights: [
        'Chuẩn hóa toàn bộ 44 âm IPA & ngữ điệu tự nhiên ngay tháng đầu',
        '70% thời lượng thực hành hội thoại theo cặp và nhóm nhỏ',
        'Sĩ số tối đa 12 học viên, giáo viên sửa lỗi phát âm trực tiếp'
      ]
    },
    {
      id: 'kr-sc1-0108',
      lang: 'kr',
      code: 'KR-SC01',
      title: 'Tiếng Hàn Sơ Cấp 1 — Từ Bảng Chữ Cái Hangul',
      subtitle: 'Đọc viết thành thạo sau 4 buổi, giao tiếp cơ bản chuẩn giọng Seoul cùng Cô Yena',
      startDateISO: '2027-01-08',
      endDateShort: '05/03',
      schedule: 'T2 – T4 – T6 · 18:30 – 20:30',
      defaultSlot: 'Tối T2-T4-T6 (18:30 – 20:30)',
      duration: '24 buổi (2 tháng)',
      instructorId: 'yena',
      formatType: 'hybrid',
      formatLabel: 'Tại lớp & Zoom',
      location: 'Cơ sở Quận 5 & Online qua Zoom',
      originalPrice: '3.900.000đ',
      promoPrice: '3.300.000đ',
      seatsLeft: 3,
      totalSeats: 12,
      promoBadge: 'Sắp đủ lớp',
      highlights: [
        'Nắm vững quy tắc ghép chữ & biến âm tiếng Hàn chuẩn Seoul',
        'Giáo trình tổng hợp cải tiến độc quyền tại Yena',
        'Có buổi thực hành giao tiếp trực tiếp với giáo viên bản ngữ'
      ]
    },
    {
      id: 'cn-hsk12-0109',
      lang: 'cn',
      code: 'CN-HSK12',
      title: 'Tiếng Trung HSK 1–2 Nền Tảng Cho Người Mới',
      subtitle: 'Chuẩn phát âm Pinyin, nhớ nhanh 300+ chữ Hán qua bộ thủ & giao tiếp cơ bản',
      startDateISO: '2027-01-09',
      endDateShort: '20/03',
      schedule: 'T7 – CN · 09:00 – 11:30',
      defaultSlot: 'Cuối tuần T7-CN (09:00 – 11:30)',
      duration: '28 buổi (2,5 tháng)',
      instructorId: 'thanh-truc',
      formatType: 'offline',
      formatLabel: 'Học tại lớp',
      location: 'Cơ sở Phú Nhuận (45 Lê Văn Sỹ)',
      originalPrice: '4.100.000đ',
      promoPrice: '3.480.000đ',
      seatsLeft: 5,
      totalSeats: 12,
      promoBadge: 'Lớp cuối tuần',
      highlights: [
        'Chuẩn 4 thanh điệu Pinyin và phản xạ nghe nói ngay tuần đầu',
        'Học nhớ chữ Hán qua chiết tự, tặng vở tập viết & bộ flashcard',
        'Lịch cuối tuần tối ưu cho sinh viên và người đi làm'
      ]
    },
    {
      id: 'en-office-0112',
      lang: 'en',
      code: 'EN-BZ02',
      title: 'Tiếng Anh Giao Tiếp Công Sở & Thuyết Trình (B1)',
      subtitle: 'Họp trực tuyến, viết email chuyên nghiệp, đàm phán & phỏng vấn tiếng Anh',
      startDateISO: '2027-01-12',
      endDateShort: '25/03',
      schedule: 'T3 – T5 – T7 · 19:00 – 21:00',
      defaultSlot: 'Tối T3-T5-T7 (19:00 – 21:00)',
      duration: '30 buổi (2,5 tháng)',
      instructorId: 'minh-quan',
      formatType: 'zoom',
      formatLabel: 'Học qua Zoom',
      location: 'Học trực tuyến tương tác qua Zoom',
      originalPrice: '5.400.000đ',
      promoPrice: '4.590.000đ',
      seatsLeft: 5,
      totalSeats: 12,
      promoBadge: 'Ưu đãi -15%',
      highlights: [
        'Bộ mẫu email, báo cáo và kịch bản họp chuẩn môi trường quốc tế',
        'Luyện thuyết trình 1:1 và nhận video phản hồi phát âm mỗi tuần',
        'Có bản ghi buổi học để ôn lại bất kỳ lúc nào'
      ]
    },
    {
      id: 'kr-topik1-0114',
      lang: 'kr',
      code: 'KR-TP01',
      title: 'Luyện Thi Tiếng Hàn TOPIK I (Mục tiêu Cấp 2)',
      subtitle: 'Tổng ôn 1.200 từ vựng, cấu trúc ngữ pháp cốt lõi & chiến thuật đạt 160+/200 điểm',
      startDateISO: '2027-01-14',
      endDateShort: '30/03',
      schedule: 'T3 – T5 – T7 · 19:00 – 21:00',
      defaultSlot: 'Tối T3-T5-T7 (19:00 – 21:00)',
      duration: '30 buổi (2,5 tháng)',
      instructorId: 'yena',
      formatType: 'hybrid',
      formatLabel: 'Tại lớp & Zoom',
      location: 'Cơ sở Quận 5 & Online qua Zoom',
      originalPrice: '4.800.000đ',
      promoPrice: '4.080.000đ',
      seatsLeft: 4,
      totalSeats: 12,
      promoBadge: 'Thi kỳ 04/2027',
      highlights: [
        'Bám sát cấu trúc đề thi TOPIK I mới nhất các năm gần đây',
        'Thi thử định kỳ 2 tuần/lần kèm bảng phân tích điểm yếu từng kỹ năng',
        'Nghỉ Tết 2027 được cộng bù đủ buổi, không gián đoạn tiến độ'
      ]
    },

    // ================= THÁNG 02 / 2027 (Đợt 2 - Sau Tết Nguyên Đán) =================
    {
      id: 'cn-hsk34-0216',
      lang: 'cn',
      code: 'CN-HSK34',
      title: 'Tiếng Trung HSK 3–4 & Luyện Nói HSKK Trung Cấp',
      subtitle: 'Làm chủ 1.200 từ vựng HSK 4, cấu trúc câu phức & cam kết đầu ra chứng chỉ',
      startDateISO: '2027-02-16',
      endDateShort: '15/05',
      schedule: 'T3 – T5 – T7 · 19:00 – 21:00',
      defaultSlot: 'Tối T3-T5-T7 (19:00 – 21:00)',
      duration: '36 buổi (3 tháng)',
      instructorId: 'thanh-truc',
      formatType: 'hybrid',
      formatLabel: 'Tại lớp & Zoom',
      location: 'Cơ sở Phú Nhuận & Online qua Zoom',
      originalPrice: '5.800.000đ',
      promoPrice: '4.930.000đ',
      seatsLeft: 6,
      totalSeats: 12,
      promoBadge: 'Khai giảng Sau Tết',
      highlights: [
        'Luyện trọn bộ Nghe – Đọc – Viết HSK 4 kết hợp nói HSKK Trung cấp',
        'Hệ thống đề thi thử mô phỏng máy tính sát 95% đề thật',
        'Tư vấn định hướng học bổng & việc làm khối doanh nghiệp Hoa ngữ'
      ]
    },
    {
      id: 'en-ielts-0217',
      lang: 'en',
      code: 'EN-IE03',
      title: 'Tiếng Anh Nền Tảng & Pre-IELTS 5.5+',
      subtitle: 'Hệ thống hóa ngữ pháp học thuật, phát triển đồng đều 4 kỹ năng cho người mới thi IELTS',
      startDateISO: '2027-02-17',
      endDateShort: '28/05',
      schedule: 'T2 – T4 – T6 · 18:30 – 20:30',
      defaultSlot: 'Tối T2-T4-T6 (18:30 – 20:30)',
      duration: '32 buổi (3 tháng)',
      instructorId: 'minh-quan',
      formatType: 'offline',
      formatLabel: 'Học tại lớp',
      location: 'Cơ sở Quận 5 (128 Nguyễn Văn Cừ)',
      originalPrice: '6.800.000đ',
      promoPrice: '5.780.000đ',
      seatsLeft: 7,
      totalSeats: 14,
      promoBadge: 'Khai giảng Sau Tết',
      highlights: [
        'Xây nền vững chắc từ vựng học thuật theo 14 chủ đề trọng tâm',
        'Chấm chữa Writing & Speaking 1:1 chi tiết theo tiêu chí giám khảo',
        'Tặng kèm 4 buổi thi thử IELTS full 4 kỹ năng miễn phí'
      ]
    },
    {
      id: 'kr-topik2-0218',
      lang: 'kr',
      code: 'KR-TP02',
      title: 'Luyện Thi TOPIK II Cấp Tốc (Mục tiêu Cấp 3–4)',
      subtitle: 'Chuyên sâu Đọc hiểu tốc độ cao & kỹ năng Viết câu 51–54 đạt điểm tối ưu',
      startDateISO: '2027-02-18',
      endDateShort: '22/05',
      schedule: 'T3 – T5 – T7 · 19:00 – 21:00',
      defaultSlot: 'Tối T3-T5-T7 (19:00 – 21:00)',
      duration: '36 buổi (3 tháng)',
      instructorId: 'yena',
      formatType: 'hybrid',
      formatLabel: 'Tại lớp & Zoom',
      location: 'Cơ sở Quận 5 & Online qua Zoom',
      originalPrice: '6.200.000đ',
      promoPrice: '5.270.000đ',
      seatsLeft: 5,
      totalSeats: 12,
      promoBadge: 'Cam kết đầu ra',
      highlights: [
        'Cô Yena trực tiếp chấm sửa từng bài viết câu 53 & 54 hằng tuần',
        'Tổng hợp công thức mở bài – lập luận – kết bài ăn điểm cao',
        'Đáp ứng mục tiêu thi TOPIK kỳ tháng 5 và tháng 7/2027'
      ]
    },
    {
      id: 'cn-biz-0220',
      lang: 'cn',
      code: 'CN-TM01',
      title: 'Tiếng Trung Giao Tiếp Thương Mại & Nhập Hàng',
      subtitle: 'Thực chiến đàm phán giá, đặt hàng 1688/Taobao & giao tiếp đối tác qua WeChat',
      startDateISO: '2027-02-20',
      endDateShort: '16/05',
      schedule: 'T7 – CN · 09:00 – 11:30',
      defaultSlot: 'Cuối tuần T7-CN (09:00 – 11:30)',
      duration: '24 buổi (3 tháng)',
      instructorId: 'thanh-truc',
      formatType: 'zoom',
      formatLabel: 'Học qua Zoom',
      location: 'Học trực tuyến tương tác qua Zoom',
      originalPrice: '4.900.000đ',
      promoPrice: '4.160.000đ',
      seatsLeft: 8,
      totalSeats: 14,
      promoBadge: 'Dành cho người đi làm',
      highlights: [
        'Tập trung từ vựng báo giá, vận chuyển, thanh toán, kiểm hàng',
        'Luyện nhắn tin & gọi thoại trực tiếp xử lý tình huống thực tế',
        'Phù hợp chủ shop, nhân sự xuất nhập khẩu và kinh doanh online'
      ]
    },
    {
      id: 'kr-talk-0224',
      lang: 'kr',
      code: 'KR-GT02',
      title: 'Tiếng Hàn Giao Tiếp Thực Chiến Với Giảng Viên Bản Ngữ',
      subtitle: 'Luyện phản xạ nghe nói tự nhiên, phỏng vấn & ứng xử công sở Hàn Quốc',
      startDateISO: '2027-02-24',
      endDateShort: '23/04',
      schedule: 'T2 – T4 – T6 · 19:00 – 20:30',
      defaultSlot: 'Tối T2-T4-T6 (18:30 – 20:30)',
      duration: '24 buổi (2 tháng)',
      instructorId: 'jihoon',
      formatType: 'offline',
      formatLabel: 'Học tại lớp',
      location: 'Cơ sở Quận 5 (128 Nguyễn Văn Cừ)',
      originalPrice: '4.600.000đ',
      promoPrice: '3.910.000đ',
      seatsLeft: 4,
      totalSeats: 10,
      promoBadge: 'Sĩ số 10 HV',
      highlights: [
        '100% tương tác trực tiếp cùng Thầy Park Ji-hoon tại lớp',
        'Chỉnh ngữ điệu, kính ngữ và cách diễn đạt tự nhiên như người Hàn',
        'Phù hợp học viên đã hoàn thành Sơ cấp 1 trở lên'
      ]
    },

    // ================= THÁNG 03 / 2027 (Đợt 3 - Dự kiến) =================
    {
      id: 'en-morning-0303',
      lang: 'en',
      code: 'EN-SA01',
      title: 'Tiếng Anh Giao Tiếp Ca Sáng (Cho Sinh Viên)',
      subtitle: 'Luyện phát âm chuẩn, phản xạ giao tiếp tự tin trong khung giờ sáng nhẹ nhàng',
      startDateISO: '2027-03-03',
      endDateShort: '30/04',
      schedule: 'T2 – T4 – T6 · 08:30 – 10:30',
      defaultSlot: 'Sáng T2-T4-T6 (08:30 – 10:30)',
      duration: '24 buổi (2 tháng)',
      instructorId: 'minh-quan',
      formatType: 'offline',
      formatLabel: 'Học tại lớp',
      location: 'Cơ sở Phú Nhuận (45 Lê Văn Sỹ)',
      originalPrice: '3.900.000đ',
      promoPrice: '3.310.000đ',
      seatsLeft: 8,
      totalSeats: 12,
      promoBadge: 'Ưu đãi Sinh viên',
      highlights: [
        'Học phí tiết kiệm dành riêng cho học sinh – sinh viên',
        'Thực hành nói nhóm, đóng vai tình huống & mini-presentation mỗi tuần',
        'Tặng bộ tài liệu luyện nghe chép chính tả độc quyền'
      ]
    },
    {
      id: 'kr-sc2-0308',
      lang: 'kr',
      code: 'KR-SC02',
      title: 'Tiếng Hàn Sơ Cấp 2 — Nâng Cao Phản Xạ & Ngữ Pháp',
      subtitle: 'Mở rộng 600+ từ vựng, làm chủ câu nối và tự tin giao tiếp sinh hoạt – du lịch',
      startDateISO: '2027-03-08',
      endDateShort: '05/05',
      schedule: 'T2 – T4 – T6 · 18:30 – 20:30',
      defaultSlot: 'Tối T2-T4-T6 (18:30 – 20:30)',
      duration: '24 buổi (2 tháng)',
      instructorId: 'yena',
      formatType: 'zoom',
      formatLabel: 'Học qua Zoom',
      location: 'Học trực tuyến tương tác qua Zoom',
      originalPrice: '4.200.000đ',
      promoPrice: '3.570.000đ',
      seatsLeft: 7,
      totalSeats: 12,
      promoBadge: 'Mở đăng ký sớm',
      highlights: [
        'Chuyển tiếp mượt mà từ Sơ cấp 1 lên nền tảng chuẩn bị thi TOPIK I',
        'Học online linh hoạt nhưng vẫn kiểm tra nói 1:1 từng buổi',
        'Nhóm Zalo trợ giảng hỗ trợ chấm phát âm hằng ngày'
      ]
    }
  ],

  /**
   * 6. KHUNG LỊCH HỌC ĐỂ HỌC VIÊN CHỌN TRONG FORM ĐĂNG KÝ
   */
  SCHEDULE_OPTIONS: [
    'Sáng T2-T4-T6 (08:30 – 10:30)',
    'Chiều T2-T4-T6 (14:30 – 16:30)',
    'Tối T2-T4-T6 (18:30 – 20:30)',
    'Tối T3-T5-T7 (19:00 – 21:00)',
    'Cuối tuần T7-CN (09:00 – 11:30)',
    'Linh hoạt / Cần tư vấn thêm'
  ],

  /**
   * 7. CẢM NHẬN HỌC VIÊN (GIẢ ĐỊNH)
   */
  TESTIMONIALS: [
    {
      name: 'Nguyễn Minh Anh',
      course: 'Học viên Tiếng Hàn TOPIK II · Đạt TOPIK 4',
      avatarBg: '#FDF0F2',
      avatarColor: '#B84354',
      initials: 'MA',
      quote:
        'Lớp ở Yena ít người nên buổi nào cũng được cô Yena sửa phát âm và chấm bài viết câu 54 rất kỹ. Lịch khai giảng và lộ trình rõ ràng giúp mình kịp đạt TOPIK 4 để nộp hồ sơ du học Hàn Quốc.'
    },
    {
      name: 'Trần Quốc Bảo',
      course: 'Học viên Tiếng Anh Giao Tiếp Công Sở',
      avatarBg: '#EAF7F9',
      avatarColor: '#1E7B88',
      initials: 'QB',
      quote:
        'Trước đây mình rất ngại nói dù đọc hiểu tạm ổn. Học với thầy Quân được thực hành phản xạ liên tục qua các tình huống họp hành thực tế, sau 2 tháng mình đã tự tin thuyết trình bằng tiếng Anh.'
    },
    {
      name: 'Lê Thảo Vy',
      course: 'Học viên Tiếng Trung HSK 3–4 · 268/300 điểm',
      avatarBg: '#FCF7E3',
      avatarColor: '#9A7914',
      initials: 'TV',
      quote:
        'Thích nhất cách cô Trúc dạy nhớ chữ Hán theo bộ thủ và câu chuyện, học rất nhẹ đầu mà nhớ lâu. Hôm nào bận tăng ca mình đều được hỗ trợ chuyển ca học bù rất linh hoạt.'
    },
    {
      name: 'Phạm Hoàng Nam',
      course: 'Học viên Tiếng Hàn Giao Tiếp Bản Ngữ',
      avatarBg: '#EEF2F8',
      avatarColor: '#1F2944',
      initials: 'HN',
      quote:
        'Học lớp giao tiếp cùng thầy Ji-hoon cực kỳ thoải mái. Thầy chỉnh từng ngữ điệu nhỏ nhất và dạy cả cách nói chuyện tự nhiên trong công ty Hàn, đi làm áp dụng được ngay.'
    }
  ],

  /**
   * 8. CÂU HỎI THƯỜNG GẶP (GIẢ ĐỊNH)
   */
  FAQS: [
    {
      q: 'Mình chưa rõ trình độ hiện tại thì nên đăng ký khóa nào?',
      a: 'Bạn chỉ cần chọn mục "Cần tư vấn chọn khóa & test đầu vào miễn phí" trong biểu mẫu đăng ký. Đội ngũ học thuật Yena sẽ liên hệ sắp xếp buổi kiểm tra 15 phút miễn phí (Online hoặc tại cơ sở) và gợi ý đúng lớp phù hợp.'
    },
    {
      q: 'Các lớp khai giảng tháng 01/2027 sẽ nghỉ Tết Nguyên Đán thế nào?',
      a: 'Các lớp đợt 1 (Tháng 01/2027) đều nghỉ lễ Tết Nguyên Đán theo lịch nhà nước (dự kiến đầu tháng 02/2027) và tự động cộng bù đủ số buổi theo cam kết, kèm bài ôn nhẹ để không bị quên kiến thức.'
    },
    {
      q: 'Bận lịch làm việc hoặc lịch thi nghỉ 1–2 buổi có được học bù không?',
      a: 'Có. Học viên tại Yena được xếp lớp học bù sang ca tương đương trong tuần, nhận file ghi âm/video bài giảng và được trợ giảng hỗ trợ chấm bài đầy đủ.'
    },
    {
      q: 'Tôi có thể đăng ký học thử hoặc giữ suất ưu đãi trước khi đóng học phí không?',
      a: 'Hoàn toàn được! Bạn chỉ cần để lại họ tên, SĐT và khung lịch học phù hợp ở form trên trang. Tư vấn viên sẽ giữ suất ưu đãi 15% cho bạn trong 48 giờ và gửi thông tin chi tiết lớp học qua Zalo.'
    }
  ]
};
