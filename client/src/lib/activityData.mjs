export const DAY = 86400000;
const validCount = count => Number.isSafeInteger(count) && count >= 0;
export function normalizeActivity(kind, result, now = new Date()) {
  const calendar = {};
  let end = new Date(now); end.setUTCHours(0, 0, 0, 0);
  if (kind === 'github') {
    if (!Array.isArray(result.contributions) || !result.contributions.length) throw new Error('Missing contributions');
    let latest = 0;
    for (const day of result.contributions) {
      const date = new Date(`${day.date}T00:00:00Z`);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(day.date) || !Number.isFinite(+date) || date.toISOString().slice(0,10) !== day.date || !validCount(day.count) || !Number.isInteger(day.level) || day.level < 0 || day.level > 4) throw new Error('Invalid contribution');
      calendar[day.date] = { count: day.count, level: day.level };
      if (+date <= +end) latest = Math.max(latest, +date);
    }
    if (!latest) throw new Error('Missing current contributions');
    end = new Date(latest);
  } else {
    const source = result.submissionCalendar;
    if (!source || typeof source !== 'object' || Array.isArray(source)) throw new Error('Missing submissions');
    for (const [timestamp, count] of Object.entries(source)) {
      const date = new Date(Number(timestamp) * 1000);
      if (!Number.isFinite(+date) || !validCount(count)) throw new Error('Invalid submission');
      calendar[date.toISOString().slice(0,10)] = { count, level: count === 0 ? 0 : count < 2 ? 1 : count < 4 ? 2 : count < 7 ? 3 : 4 };
    }
  }
  const start = new Date(+end - 364 * DAY);
  const days = Array(start.getUTCDay()).fill(null);
  for (let i = 0; i < 365; i++) {
    const date = new Date(+start + i * DAY), key = date.toISOString().slice(0,10);
    if (kind === 'github' && !calendar[key]) throw new Error('Incomplete contribution calendar');
    days.push({ date: key, ...(calendar[key] || {count: 0, level: 0}) });
  }
  return { days, end: end.toISOString().slice(0,10), total: days.reduce((sum, day) => sum + (day?.count || 0), 0), active: days.filter(day => day?.count > 0).length, checkedAt: now.toISOString() };
}
