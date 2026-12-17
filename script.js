const questions = document.querySelectorAll('.questions__question');

questions.forEach((question) => {
    question.addEventListener('click', () => {
        const btn = question.querySelector('.question__title-btn');
        question.classList.toggle('questions__question--open');
        
        if (question.classList.contains('questions__question--open')) {
            btn.setAttribute('aria-expanded', 'true');
        } else {
            btn.setAttribute('aria-expanded', 'false');
        }
    });
});
