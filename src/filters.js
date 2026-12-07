function todayLocal(now) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
function overdue(tasks, now) {
  const today = todayLocal(now);
  return tasks.filter(t => !t.done && t.due < today);
}
function searchByTitle(tasks, keyword) {
  const q = String(keyword || '').trim().toLowerCase();
  if (!q) return tasks.slice();
  return tasks.filter(t => t.title.toLowerCase().includes(q));
}
module.exports = { todayLocal, overdue, searchByTitle };
