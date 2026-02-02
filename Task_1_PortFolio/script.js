document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth Scroll for "View My Work" button
    const viewBtn = document.querySelector('.btn-view');
    if(viewBtn) {
        viewBtn.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelector('#projects').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // 2. Project Cards Reveal Animation
    const cards = document.querySelectorAll('.grid-item');
    cards.forEach((card, index) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";
        setTimeout(() => {
            card.style.transition = "0.6s ease-out";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, index * 200);
    });

    // 3. Contact Form Submission
    const form = document.getElementById('contact-form');
    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            alert(`Hi Snehal Taphare, your message has been sent successfully!`);
            form.reset();
        });
    }
});