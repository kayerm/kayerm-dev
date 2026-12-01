document.addEventListener('DOMContentLoaded', () => {

    // About Me button

    document.getElementById('aboutme-btn').addEventListener('click', () => {
        window.location.href = '../../index.html#aboutme'
    });

    // Projects button

    document.getElementById('projects-btn').addEventListener('click', () => {
        window.location.href = '../../index.html#projects'
    });

    // Mentions button 

    document.getElementById('mentions-btn').addEventListener('click', () => {
        window.location.href = '../../index.html#mentions'
    });
    
    document.getElementById('full-stack-flush-direct').addEventListener('click', () => {
    window.open('https://github.com/DarianHamel/Full-Stack-Flush', '_blank');
    });

    document.getElementById('mileage-calculator-direct').addEventListener('click', () => {
    window.open('https://github.com/kayerm/mileage_calculator', '_blank');
    });
});