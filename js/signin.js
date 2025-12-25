
(function(){
  const form = document.getElementById('signin-form');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const err = document.getElementById('signin-error');
  const submitBtn = form.querySelector("button[type='submit']");
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passRe = /^[A-Z][A-Za-z0-9]*[^A-Za-z0-9][A-Za-z0-9^]*.{0,}$/;

  function validate() {
    const e = emailRe.test(emailInput.value.trim());
    const p = passwordInput.value.length >= 8 && /[!@#$%^&*(),.?"':{}|<>\[\]\\\/~`_+=;-]/.test(passwordInput.value) && /^[A-Z].*/.test(passwordInput.value);
    const ok = e && p;

    // UI feedback
    submitBtn.disabled = !ok;
    if (!e) emailInput.classList.add('invalid'); else emailInput.classList.remove('invalid');
    if (!p) passwordInput.classList.add('invalid'); else passwordInput.classList.remove('invalid');

    err.classList.toggle('visible', !ok);
    err.classList.toggle('hidden', ok);
    return ok;
  }

  emailInput.addEventListener('input', validate);
  passwordInput.addEventListener('input', validate);

  validate();

  form.addEventListener('submit', function(ev){
    ev.preventDefault();
    if(!validate()) return;

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if(hasCookie('auth_email')){
      const stored = getAuth();
      if(stored.email === email && stored.password === password){
        location.href = 'home.html';
      } else {
        err.textContent = 'Invalid credentials.';
        err.classList.add('visible');
      }
    } else {
      location.href = 'signup.html?email=' + encodeURIComponent(email);
    }
  });
})();