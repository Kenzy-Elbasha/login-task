document.getElementById('registerForm').onsubmit = function(e) {
  e.preventDefault();
  
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value;
  const password = document.getElementById('regPassword').value;

  const users = JSON.parse(localStorage.getItem('users') || '[]');
  let valid = true;

  document.querySelectorAll('.invalid-feedback').forEach(el => el.textContent = '');

  if (name.length < 3) {
    showError('regName', 'Name must be at least 3 characters');
    valid = false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showError('regEmail', 'Please enter a valid email');
    valid = false;
  }
  if (users.some(u => u.email === email)) {
    showError('regEmail', 'This email is already registered');
    valid = false;
  }
  if (password.length < 6) {
    showError('regPassword', 'Password must be at least 6 characters');
    valid = false;
  }

  if (valid) {
    users.push({ name, email, password });
    localStorage.setItem('users', JSON.stringify(users));
    alert('Account created successfully!');
    setTimeout(() => location.href = 'login.html', 800);
  }
};

function showError(id, msg) {
  const el = document.getElementById(id);
  el.classList.add('is-invalid');
  el.nextElementSibling.textContent = msg;
}