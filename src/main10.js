const doll = document.getElementById('doll');
let clone = null;

doll.addEventListener('touchstart', e => {
  const t = e.touches[0];
  clone = doll.cloneNode(true);
  document.body.appendChild(clone);
  clone.style.left = t.clientX - 40 + 'px';
  clone.style.top = t.clientY - 40 + 'px';
});

doll.addEventListener('touchmove', e => {
  if (!clone) return;
  const t = e.touches[0];
  clone.style.left = t.clientX - 40 + 'px';
  clone.style.top = t.clientY - 40 + 'px';
});

doll.addEventListener('touchend', () => {
  clone = null; 
});