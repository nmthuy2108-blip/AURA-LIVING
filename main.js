// script.js
document.addEventListener('DOMContentLoaded', () => {
  // Hamburger menu toggle mobile
  const burger = document.getElementById('burger');
  const navMenu = document.getElementById('nav-menu');

  burger.addEventListener('click', () => {
    const expanded = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', !expanded);
    navMenu.classList.toggle('open');
  });

  // Featured products slider
  const sliderTrack = document.querySelector('#featured-products .slider-track');
  const prevBtn = document.querySelector('#featured-products .slider-nav.prev');
  const nextBtn = document.querySelector('#featured-products .slider-nav.next');
  const productCards = sliderTrack.querySelectorAll('.product-card');
  let currentIndex = 0;
  const maxIndex = productCards.length - 1;

  function updateSliderPosition() {
    const cardWidth = productCards[0].offsetWidth + 16; // card + gap
    sliderTrack.style.transform = `translateX(${-currentIndex * cardWidth}px)`;
  }
  updateSliderPosition();

  prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex--;
      updateSliderPosition();
    }
  });
  nextBtn.addEventListener('click', () => {
    if (currentIndex < maxIndex) {
      currentIndex++;
      updateSliderPosition();
    }
  });

  window.addEventListener('resize', updateSliderPosition);

  // Contact form validation
  const form = document.getElementById('contact-form');
  const fullnameInput = form.fullname;
  const emailInput = form.email;
  const errorFullname = document.getElementById('error-fullname');
  const errorEmail = document.getElementById('error-email');
  const formResult = document.getElementById('form-result');

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validateForm() {
    let valid = true;
    errorFullname.textContent = '';
    errorEmail.textContent = '';
    formResult.textContent = '';

    if (fullnameInput.value.trim().length < 3) {
      errorFullname.textContent = 'Họ và tên phải có ít nhất 3 ký tự.';
      valid = false;
    }
    if (!isValidEmail(emailInput.value.trim())) {
      errorEmail.textContent = 'Email không hợp lệ.';
      valid = false;
    }
    return valid;
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (validateForm()) {
      formResult.style.color = '#2e7d32';
      formResult.textContent = 'Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm.';
      form.reset();
    } else {
      formResult.style.color = '#b64343';
      formResult.textContent = 'Vui lòng sửa các lỗi trước khi gửi.';
    }
  });
});