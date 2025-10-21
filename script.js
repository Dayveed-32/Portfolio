 // Mobile Navigation Toggle
 const hamburger = document.querySelector('.hamburger');
 const navLinks = document.querySelector('.nav-links');

 hamburger.addEventListener('click', () => {
     navLinks.classList.toggle('active');
     hamburger.classList.toggle('active');
 });

 // Smooth Scrolling
 document.querySelectorAll('a[href^="#"]').forEach(anchor => {
     anchor.addEventListener('click', function (e) {
         e.preventDefault();
         const target = document.querySelector(this.getAttribute('href'));
         if (target) {
             window.scrollTo({
                 top: target.offsetTop - 70,
                 behavior: 'smooth'
             });
             // Close mobile menu if open
             navLinks.classList.remove('active');
         }
     });
 });

 // Active Navigation Link
 const sections = document.querySelectorAll('section');
 const navItems = document.querySelectorAll('.nav-links a');

 window.addEventListener('scroll', () => {
     let current = '';
     sections.forEach(section => {
         const sectionTop = section.offsetTop;
         const sectionHeight = section.clientHeight;
         if (scrollY >= (sectionTop - 100)) {
             current = section.getAttribute('id');
         }
     });

     navItems.forEach(item => {
         item.classList.remove('active');
         if (item.getAttribute('href').slice(1) === current) {
             item.classList.add('active');
         }
     });
 });

 // Animate Skill Bars
 const animateSkillBars = () => {
     const skillBars = document.querySelectorAll('.skill-progress');
     
     skillBars.forEach(bar => {
         const skillLevel = bar.getAttribute('data-skill');
         const rect = bar.getBoundingClientRect();
         
         if (rect.top < window.innerHeight && rect.bottom > 0 && bar.style.width === '0px') {
             bar.style.width = skillLevel + '%';
         }
     });
 };

 // Initial check for skill bars
 animateSkillBars();

 // Check skill bars on scroll
 window.addEventListener('scroll', animateSkillBars);

 // Form Submission
 const contactForm = document.getElementById('contactForm');
 const toast = document.getElementById('toast');

 contactForm.addEventListener('submit', (e) => {
     e.preventDefault();
     
     // Get form values
     const name = document.getElementById('name').value;
     const email = document.getElementById('email').value;
     const subject = document.getElementById('subject').value;
     const message = document.getElementById('message').value;
     
     // Here you would normally send the data to a server
     // For this demo, we'll just show a success message
     
     // Show toast notification
     toast.classList.add('show');
     
     // Reset form
     contactForm.reset();
     
     // Hide toast after 3 seconds
     setTimeout(() => {
         toast.classList.remove('show');
     }, 3000);
 });

 // Header Shadow on Scroll
 window.addEventListener('scroll', () => {
     const header = document.querySelector('header');
     if (window.scrollY > 50) {
         header.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
     } else {
         header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
     }
 });

 // Typing Effect for Hero Section
 const heroTitle = document.querySelector('.hero h1');
 const originalText = heroTitle.textContent;
 heroTitle.textContent = '';
 let charIndex = 0;

 function typeText() {
     if (charIndex < originalText.length) {
         heroTitle.textContent += originalText.charAt(charIndex);
         charIndex++;
         setTimeout(typeText, 100);
     }
 }

 // Start typing effect when page loads
 window.addEventListener('load', () => {
     setTimeout(typeText, 500);
 });

 // Project Card Hover Effect
 const projectCards = document.querySelectorAll('.project-card');
 
 projectCards.forEach(card => {
     card.addEventListener('mouseenter', () => {
         card.style.transform = 'translateY(-10px)';
     });
     
     card.addEventListener('mouseleave', () => {
         card.style.transform = 'translateY(0)';
     });
 });

 // Lazy Loading for Images
 const images = document.querySelectorAll('img');
 
 const imageOptions = {
     threshold: 0,
     rootMargin: '0px 0px 300px 0px'
 };
 
 const imageObserver = new IntersectionObserver((entries, observer) => {
     entries.forEach(entry => {
         if (entry.isIntersecting) {
             const img = entry.target;
             img.src = img.dataset.src || img.src;
             imageObserver.unobserve(img);
         }
     });
 }, imageOptions);
 
 images.forEach(img => {
     imageObserver.observe(img);
 });