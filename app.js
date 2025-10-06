  // Theme Toggle
  function toggleTheme() {
      const body = document.body;
      const themeIcon = document.getElementById('themeIcon');
      const themeText = document.getElementById('themeText');

      body.classList.toggle('dark-theme');

      if (body.classList.contains('dark-theme')) {
          themeIcon.textContent = '🌙';
          themeText.textContent = 'Тёмная';
          localStorage.setItem('theme', 'dark');
      } else {
          themeIcon.textContent = '☀️';
          themeText.textContent = 'Светлая';
          localStorage.setItem('theme', 'light');
      }
  }

  // Load saved theme
  window.addEventListener('DOMContentLoaded', () => {
      const savedTheme = localStorage.getItem('theme');
      const themeIcon = document.getElementById('themeIcon');
      const themeText = document.getElementById('themeText');

      if (savedTheme === 'dark') {
          document.body.classList.add('dark-theme');
          themeIcon.textContent = '🌙';
          themeText.textContent = 'Тёмная';
      }
  });

  function toggleMenu() {
      const navLinks = document.getElementById('navLinks');
      const burger = document.querySelector('.burger');
      navLinks.classList.toggle('active');
      burger.classList.toggle('active');
  }

  function closeMenu() {
      const navLinks = document.getElementById('navLinks');
      const burger = document.querySelector('.burger');
      navLinks.classList.remove('active');
      burger.classList.remove('active');
  }

  // Close menu when clicking outside
  document.addEventListener('click', function(event) {
      const navLinks = document.getElementById('navLinks');
      const burger = document.querySelector('.burger');
      const nav = document.querySelector('nav');

      if (!nav.contains(event.target) && navLinks.classList.contains('active')) {
          closeMenu();
      }
  });

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
          e.preventDefault();
          const target = document.querySelector(this.getAttribute('href'));
          if (target) {
              target.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start'
              });
          }
      });
  });