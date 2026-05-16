const form = document.querySelector('.form');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  alert('Message sent successfully');
});

setInterval(() => {
  console.log('Timer работает');
}, 1000);