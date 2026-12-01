// About Me button

document.getElementById('aboutme-btn').addEventListener('click', () => {
    const section = document.getElementById('aboutme');
    const yOffset = -100; // negative of navbar height
    const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;

    window.scrollTo({ top: y, behavior: 'smooth' });
});

// Projects button

document.getElementById('projects-btn').addEventListener('click', () => {
    const section = document.getElementById('projects');
    const yOffset = -100; // negative of navbar height
    const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;

    window.scrollTo({ top: y, behavior: 'smooth' });
});

// Mentions button 

document.getElementById('mentions-btn').addEventListener('click', () => {
    const section = document.getElementById('mentions');
    const yOffset = -100; // negative of navbar height
    const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;

    window.scrollTo({ top: y, behavior: 'smooth' });
});

// LinkedIn button 

document.getElementById('linkedin-btn').addEventListener('click', () => {
    window.open('https://www.linkedin.com/in/kayermendoza/', '_blank');
});

// Email button 

document.getElementById('email-btn').addEventListener('click', () => {
    window.open('mailto:mendozaruwe@yahoo.com', '_blank');
});

// GitHub button 

document.getElementById('github-btn').addEventListener('click', () => {
    window.open('https://github.com/kayerm', '_blank');
});

// Learn more about Full Stack Flush

document.getElementById('full-stack-flush').addEventListener('click', () => {
    window.location.href = 'projects/full-stack-flush/full-stack-flush.html'
});

// Learn more about Intellicards

document.getElementById('intellicards').addEventListener('click', () => {
    window.location.href = 'projects/intellicards/intellicards.html'
});

// Learn more about Tidy Trader

document.getElementById('tidy-trader').addEventListener('click', () => {
    window.location.href = 'projects/tidy-trader/tidy-trader.html'
});

// Learn more about Demeter's Garden

document.getElementById('demeters-garden').addEventListener('click', () => {
    window.location.href = 'projects/demeters-garden/demeters-garden.html'
});

// Learn more about Mileage Calculator

document.getElementById('mileage-calculator').addEventListener('click', () => {
    window.location.href = 'projects/mileage-calculator/mileage-calculator.html'
});

// Learn more about Doxie Dungeons

document.getElementById('doxie-dungeons').addEventListener('click', () => {
    window.location.href = 'projects/doxie-dungeons/doxie-dungeons.html'
});

// Learn more about Winnipeg Free Press document 

document.getElementById('wfp-lm').addEventListener('click', () => {
    window.open('https://www.winnipegfreepress.com/our-communities/times/2020/06/01/sisler-in-cyberspace', '_blank');
});

// Learn more about Sisler Cyber Academy document 

document.getElementById('cyber-lm').addEventListener('click', () => {
    window.open('https://www.sislercyberacademy.org/alumni', '_blank');
});

// For other projects to deal when nav is pressed

window.addEventListener('load', () => {
    const section = document.querySelector(window.location.hash);
    if (section) {
        const yOffset = -100; // navbar height
        const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
    }
});