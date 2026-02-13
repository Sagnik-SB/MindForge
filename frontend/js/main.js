const API_URL = 'http://localhost:3000/api';

// --- Auth Utils ---
function getToken() {
    return localStorage.getItem('token');
}

function isLoggedIn() {
    return !!getToken();
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = 'index.html';
}

function checkAuthProtection() {
    if (!isLoggedIn()) {
        window.location.href = 'auth.html';
    }
}

// --- Particle Efffect (Vanilla JS) ---
document.addEventListener('DOMContentLoaded', () => {
    // --- Theme Application ---
    const path = window.location.pathname;
    if (path.includes('quiz.html')) {
        document.body.classList.add('theme-quiz');
    } else if (path.includes('typing.html')) {
        document.body.classList.add('theme-typing');
    } else if (path.includes('dashboard.html') || path.includes('auth.html')) {
        document.body.classList.add('theme-dashboard');
    }

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const container = document.getElementById('particles-js');

    if (container) {
        container.appendChild(canvas);

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const particles = [];
        const particleCount = 50;

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 3 + 1; // Spheres not cubes
                this.speedX = Math.random() * 1 - 0.5;
                this.speedY = Math.random() * 1 - 0.5;
                this.color = `rgba(200, 200, 200, ${Math.random() * 0.5})`; // Ash/Dust look
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
                if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
            }

            draw() {
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            requestAnimationFrame(animate);
        }

        animate();

        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
    }

    // Update Nav login state
    const navAuth = document.getElementById('nav-auth');
    if (navAuth) {
        if (isLoggedIn()) {
            navAuth.innerHTML = '<a href="#" onclick="logout()" class="btn-neon">Logout</a>';
        } else {
            navAuth.innerHTML = '<a href="auth.html" class="btn-neon">Login</a>';
        }
    }
});
