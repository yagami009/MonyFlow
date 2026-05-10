// Get modal elements
const modal = document.getElementById('signupModal');
const successModal = document.getElementById('successModal');
const closeBtn = document.querySelector('.modal-close');
const signupForm = document.getElementById('signupForm');

// Function to open signup modal
function openModal(e) {
  e.preventDefault();
  modal.style.display = 'block';
  document.body.style.overflow = 'hidden';
}

// Function to close signup modal
function closeModal() {
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
  signupForm.reset();
}

// Function to open success modal
function openSuccessModal() {
  successModal.style.display = 'block';
  document.body.style.overflow = 'hidden';
}

// Function to close success modal (made global for onclick access)
window.closeSuccessModal = function() {
  successModal.style.display = 'none';
  document.body.style.overflow = 'auto';
}

// Add click event to all buttons to open modal
document.querySelectorAll('.btn-primary, .btn-secondary, .btn-outline, .btn-signin').forEach(button => {
  button.addEventListener('click', openModal);
});

// Close modal when clicking X
closeBtn.addEventListener('click', closeModal);

// Close modal when clicking outside
window.addEventListener('click', (e) => {
  if (e.target === modal) {
    closeModal();
  }
  if (e.target === successModal) {
    closeSuccessModal();
  }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (modal.style.display === 'block') {
      closeModal();
    }
    if (successModal.style.display === 'block') {
      closeSuccessModal();
    }
  }
});

// Handle form submission
signupForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('email').value;
  
  console.log('Email submitted:', email);
  
  // Close signup modal
  closeModal();
  
  // Show success modal after a brief delay
  setTimeout(() => {
    openSuccessModal();
  }, 200);
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  });
});

// Add scroll animation for feature cards
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe all feature cards and pricing cards
document.querySelectorAll('.feature-card, .pricing-card, .feature-item').forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(20px)';
  card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(card);
});

console.log('MonyFlow landing page loaded successfully!');
