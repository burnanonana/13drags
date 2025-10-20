const square4 = document.getElementById('square-4')

square4.addEventListener('touchmove', e => {
    e.preventDefault();
    const touch = e.touches[0];

    square4.style.left = `${touch.clientX - 40}px`;
    square4.style.top = `${touch.clientY - 40}px`;
    
    square4.style.fontWeight = Math.floor(Math.random() * 9) * 100 + 100;
    
}, {passive:false});