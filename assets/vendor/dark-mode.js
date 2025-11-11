const modeBtn = document.getElementById("modeBtn");
    const body = document.body;

    // Load saved theme
    if (localStorage.getItem("theme") === "dark") {
        body.classList.add("dark-mode");
        modeBtn.innerHTML = `<i class="bi bi-brightness-high-fill"></i> Light Mode`;
    } else {
        modeBtn.innerHTML = `<i class="bi bi-moon-stars-fill"></i> Dark Mode`;
    }

    modeBtn.addEventListener("click", () => {
        body.classList.toggle("dark-mode");

        if (body.classList.contains("dark-mode")) {
            modeBtn.innerHTML = `<i class="bi bi-brightness-high-fill"></i> Light Mode`;
            localStorage.setItem("theme", "dark");
        } else {
            modeBtn.innerHTML = `<i class="bi bi-moon-stars-fill"></i> Dark Mode`;
            localStorage.setItem("theme", "light");
        }
    });