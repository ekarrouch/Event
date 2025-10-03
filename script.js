        // Back to top button
        const backToTopButton = document.querySelector('.back-to-top');
        
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTopButton.classList.add('show');
            } else {
                backToTopButton.classList.remove('show');
            }
        });
        
        backToTopButton.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        
        // Countdown timer
        function updateCountdown() {
            const eventDate = new Date('October 15, 2024 09:00:00').getTime();
            const now = new Date().getTime();
            const timeLeft = eventDate - now;
            
            const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
            const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
            
            document.getElementById('days').textContent = days.toString().padStart(2, '0');
            document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
            document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
            document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
        }
        
        setInterval(updateCountdown, 1000);
        updateCountdown();
        
        // Scroll animations
        function checkFade() {
            const fadeElements = document.querySelectorAll('.fade-in');
            
            fadeElements.forEach(element => {
                const elementTop = element.getBoundingClientRect().top;
                const elementBottom = element.getBoundingClientRect().bottom;
                const viewportHeight = window.innerHeight;
                
                if (elementTop < viewportHeight - 100 && elementBottom > 0) {
                    element.classList.add('visible');
                }
            });
        }
        
        window.addEventListener('scroll', checkFade);
        window.addEventListener('load', checkFade);
        
        // Smooth scrolling for navigation links
        $('a[href^="#"]').on('click', function(e) {
            e.preventDefault();
            
            const targetId = $(this).attr('href');
            if (targetId === '#') return;
            
            const targetElement = $(targetId);
            if (targetElement.length) {
                $('html, body').animate({
                    scrollTop: targetElement.offset().top - 80
                }, 800);
            }
        });
        
        // Registration form handling
        $('#registrationForm').on('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const firstName = $('#firstName').val();
            const lastName = $('#lastName').val();
            const email = $('#email').val();
            const ticketType = $('#ticketType').val();
            
            // In a real application, you would send this data to a server
            // For this demo, we'll just show an alert
            alert(`Thank you for registering, ${firstName} ${lastName}!\n\nA confirmation email has been sent to ${email}.\n\nYour ${ticketType} ticket will be processed shortly.`);
            
            // Reset form
            this.reset();
        });
        
        // Schedule tab animation
        $('button[data-bs-toggle="pill"]').on('shown.bs.tab', function (e) {
            // Trigger fade-in animation for newly shown content
            const target = $(e.target).attr('data-bs-target');
            $(target).find('.fade-in').each(function() {
                $(this).removeClass('visible');
                setTimeout(() => {
                    $(this).addClass('visible');
                }, 100);
            });
        });