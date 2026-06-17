export function buildSpark(hist) {
  const w = 120, h = 30;
  if (!hist || hist.length < 2) return '';
  const mn = Math.min(...hist), mx = Math.max(...hist);
  const rng = (mx - mn) || 1;
  return hist
    .map((v, i) => {
      const x = (i / (hist.length - 1)) * w;
      const y = h - ((v - mn) / rng) * (h - 4) - 2;
      return x.toFixed(1) + ',' + y.toFixed(1);
    })
    .join(' ');
}
