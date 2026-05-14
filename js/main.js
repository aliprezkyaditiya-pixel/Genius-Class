// ========== TYPING ANIMATION ==========
document.addEventListener('DOMContentLoaded', function() {
    const typingElement = document.querySelector('.typing-text');
    if (typingElement) {
        const texts = ['GENIUS CLASS', 'KELAS INSPIRASI', 'TEKNOLOGI MASA DEPAN'];
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        
        function typeEffect() {
            const currentText = texts[textIndex];
            if (isDeleting) {
                typingElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
            }
            
            if (!isDeleting && charIndex === currentText.length) {
                isDeleting = true;
                setTimeout(typeEffect, 2000);
                return;
            }
            
            if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                setTimeout(typeEffect, 500);
                return;
            }
            
            const speed = isDeleting ? 50 : 100;
            setTimeout(typeEffect, speed);
        }
        
        typeEffect();
    }
    
    // ========== NAVBAR INDICATOR ANIMATION ==========
    const navLinks = document.querySelectorAll('.nav-menu a');
    const indicator = document.querySelector('.nav-indicator');
    
    function updateIndicator(activeLink) {
        if (!indicator || !activeLink) return;
        const linkRect = activeLink.getBoundingClientRect();
        const navRect = activeLink.closest('nav').getBoundingClientRect();
        indicator.style.width = `${linkRect.width}px`;
        indicator.style.left = `${linkRect.left - navRect.left}px`;
    }
    
    const currentActive = document.querySelector('.nav-menu a.active');
    if (currentActive && indicator) {
        setTimeout(() => updateIndicator(currentActive), 100);
    }
    
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            updateIndicator(this);
        });
        
        link.addEventListener('mouseleave', function() {
            const active = document.querySelector('.nav-menu a.active');
            if (active) updateIndicator(active);
        });
    });
    
    // ========== PAGE TRANSITION EFFECT ==========
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && !href.startsWith('#')) {
                e.preventDefault();
                document.body.style.opacity = '0';
                document.body.style.transition = 'opacity 0.3s ease';
                setTimeout(() => {
                    window.location.href = href;
                }, 300);
            }
        });
    });
    
    document.body.style.opacity = '1';
    
    // ========== SCROLL REVEAL ANIMATION ==========
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) scale(1)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.slide-up, .zoom-in, .fade-in').forEach(el => {
        observer.observe(el);
    });
    
// ========== GENERATE ANGGOTA KELAS (32 Siswa) dengan Foto dari Folder assets/ ==========
const anggotaGrid = document.getElementById('anggotaGrid');
if (anggotaGrid) {
    // Data siswa dengan nama lengkap dan file foto
    const siswaData = [
        { name: 'ALIEF REZKY ADITYA', foto: 'Alief-Rezky-Aditya.webp' },
        { name: 'ANANDA ISTNA P.K', foto: 'Ananda-Itsna.webp' },
        { name: 'ANDERSON RAOLO S', foto: 'Anderson.webp' },
        { name: 'ATSAL DZAKI JIYAD R', foto: 'Atsal-Dzaki-Jiyad.webp' },
        { name: 'AZWAR KHAIRUL AZZAM', foto: 'Azwar-Khairul-Azzam.webp' },
        { name: 'DESTIA KEZIA PURBA', foto: 'Destia kezyia.webp' },
        { name: 'EUNIKE PUTRI', foto: 'Eunike Putri.webp' },
        { name: 'FARIS HABIBULLAH', foto: 'Faris Habibullah.webp' },
        { name: 'FATIMAH AZAHRA', foto: 'Fatimah Azahra.webp' },
        { name: 'HABIB KHAIRUL FAZRI', foto: 'Habib Khairul Fajri Nasution.webp' },
        { name: 'JIHAN AULIA', foto: 'Jihan.webp' },
        { name: 'KELVIN HUTAJULU', foto: 'kelvin Hutajulu.webp' },
        { name: 'KHOLIDI NANANG PRATAMA', foto: 'Kholidi Nanang Pratama.webp' },
        { name: 'LIVIO RAFFALINO', foto: 'Livio Rafalino.webp' },
        { name: 'M. IQRAM KESUMA', foto: 'M. Iqram Kusuma.webp' },
        { name: 'MEILANI ARISTA', foto: 'Melani Arista.webp' },
        { name: 'MESYA LARASATI', foto: 'Mesya Larasati.webp' },
        { name: 'NAFISAH ZULFA ISNAINI', foto: 'Nafisa Zulfa Isnaini.webp' },
        { name: 'NAJWA SYAFIRA', foto: 'Najwa Syafira.webp' },
        { name: 'PUTRA NAPITUPULU', foto: 'Putra Napitupulu.webp' },
        { name: 'RENA MARISA BR', foto: 'Rena Marisa.webp' },
        { name: 'SEVTRISON TUA S', foto: 'Sevtrison Tua.webp' },
        { name: 'SRY OKTAVIA BR MANALU', foto: 'Sry Oktavia.webp' },
        { name: 'STEVANIE MARISKA GINTING', foto: 'Setefani mariska.webp' },
        { name: 'STEVEN TIO', foto: 'Steventio.webp' },
        { name: 'ZALFA PUTRI SYABILA', foto: 'Zalfa-Putri-Sabila.webp' },
        { name: 'ZALFA NAZHIFAH', foto: 'Zalfa-Nazifah.webp' },
        { name: 'ZULIAN ALHABSYIE', foto: 'Zulian-Alhabsi.webp' }
    ];
    
    // Perbaikan path: Gunakan './assets/' atau 'assets/' (tanpa slash di depan)
    // Jangan gunakan '/assets/' karena itu akan mencari dari root domain
    const basePath = 'assets/';
    
    anggotaGrid.innerHTML = siswaData.map((siswa, index) => {
        // Path yang benar - tanpa slash di depan
        const fotoPath = `${basePath}${siswa.foto}`;
        
        // Fallback ke RandomUser jika foto tidak ditemukan
        const fallbackPhoto = `https://randomuser.me/api/portraits/${index % 2 === 0 ? 'men' : 'women'}/${10 + (index % 80)}.jpg`;
        
        return `
            <div class="anggota-card-modern">
                <img src="${fotoPath}" 
                     alt="${siswa.name}"
                     loading="lazy"
                     onerror="this.src='${fallbackPhoto}'; this.onerror=null;">
                <h4>${siswa.name}</h4>
                <p>Anggota</p>
            </div>
        `;
    }).join('');
}

// ========== GENERATE KETUA PERIODE dengan Foto dari assets ==========
const leadersTimeline = document.getElementById('leadersTimeline');
if (leadersTimeline) {
    const leadersData = [
        { name: 'AHMAD KURNIAWAN', period: 'First Leaders - Periode 2025/2026', foto: 'ahmad-kurniawan.jpg' },
        { name: 'BUDI SANTOSO', period: 'Periode 2026/2027', foto: 'budi-santoso.jpg' },
        { name: 'CITRA DEWI', period: 'Periode 2027/2028', foto: 'citra-dewi.jpg' },
        { name: 'DIMAS PRATAMA', period: 'Periode 2028/2029', foto: 'dimas-pratama.jpg' },
        { name: 'EKA FITRIANI', period: 'Periode 2029/2030', foto: 'eka-fitriani.jpg' },
        { name: 'FAJAR NUGROHO', period: 'Periode 2030/2031', foto: 'fajar-nugroho.jpg' },
        { name: 'GITA PUSPITA', period: 'Periode 2031/2032', foto: 'gita-puspita.jpg' },
        { name: 'HENDRA GUNAWAN', period: 'Periode 2032/2033', foto: 'hendra-gunawan.jpg' }
    ];
    
    leadersTimeline.innerHTML = leadersData.map(leader => {
        const fotoPath = `assets/siswa/${leader.foto}`;
        const fallbackPhoto = `https://randomuser.me/api/portraits/${leader.name.includes('I') ? 'women' : 'men'}/32.jpg`;
        
        return `
            <div class="leader-card-modern">
                <div class="leader-photo-modern">
                    <img src="${fotoPath}" 
                         alt="${leader.name}"
                         onerror="this.src='${fallbackPhoto}'">
                </div>
                <div class="leader-info-modern">
                    <strong>${leader.name}</strong>
                    <span>${leader.period}</span>
                </div>
            </div>
        `;
    }).join('');
}
    
    // ========== LIGHTBOX FOR GALLERY ==========
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.close');
    
    if (lightbox) {
        document.querySelectorAll('.gallery-item img').forEach(img => {
            img.addEventListener('click', () => {
                lightbox.style.display = 'flex';
                lightboxImg.src = img.src;
            });
        });
        
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                lightbox.style.display = 'none';
            });
        }
        
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) lightbox.style.display = 'none';
        });
    }
    
    // ========== SMOOTH SCROLL ==========
    document.querySelectorAll('.scroll-indicator').forEach(indicator => {
        indicator.addEventListener('click', () => {
            window.scrollTo({
                top: window.innerHeight,
                behavior: 'smooth'
            });
        });
    });
});