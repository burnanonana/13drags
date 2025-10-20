const text1 = document.getElementById('text-1')
let rotation = 0;

text1.addEventListener('touchmove', e => {
    e.preventDefault();
    const touch = e.touches[0];

    text1.style.left = `${touch.clientX - 40}px`;
    text1.style.top = `${touch.clientY - 40}px`;

    const randomColor = "#" + Math.floor(Math.random()*16777215).toString(16).padStart(6, "0");
    text1.style.textShadow = `0 0 20px ${randomColor}`

}, {passive:false});