const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const pwdInput = document.getElementById('password');
const toggleIcon = document.getElementById('togglePwd');
const submitBtn = document.getElementById('submitBtn');
const form = document.getElementById('loginForm');
let isRight = false;

function isPasswordStrong(p) {
  return /(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}/.test(p);
}

function isFormValid() {
  return (
    usernameInput.value.trim() !== '' &&
    emailInput.value.trim() !== '' &&
    isPasswordStrong(pwdInput.value)
  );
}

toggleIcon.addEventListener('click', () => {
  if (pwdInput.type === 'password') {
    pwdInput.type = 'text';
    toggleIcon.textContent = '🙈';
  } else {
    pwdInput.type = 'password';
    toggleIcon.textContent = '👁';
  }
});

submitBtn.addEventListener('mouseover', () => {
  if (!isFormValid()) {
    if (isRight) {
      submitBtn.classList.remove('escape-right');
      submitBtn.classList.add('escape-left');
    } else {
      submitBtn.classList.remove('escape-left');
      submitBtn.classList.add('escape-right');
    }
    isRight = !isRight;
  } else {
    submitBtn.classList.remove('escape-left', 'escape-right');
  }
});

form.addEventListener('submit', e => {
  if (!isFormValid()) {
    e.preventDefault();
    alert("❌ Please fill all fields correctly:\n- Username\n- Email\n- Strong password");
  } else {
    e.preventDefault();
    alert("✅ Login Successful!");
  }
});
