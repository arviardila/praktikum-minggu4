document.addEventListener('DOMContentLoaded', () => {
    
    // --- FITUR 1: DARK MODE TOGGLE ---
    const darkBtn = document.querySelector('#dark-toggle');
    const body = document.body;

    darkBtn.addEventListener('click', () => {
        body.classList.toggle('dark-mode'); // Menggunakan classList.toggle [cite: 108, 187]
        
        // Ganti teks/ikon sesuai kondisi [cite: 136-140, 188]
        if (body.classList.contains('dark-mode')) {
            darkBtn.innerHTML = '☀️ Light Mode';
        } else {
            darkBtn.innerHTML = '🌙 Dark Mode';
        }
    });

    // --- FITUR 2: STICKY NAVBAR (Scroll Effect) ---
    const navbar = document.querySelector('#navbar-utama');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('nav-scrolled');
        } else {
            navbar.classList.remove('nav-scrolled');
        }
    });

    // --- FITUR 3: ANIMASI COUNTER ANGKA ---
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const speed = 200; 
            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 10);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
});