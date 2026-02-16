// Optional: Add typing effect or interactive terminal features

document.addEventListener('DOMContentLoaded', () => {
    // Smooth scroll to sections when clicking links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Optional: Add a typing effect to the cursor line
    const cursorLine = document.querySelector('.cursor-line');
    if (cursorLine) {
        // You can add interactive command functionality here
        // For example: accepting user input, executing "commands", etc.
    }
});

// Easter egg: Konami code or custom commands
const keys = [];
const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    keys.push(e.key);
    keys.splice(-konamiCode.length - 1, keys.length - konamiCode.length);

    if (keys.join('').includes(konamiCode.join(''))) {
        document.body.style.color = '#ff00ff';
        setTimeout(() => {
            document.body.style.color = '#00ff00';
        }, 1000);
    }
});
