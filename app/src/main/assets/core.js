/* The calendar is indexed by civil dates, independently of DST and UTC offset. */
const Core = (() => {
  const DAY = 86400000;
  const pad = n => String(n).padStart(2, '0');
  const key = d => [d.getFullYear(), pad(d.getMonth() + 1), pad(d.getDate())].join('-');
  const ordinal = s => Date.parse(s + 'T00:00:00Z') / DAY;
  const fromOrdinal = n => new Date(n * DAY).toISOString().slice(0, 10);
  const local = s => new Date(s + 'T12:00:00');
  const mod = (n, m) => ((n % m) + m) % m;
  function stats(history, today) {
    const days = Object.keys(history).filter(k => k <= today).sort();
    let best = 0, run = 0, prev = -Infinity;
    for (const day of days) {
      const n = ordinal(day);
      run = n === prev + 1 ? run + 1 : 1;
      best = Math.max(best, run);
      prev = n;
    }
    return { total: days.length, best, streak: prev >= ordinal(today) - 1 ? run : 0,
      solved: days.filter(d => history[d].status === 'solved').length };
  }
  // Only one signed decimal or a quotient of two integers is accepted.
  function ratio(s) {
    s = String(s).trim().replaceAll('−', '-').replace(',', '.');
    if (s.length > 90) return null;
    if (/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(s)) {
      const places = (s.split('.')[1] || '').length;
      return [BigInt(s.replace('.', '')), 10n ** BigInt(places)];
    }
    const m = s.match(/^([+-]?\d+)\s*\/\s*([+-]?\d+)$/);
    return m && BigInt(m[2]) !== 0n ? [BigInt(m[1]), BigInt(m[2])] : null;
  }
  function check(ex, value) {
    if (ex.choices) return String(value) === ex.answer;
    const user = ratio(value), expected = ratio(ex.answer);
    return !!user && !!expected && user[0]*expected[1] === expected[0]*user[1];
  }
  return { key, ordinal, fromOrdinal, local, mod, stats, ratio, check, pad };
})();
if (typeof module !== 'undefined') module.exports = Core;

