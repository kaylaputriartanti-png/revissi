document.addEventListener("DOMContentLoaded", function () {
    
    // ==========================================================================
    // LOGIKA FILTER MENU PORTFOLIO (PILIHAN MENU GANTI GAMBAR)
    // ==========================================================================
    const menuItems = document.querySelectorAll(".portfolio-sidebar ul li");
    const projectItems = document.querySelectorAll(".port-item");

    menuItems.forEach(item => {
        item.addEventListener("click", function () {
            // Pindahkan efek garis menyala (active) ke menu yang diklik saat ini
            menuItems.forEach(menu => menu.classList.remove("active"));
            this.classList.add("active");

            // Ambil nilai kategori tombol yang diklik
            const targetCategory = this.getAttribute("data-target");

            // Proses menyaring visual gambar proyek
            projectItems.forEach(project => {
                if (targetCategory === "all") {
                    project.style.display = "block";
                } else {
                    if (project.classList.contains(targetCategory)) {
                        project.style.display = "block";
                    } else {
                        project.style.display = "none";
                    }
                }
            });
        });
    });

    // ==========================================================================
    // LOGIKA MODAL POPUP (ABOUT ME - READ MORE)
    // ==========================================================================
    const btnReadMore = document.querySelector('.btn-readmore'); // Mengikuti kelas tombol di HTML kamu
    const modalAbout = document.getElementById('extra-content');

    if (btnReadMore && modalAbout) {
        // Cara aman membuat tombol silang (Close) tanpa merusak teks di dalam HTML
        const closeBtn = document.createElement('span');
        closeBtn.className = 'close-btn';
        closeBtn.innerHTML = '&times;';
        modalAbout.appendChild(closeBtn);

        // Menyiapkan kelas dasar modal
        modalAbout.classList.add('modal-overlay');

        // Aksi ketika tombol "Read More" diklik
        btnReadMore.addEventListener('click', function (e) {
            e.preventDefault(); // Mencegah melompat halaman karena tag <a>
            modalAbout.classList.add('show-modal');
            document.body.style.overflow = 'hidden'; // Kunci scroll layar belakang
        });

        // Aksi ketika tombol silang (X) diklik
        closeBtn.addEventListener('click', function () {
            modalAbout.classList.remove('show-modal');
            document.body.style.overflow = 'auto'; // Aktifkan scroll lagi
        });

        // Aksi ketika area hitam di luar kotak diklik juga ikut menutup
        modalAbout.addEventListener('click', function (e) {
            if (e.target === modalAbout) {
                modalAbout.classList.remove('show-modal');
                document.body.style.overflow = 'auto';
            }
        });
    }
});