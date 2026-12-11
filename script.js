
        // Preloader Logic
        window.addEventListener('load', () => {
            const preloader = document.getElementById('preloader');
            // Show for 2.5 seconds then hide
            setTimeout(() => {
                preloader.classList.add('hidden');
            }, 2500);
        });

        // 1. Animated Greeting
        const greetingText = document.getElementById('animated-greeting');
        const greetings = [ "Hi", "Hello", "নমস্কার", "नमस्ते"];
        let greetIndex = 0;

        function changeGreeting() {
            greetingText.style.opacity = 0;
            setTimeout(() => {
                greetIndex = (greetIndex + 1) % greetings.length;
                greetingText.textContent = greetings[greetIndex];
                greetingText.style.opacity = 1;
            }, 300);
        }
        setInterval(changeGreeting, 2500);

        // 2. Mobile Menu Toggle
        const menuToggle = document.getElementById('menu-toggle');
        const navLinks = document.getElementById('nav-links');
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if(navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars'); icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark'); icon.classList.add('fa-bars');
            }
        });
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                icon.classList.remove('fa-xmark'); icon.classList.add('fa-bars');
            });
        });

        // 3. Copy to Clipboard
        document.querySelectorAll('.copy-icon').forEach(icon => {
            icon.addEventListener('click', function() {
                const textToCopy = this.previousElementSibling.innerText;
                navigator.clipboard.writeText(textToCopy).then(() => {
                    const originalClass = this.className;
                    this.className = "fa-solid fa-check copy-icon";
                    this.style.color = "var(--success)";
                    setTimeout(() => {
                        this.className = originalClass;
                        this.style.color = "";
                    }, 2000);
                });
            });
        });

        // 4. Live Local Time & Day Name
        function updateTime() {
            const timeElement = document.getElementById('live-time');
            const dayElement = document.getElementById('day-name');
            if(!timeElement || !dayElement) return;
            
            const now = new Date();
            
            const timeOptions = { 
                timeZone: 'Asia/Kolkata', 
                hour: '2-digit', 
                minute: '2-digit',
                second: '2-digit',
                hour12: true 
            };
            const timeString = now.toLocaleTimeString('en-US', timeOptions);
            timeElement.textContent = timeString + " IST";

            const dayOptions = { timeZone: 'Asia/Kolkata', weekday: 'long' };
            const dayString = now.toLocaleDateString('en-US', dayOptions);
            dayElement.textContent = dayString;
        }

        // 5. Scroll Progress Bar Logic
        window.addEventListener('scroll', () => {
            const scrollBar = document.getElementById('scroll-bar');
            const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
            const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (scrollTop / scrollHeight) * 100;
            scrollBar.style.width = scrolled + '%';
        });

        // 6. Active Nav Link Highlighting on Scroll (Scroll Spy)
        const sections = document.querySelectorAll('section');
        const navItems = document.querySelectorAll('.nav-links li a');

        window.addEventListener('scroll', () => {
            let current = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                // Adjust offset for fixed navbar
                if (pageYOffset >= (sectionTop - 150)) {
                    current = section.getAttribute('id');
                }
            });

            navItems.forEach(item => {
                item.classList.remove('active-link');
                if (item.getAttribute('href').includes(current)) {
                    item.classList.add('active-link');
                }
            });
        });

        // Initialize
        document.addEventListener('DOMContentLoaded', () => {
            updateTime();
            setInterval(updateTime, 1000);
        });

        // Contact Form Submission with Web3Forms
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');

    if (form) {
        form.addEventListener('submit', async function(e) {
            e.preventDefault(); // Prevent page reload
            
            // Change button text to "Sending..."
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;

            const formData = new FormData(form);
            const object = Object.fromEntries(formData);
            const json = JSON.stringify(object);

            try {
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: json
                });

                const result = await response.json();

                if (result.success) {
                    // Success Message
                    submitBtn.innerHTML = '<i class="fa-solid fa-check"></i> Message Sent!';
                    submitBtn.style.background = '#2ea043';
                    submitBtn.style.color = '#fff';
                    form.reset(); // Clear form
                } else {
                    // Error Message
                    submitBtn.innerHTML = '<i class="fa-solid fa-xmark"></i> Failed. Try Again.';
                    submitBtn.style.background = '#ff5f56';
                    submitBtn.style.color = '#fff';
                }
            } catch (error) {
                // Network Error
                submitBtn.innerHTML = '<i class="fa-solid fa-xmark"></i> Error Occurred';
                submitBtn.style.background = '#ff5f56';
                submitBtn.style.color = '#fff';
            }

            // Reset button after 3 seconds
            setTimeout(() => {
                submitBtn.innerHTML = originalBtnText;
                submitBtn.style.background = '';
                submitBtn.style.color = '';
                submitBtn.disabled = false;
            }, 3000);
        });
    }
});