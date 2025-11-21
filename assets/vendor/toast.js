// -----> Toast notification function <-----
function showToast(title, message, type = 'success') {
    // Handle old calling pattern where only message was passed
    if (arguments.length === 1) {
        message = title;
        title = 'Notification';
        type = 'success';
    } else if (arguments.length === 2) {
        // If second param looks like a type (success/error), swap them
        if (message === 'success' || message === 'error' || message === 'fail') {
            type = message;
            message = title;
            title = type === 'success' ? 'Success' : 'Error';
        }
    }

    // Normalize error type to fail for CSS compatibility
    const toastType = type === 'error' ? 'fail' : type;

    const toastContainer = document.querySelector('.custom-toast-container') || createToastContainer();

    const toast = document.createElement('div');
    toast.className = `custom-toast ${toastType}`;

    const iconClass = toastType === 'success' ? 'toast-success' : 'toast-fail';

    toast.innerHTML = `
        <div class="toast-icon ${iconClass}"></div>
        <div class="flex-grow-1">
            <div>
                <span class="toast-title">${title}</span>
                <span class="toast-time">just now</span>
            </div>
            <div class="toast-message">${message || ''}</div>
        </div>
        <button class="toast-close" onclick="this.parentElement.remove()">×</button>
    `;

    toastContainer.appendChild(toast);

    // -----> Trigger animation <-----
    setTimeout(() => toast.classList.add('show'), 10);

    // -----> Auto remove after 5 seconds <-----
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 500);
    }, 5000);
}
function createToastContainer() {
    const container = document.createElement('div');
    container.className = 'custom-toast-container';
    document.body.appendChild(container);
    return container;
}