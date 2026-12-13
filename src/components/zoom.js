export function suivreSouris(e) {
  const zone = e.currentTarget.getBoundingClientRect();
  const img = e.currentTarget.querySelector("img");
  if (!img) return;
  const x = ((e.clientX - zone.left) / zone.width) * 100;
  const y = ((e.clientY - zone.top) / zone.height) * 100;
  img.style.transformOrigin = `${x}% ${y}%`;
}
