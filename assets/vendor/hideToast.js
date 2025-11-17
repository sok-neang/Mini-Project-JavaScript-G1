const toastEl = document.getElementById("liveToast");
function hideToast(){
    if (toastEl) new bootstrap.Toast(toastEl).hide();
}