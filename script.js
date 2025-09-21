const form = document.getElementById('contactForm');
const status = document.getElementById('status');

form.addEventListener('submit', function(e){
  e.preventDefault(); // prevent default submission

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const subject = form.subject.value.trim();
  const message = form.message.value.trim();

  // Basic validation
  if(!name || !email || !subject || !message){
    status.textContent = "Please fill in all fields!";
    status.style.color = "red";
    return;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if(!email.match(emailPattern)){
    status.textContent = "Please enter a valid email address!";
    status.style.color = "red";
    return;
  }

  // If all good
  status.textContent = "Message sent successfully!";
  status.style.color = "green";

  // Optional: clear form
  form.reset();
});