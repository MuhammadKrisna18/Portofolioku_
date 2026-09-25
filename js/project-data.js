export const projectsData = {
    'siakad-pro': {
        title: 'SIAKAD Pro',
        type: 'Fullstack Application',
        status: 'Repositori Publik',
        shortDescription: 'SIAKAD Pro adalah sistem cerdas untuk membantu kampus mengurus semua kegiatan akademik. Aplikasi ini menghubungkan admin, dosen, dan mahasiswa dalam satu tempat untuk mengatur jadwal, KRS, hingga absensi dengan mudah.',
        badges: ['Go 1.26', 'Fiber v2', 'SvelteKit', 'PostgreSQL', 'Redis 7', 'Docker'],
        aspectRatio: '16-9',
        images: [],
        githubUrl: 'https://github.com/MuhammadKrisna18/MiniClassroom',
        repoInfo: '<strong>Struktur Proyek:</strong> Kode program ditata dengan sangat rapi dan dipisah berdasarkan fiturnya agar mudah dikembangkan di masa depan.',
        architectureHighlights: '<ul><li><strong>Teknologi Cepat & Handal:</strong> Dibangun menggunakan bahasa pemrograman Go (Golang) agar aplikasi tidak lemot meski diakses ribuan mahasiswa secara bersamaan.</li><li><strong>Penyimpanan Aman:</strong> Menggunakan database PostgreSQL yang tangguh dan memori sementara (Redis) agar pemuatan data jauh lebih cepat.</li><li><strong>Tampilan Modern:</strong> Antarmuka aplikasi dibuat menggunakan SvelteKit, memastikan navigasi antar halaman terasa sangat mulus layaknya menggunakan aplikasi di HP.</li><li><strong>Keamanan Ketat:</strong> Dilengkapi dengan sistem login yang aman dan dokumentasi sistem yang tertata rapi.</li></ul>',
        featureHighlights: '<ul><li><strong>Hak Akses Berbeda:</strong> Tampilan dan menu yang disesuaikan khusus untuk Admin, Dosen, dan Mahasiswa agar fokus pada tugas mereka masing-masing.</li><li><strong>Jadwal Anti-Bentrok:</strong> Sistem pintar yang otomatis mendeteksi dan mencegah jadwal kelas atau ruangan yang saling bertabrakan saat penyusunan jadwal kelas.</li><li><strong>Absensi Mudah:</strong> Dosen bisa mengabsen secara massal, atau mahasiswa bisa absen mandiri menggunakan kode unik langsung dari perangkat mereka.</li><li><strong>Pemantauan Otomatis:</strong> Sistem yang otomatis mencatat dan melaporkan jika ada bagian aplikasi yang memuat terlalu lambat.</li></ul>',
        content: `
            <h3>Gambaran Umum</h3>
            <p>SIAKAD Pro adalah Sistem Informasi Akademik (SIAKAD) berbasis web yang dirancang untuk mengelola seluruh proses akademik di lingkungan perguruan tinggi. Sistem ini menangani manajemen pengguna multi-role (Admin, Dosen, dan Mahasiswa), pengelolaan mata kuliah, kelas, semester, periode akademik, hingga pencatatan absensi perkuliahan. Nama modul Go-nya adalah <code>siakad-pro</code> dan dikembangkan menggunakan pendekatan fullstack dengan backend REST API berbasis Go serta frontend SPA berbasis SvelteKit.</p>

            <h3>Arsitektur</h3>
            <p>Arsitektur backend SIAKAD Pro mengadopsi pola <strong>Modular Monolith</strong> dengan prinsip <strong>Clean Architecture</strong>. Seluruh kode backend berada dalam satu binary Go tunggal, namun diorganisasi secara modular di bawah direktori <code>internal/modules/</code>. Setiap modul (auth, matakuliah, programstudi, kelas, semester, periode) memiliki struktur internal identik: <strong>Domain</strong>, <strong>Repository</strong>, <strong>Service</strong>, dan <strong>Delivery/HTTP</strong>. Modul-modul dihubungkan melalui <em>manual dependency injection</em> tanpa framework DI.</p>
            <p>Selain modul domain, terdapat layer <strong>Shared</strong> untuk komponen lintas-modul (database, cache, apperrors, response) dan layer <strong>Middleware</strong> (JWT guard, performance logger). Arsitektur mendukung <strong>graceful shutdown</strong> (max 10 detik).</p>
            <p>Frontend dibangun sebagai aplikasi terpisah menggunakan <strong>SvelteKit</strong> (SPA) dengan struktur file-system routing, API client wrappers, Svelte stores untuk state, dan komponen reusable yang berkomunikasi ke REST API <code>/api/v1</code>.</p>

            <h3>Tech Stack</h3>
            <ul>
                <li><strong>Backend:</strong> Go 1.26, GoFiber v2, GORM, PostgreSQL (Docker), Redis 7 (Docker), JWT (golang-jwt/v5), bcrypt, Validator, Godotenv, Swagger.</li>
                <li><strong>Frontend:</strong> SvelteKit (v2.63), Svelte 5, TypeScript 6, Vite 8, ESLint, Prettier, NPM.</li>
            </ul>

            <h3>Fitur-Fitur</h3>
            <ul>
                <li><strong>Autentikasi & Manajemen Pengguna:</strong> Multi-role (Admin, Dosen, Mahasiswa) dilindungi JWT. Pengaturan profil, upload foto (static file), pengajuan perubahan email (butuh persetujuan admin).</li>
                <li><strong>Manajemen Program Studi:</strong> Pengelolaan data pondasi pengelompokan mata kuliah, kelas, dosen, dan mahasiswa dengan fitur otomatisasi seeding.</li>
                <li><strong>Manajemen Mata Kuliah & Sistem Pengajuan:</strong> Alur persetujuan pengajuan pengampu mata kuliah oleh dosen kepada admin. Tersedia mekanisme <em>offering</em> kepada dosen.</li>
                <li><strong>Manajemen Kelas & KRS:</strong> Validasi ketat konflik jadwal untuk pengajuan kelas oleh dosen. Mahasiswa dapat mengisi KRS dengan sistem validasi anti-bentrok waktu dan mata kuliah duplikat.</li>
                <li><strong>Manajemen Pertemuan & Absensi:</strong> Fitur memulai kelas menghasilkan kode absensi otomatis (alpa default). Dosen bisa update status secara massal, atau mahasiswa melakukan <em>self-submit</em> kehadiran menggunakan kode absen. Terdapat rekap kehadiran matriks lengkap.</li>
                <li><strong>Manajemen Semester & Kurikulum:</strong> Dukungan 8 semester, kustomisasi SKS, dan assignment mata kuliah (wajib/pilihan) untuk membentuk kurikulum.</li>
                <li><strong>Manajemen Periode Akademik:</strong> Sistem memastikan hanya <strong>satu periode aktif</strong> dalam satu waktu yang menjadi pusat referensi operasional.</li>
                <li><strong>Observabilitas:</strong> <em>Performance Logger</em> mencatat latency request (FAST, MODERATE, SLOW) dengan standardisasi format respon JSON.</li>
            </ul>
        `
    },
    'k-social': {
        title: 'K-Social 1.2',
        type: 'Aplikasi Fullstack',
        status: 'Repositori Publik',
        shortDescription: 'K-Social 1.2 adalah aplikasi media sosial kekinian layaknya Twitter atau Facebook. Pengguna bisa membuat postingan, saling berkomentar, hingga mengobrol secara langsung (chatting) secara real-time.',
        badges: ['SvelteKit', 'Svelte 5', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'TailwindCSS 4'],
        aspectRatio: '16-9',
        images: [
            '/Section Project/Kscocial/Screenshot 2026-09-17 001257.png',
            '/Section Project/Kscocial/Screenshot 2026-09-17 001312.png',
            '/Section Project/Kscocial/Screenshot 2026-09-17 001321.png',
            '/Section Project/Kscocial/Screenshot 2026-09-17 001328.png',
            '/Section Project/Kscocial/Screenshot 2026-09-17 001338.png',
            '/Section Project/Kscocial/Screenshot 2026-09-17 001349.png'
        ],
        liveUrl: 'https://ksocial-phi.vercel.app/login',
        githubUrl: 'https://github.com/MuhammadKrisna18/ksocial2.0',
        repoInfo: '<strong>Struktur Proyek:</strong> Dibangun dengan struktur yang terpisah antara bagian depan (tampilan) dan belakang (server) agar perawatan aplikasi jauh lebih mudah.',
        architectureHighlights: '<ul><li><strong>Fondasi Kokoh:</strong> Dibangun dengan standar industri sehingga aplikasi bisa terus ditambah fitur baru tanpa membuat sistem menjadi berantakan.</li><li><strong>Teknologi Terkini:</strong> Menggunakan SvelteKit dan TailwindCSS untuk memberikan desain yang cantik, ringan, dan animasi yang mulus.</li><li><strong>Keamanan Data:</strong> Kata sandi pengguna diacak dengan sistem keamanan tingkat tinggi, dan akses privasi dibatasi secara ketat.</li><li><strong>Sistem Terstruktur:</strong> Cara aplikasi memproses data dibuat sangat efisien, sehingga tetap cepat meskipun banyak pengguna yang sedang online bersamaan.</li></ul>',
        featureHighlights: '<ul><li><strong>Beranda Interaktif:</strong> Pengguna bisa melihat postingan terbaru, memberikan &quot;like&quot;, membalas komentar panjang, dan menyimpan postingan favorit.</li><li><strong>Sistem Pertemanan:</strong> Mendukung fitur &quot;Follow&quot; seperti Instagram, lengkap dengan opsi menjadikan akun publik atau privat.</li><li><strong>Chat Real-time:</strong> Pengguna bisa saling mengirim pesan pribadi secara instan, berdampingan dengan sistem notifikasi saat ada interaksi baru.</li><li><strong>Profil Kustom:</strong> Pengguna bisa memotong (crop) dan mengedit foto profil langsung dari dalam aplikasi, serta mencari teman dengan fitur pencarian cerdas.</li></ul>',
        content: `
            <h3>Gambaran Umum</h3>
            <p>K-Social 1.2 adalah aplikasi media sosial fullstack yang dibangun menggunakan <strong>SvelteKit</strong> sebagai framework utama dengan <strong>Svelte 5</strong> untuk frontend dan <strong>TypeScript</strong> di seluruh stack. Database menggunakan <strong>PostgreSQL</strong> via <strong>Drizzle ORM</strong>.</p>
            <p><strong>Akses Sistem:</strong> Sistem dapat diakses dan diuji coba secara langsung melalui tautan <a href="https://ksocial-phi.vercel.app/login" target="_blank" rel="noopener noreferrer" class="modal-inline-link">https://ksocial-phi.vercel.app/login</a>.</p>
            
            <h3>Arsitektur & Pendekatan</h3>
            <p>Proyek ini mengadopsi <strong>Clean Architecture</strong> yang dikombinasikan dengan <strong>Domain-Driven Design (DDD)</strong>, membagi kode ke dalam empat layer: <em>Domain</em>, <em>Application</em>, <em>Infrastructure</em>, dan <em>Presentation</em>. Backend mengimplementasikan struktur <em>Use Case</em> yang dikelola oleh Dependency Injection Container kustom, serta sistem <em>Domain Event Dispatcher</em> pub-sub untuk notifikasi asinkron.</p>

            <h3>Tech Stack</h3>
            <ul>
                <li><strong>Core & Frontend:</strong> SvelteKit, Svelte 5, TypeScript, TailwindCSS 4, CropperJS.</li>
                <li><strong>Backend & Database:</strong> PostgreSQL, Drizzle ORM (postgres.js), JWT, bcryptjs, Server-Sent Events (SSE).</li>
            </ul>

            <h3>Fitur Utama</h3>
            <ul>
                <li>Sistem posting multimedia, like, komentar bersarang (<em>tree structure</em>), dan penyimpanan bookmark.</li>
                <li>Sistem Friendship/Follow mode publik dan privat (<em>Rich Domain Model</em>).</li>
                <li>Messaging <em>real-time</em> (SSE) dengan kontrol privasi ketat.</li>
                <li>Sistem Notifikasi berbasis event-driven.</li>
                <li>Manajemen profil ekstensif, fitur crop gambar, <em>fuzzy matching search</em>, dan Dashboard Admin (RBAC).</li>
            </ul>
        `
    },
    'candipuroai': {
        title: 'CandipuroAI',
        type: 'Asisten Berbasis AI',
        status: 'Repositori Publik',
        shortDescription: 'CandipuroAI adalah asisten pintar berbasis kecerdasan buatan (seperti ChatGPT) yang bisa memahami berbagai bahasa. Aplikasi ini dirancang agar sangat responsif, cerdas, dan menyimpan riwayat obrolan Anda dengan aman.',
        badges: ['Next.js 15', 'React 19', 'Tailwind CSS', 'Genkit & OpenAI', 'Firebase'],
        aspectRatio: '16-9',
        images: [
            '/Section Project/candipuroai/1.png',
            '/Section Project/candipuroai/2.png'
        ],
        liveUrl: 'https://candipuroai.vercel.app/',
        githubUrl: 'https://github.com/MuhammadKrisna18/candipiroai',
        repoInfo: '<strong>Struktur Proyek:</strong> Dikembangkan menggunakan alat modern dari Google dan komunitas open-source untuk memastikan pengalaman interaksi AI yang mulus.',
        architectureHighlights: '<ul><li><strong>Dua Otak AI:</strong> Menggabungkan kepintaran teknologi OpenAI (pembuat ChatGPT) dan Google AI dalam satu aplikasi untuk memberikan jawaban terbaik dan paling akurat.</li><li><strong>Penyimpanan Cloud:</strong> Riwayat percakapan Anda disimpan secara otomatis di internet. Anda bisa lanjut mengobrol dari HP maupun laptop lain tanpa kehilangan data.</li><li><strong>Tampilan Super Cepat:</strong> Dibangun dengan teknologi Next.js terbaru, menjadikan website ini memuat halaman nyaris tanpa waktu &quot;loading&quot;.</li><li><strong>Membaca Kode & Rumus:</strong> Layar obrolan mampu menampilkan blok kode pemrograman dengan rapi (bisa disalin) dan juga merender rumus matematika yang rumit.</li></ul>',
        featureHighlights: '<ul><li><strong>Deteksi Otomatis:</strong> AI secara otomatis tahu apakah Anda sedang bertanya soal coding, matematika, atau sekadar mengobrol santai, lengkap dengan label topik yang muncul di layar.</li><li><strong>Manajemen Obrolan:</strong> Anda bisa menyematkan (pin) percakapan-percakapan penting agar posisinya selalu di atas dan mudah ditemukan.</li><li><strong>Bisa Coba Langsung:</strong> Tersedia &quot;Mode Tamu&quot; di mana Anda bisa langsung menjajal mengobrol dengan AI tanpa harus repot mendaftar akun.</li><li><strong>Sistem Anti-Gagal:</strong> Jika server AI sedang sibuk atau penuh, sistem akan otomatis mencoba memuat ulang secara diam-diam sehingga Anda tetap mendapat jawaban.</li></ul>',
        content: `
            <h3>Arsitektur Sistem</h3>
            <p>CandipuroAI adalah Single Page Application (SPA) modern yang dibangun di atas <strong>Next.js 15 (App Router)</strong>. Sistem mengikuti pola client-server terpisah: rendering UI melalui React Client Components ("use client"), dan proxy AI eksternal melalui API Route di <code>/api/chat</code>. Aplikasi merender satu komponen utama <code>ChatInterface</code> sebagai pusat interaksi.</p>
            <p><strong>Akses Sistem:</strong> Sistem dapat diakses dan diuji coba secara langsung melalui tautan <a href="https://candipuroai.vercel.app/" target="_blank" rel="noopener noreferrer" class="modal-inline-link">https://candipuroai.vercel.app/</a>.</p>
            <p>Sistem memiliki mekanisme persistensi ganda: <strong>Firebase Firestore</strong> sinkronisasi <em>real-time</em> untuk user login, dan <em>React local state</em> murni untuk pengguna Guest Mode.</p>

            <h3>Tech Stack</h3>
            <ul>
                <li>Next.js 15 (Turbopack), React 19, Tailwind CSS 3, Shadcn UI</li>
                <li>OpenAI API (gpt-4o-mini), Google Genkit (gemini-2.5-flash)</li>
                <li>Firebase SDK 11, react-markdown, KaTeX</li>
            </ul>

            <h3>Fitur Utama</h3>
            <ul>
                <li><strong>Asisten AI Bilingual:</strong> Mendukung deteksi bahasa otomatis dan klasifikasi topik yang ditampilkan via lencana visual.</li>
                <li><strong>Sistem Manajemen Sesi:</strong> Kemampuan membuat, beralih, menghapus, hingga mem-<em>pin</em> maksimal 5 chat penting, didukung oleh sinkronisasi cloud real-time atau mode Privat Penuh (Guest).</li>
                <li><strong>Rendering Teks Cerdas:</strong> Markdown parser lengkap dengan blok kode, tombol salin, dan dukungan formula matematika KaTeX (dilengkapi logika <em>auto-fix</em> untuk sintaks LaTeX).</li>
                <li><strong>Autentikasi & Keandalan:</strong> Modal dialog untuk Sign In/Sign Up, didukung oleh mekanisme <em>exponential backoff retry</em> untuk mencegah kegagalan panggilan API secara mulus.</li>
            </ul>
        `
    },
    'heverpy': {
        title: 'HeverPy',
        type: 'Aplikasi Desktop',
        status: 'Repositori Publik',
        shortDescription: 'HeverPy adalah aplikasi komputer (Desktop) yang bertindak seperti asisten pintar untuk programmer. Aplikasi ini bisa menyiapkan, menjalankan, dan memantau kode-kode pembuatan website secara otomatis cukup dengan satu klik.',
        badges: ['Tauri v2', 'Rust', 'React 19', 'TypeScript', 'Vite'],
        aspectRatio: '16-9',
        images: [],
        githubUrl: 'https://github.com/MuhammadKrisna18/heverpy',
        repoInfo: '<strong>Struktur Proyek:</strong> Menggabungkan keandalan sistem komputer tingkat bawah dengan keindahan desain aplikasi modern dalam satu paket utuh.',
        architectureHighlights: '<ul><li><strong>Sangat Ringan & Cepat:</strong> Dibuat dengan teknologi pemrograman tingkat rendah (Rust) yang membuat aplikasi ini tidak memakan banyak RAM, tapi tampilannya tetap menggunakan teknologi web modern yang cantik.</li><li><strong>Pekerja Keras di Belakang Layar:</strong> Memiliki &quot;mesin&quot; kuat yang bisa mengakses sistem komputer Anda langsung, membaca file, dan mengatur program-program berat secara efisien.</li><li><strong>Tanpa Jeda:</strong> Semua laporan atau eror dari program yang sedang dijalankan akan langsung mengalir dan tampil di layar aplikasi tanpa ada penundaan.</li><li><strong>Anti Nyangkut:</strong> Dilengkapi sistem keamanan internal yang memastikan ketika aplikasi ditutup, tidak ada program "zombie" yang tertinggal berjalan diam-diam di komputer Anda.</li></ul>',
        featureHighlights: '<ul><li><strong>Sekali Klik Jalankan Semua:</strong> Mampu menyalakan program server dan program tampilan secara bersamaan tanpa perlu mengetik banyak perintah rumit di layar hitam (terminal).</li><li><strong>Pembuat Proyek Otomatis:</strong> Otomatis membuatkan kerangka dasar folder dan file untuk berbagai jenis teknologi web (seperti React atau Vue) agar programmer bisa langsung mulai bekerja.</li><li><strong>Brankas Rahasia:</strong> Memiliki editor khusus untuk menyimpan kata sandi atau kunci proyek dengan aman, yang otomatis akan menyamarkan teks sensitif tersebut di layar.</li><li><strong>Layar Pemantau Canggih:</strong> Menyediakan monitor khusus yang dikategorikan dengan rapi untuk melihat semua pesan aktivitas komputer, lengkap dengan fitur pencarian dan pengunci keamanan.</li></ul>',
        content: `
            <h3>Arsitektur</h3>
            <p>HeverPy dibangun dengan arsitektur hybrid desktop menganut pola <em>split-process</em> <strong>Tauri v2</strong>. Terbagi menjadi lapisan <strong>backend native (Rust)</strong> sebagai <em>core engine</em> manajemen OS/Filesystem/Proses, dan <strong>frontend UI (React 19 + TypeScript)</strong> untuk interaksi. Keduanya berkomunikasi melalui <em>Tauri Command</em> (invoke) dan <em>Tauri Event</em> (streaming data).</p>
            <p>Pola <em>managed state</em> di Rust memanfaatkan <code>Mutex&lt;Option&lt;Child&gt;&gt;</code> untuk <em>thread-safety</em>, menjamin tidak ada <em>zombie process</em> saat aplikasi ditutup melalui eksekusi pembersihan <em>process tree termination</em>.</p>
            <p>Secara modular, kode Rust dibagi ke <code>project.rs</code> (deteksi), <code>server.rs</code> (manajemen proses), <code>setup.rs</code> (otomatisasi scaffold), dan <code>env_manager.rs</code>.</p>

            <h3>Tech Stack</h3>
            <ul>
                <li><strong>Desktop Core:</strong> Tauri v2, Rust, Serde, Tauri Plugins (dialog, opener).</li>
                <li><strong>Frontend UI:</strong> React 19, TypeScript, Vite 7, Vanilla CSS custom properties.</li>
                <li><em>Dual Build Pipeline</em> menghasilkan executable native (EXE, APP, DEB).</li>
            </ul>

            <h3>Fitur-Fitur Utama</h3>
            <ul>
                <li><strong>One-Click Multi-Process Orchestration:</strong> Auto-discovery entry point aplikasi Python hingga kedalaman 4 level untuk menjalankan FastAPI Uvicorn dan Frontend Server (npm/pnpm/yarn/bun) secara bersamaan, lengkap dengan <em>streaming</em> log real-time ke UI.</li>
                <li><strong>Intelligent Validation:</strong> Mendeteksi framework dengan cerdas. Menolak project asing (Flutter, Laravel, Go, dll) secara halus, memvalidasi eksistensi Python virtual env, package.json, dsb.</li>
                <li><strong>Automated Setup & Scaffolding:</strong> Mendukung instalasi dependency cepat menggunakan <code>pip</code> atau <code>uv</code>, dan meng-<em>scaffold</em> boilerplate FastAPI serta framework Frontend (React, Next.js, Vue, Svelte).</li>
                <li><strong>Interactive .env Manager:</strong> Tabel Key-Value ganda dan Editor Teks Raw yang tersinkron. Secara otomatis mensensor value rahasia (password, secret, token). Terdapat auto-generate template <code>.env</code>.</li>
                <li><strong>Studio Log Terminal:</strong> Terminal real-time dengan 5 tab filter (Backend, Frontend, System, dll), fitur pencarian responsif, <em>auto-scroll lock</em>, dan eksport ke TXT.</li>
                <li><strong>Smart Lock Guard & Persistence:</strong> Penyimpanan memori terakhir yang dibuka dan mekanisme proteksi tombol UI yang dimatikan dinamis agar tidak memicu konflik perintah di background.</li>
            </ul>
        `
    },
    'sahabatmuslim': {
        title: 'SahabatMuslim',
        type: 'Aplikasi Mobile',
        status: 'Repositori Publik',
        shortDescription: 'SahabatMuslim adalah aplikasi pendamping ibadah harian untuk umat Muslim. Tersedia jadwal sholat otomatis, Al-Qur&quot;an digital dengan audio murottal, kompas kiblat, kumpulan doa, dan panduan sholat — semua dalam satu genggaman.',
        badges: ['Flutter', 'Dart', 'Provider', 'GetIt', 'Just Audio', 'Firebase'],
        aspectRatio: '9-16',
        images: [
            '/Section Project/sahabatmuslim/1.jpg',
            '/Section Project/sahabatmuslim/2.jpg',
            '/Section Project/sahabatmuslim/3.jpg',
            '/Section Project/sahabatmuslim/4.jpg',
            '/Section Project/sahabatmuslim/5.jpg',
            '/Section Project/sahabatmuslim/6.jpg'
        ],
        githubUrl: 'https://github.com/MuhammadKrisna18/sahabatmuslim',
        repoInfo: '<strong>Struktur Proyek:</strong> Setiap fitur (adzan, quran, kiblat, doa, sholat) dikelola secara mandiri dengan arsitektur yang bersih dan terpisah satu sama lain.',
        architectureHighlights: '<ul><li><strong>Lintas Platform:</strong> Dibangun dengan Flutter sehingga bisa berjalan di Android, iOS, Web, hingga Desktop (Windows, macOS, Linux) dari satu kode sumber yang sama.</li><li><strong>Kode Rapi & Terstruktur:</strong> Menerapkan Clean Architecture yang memisahkan antara tampilan, logika, dan penyimpanan data agar aplikasi mudah dikembangkan dan dipelihara.</li><li><strong>Desain Modern:</strong> Menggunakan Material Design 3 dengan dukungan tema gelap (dark mode), efek glassmorphism, dan animasi halus di setiap transisi layar.</li><li><strong>Bekerja Tanpa Internet:</strong> Data doa dan panduan sholat disimpan secara lokal, dan audio murottal bisa diunduh untuk didengarkan secara offline kapan saja.</li></ul>',
        featureHighlights: '<ul><li><strong>Jadwal Sholat & Alarm Adzan:</strong> Menampilkan waktu sholat akurat berdasarkan lokasi GPS Anda, dilengkapi hitung mundur ke waktu sholat berikutnya dan alarm adzan yang bisa dikustomisasi suaranya.</li><li><strong>Al-Qur&quot;an Digital:</strong> Menyediakan 114 surah lengkap dengan teks Arab, transliterasi latin, terjemahan Indonesia, dan audio murottal dari berbagai qari yang bisa diputar di latar belakang.</li><li><strong>Kompas Kiblat:</strong> Menunjukkan arah kiblat secara real-time menggunakan sensor kompas HP dan koordinat GPS Anda, ditampilkan dengan visualisasi kompas yang cantik.</li><li><strong>Doa & Panduan Sholat:</strong> Berisi kumpulan doa harian lengkap dan panduan tata cara sholat dari awal hingga akhir, bisa diakses kapan saja tanpa koneksi internet.</li></ul>',
        content: `
            <h3>Gambaran Umum</h3>
            <p><strong>SahabatMuslim</strong> adalah aplikasi mobile Islami berbasis <strong>Flutter</strong> yang dirancang sebagai pendamping ibadah harian umat Muslim. Aplikasi ini menyediakan lima fitur utama: jadwal waktu sholat dengan pengingat adzan, Al-Qur'an digital lengkap dengan audio murottal, kompas arah kiblat, kumpulan doa harian, serta panduan tata cara sholat. Dikembangkan dengan bahasa pemrograman <strong>Dart</strong> dan mendukung multi-platform (Android, iOS, Web, Windows, Linux, macOS).</p>

            <h3>Arsitektur</h3>
            <p>Aplikasi menerapkan <strong>Clean Architecture</strong> dengan tiga lapisan utama per fitur: <em>Data Layer</em> (models, repositories, services), <em>Domain Layer</em> (entities, abstract repositories, use cases), dan <em>Presentation Layer</em> (providers, screens, widgets). Pendekatan <strong>Feature-First Module Structure</strong> memisahkan setiap fitur (<code>adhan</code>, <code>quran</code>, <code>qibla</code>, <code>doa</code>, <code>sholat</code>, <code>settings</code>, <code>main_menu</code>) ke folder tersendiri di bawah <code>features/</code>. Folder <code>core/</code> menampung komponen lintas fitur seperti constants, dependency injection, error handling, services, theme, routes, utilities, dan reusable widgets.</p>

            <h3>Tech Stack</h3>
            <ul>
                <li><strong>Framework & Bahasa:</strong> Flutter (Dart SDK ^3.5.4), Provider (state management), GetIt (dependency injection), GoRouter (navigasi deklaratif).</li>
                <li><strong>Fitur Ibadah:</strong> Library adhan (perhitungan waktu sholat), Geolocator & Geocoding (lokasi GPS), flutter_compass (arah kiblat), alarm (pengingat adzan).</li>
                <li><strong>Audio & Media:</strong> just_audio & just_audio_background (pemutaran audio background), flutter_local_notifications (notifikasi lokal).</li>
                <li><strong>UI/UX:</strong> Material Design 3, Google Fonts (Poppins & Amiri), flutter_animate, Lottie, flutter_svg, efek glassmorphism kustom.</li>
                <li><strong>Data & Penyimpanan:</strong> SharedPreferences, flutter_secure_storage, Dio (HTTP client), fpdart (error handling fungsional).</li>
            </ul>

            <h3>Fitur-Fitur</h3>
            <ul>
                <li><strong>Jadwal Adzan:</strong> Jadwal waktu sholat harian real-time berdasarkan GPS, header countdown ke sholat berikutnya, dialog alarm saat adzan, jadwal kustom, pemilihan suara adzan (bawaan atau file pengguna).</li>
                <li><strong>Al-Qur'an Digital:</strong> 114 surah dengan teks Arab, transliterasi latin, terjemahan Indonesia, audio murottal multi-qari dengan background playback, download untuk offline, bookmark ayat terakhir, dan navigasi langsung ke ayat tertentu.</li>
                <li><strong>Kompas Kiblat:</strong> Arah kiblat real-time menggunakan sensor kompas dan GPS, ditampilkan dengan visualisasi dial dan jarum berbasis SVG.</li>
                <li><strong>Doa & Panduan Sholat:</strong> Koleksi doa harian dari file JSON lokal, doa setelah adzan via notifikasi, serta panduan tata cara sholat lengkap dari file JSON lokal.</li>
                <li><strong>Pengaturan & Lainnya:</strong> Dual theme (light/dark mode), splash screen dengan animasi Lottie, Home Widget untuk jadwal sholat di layar utama perangkat.</li>
            </ul>

            <h3>Testing</h3>
            <p>Proyek menyediakan struktur <strong>unit test</strong> (pengujian models, providers, widgets menggunakan <strong>mocktail</strong>) dan <strong>integration test</strong> untuk memastikan kualitas dan reliabilitas kode.</p>
        `
    }
};
