   // ------------------- DATA SOAL EDUKATIF (10 soal) tentang sampah & lingkungan -------------------
    const quizData = [
        {
            question: "Botol plastik bekas minuman termasuk jenis sampah apa?",
            options: ["Sampah Organik", "Sampah Anorganik", "Limbah B3", "Sampah Residu Medis"],
            correct: 1,
            explanation: "✅ Benar! Botol plastik adalah sampah anorganik yang sulit terurai. Sebaiknya didaur ulang atau dijadikan ecobrick."
        },
        {
            question: "Berapa lama rata-rata sampah styrofoam dapat terurai di alam?",
            options: ["5-10 tahun", "50 tahun", "500 tahun", "Tidak pernah terurai sempurna"],
            correct: 2,
            explanation: "Styrofoam butuh sekitar 500 tahun untuk terurai, bahkan bisa meninggalkan mikroplastik. Hindari penggunaan styrofoam!"
        },
        {
            question: "Manakah yang termasuk limbah B3 (Berbahaya Beracun) yang tidak boleh dibuang sembarangan?",
            options: ["Kulit pisang", "Baterai bekas", "Kertas koran", "Botol kaca"],
            correct: 1,
            explanation: "Baterai bekas mengandung merkuri & logam berat, termasuk limbah B3. Kumpulkan di dropbox khusus."
        },
        {
            question: "Apa yang dimaksud dengan konsep 3R dalam pengelolaan sampah?",
            options: ["Reduce, Reuse, Recycle", "Rethink, Return, Rebuild", "Rot, Recycle, Repair", "Reduce, Remove, Replant"],
            correct: 0,
            explanation: "Reduce (mengurangi), Reuse (gunakan kembali), Recycle (daur ulang) adalah kunci bijak kelola sampah."
        },
        {
            question: "Sampah organik seperti sisa sayuran paling baik diolah menjadi...",
            options: ["Kompos", "Ecobrick", "Kerajinan tangan", "Pembakaran terbuka"],
            correct: 0,
            explanation: "Sampah organik dapat dijadikan kompos yang menyuburkan tanah. Hindari membuang bersama sampah plastik."
        },
        {
            question: "Manakah yang bukan termasuk sampah daur ulang yang bernilai ekonomi?",
            options: ["Kaleng minuman", "Kardus bekas", "Popok bayi sekali pakai", "Botol kaca"],
            correct: 2,
            explanation: "Popok bayi tidak dapat didaur ulang dan termasuk sampah residu. Kaleng, kardus, dan kaca memiliki nilai jual."
        },
        {
            question: "Apa dampak utama dari sampah plastik yang masuk ke laut?",
            options: ["Menyuburkan terumbu karang", "Mencemari biota laut & mikroplastik masuk rantai makanan", "Mengurangi kadar garam laut", "Membantu produksi oksigen"],
            correct: 1,
            explanation: "Plastik laut membahayakan hewan laut dan terurai menjadi mikroplastik yang akhirnya dikonsumsi manusia."
        },
        {
            question: "Cara terbaik mengurangi sampah plastik saat berbelanja adalah...",
            options: ["Menggunakan kantong plastik baru setiap kali", "Membawa tas belanja sendiri (eco bag)", "Membeli produk dengan banyak bungkus", "Membakar sampah plastik"],
            correct: 1,
            explanation: "Membawa tas belanja sendiri mengurangi sampah plastik secara signifikan. Keren dan ramah lingkungan!"
        },
        {
            question: "Sampah elektronik (handphone rusak, charger bekas) sebaiknya...",
            options: ["Dibuang ke tong sampah biasa", "Dijual ke pengepul atau didaur ulang di fasilitas e-waste", "Ditanam di tanah", "Dibakar bersama sampah rumah"],
            correct: 1,
            explanation: "E-waste mengandung logam berharga tapi juga beracun. Serahkan ke pengelola khusus e-waste."
        },
        {
            question: "Apa keuntungan memilah sampah dari rumah?",
            options: ["Mempercepat proses di TPA", "Meningkatkan nilai daur ulang & mengurangi polusi", "Membuat sampah lebih banyak", "Tidak ada manfaat"],
            correct: 1,
            explanation: "Memilah sampah meningkatkan efisiensi daur ulang, mengurangi volume sampah ke TPA, dan menekan emisi gas rumah kaca."
        }
    ];

    let currentQuizState = {
        started: false,
        currentIndex: 0,
        score: 0,
        answers: [],
        quizCompleted: false,
        selectedOptionIndex: null,
        feedbackGiven: false
    };

    const quizArea = document.getElementById('quizArea');

    // Fungsi render soal
    function renderQuestion() {
        if (!currentQuizState.started || currentQuizState.quizCompleted) return;
        const qData = quizData[currentQuizState.currentIndex];
        const progressPercent = ((currentQuizState.currentIndex) / quizData.length) * 100;

        let optionsHtml = '';
        qData.options.forEach((opt, idx) => {
            const prefix = String.fromCharCode(65+idx); // A, B, C, D
            optionsHtml += `
                <div class="option-btn" data-opt-index="${idx}">
                    <div class="option-prefix">${prefix}</div>
                    <div>${opt}</div>
                </div>
            `;
        });

        const html = `
            <div class="d-flex justify-content-between align-items-center mb-3 flex-wrap">
                <div><span class="badge bg-success fs-6"><i class="fas fa-question-circle"></i> Pertanyaan ${currentQuizState.currentIndex+1}/${quizData.length}</span></div>
                <div class="score-badge"><i class="fas fa-star"></i> Skor: ${currentQuizState.score}</div>
            </div>
            <div class="progress-bar-custom mb-4">
                <div class="progress-fill" style="width: ${progressPercent}%;"></div>
            </div>
            <div class="question-card">
                <h4 class="fw-bold mb-4">${qData.question}</h4>
                <div id="optionsContainer">
                    ${optionsHtml}
                </div>
                <div id="feedbackArea" class="mt-3"></div>
                <div class="text-end mt-4" id="nextButtonContainer"></div>
            </div>
        `;
        quizArea.innerHTML = html;

        // Attach event ke option
        document.querySelectorAll('.option-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                if (currentQuizState.feedbackGiven) return;
                const selectedIdx = parseInt(btn.getAttribute('data-opt-index'));
                handleAnswer(selectedIdx);
            });
        });
    }

    function handleAnswer(selectedIdx) {
        const currentQ = quizData[currentQuizState.currentIndex];
        const isCorrect = (selectedIdx === currentQ.correct);
        let feedbackHtml = '';
        let pointEarned = 0;

        if (isCorrect) {
            pointEarned = 10;
            currentQuizState.score += pointEarned;
            feedbackHtml = `
                <div class="correct-feedback">
                    <i class="fas fa-check-circle text-success fa-lg me-2"></i>
                    <strong>Jawaban Benar! +${pointEarned} poin</strong><br>
                    ${currentQ.explanation}
                </div>
            `;
        } else {
            const correctAnswerLetter = String.fromCharCode(65 + currentQ.correct);
            const correctAnswerText = currentQ.options[currentQ.correct];
            feedbackHtml = `
                <div class="wrong-feedback">
                    <i class="fas fa-times-circle text-danger fa-lg me-2"></i>
                    <strong>Jawaban kurang tepat.</strong> Jawaban yang benar: ${correctAnswerLetter}. ${correctAnswerText}<br>
                    <span class="small">📘 Edukasi: ${currentQ.explanation}</span>
                </div>
            `;
        }

        // Simpan jawaban
        currentQuizState.answers.push({
            question: currentQ.question,
            selected: selectedIdx,
            correct: currentQ.correct,
            isCorrect: isCorrect
        });
        currentQuizState.feedbackGiven = true;
        currentQuizState.selectedOptionIndex = selectedIdx;

        const feedbackDiv = document.getElementById('feedbackArea');
        feedbackDiv.innerHTML = feedbackHtml;

        // Ubah warna option yang dipilih & tandai jawaban benar/salah (opsional)
        const allOptions = document.querySelectorAll('.option-btn');
        allOptions.forEach((opt, idx) => {
            opt.style.pointerEvents = 'none';
            opt.classList.add('disabled-opt');
            if (idx === currentQ.correct) {
                opt.style.borderColor = '#4caf50';
                opt.style.backgroundColor = '#e0f2e9';
            }
            if (idx === selectedIdx && idx !== currentQ.correct) {
                opt.style.borderColor = '#f44336';
                opt.style.backgroundColor = '#ffefef';
            }
        });

        // Tampilkan tombol next atau finish
        const nextContainer = document.getElementById('nextButtonContainer');
        if (currentQuizState.currentIndex + 1 < quizData.length) {
            nextContainer.innerHTML = `<button id="nextQuestionBtn" class="next-btn"><i class="fas fa-arrow-right me-2"></i> Soal Selanjutnya</button>`;
            document.getElementById('nextQuestionBtn').addEventListener('click', () => {
                moveToNextQuestion();
            });
        } else {
            nextContainer.innerHTML = `<button id="finishQuizBtn" class="next-btn" style="background:#2e7d32;"><i class="fas fa-flag-checkered me-2"></i> Selesai & Lihat Hasil</button>`;
            document.getElementById('finishQuizBtn').addEventListener('click', () => {
                finishQuiz();
            });
        }
    }

    function moveToNextQuestion() {
        currentQuizState.currentIndex++;
        currentQuizState.feedbackGiven = false;
        currentQuizState.selectedOptionIndex = null;
        renderQuestion();
    }

    function finishQuiz() {
        currentQuizState.quizCompleted = true;
        const totalScore = currentQuizState.score;
        const maxScore = quizData.length * 10;
        const percentage = (totalScore / maxScore) * 100;
        let message = "";
        let medalIcon = "";
        if (percentage >= 80) {
            message = "Luar biasa! Kamu benar-benar pahlawan lingkungan! 🌟 Pertahankan kebiasaan baikmu.";
            medalIcon = "🏆🥇";
        } else if (percentage >= 60) {
            message = "Bagus! Pengetahuanmu sudah baik, pelajari lagi soal sampah B3 & daur ulang yuk! 💚";
            medalIcon = "🎖️🌱";
        } else {
            message = "Semangat! Mulai belajar klasifikasi sampah dari sekarang, tonton video edukasi dan coba lagi! 💪♻️";
            medalIcon = "📘🌍";
        }

        const resultHtml = `
            <div class="text-center py-4">
                <i class="fas fa-recycle fa-5x text-success mb-3"></i>
                <h2 class="fw-bold">Quiz Selesai!</h2>
                <div class="display-4 fw-bold text-success">${currentQuizState.score} / ${maxScore}</div>
                <p class="lead mt-3">${medalIcon} ${message}</p>
                <div class="alert alert-info mt-3 rounded-4">
                    <i class="fas fa-lightbulb"></i> Kamu menjawab ${currentQuizState.answers.filter(a=>a.isCorrect).length} dari ${quizData.length} soal dengan benar.
                </div>
                <div class="mt-4 d-flex flex-wrap gap-3 justify-content-center">
                    <button id="restartQuizBtn" class="btn restart-btn text-white px-4"><i class="fas fa-redo-alt"></i> Main Lagi</button>
                    <a href="#" class="btn btn-outline-success px-4 rounded-pill"><i class="fas fa-share-alt"></i> Bagikan Skor</a>
                </div>
                <div class="row mt-5">
                    <div class="col-12 text-start bg-light p-3 rounded-4">
                        <strong>💡 Rekomendasi untukmu:</strong><br>
                        ${percentage < 70 ? 'Coba pelajari ulang materi klasifikasi sampah dan kunjungi halaman Video Edukasi.' : 'Hebat! Ajak teman-temanmu mengikuti quiz ini dan sebarkan gerakan peduli sampah!'}
                    </div>
                </div>
            </div>
        `;
        quizArea.innerHTML = resultHtml;
        document.getElementById('restartQuizBtn')?.addEventListener('click', () => resetAndStartQuiz());
    }

    function resetAndStartQuiz() {
        currentQuizState = {
            started: true,
            currentIndex: 0,
            score: 0,
            answers: [],
            quizCompleted: false,
            selectedOptionIndex: null,
            feedbackGiven: false
        };
        renderQuestion();
    }

    function startQuiz() {
        currentQuizState.started = true;
        currentQuizState.currentIndex = 0;
        currentQuizState.score = 0;
        currentQuizState.answers = [];
        currentQuizState.quizCompleted = false;
        currentQuizState.feedbackGiven = false;
        renderQuestion();
    }

    // Event listener awal
    document.addEventListener('click', (e) => {
        if (e.target.id === 'startQuizBtn') {
            startQuiz();
        }
    });

    // Jika elemen start belum ada (karena dynamic?), handler awal
    // untuk tombol start yang ada di awal
    const startBtn = document.getElementById('startQuizBtn');
    if (startBtn) {
        startBtn.addEventListener('click', startQuiz);
    }

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const nav = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            nav.style.background = '#fffffffa';
            nav.style.boxShadow = '0 8px 25px rgba(0,0,0,0.08)';
        } else {
            nav.style.background = '#ffffffdd';
            nav.style.boxShadow = '0 4px 20px rgba(0, 32, 0, 0.05)';
        }
    });

    // Bonus: efek suara interaksi tidak perlu, tapi tetap interaktif dan edukatif.
    console.log("EduQuiz Game siap - ayo belajar pilah sampah!");
