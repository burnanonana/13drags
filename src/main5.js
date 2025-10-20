const square2 = document.getElementById('square-2')
let rotation = 0;

square2.addEventListener('touchmove', e => {
    e.preventDefault();
    const touch = e.touches[0];

    square2.style.left = `${touch.clientX - 40}px`;
    square2.style.top = `${touch.clientY - 40}px`;

    const sayHello = ["hello", "안녕", "반갑네", "잘가게"]
    square2.innerText = sayHello[Math.floor(Math.random() * sayHello.length)]

}, {passive:false});