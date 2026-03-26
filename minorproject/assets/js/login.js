document.addEventListener('DOMContentLoaded', () => {
    // ---- Password Visibility Toggle ----
    const toggleBtn = document.getElementById('togglePasswordBtn');
    const passwordInput = document.getElementById('password');

    if (toggleBtn && passwordInput) {
        toggleBtn.addEventListener('click', () => {
            const isPassword = passwordInput.getAttribute('type') === 'password';
            
            if (isPassword) {
                passwordInput.setAttribute('type', 'text');
                toggleBtn.innerHTML = '<i class="fa-regular fa-eye-slash"></i>';
            } else {
                passwordInput.setAttribute('type', 'password');
                toggleBtn.innerHTML = '<i class="fa-regular fa-eye"></i>';
            }
        });
    }

    // ---- Form Validation and Pseudo-Login ----
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent page reload
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const btn = loginForm.querySelector('button[type="submit"]');

            if (!email || !password) {
                alert("Please enter both email and password");
                return;
            }

            // Simulate loading
            const originalBtnHtml = btn.innerHTML;
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Authenticating...';
            btn.disabled = true;

            // Simple mock delay to act like a real login request
            setTimeout(() => {
                // Assuming successful login for demonstration purposes
                window.location.href = 'dashboard.html';
            }, 800);
        });
    }
});
