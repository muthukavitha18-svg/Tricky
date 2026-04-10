  /* ═══════════════════════════════════════
     TASK 1 — Registration Form Validation
  ═══════════════════════════════════════ */

  const nameInput  = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const passInput  = document.getElementById('password');
  const submitBtn  = document.getElementById('submit-btn');
  const successMsg = document.getElementById('success-msg');

  // Regex: basic email format check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function showError(inputEl, errId, show) {
    const errEl = document.getElementById(errId);
    if (show) {
      inputEl.classList.add('invalid');
      inputEl.classList.remove('valid');
      errEl.classList.add('show');
    } else {
      inputEl.classList.remove('invalid');
      inputEl.classList.add('valid');
      errEl.classList.remove('show');
    }
  }

  function validateName() {
    const val = nameInput.value.trim();
    const isInvalid = val === '';
    showError(nameInput, 'name-err', isInvalid);
    return !isInvalid;
  }

  function validateEmail() {
    const val = emailInput.value.trim();
    const isInvalid = !emailRegex.test(val);
    showError(emailInput, 'email-err', isInvalid);
    return !isInvalid;
  }

  function validatePassword() {
    const val = passInput.value;
    const isInvalid = val.length < 6;
    showError(passInput, 'pass-err', isInvalid);
    return !isInvalid;
  }

  function checkAllValid() {
    // Re-run all checks silently to decide button state
    const nameOk  = nameInput.value.trim() !== '';
    const emailOk = emailRegex.test(emailInput.value.trim());
    const passOk  = passInput.value.length >= 6;
    submitBtn.disabled = !(nameOk && emailOk && passOk);
  }

  // Real-time listeners
  nameInput.addEventListener('input',  () => { validateName();     checkAllValid(); });
  emailInput.addEventListener('input', () => { validateEmail();    checkAllValid(); });
  passInput.addEventListener('input',  () => { validatePassword(); checkAllValid(); });

  // Submit
  submitBtn.addEventListener('click', () => {
    successMsg.classList.add('show');
    submitBtn.disabled = true;
    // Reset after 3s
    setTimeout(() => {
      successMsg.classList.remove('show');
      nameInput.value = emailInput.value = passInput.value = '';
      [nameInput, emailInput, passInput].forEach(el => {
        el.classList.remove('valid', 'invalid');
      });
    }, 3000);
  });


  /* ═══════════════════════════════════════
     TASK 2 — Character Counter
  ═══════════════════════════════════════ */

  const textarea    = document.getElementById('message');
  const counterNum  = document.getElementById('counter-num');
  const warnMsg     = document.getElementById('warn-msg');
  const progressFill= document.getElementById('progress-fill');
  const MAX_CHARS   = 200;

  textarea.addEventListener('input', () => {
    // Prevent going over the limit (extra safety beyond maxlength)
    if (textarea.value.length > MAX_CHARS) {
      textarea.value = textarea.value.substring(0, MAX_CHARS);
    }

    const typed     = textarea.value.length;
    const remaining = MAX_CHARS - typed;
    const pct       = (typed / MAX_CHARS) * 100;

    // Update counter text
    counterNum.textContent = `${typed} / ${MAX_CHARS}`;

    // Color states
    counterNum.classList.remove('warning', 'over');
    if (typed >= MAX_CHARS) {
      counterNum.classList.add('over');
    } else if (remaining <= 30) {
      counterNum.classList.add('warning');
    }

    // Progress bar color
    progressFill.style.width = pct + '%';
    if (pct >= 100) {
      progressFill.style.background = 'var(--danger)';
    } else if (pct >= 85) {
      progressFill.style.background = '#ff9a3c';
    } else {
      progressFill.style.background = 'var(--accent2)';
    }

    // Warning message
    if (typed >= MAX_CHARS) {
      warnMsg.classList.add('show');
    } else {
      warnMsg.classList.remove('show');
    }
  });