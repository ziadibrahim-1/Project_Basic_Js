
(function(){
  const form = document.getElementById('signup-form');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const err = document.getElementById('signup-error');
  const submitBtn = form.querySelector("button[type='submit']");

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validate() {
    const e = emailRe.test(emailInput.value.trim());
    const p = passwordInput.value.length >= 8 && /[!@#$%^&*(),.?"':{}|<>\[\]\\\/~`_+=;-]/.test(passwordInput.value) && /^[A-Z].*/.test(passwordInput.value);
    const ok = e && p;

    submitBtn.disabled = !ok;
    if(!e) emailInput.classList.add('invalid'); else emailInput.classList.remove('invalid');
    if(!p) passwordInput.classList.add('invalid'); else passwordInput.classList.remove('invalid');

    err.classList.toggle('visible', !ok);
    err.classList.toggle('hidden', ok);
    return ok;
  }

  (function(){
    const params = new URLSearchParams(location.search);
    const e = params.get('email');
    if(e) emailInput.value = e;
  })();

  emailInput.addEventListener('input', validate);
  passwordInput.addEventListener('input', validate);

  validate();

  form.addEventListener('submit', function(ev){
    ev.preventDefault();
    if(!validate()){
      err.textContent = 'Please fix the highlighted fields.';
      err.classList.add('visible');
      setTimeout(()=>{ err.classList.remove('visible'); err.classList.add('hidden'); }, 3500);
      return;
    }

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    setAuth(email, password);
    location.href = 'index.html';
  });
})();