document.addEventListener("DOMContentLoaded", () => {
    
    // 1. 🚀 Intro Typing Effect
    const introLines = [
        "INITIALIZING...", 
        "ESTABLISHING SECURE CONNECTION...", 
        "ACCESSING JORDAN2076 PROTOCOLS..."
    ];
    let lineIndex = 0, charIndex = 0;
    const introText = document.getElementById("intro-text");
    const introScreen = document.getElementById("intro-screen");
    const mainContent = document.getElementById("main-content");

    function typeLine() {
        if (lineIndex < introLines.length) {
            if (charIndex < introLines[lineIndex].length) {
                introText.innerHTML += introLines[lineIndex].charAt(charIndex);
                charIndex++;
                setTimeout(typeLine, 40);
            } else {
                introText.innerHTML += "<br><br>";
                lineIndex++; charIndex = 0;
                setTimeout(typeLine, 300); 
            }
        } else {
            setTimeout(() => {
                introScreen.style.opacity = "0";
                introScreen.style.visibility = "hidden";
                mainContent.classList.add("visible");
            }, 600);
        }
    }
    typeLine();

    // 2. 🧠 Neural Network Background
    const canvas = document.getElementById('neural-net');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = (Math.random() - 0.5) * 1;
            this.speedY = (Math.random() - 0.5) * 1;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x > canvas.width || this.x < 0) this.speedX *= -1;
            if (this.y > canvas.height || this.y < 0) this.speedY *= -1;
        }
        draw() {
            ctx.fillStyle = 'rgba(0, 243, 255, 0.8)';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function initNetwork() {
        particles = [];
        let numParticles = (canvas.width * canvas.height) / 12000; 
        for (let i = 0; i < numParticles; i++) particles.push(new Particle());
    }

    function connectParticles() {
        for (let a = 0; a < particles.length; a++) {
            for (let b = a; b < particles.length; b++) {
                let dx = particles[a].x - particles[b].x;
                let dy = particles[a].y - particles[b].y;
                let distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 120) {
                    ctx.strokeStyle = `rgba(0, 243, 255, ${1 - distance/120})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particles[a].x, particles[a].y);
                    ctx.lineTo(particles[b].x, particles[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animateNetwork() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        connectParticles();
        requestAnimationFrame(animateNetwork);
    }
    initNetwork();
    animateNetwork();
    window.addEventListener('resize', () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; initNetwork(); });

    // 3. 📝 Scroll Animation for Cards
    const cyberCards = document.querySelectorAll('.cyber-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('show'); });
    }, { threshold: 0.1 });
    cyberCards.forEach(card => observer.observe(card));

    // 4. 🔗 Conditional IEEE Logic
    const ieeeYes = document.getElementById('ieee_y');
    const ieeeNo = document.getElementById('ieee_n');
    const ieeeCard = document.getElementById('ieee-number-card');
    const ieeeInput = document.getElementById('ieee_number_input');

    function toggleIEEE() {
        if (ieeeYes.checked) {
            ieeeCard.style.display = 'block';
            setTimeout(() => ieeeCard.classList.add('show'), 10);
            ieeeInput.setAttribute('required', 'true');
        } else {
            ieeeCard.classList.remove('show');
            setTimeout(() => ieeeCard.style.display = 'none', 300);
            ieeeInput.removeAttribute('required');
            ieeeInput.value = '';
        }
    }
    ieeeYes.addEventListener('change', toggleIEEE);
    ieeeNo.addEventListener('change', toggleIEEE);

    // 5. 📡 Transmit Data to Google Sheets
    // 5. 📡 Transmit Data to Google Sheets (JSON Format)
    const form = document.getElementById("ambassadorForm");
    const successScreen = document.getElementById("success-screen");
    const submitBtn = document.querySelector(".submit-btn");

    // حط الرابط اللي نسخته من جوجل سكريبت هون
    const scriptURL = 'https://script.google.com/macros/s/AKfycbz7q4YYQfgugRujiY66bTfJAUnZh1feE7My8aHFfDB-dWzfxtiOcD4fwYrXZMiXqGbWxA/exec'; 

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        submitBtn.innerHTML = "TRANSMITTING...";
        submitBtn.style.opacity = "0.7";
        submitBtn.style.pointerEvents = "none";

        const textInputs = form.querySelectorAll('input[type="text"]');
        const textAreas = form.querySelectorAll('textarea');
        
        // تجهيز البيانات كـ JSON Object بناءً على المتغيرات بكودك
        const payload = {
            fullname: textInputs[0].value,
            email: form.querySelector('input[type="email"]').value,
            phone: form.querySelector('input[type="tel"]').value,
            university: textInputs[1].value,
            faculty: textInputs[2].value,
            year: form.querySelector('select').value,
            member: form.querySelector('input[name="ieee"]:checked')?.value || '',
            membership: document.getElementById('ieee_number_input').value || 'N/A',
            experience: form.querySelector('input[name="exp"]:checked')?.value || '',
            events: textAreas[0].value || 'None',
            plan: textAreas[1].value,
            teams: form.querySelector('input[name="teams"]:checked')?.value || '',
            motivation: textAreas[2].value,
            social: form.querySelector('input[name="social"]:checked')?.value || '',
            commitment: form.querySelector('input[name="commit"]:checked')?.value || ''
        };

        // إرسال البيانات
        fetch(scriptURL, { 
            method: 'POST',
            mode: 'no-cors', // لتخطي حماية المتصفح (CORS Policy)
            headers: {
                // نستخدم text/plain عشان جوجل سكريبت يقبله بدون أخطاء، ورح يحوله لـ JSON جوا السكريبت
                'Content-Type': 'text/plain;charset=utf-8' 
            },
            body: JSON.stringify(payload)
        })
        .then(() => {
            successScreen.classList.add("show");
            form.reset();
            submitBtn.innerHTML = "TRANSMIT DATA";
            submitBtn.style.opacity = "1";
            submitBtn.style.pointerEvents = "auto";
            
            // إغلاق حقل رقم العضوية
            document.getElementById('ieee-number-card').classList.remove('show');
            document.getElementById('ieee-number-card').style.display = 'none';
        })
        .catch(error => {
            console.error('Error!', error);
            alert("Mission Failed. Connection Error.");
            submitBtn.innerHTML = "RETRY TRANSMISSION";
            submitBtn.style.opacity = "1";
            submitBtn.style.pointerEvents = "auto";
        });
    });
});