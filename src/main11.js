const text = document.getElementById('text')
let rotation = 0;

text.addEventListener('touchmove', e => {
    e.preventDefault();
    const touch = e.touches[0];

    text.style.left = `${touch.clientX - 40}px`;
    text.style.top = `${touch.clientY - 40}px`;

    text.style.fontSize = Math.floor(Math.random() * 48) + "px"

}, {passive:false});