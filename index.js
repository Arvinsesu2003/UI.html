function showPage(pageId) {
            const sections = document.querySelectorAll('.page-section');
            sections.forEach(section => {
                section.classList.remove('active');
            });
            document.getElementById(pageId).classList.add('active');
            
            // Update active link styling
            const navLinks = document.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
                link.classList.remove('text-primary-teal', 'font-bold');
                link.classList.add('text-gray-600', 'font-medium');
                if (link.getAttribute('data-page') === pageId) {
                    link.classList.add('text-primary-teal', 'font-bold');
                    link.classList.remove('text-gray-600', 'font-medium');
                }
            });

            // Scroll to the top of the main content
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // --- Mobile Menu Toggle ---
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');

        function toggleMobileMenu() {
             mobileMenu.classList.toggle('hidden');
        }

        mobileMenuBtn.addEventListener('click', toggleMobileMenu);


        // --- Appointment Form Submission Handler (Simulated) ---
        function handleAppointment(event) {
            event.preventDefault(); // Stop default form submission
            
            const form = event.target;
            const confirmationMessage = document.getElementById('confirmation-message');

            // 1. Simulate form processing (In a real app, this would be an API call)
            console.log("Appointment Request Submitted:", {
                name: form.name.value,
                email: form.email.value,
                phone: form.phone.value,
                service: form.service.value
            });

            // 2. Hide form and show confirmation message
            form.style.display = 'none';
            confirmationMessage.classList.remove('hidden');

            // 3. Clear the form (optional)
            form.reset(); 

            // 4. Set a timeout to re-show the form after a while (or redirect)
            setTimeout(() => {
                confirmationMessage.classList.add('hidden');
                form.style.display = 'block';
            }, 8000); // Re-show form after 8 seconds

            // In a real application, you would add an async/await fetch call here.
        }

        // Initialize the first page
        document.addEventListener('DOMContentLoaded', () => {
            showPage('home');
        });