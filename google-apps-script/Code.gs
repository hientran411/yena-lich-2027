/**
 * =========================================================================
 * GOOGLE APPS SCRIPT — NHẬN ĐĂNG KÝ HỌC VIÊN YENA LANGUAGE CENTER 2027
 * =========================================================================
 * Hướng dẫn nhanh:
 * 1. Tạo 1 file Google Sheet mới (VD: "Yena - Danh sách đăng ký 2027")
 * 2. Chọn menu: Tiện ích mở rộng (Extensions) -> Apps Script
 * 3. Xóa toàn bộ code mặc định và dán toàn bộ đoạn code này vào -> Nhấn Lưu (Ctrl+S)
 * 4. Nhấn Triển khai (Deploy) -> Tùy chọn triển khai mới (New deployment)
 *    - Loại: Ứng dụng web (Web app)
 *    - Thực thi dưới dạng (Execute as): Tôi (Me)
 *    - Ai có quyền truy cập (Who has access): Bất kỳ ai (Anyone)
 * 5. Cấp quyền & copy đường dẫn Web App URL (kết thúc bằng /exec)
 * 6. Dán đường dẫn đó vào mục GOOGLE_SHEET_WEBHOOK_URL trong file js/config.js
 */

const SHEET_NAME = 'DangKy_2027';

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  // Tạo dòng tiêu đề đẹp mắt nếu sheet đang trống
  if (sheet.getLastRow() === 0) {
    const headers = [
      'Thời gian đăng ký',
      'Họ và tên',
      'Số điện thoại',
      'Email',
      'Khóa học đăng ký',
      'Hình thức học',
      'Lịch học có thể học',
      'Ghi chú học viên',
      'Nguồn',
      'Trạng thái tư vấn'
    ];
    sheet.appendRow(headers);

    const headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange
      .setBackground('#1F2944')
      .setFontColor('#FFFFFF')
      .setFontWeight('bold')
      .setVerticalAlignment('middle');
    sheet.setRowHeight(1, 34);
    sheet.setFrozenRows(1);

    // Chỉnh độ rộng cột dễ nhìn
    const widths = [160, 200, 130, 190, 280, 150, 280, 260, 180, 150];
    widths.forEach(function (w, idx) {
      sheet.setColumnWidth(idx + 1, w);
    });
  }

  return sheet;
}

function doPost(e) {
  try {
    const sheet = getOrCreateSheet();
    const p = (e && e.parameter) ? e.parameter : {};

    // Định dạng thời gian theo múi giờ Việt Nam (GMT+7)
    const now = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm:ss');

    // Thêm dấu ' trước số điện thoại để Google Sheets không tự mất số 0 đầu tiên
    const safePhone = p.phone ? "'" + String(p.phone).trim() : '';

    const newRow = [
      p.timestamp || now,
      p.fullName || '',
      safePhone,
      p.email || '',
      p.course || '',
      p.studyMode || '',
      p.schedules || '',
      p.note || '',
      p.source || 'Landing Page Khai giảng 2027',
      'Chưa liên hệ'
    ];

    sheet.appendRow(newRow);

    // Thêm dropdown trạng thái cho cột Trạng thái tư vấn (cột 10)
    const lastRow = sheet.getLastRow();
    const statusCell = sheet.getRange(lastRow, 10);
    const rule = SpreadsheetApp.newDataValidation()
      .requireValueInList(['Chưa liên hệ', 'Đã gọi - Hẹn test', 'Đã chốt lớp', 'Chưa nghe máy', 'Hủy'], true)
      .build();
    statusCell.setDataValidation(rule);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success', row: lastRow }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput('Yena Language Center 2027 — Google Sheets Webhook đang hoạt động!')
    .setMimeType(ContentService.MimeType.TEXT);
}
