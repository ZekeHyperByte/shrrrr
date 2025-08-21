document.addEventListener('DOMContentLoaded', () => {
    // Custom cursor
    const cursor = document.getElementById('cursor');
    document.addEventListener('mousemove', e => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Fade-in sections on scroll
    const sections = document.querySelectorAll('section');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Stagger animation for children
                const children = entry.target.querySelectorAll('.stagger-child');
                children.forEach((child, index) => {
                    child.style.animationDelay = `${index * 0.15}s`;
                });

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // Rain Animation
    const canvas = document.getElementById('rain-canvas');
    const ctx = canvas.getContext('2d');

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const backgroundDrops = [];
    const midgroundDrops = [];
    const foregroundDrops = [];

    class Drop {
        constructor(layer) {
            this.layer = layer;
            this.reset();
            this.y = Math.random() * height;
        }

        reset() {
            this.x = Math.random() * width;
            this.y = Math.random() * -200 - 100;
            
            // Layer-specific properties
            if (this.layer === 'background') {
                this.length = Math.random() * 10 + 5;
                this.speed = Math.random() * 2 + 1;
                this.lineWidth = Math.random() * 0.5 + 0.3;
                this.opacity = Math.random() * 0.2 + 0.1;
            } else if (this.layer === 'midground') {
                this.length = Math.random() * 20 + 10;
                this.speed = Math.random() * 5 + 2;
                this.lineWidth = Math.random() * 1.5 + 0.5;
                this.opacity = Math.random() * 0.4 + 0.3;
            } else { // foreground
                this.length = Math.random() * 30 + 15;
                this.speed = Math.random() * 8 + 4;
                this.lineWidth = Math.random() * 2 + 1;
                this.opacity = Math.random() * 0.6 + 0.4;
            }
            
            this.splashing = false;
            this.splashRadius = 0;
            this.splashMaxRadius = Math.random() * 8 + 3;
        }

        draw() {
            if (this.splashing) {
                ctx.beginPath();
                ctx.arc(this.x, height, this.splashRadius, 0, Math.PI * 2);
                ctx.strokeStyle = `rgba(174,194,224,${(1 - this.splashRadius / this.splashMaxRadius) * this.opacity})`;
                ctx.lineWidth = 1;
                ctx.stroke();
            } else {
                ctx.beginPath();
                ctx.moveTo(this.x, this.y);
                ctx.lineTo(this.x, this.y + this.length);
                ctx.strokeStyle = `rgba(174,194,224,${this.opacity})`;
                ctx.lineWidth = this.lineWidth;
                ctx.stroke();
            }
        }

        update() {
            if (this.splashing) {
                this.splashRadius += 0.8;
                if (this.splashRadius >= this.splashMaxRadius) {
                    this.reset();
                }
            } else {
                this.y += this.speed;
                if (this.y > height) {
                    this.splashing = true;
                }
            }
        }
    }

    // Create different layers of rain
    for (let i = 0; i < 80; i++) {
        backgroundDrops.push(new Drop('background'));
    }
    for (let i = 0; i < 100; i++) {
        midgroundDrops.push(new Drop('midground'));
    }
    for (let i = 0; i < 60; i++) {
        foregroundDrops.push(new Drop('foreground'));
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        
        // Render layers from back to front for proper depth
        backgroundDrops.forEach(drop => {
            drop.update();
            drop.draw();
        });
        
        midgroundDrops.forEach(drop => {
            drop.update();
            drop.draw();
        });
        
        foregroundDrops.forEach(drop => {
            drop.update();
            drop.draw();
        });
        
        requestAnimationFrame(animate);
    }

    animate();
});
