const circle = document.getElementById('circle');

circle.addEventListener('touchmove', e => {
    e.preventDefault();
    const touch = e.touches[0];

    circle.style.left = `${touch.clientX - 40}px`;
    circle.style.top = `${touch.clientY - 40}px`;

    circle.style.backgroundColor = "#" + Math.floor(Math.random()*16777215).toString(16).padStart(6,'0');
}, {passive:false});