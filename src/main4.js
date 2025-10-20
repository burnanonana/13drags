const square = document.getElementById('square')
let rotation = 0;

square.addEventListener('touchmove', e => {
    e.preventDefault();
    const touch = e.touches[0];

    square.style.left = `${touch.clientX - 40}px`;
    square.style.top = `${touch.clientY - 40}px`;

    rotation += 15
    square.style.transform = `rotate(${rotation}deg)`

}, {passive:false});