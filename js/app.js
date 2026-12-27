(function () {
  'use strict';

  const cfg = window.YENA_CONFIG;
  const STORAGE_KEY = 'yena_2027_demo_registrations';
  const MONTHS_AVAILABLE = ['2027-01', '2027-02'];

  const state = {
    filter: 'all',          // 'all' | 'en' | 'cn' | 'kr' | 'scheduled' | 'tbd'
    teacherId: null,        // optional instructor filter
    ym: '2027-01',          // active calendar month 'YYYY-MM'
    selectedDate: null      // optional clicked day 'YYYY-MM-DD'
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function parseISO(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  function formatDateVN(iso) {
    if (!iso) return 'Sắp cập nhật';
    const [y, m, d] = iso.split('-');
    return `${d}/${m}/${y}`;
  }

  function getWeekdayVN(iso) {
    const names = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
    return names[parseISO(iso).getDay()];
  }

  function formatMonthLabel(ym) {
    const [y, m] = ym.split('-');
    return `Tháng ${m}/${y}`;
  }

  function getInstructor(id) {
    if (!id) return null;
    return cfg.INSTRUCTORS.find((i) => i.id === id) || null;
  }

  function isGoogleSheetConnected() {
    return Boolean(cfg.GOOGLE_SHEET_WEBHOOK_URL && cfg.GOOGLE_SHEET_WEBHOOK_URL.trim().startsWith('http'));
  }

  function formatNowVN() {
    const d = new Date();
    const p = (n) => String(n).padStart(2, '0');
    return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
  }

  function getDemoLeads() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch { return []; }
  }

  function saveDemoLead(rec) {
    const arr = getDemoLeads();
    arr.unshift(rec);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
  }

  /* =========================================================================
     FILTER LOGIC
     ========================================================================= */
  function matchesFilter(course, filterKey = state.filter, teacherId = state.teacherId) {
    if (teacherId && course.instructorId !== teacherId) return false;
    if (filterKey === 'all') return true;
    if (filterKey === 'en' || filterKey === 'cn' || filterKey === 'kr') {
      return course.lang === filterKey;
    }
    if (filterKey === 'scheduled') return course.status === 'scheduled';
    if (filterKey === 'tbd') return course.status === 'tbd';
    return true;
  }

  function getMatchingScheduled() {
    return cfg.COURSES_2027.filter((c) => c.status === 'scheduled' && matchesFilter(c)).sort((a, b) =>
      a.startDateISO.localeCompare(b.startDateISO)
    );
  }

  function getMatchingTbd() {
    return cfg.COURSES_2027.filter((c) => c.status === 'tbd' && matchesFilter(c));
  }

  function ensureNonEmptyMonth() {
    const scheduled = getMatchingScheduled();
    if (!scheduled.length) return;
    const inCurrent = scheduled.some((c) => c.startDateISO.startsWith(state.ym));
    if (!inCurrent) {
      state.ym = scheduled[0].startDateISO.slice(0, 7);
    }
  }

  /* =========================================================================
     RENDER CENTER INFO
     ========================================================================= */
  function renderCenterInfo() {
    const info = cfg.CENTER_INFO;
    $('#hero-title').textContent = info.heroTitle;
    $('#hero-subtitle').textContent = info.heroSubtitle;
    $('#nav-hotline').href = `tel:${info.hotlineRaw}`;
    $('#nav-hotline-text').textContent = info.hotline;
    $('#float-zalo').href = info.zaloUrl;
    $('#float-call').href = `tel:${info.hotlineRaw}`;

    const addrBoxHtml = info.addresses
      .map((a) => `<div><small>${esc(a.label)}</small><strong>${esc(a.detail)}</strong></div>`)
      .join('');

    $('#reg-contact-box').innerHTML = `
      ${addrBoxHtml}
      <div><small>Hotline / Zalo tư vấn</small><strong>${esc(info.hotline)} · ${esc(info.workingHours)}</strong></div>
      <div><small>Email tuyển sinh</small><strong>${esc(info.email)}</strong></div>
    `;

    const addrFootHtml = info.addresses
      .map((a) => `<li>📍 ${esc(a.label)}: ${esc(a.detail)}</li>`)
      .join('');

    $('#footer-contact').innerHTML = `
      ${addrFootHtml}
      <li><a href="tel:${esc(info.hotlineRaw)}">📞 Hotline: ${esc(info.hotline)}</a></li>
      <li><a href="mailto:${esc(info.email)}">✉ Email: ${esc(info.email)}</a></li>
      <li>🕒 ${esc(info.workingHours)}</li>
    `;

    const pill = $('#sheet-status-pill');
    const demoFooterBtn = $('#open-demo-sheet-btn');
    if (isGoogleSheetConnected()) {
      pill.classList.add('is-connected');
      pill.textContent = '● Đang nhận đăng ký trực tuyến';
      pill.style.cursor = 'default';
      pill.title = 'Thông tin đăng ký được gửi trực tiếp về hệ thống Yena';
      if (demoFooterBtn) demoFooterBtn.classList.add('is-hidden');
    } else {
      pill.textContent = '● Chế độ Demo (Xem bảng lưu)';
    }
  }

  /* =========================================================================
     RENDER TOP FILTER CHIPS WITH COUNTS
     ========================================================================= */
  function renderFilterChips() {
    const defs = [
      { key: 'all', label: 'Tất cả lớp', dot: null },
      { key: 'en', label: 'Tiếng Anh', dot: cfg.LANGUAGES.en.dotColor },
      { key: 'cn', label: 'Tiếng Trung', dot: cfg.LANGUAGES.cn.dotColor },
      { key: 'kr', label: 'Tiếng Hàn', dot: cfg.LANGUAGES.kr.dotColor },
      { key: 'scheduled', label: 'Đã có lịch khai giảng', dot: null },
      { key: 'tbd', label: 'Sắp mở lịch', dot: null }
    ];

    let html = defs
      .map((d) => {
        const count = cfg.COURSES_2027.filter((c) => matchesFilter(c, d.key, state.teacherId)).length;
        const dotHtml = d.dot ? `<span class="chip__dot" style="background:${d.dot};"></span>` : '';
        return `
          <button type="button" class="chip ${state.filter === d.key ? 'is-active' : ''}" data-filter="${d.key}">
            ${dotHtml}
            <span>${esc(d.label)}</span>
            <span class="chip__count">${count}</span>
          </button>
        `;
      })
      .join('');

    if (state.teacherId) {
      const inst = getInstructor(state.teacherId);
      if (inst) {
        html += `
          <button type="button" class="chip chip--teacher" id="clear-teacher-chip" title="Bỏ lọc giảng viên">
            <span>👤 ${esc(inst.name)}</span>
            <strong>✕</strong>
          </button>
        `;
      }
    }

    $('#filter-chips').innerHTML = html;
  }

  /* =========================================================================
     RENDER STICKY INTERACTIVE MINI-CALENDAR
     ========================================================================= */
  function renderCalendar() {
    const [year, month] = state.ym.split('-').map(Number);
    const matchingInMonth = getMatchingScheduled().filter((c) => c.startDateISO.startsWith(state.ym));

    $('#cal-month-title').textContent = formatMonthLabel(state.ym);
    $('#cal-month-sub').textContent = `${matchingInMonth.length} lớp khai giảng trong tháng`;

    const idx = MONTHS_AVAILABLE.indexOf(state.ym);
    $('#cal-prev').disabled = idx <= 0;
    $('#cal-next').disabled = idx >= MONTHS_AVAILABLE.length - 1;

    $$('.cal-month-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.ym === state.ym);
    });

    const dayMap = {};
    matchingInMonth.forEach((c) => {
      if (!dayMap[c.startDateISO]) dayMap[c.startDateISO] = [];
      const col = cfg.LANGUAGES[c.lang].dotColor;
      if (!dayMap[c.startDateISO].includes(col)) dayMap[c.startDateISO].push(col);
    });

    const firstDay = new Date(year, month - 1, 1);
    const startOffset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month, 0).getDate();

    let cells = '';
    for (let i = 0; i < startOffset; i++) {
      cells += `<div class="cal-cell" aria-hidden="true"></div>`;
    }

    const pad = (n) => String(n).padStart(2, '0');
    for (let d = 1; d <= daysInMonth; d++) {
      const iso = `${year}-${pad(month)}-${pad(d)}`;
      const dots = dayMap[iso] || [];
      const hasClass = dots.length > 0;
      const isSelected = state.selectedDate === iso;

      const cls = ['cal-cell', hasClass ? 'has-class' : '', isSelected ? 'is-selected' : '']
        .filter(Boolean)
        .join(' ');

      const dotsHtml = hasClass
        ? `<span class="cal-dots">${dots.map((col) => `<i style="background:${col};"></i>`).join('')}</span>`
        : `<span class="cal-dots"></span>`;

      if (hasClass) {
        cells += `<button type="button" class="${cls}" data-cal-day="${iso}" aria-label="Ngày ${d}/${month}/${year} có lớp khai giảng">${d}${dotsHtml}</button>`;
      } else {
        cells += `<div class="${cls}">${d}${dotsHtml}</div>`;
      }
    }

    $('#cal-days').innerHTML = cells;
  }

  /* =========================================================================
     RENDER CENTER SCHEDULED FEED + TBD SECTION
     ========================================================================= */
  function renderFeedAndTbd() {
    const scheduledBlock = $('#scheduled-block');
    const tbdSection = $('#tbd-section');
    const allScheduled = getMatchingScheduled();
    const tbdList = getMatchingTbd();

    // If user explicitly filters only 'tbd', hide scheduled block cleanly
    if (state.filter === 'tbd') {
      scheduledBlock.classList.add('is-hidden');
    } else {
      scheduledBlock.classList.remove('is-hidden');
      let list = allScheduled.filter((c) => c.startDateISO.startsWith(state.ym));

      const resetBtn = $('#reset-day-btn');
      if (state.selectedDate) {
        list = list.filter((c) => c.startDateISO === state.selectedDate);
        $('#feed-title').textContent = `${getWeekdayVN(state.selectedDate)}, ${formatDateVN(state.selectedDate)}`;
        $('#feed-sub').textContent = `${list.length} lớp khai giảng trong ngày này`;
        resetBtn.classList.remove('is-hidden');
      } else {
        $('#feed-title').textContent = `${formatMonthLabel(state.ym)} — ${list.length} lớp khai giảng`;
        $('#feed-sub').textContent = 'Bấm vào ngày có chấm màu trên lịch để lọc riêng ngày đó';
        resetBtn.classList.add('is-hidden');
      }

      const feedEl = $('#class-feed');
      if (!list.length) {
        feedEl.innerHTML = `
          <div style="background:#fff;border:1px solid var(--line);border-radius:16px;padding:30px 20px;text-align:center;">
            <p style="margin:0 0 10px;font-weight:700;color:var(--yena-navy);">Không có lớp đã chốt lịch trong ${formatMonthLabel(state.ym)} cho bộ lọc hiện tại.</p>
            <button type="button" class="btn btn-outline btn-sm" id="feed-reset-all">Xem toàn bộ lịch khai giảng</button>
          </div>
        `;
      } else {
        feedEl.innerHTML = list
          .map((c) => {
            const lang = cfg.LANGUAGES[c.lang];
            const inst = getInstructor(c.instructorId);
            const [y, m, d] = c.startDateISO.split('-');
            const wd = getWeekdayVN(c.startDateISO);

            return `
              <article class="class-card">
                <div class="date-block" style="background: ${lang.gradient};">
                  <span class="date-block__wd">${esc(wd)}</span>
                  <span class="date-block__day">${esc(d)}</span>
                  <span class="date-block__my">${esc(m)}/${esc(y)}</span>
                  <span class="date-block__end">${esc(c.shift)}</span>
                </div>

                <div>
                  <div class="class-card__tags">
                    ${c.promoBadge ? `<span class="tag tag--urgent">${esc(c.promoBadge)}</span>` : ''}
                    <span class="tag" style="background:${lang.softBg};color:${lang.accent};">
                      <i style="width:6px;height:6px;border-radius:50%;background:${lang.dotColor};display:inline-block;"></i>
                      ${esc(lang.badge)} · ${esc(c.code)}
                    </span>
                    <span class="tag tag--offline">${esc(c.formatLabel)}</span>
                  </div>

                  <h4 class="class-card__title">${esc(c.title)}</h4>
                  <p class="class-card__subtitle">${esc(c.subtitle)}</p>

                  <div class="class-card__meta">
                    ${
                      inst
                        ? `<div class="meta-row">
                            <span class="meta-row__icon">👤</span>
                            <span>Giảng viên: <button type="button" class="meta-teacher-btn" data-open-inst="${esc(inst.id)}">${esc(inst.name)}</button></span>
                          </div>`
                        : ''
                    }
                    <div class="meta-row">
                      <span class="meta-row__icon">🕒</span>
                      <span>${esc(c.schedule)} · <strong>${esc(c.duration)}</strong></span>
                    </div>
                    <div class="meta-row">
                      <span class="meta-row__icon">📍</span>
                      <span>${esc(c.location)}${c.bookFee && c.bookFee !== 'Liên hệ trung tâm' ? ` · Sách: <strong>${esc(c.bookFee)}</strong>` : ''}</span>
                    </div>
                  </div>

                  <div class="class-card__footer">
                    <div>
                      <span class="tuition__promo">${esc(c.promoPrice)}</span>
                      ${c.originalPrice ? `<span class="tuition__old">${esc(c.originalPrice)}</span>` : ''}
                    </div>
                    <div class="class-card__actions">
                      <button type="button" class="btn btn-ghost-teal btn-sm" data-open-course="${esc(c.id)}">Chi tiết</button>
                      <button type="button" class="btn btn-cta btn-sm" data-quick-reg="${esc(c.id)}">Giữ chỗ →</button>
                    </div>
                  </div>
                </div>
              </article>
            `;
          })
          .join('');
      }

      // Other month quick jump button
      const otherYm = state.ym === '2027-01' ? '2027-02' : '2027-01';
      const otherCount = allScheduled.filter((c) => c.startDateISO.startsWith(otherYm)).length;
      const nextWrap = $('#next-month-wrap');
      if (otherCount > 0) {
        const arrow = otherYm > state.ym ? '→' : '←';
        nextWrap.innerHTML = `
          <button type="button" class="btn btn-outline" data-jump-ym="${otherYm}">
            ${otherYm > state.ym ? `${formatMonthLabel(otherYm)} có thêm ${otherCount} lớp ${arrow}` : `${arrow} Xem lại ${formatMonthLabel(otherYm)} (${otherCount} lớp)`}
          </button>
        `;
      } else {
        nextWrap.innerHTML = '';
      }
    }

    // Render Sắp mở lịch (TBD) section
    if (!tbdList.length || state.filter === 'scheduled' || state.selectedDate) {
      tbdSection.classList.add('is-hidden');
    } else {
      tbdSection.classList.remove('is-hidden');
      $('#tbd-title').textContent = `Các lớp sắp mở lịch khai giảng (${tbdList.length} lớp)`;
      $('#tbd-grid').innerHTML = tbdList
        .map((c) => {
          const lang = cfg.LANGUAGES[c.lang];
          return `
            <article class="tbd-item">
              <div class="tbd-item__top">
                <span class="tag" style="background:${lang.softBg};color:${lang.accent};">
                  <i style="width:6px;height:6px;border-radius:50%;background:${lang.dotColor};display:inline-block;"></i>
                  ${esc(lang.badge)} · ${esc(c.code)}
                </span>
                <span class="tag tag--hybrid">Sắp mở lịch</span>
                <span class="tag tag--offline">${esc(c.shift)}</span>
              </div>

              <h4 class="tbd-item__title">${esc(c.title)}</h4>

              <div class="tbd-item__meta">
                <span>🕒 Dự kiến: <strong>${esc(c.schedule)}</strong></span>
                <span>📚 ${esc(c.duration)}</span>
                ${c.bookFee && c.bookFee !== 'Liên hệ trung tâm' ? `<span>📖 Sách: ${esc(c.bookFee)}</span>` : ''}
                <span>📍 ${esc(c.location)}</span>
              </div>

              <div class="tbd-item__foot">
                <div>
                  <span class="tuition__promo">${esc(c.promoPrice)}</span>
                  ${c.originalPrice ? `<span class="tuition__old">${esc(c.originalPrice)}</span>` : ''}
                </div>
                <div class="class-card__actions">
                  <button type="button" class="btn btn-ghost-teal btn-sm" data-open-course="${esc(c.id)}">Chi tiết</button>
                  <button type="button" class="btn btn-outline btn-sm" data-quick-reg="${esc(c.id)}">Đăng ký nhận lịch →</button>
                </div>
              </div>
            </article>
          `;
        })
        .join('');
    }
  }

  /* =========================================================================
     RENDER RIGHT SIDEBAR (OTHER MONTH SCHEDULED CLASSES)
     ========================================================================= */
  function renderRightSidebar() {
    const otherYm = state.ym === '2027-01' ? '2027-02' : '2027-01';
    const otherCourses = cfg.COURSES_2027.filter(
      (c) => c.status === 'scheduled' && c.startDateISO.startsWith(otherYm)
    ).sort((a, b) => a.startDateISO.localeCompare(b.startDateISO));

    $('#side-list-title').textContent = `Lịch khai giảng ${formatMonthLabel(otherYm)}`;
    $('#side-list-sub').textContent = `${otherCourses.length} lớp đã chốt lịch — bấm để xem nhanh`;

    $('#side-mini-list').innerHTML = otherCourses
      .map((c) => {
        const lang = cfg.LANGUAGES[c.lang];
        const inst = getInstructor(c.instructorId);
        const [, m, d] = c.startDateISO.split('-');
        return `
          <div class="mini-row" data-jump-course="${esc(c.id)}" role="button" tabindex="0">
            <div class="mini-date" style="border-top: 3px solid ${lang.dotColor};">
              <strong>${esc(d)}</strong>
              <span>TH ${esc(m)}</span>
            </div>
            <div>
              <div class="mini-info__title">${esc(c.title)}</div>
              <div class="mini-info__meta">${inst ? esc(inst.name) + ' · ' : ''}${esc(c.days)} · ${esc(c.promoPrice)}</div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  /* =========================================================================
     RENDER TUITION OVERVIEW TABLE (Exact Sheet 1)
     ========================================================================= */
  function renderTuitionTable() {
    const groups = [
      { key: 'en', title: 'TIẾNG ANH', bg: '#EAF7F9', color: '#1E7B88' },
      { key: 'cn', title: 'TIẾNG TRUNG', bg: '#FCF7E3', color: '#9A7914' },
      { key: 'kr', title: 'TIẾNG HÀN', bg: '#FDF0F2', color: '#B84354' }
    ];

    let rowsHtml = '';
    groups.forEach((g) => {
      rowsHtml += `
        <tr class="lang-group-row">
          <td colspan="8" style="background:${g.bg};color:${g.color};">${g.title}</td>
        </tr>
      `;
      cfg.TUITION_TABLE.filter((r) => r.lang === g.key).forEach((r) => {
        rowsHtml += `
          <tr>
            <td><strong>${esc(r.course)}</strong></td>
            <td>${esc(r.paymentType)}</td>
            <td>${esc(r.sessions)}</td>
            <td style="color:var(--ink-muted);${r.originalPrice !== '—' ? 'text-decoration:line-through;' : ''}">${esc(r.originalPrice)}</td>
            <td><strong style="color:var(--yena-cyan-dark);">${esc(r.promoPrice)}</strong></td>
            <td><strong style="color:var(--yena-navy);">${esc(r.monthlyPrice)}</strong></td>
            <td>${esc(r.bookFee)}</td>
            <td><span class="tag tag--offline">${esc(r.format)}</span></td>
          </tr>
        `;
      });
    });

    $('#tuition-table-body').innerHTML = rowsHtml;
  }

  /* =========================================================================
     RENDER INSTRUCTORS GRID
     ========================================================================= */
  function renderInstructors() {
    $('#instructors-grid').innerHTML = cfg.INSTRUCTORS.map((inst) => {
      const classes = cfg.COURSES_2027.filter((c) => c.instructorId === inst.id && c.status === 'scheduled').sort(
        (a, b) => a.startDateISO.localeCompare(b.startDateISO)
      );
      const nextText = classes.length
        ? `KG ${classes[0].startDateISO.slice(8, 10)}/${classes[0].startDateISO.slice(5, 7)}/2027`
        : 'Đang cập nhật lịch';

      return `
        <article class="inst-card">
          <div class="inst-avatar" style="background: ${inst.avatarBg};">${esc(inst.initials)}</div>
          <h3 class="inst-name">${esc(inst.name)}</h3>
          <p class="inst-role">${esc(inst.role)}</p>
          <span class="inst-next">${esc(nextText)}</span>
          <button type="button" class="btn btn-outline btn-sm" data-open-inst="${esc(inst.id)}">Giới thiệu &amp; Lịch dạy</button>
        </article>
      `;
    }).join('');
  }

  /* =========================================================================
     POPULATE FORM OPTIONS, TESTIMONIALS & FAQS
     ========================================================================= */
  function populateFormSelectAndSlots(selectId, slotsId, prefix) {
    const grouped = { en: [], cn: [], kr: [] };
    cfg.COURSES_2027.forEach((c) => grouped[c.lang].push(c));

    let optHtml = '<option value="">-- Chọn khóa học muốn đăng ký --</option>';
    ['en', 'cn', 'kr'].forEach((k) => {
      optHtml += `<optgroup label="${esc(cfg.LANGUAGES[k].name)}">`;
      grouped[k].forEach((c) => {
        const suffix = c.status === 'scheduled' ? `KG ${formatDateVN(c.startDateISO)}` : 'Sắp mở lịch';
        const label = `${c.title} (${suffix})`;
        optHtml += `<option value="${esc(label)}" data-cid="${esc(c.id)}">${esc(label)}</option>`;
      });
      optHtml += '</optgroup>';
    });
    optHtml += `<optgroup label="Gói ưu đãi & Tư vấn">
      <option value="Trọn lộ trình Tiếng Trung H0 – H3 (Ưu đãi 6.000.000đ)">Trọn lộ trình Tiếng Trung H0 – H3 (Ưu đãi 6.000.000đ)</option>
      <option value="Cần tư vấn chọn khóa & kiểm tra trình độ">Cần tư vấn chọn khóa &amp; kiểm tra trình độ</option>
    </optgroup>`;
    $(`#${selectId}`).innerHTML = optHtml;

    $(`#${slotsId}`).innerHTML = cfg.SCHEDULE_OPTIONS.map(
      (slot, i) => `
      <div class="slot-pill">
        <input type="checkbox" id="${prefix}-slot-${i}" name="schedules" value="${esc(slot)}" />
        <label for="${prefix}-slot-${i}">${esc(slot)}</label>
      </div>
    `
    ).join('');
  }

  function renderTestimonialsAndFaqs() {
    if (cfg.GOOGLE_MAPS_INFO) {
      const gm = cfg.GOOGLE_MAPS_INFO;
      const summaryEl = $('#gmaps-summary');
      if (summaryEl) {
        summaryEl.innerHTML = `
          <span class="gmaps-summary__score">${esc(gm.rating)}</span>
          <span class="gmaps-summary__stars" aria-label="5 sao">★★★★★</span>
          <span style="color:var(--ink-2);"><strong>${esc(gm.totalReviews)} đánh giá</strong> trên Google Maps</span>
        `;
      }
      const moreLink = $('#gmaps-more-link');
      if (moreLink) {
        moreLink.href = gm.url;
        moreLink.textContent = `Xem tất cả ${gm.totalReviews} đánh giá trên Google Maps →`;
      }
    }

    $('#testi-grid').innerHTML = cfg.TESTIMONIALS.map(
      (t) => `
      <article class="testi-card">
        <div class="testi-top">
          <span class="gmaps-badge">✓ Google Maps</span>
          <span class="testi-stars" aria-label="5 sao">★★★★★</span>
        </div>
        <p class="testi-text">${esc(t.quote)}</p>
        ${t.translation ? `<p class="testi-translation">${esc(t.translation)}</p>` : ''}
        <div class="testi-author">
          <div class="testi-avatar" style="background:${t.avatarBg};color:${t.avatarColor};">${esc(t.initials)}</div>
          <div>
            <div style="font-weight:800;font-size:14px;color:var(--yena-navy);">${esc(t.name)}</div>
            <div style="font-size:12.5px;color:var(--ink-muted);">${esc(t.meta || t.course || '')}</div>
          </div>
        </div>
      </article>
    `
    ).join('');

    $('#faq-list').innerHTML = cfg.FAQS.map(
      (f, i) => `
      <div class="faq-item ${i === 0 ? 'is-open' : ''}">
        <button type="button" class="faq-q" aria-expanded="${i === 0}">
          <span>${esc(f.q)}</span>
          <span style="font-size:18px;color:var(--ink-muted);">${i === 0 ? '−' : '+'}</span>
        </button>
        <div class="faq-a" style="${i === 0 ? 'max-height:260px;' : ''}">
          <div class="faq-a__inner">${esc(f.a)}</div>
        </div>
      </div>
    `
    ).join('');
  }

  /* =========================================================================
     MODALS
     ========================================================================= */
  function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('is-open');
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('is-open');
  }

  function openCourseDetailModal(courseId) {
    const c = cfg.COURSES_2027.find((x) => x.id === courseId);
    if (!c) return;
    const lang = cfg.LANGUAGES[c.lang];
    const inst = getInstructor(c.instructorId);

    const startText =
      c.status === 'scheduled'
        ? `${getWeekdayVN(c.startDateISO)}, ${formatDateVN(c.startDateISO)}`
        : 'Sắp mở lịch (đăng ký trước để nhận lịch sớm)';

    $('#course-detail-content').innerHTML = `
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
        <span class="tag" style="background:${lang.softBg};color:${lang.accent};">${esc(lang.badge)} · ${esc(c.code)}</span>
        <span class="tag tag--offline">${esc(c.formatLabel)}</span>
      </div>
      <h3 style="margin:0 0 6px;font-size:21px;color:var(--yena-navy);">${esc(c.title)}</h3>
      <p style="margin:0 0 16px;font-size:14px;color:var(--ink-2);">${esc(c.subtitle)}</p>

      <div class="summary-box">
        <div><span>Ngày khai giảng:</span><strong>${esc(startText)}</strong></div>
        <div><span>Lịch học &amp; Thời lượng:</span><strong>${esc(c.schedule)} · ${esc(c.duration)}</strong></div>
        <div><span>Giảng viên phụ trách:</span><strong>${inst ? esc(inst.name) : 'Đang cập nhật'}</strong></div>
        <div><span>Địa điểm học:</span><strong>${esc(c.location)}</strong></div>
        <div><span>Học phí:</span><strong style="color:var(--yena-cyan-dark);">${esc(c.promoPrice)} ${c.originalPrice ? `<s style="color:var(--ink-muted);font-weight:500;">${esc(c.originalPrice)}</s>` : ''}</strong></div>
        <div><span>Tiền sách:</span><strong>${esc(c.bookFee)}</strong></div>
      </div>

      <h4 style="margin:14px 0 8px;font-size:14px;color:var(--yena-navy);">Thông tin nổi bật:</h4>
      <ul style="margin:0 0 20px;padding-left:18px;font-size:13.5px;color:var(--ink-2);display:flex;flex-direction:column;gap:6px;">
        ${c.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}
      </ul>

      <div style="display:flex;gap:10px;justify-content:flex-end;">
        <button type="button" class="btn btn-outline btn-sm" data-close-modal="course-detail-modal">Đóng</button>
        <button type="button" class="btn btn-cta btn-sm" data-quick-reg="${esc(c.id)}" data-close-before="course-detail-modal">Giữ chỗ khóa này →</button>
      </div>
    `;
    openModal('course-detail-modal');
  }

  function openInstructorModal(instId) {
    const inst = getInstructor(instId);
    if (!inst) return;
    const classes = cfg.COURSES_2027.filter((c) => c.instructorId === inst.id && c.status === 'scheduled').sort(
      (a, b) => a.startDateISO.localeCompare(b.startDateISO)
    );

    $('#instructor-modal-content').innerHTML = `
      <div class="inst-modal-left" style="background: ${inst.avatarBg};">
        <span style="font-size:11.5px;font-weight:700;padding:4px 12px;border-radius:999px;background:rgba(255,255,255,0.2);margin-bottom:16px;">${esc(inst.tag)}</span>
        <div style="width:104px;height:104px;border-radius:50%;background:rgba(255,255,255,0.2);border:3px solid rgba(255,255,255,0.65);display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:800;margin-bottom:14px;">
          ${esc(inst.initials)}
        </div>
        <h3 style="margin:0 0 4px;font-size:22px;">${esc(inst.name)}</h3>
        <p style="margin:0;font-size:13px;opacity:0.9;">${esc(inst.role)}</p>
      </div>

      <div class="inst-modal-right">
        <div class="inst-stats-row">
          ${inst.stats.map((s) => `<div class="inst-stat-box"><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`).join('')}
        </div>

        <h4 style="margin:0 0 8px;font-size:13px;text-transform:uppercase;letter-spacing:0.05em;color:var(--ink-muted);">Thông tin giảng dạy</h4>
        <ul style="margin:0 0 18px;padding-left:18px;font-size:13.5px;color:var(--ink-2);display:flex;flex-direction:column;gap:6px;">
          ${inst.bio.map((b) => `<li>${esc(b)}</li>`).join('')}
        </ul>

        <h4 style="margin:0 0 10px;font-size:13px;text-transform:uppercase;letter-spacing:0.05em;color:var(--ink-muted);">Lớp sắp khai giảng (${classes.length})</h4>
        <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:18px;">
          ${classes
            .map(
              (c) => `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border:1px solid var(--line);border-radius:11px;background:var(--bg-hub);">
              <div>
                <div style="font-size:13px;font-weight:700;color:var(--yena-navy);">${esc(c.title)}</div>
                <div style="font-size:12px;color:var(--ink-muted);">KG ${formatDateVN(c.startDateISO)} · ${esc(c.schedule)}</div>
              </div>
              <button type="button" class="btn btn-cta btn-sm" data-quick-reg="${esc(c.id)}" data-close-before="instructor-modal">Giữ chỗ</button>
            </div>
          `
            )
            .join('')}
        </div>

        <button type="button" class="btn btn-navy btn-sm" style="width:100%;" data-filter-by-inst="${esc(inst.id)}">
          Xem lịch khai giảng của ${esc(inst.name)} →
        </button>
      </div>
    `;
    openModal('instructor-modal');
  }

  function prefillForm(formEl, courseId, customCourseValue) {
    const select = $('select[name="course"]', formEl);
    const slotCbs = $$('input[name="schedules"]', formEl);

    if (courseId) {
      const c = cfg.COURSES_2027.find((x) => x.id === courseId);
      if (c) {
        const opt = Array.from(select.options).find((o) => o.dataset.cid === courseId);
        if (opt) select.value = opt.value;
        slotCbs.forEach((cb) => {
          cb.checked = cb.value === c.defaultSlot;
        });
      }
    } else if (customCourseValue) {
      select.value = customCourseValue;
    }
  }

  function openQuickRegister(courseId, customCourseValue) {
    const form = $('#modal-registration-form');
    form.reset();
    $$('.is-error', form).forEach((el) => el.classList.remove('is-error'));
    $$('.f-err', form).forEach((el) => el.classList.remove('is-visible'));
    prefillForm(form, courseId, customCourseValue);
    openModal('quick-reg-modal');
    setTimeout(() => $('#md-fullName').focus(), 120);
  }

  /* =========================================================================
     FORM VALIDATION & GOOGLE SHEETS SUBMISSION
     ========================================================================= */
  function validateRegForm(form) {
    let ok = true;
    const nameIn = $('input[name="fullName"]', form);
    const phoneIn = $('input[name="phone"]', form);
    const courseSel = $('select[name="course"]', form);
    const slots = $$('input[name="schedules"]:checked', form);

    const setErr = (el, bad) => {
      el.classList.toggle('is-error', bad);
      const err = el.parentElement.querySelector('.f-err');
      if (err) err.classList.toggle('is-visible', bad);
      if (bad) ok = false;
    };

    setErr(nameIn, !nameIn.value.trim() || nameIn.value.trim().length < 2);
    const cleanPhone = phoneIn.value.replace(/[\s.\-()]/g, '');
    setErr(phoneIn, !/^(\+?84|0)\d{8,10}$/.test(cleanPhone));
    setErr(courseSel, !courseSel.value);

    const slotErr = $('[data-slot-err]', form);
    if (slots.length === 0) {
      slotErr.classList.add('is-visible');
      ok = false;
    } else {
      slotErr.classList.remove('is-visible');
    }
    return ok;
  }

  async function sendToGoogleSheet(payload) {
    const url = (cfg.GOOGLE_SHEET_WEBHOOK_URL || '').trim();
    if (!url) {
      await new Promise((r) => setTimeout(r, 380));
      return { mode: 'demo' };
    }
    const body = new URLSearchParams();
    Object.entries(payload).forEach(([k, v]) => body.append(k, v));
    await fetch(url, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
      body: body.toString()
    });
    return { mode: 'live' };
  }

  async function handleFormSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!validateRegForm(form)) return;

    const btn = $('button[type="submit"]', form);
    const prevTxt = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Đang gửi thông tin...';

    const record = {
      timestamp: formatNowVN(),
      fullName: $('input[name="fullName"]', form).value.trim(),
      phone: $('input[name="phone"]', form).value.trim(),
      email: $('input[name="email"]', form).value.trim(),
      course: $('select[name="course"]', form).value,
      studyMode: ($('input[name="studyMode"]:checked', form) || {}).value || 'Offline CS1 (21 Khu Đồi Trà, Đà Lạt)',
      schedules: $$('input[name="schedules"]:checked', form).map((c) => c.value).join(' | '),
      note: ($('[name="note"]', form) || {}).value.trim(),
      source: 'Landing Page Lịch Khai Giảng 2027'
    };

    try {
      const res = await sendToGoogleSheet(record);
      saveDemoLead(record);
      form.reset();
      closeModal('quick-reg-modal');

      $('#success-summary').innerHTML = `
        <div><span>Học viên:</span><strong>${esc(record.fullName)}</strong></div>
        <div><span>SĐT / Zalo:</span><strong>${esc(record.phone)}</strong></div>
        <div><span>Khóa đăng ký:</span><strong>${esc(record.course)}</strong></div>
        <div><span>Hình thức:</span><strong>${esc(record.studyMode)}</strong></div>
        <div><span>Lịch học chọn:</span><strong>${esc(record.schedules)}</strong></div>
      `;
      $('#demo-mode-note').classList.toggle('is-hidden', res.mode === 'live');
      $('#view-sheet-from-success').classList.toggle('is-hidden', res.mode === 'live');
      openModal('success-modal');
    } catch (err) {
      console.error(err);
      alert('Có lỗi kết nối tạm thời. Vui lòng thử lại hoặc gọi Hotline Yena!');
    } finally {
      btn.disabled = false;
      btn.textContent = prevTxt;
    }
  }

  /* =========================================================================
     DEMO SHEET MODAL & CSV EXPORT
     ========================================================================= */
  function renderDemoSheet() {
    const leads = getDemoLeads();
    const tbody = $('#demo-sheet-tbody');
    if (!leads.length) {
      tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:24px;color:var(--ink-muted);">Chưa có dữ liệu đăng ký thử nào. Hãy bấm "Giữ chỗ" hoặc điền form trên trang để kiểm tra!</td></tr>`;
      return;
    }
    tbody.innerHTML = leads
      .map(
        (r) => `
      <tr>
        <td style="white-space:nowrap;">${esc(r.timestamp)}</td>
        <td><strong>${esc(r.fullName)}</strong></td>
        <td style="white-space:nowrap;">${esc(r.phone)}</td>
        <td>${esc(r.email || '—')}</td>
        <td>${esc(r.course)}</td>
        <td>${esc(r.studyMode)}</td>
        <td>${esc(r.schedules)}</td>
        <td>${esc(r.note || '—')}</td>
      </tr>
    `
      )
      .join('');
  }

  function exportCsv() {
    const leads = getDemoLeads();
    if (!leads.length) { alert('Chưa có dữ liệu để tải.'); return; }
    const headers = ['Thời gian', 'Họ và tên', 'Số điện thoại', 'Email', 'Khóa học đăng ký', 'Hình thức', 'Lịch học có thể học', 'Ghi chú'];
    const keys = ['timestamp', 'fullName', 'phone', 'email', 'course', 'studyMode', 'schedules', 'note'];
    const lines = [headers.join(','), ...leads.map((r) => keys.map((k) => `"${String(r[k] || '').replace(/"/g, '""')}"`).join(','))];
    const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'yena-dang-ky-2027-demo.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  /* =========================================================================
     REFRESH HUB + BIND EVENTS
     ========================================================================= */
  function refreshHub() {
    renderFilterChips();
    renderCalendar();
    renderFeedAndTbd();
    renderRightSidebar();
  }

  function bindEvents() {
    window.addEventListener('scroll', () => {
      $('#navbar').classList.toggle('is-scrolled', window.scrollY > 10);
    });

    $('#mobile-toggle').addEventListener('click', () => {
      $('#main-nav').classList.toggle('is-mobile-open');
    });
    $$('#main-nav a').forEach((a) =>
      a.addEventListener('click', () => $('#main-nav').classList.remove('is-mobile-open'))
    );

    $('#cal-prev').addEventListener('click', () => {
      const i = MONTHS_AVAILABLE.indexOf(state.ym);
      if (i > 0) { state.ym = MONTHS_AVAILABLE[i - 1]; state.selectedDate = null; refreshHub(); }
    });
    $('#cal-next').addEventListener('click', () => {
      const i = MONTHS_AVAILABLE.indexOf(state.ym);
      if (i < MONTHS_AVAILABLE.length - 1) { state.ym = MONTHS_AVAILABLE[i + 1]; state.selectedDate = null; refreshHub(); }
    });

    $('#reset-day-btn').addEventListener('click', () => {
      state.selectedDate = null;
      refreshHub();
    });

    $('#hero-test-btn').addEventListener('click', () =>
      openQuickRegister(null, 'Cần tư vấn chọn khóa & kiểm tra trình độ')
    );

    const sideComboBtn = $('#side-combo-btn');
    if (sideComboBtn) {
      sideComboBtn.addEventListener('click', () =>
        openQuickRegister(null, 'Trọn lộ trình Tiếng Trung H0 – H3 (Ưu đãi 6.000.000đ)')
      );
    }

    $$('form[data-reg-form]').forEach((f) => f.addEventListener('submit', handleFormSubmit));

    const openSheet = () => { renderDemoSheet(); openModal('demo-sheet-modal'); };
    if (!isGoogleSheetConnected()) {
      $('#sheet-status-pill').addEventListener('click', openSheet);
    }
    $('#open-demo-sheet-btn').addEventListener('click', openSheet);
    $('#view-sheet-from-success').addEventListener('click', () => {
      closeModal('success-modal');
      openSheet();
    });
    $('#export-csv-btn').addEventListener('click', exportCsv);
    $('#clear-demo-btn').addEventListener('click', () => {
      if (confirm('Xóa toàn bộ dữ liệu đăng ký thử?')) {
        localStorage.removeItem(STORAGE_KEY);
        renderDemoSheet();
      }
    });

    document.addEventListener('click', (e) => {
      const t = e.target;

      const chip = t.closest('[data-filter]');
      if (chip) {
        state.filter = chip.dataset.filter;
        state.selectedDate = null;
        ensureNonEmptyMonth();
        refreshHub();
        return;
      }

      if (t.closest('#clear-teacher-chip')) {
        state.teacherId = null;
        state.selectedDate = null;
        refreshHub();
        return;
      }

      const calDay = t.closest('[data-cal-day]');
      if (calDay) {
        const iso = calDay.dataset.calDay;
        state.selectedDate = state.selectedDate === iso ? null : iso;
        refreshHub();
        return;
      }

      const ymBtn = t.closest('[data-ym], [data-jump-ym]');
      if (ymBtn) {
        state.ym = ymBtn.dataset.ym || ymBtn.dataset.jumpYm;
        state.selectedDate = null;
        refreshHub();
        return;
      }

      const jumpC = t.closest('[data-jump-course]');
      if (jumpC) {
        const c = cfg.COURSES_2027.find((x) => x.id === jumpC.dataset.jumpCourse);
        if (c && c.startDateISO) {
          state.filter = 'all';
          state.teacherId = null;
          state.ym = c.startDateISO.slice(0, 7);
          state.selectedDate = c.startDateISO;
          refreshHub();
          $('#lich-khai-giang').scrollIntoView({ behavior: 'smooth' });
        }
        return;
      }

      if (t.closest('#feed-reset-all')) {
        state.filter = 'all';
        state.teacherId = null;
        state.selectedDate = null;
        state.ym = '2027-01';
        refreshHub();
        return;
      }

      const openC = t.closest('[data-open-course]');
      if (openC) {
        openCourseDetailModal(openC.dataset.openCourse);
        return;
      }

      const qReg = t.closest('[data-quick-reg]');
      if (qReg) {
        if (qReg.dataset.closeBefore) closeModal(qReg.dataset.closeBefore);
        openQuickRegister(qReg.dataset.quickReg);
        return;
      }

      const openInst = t.closest('[data-open-inst]');
      if (openInst) {
        openInstructorModal(openInst.dataset.openInst);
        return;
      }

      const filtInst = t.closest('[data-filter-by-inst]');
      if (filtInst) {
        state.teacherId = filtInst.dataset.filterByInst;
        state.filter = 'all';
        state.selectedDate = null;
        ensureNonEmptyMonth();
        refreshHub();
        closeModal('instructor-modal');
        $('#lich-khai-giang').scrollIntoView({ behavior: 'smooth' });
        return;
      }

      const fJump = t.closest('[data-jump-filter]');
      if (fJump) {
        state.filter = fJump.dataset.jumpFilter;
        state.teacherId = null;
        state.selectedDate = null;
        ensureNonEmptyMonth();
        refreshHub();
        return;
      }

      const faqQ = t.closest('.faq-q');
      if (faqQ) {
        const item = faqQ.closest('.faq-item');
        const ans = $('.faq-a', item);
        const opening = !item.classList.contains('is-open');
        item.classList.toggle('is-open', opening);
        faqQ.setAttribute('aria-expanded', String(opening));
        faqQ.lastElementChild.textContent = opening ? '−' : '+';
        ans.style.maxHeight = opening ? `${ans.scrollHeight}px` : '0px';
        return;
      }

      const closeBtn = t.closest('[data-close-modal]');
      if (closeBtn) {
        closeModal(closeBtn.dataset.closeModal);
      }
    });

    $$('.modal-backdrop').forEach((bd) => {
      bd.addEventListener('click', (e) => {
        if (e.target === bd) bd.classList.remove('is-open');
      });
    });
  }

  /* =========================================================================
     EMBED MODE (FOR LADIPAGE IFRAME AUTO-RESIZE)
     ========================================================================= */
  function initEmbedMode() {
    const params = new URLSearchParams(window.location.search);
    const embed = params.get('embed');
    if (!embed) return;

    document.body.classList.add('is-embed');
    if (embed === 'hub') {
      document.body.classList.add('is-embed-hub');
    }

    const postHeight = () => {
      if (window.parent === window) return;
      const h = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight
      );
      window.parent.postMessage({ type: 'yena-iframe-height', height: h }, '*');
    };

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => postHeight());
      ro.observe(document.body);
    }
    window.addEventListener('load', postHeight);
    window.addEventListener('resize', postHeight);
    setTimeout(postHeight, 200);
    setTimeout(postHeight, 800);
  }

  /* =========================================================================
     INIT
     ========================================================================= */
  initEmbedMode();
  renderCenterInfo();
  renderTuitionTable();
  populateFormSelectAndSlots('in-course', 'in-slot-pills', 'in');
  populateFormSelectAndSlots('md-course', 'md-slot-pills', 'md');
  renderInstructors();
  renderTestimonialsAndFaqs();
  refreshHub();
  bindEvents();
})();
