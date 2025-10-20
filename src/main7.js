const basket = document.getElementById('basket');
let dragging = false;

basket.ontouchstart = e => dragging = true;
basket.ontouchend = e => dragging = false;

ontouchmove = e => {
  if (!dragging) return;
  const t = e.touches[0];
  const a = document.createElement('div');
  a.className = 'apple';
  a.textContent = '🍎';
  a.style.position = 'absolute';
  a.style.left = t.clientX + 'px';
  a.style.top = (t.clientY - 80) + 'px';
  document.body.append(a);
}