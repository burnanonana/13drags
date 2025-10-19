const circle1 = document.getElementById('circle-1');

circle1.addEventListener('touchmove', e => {
    e.preventDefault();
    const touch = e.touches[0];

    circle1.style.left = `${touch.clientX - 40}px`;
    circle1.style.top = `${touch.clientY - 40}px`;
    
    const scale = (Math.random() * 1) + 0.5;
    circle1.style.transform = `scale(${scale})`;
    
}, {passive:false});