const square3 = document.getElementById('square-3')
let rotation = 0;

square3.addEventListener('touchmove', e => {
    e.preventDefault();
    const touch = e.touches[0];

    square3.style.left = `${touch.clientX - 40}px`;
    square3.style.top = `${touch.clientY - 40}px`;

    const fonts = ["Arial", "Georgia", "Impact", "Cambria", "Verdana", "Lucida sans", "Gill Sans"];
    square3.style.fontFamily = fonts[Math.floor(Math.random() * fonts.length)]

}, {passive:false});