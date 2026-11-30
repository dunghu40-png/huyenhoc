window.HuyenHocPractice = (function () {
  const CANS = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
  const CHIS = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  const NAP_AM = [
    'Hải Trung Kim','Lư Trung Hỏa','Đại Lâm Mộc','Lộ Bàng Thổ','Kiếm Phong Kim','Sơn Đầu Hỏa',
    'Giản Hạ Thủy','Thành Đầu Thổ','Bạch Lạp Kim','Dương Liễu Mộc','Tuyền Trung Thủy','Ốc Thượng Thổ',
    'Tích Lịch Hỏa','Tùng Bách Mộc','Trường Lưu Thủy','Sa Trung Kim','Sơn Hạ Hỏa','Bình Địa Mộc',
    'Bích Thượng Thổ','Kim Bạch Kim','Phú Đăng Hỏa','Thiên Hà Thủy','Đại Trạch Thổ','Thoa Xuyến Kim',
    'Tang Đố Mộc','Đại Khê Thủy','Sa Trung Thổ','Thiên Thượng Hỏa','Thạch Lựu Mộc','Đại Hải Thủy'
  ];

  // Tiên Thiên Bát Quái (index 1..8)
  const TRIGRAMS = {
    1: { name: 'Càn', sym: '☰', el: 'Kim', bits: [1,1,1] },
    2: { name: 'Đoài', sym: '☱', el: 'Kim', bits: [1,1,0] },
    3: { name: 'Ly', sym: '☲', el: 'Hỏa', bits: [1,0,1] },
    4: { name: 'Chấn', sym: '☳', el: 'Mộc', bits: [1,0,0] },
    5: { name: 'Tốn', sym: '☴', el: 'Mộc', bits: [0,1,1] },
    6: { name: 'Khảm', sym: '☵', el: 'Thủy', bits: [0,1,0] },
    7: { name: 'Cấn', sym: '☶', el: 'Thổ', bits: [0,0,1] },
    8: { name: 'Khôn', sym: '☷', el: 'Thổ', bits: [0,0,0] }
  };

  function bitsToTrigram(b0, b1, b2) {
    for (let k = 1; k <= 8; k++) {
      const b = TRIGRAMS[k].bits;
      if (b[0] === b0 && b[1] === b1 && b[2] === b2) return k;
    }
    return 8;
  }

  function compareElements(theEl, dungEl) {
    if (theEl === dungEl) return 'Thể Dụng Tỷ Hòa — Cát lợi, thuận hòa.';
    const sinh = { 'Mộc':'Hỏa', 'Hỏa':'Thổ', 'Thổ':'Kim', 'Kim':'Thủy', 'Thủy':'Mộc' };
    const khac = { 'Mộc':'Thổ', 'Thổ':'Thủy', 'Thủy':'Hỏa', 'Hỏa':'Kim', 'Kim':'Mộc' };
    if (sinh[dungEl] === theEl) return 'Dụng sinh Thể — Đại Cát, được trợ lực, có lợi.';
    if (sinh[theEl] === dungEl) return 'Thể sinh Dụng — Hao tổn sức lực hoặc tài lực.';
    if (khac[theEl] === dungEl) return 'Thể khắc Dụng — Chủ động nắm quyền, có thể thành nhưng tốn công.';
    if (khac[dungEl] === theEl) return 'Dụng khắc Thể — Hung, gặp cản trở, bất lợi.';
    return '';
  }

  function renderPracticePage(container, allLessons) {
    container.innerHTML = `
      <div class="container">
        <h1 style="margin-bottom:8px;">Phòng Thực Hành Huyền Học Tương Tác</h1>
        <p style="color:var(--text-muted); margin-bottom:20px;">Thực hành trực tiếp các phép tính cốt lõi: Lục Thập Hoa Giáp – Ngũ Hổ/Ngũ Thử Độn, Lập quẻ Mai Hoa Dịch Số, An bàn Kỳ Môn &amp; Phi Tinh, và Luyện đề Trắc nghiệm Tổng hợp 30 câu.</p>

        <div class="tabs-bar" id="practiceTabs">
          <button class="tab-btn active" data-tab="maihoa">1. Lập quẻ Mai Hoa</button>
          <button class="tab-btn" data-tab="hoagiap">2. 60 Hoa Giáp &amp; Độn Can</button>
          <button class="tab-btn" data-tab="qimen">3. An Địa Bàn Kỳ Môn &amp; Phi Tinh</button>
          <button class="tab-btn" data-tab="mock30">4. Thi thử Tổng hợp (30 câu)</button>
        </div>

        <div id="practiceBody"></div>
      </div>
    `;

    const body = container.querySelector('#practiceBody');
    const tabs = container.querySelectorAll('.tab-btn');

    function showTab(name) {
      tabs.forEach(t => t.classList.toggle('active', t.dataset.tab === name));
      if (name === 'maihoa') renderMaiHoa(body);
      else if (name === 'hoagiap') renderHoaGiap(body);
      else if (name === 'qimen') renderQimenPhiTinh(body);
      else if (name === 'mock30') renderMock30(body, allLessons);
    }

    tabs.forEach(t => t.addEventListener('click', () => showTab(t.dataset.tab)));
    showTab('maihoa');
  }

  function renderMaiHoa(body) {
    body.innerHTML = `
      <div class="card">
        <h2 style="margin-bottom:10px;">Thực hành Lập quẻ Mai Hoa Dịch Số (Chủ – Hỗ – Biến)</h2>
        <p style="color:var(--text-muted); margin-bottom:16px;">Nhập 2 số bất kỳ (hoặc lấy theo ngày giờ hiện tại) để thực hành phân tích Thượng/Hạ quái, Hào động, Quẻ Hỗ, Quẻ Biến và quan hệ Thể – Dụng.</p>
        <div class="form-row">
          <div class="form-group"><label>Số thứ nhất (Thượng quái)</label><input type="number" id="mhNum1" class="form-control" value="11" min="1"/></div>
          <div class="form-group"><label>Số thứ hai (Hạ quái)</label><input type="number" id="mhNum2" class="form-control" value="25" min="1"/></div>
          <div class="form-group"><label>Số thứ ba (Tùy chọn tính hào động)</label><input type="number" id="mhNum3" class="form-control" value="7" min="0"/></div>
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button class="btn btn-primary" id="mhCalcBtn">Lập quẻ &amp; Phân tích</button>
          <button class="btn btn-secondary" id="mhNowBtn">Lấy theo thời gian hiện tại</button>
        </div>
        <div id="mhOut"></div>
      </div>
    `;

    function calc() {
      const n1 = Math.max(1, parseInt(body.querySelector('#mhNum1').value) || 1);
      const n2 = Math.max(1, parseInt(body.querySelector('#mhNum2').value) || 1);
      const n3 = Math.max(0, parseInt(body.querySelector('#mhNum3').value) || 0);

      const uIdx = (n1 % 8) || 8;
      const lIdx = (n2 % 8) || 8;
      const dong = ((n1 + n2 + n3) % 6) || 6;

      const uT = TRIGRAMS[uIdx], lT = TRIGRAMS[lIdx];
      const bits6 = lT.bits.concat(uT.bits); // 0..5 = hào 1..6

      // Hỗ quái: hạ = hào 2,3,4 (idx 1,2,3); thượng = hào 3,4,5 (idx 2,3,4)
      const hoLower = TRIGRAMS[bitsToTrigram(bits6[1], bits6[2], bits6[3])];
      const hoUpper = TRIGRAMS[bitsToTrigram(bits6[2], bits6[3], bits6[4])];

      // Biến quái: đảo hào dong-1
      const bienBits = bits6.slice();
      bienBits[dong - 1] = bienBits[dong - 1] ? 0 : 1;
      const bienLower = TRIGRAMS[bitsToTrigram(bienBits[0], bienBits[1], bienBits[2])];
      const bienUpper = TRIGRAMS[bitsToTrigram(bienBits[3], bienBits[4], bienBits[5])];

      const isLowerDong = dong <= 3;
      const theQ = isLowerDong ? uT : lT;
      const dungQ = isLowerDong ? lT : uT;
      const bienDungQ = isLowerDong ? bienLower : bienUpper;

      body.querySelector('#mhOut').innerHTML = `
        <div class="practice-result">
          <div class="grid-3" style="margin-bottom:16px;">
            <div class="card"><strong>Quẻ Chủ</strong><div style="font-size:1.5rem; margin:6px 0;">${uT.sym} / ${lT.sym}</div><div>Thượng: ${uT.name} (${uT.el})<br/>Hạ: ${lT.name} (${lT.el})<br/><strong>Hào động: Hào ${dong}</strong></div></div>
            <div class="card"><strong>Quẻ Hỗ (Diễn biến)</strong><div style="font-size:1.5rem; margin:6px 0;">${hoUpper.sym} / ${hoLower.sym}</div><div>Thượng: ${hoUpper.name} (${hoUpper.el})<br/>Hạ: ${hoLower.name} (${hoLower.el})</div></div>
            <div class="card"><strong>Quẻ Biến (Kết quả)</strong><div style="font-size:1.5rem; margin:6px 0;">${bienUpper.sym} / ${bienLower.sym}</div><div>Thượng: ${bienUpper.name} (${bienUpper.el})<br/>Hạ: ${bienLower.name} (${bienLower.el})</div></div>
          </div>
          <p><strong>1. Xác định Thể – Dụng:</strong> Hào động ở hào ${dong} (${isLowerDong ? 'Hạ quái' : 'Thượng quái'}) ⇒ <strong>Quẻ Thể</strong> là ${theQ.name} (${theQ.el}), <strong>Quẻ Dụng</strong> là ${dungQ.name} (${dungQ.el}).</p>
          <p style="margin-top:6px;"><strong>2. Quan hệ Chủ quái:</strong> ${compareElements(theQ.el, dungQ.el)}</p>
          <p style="margin-top:6px;"><strong>3. Quan hệ Quẻ Biến (${bienDungQ.name} – ${bienDungQ.el}):</strong> ${compareElements(theQ.el, bienDungQ.el)}</p>
        </div>
      `;
    }

    body.querySelector('#mhCalcBtn').addEventListener('click', calc);
    body.querySelector('#mhNowBtn').addEventListener('click', () => {
      const now = new Date();
      body.querySelector('#mhNum1').value = now.getMonth() + 1;
      body.querySelector('#mhNum2').value = now.getDate();
      body.querySelector('#mhNum3').value = now.getHours() + 1;
      calc();
    });
    calc();
  }

  function renderHoaGiap(body) {
    const rows = [];
    for (let i = 0; i < 60; i++) {
      const can = CANS[i % 10], chi = CHIS[i % 12];
      const nap = NAP_AM[Math.floor(i / 2)];
      const tuanIdx = Math.floor(i / 10);
      const tuanThu = 'Giáp ' + CHIS[(tuanIdx * 10) % 12];
      const kv1 = CHIS[(tuanIdx * 10 + 10) % 12], kv2 = CHIS[(tuanIdx * 10 + 11) % 12];
      rows.push({ stt: i + 1, cc: can + ' ' + chi, nap, tuanThu, kv: kv1 + ' – ' + kv2 });
    }

    body.innerHTML = `
      <div class="card" style="margin-bottom:20px;">
        <h2 style="margin-bottom:10px;">Thực hành Ngũ Hổ Độn (Can Tháng) &amp; Ngũ Thử Độn (Can Giờ)</h2>
        <div class="form-row">
          <div class="form-group">
            <label>Chọn Thiên Can Năm / Ngày</label>
            <select id="donCanSelect" class="form-control">
              ${CANS.map((c, i) => `<option value="${i}">${c}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label>Chọn Địa Chi Tháng (tính từ Dần) / Giờ (tính từ Tý)</label>
            <select id="donChiSelect" class="form-control">
              ${CHIS.map((c, i) => `<option value="${i}">${c}</option>`).join('')}
            </select>
          </div>
        </div>
        <div id="donOut" class="practice-result"></div>
      </div>

      <div class="card">
        <h2 style="margin-bottom:10px;">Bảng tra đầy đủ 60 Lục Thập Hoa Giáp, Nạp Âm &amp; Không Vong</h2>
        <input type="search" id="hgSearch" class="search-input" placeholder="Tìm nhanh (ví dụ: Giáp Tý, Hải Trung Kim, Thìn, Tuất...)" />
        <div style="overflow-x:auto;">
          <table class="data-table">
            <thead><tr><th>STT</th><th>Can Chi</th><th>Nạp Âm Ngũ Hành</th><th>Tuần Thủ</th><th>Không Vong</th></tr></thead>
            <tbody id="hgTbody"></tbody>
          </table>
        </div>
      </div>
    `;

    function calcDon() {
      const canIdx = Number(body.querySelector('#donCanSelect').value);
      const chiIdx = Number(body.querySelector('#donChiSelect').value);
      // Ngũ Hổ Độn: Giáp/Kỷ(0,5)->Bính(2); Ất/Canh(1,6)->Mậu(4); Bính/Tân(2,7)->Canh(6); Đinh/Nhâm(3,8)->Nhâm(8); Mậu/Quý(4,9)->Giáp(0)
      const startMonthCan = [2, 4, 6, 8, 0][canIdx % 5];
      const offsetFromDan = (chiIdx - 2 + 12) % 12;
      const monthCan = CANS[(startMonthCan + offsetFromDan) % 10];

      // Ngũ Thử Độn: Giáp/Kỷ->Giáp(0); Ất/Canh->Bính(2); Bính/Tân->Mậu(4); Đinh/Nhâm->Canh(6); Mậu/Quý->Nhâm(8)
      const startHourCan = [0, 2, 4, 6, 8][canIdx % 5];
      const hourCan = CANS[(startHourCan + chiIdx) % 10];

      body.querySelector('#donOut').innerHTML = `
        <p><strong>Ngũ Hổ Độn:</strong> Năm có Can <strong>${CANS[canIdx]}</strong> ⇒ Tháng Dần khởi <strong>${CANS[startMonthCan]} Dần</strong> ⇒ Tháng <strong>${CHIS[chiIdx]}</strong> là <strong>${monthCan} ${CHIS[chiIdx]}</strong>.</p>
        <p style="margin-top:6px;"><strong>Ngũ Thử Độn:</strong> Ngày có Can <strong>${CANS[canIdx]}</strong> ⇒ Giờ Tý khởi <strong>${CANS[startHourCan]} Tý</strong> ⇒ Giờ <strong>${CHIS[chiIdx]}</strong> là <strong>${hourCan} ${CHIS[chiIdx]}</strong>.</p>
      `;
    }

    function drawTable(q) {
      const k = (q || '').trim().toLowerCase();
      const filtered = rows.filter(r => r.cc.toLowerCase().includes(k) || r.nap.toLowerCase().includes(k) || r.kv.toLowerCase().includes(k));
      body.querySelector('#hgTbody').innerHTML = filtered.map(r => `<tr><td>${r.stt}</td><td><strong>${r.cc}</strong></td><td>${r.nap}</td><td>${r.tuanThu}</td><td>${r.kv}</td></tr>`).join('');
    }

    body.querySelector('#donCanSelect').addEventListener('change', calcDon);
    body.querySelector('#donChiSelect').addEventListener('change', calcDon);
    body.querySelector('#hgSearch').addEventListener('input', e => drawTable(e.target.value));
    calcDon();
    drawTable('');
  }

  function renderQimenPhiTinh(body) {
    const QM_ORDER = ['Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý', 'Đinh', 'Bính', 'Ất'];
    const CUNG_META = {
      4: 'Tốn 4 (ĐN)', 9: 'Ly 9 (Nam)', 2: 'Khôn 2 (TN)',
      3: 'Chấn 3 (Đông)', 5: 'Trung 5', 7: 'Đoài 7 (Tây)',
      8: 'Cấn 8 (ĐB)', 1: 'Khảm 1 (Bắc)', 6: 'Càn 6 (TB)'
    };
    const GRID_SEQ = [4, 9, 2, 3, 5, 7, 8, 1, 6];

    body.innerHTML = `
      <div class="grid-2">
        <div class="card">
          <h2 style="margin-bottom:10px;">Thực hành An Địa Bàn Kỳ Môn Độn Giáp</h2>
          <div class="form-row">
            <div class="form-group"><label>Loại Độn</label>
              <select id="qmType" class="form-control"><option value="1">Dương Độn (Thuận)</option><option value="-1">Âm Độn (Nghịch)</option></select>
            </div>
            <div class="form-group"><label>Số Cục (1–9)</label>
              <select id="qmCuc" class="form-control">${[1,2,3,4,5,6,7,8,9].map(n => `<option value="${n}">Cục ${n}</option>`).join('')}</select>
            </div>
          </div>
          <div id="qmBoardOut"></div>
        </div>

        <div class="card">
          <h2 style="margin-bottom:10px;">Thực hành Vận Bàn Huyền Không Phi Tinh</h2>
          <div class="form-row">
            <div class="form-group"><label>Chọn Vận (1–9)</label>
              <select id="ptVan" class="form-control">${[1,2,3,4,5,6,7,8,9].map(n => `<option value="${n}" ${n===9?'selected':''}>Vận ${n} ${n===9?'(2024–2043)':''}</option>`).join('')}</select>
            </div>
          </div>
          <div id="ptBoardOut"></div>
        </div>
      </div>
    `;

    function drawQM() {
      const dir = Number(body.querySelector('#qmType').value);
      const cuc = Number(body.querySelector('#qmCuc').value);
      const map = {};
      for (let i = 0; i < 9; i++) {
        let pos = ((cuc - 1 + dir * i) % 9 + 9) % 9 + 1;
        map[pos] = QM_ORDER[i];
      }
      body.querySelector('#qmBoardOut').innerHTML = `
        <div class="cung-grid" style="margin-top:14px;">
          ${GRID_SEQ.map(p => `<div class="cung-cell"><strong>${map[p]}</strong>${CUNG_META[p]}</div>`).join('')}
        </div>
      `;
    }

    function drawPT() {
      const van = Number(body.querySelector('#ptVan').value);
      const PATH = [5, 6, 7, 8, 9, 1, 2, 3, 4];
      const map = {};
      for (let i = 0; i < 9; i++) {
        const star = ((van - 1 + i) % 9) + 1;
        map[PATH[i]] = star;
      }
      const STAR_NAMES = {1:'Nhất Bạch',2:'Nhị Hắc',3:'Tam Bích',4:'Tứ Lục',5:'Ngũ Hoàng',6:'Lục Bạch',7:'Thất Xích',8:'Bát Bạch',9:'Cửu Tử'};
      body.querySelector('#ptBoardOut').innerHTML = `
        <div class="cung-grid" style="margin-top:14px;">
          ${GRID_SEQ.map(p => `<div class="cung-cell"><strong>Sao ${map[p]} · ${STAR_NAMES[map[p]]}</strong>${CUNG_META[p]}</div>`).join('')}
        </div>
      `;
    }

    body.querySelector('#qmType').addEventListener('change', drawQM);
    body.querySelector('#qmCuc').addEventListener('change', drawQM);
    body.querySelector('#ptVan').addEventListener('change', drawPT);
    drawQM();
    drawPT();
  }

  function renderMock30(body, allLessons) {
    // Pool all quiz questions across 8 parts and pick 30 randomized questions
    const pool = [];
    allLessons.forEach(l => {
      (l.quiz || []).forEach(q => pool.push(q));
    });

    function startTest() {
      const shuffled = pool.slice().sort(() => Math.random() - 0.5);
      const selected = shuffled.slice(0, Math.min(30, shuffled.length));
      body.innerHTML = `<div class="card"><div id="mock30Mount"></div></div>`;
      window.HuyenHocQuiz.renderQuiz(
        body.querySelector('#mock30Mount'),
        { id: 'mock-exam-30', title: 'Đề thi Tổng hợp Toàn khóa 30 câu', isExam: true, quiz: selected },
        'mock-30'
      );
    }

    body.innerHTML = `
      <div class="card">
        <h2 style="margin-bottom:10px;">Đề Thi Trắc Nghiệm Tổng Hợp Toàn Khóa (30 Câu Ngẫu Nhiên)</h2>
        <p style="color:var(--text-muted); margin-bottom:16px;">Hệ thống tự động rút ngẫu nhiên <strong>30 câu hỏi</strong> từ ngân hàng ${pool.length} câu hỏi xuyên suốt 8 phần học. Mỗi lần làm lại sẽ tạo một bộ đề mới để bạn rèn luyện toàn diện.</p>
        <button class="btn btn-primary" id="startMock30Btn">Bắt đầu làm đề 30 câu</button>
      </div>
    `;
    body.querySelector('#startMock30Btn').addEventListener('click', startTest);
  }

  return { renderPracticePage };
})();
