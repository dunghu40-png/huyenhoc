(function () {
  const appEl = document.getElementById('app');
  const PARTS = window.HUYEN_HOC_PARTS;
  const GLOSSARY = window.HUYEN_HOC_GLOSSARY;
  const Storage = window.HuyenHocStorage;

  function getAllLessons() {
    const list = [];
    PARTS.forEach(part => {
      part.chapters.forEach(ch => {
        ch.lessons.forEach(lesson => {
          list.push(Object.assign({
            partId: part.id, partTitle: part.title, chapterId: ch.id, chapterTitle: ch.title
          }, lesson));
        });
      });
    });
    return list;
  }

  function calcPartProgress(part, state) {
    const lessons = [];
    part.chapters.forEach(c => c.lessons.forEach(l => lessons.push(l)));
    if (lessons.length === 0) return { total: 0, done: 0, percent: 0 };
    const done = lessons.filter(l => state.completedLessons[l.id] && state.completedLessons[l.id].passed).length;
    return { total: lessons.length, done: done, percent: Math.round((done / lessons.length) * 100) };
  }

  function renderHome(isPartsPage) {
    const state = Storage.loadState();
    const allLessons = getAllLessons();
    const totalQuestions = allLessons.reduce((sum, l) => sum + (l.quiz ? l.quiz.length : 0), 0);
    const doneCount = allLessons.filter(l => state.completedLessons[l.id] && state.completedLessons[l.id].passed).length;
    const totalPercent = allLessons.length ? Math.round((doneCount / allLessons.length) * 100) : 0;
    const continueHref = state.lastLessonId ? '#/lesson/' + state.lastLessonId : '#/lesson/' + allLessons[0].id;
    const lastLessonObj = allLessons.find(l => l.id === state.lastLessonId);

    appEl.innerHTML = `
      <div class="container">
        ${!isPartsPage ? `
        <section class="hero">
          <span class="badge badge-level">8 Phần · ${allLessons.length} Bài học &amp; Đề thi · ${totalQuestions} Câu trắc nghiệm · Phòng Thực Hành</span>
          <h1>Huyền Học Phương Đông – Con Đường Tri Thức</h1>
          <p>Hệ thống tự học trực tuyến toàn diện từ Triết học nền tảng, Kinh Dịch, Can Chi – Lịch pháp, Mệnh lý (Bát Tự, Tử Vi), Phong thủy (Loan Đầu, Bát Trạch, Tam Hợp, Huyền Không) đến Kỳ Môn Độn Giáp, Tam Thức và Nghiên cứu cổ thư.</p>
          <div class="progress-wrap">
            <div class="progress-meta">
              <span>Tiến độ toàn khóa học</span>
              <strong>${doneCount}/${allLessons.length} bài hoàn thành (${totalPercent}%)</strong>
            </div>
            <div class="progress-bar"><div class="progress-fill" style="width:${totalPercent}%"></div></div>
          </div>
          ${lastLessonObj ? `<p style="font-size:0.9rem; margin-bottom:10px;">Bài học gần nhất: <strong>${lastLessonObj.title}</strong> (${lastLessonObj.partTitle})</p>` : ''}
          <div class="hero-actions">
            <a href="${continueHref}" class="btn btn-primary">${state.lastLessonId ? 'Tiếp tục học' : 'Bắt đầu Phần 1'}</a>
            <a href="#/practice" class="btn btn-gold">Mở Phòng Thực Hành &amp; Thi 30 câu</a>
            <a href="#/parts" class="btn btn-secondary">Xem 8 Phần học</a>
            <a href="#/glossary" class="btn btn-secondary">Từ điển thuật ngữ</a>
          </div>
        </section>
        ` : `<h1 style="margin-bottom:8px;">Lộ trình 8 Phần Học Chuyên Sâu</h1><p style="color:var(--text-muted); margin-bottom:24px;">Mỗi phần gồm các chương tách riêng, bài học chi tiết chuẩn 9 mục lý thuyết, bài tập thực hành và trắc nghiệm chấm điểm tự động.</p>`}

        <h2 style="margin-bottom: 18px;">${isPartsPage ? 'Danh sách 8 Phần' : 'Tổng quan 8 Phần học'}</h2>
        <div class="grid-2">
          ${PARTS.map(p => {
            const prog = calcPartProgress(p, state);
            const statusText = prog.percent === 100 ? 'Đã hoàn thành' : (prog.done > 0 ? 'Đang học' : 'Chưa bắt đầu');
            return `
              <div class="card">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; gap:8px; flex-wrap:wrap;">
                  <span class="badge">Phần ${p.number} · ${p.chapters.length} chương</span>
                  <span class="badge ${prog.percent === 100 ? 'badge-done' : ''}">${statusText} (${prog.percent}%)</span>
                </div>
                <h3 style="margin-bottom:8px;"><a href="#/part/${p.id}">${p.title}</a></h3>
                <p style="color:var(--text-muted); font-size:0.92rem; margin-bottom:12px;">${p.description}</p>
                <div class="progress-bar" style="height:6px; margin-bottom:14px;"><div class="progress-fill" style="width:${prog.percent}%"></div></div>
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span style="font-size:0.84rem; color:var(--text-muted);">${prog.done}/${prog.total} bài đạt ≥ 70%</span>
                  <a href="#/part/${p.id}" class="btn btn-secondary" style="padding:7px 14px; font-size:0.86rem;">Mở phần học →</a>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function renderPartDetail(partId) {
    const part = PARTS.find(p => p.id === partId);
    if (!part) return renderNotFound();
    const state = Storage.loadState();
    const prog = calcPartProgress(part, state);

    appEl.innerHTML = `
      <div class="container">
        <p style="margin-bottom:14px;"><a href="#/parts">← Quay lại 8 Phần học</a></p>
        <div class="card" style="margin-bottom:24px; border-top:4px solid var(--accent-gold);">
          <span class="badge">Phần ${part.number}</span>
          <h1 style="margin:8px 0;">${part.title}</h1>
          <p style="color:var(--text-muted); margin-bottom:10px;">${part.description}</p>
          <p><strong>Mục tiêu học tập:</strong> ${part.goal}</p>
          <div class="progress-wrap">
            <div class="progress-meta"><span>Tiến độ hoàn thành</span><strong>${prog.done}/${prog.total} bài (${prog.percent}%)</strong></div>
            <div class="progress-bar"><div class="progress-fill" style="width:${prog.percent}%"></div></div>
          </div>
        </div>

        ${part.chapters.map(ch => `
          <div class="card" style="margin-bottom:18px;">
            <h2 style="font-size:1.22rem; margin-bottom:14px; color:var(--accent-red);">${ch.title}</h2>
            <div style="display:flex; flex-direction:column; gap:10px;">
              ${ch.lessons.map(l => {
                const st = state.completedLessons[l.id];
                return `
                  <a href="#/lesson/${l.id}" style="display:flex; justify-content:space-between; align-items:center; gap:12px; padding:12px 16px; background:var(--bg-paper); border:1px solid var(--border-color); border-radius:6px; color:var(--text-main);">
                    <div>
                      <strong>${l.title}</strong> ${l.isExam ? '<span class="badge badge-exam">Kiểm tra cuối phần</span>' : ''}
                      <div style="font-size:0.84rem; color:var(--text-muted);">${l.level} · ${l.duration} phút · ${l.quiz.length} câu trắc nghiệm</div>
                    </div>
                    <span class="badge ${st && st.passed ? 'badge-done' : ''}">${st && st.passed ? '✔ Đã đạt (' + st.score + '%)' : 'Chưa đạt'}</span>
                  </a>
                `;
              }).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderLesson(lessonId) {
    const allLessons = getAllLessons();
    const idx = allLessons.findIndex(l => l.id === lessonId);
    if (idx === -1) return renderNotFound();

    const lesson = allLessons[idx];
    const part = PARTS.find(p => p.id === lesson.partId);
    const prevLesson = idx > 0 ? allLessons[idx - 1] : null;
    const nextLesson = idx < allLessons.length - 1 ? allLessons[idx + 1] : null;

    Storage.markLastVisited(part.id, lesson.id);
    const state = Storage.loadState();
    const isBookmarked = state.bookmarks.includes(lesson.id);
    const st = state.completedLessons[lesson.id];

    appEl.innerHTML = `
      <div class="container">
        <button class="btn btn-secondary sidebar-mobile-btn" id="toggleSidebarBtn">☰ Mục lục ${part.title}</button>
        <div class="lesson-layout">
          <aside class="lesson-sidebar" id="lessonSidebar">
            <p style="margin-bottom:12px; font-size:0.88rem;"><a href="#/part/${part.id}">← Phần ${part.number}: ${part.title}</a></p>
            ${part.chapters.map(ch => `
              <div class="sidebar-chapter">
                <div class="sidebar-chapter-title">${ch.title}</div>
                ${ch.lessons.map(l => {
                  const done = state.completedLessons[l.id] && state.completedLessons[l.id].passed;
                  return `
                    <a href="#/lesson/${l.id}" class="sidebar-lesson ${l.id === lesson.id ? 'active' : ''}">
                      <span>${l.title}</span>
                      <span>${done ? '✔' : ''}</span>
                    </a>
                  `;
                }).join('')}
              </div>
            `).join('')}
          </aside>

          <article class="lesson-article">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
              <span class="badge">${part.title} · ${lesson.chapterTitle}</span>
              <button id="bookmarkBtn" class="btn btn-secondary" style="padding:6px 12px; font-size:0.85rem;">
                ${isBookmarked ? '★ Đã lưu bài' : '☆ Lưu bài học'}
              </button>
            </div>

            <h1 style="margin-top:12px; font-size:1.8rem;">${lesson.title}</h1>
            <div class="lesson-meta">
              <span class="badge badge-level">Cấp độ: ${lesson.level}</span>
              <span class="badge">⏱ ${lesson.duration} phút</span>
              <span class="badge ${st && st.passed ? 'badge-done' : ''}" id="lessonStatusBadge">
                ${st && st.passed ? '✔ Hoàn thành (' + st.score + '%)' : 'Chưa hoàn thành'}
              </span>
            </div>

            <p style="margin-bottom:22px;"><strong>Mục tiêu cần đạt:</strong> ${lesson.goal}</p>

            ${lesson.diagram ? `
              <div class="diagram-box">
                ${window.HuyenHocDiagrams.renderDiagram(lesson.diagram.type)}
                <div class="diagram-caption">${lesson.diagram.caption}</div>
              </div>
            ` : ''}

            ${lesson.sections.map(sec => `
              <section class="lesson-section">
                <h2>${sec.heading}</h2>
                ${sec.body ? `<p>${sec.body}</p>` : ''}
                ${sec.list ? `<ul>${sec.list.map(item => `<li>${item}</li>`).join('')}</ul>` : ''}
              </section>
            `).join('')}

            ${lesson.practice ? `
              <div class="practice-box">
                <h3 style="margin-bottom:8px; color:var(--success);">Bài tập Thực hành tự luyện</h3>
                <p style="margin-bottom:10px;">${lesson.practice.task}</p>
                <details>
                  <summary style="cursor:pointer; font-weight:600; color:var(--accent-red);">Xem gợi ý &amp; lời giải mẫu</summary>
                  <p style="margin-top:8px;">${lesson.practice.solution}</p>
                </details>
              </div>
            ` : ''}

            ${lesson.summary && lesson.summary.length ? `
              <div class="summary-box">
                <h3 style="margin-bottom:10px;">Phần ghi nhớ &amp; Tổng kết</h3>
                <ul style="margin-left:20px;">
                  ${lesson.summary.map(s => `<li style="margin-bottom:6px;">${s}</li>`).join('')}
                </ul>
              </div>
            ` : ''}

            <div id="quizMount"></div>

            <div class="lesson-nav-bottom">
              ${prevLesson ? `<a href="#/lesson/${prevLesson.id}" class="btn btn-secondary">← Bài trước</a>` : '<span></span>'}
              ${nextLesson ? `<a href="#/lesson/${nextLesson.id}" class="btn btn-primary">Bài tiếp theo →</a>` : `<a href="#/practice" class="btn btn-gold">Vào Phòng Thực Hành →</a>`}
            </div>
          </article>
        </div>
      </div>
    `;

    const toggleSidebarBtn = document.getElementById('toggleSidebarBtn');
    const sidebarEl = document.getElementById('lessonSidebar');
    if (toggleSidebarBtn) toggleSidebarBtn.addEventListener('click', () => sidebarEl.classList.toggle('open'));

    document.getElementById('bookmarkBtn').addEventListener('click', function (e) {
      const saved = Storage.toggleBookmark(lesson.id);
      e.target.textContent = saved ? '★ Đã lưu bài' : '☆ Lưu bài học';
    });

    window.HuyenHocQuiz.renderQuiz(document.getElementById('quizMount'), lesson, part.id, function () {
      const updated = Storage.loadState().completedLessons[lesson.id];
      const badge = document.getElementById('lessonStatusBadge');
      if (updated && updated.passed && badge) {
        badge.classList.add('badge-done');
        badge.textContent = '✔ Hoàn thành (' + updated.score + '%)';
      }
    });
  }

  function renderGlossary() {
    appEl.innerHTML = `
      <div class="container">
        <h1 style="margin-bottom:10px;">Từ điển Thuật ngữ Huyền học (${GLOSSARY.length} mục)</h1>
        <p style="color:var(--text-muted); margin-bottom:20px;">Tìm kiếm nhanh thuật ngữ Hán Việt, chữ Hán, định nghĩa và bài học liên quan.</p>
        <input type="search" id="glossarySearch" class="search-input" placeholder="Nhập thuật ngữ cần tìm..." />
        <div id="glossaryList" class="grid-2"></div>
      </div>
    `;
    const listEl = document.getElementById('glossaryList');
    function draw(keyword) {
      const k = (keyword || '').trim().toLowerCase();
      const filtered = GLOSSARY.filter(g => g.term.toLowerCase().includes(k) || g.definition.toLowerCase().includes(k) || g.category.toLowerCase().includes(k));
      listEl.innerHTML = filtered.length ? filtered.map(g => `
        <div class="card">
          <span class="badge" style="margin-bottom:8px;">${g.category}</span>
          <h3 style="margin-bottom:8px;">${g.term}</h3>
          <p style="color:var(--text-muted); font-size:0.93rem; margin-bottom:12px;">${g.definition}</p>
          ${g.lessonId ? `<a href="#/lesson/${g.lessonId}">Đi tới bài học liên quan →</a>` : ''}
        </div>
      `).join('') : '<p>Không tìm thấy thuật ngữ phù hợp.</p>';
    }
    draw('');
    document.getElementById('glossarySearch').addEventListener('input', e => draw(e.target.value));
  }

  function renderStats() {
    const state = Storage.loadState();
    const allLessons = getAllLessons();
    const doneCount = allLessons.filter(l => state.completedLessons[l.id] && state.completedLessons[l.id].passed).length;
    const scores = Object.values(state.completedLessons).map(v => v.score);
    const avgScore = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;

    appEl.innerHTML = `
      <div class="container">
        <h1 style="margin-bottom:20px;">Thống kê &amp; Quản lý Tiến độ Học tập</h1>
        <div class="grid-4" style="margin-bottom:28px;">
          <div class="card"><div>Tổng số bài học</div><h2 style="font-size:2rem; color:var(--accent-red);">${allLessons.length}</h2></div>
          <div class="card"><div>Đã hoàn thành</div><h2 style="font-size:2rem; color:var(--success);">${doneCount}</h2></div>
          <div class="card"><div>Chưa hoàn thành</div><h2 style="font-size:2rem;">${allLessons.length - doneCount}</h2></div>
          <div class="card"><div>Điểm trung bình</div><h2 style="font-size:2rem; color:var(--accent-gold);">${avgScore}%</h2></div>
        </div>
        <div class="card" style="margin-bottom:24px;">
          <h2 style="margin-bottom:14px;">Tiến độ từng phần</h2>
          ${PARTS.map(p => {
            const prog = calcPartProgress(p, state);
            return `<div class="progress-wrap"><div class="progress-meta"><span>Phần ${p.number}: ${p.title}</span><strong>${prog.done}/${prog.total} (${prog.percent}%)</strong></div><div class="progress-bar"><div class="progress-fill" style="width:${prog.percent}%"></div></div></div>`;
          }).join('')}
        </div>
        <div class="card">
          <h2 style="margin-bottom:12px;">Sao lưu &amp; Khôi phục dữ liệu (JSON)</h2>
          <div style="display:flex; flex-wrap:wrap; gap:12px;">
            <button id="exportBtn" class="btn btn-primary">Xuất dữ liệu (.json)</button>
            <label class="btn btn-secondary" style="cursor:pointer;">Nhập dữ liệu (.json)<input type="file" id="importInput" accept=".json" style="display:none;" /></label>
            <button id="resetBtn" class="btn btn-danger">Xóa toàn bộ tiến độ</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById('exportBtn').addEventListener('click', Storage.exportProgressJSON);
    document.getElementById('importInput').addEventListener('change', function (e) {
      const file = e.target.files[0];
      if (!file) return;
      Storage.importProgressJSON(file, () => { alert('Nhập tiến độ thành công!'); renderStats(); }, err => alert(err));
    });
    document.getElementById('resetBtn').addEventListener('click', () => {
      if (confirm('Xóa toàn bộ tiến độ học tập?')) { Storage.resetProgress(); renderStats(); }
    });
  }

  function renderNotFound() {
    appEl.innerHTML = '<div class="container"><div class="card"><h2>Không tìm thấy trang</h2><p style="margin-top:12px;"><a href="#/">Quay về Trang chủ</a></p></div></div>';
  }

  function route() {
    const hash = location.hash || '#/';
    const parts = hash.split('/');
    const path = parts[1] || 'home';
    const param = parts[2];

    document.querySelectorAll('.main-nav a').forEach(a => a.classList.toggle('active', path === a.dataset.route));

    if (path === 'home' || path === '') renderHome(false);
    else if (path === 'parts') renderHome(true);
    else if (path === 'part' && param) renderPartDetail(param);
    else if (path === 'lesson' && param) renderLesson(param);
    else if (path === 'practice') window.HuyenHocPractice.renderPracticePage(appEl, getAllLessons());
    else if (path === 'glossary') renderGlossary();
    else if (path === 'stats') renderStats();
    else renderNotFound();

    window.scrollTo(0, 0);
  }

  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  menuToggle.addEventListener('click', () => mainNav.classList.toggle('open'));
  mainNav.addEventListener('click', () => mainNav.classList.remove('open'));

  window.addEventListener('hashchange', route);
  route();
})();
