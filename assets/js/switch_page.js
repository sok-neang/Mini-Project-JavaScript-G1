const card = document.getElementById('card');
const signupLink = document.getElementById('signupLink');
const loginLink = document.getElementById('loginLink');

signupLink.addEventListener('click', () => {
    card.classList.add('flipped');
});

loginLink.addEventListener('click', () => {
    card.classList.remove('flipped');
});
