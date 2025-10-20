const hat = document.getElementById('hat')

hat.addEventListener('touchmove', e => {
    e.preventDefault();
    const touch = e.touches[0];

    hat.style.left = `${touch.clientX - 40}px`;
    hat.style.top = `${touch.clientY - 40}px`;

}, {passive:false});