// ==========================
// MOBILE MENU TOGGLE
// ==========================

document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.querySelector(".menu-toggle");
  const nav = document.querySelector("nav");

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      nav.classList.toggle("active");
    });
  }
});


// ==========================
// LIGHTBOX FUNCTIONALITY
// ==========================

document.addEventListener("DOMContentLoaded", () => {

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const closeBtn = document.getElementById("lightbox-close");

  if (!lightbox || !lightboxImg || !closeBtn) return;

  document.querySelectorAll(".zoomable").forEach(img => {
    img.addEventListener("click", () => {
      lightboxImg.src = img.src;
      lightbox.style.display = "flex";
    });
  });

  closeBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
  });
});


function filterServices() {
  const query = document.getElementById('search-input').value.toLowerCase();
  const services = document.querySelectorAll('.service-card'); // Assuming each service has a .service-card class
  
  services.forEach(service => {
    const title = service.querySelector('h2').textContent.toLowerCase();
    if (title.includes(query)) {
      service.style.display = 'block';
    } else {
      service.style.display = 'none';
    }
  });
}

// Enquiry Form Validation and Submission to Formspree
document.getElementById("enquiryForm").addEventListener("submit", function(e) {
  // Get form values
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const enquiry = document.getElementById("enquiry").value;
  const message = document.getElementById("message").value;

  // Check if all fields are filled
  if (!name || !email || !enquiry || !message) {
    alert("Please fill in all fields.");
    e.preventDefault();  // Prevent form submission if validation fails
  }
  // If everything is okay, the form will be submitted naturally to Formspree
});


// Contact Form Validation
document.getElementById("contact-form").addEventListener("submit", function(event) {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const contactReason = document.getElementById("contact-reason").value;
  const message = document.getElementById("message").value;

  // Validate fields
  if (!name || !email || !contactReason || !message) {
    alert("Please fill in all fields.");
    event.preventDefault();  // Prevent form submission
  }
});


document.getElementById("enquiry-form").addEventListener("submit", function(event) {
  event.preventDefault(); // Prevent default submission
  alert("Thank you for your enquiry! We will get back to you soon.");
  this.reset(); // Reset the form
});

document.getElementById("contact-form").addEventListener("submit", function(event) {
  event.preventDefault(); // Prevent default submission
  alert("Thank you for contacting us! We will respond as soon as possible.");
  this.reset(); // Reset the form
});


// JavaScript to dynamically highlight active page in navigation
document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll('.nav-list li a');
  links.forEach(link => {
    if (window.location.pathname.includes(link.getAttribute('href'))) {
      link.classList.add('active'); // Add active class to current link
    }
  });
});


// OPEN quote popup
function openQuote(productName) {
  document.getElementById("quotePopup").style.display = "flex";
  document.getElementById("quote-product").value = productName;
}

// CLOSE quote popup
function closeQuote() {
  document.getElementById("quotePopup").style.display = "none";
}


// PRODUCT SEARCH FUNCTION
function filterProducts() {
  let input = document.getElementById("search-input").value.toLowerCase();
  let cards = document.querySelectorAll(".product-card");

  cards.forEach(card => {
    let title = card.querySelector("h3").textContent.toLowerCase();

    if (title.includes(input)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}



console.log("SCRIPT LOADED SUCCESSFULLY");



