window.HuyenHocQuiz = (function () {
  function getGradeLabel(percent) {
    if (percent >= 90) return 'Xuất sắc';
    if (percent >= 80) return 'Tốt';
    if (percent >= 65) return 'Khá';
    if (percent >= 50) return 'Cần ôn tập';
    return 'Nên học lại bài';
  }

  function renderQuiz(container, lesson, partId, onCompleted) {
    if (!lesson.quiz || lesson.quiz.length === 0) {
      container.innerHTML = '<p>Bài học này chưa có câu hỏi trắc nghiệm.</p>';
      return;
    }

    function renderForm() {
      container.innerHTML = `
        <div class="quiz-box">
          <h2>${lesson.isExam ? 'Bài kiểm tra tổng hợp' : 'Trắc nghiệm cuối bài'} (${lesson.quiz.length} câu)</h2>
          <p style="color: var(--text-muted); margin-bottom: 18px;">
            Đạt tối thiểu <strong>70%</strong> để đánh dấu hoàn thành. Sau khi nộp bài, hệ thống chấm điểm tự động và hiển thị lời giải thích chi tiết từng câu.
          </p>
          <form id="quizForm">
            ${lesson.quiz.map((q, idx) => `
              <div class="quiz-question" data-q="${idx}">
                <h4>Câu ${idx + 1}: ${q.question} ${q.type === 'multiple' ? '<span class="badge">Chọn nhiều đáp án</span>' : ''}</h4>
                <div class="quiz-options">
                  ${q.options.map((opt, oIdx) => `
                    <label class="quiz-option" data-opt="${oIdx}">
                      <input type="${q.type === 'multiple' ? 'checkbox' : 'radio'}" name="q_${idx}" value="${oIdx}" />
                      <span>${opt}</span>
                    </label>
                  `).join('')}
                </div>
                <div class="quiz-explanation" style="display:none;"></div>
              </div>
            `).join('')}
            <button type="submit" class="btn btn-primary">Nộp bài &amp; Chấm điểm</button>
          </form>
          <div id="quizResult"></div>
        </div>
      `;

      const form = container.querySelector('#quizForm');
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        let score = 0;

        lesson.quiz.forEach(function (q, idx) {
          const qEl = form.querySelector('.quiz-question[data-q="' + idx + '"]');
          const inputs = Array.from(qEl.querySelectorAll('input[name="q_' + idx + '"]'));
          const selected = inputs.filter(i => i.checked).map(i => Number(i.value));
          const correctArr = Array.isArray(q.answer) ? q.answer : [q.answer];

          const isCorrect = selected.length === correctArr.length && selected.every(v => correctArr.includes(v));
          if (isCorrect) score++;

          inputs.forEach(function (input) {
            input.disabled = true;
            const val = Number(input.value);
            const label = input.closest('.quiz-option');
            if (correctArr.includes(val)) label.classList.add('correct');
            else if (selected.includes(val)) label.classList.add('wrong');
          });

          const expEl = qEl.querySelector('.quiz-explanation');
          expEl.style.display = 'block';
          expEl.innerHTML = '<strong>' + (isCorrect ? '✔ Chính xác' : '✘ Chưa chính xác') + ':</strong> ' + q.explanation;
        });

        const res = window.HuyenHocStorage.recordQuizResult(lesson.id, partId, score, lesson.quiz.length);
        form.querySelector('button[type="submit"]').style.display = 'none';

        const resultEl = container.querySelector('#quizResult');
        resultEl.innerHTML = `
          <div class="quiz-result">
            <h3>Kết quả: ${score}/${lesson.quiz.length} câu (${res.percent}%) — ${getGradeLabel(res.percent)}</h3>
            <p style="margin: 8px 0 14px;">
              ${res.passed
                ? 'Chúc mừng! Bạn đã đạt ngưỡng tối thiểu (≥ 70%) và bài học đã được đánh dấu hoàn thành.'
                : 'Bạn chưa đạt ngưỡng 70%. Hãy đọc kỹ lời giải thích từng câu và nhấn Làm lại bài kiểm tra.'}
            </p>
            <button type="button" class="btn btn-secondary" id="retryQuizBtn">Làm lại bài kiểm tra</button>
          </div>
        `;
        resultEl.querySelector('#retryQuizBtn').addEventListener('click', renderForm);
        if (onCompleted) onCompleted();
      });
    }
    renderForm();
  }
  return { renderQuiz, getGradeLabel };
})();
