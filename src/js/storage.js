window.HuyenHocStorage = (function () {
  const STORAGE_KEY = 'huyen_hoc_elearning_v3';
  const defaultState = { completedLessons: {}, quizHistory: [], bookmarks: [], lastLessonId: null, lastPartId: null };

  function cloneDefault() { return JSON.parse(JSON.stringify(defaultState)); }
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefault();
      return Object.assign(cloneDefault(), JSON.parse(raw));
    } catch (e) { return cloneDefault(); }
  }
  function saveState(state) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }
  function recordQuizResult(lessonId, partId, score, total) {
    const state = loadState();
    const percent = Math.round((score / total) * 100);
    const existing = state.completedLessons[lessonId] || { score: 0, attempts: 0, passed: false };
    existing.attempts += 1;
    existing.score = Math.max(existing.score, percent);
    if (percent >= 70) {
      existing.passed = true;
      existing.passedAt = existing.passedAt || new Date().toISOString();
    }
    state.completedLessons[lessonId] = existing;
    state.lastLessonId = lessonId;
    state.lastPartId = partId;
    state.quizHistory.unshift({ lessonId, score, total, percent, date: new Date().toISOString() });
    state.quizHistory = state.quizHistory.slice(0, 80);
    saveState(state);
    return { percent, passed: percent >= 70 };
  }
  function markLastVisited(partId, lessonId) {
    const state = loadState();
    state.lastPartId = partId;
    state.lastLessonId = lessonId;
    saveState(state);
  }
  function toggleBookmark(lessonId) {
    const state = loadState();
    const idx = state.bookmarks.indexOf(lessonId);
    if (idx >= 0) state.bookmarks.splice(idx, 1);
    else state.bookmarks.push(lessonId);
    saveState(state);
    return state.bookmarks.includes(lessonId);
  }
  function exportProgressJSON() {
    const data = JSON.stringify(loadState(), null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'huyen-hoc-tien-do-' + new Date().toISOString().slice(0, 10) + '.json';
    a.click();
    URL.revokeObjectURL(url);
  }
  function importProgressJSON(file, onSuccess, onError) {
    const reader = new FileReader();
    reader.onload = function (e) {
      try {
        const parsed = JSON.parse(e.target.result);
        if (typeof parsed !== 'object' || !parsed.completedLessons) throw new Error('Invalid');
        saveState(Object.assign(cloneDefault(), parsed));
        onSuccess();
      } catch (err) { onError('File JSON không hợp lệ.'); }
    };
    reader.readAsText(file);
  }
  function resetProgress() { localStorage.removeItem(STORAGE_KEY); }

  return { loadState, saveState, recordQuizResult, markLastVisited, toggleBookmark, exportProgressJSON, importProgressJSON, resetProgress };
})();
