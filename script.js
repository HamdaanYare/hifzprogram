// Form toggle functionality
        document.querySelectorAll('.enroll-btn').forEach(button => {
            button.addEventListener('click', function() {
                const program = this.getAttribute('data-program');
                
                // Hide all forms
                document.querySelectorAll('.form-container').forEach(form => {
                    form.classList.remove('active');
                });
                
                // Show the selected form if it exists
                const formElement = document.getElementById(`${program}-form`);
                if (formElement) {
                    formElement.classList.add('active');
                    
                    // Scroll to the form
                    formElement.scrollIntoView({ behavior: 'smooth' });
                } else {
                    // For programs without forms, show a message
                    alert(`Thank you for your interest in our ${program.replace('-', ' ')} program! Please contact us for registration details.`);
                }
            });
        });

        // Form submission handlers
        document.getElementById('fullTimeForm').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for registering for the Full Time Hifz Program! Please complete your $200 payment via PayPal (@MohamedHaadii), e-transfer (mohamed.haadii114q@gmail.com), or credit/debit card. We will contact you shortly.');
            this.reset();
            // Reset health checkboxes
            document.getElementById('ft-allergy').checked = false;
            document.getElementById('ft-medicine').checked = false;
        });

        document.getElementById('partTimeForm').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for registering for the Part Time Hifz Program! Please complete your $100 payment via PayPal (@MohamedHaadii), e-transfer (mohamed.haadii114q@gmail.com), or credit/debit card. We will contact you shortly.');
            this.reset();
            // Reset health checkboxes
            document.getElementById('pt-allergy').checked = false;
            document.getElementById('pt-medicine').checked = false;
        });

        document.getElementById('arabicForm').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for registering for the Arabic Language Program! Please complete your $150 payment via PayPal (@MohamedHaadii), e-transfer (mohamed.haadii114q@gmail.com), or credit/debit card. We will contact you shortly.');
            this.reset();
            // Reset health checkboxes
            document.getElementById('ar-allergy').checked = false;
            document.getElementById('ar-medicine').checked = false;
        });

        document.getElementById('readingForm').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for registering for the Quran Reading & Writing Program! Please complete your $120 payment via PayPal (@MohamedHaadii), e-transfer (mohamed.haadii114q@gmail.com), or credit/debit card. We will contact you shortly.');
            this.reset();
            // Reset health checkboxes
            document.getElementById('rd-allergy').checked = false;
            document.getElementById('rd-medicine').checked = false;
        });

        // Ijazah Form submission
        document.getElementById('ijazahForm').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your Ijazah application! Moalim Mohamed Haadii will contact you shortly to schedule your evaluation after Fajr Salah at Mosque Towfiq.');
            this.reset();
            // Reset health checkboxes
            document.getElementById('ij-allergy').checked = false;
            document.getElementById('ij-medicine').checked = false;
        });

        // Mobile menu toggle
        document.querySelector('.mobile-menu').addEventListener('click', function() {
            document.querySelector('nav ul').classList.toggle('active');
        });

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu if open
                    document.querySelector('nav ul').classList.remove('active');
                }
            });
        });
        // Close forms when clicking outside
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.form-container') && !e.target.closest('.enroll-btn')) {
                document.querySelectorAll('.form-container').forEach(form => {
                    form.classList.remove('active');
                });
            }
        });

        // Health details toggle functionality
        document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                const detailsTextarea = this.closest('.allergy-medicine-section').querySelector('.details-input textarea');
                const anyChecked = Array.from(this.closest('.allergy-medicine-section').querySelectorAll('input[type="checkbox"]'))
                    .some(cb => cb.checked);
                
                if (detailsTextarea) {
                    if (anyChecked) {
                        detailsTextarea.required = true;
                    } else {
                        detailsTextarea.required = false;
                    }
                }
            });
        });

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function() {
            console.log('Hifz Program website loaded successfully!');
            
            // Set up form validation
            const forms = document.querySelectorAll('form');
            forms.forEach(form => {
                form.setAttribute('novalidate', true);
            });
        });