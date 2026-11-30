window.HuyenHocDiagrams = (function () {
  function renderDiagram(type) {
    if (type === 'yin-yang') {
      return `<svg viewBox="0 0 220 220" width="210" height="210" role="img" aria-label="Sơ đồ Thái Cực">
        <circle cx="110" cy="110" r="100" fill="#231f1a" stroke="#b0893e" stroke-width="3"/>
        <path d="M110,10 A100,100 0 0,1 110,210 A50,50 0 0,1 110,110 A50,50 0 0,0 110,10 Z" fill="#fffdf8"/>
        <circle cx="110" cy="60" r="14" fill="#231f1a"/>
        <circle cx="110" cy="160" r="14" fill="#fffdf8"/>
      </svg>`;
    }
    if (type === 'wu-xing') {
      return `<svg viewBox="0 0 360 320" width="330" height="295" role="img" aria-label="Sơ đồ Ngũ Hành">
        <defs>
          <marker id="arr-g" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#2d6a4f"/></marker>
          <marker id="arr-r" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#9e2a2b"/></marker>
        </defs>
        <line x1="205" y1="55" x2="275" y2="115" stroke="#2d6a4f" stroke-width="2" marker-end="url(#arr-g)"/>
        <line x1="285" y1="155" x2="255" y2="235" stroke="#2d6a4f" stroke-width="2" marker-end="url(#arr-g)"/>
        <line x1="220" y1="260" x2="140" y2="260" stroke="#2d6a4f" stroke-width="2" marker-end="url(#arr-g)"/>
        <line x1="105" y1="235" x2="75" y2="155" stroke="#2d6a4f" stroke-width="2" marker-end="url(#arr-g)"/>
        <line x1="85" y1="115" x2="155" y2="55" stroke="#2d6a4f" stroke-width="2" marker-end="url(#arr-g)"/>
        <line x1="180" y1="70" x2="235" y2="235" stroke="#9e2a2b" stroke-width="1.5" stroke-dasharray="5,4" marker-end="url(#arr-r)"/>
        <line x1="225" y1="245" x2="90" y2="145" stroke="#9e2a2b" stroke-width="1.5" stroke-dasharray="5,4" marker-end="url(#arr-r)"/>
        <line x1="95" y1="135" x2="265" y2="135" stroke="#9e2a2b" stroke-width="1.5" stroke-dasharray="5,4" marker-end="url(#arr-r)"/>
        <line x1="270" y1="145" x2="135" y2="245" stroke="#9e2a2b" stroke-width="1.5" stroke-dasharray="5,4" marker-end="url(#arr-r)"/>
        <line x1="125" y1="235" x2="175" y2="70" stroke="#9e2a2b" stroke-width="1.5" stroke-dasharray="5,4" marker-end="url(#arr-r)"/>
        <g font-family="Noto Serif, serif" font-weight="700" font-size="14" text-anchor="middle">
          <circle cx="180" cy="45" r="28" fill="#c1121f"/><text x="180" y="50" fill="#fff">Hỏa</text>
          <circle cx="295" cy="135" r="28" fill="#b0893e"/><text x="295" y="140" fill="#fff">Thổ</text>
          <circle cx="245" cy="260" r="28" fill="#6c757d"/><text x="245" y="265" fill="#fff">Kim</text>
          <circle cx="115" cy="260" r="28" fill="#1d3557"/><text x="115" y="265" fill="#fff">Thủy</text>
          <circle cx="65" cy="135" r="28" fill="#2d6a4f"/><text x="65" y="140" fill="#fff">Mộc</text>
        </g>
      </svg>`;
    }
    if (type === 'ba-gua') {
      return `<svg viewBox="0 0 360 360" width="330" height="330" role="img" aria-label="Hậu Thiên Bát Quái">
        <circle cx="180" cy="180" r="155" fill="#fffdf8" stroke="#b0893e" stroke-width="2.5"/>
        <circle cx="180" cy="180" r="62" fill="#f7f3ea" stroke="#9e2a2b" stroke-width="2"/>
        <text x="180" y="176" text-anchor="middle" font-family="Noto Serif" font-weight="700" font-size="15" fill="#9e2a2b">Hậu Thiên</text>
        <text x="180" y="196" text-anchor="middle" font-family="Noto Serif" font-size="13" fill="#5c5346">Bát Quái</text>
        <g font-family="Noto Serif" font-weight="700" font-size="13" text-anchor="middle" fill="#231f1a">
          <text x="180" y="52">☲ Ly (Nam · 9)</text>
          <text x="180" y="320">☵ Khảm (Bắc · 1)</text>
          <text x="64" y="185">☳ Chấn (Đông · 3)</text>
          <text x="296" y="185">☱ Đoài (Tây · 7)</text>
          <text x="88" y="95">☴ Tốn (ĐN · 4)</text>
          <text x="272" y="95">☷ Khôn (TN · 2)</text>
          <text x="88" y="275">☶ Cấn (ĐB · 8)</text>
          <text x="272" y="275">☰ Càn (TB · 6)</text>
        </g>
      </svg>`;
    }
    if (type === 'luo-shu') {
      return `<div class="cung-grid">
        <div class="cung-cell"><strong>4 · Tốn</strong>Đông Nam · Mộc</div>
        <div class="cung-cell"><strong>9 · Ly</strong>Chính Nam · Hỏa</div>
        <div class="cung-cell"><strong>2 · Khôn</strong>Tây Nam · Thổ</div>
        <div class="cung-cell"><strong>3 · Chấn</strong>Chính Đông · Mộc</div>
        <div class="cung-cell" style="background:#fbf6eb;"><strong>5 · Trung</strong>Trung Cung · Thổ</div>
        <div class="cung-cell"><strong>7 · Đoài</strong>Chính Tây · Kim</div>
        <div class="cung-cell"><strong>8 · Cấn</strong>Đông Bắc · Thổ</div>
        <div class="cung-cell"><strong>1 · Khảm</strong>Chính Bắc · Thủy</div>
        <div class="cung-cell"><strong>6 · Càn</strong>Tây Bắc · Kim</div>
      </div>`;
    }
    if (type === 'qimen-board') {
      return `<div class="cung-grid">
        <div class="cung-cell"><strong>Tốn 4</strong>Đỗ Môn · Thiên Phụ</div>
        <div class="cung-cell"><strong>Ly 9</strong>Cảnh Môn · Thiên Anh</div>
        <div class="cung-cell"><strong>Khôn 2</strong>Tử Môn · Thiên Nhuế</div>
        <div class="cung-cell"><strong>Chấn 3</strong>Thương Môn · Thiên Xung</div>
        <div class="cung-cell" style="background:#fbf6eb;"><strong>Trung 5</strong>Thiên Cầm (Ký Khôn 2)</div>
        <div class="cung-cell"><strong>Đoài 7</strong>Kinh Môn · Thiên Trụ</div>
        <div class="cung-cell"><strong>Cấn 8</strong>Sinh Môn · Thiên Nhậm</div>
        <div class="cung-cell"><strong>Khảm 1</strong>Hưu Môn · Thiên Bồng</div>
        <div class="cung-cell"><strong>Càn 6</strong>Khai Môn · Thiên Tâm</div>
      </div>`;
    }
    if (type === 'la-kinh') {
      return `<svg viewBox="0 0 360 360" width="320" height="320" role="img" aria-label="Sơ đồ La Kinh">
        <circle cx="180" cy="180" r="165" fill="#fffdf8" stroke="#231f1a" stroke-width="2"/>
        <circle cx="180" cy="180" r="128" fill="#f7f3ea" stroke="#b0893e" stroke-width="2"/>
        <circle cx="180" cy="180" r="88" fill="#fffdf8" stroke="#9e2a2b" stroke-width="1.5"/>
        <circle cx="180" cy="180" r="42" fill="#fbf6eb" stroke="#231f1a" stroke-width="2"/>
        <line x1="180" y1="150" x2="180" y2="210" stroke="#9e2a2b" stroke-width="2.5"/>
        <text x="180" y="184" text-anchor="middle" font-size="11" font-weight="700" fill="#231f1a">Thiên Trì</text>
        <text x="180" y="114" text-anchor="middle" font-size="12" fill="#9e2a2b" font-weight="700">Hậu Thiên Bát Quái</text>
        <text x="180" y="72" text-anchor="middle" font-size="12" fill="#231f1a" font-weight="700">Địa Bàn 24 Sơn (Chính Châm)</text>
        <text x="180" y="34" text-anchor="middle" font-size="12" fill="#5c5346" font-weight="700">Nhân Bàn &amp; Thiên Bàn</text>
      </svg>`;
    }
    if (type === 'can-chi-table') {
      return `<table class="data-table">
        <thead><tr><th>Thiên Can (10)</th><th>Âm Dương</th><th>Ngũ Hành</th><th>Phương vị</th><th>Hợp Can</th></tr></thead>
        <tbody>
          <tr><td>Giáp (甲) / Ất (乙)</td><td>Dương / Âm</td><td>Mộc</td><td>Đông</td><td>Giáp–Kỷ (Thổ) / Ất–Canh (Kim)</td></tr>
          <tr><td>Bính (丙) / Đinh (丁)</td><td>Dương / Âm</td><td>Hỏa</td><td>Nam</td><td>Bính–Tân (Thủy) / Đinh–Nhâm (Mộc)</td></tr>
          <tr><td>Mậu (戊) / Kỷ (己)</td><td>Dương / Âm</td><td>Thổ</td><td>Trung ương</td><td>Mậu–Quý (Hỏa) / Giáp–Kỷ (Thổ)</td></tr>
          <tr><td>Canh (庚) / Tân (辛)</td><td>Dương / Âm</td><td>Kim</td><td>Tây</td><td>Ất–Canh (Kim) / Bính–Tân (Thủy)</td></tr>
          <tr><td>Nhâm (壬) / Quý (癸)</td><td>Dương / Âm</td><td>Thủy</td><td>Bắc</td><td>Đinh–Nhâm (Mộc) / Mậu–Quý (Hỏa)</td></tr>
        </tbody>
      </table>`;
    }
    if (type === 'tu-tru') {
      return `<table class="data-table">
        <thead><tr><th>Trụ Năm (Niên)</th><th>Trụ Tháng (Nguyệt)</th><th>Trụ Ngày (Nhật)</th><th>Trụ Giờ (Thời)</th></tr></thead>
        <tbody>
          <tr><td>Thiên Can Năm</td><td>Thiên Can Tháng</td><td><strong>Nhật Chủ (Bản mệnh)</strong></td><td>Thiên Can Giờ</td></tr>
          <tr><td>Địa Chi Năm</td><td>Địa Chi Tháng (Nguyệt Lệnh)</td><td>Địa Chi Ngày (Cung Phu Thê)</td><td>Địa Chi Giờ</td></tr>
          <tr><td>Tàng Can Năm</td><td>Tàng Can Tháng</td><td>Tàng Can Ngày</td><td>Tàng Can Giờ</td></tr>
        </tbody>
      </table>`;
    }
    if (type === 'tu-vi-12') {
      return `<div class="cung-grid" style="grid-template-columns:repeat(4,1fr); max-width:600px;">
        <div class="cung-cell"><strong>Tỵ</strong>Cung 6</div>
        <div class="cung-cell"><strong>Ngọ</strong>Cung 7</div>
        <div class="cung-cell"><strong>Mùi</strong>Cung 8</div>
        <div class="cung-cell"><strong>Thân</strong>Cung 9</div>
        <div class="cung-cell"><strong>Thìn</strong>Cung 5</div>
        <div class="cung-cell" style="grid-column:span 2; grid-row:span 2; display:flex; flex-direction:column; justify-content:center; background:#fbf6eb;"><strong>Thiên Bàn Tử Vi</strong>12 Cung Địa Chi<br/>14 Chính Tinh · Tứ Hóa</div>
        <div class="cung-cell"><strong>Dậu</strong>Cung 10</div>
        <div class="cung-cell"><strong>Mão</strong>Cung 4</div>
        <div class="cung-cell"><strong>Tuất</strong>Cung 11</div>
        <div class="cung-cell"><strong>Dần</strong>Cung 3</div>
        <div class="cung-cell"><strong>Sửu</strong>Cung 2</div>
        <div class="cung-cell"><strong>Tý</strong>Cung 1</div>
        <div class="cung-cell"><strong>Hợi</strong>Cung 12</div>
      </div>`;
    }
    return '';
  }
  return { renderDiagram };
})();
