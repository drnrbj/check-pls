// =========================
// Users stored in localStorage
// =========================
let users = [];
try {
    users = JSON.parse(localStorage.getItem('users')) || [];
} catch (e) {
    users = [];
}

// =========================
// All DOM-dependent code
// =========================
document.addEventListener('DOMContentLoaded', function () {

    // =========================
    // Modal Functions
    // =========================
    function openModal(id) {
        document.getElementById(id).classList.add('show');
    }

    function closeModal(id) {
        document.getElementById(id).classList.remove('show');
    }

    function switchModal(current, target) {
        closeModal(current);
        setTimeout(() => openModal(target), 300);
    }

    // Close modal when clicking outside
    document.addEventListener('click', e => {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target.id);
        }
    });

    // =========================
    // Navbar scroll & underline
    // =========================
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav ul li a');
    const navbar = document.querySelector('.nav-container');
    const links = document.querySelectorAll('.nav-links li a');
    const underline = document.querySelector('.underline');

    function setUnderline(link) {
        const rect = link.getBoundingClientRect();
        const navRect = link.parentElement.parentElement.getBoundingClientRect();
        underline.style.width = `${rect.width}px`;
        underline.style.left = `${rect.left - navRect.left}px`;
    }

    // Initial underline
    if (links.length) setUnderline(links[0]);

    links.forEach(link => {
        link.addEventListener('click', () => setUnderline(link));
    });

    window.addEventListener('scroll', () => {
        let currentSection = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (window.scrollY >= sectionTop - navbar.offsetHeight - 20) {
                currentSection = section.getAttribute('id');
            }
        });

        navbar.style.backgroundColor = (currentSection === 'hero' || currentSection === '') ? 'transparent' : 'white';

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });

    // =========================
    // Input Validation
    // =========================
    function validateInput(input) {
        const value = input.value.trim();
        const parent = input.closest('.form-group');
        let valid = true;

        if (input.type === 'email') valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        else if (input.id === 'reg-username') valid = value.length >= 3;
        else if (input.type === 'password') valid = value.length >= 8;
        else if (input.required) valid = value.length > 0;

        parent.classList.toggle('error', !valid);
        const errorMsg = parent.querySelector('.error-message');
        if (errorMsg) errorMsg.style.display = valid ? 'none' : 'block';
    }

    document.querySelectorAll('input[required]').forEach(input => {
        input.addEventListener('blur', () => validateInput(input));
        input.addEventListener('input', () => validateInput(input));
    });

    // =========================
    // Password Strength
    // =========================
    const pwd = document.getElementById('reg-password');
    if (pwd) {
        const strengthBar = pwd.closest('.form-group').querySelector('.strength-bar');
        const strengthIndicator = pwd.closest('.form-group').querySelector('.password-strength');

        pwd.addEventListener('input', () => {
            let strength = 0;
            if (pwd.value.length >= 8) strength++;
            if (/[a-z]/.test(pwd.value) && /[A-Z]/.test(pwd.value)) strength++;
            if (/\d/.test(pwd.value)) strength++;
            if (/[!@#$%^&*(),.?":{}|<>]/.test(pwd.value)) strength++;

            strengthIndicator.style.display = pwd.value.length > 0 ? 'block' : 'none';
            strengthBar.className = 'strength-bar';

            if (strength >= 3) strengthBar.classList.add('strength-strong');
            else if (strength >= 2) strengthBar.classList.add('strength-medium');
            else if (strength >= 1) strengthBar.classList.add('strength-weak');
        });
    }

    // =========================
    // Toggle Password Visibility
    // =========================
    document.querySelectorAll(".toggle-password").forEach(icon => {
        icon.addEventListener("click", () => {
            const inputId = icon.getAttribute("data-target");
            const input = document.getElementById(inputId);
            if (input.type === "password") {
                input.type = "text";
                icon.classList.remove("fa-lock");
                icon.classList.add("fa-unlock");
            } else {
                input.type = "password";
                icon.classList.remove("fa-unlock");
                icon.classList.add("fa-lock");
            }
        });
    });

    // =========================
    // Modal Link Clicks
    // =========================
    const loginModal = document.getElementById('login-modal');
    const registerModal = document.getElementById('register-modal');

    document.getElementById('login-link')?.addEventListener('click', e => {
        e.preventDefault();
        openModal('login-modal');
    });

    document.getElementById('register-link')?.addEventListener('click', e => {
        e.preventDefault();
        openModal('register-modal');
    });

    window.switchModal = function (closeId, openId) {
  closeModal(closeId);
  setTimeout(() => openModal(openId), 300);
};



    document.querySelectorAll('.close-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal');
            closeModal(modal.id);
        });
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal.show').forEach(modal => modal.classList.remove('show'));
        }
    });

    // =========================
    // Login Form
    // =========================
    // Store current user
let currentUser = null;

// Login form
document.getElementById('modal-login-form')?.addEventListener('submit', function (e) {
  e.preventDefault();
  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value.trim();

  if (!username || !password) return;

  const user = users.find(u => u.username === username && u.password === password);
  if (user) {
  currentUser = user;
  localStorage.setItem("currentUser", JSON.stringify(user));

  updateNavbar();
  closeModal('login-modal');

  showToast(`Welcome, ${user.fullName}! 🎉`, "success"); // ✅ Toast instead of alert
   setTimeout(() => location.reload(), 1500);
} else {
  showToast("Invalid username or password.", "error"); // ❌ red toast
}
});

// Logout
document.getElementById("logout-btn")?.addEventListener("click", function (e) {
  e.preventDefault();
  if (confirm("Are you sure you want to logout?")) {
    currentUser = null;
    localStorage.removeItem("currentUser");
    updateNavbar();
    showToast("You have logged out successfully.", "success"); // ✅ Toast for logout

    setTimeout(() => location.reload(), 800);
  }
});



// Update navbar
function updateNavbar() {
  const authLinks = document.getElementById("auth-links");
  const accountMenu = document.getElementById("account-menu");
  const accountName = document.getElementById("account-name");

  if (currentUser) {
    authLinks.classList.add("hidden");
    accountMenu.classList.remove("hidden");
    accountName.textContent = currentUser.fullName.split(" ")[0]; // show first name only
  } else {
    authLinks.classList.remove("hidden");
    accountMenu.classList.add("hidden");
  }
}

// Load user on refresh
window.addEventListener("DOMContentLoaded", () => {
  const savedUser = localStorage.getItem("currentUser");
  if (savedUser) {
    currentUser = JSON.parse(savedUser);
  }
  updateNavbar();
});


    // =========================
    // Success popup helper
    // =========================
    function showSuccess(message, callback) {
        const modal = document.getElementById('success-modal');
        const msg = document.getElementById('success-message');
        if (msg) msg.textContent = message;
        if (modal) modal.style.display = 'flex';

        setTimeout(() => {
            if (modal) modal.style.display = 'none';
            if (callback) callback(); // run the next step after popup hides
        }, 1200); // 2s delay
    }

  function showToast(message, type = "success") {
    const container = document.getElementById("toast-container") || createToastContainer();
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="fas ${type === "success" ? "fa-check-circle" : "fa-exclamation-circle"}"></i>
        <span>${message}</span>
    `;
    container.appendChild(toast);

    setTimeout(() => toast.classList.add("show"), 100); // slide in
    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

function createToastContainer() {
    const container = document.createElement("div");
    container.id = "toast-container";
    document.body.appendChild(container);
    return container;
}



    // =========================
    // Register Form
    // =========================
    document.getElementById('modal-register-form')?.addEventListener('submit', function (e) {
        e.preventDefault();
        const fullName = document.getElementById('reg-name').value.trim();
        const email = document.getElementById('reg-email').value.trim();
        const username = document.getElementById('reg-username').value.trim();
        const password = document.getElementById('reg-password').value.trim();
        const confirmPassword = document.getElementById('reg-confirm-password').value.trim();

        if (!fullName || !email || !username || !password || !confirmPassword) {
            showToast("Please fill out all fields.", "error");
            return;
        }

        if (password !== confirmPassword) {
            showToast("Passwords do not match.", "error");
            return;
        }

        const exists = users.some(u => u.username === username || u.email === email);
        if (exists) {
            showToast("Username/Email already exists!", "error");
            return;
        }

        users.push({ fullName, email, username, password });
        localStorage.setItem('users', JSON.stringify(users));

        closeModal('register-modal');

            // show success toast
            showToast("Registration successful! You can now login.", "success");

            // after a short delay, open login modal
            setTimeout(() => openModal('login-modal'), 800);

        });
    });

