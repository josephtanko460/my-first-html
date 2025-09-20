function showMessage() {
  alert('Hello from JavaScript!');
}
document.getElementById('contactForm').addEventListener('submit', function(event) {
  event.preventDefault(); // Prevents page reload
  alert('Thank you for your message!');
});
document.getElementById('contactForm').addEventListener('submit', function(event) {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !message) {
    alert('Please fill in both your name and message.');
    return;
  }

  alert('Thank you for your message!');
});
