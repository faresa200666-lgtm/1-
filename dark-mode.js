// Theme toggle + Back-to-Top button (works on all pages)

(function() {
  const body = document.body;
  const toggle = document.getElementById('darkModeToggle');

  const setMode = (isDark) => {
    if (isDark) {
      body.classList.add('dark');
      toggle.dataset.mode = 'dark';
      toggle.title = 'الوضع الليلي';
      toggle.classList.add('active');
      localStorage.setItem('themeMode', 'dark');
    } else {
      body.classList.remove('dark');
      toggle.dataset.mode = 'light';
      toggle.title = 'الوضع النهاري';
      toggle.classList.remove('active');
      localStorage.setItem('themeMode', 'light');
    }
  };

  // Respect stored theme preference (new key), or fall back to the legacy key for backwards compatibility.
  const saved = localStorage.getItem('themeMode') || localStorage.getItem('darkMode');
  if (saved === 'dark' || saved === 'on') {
    setMode(true);
  } else if (saved === 'light' || saved === 'off') {
    setMode(false);
  } else {
    // Default to system preference
    setMode(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }

  if (toggle) {
    toggle.textContent = 'تبديل المظهر';
    toggle.title = 'تبديل المظهر';
    toggle.setAttribute('aria-label', 'تبديل المظهر');

    toggle.addEventListener('click', () => {
      setMode(!body.classList.contains('dark'));
    });
  }

  // Back to top button
  const backBtn = document.createElement('button');
  backBtn.id = 'backToTopBtn';
  backBtn.className = 'back-to-top';
  backBtn.type = 'button';
  backBtn.title = 'الرجوع إلى أعلى الصفحة';
  backBtn.setAttribute('aria-label', 'الرجوع إلى أعلى الصفحة');
  backBtn.innerHTML = '⬆';
  document.body.appendChild(backBtn);

  const showBackToTop = () => {
    if (window.scrollY > 250) {
      backBtn.classList.add('show');
    } else {
      backBtn.classList.remove('show');
    }
  };

  window.addEventListener('scroll', showBackToTop);
  backBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Initialize visibility based on starting scroll position
  showBackToTop();

  // Login System
  const LOGIN_KEY = 'userLoggedIn';

  const isLoggedIn = localStorage.getItem(LOGIN_KEY) === 'true';

  const createLoginModal = () => {
    const loginModal = document.createElement('div');
    loginModal.className = 'login-modal';
    loginModal.id = 'loginModal';
    loginModal.innerHTML = `
      <div class="login-content">
        <div id="loginFormContainer">
          <h2>تسجيل الدخول</h2>
          <form id="loginForm">
            <input type="email" id="loginEmail" placeholder="البريد الإلكتروني" required>
            <input type="password" id="loginPassword" placeholder="كلمة المرور" required>
            <button type="submit">دخول</button>
          </form>
          <p class="error-message" id="loginError"></p>
          <p class="toggle-link">ليس لديك حساب؟ <a href="#" id="showRegister">سجل الآن</a></p>
        </div>

        <div id="registerFormContainer" style="display:none;">
          <h2>إنشاء حساب جديد</h2>
          <form id="registerForm">
            <input type="email" id="registerEmail" placeholder="البريد الإلكتروني" required>
            <input type="password" id="registerPassword" placeholder="كلمة المرور" required>
            <input type="password" id="confirmPassword" placeholder="تأكيد كلمة المرور" required>
            <button type="submit">إنشاء الحساب</button>
          </form>
          <p class="error-message" id="registerError"></p>
          <p class="toggle-link">لديك حساب؟ <a href="#" id="showLogin">سجل الدخول</a></p>
        </div>
      </div>
    `;

    document.body.appendChild(loginModal);

    const loginForm = loginModal.querySelector('#loginForm');
    const registerForm = loginModal.querySelector('#registerForm');
    const loginErrorEl = loginModal.querySelector('#loginError');
    const registerErrorEl = loginModal.querySelector('#registerError');
    const showRegisterLink = loginModal.querySelector('#showRegister');
    const showLoginLink = loginModal.querySelector('#showLogin');
    const loginContainer = loginModal.querySelector('#loginFormContainer');
    const registerContainer = loginModal.querySelector('#registerFormContainer');

    const showError = (el, message) => {
      el.textContent = message;
      el.style.display = 'block';
    };

    const hideError = (el) => {
      el.style.display = 'none';
    };

    const validateEmail = (email) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email);
    };

    const handleLogin = (event) => {
      event.preventDefault();
      const email = loginModal.querySelector('#loginEmail').value.trim();
      const password = loginModal.querySelector('#loginPassword').value.trim();

      if (!email || !password) {
        showError(loginErrorEl, 'يرجى ملء البريد وكلمة المرور.');
        return;
      }

      if (!validateEmail(email)) {
        showError(loginErrorEl, 'البريد الإلكتروني غير صحيح.');
        return;
      }

      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const user = users.find(u => u.email === email);

      if (!user) {
        showError(loginErrorEl, 'البريد الإلكتروني غير مسجل.');
        return;
      }

      if (user.password === password) {
localStorage.setItem(LOGIN_KEY, 'true');
      localStorage.setItem('currentUser', email);

        loginModal.classList.add('hidden');
        hideError(loginErrorEl);
        body.classList.remove('logged-out');
        setTimeout(() => {
          loginModal.remove();
        }, 300);
      } else {
        showError(loginErrorEl, 'كلمة المرور خطأ.');
      }
    };

    const handleRegister = (event) => {
      event.preventDefault();
      const email = loginModal.querySelector('#registerEmail').value.trim();
      const password = loginModal.querySelector('#registerPassword').value.trim();
      const confirmPassword = loginModal.querySelector('#confirmPassword').value.trim();

      if (!email || !password || !confirmPassword) {
        showError(registerErrorEl, 'يرجى ملء جميع الحقول.');
        return;
      }

      if (!validateEmail(email)) {
        showError(registerErrorEl, 'البريد الإلكتروني غير صحيح.');
        return;
      }

      if (password !== confirmPassword) {
        showError(registerErrorEl, 'كلمة المرور غير متطابقة.');
        return;
      }

      const users = JSON.parse(localStorage.getItem('users') || '[]');
      if (users.find(u => u.email === email)) {
        showError(registerErrorEl, 'البريد الإلكتروني مسجل بالفعل.');
        return;
      }

      users.push({ email, password });
      localStorage.setItem('users', JSON.stringify(users));
      localStorage.setItem(LOGIN_KEY, 'true');
      localStorage.setItem('currentUser', email);
      loginModal.classList.add('hidden');
      hideError(registerErrorEl);
      body.classList.remove('logged-out');
      setTimeout(() => {
        loginModal.remove();
      }, 300);
    };

    const showRegister = () => {
      loginContainer.style.display = 'none';
      registerContainer.style.display = 'block';
      hideError(loginErrorEl);
    };

    const showLogin = () => {
      registerContainer.style.display = 'none';
      loginContainer.style.display = 'block';
      hideError(registerErrorEl);
    };

    loginForm.addEventListener('submit', handleLogin);
    registerForm.addEventListener('submit', handleRegister);
    showRegisterLink.addEventListener('click', showRegister);
    showLoginLink.addEventListener('click', showLogin);

    return loginModal;
  };

  if (!isLoggedIn) {
    const loginModal = createLoginModal();
    loginModal.style.display = 'flex';
    body.classList.add('logged-out');
  } else {
    // Add a logout button (placed neatly next to المظهر button in header).
    const logoutBtn = document.createElement('button');
    logoutBtn.textContent = 'تسجيل خروج';
    logoutBtn.className = 'dark-mode-btn logout-btn';
    logoutBtn.setAttribute('aria-label', 'تسجيل خروج');

    const headerInner = document.querySelector('.header-inner');
    if (headerInner) {
      headerInner.appendChild(logoutBtn);
    } else {
      // fallback: fixed in top-right
      logoutBtn.style.position = 'fixed';
      logoutBtn.style.top = '1rem';
      logoutBtn.style.right = '1rem';
      logoutBtn.style.zIndex = '10001';
      document.body.appendChild(logoutBtn);
    }

    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem(LOGIN_KEY);
      localStorage.removeItem('currentUser');
      localStorage.removeItem('userProfile');
      location.reload();
    });
  }
})();
