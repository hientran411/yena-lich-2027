/**
 * =========================================================================
 * YENA LANGUAGE CENTER — LADIPAGE EMBED LOADER SCRIPT
 * =========================================================================
 * Nhúng 1 dòng vào khối HTML hoặc Mã JavaScript trên LadiPage:
 *
 *   <div id="yena-lich-2027" data-mode="embed"></div>
 *   <script src="https://hientran411.github.io/yena-lich-2027/js/ladipage-widget.js"></script>
 *
 * Các giá trị data-mode hỗ trợ:
 *   - "embed" (mặc định): Ẩn Header & Footer của Yena để khớp đẹp vào khung LadiPage của bạn
 *   - "hub"             : Chỉ hiển thị Lịch khai giảng 3 cột + Phiếu đăng ký Google Sheets
 *   - "full"            : Hiển thị toàn bộ trang gốc (kèm cả Header & Footer)
 */
(function () {
  'use strict';

  var currentScript = document.currentScript;
  var baseUrl = '';

  if (currentScript && currentScript.src) {
    baseUrl = currentScript.src.replace(/\/js\/ladipage-widget\.js(\?.*)?$/i, '');
  }

  function mountWidget() {
    var container = document.getElementById('yena-lich-2027');
    if (!container || container.dataset.yenaMounted === '1') return;
    container.dataset.yenaMounted = '1';

    var mode = (container.getAttribute('data-mode') || 'embed').toLowerCase();
    var targetBase = container.getAttribute('data-src') || baseUrl;
    if (!targetBase) {
      console.error('[Yena Widget] Không xác định được đường dẫn GitHub Pages.');
      return;
    }

    var query = '';
    if (mode === 'embed') query = '?embed=1';
    else if (mode === 'hub') query = '?embed=hub';

    var iframe = document.createElement('iframe');
    iframe.src = targetBase.replace(/\/+$/, '') + '/index.html' + query;
    iframe.title = 'Lịch khai giảng đầu năm 2027 - Yena Language Center';
    iframe.style.width = '100%';
    iframe.style.minHeight = '900px';
    iframe.style.border = '0';
    iframe.style.display = 'block';
    iframe.style.background = 'transparent';
    iframe.setAttribute('scrolling', 'no');
    iframe.setAttribute('loading', 'lazy');

    container.innerHTML = '';
    container.appendChild(iframe);

    // Tự động co giãn chiều cao theo nội dung bên trong (không bị 2 thanh cuộn)
    window.addEventListener('message', function (event) {
      if (!event.data || event.data.type !== 'yena-iframe-height') return;
      var nextH = Number(event.data.height);
      if (nextH && nextH > 300) {
        iframe.style.height = (nextH + 24) + 'px';
        // Nếu nằm trong phần tử LadiPage có height cố định, tự nới chiều cao phần tử bọc
        var ladiBox = container.closest('.ladi-html-code, .ladi-element');
        if (ladiBox) {
          ladiBox.style.height = 'auto';
        }
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountWidget);
  } else {
    mountWidget();
  }
})();
