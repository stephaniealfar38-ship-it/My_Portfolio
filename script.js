
        // Tech Canvas Animation
        const canvas = document.getElementById('techCanvas');
        const ctx = canvas.getContext('2d');

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
                this.radius = Math.random() * 2;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;
                if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
                if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(0, 217, 255, 0.5)';
                ctx.fill();
            }
        }

        class BinaryRain {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * -canvas.height;
                this.speed = Math.random() * 2 + 1;
                this.text = Math.random() > 0.5 ? '1' : '0';
            }

            update() {
                this.y += this.speed;
                if (this.y > canvas.height) {
                    this.y = -20;
                    this.x = Math.random() * canvas.width;
                }
            }

            draw() {
                ctx.font = '14px monospace';
                ctx.fillStyle = 'rgba(0, 217, 255, 0.3)';
                ctx.fillText(this.text, this.x, this.y);
            }
        }

        const particles = Array(80).fill().map(() => new Particle());
        const rain = Array(50).fill().map(() => new BinaryRain());

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            particles.forEach(p => {
                p.update();
                p.draw();
            });

            rain.forEach(r => {
                r.update();
                r.draw();
            });

            particles.forEach((p1, i) => {
                particles.slice(i + 1).forEach(p2 => {
                    const dx = p1.x - p2.x;
                    const dy = p1.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 100) {
                        ctx.beginPath();
                        ctx.moveTo(p1.x, p1.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `rgba(0, 217, 255, ${0.2 * (1 - dist / 100)})`;
                        ctx.stroke();
                    }
                });
            });

            requestAnimationFrame(animate);
        }

        animate();

        // Smooth Scroll & Active Nav
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-links a');

        const observerOptions = {
            threshold: 0.3,
            rootMargin: '-100px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }, observerOptions);

        sections.forEach(section => observer.observe(section));

        // Navbar scroll effect
        const navbar = document.getElementById('navbar');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // Mobile Menu
        const mobileMenu = document.getElementById('mobileMenu');
        const navLinksContainer = document.getElementById('navLinks');

        mobileMenu.addEventListener('click', () => {
            navLinksContainer.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navLinksContainer.classList.remove('active');
            });
        });

        // CV Download
        document.getElementById('downloadCV').addEventListener('click', generateCV);

        function generateCV() {
            if (typeof window.jspdf === 'undefined') {
                alert('Loading PDF library... Please try again.');
                return;
            }

            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();

            // Professional Black & White Design
            const darkGray = [50, 50, 50];
            const lightGray = [150, 150, 150];
            const black = [0, 0, 0];

            let y = 20;

            // Header with Photo Space
            doc.setFillColor(240, 240, 240);
            doc.rect(0, 0, 210, 50, 'F');

            // Photo placeholder (you can replace with actual image)
            doc.setDrawColor(200, 200, 200);
            doc.setLineWidth(1);
            doc.rect(15, 10, 30, 35);
            doc.setFontSize(8);
            doc.setTextColor(...lightGray);
            doc.text('2x2', 30, 30, { align: 'center' });
            doc.text('PHOTO', 30, 35, { align: 'center' });

            // Name & Title
            doc.setTextColor(...black);
            doc.setFontSize(24);
            doc.setFont(undefined, 'bold');
            doc.text('STEPHANIE ALFAR', 50, 20);
            
            doc.setFontSize(12);
            doc.setFont(undefined, 'normal');
            doc.text('Information Systems Student', 50, 28);
            doc.text('Bachelor of Science in Information Systems', 50, 34);

            // Contact Info
            doc.setFontSize(9);
            doc.setTextColor(...darkGray);
            doc.text('📧 stephaniealfar38@gmail.com', 50, 40);
            doc.text('📱 09945243127', 50, 45);

            y = 60;

            // Professional Summary
            doc.setFillColor(50, 50, 50);
            doc.rect(0, y, 210, 8, 'F');
            doc.setTextColor(255, 255, 255);
            doc.setFontSize(12);
            doc.setFont(undefined, 'bold');
            doc.text('PROFESSIONAL SUMMARY', 15, y + 5);

            y += 13;
            doc.setTextColor(...darkGray);
            doc.setFont(undefined, 'normal');
            doc.setFontSize(10);
            const summary = doc.splitTextToSize('Third-year BSIS student at Inabanga College of Arts and Sciences with strong foundation in software development, database management, and systems analysis. Proven leadership as Vice President of Peer Facilitator Circle. Passionate about creating efficient digital solutions and committed to continuous learning.', 180);
            doc.text(summary, 15, y);
            y += summary.length * 5 + 10;

            // Education
            doc.setFillColor(50, 50, 50);
            doc.rect(0, y, 210, 8, 'F');
            doc.setTextColor(255, 255, 255);
            doc.setFontSize(12);
            doc.setFont(undefined, 'bold');
            doc.text('EDUCATION', 15, y + 5);

            y += 13;
            doc.setTextColor(...black);
            doc.setFont(undefined, 'bold');
            doc.setFontSize(11);
            doc.text('Bachelor of Science in Information Systems', 15, y);
            doc.setFont(undefined, 'normal');
            doc.setFontSize(10);
            doc.setTextColor(...darkGray);
            doc.text('2022 - 2027', 160, y);
            
            y += 6;
            doc.setTextColor(...black);
            doc.text('Inabanga College of Arts and Sciences', 15, y);
            y += 5;
            doc.setTextColor(...darkGray);
            doc.setFontSize(9);
            doc.text('• Currently in 3rd Year', 20, y);
            y += 5;
            doc.text('• Focus: Software Development, Database Management, Systems Analysis', 20, y);
            y += 12;

            // Leadership Experience
            doc.setFillColor(50, 50, 50);
            doc.rect(0, y, 210, 8, 'F');
            doc.setTextColor(255, 255, 255);
            doc.setFontSize(12);
            doc.setFont(undefined, 'bold');
            doc.text('LEADERSHIP EXPERIENCE', 15, y + 5);

            y += 13;
            doc.setTextColor(...black);
            doc.setFontSize(11);
            doc.text('Vice President', 15, y);
            doc.setFont(undefined, 'normal');
            doc.setFontSize(10);
            doc.setTextColor(...darkGray);
            doc.text('2024 - 2025', 160, y);
            
            y += 6;
            doc.setTextColor(...black);
            doc.text('Peer Facilitator Circle of INBCAS', 15, y);
            y += 5;
            doc.setTextColor(...darkGray);
            doc.setFontSize(9);
            doc.text('• Leading student initiatives and peer learning programs', 20, y);
            y += 5;
            doc.text('• Enhancing academic excellence through collaborative efforts', 20, y);
            y += 12;

            // Technical Skills
            doc.setFillColor(50, 50, 50);
            doc.rect(0, y, 210, 8, 'F');
            doc.setTextColor(255, 255, 255);
            doc.setFontSize(12);
            doc.setFont(undefined, 'bold');
            doc.text('TECHNICAL SKILLS', 15, y + 5);

            y += 13;
            doc.setTextColor(...darkGray);
            doc.setFontSize(10);
            doc.setFont(undefined, 'normal');
            doc.text('Programming & Markup:', 15, y);
            y += 6;
            doc.setFontSize(9);
            doc.text('• HTML & CSS (Advanced) - Responsive web design', 20, y);
            y += 5;
            doc.text('• PHP (Intermediate) - Server-side development', 20, y);
            y += 5;
            doc.text('• Python (Beginner) - Programming fundamentals', 20, y);
            y += 7;
            doc.setFontSize(10);
            doc.text('Database & Tools:', 15, y);
            y += 6;
            doc.setFontSize(9);
            doc.text('• MySQL - Database design and management', 20, y);
            y += 5;
            doc.text('• Bootstrap - Frontend framework', 20, y);
            y += 5;
            doc.text('• XAMPP - Local development environment', 20, y);
            y += 12;

            // Projects
            if (y > 240) {
                doc.addPage();
                y = 20;
            }

            doc.setFillColor(50, 50, 50);
            doc.rect(0, y, 210, 8, 'F');
            doc.setTextColor(255, 255, 255);
            doc.setFontSize(12);
            doc.setFont(undefined, 'bold');
            doc.text('PROJECTS', 15, y + 5);

            y += 13;
            doc.setTextColor(...black);
            doc.setFontSize(11);
            doc.setFont(undefined, 'bold');
            doc.text('ICAS Online Directory System', 15, y);
            doc.setFont(undefined, 'normal');
            doc.setFontSize(10);
            doc.setTextColor(...darkGray);
            doc.text('2024', 170, y);
            
            y += 6;
            doc.setFontSize(9);
            const projDesc = doc.splitTextToSize('Developed centralized information system for school personnel data management. Improved operational efficiency and data accessibility across the institution through user-friendly interface and secure database implementation.', 180);
            doc.text(projDesc, 15, y);
            y += projDesc.length * 5 + 5;
            doc.setFont(undefined, 'italic');
            doc.text('Technologies: HTML, CSS, Bootstrap, MySQL, XAMPP', 15, y);
            y += 12;

            // Achievements
            doc.setFillColor(50, 50, 50);
            doc.rect(0, y, 210, 8, 'F');
            doc.setTextColor(255, 255, 255);
            doc.setFontSize(12);
            doc.setFont(undefined, 'bold');
            doc.text('ACHIEVEMENTS & TRAINING', 15, y + 5);

            y += 13;
            doc.setTextColor(...darkGray);
            doc.setFontSize(9);
            doc.setFont(undefined, 'normal');
            doc.text('• Leadership Training Program - Comprehensive leadership development', 15, y);
            y += 5;
            doc.text('• Arduino Workshop 2024 - Hardware programming and IoT concepts', 15, y);
            y += 5;
            doc.text('• Active Peer Facilitator - Student development initiatives', 15, y);
            y += 15;

            // Footer
            doc.setFontSize(8);
            doc.setTextColor(...lightGray);
            doc.text('Generated: ' + new Date().toLocaleDateString(), 105, 285, { align: 'center' });

            doc.save('Stephanie_Alfar_Resume.pdf');
            alert('✅ Professional CV downloaded successfully!');
        }

        function openModal(modalId) {
            document.getElementById(modalId).classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeModal(modalId) {
            document.getElementById(modalId).classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        function closeModalOnBackdrop(event, modalId) {
            if (event.target.id === modalId) {
                closeModal(modalId);
            }
        }

        // Close modal on Escape key
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape') {
                const modals = document.querySelectorAll('.modal.active');
                modals.forEach(modal => {
                    closeModal(modal.id);
                });
            }
        });