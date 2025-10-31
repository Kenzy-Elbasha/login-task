const user = JSON.parse(localStorage.getItem('currentUser'));
if (!user) {
  location.href = 'login.html';
} else {
  document.getElementById('userName').textContent = user.name;
}