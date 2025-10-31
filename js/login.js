document.getElementById('loginForm').onsubmit = function(e) {
  e.preventDefault();
  
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const user = users.find(u => u.email === email && u.password === password);

  document.querySelectorAll('.invalid-feedback').forEach(el => el.textContent = '');

  if (user) {
    localStorage.setItem('currentUser', JSON.stringify({ name: user.name }));
    alert('Welcome back, ' + user.name + '!');
    setTimeout(() => location.href = 'home.html', 800);
  } else {
    showError('loginEmail', 'Invalid email or password');
    showError('loginPassword', 'Invalid email or password');
  }
};

function showError(id, msg) {
  const el = document.getElementById(id);
  el.classList.add('is-invalid');
  el.nextElementSibling.textContent = msg;
}