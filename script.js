document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const formData = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    message: document.getElementById("message").value.trim(),
  };

  // Basic validation
  if (!formData.name || !formData.email || !formData.message) {
    document.getElementById("status").innerText =
      "Please fill all required fields.";
    document.getElementById("status").className = "text-red-500";
    return;
  }

  // STORE / PRINT DATA IN CONSOLE
  console.log("Contact Form Data:", formData);

  document.getElementById("status").innerText =
    "Form submitted successfully! Check console.";
  document.getElementById("status").className = "text-green-600";

  // Reset form
  document.getElementById("contactForm").reset();
});
