// About Me button

document.getElementById('aboutme-btn').addEventListener('click', () => {
    window.location.href = '../../main.html#aboutme'
});

// Projects button

document.getElementById('projects-btn').addEventListener('click', () => {
    window.location.href = '../../main.html#projects'
});

// Mentions button 

document.getElementById('mentions-btn').addEventListener('click', () => {
    window.location.href = '../../main.html#mentions'
});

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('full-stack-flush-direct').addEventListener('click', () => {
    window.open('https://github.com/DarianHamel/Full-Stack-Flush', '_blank');
    });

    document.getElementById('mileage-calculator-direct').addEventListener('click', () => {
    window.open('https://github.com/kayerm/mileage_calculator', '_blank');
    });
});