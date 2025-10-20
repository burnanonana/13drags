const face1 = document.getElementById('face1')
let rotation = 0;

face1.addEventListener('touchmove', e => {
    e.preventDefault();
    const touch = e.touches[0];

    face1.style.left = `${touch.clientX - 40}px`;
    face1.style.top = `${touch.clientY - 40}px`;

    face1.style.opacity = Math.random().toFixed(2);

}, {passive:false});