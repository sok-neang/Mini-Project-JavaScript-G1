function togglePassword(inputId, btn) {
    const input = document.getElementById(inputId);
    const icon = btn.querySelector('i');
    if (!input || !icon) return;
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('bi-lock');
        icon.classList.add('bi-unlock');
    } else {
        input.type = 'password';
        icon.classList.remove('bi-unlock');
        icon.classList.add('bi-lock');
    }
}