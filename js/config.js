/**
 * =========================================================================
 * CẤU HÌNH TRUNG TÂM NGOẠI NGỮ YENA — LỊCH KHAI GIẢNG ĐẦU NĂM 2027
 * (Đã cập nhật theo file Excel chính thức: Thông tin khóa học & Lịch khai giảng)
 * =========================================================================
 */

window.YENA_CONFIG = {
  /**
   * 1. KẾT NỐI GOOGLE SHEETS
   * Dán URL Web App từ Google Apps Script (kết thúc bằng /exec) vào giữa dấu nháy đơn.
   * Để trống '' nếu muốn chạy Chế độ Demo (lưu tạm trên trình duyệt).
   */
  GOOGLE_SHEET_WEBHOOK_URL: 'https://script.google.com/macros/s/AKfycbwu3t0n4nDb0iyD8TlQJXH7beQwvJKrmwmVXtpAq_s-QRsy5lJLuj4TCvrVO2NOpYc7XA/exec',

  /**
   * 2. THÔNG TIN TRUNG TÂM
   */
  CENTER_INFO: {
    brandName: 'Yena Language Center',
    shortName: 'Trung tâm Ngoại ngữ Yena',
    heroTitle: 'Lịch khai giảng & học phí các khóa đầu năm 2027 tại Yena',
    heroSubtitle:
      'Cập nhật lịch khai giảng Tháng 01 & Tháng 02/2027 các lớp Tiếng Anh (Foundation, Beginner, Giao tiếp, TOEIC), Tiếng Trung (HSK 1, HSK 3, Trung Kid) và Tiếng Hàn (Seoul 1A, 1B) học trực tiếp tại Đà Lạt.',
    hotline: '0917 41 61 91',
    hotlineRaw: '0917416191',
    zaloUrl: 'https://zalo.me/0917416191',
    email: 'nhule.yena@gmail.com',
    workingHours: '08:00 – 21:00 (Thứ 2 – Chủ nhật)',
    locationShort: '21 Khu Đồi Trà, Phường Lâm Viên - Đà Lạt',
    addresses: [
      {
        label: 'Cơ sở 1 (Đà Lạt)',
        detail: '21 Khu Đồi Trà, Phường Lâm Viên - Đà Lạt'
      },
      {
        label: 'Cơ sở 2 (Nha Trang)',
        detail: '100 Hà Thanh, Phường Nha Trang'
      }
    ]
  },

  /**
   * 3. BA NHÓM NGÔN NGỮ CHỦ ĐẠO (Theo 3 chấm màu logo Yena)
   */
  LANGUAGES: {
    en: {
      id: 'en',
      name: 'Tiếng Anh',
      shortName: 'Tiếng Anh',
      badge: 'Tiếng Anh',
      dotColor: '#7DCBD5',
      accent: '#238B99',
      softBg: '#EAF7F9',
      gradient: 'linear-gradient(155deg, #2897A6 0%, #1F6F80 100%)'
    },
    cn: {
      id: 'cn',
      name: 'Tiếng Trung',
      shortName: 'Tiếng Trung',
      badge: 'Tiếng Trung',
      dotColor: '#DEC96C',
      accent: '#9A7914',
      softBg: '#FCF7E3',
      gradient: 'linear-gradient(155deg, #D5B342 0%, #A98419 100%)'
    },
    kr: {
      id: 'kr',
      name: 'Tiếng Hàn',
      shortName: 'Tiếng Hàn',
      badge: 'Tiếng Hàn',
      dotColor: '#E77B8A',
      accent: '#C4485A',
      softBg: '#FDF0F2',
      gradient: 'linear-gradient(155deg, #E26B7C 0%, #BA4153 100%)'
    }
  },

  /**
   * 4. BẢNG THÔNG TIN KHÓA HỌC & HỌC PHÍ (Từ Sheet 1: Thông tin khóa học)
   */
  TUITION_TABLE: [
    // Tiếng Anh
    {
      lang: 'en',
      course: 'Foundation',
      paymentType: 'Trọn khóa',
      sessions: '36 buổi',
      originalPrice: '3.000.000đ',
      promoPrice: '2.700.000đ',
      monthlyPrice: '—',
      bookFee: '210.000đ',
      format: 'Offline'
    },
    {
      lang: 'en',
      course: 'Beginner',
      paymentType: 'Trọn khóa',
      sessions: '32 buổi',
      originalPrice: '3.600.000đ',
      promoPrice: '3.300.000đ',
      monthlyPrice: '—',
      bookFee: '150.000đ / bộ',
      format: 'Offline'
    },
    {
      lang: 'en',
      course: 'Giao tiếp',
      paymentType: 'Theo tháng',
      sessions: '12 buổi / tháng',
      originalPrice: '—',
      promoPrice: '—',
      monthlyPrice: '1.200.000đ / tháng',
      bookFee: 'Liên hệ trung tâm',
      format: 'Offline'
    },
    {
      lang: 'en',
      course: 'TOEIC',
      paymentType: 'Theo tháng',
      sessions: '12 buổi / tháng',
      originalPrice: '—',
      promoPrice: '—',
      monthlyPrice: '1.600.000đ / tháng',
      bookFee: 'Liên hệ trung tâm',
      format: 'Offline'
    },
    // Tiếng Trung
    {
      lang: 'cn',
      course: 'HSK 1',
      paymentType: 'Trọn khóa',
      sessions: '24 buổi',
      originalPrice: '2.000.000đ',
      promoPrice: '1.700.000đ',
      monthlyPrice: '—',
      bookFee: '100.000đ',
      format: 'Offline'
    },
    {
      lang: 'cn',
      course: 'HSK 3',
      paymentType: 'Trọn khóa',
      sessions: '36 buổi',
      originalPrice: '3.500.000đ',
      promoPrice: '3.200.000đ',
      monthlyPrice: '—',
      bookFee: '150.000đ',
      format: 'Offline'
    },
    {
      lang: 'cn',
      course: 'Trung Kid',
      paymentType: 'Theo tháng',
      sessions: '8 buổi / tháng',
      originalPrice: '—',
      promoPrice: '—',
      monthlyPrice: '500.000đ / tháng',
      bookFee: 'Liên hệ trung tâm',
      format: 'Offline'
    },
    // Tiếng Hàn
    {
      lang: 'kr',
      course: 'Seoul 1A (Sơ cấp 1A)',
      paymentType: 'Trọn khóa',
      sessions: '22 buổi',
      originalPrice: '2.000.000đ',
      promoPrice: '1.800.000đ',
      monthlyPrice: '—',
      bookFee: '150.000đ / 2 quyển',
      format: 'Offline'
    },
    {
      lang: 'kr',
      course: 'Seoul 1B (Sơ cấp 1B)',
      paymentType: 'Trọn khóa',
      sessions: '22 buổi',
      originalPrice: '2.000.000đ',
      promoPrice: '1.800.000đ',
      monthlyPrice: '—',
      bookFee: '180.000đ / 2 quyển',
      format: 'Offline'
    }
  ],

  /**
   * 5. ĐỘI NGŨ GIẢNG VIÊN (Từ Sheet 2: Lịch khai giảng)
   */
  INSTRUCTORS: [
    {
      id: 'lan-anh',
      name: 'Cô Lan Anh',
      role: 'Giảng viên Tiếng Trung · HSK 3',
      tag: 'Tiếng Trung HSK',
      lang: 'cn',
      initials: 'LA',
      avatarBg: 'linear-gradient(145deg, #DEC96C, #9A7914)',
      stats: [
        { value: 'HSK 3', label: 'Phụ trách khai giảng T01/2027' },
        { value: '36 buổi', label: 'Lộ trình trọn khóa bài bản' }
      ],
      bio: [
        'Phụ trách lớp Tiếng Trung HSK 3 khai giảng 11/01/2027 tại Yena Language Center.',
        'Tập trung xây dựng nền tảng từ vựng, cấu trúc câu và phản xạ giao tiếp chắc chắn cho học viên chuẩn bị thi chứng chỉ HSK.'
      ]
    },
    {
      id: 'thao-linh',
      name: 'Cô Thảo Linh',
      role: 'Giảng viên Tiếng Hàn · Seoul 1A',
      tag: 'Tiếng Hàn Sơ cấp',
      lang: 'kr',
      initials: 'TL',
      avatarBg: 'linear-gradient(145deg, #E77B8A, #B84354)',
      stats: [
        { value: 'Seoul 1A', label: 'Khai giảng 15/01/2027' },
        { value: '22 buổi', label: 'Chuẩn giáo trình Seoul' }
      ],
      bio: [
        'Phụ trách lớp Tiếng Hàn Sơ cấp Seoul 1A dành cho học viên bắt đầu làm quen tiếng Hàn.',
        'Hướng dẫn kỹ phát âm, ghép chữ Hangul và các mẫu câu giao tiếp thông dụng ngay từ những buổi học đầu tiên.'
      ]
    },
    {
      id: 'hong-loan',
      name: 'Cô Hồng Loan',
      role: 'Giảng viên Tiếng Hàn · Seoul 1B',
      tag: 'Tiếng Hàn Sơ cấp',
      lang: 'kr',
      initials: 'HL',
      avatarBg: 'linear-gradient(145deg, #DF6E85, #9E364B)',
      stats: [
        { value: 'Seoul 1B', label: 'Khai giảng 15/02/2027' },
        { value: '22 buổi', label: 'Nâng cao nền tảng Sơ cấp' }
      ],
      bio: [
        'Phụ trách lớp Tiếng Hàn Sơ cấp Seoul 1B ca chiều khai giảng 15/02/2027.',
        'Đồng hành cùng học viên hoàn thiện chương trình Sơ cấp 1, củng cố ngữ pháp và phản xạ nghe nói thực tế.'
      ]
    },
    {
      id: 'huong-uyen',
      name: 'Cô Hương Uyên',
      role: 'Giảng viên Tiếng Anh · TOEIC',
      tag: 'Tiếng Anh TOEIC',
      lang: 'en',
      initials: 'HU',
      avatarBg: 'linear-gradient(145deg, #7DCBD5, #1E7B88)',
      stats: [
        { value: 'TOEIC', label: 'Khai giảng 16/02/2027' },
        { value: '12 buổi', label: 'Mỗi tháng bám sát đề thi' }
      ],
      bio: [
        'Phụ trách lớp luyện thi Tiếng Anh TOEIC ca chiều T3-T5-T7 khai giảng 16/02/2027.',
        'Luyện chiến thuật Nghe – Đọc hiệu quả, hệ thống từ vựng trọng tâm giúp học viên tăng điểm đều qua từng tháng.'
      ]
    },
    {
      id: 'yen-nhi',
      name: 'Cô Yến Nhi',
      role: 'Giảng viên Tiếng Trung · Trung Kid',
      tag: 'Tiếng Trung Thiếu nhi',
      lang: 'cn',
      initials: 'YN',
      avatarBg: 'linear-gradient(145deg, #D5B342, #8B6910)',
      stats: [
        { value: 'Trung Kid', label: 'Khai giảng 20/02/2027' },
        { value: '8 buổi', label: 'Lớp cuối tuần T7 – CN' }
      ],
      bio: [
        'Phụ trách lớp Tiếng Trung Thiếu nhi (Trung Kid) khai giảng cuối tuần 20/02/2027.',
        'Phương pháp tương tác vui nhộn, sinh động giúp các bé làm quen phát âm Pinyin và giao tiếp tiếng Trung tự nhiên.'
      ]
    }
  ],

  /**
   * 6. DANH SÁCH LỚP KHAI GIẢNG (Từ Sheet 2: Lịch khai giảng)
   * - status: 'scheduled' (đã có ngày khai giảng, hiện trên lịch)
   *           'tbd'       (chưa chốt ngày khai giảng, hiện mục Sắp mở lịch)
   */
  COURSES_2027: [
    // ================= THÁNG 01 / 2027 =================
    {
      id: 'cn-hsk3-0111',
      status: 'scheduled',
      lang: 'cn',
      code: 'HSK 3',
      title: 'Tiếng Trung HSK 3 (Ca Tối)',
      subtitle: 'Khóa trọn gói 36 buổi — Ưu đãi học phí áp dụng khi đóng trước ngày khai giảng',
      startDateISO: '2027-01-11',
      shift: 'Ca Tối',
      days: 'T2 – T4 – T6',
      time: '19:00 – 20:30',
      schedule: 'T2 – T4 – T6 · 19:00 – 20:30',
      defaultSlot: 'Tối T2-T4-T6 (19:00 – 20:30)',
      duration: '36 buổi (Trọn khóa)',
      paymentType: 'Trọn khóa',
      instructorId: 'lan-anh',
      formatLabel: 'Offline tại lớp',
      location: 'CS1: 21 Khu Đồi Trà, P. Lâm Viên - Đà Lạt',
      originalPrice: '3.500.000đ',
      promoPrice: '3.200.000đ',
      bookFee: '150.000đ',
      promoBadge: 'Ưu đãi đóng sớm -300k',
      highlights: [
        'Đóng trọn khóa 36 buổi: 3.200.000đ (giá gốc 3.500.000đ) khi đóng trước khai giảng',
        'Tiền sách giáo trình: 150.000đ',
        'Có gói ưu đãi trọn lộ trình Tiếng Trung H0 – H3 chỉ 6.000.000đ (giá gốc 7.500.000đ)'
      ]
    },
    {
      id: 'kr-seoul1a-0115',
      status: 'scheduled',
      lang: 'kr',
      code: 'Seoul 1A',
      title: 'Tiếng Hàn Seoul 1A — Sơ cấp 1A (Ca Tối)',
      subtitle: 'Khóa trọn gói 22 buổi — Giáo trình Tiếng Hàn Tổng Hợp / Đại học Seoul',
      startDateISO: '2027-01-15',
      shift: 'Ca Tối',
      days: 'T2 – T4 – T6',
      time: '19:00 – 20:30',
      schedule: 'T2 – T4 – T6 · 19:00 – 20:30',
      defaultSlot: 'Tối T2-T4-T6 (19:00 – 20:30)',
      duration: '22 buổi (Trọn khóa)',
      paymentType: 'Trọn khóa',
      instructorId: 'thao-linh',
      formatLabel: 'Offline tại lớp',
      location: 'CS1: 21 Khu Đồi Trà, P. Lâm Viên - Đà Lạt',
      originalPrice: '2.000.000đ',
      promoPrice: '1.800.000đ',
      bookFee: '150.000đ / 2 quyển',
      promoBadge: 'Ưu đãi đóng sớm -200k',
      highlights: [
        'Học phí ưu đãi 1.800.000đ (giá gốc 2.000.000đ) khi đóng trước khai giảng / trọn khóa',
        'Tiền sách: 150.000đ / 2 quyển',
        'Phù hợp học viên mới bắt đầu học tiếng Hàn từ con số 0'
      ]
    },

    // ================= THÁNG 02 / 2027 =================
    {
      id: 'kr-seoul1b-0215',
      status: 'scheduled',
      lang: 'kr',
      code: 'Seoul 1B',
      title: 'Tiếng Hàn Seoul 1B — Sơ cấp 1B (Ca Chiều)',
      subtitle: 'Khóa trọn gói 22 buổi — Tiếp nối trình độ Sơ cấp 1A vào đầu tháng 02/2027',
      startDateISO: '2027-02-15',
      shift: 'Ca Chiều',
      days: 'T2 – T4 – T6',
      time: '13:30 – 15:00',
      schedule: 'T2 – T4 – T6 · 13:30 – 15:00',
      defaultSlot: 'Chiều T2-T4-T6 (13:00 – 15:00)',
      duration: '22 buổi (Trọn khóa)',
      paymentType: 'Trọn khóa',
      instructorId: 'hong-loan',
      formatLabel: 'Offline tại lớp',
      location: 'CS1: 21 Khu Đồi Trà, P. Lâm Viên - Đà Lạt',
      originalPrice: '2.000.000đ',
      promoPrice: '1.800.000đ',
      bookFee: '180.000đ / 2 quyển',
      promoBadge: 'Ưu đãi đóng sớm -200k',
      highlights: [
        'Học phí ưu đãi 1.800.000đ (giá gốc 2.000.000đ) khi đóng trước khai giảng / trọn khóa',
        'Tiền sách: 180.000đ / 2 quyển',
        'Khung giờ chiều 13:30 – 15:00 thuận tiện cho học sinh, sinh viên'
      ]
    },
    {
      id: 'en-toeic-0216',
      status: 'scheduled',
      lang: 'en',
      code: 'TOEIC',
      title: 'Tiếng Anh TOEIC (Ca Chiều)',
      subtitle: 'Đóng học phí linh hoạt theo tháng — 12 buổi / tháng luyện giải đề thực chiến',
      startDateISO: '2027-02-16',
      shift: 'Ca Chiều',
      days: 'T3 – T5 – T7',
      time: '17:00 – 18:30',
      schedule: 'T3 – T5 – T7 · 17:00 – 18:30',
      defaultSlot: 'Chiều T3-T5-T7 (17:00 – 18:30)',
      duration: '12 buổi / tháng',
      paymentType: 'Theo tháng',
      instructorId: 'huong-uyen',
      formatLabel: 'Offline tại lớp',
      location: 'CS1: 21 Khu Đồi Trà, P. Lâm Viên - Đà Lạt',
      originalPrice: '',
      promoPrice: '1.600.000đ / tháng',
      bookFee: 'Liên hệ trung tâm',
      promoBadge: 'Đóng theo tháng',
      highlights: [
        'Lịch học T3 – T5 – T7 khung 17:00 – 18:30 dễ sắp xếp sau giờ học / giờ làm',
        'Đóng học phí theo từng tháng: 1.600.000đ / tháng (12 buổi)',
        'Học trực tiếp cùng Cô Hương Uyên tại CS1: 21 Khu Đồi Trà, P. Lâm Viên - Đà Lạt'
      ]
    },
    {
      id: 'cn-kid-0220',
      status: 'scheduled',
      lang: 'cn',
      code: 'Trung Kid',
      title: 'Tiếng Trung Thiếu Nhi — Trung Kid (Cuối tuần)',
      subtitle: 'Lớp cuối tuần T7 – CN dành cho thiếu nhi · 8 buổi / tháng (giờ học đang cập nhật)',
      startDateISO: '2027-02-20',
      shift: 'Cuối tuần',
      days: 'T7 – CN',
      time: 'Đang cập nhật giờ học',
      schedule: 'T7 – CN · Giờ học sẽ thông báo cụ thể',
      defaultSlot: 'Cuối tuần T7-CN',
      duration: '8 buổi / tháng',
      paymentType: 'Theo tháng',
      instructorId: 'yen-nhi',
      formatLabel: 'Offline tại lớp',
      location: 'CS1: 21 Khu Đồi Trà, P. Lâm Viên - Đà Lạt',
      originalPrice: '',
      promoPrice: '500.000đ / tháng',
      bookFee: 'Liên hệ trung tâm',
      promoBadge: 'Lớp Thiếu nhi',
      highlights: [
        'Học phí nhẹ nhàng 500.000đ / tháng (8 buổi cuối tuần T7 – CN)',
        'Khai giảng dự kiến 20/02/2027 cùng Cô Yến Nhi',
        'Giờ học cụ thể trong ngày T7 – CN sẽ được trung tâm thông báo tới phụ huynh đã đăng ký'
      ]
    },

    // ================= SẮP MỞ LỊCH (CHƯA CHỐT NGÀY KHAI GIẢNG) =================
    {
      id: 'en-found-toi',
      status: 'tbd',
      lang: 'en',
      code: 'Foundation',
      title: 'Tiếng Anh Foundation (Ca Tối)',
      subtitle: 'Xây nền tảng vững chắc cho người mất gốc — Trọn khóa 36 buổi',
      startDateISO: '',
      shift: 'Ca Tối',
      days: 'T2 – T4 – T6',
      time: '19:00 – 20:30',
      schedule: 'T2 – T4 – T6 · 19:00 – 20:30',
      defaultSlot: 'Tối T2-T4-T6 (19:00 – 20:30)',
      duration: '36 buổi (Trọn khóa)',
      paymentType: 'Trọn khóa',
      instructorId: null,
      formatLabel: 'Offline tại lớp',
      location: 'CS1: 21 Khu Đồi Trà, P. Lâm Viên - Đà Lạt',
      originalPrice: '3.000.000đ',
      promoPrice: '2.700.000đ',
      bookFee: '210.000đ',
      promoBadge: 'Sắp mở lịch',
      highlights: [
        'Học phí ưu đãi trọn khóa 36 buổi: 2.700.000đ (giá gốc 3.000.000đ)',
        'Tiền sách giáo trình: 210.000đ',
        'Đăng ký giữ chỗ trước để nhận thông báo ngay khi chốt ngày khai giảng'
      ]
    },
    {
      id: 'en-found-chieu',
      status: 'tbd',
      lang: 'en',
      code: 'Foundation',
      title: 'Tiếng Anh Foundation (Ca Chiều)',
      subtitle: 'Xây nền tảng vững chắc cho người mất gốc — Trọn khóa 36 buổi',
      startDateISO: '',
      shift: 'Ca Chiều',
      days: 'T2 – T4 – T6',
      time: '13:00 – 14:30',
      schedule: 'T2 – T4 – T6 · 13:00 – 14:30',
      defaultSlot: 'Chiều T2-T4-T6 (13:00 – 15:00)',
      duration: '36 buổi (Trọn khóa)',
      paymentType: 'Trọn khóa',
      instructorId: null,
      formatLabel: 'Offline tại lớp',
      location: 'CS1: 21 Khu Đồi Trà, P. Lâm Viên - Đà Lạt',
      originalPrice: '3.000.000đ',
      promoPrice: '2.700.000đ',
      bookFee: '210.000đ',
      promoBadge: 'Sắp mở lịch',
      highlights: [
        'Học phí ưu đãi trọn khóa 36 buổi: 2.700.000đ (giá gốc 3.000.000đ)',
        'Tiền sách giáo trình: 210.000đ',
        'Ca đầu chiều 13:00 – 14:30 (T2 – T4 – T6) thuận tiện cho sinh viên'
      ]
    },
    {
      id: 'en-beg-chieu',
      status: 'tbd',
      lang: 'en',
      code: 'Beginner',
      title: 'Tiếng Anh Beginner (Ca Chiều)',
      subtitle: 'Phát triển nền tảng nghe – nói – ngữ pháp cơ bản — Trọn khóa 32 buổi',
      startDateISO: '',
      shift: 'Ca Chiều',
      days: 'T2 – T4 – T6',
      time: '17:00 – 18:30',
      schedule: 'T2 – T4 – T6 · 17:00 – 18:30',
      defaultSlot: 'Chiều T2-T4-T6 (17:00 – 18:30)',
      duration: '32 buổi (Trọn khóa)',
      paymentType: 'Trọn khóa',
      instructorId: null,
      formatLabel: 'Offline tại lớp',
      location: 'CS1: 21 Khu Đồi Trà, P. Lâm Viên - Đà Lạt',
      originalPrice: '3.600.000đ',
      promoPrice: '3.300.000đ',
      bookFee: '150.000đ / bộ',
      promoBadge: 'Sắp mở lịch',
      highlights: [
        'Học phí ưu đãi trọn khóa 32 buổi: 3.300.000đ (giá gốc 3.600.000đ)',
        'Tiền sách giáo trình: 150.000đ / bộ',
        'Đăng ký ghi danh trước để được thông báo lịch khai giảng sớm nhất'
      ]
    },
    {
      id: 'en-gt-toi',
      status: 'tbd',
      lang: 'en',
      code: 'Giao tiếp',
      title: 'Tiếng Anh Giao Tiếp (Ca Tối)',
      subtitle: 'Tăng cường phản xạ nghe nói thực tế — Đóng linh hoạt 12 buổi / tháng',
      startDateISO: '',
      shift: 'Ca Tối',
      days: 'T2 – T4 – T6',
      time: '19:00 – 20:30',
      schedule: 'T2 – T4 – T6 · 19:00 – 20:30',
      defaultSlot: 'Tối T2-T4-T6 (19:00 – 20:30)',
      duration: '12 buổi / tháng',
      paymentType: 'Theo tháng',
      instructorId: null,
      formatLabel: 'Offline tại lớp',
      location: 'CS1: 21 Khu Đồi Trà, P. Lâm Viên - Đà Lạt',
      originalPrice: '',
      promoPrice: '1.200.000đ / tháng',
      bookFee: 'Liên hệ trung tâm',
      promoBadge: 'Sắp mở lịch',
      highlights: [
        'Học phí đóng theo tháng linh hoạt: 1.200.000đ / tháng (12 buổi)',
        'Khung giờ tối 19:00 – 20:30 phù hợp người đi làm & sinh viên',
        'Đăng ký trước để ưu tiên xếp lớp ngay khi mở lịch'
      ]
    },
    {
      id: 'cn-hsk1-sang',
      status: 'tbd',
      lang: 'cn',
      code: 'HSK 1',
      title: 'Tiếng Trung HSK 1 (Ca Sáng)',
      subtitle: 'Dành cho người mới bắt đầu từ Pinyin — Trọn khóa 24 buổi',
      startDateISO: '',
      shift: 'Ca Sáng',
      days: 'T2 – T4 – T6',
      time: '09:00 – 10:30',
      schedule: 'T2 – T4 – T6 · 09:00 – 10:30',
      defaultSlot: 'Sáng T2-T4-T6 (09:00 – 10:30)',
      duration: '24 buổi (Trọn khóa)',
      paymentType: 'Trọn khóa',
      instructorId: null,
      formatLabel: 'Offline tại lớp',
      location: 'CS1: 21 Khu Đồi Trà, P. Lâm Viên - Đà Lạt',
      originalPrice: '2.000.000đ',
      promoPrice: '1.700.000đ',
      bookFee: '100.000đ',
      promoBadge: 'Sắp mở lịch',
      highlights: [
        'Học phí ưu đãi 1.700.000đ (giá gốc 2.000.000đ) khi đóng trước ngày khai giảng',
        'Tiền sách giáo trình: 100.000đ',
        'Có thể đăng ký trọn lộ trình H0 – H3 ưu đãi chỉ 6.000.000đ (gốc 7.500.000đ)'
      ]
    },
    {
      id: 'cn-hsk1-chieu',
      status: 'tbd',
      lang: 'cn',
      code: 'HSK 1',
      title: 'Tiếng Trung HSK 1 (Ca Chiều)',
      subtitle: 'Dành cho người mới bắt đầu từ Pinyin — Trọn khóa 24 buổi',
      startDateISO: '',
      shift: 'Ca Chiều',
      days: 'T2 – T4 – T6',
      time: '15:00 – 17:00',
      schedule: 'T2 – T4 – T6 · 15:00 – 17:00',
      defaultSlot: 'Chiều T2-T4-T6 (15:00 – 17:00)',
      duration: '24 buổi (Trọn khóa)',
      paymentType: 'Trọn khóa',
      instructorId: null,
      formatLabel: 'Offline tại lớp',
      location: 'CS1: 21 Khu Đồi Trà, P. Lâm Viên - Đà Lạt',
      originalPrice: '2.000.000đ',
      promoPrice: '1.700.000đ',
      bookFee: '100.000đ',
      promoBadge: 'Sắp mở lịch',
      highlights: [
        'Học phí ưu đãi 1.700.000đ (giá gốc 2.000.000đ) khi đóng trước ngày khai giảng',
        'Tiền sách giáo trình: 100.000đ',
        'Khung giờ chiều 15:00 – 17:00 (2 tiếng/buổi) đẩy nhanh tiến độ'
      ]
    }
  ],

  /**
   * 7. KHUNG LỊCH HỌC ĐỂ HỌC VIÊN CHỌN TRONG FORM ĐĂNG KÝ
   */
  SCHEDULE_OPTIONS: [
    'Sáng T2-T4-T6 (09:00 – 10:30)',
    'Chiều T2-T4-T6 (13:00 – 15:00)',
    'Chiều T2-T4-T6 (15:00 – 17:00)',
    'Chiều T2-T4-T6 (17:00 – 18:30)',
    'Chiều T3-T5-T7 (17:00 – 18:30)',
    'Tối T2-T4-T6 (19:00 – 20:30)',
    'Cuối tuần T7-CN',
    'Linh hoạt / Cần tư vấn thêm'
  ],

  /**
   * 8. CẢM NHẬN HỌC VIÊN (Mẫu minh họa — chỉnh sửa sau)
   */
  TESTIMONIALS: [
    {
      name: 'Nguyễn Minh Anh',
      course: 'Học viên Tiếng Hàn Seoul 1A – 1B',
      avatarBg: '#FDF0F2',
      avatarColor: '#B84354',
      initials: 'MA',
      quote:
        'Lớp ở Yena ít người nên buổi nào cũng được cô sửa phát âm và luyện nói rất kỹ. Học xong trọn lộ trình Seoul 1A – 1B mình đã tự tin đọc viết Hangul và giao tiếp cơ bản.'
    },
    {
      name: 'Trần Quốc Bảo',
      course: 'Học viên Tiếng Anh TOEIC & Giao tiếp',
      avatarBg: '#EAF7F9',
      avatarColor: '#1E7B88',
      initials: 'QB',
      quote:
        'Học phí theo tháng rất hợp lý cho sinh viên tại Đà Lạt. Cô dạy chắc ngữ pháp và chiến thuật làm bài nên điểm luyện đề của mình tăng rõ rệt sau 2 tháng.'
    },
    {
      name: 'Lê Thảo Vy',
      course: 'Học viên Tiếng Trung lộ trình H0 – H3',
      avatarBg: '#FCF7E3',
      avatarColor: '#9A7914',
      initials: 'TV',
      quote:
        'Đăng ký trọn lộ trình H0 – H3 vừa tiết kiệm được 1,5 triệu mà được cô kèm từ Pinyin lên thẳng HSK 3 rất liền mạch, nhớ chữ Hán dễ dàng.'
    },
    {
      name: 'Chị Thu Hà',
      course: 'Phụ huynh bé lớp Trung Kid cuối tuần',
      avatarBg: '#EEF2F8',
      avatarColor: '#1F2944',
      initials: 'TH',
      quote:
        'Lớp Trung Kid cuối tuần tại Khu Đồi Trà rất gần nhà, cô Yến Nhi dạy gần gũi nên cuối tuần nào bé cũng háo hức đòi đi học tiếng Trung.'
    }
  ],

  /**
   * 9. CÂU HỎI THƯỜNG GẶP
   */
  FAQS: [
    {
      q: 'Các lớp học trực tiếp tại địa chỉ nào?',
      a: 'Hệ thống Yena Language Center có 2 cơ sở: CS1 tại 21 Khu Đồi Trà, Phường Lâm Viên - Đà Lạt (địa điểm áp dụng lịch khai giảng trên) và CS2 tại 100 Hà Thanh, Phường Nha Trang.'
    },
    {
      q: 'Điều kiện để nhận mức học phí ưu đãi là gì?',
      a: 'Đối với Tiếng Trung và Tiếng Hàn, mức học phí ưu đãi áp dụng khi học viên hoàn tất học phí trước ngày khai giảng hoặc đóng trọn khóa. Riêng Tiếng Trung có gói ưu đãi trọn lộ trình H0 – H3 chỉ 6.000.000đ (giá gốc 7.500.000đ).'
    },
    {
      q: 'Các lớp ghi "Sắp mở lịch" (Foundation, Beginner, Giao tiếp, HSK 1) khi nào khai giảng?',
      a: 'Các lớp này đã có sẵn khung ca học (Sáng / Chiều / Tối) và mức học phí, trung tâm đang hoàn tất sắp xếp lịch giảng viên để chốt ngày khai giảng cụ thể. Bạn hãy đăng ký giữ chỗ trước để Yena báo ngay khi có ngày khai giảng chính thức.'
    },
    {
      q: 'Học phí đã bao gồm tiền sách giáo trình chưa?',
      a: 'Tiền sách được tính riêng tùy theo từng khóa (ví dụ: HSK 1 là 100.000đ, HSK 3 là 150.000đ, Seoul 1A là 150.000đ/2 quyển, Seoul 1B là 180.000đ/2 quyển, Foundation là 210.000đ, Beginner là 150.000đ/bộ). Chi tiết hiển thị rõ ở Bảng Học Phí trên trang.'
    }
  ]
};
