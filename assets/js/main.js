// Interaktif klasifikasi sampah (memilih jenis)
    const wasteTypes = document.querySelectorAll('.waste-type');
    const infoPanel = document.getElementById('infoClassification');

    const wasteData = {
        organik: {
            icon: '<i class="fas fa-apple-alt" style="font-size: 4rem; color:#4c8a3a;"></i>',
            title: 'Sampah Organik 🌱',
            desc: 'Sampah yang mudah terurai secara alami (biodegradable). Contoh: sisa sayur, buah, kulit pisang, ampas kopi, daun kering. Manfaat: dijadikan kompos atau eco-enzyme. Jangan campur dengan plastik!',
            tips: 'Komposter takakura atau lubang biopori.'
        },
        anorganik: {
            icon: '<i class="fas fa-plastic" style="font-size: 4rem; color:#e67e22;"></i>',
            title: 'Sampah Anorganik (Non-organik) 🥤',
            desc: 'Sampah yang sulit terurai seperti plastik, styrofoam, kemasan snack, botol plastik. Solusi: Reduce, Reuse, Recycle. Bersihkan sebelum disetorkan ke bank sampah.',
            tips: 'Pisahkan berdasarkan kode resin (♻️1-7).'
        },
        b3: {
            icon: '<i class="fas fa-biohazard" style="font-size: 4rem; color:#c0392b;"></i>',
            title: 'Limbah B3 & Elektronik ⚠️',
            desc: 'Limbah Bahan Berbahaya Beracun: baterai bekas, lampu neon, cat, oli bekas, ponsel rusak. JANGAN dibuang ke TPA biasa! harus dikelola oleh pihak berizin.',
            tips: 'Kumpulkan dan serahkan ke dropbox B3 atau event pengelolaan limbah elektronik.'
        },
        daurulang: {
            icon: '<i class="fas fa-recycle" style="font-size: 4rem; color:#2980b9;"></i>',
            title: 'Residu / Daur Ulang ♻️',
            desc: 'Kertas, kardus, kaca, aluminium, kaleng minuman. Bisa didaur ulang berkali-kali. Pastikan bersih dari sisa makanan.',
            tips: 'Lipat kardus agar hemat tempat, pisahkan dari sampah basah.'
        }
    };

    function updateClassification(type) {
        const data = wasteData[type];
        if(data) {
            infoPanel.innerHTML = `
                <div class="row align-items-center">
                    <div class="col-md-3 text-center mb-3 mb-md-0">
                        ${data.icon}
                    </div>
                    <div class="col-md-9">
                        <h4 class="fw-bold">${data.title}</h4>
                        <p>${data.desc}</p>
                        <div class="mt-2"><span class="badge bg-info text-dark"><i class="fas fa-check-circle"></i> ${data.tips}</span></div>
                    </div>
                </div>
            `;
        }
    }

    // Set default active organik
    wasteTypes.forEach(btn => {
        btn.addEventListener('click', function() {
            wasteTypes.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const wasteType = this.getAttribute('data-type');
            updateClassification(wasteType);
        });
    });

    // Tombol statistik (alert interaktif)
    const statsBtn = document.getElementById('moreStatsBtn');
    if(statsBtn) {
        statsBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert("📊 Data : 60% sampah Indonesia belum terkelola dengan baik. Dengan klasifikasi yg tepat, potensi daur ulang meningkat hingga 85%! Mari mulai dari diri sendiri.");
        });
    }

    // Join now alert untuk aksi
    const joinBtn = document.getElementById('joinNowBtn');
    if(joinBtn) {
        joinBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert("🎉 Hore! Kamu bergabung dalam gerakan #PilahSampahChallenge. Cek email untuk panduan seru. Yuk jadi agen perubahan!");
        });
    }

    // small tambahan efek hover smooth navbar
    window.addEventListener('scroll', function() {
        const nav = document.querySelector('.navbar');
        if(window.scrollY > 50) {
            nav.style.background = '#fffffffa';
            nav.style.boxShadow = '0 8px 25px rgba(0,0,0,0.08)';
        } else {
            nav.style.background = '#ffffffdd';
            nav.style.boxShadow = '0 4px 20px rgba(0, 32, 0, 0.05)';
        }
    });

    // Inisialisasi konten awal (organik)
    updateClassification('organik');
