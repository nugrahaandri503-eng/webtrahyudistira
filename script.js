// Mengambil data dari variabel dataKT di file data.js
const orgNamaEl = document.getElementById('org-nama');
if (orgNamaEl) {
    orgNamaEl.textContent = dataKT.organisasi.nama;
}
document.getElementById('org-slogan').innerHTML = dataKT.organisasi.slogan;
document.getElementById('org-ket').textContent = dataKT.organisasi.keterangan;
document.getElementById('pesan-teks').textContent = dataKT.pesan_solidaritas.teks;

// Bagian ini sudah diubah menggunakan innerHTML agar highlight <b> berfungsi
document.getElementById('tentang-teks').innerHTML = dataKT.tentang;

document.getElementById('visi-teks').textContent = dataKT.arah_gerak.visi;

const misiList = document.getElementById('misi-list');
dataKT.arah_gerak.misi.forEach(misi => {
    const li = document.createElement('li');
    li.textContent = misi;
    misiList.appendChild(li);
});

document.getElementById('link-masukan').href = dataKT.kontak.link_form;
document.getElementById('tahun-copyright').textContent = dataKT.kontak.tahun_copyright;
document.getElementById('footer-nama').textContent = `${dataKT.organisasi.nama} ${dataKT.organisasi.keterangan}`;

// Interaktif Logo 3D
const logoContainer = document.querySelector('.logo-container');
const logoImg = document.querySelector('.hero-image-logo');

if (logoContainer && logoImg) {
    logoContainer.addEventListener('mousemove', (e) => {
        logoImg.style.transition = 'none';
        const rect = logoContainer.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -20;
        const rotateY = ((x - centerX) / centerX) * 20;
        logoImg.style.transform = `perspective(1000px) scale(1.1) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        logoImg.style.filter = `drop-shadow(${rotateY}px ${-rotateX}px 25px rgba(212, 175, 55, 0.8)) brightness(1.15)`;
    });

    logoContainer.addEventListener('mouseleave', () => {
        logoImg.style.transition = 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1), filter 0.6s ease';
        logoImg.style.transform = `perspective(1000px) scale(1) rotateX(0deg) rotateY(0deg)`;
        logoImg.style.filter = `drop-shadow(0 10px 15px rgba(212, 175, 55, 0.2))`;
        logoContainer.classList.add('kling-active');
        setTimeout(() => { logoContainer.classList.remove('kling-active'); }, 600);
    });

    window.addEventListener('deviceorientation', (event) => {
        let beta = event.beta;
        let gamma = event.gamma;
        if (beta === null || gamma === null) return;
        if (beta > 40) beta = 40; if (beta < -40) beta = -40;
        if (gamma > 40) gamma = 40; if (gamma < -40) gamma = -40;
        const rotateX = beta * 0.4;
        const rotateY = gamma * 0.4;
        if (Math.abs(gamma) > 15 || Math.abs(beta) > 15) {
            logoContainer.classList.add('kling-active');
        } else {
            setTimeout(() => { logoContainer.classList.remove('kling-active'); }, 500);
        }
        logoImg.style.transition = 'transform 0.1s ease-out, filter 0.1s ease-out';
        logoImg.style.transform = `perspective(1000px) scale(1.05) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        logoImg.style.filter = `drop-shadow(${rotateY}px ${-rotateX}px 20px rgba(212, 175, 55, 0.7)) brightness(1.1)`;
    });
}

// Animasi Scroll (Smooth Reveal & Auto-Repeat)
function reveal() {
    var reveals = document.querySelectorAll(".reveal");
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 30; // Koordinat jarak elemen memicu animasi

        // Jika elemen masuk ke dalam area layar (Munculkan animasi)
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        } 
        // JIKA ELEMEN KELUAR DARI LAYAR (Reset animasi agar bisa diulang)
        else {
            reveals[i].classList.remove("active");
        }
    }
}
window.addEventListener("scroll", reveal);
reveal();
