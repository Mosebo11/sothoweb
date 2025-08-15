// Modal functions
function openModal(service, price) {
  document.getElementById("modalTitle").textContent = service;
  document.getElementById("modalPrice").textContent = "Price: " + price;
  document.getElementById("serviceDisplay").value =
    service + " (" + price + ")";
  document.getElementById("formService").value = service;
  document.getElementById("formPrice").value = price;
  document.getElementById("orderModal").style.display = "block";
  document.body.style.overflow = "hidden"; // Prevent scrolling when modal is open
}

function closeModal() {
  document.getElementById("orderModal").style.display = "none";
  document.body.style.overflow = "auto"; // Re-enable scrolling
}

// Close modal when clicking outside of it
window.onclick = function (event) {
  if (event.target == document.getElementById("orderModal")) {
    closeModal();
  }
};

// Toggle domain table visibility
document
  .getElementById("view-more-domains")
  .addEventListener("click", function (e) {
    e.preventDefault();
    const table = document.getElementById("all-domains");
    if (table.style.display === "none") {
      table.style.display = "block";
      this.textContent = "Hide Domain Options";
    } else {
      table.style.display = "none";
      this.textContent = "View More Domain Options";
    }
  });

// Form submission handler
document.getElementById("orderForm").addEventListener("submit", function (e) {
  e.preventDefault();
  
  const form = this;
  const submitBtn = form.querySelector('button[type="submit"]');
  const originalBtnText = submitBtn.textContent;
  
  // Show loading state
  submitBtn.textContent = "Sending...";
  submitBtn.disabled = true;

  // Use Web3Forms API
  const formData = new FormData(form);
  formData.append('access_key', '97709218-bc1e-4840-a64c-c31666f5aa39');
  
  fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    body: formData
  })
  .then(response => response.json())
  .then(data => {
    if (data.success) {
      alert("Thank you for your order! We have received your request and will contact you shortly.");
      form.reset();
      closeModal();
    } else {
      alert("There was an error submitting your form. Please try again or contact us directly.");
    }
  })
  .catch(error => {
    alert("There was an error submitting your form. Please try again or contact us directly.");
    console.error('Error:', error);
  })
  .finally(() => {
    submitBtn.textContent = originalBtnText;
    submitBtn.disabled = false;
  });
});