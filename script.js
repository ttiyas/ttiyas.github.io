document.addEventListener('DOMContentLoaded', () => {
    const card = document.querySelector('.glass-panel');
    
    // Subtle tilt effect on mouse movement
    document.addEventListener('mousemove', (e) => {
        const xAxis = (window.innerWidth / 2 - e.pageX) / 50;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 50;
        
        if(card) {
            card.style.transform = `perspective(1000px) rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        }
    });

    // Reset transform when mouse leaves
    document.addEventListener('mouseleave', () => {
        if(card) {
            card.style.transform = `perspective(1000px) rotateY(0deg) rotateX(0deg)`;
            card.style.transition = 'transform 0.5s ease';
        }
    });
    
    // Remove transition when moving to avoid lag
    document.addEventListener('mouseenter', () => {
        if(card) {
            card.style.transition = 'none';
        }
    });
});
