import './bootstrap';

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.hover-zoom').forEach(img => {
        img.addEventListener('mouseenter', () => {
            img.style.transform = 'scale(1.4)';
            img.style.transition = 'transform 0.3s';
        });
        img.addEventListener('mouseleave', () => {
            img.style.transform = 'scale(1)';
        });
    });
});
