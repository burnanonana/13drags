const circle2 = document.getElementById('circle-2')

circle2.addEventListener('touchmove', e => {
    e.preventDefault();
    const touch = e.touches[0];

    circle2.style.left = `${touch.clientX - 40}px`;
    circle2.style.top = `${touch.clientY - 40}px`;

    const radius = Math.floor(Math.random() * 31) + 20;
    circle2.style.borderRadius = `${radius}%`;

}, {passive:false});