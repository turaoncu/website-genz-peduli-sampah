    // Data mapping video (videoId, judul sebenarnya sudah ada di card)
    // Fungsi untuk memutar video di modal berdasarkan video id YouTube
    const videoModal = new bootstrap.Modal(document.getElementById('videoModal'));
    const videoContainer = document.getElementById('videoContainer');
    let currentIframe = null;

    function playVideo(videoId, videoTitle) {
        // Bersihkan container
        videoContainer.innerHTML = '';
        // Buat iframe YouTube dengan parameter autoplay=1 & rel=0
        const iframe = document.createElement('iframe');
        iframe.setAttribute('src', `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`);
        iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
        iframe.setAttribute('allowfullscreen', true);
        iframe.style.width = '100%';
        iframe.style.height = '100%';
        iframe.style.position = 'absolute';
        iframe.style.top = '0';
        iframe.style.left = '0';
        iframe.style.border = 'none';
        videoContainer.appendChild(iframe);

        // Update modal title
        document.getElementById('videoModalLabel').innerHTML = `<i class="fas fa-film me-2"></i> ${videoTitle}`;
        videoModal.show();
    }

    // Ketika modal ditutup, hapus iframe (stop video)
    document.getElementById('videoModal').addEventListener('hidden.bs.modal', function () {
        videoContainer.innerHTML = '';
    });

    // Pasang event listener pada setiap video card
    const videoCards = document.querySelectorAll('.video-card');
    videoCards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Ambil data dari atribut custom
            const videoId = this.getAttribute('data-video-id');
            const videoTitle = this.getAttribute('data-video-title');
            if(videoId && videoTitle) {
                playVideo(videoId, videoTitle);
            } else {
                // fallback jika tidak ada (opsional)
                alert("Video sedang dalam persiapan. Tonton playlist kami segera!");
            }
        });
    });

    // Smooth scroll untuk tombol "Mulai Nonton"
    document.querySelector('a[href="#videoList"]').addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector('#videoList').scrollIntoView({ behavior: 'smooth' });
    });

    // Tombol quiz redirect (contoh interaksi)
    const quizBtn = document.getElementById('quizRedirectBtn');
    if(quizBtn) {
        quizBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert("🎯 Halaman Quiz akan segera hadir! Sekarang coba jawab: Apa langkah pertama memilah sampah? 1) Sediakan 2 tong sampah. Yuk cari tahu lebih dalam!");
        });
    }

    // Navbar scroll effect (sama dengan home)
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

    // fallback image youtube jika thumbnail gagal (tapi mayoritas berhasil)
    const thumbImgs = document.querySelectorAll('.thumbnail-img');
    thumbImgs.forEach(img => {
        img.addEventListener('error', function() {
            this.src = 'https://placehold.co/600x400/2e7d32/white?text=Video+Edukasi';
        });
    });

    // Menambahkan efek tooltip bootstrap bisa diaktifkan (tidak wajib)
    console.log("Halaman video edukasi siap - 6 video keren tentang sampah!");
