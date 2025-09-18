document.addEventListener('DOMContentLoaded', function() {
    const frogCards = document.querySelectorAll('.frog-card');
    frogCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const emoji = card.querySelector('.frog-image');
            emoji.style.fontSize = '6rem';
            emoji.style.transition = 'font-size 0.3s';
        });
        
        card.addEventListener('mouseleave', () => {
            const emoji = card.querySelector('.frog-image');
            emoji.style.fontSize = '5rem';
        });
    });
});