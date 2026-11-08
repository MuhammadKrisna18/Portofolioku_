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
                <li><strong>Testing:</strong> Proyek menyediakan struktur unit test (models, providers, widgets via mocktail) dan integration test untuk keandalan kode.</li>
            </ul>
        `
    },
    'docusnap': {
        title: 'DocuSnap',
        type: 'Aplikasi Mobile',
        status: 'Repositori Publik',
        shortDescription: 'DocuSnap adalah aplikasi pemindai dokumen pintar untuk perangkat Android yang dirancang untuk mengubah tumpukan kertas, struk belanja, surat resmi, buku, hingga catatan tangan menjadi berkas PDF berkualitas tinggi secara instan, rapi, dan 100% offline tanpa iklan.',
        badges: ['Android Native', 'Kotlin', 'Jetpack Compose', 'CameraX', 'PDF Engine', 'Material 3'],
        aspectRatio: '9-16',
        images: [],
        githubUrl: 'https://github.com/MuhammadKrisna18/docusnap',
        repoInfo: '<strong>Struktur Proyek:</strong> Aplikasi Android Native modern dengan pemrosesan citra digital dan generator PDF lokal di perangkat tanpa koneksi server luar demi privasi data maksimal.',
        architectureHighlights: '<ul><li><strong>Pemrosesan Lokal & Privasi Total:</strong> Seluruh pemindaian, filter citra, dan perenderan PDF diproses langsung di perangkat (on-device) tanpa mengirimkan berkas pribadi ke internet.</li><li><strong>Desain Material 3 Bersih:</strong> Tampilan bernuansa Putih & Biru Muda (Sky Blue) dengan transisi mulus serta dukungan penuh Mode Terang (Light Mode) dan Gelap (Dark Mode).</li><li><strong>Kualitas Cetak Tajam (300 DPI):</strong> Optimasi kompresi dan raster rendering menjaga ketajaman teks kecil saat diperbesar atau dicetak di atas kertas fisik.</li><li><strong>In-App Auto Updater:</strong> Sistem pembaruan otomatis yang memeriksa dan mengunduh rilis resmi aplikasi secara langsung dari GitHub Releases.</li></ul>',
        featureHighlights: '<ul><li><strong>Hero Scanner & Auto-Crop:</strong> Kamera cerdas yang otomatis mendeteksi tepi kertas dokumen, meluruskan sudut yang miring, dan meratakan bayangan tangan atau lampu HP.</li><li><strong>Filter Dokumen Cerdas:</strong> Pilihan filter Hitam Putih pekat ala mesin fotokopi, mode Warna Tajam (Color Enhanced) untuk stempel/tanda tangan/foto, serta mode Asli.</li><li><strong>Konversi Foto & Teks ke PDF:</strong> Gabungkan puluhan foto galeri sekaligus atau konversi catatan teks (.txt, .csv, .log) menjadi dokumen PDF berhalaman rapi.</li><li><strong>Pratinjau Interaktif & Zoom 400%:</strong> Periksa detail dokumen dengan pembesar hingga 400%, ganti nama berkas instan, dan bagikan satu klik ke WhatsApp, Email, atau Google Drive.</li></ul>',
        content: `
            <h3>Gambaran Umum</h3>
            <p><strong>DocuSnap</strong> adalah aplikasi pemindai dokumen pintar untuk perangkat Android yang dirancang untuk mengubah dokumen fisik—seperti tumpukan kertas, struk belanja, surat resmi, buku, hingga catatan tangan—menjadi berkas PDF berkualitas tinggi (300 DPI) secara instan, rapi, dan mudah digunakan oleh siapa saja. Mengusung tampilan bersih bernuansa <em>Putih & Biru Muda (Sky Blue)</em>, DocuSnap memberikan pengalaman digitalisasi dokumen yang cepat, bebas gangguan iklan, hemat kuota, dan 100% menjaga privasi pengguna karena seluruh pemrosesan berjalan secara offline.</p>

            <h3>Arsitektur & Rekayasa Citra</h3>
            <p>Aplikasi dikembangkan menggunakan arsitektur <strong>Android Native</strong> dengan bahasa pemrograman <strong>Kotlin</strong> dan toolkit UI deklaratif <strong>Jetpack Compose</strong> berbasis pedoman Material Design 3. Kode dirancang secara modular dan terstruktur rapi, memisahkan lapisan antarmuka pengguna, logika pemrosesan citra, manajemen dokumen lokal, dan subsistem konversi PDF.</p>
            <p>Modul pemrosesan gambar mengimplementasikan algoritma deteksi kontur tepi otomatis (<em>auto-cropping & perspective warp</em>) untuk meratakan dokumen yang miring, serta perataan pencahayaan adaptif untuk membersihkan bayangan tangan atau pantulan cahaya lampu. Seluruh komputasi grafis dan pembuatan berkas dilakukan langsung di memori perangkat tanpa pernah mengunggah berkas ke server pihak ketiga (<em>zero cloud dependency</em>), menjamin keamanan berkas sensitif seperti dokumen identitas, kartu keluarga, dan kontrak kerja.</p>

            <h3>Tech Stack</h3>
            <ul>
                <li><strong>Bahasa & Platform:</strong> Kotlin, Android SDK (minSdk 24 / Android 7.0 Nougat hingga Android 15), Jetpack Compose, Material 3.</li>
                <li><strong>Kamera & Citra Digital:</strong> CameraX API, Custom Image Processing (B&W Thresholding, Color Saturation Enhancement, Shadow Removal, Perspective Transform).</li>
                <li><strong>Generator Dokumen:</strong> Android PdfDocument Engine, MediaStore API, Scoped Storage Compliant, FileProvider untuk berbagi berkas aman.</li>
                <li><strong>Pembaruan & Distribusi:</strong> In-App Auto Update terintegrasi dengan GitHub Releases API.</li>
            </ul>

            <h3>Fitur-Fitur Utama</h3>
            <ul>
                <li><strong>Pindai Otomatis Lewat Kamera (Hero Scanner):</strong> Deteksi tepi kertas otomatis (<em>auto-crop</em>), perataan sudut miring perspektif, pembersihan bayangan tangan/lampu secara cerdas, dan dukungan pemindaian multi-halaman dalam satu sesi.</li>
                <li><strong>Pilihan Filter Dokumen Cerdas:</strong> Filter Hitam Putih pekat untuk formulir/dokumen resmi, filter Warna Tajam (<em>Color Enhanced</em>) yang mempertahankan kecerahan stempel warna dan tanda tangan, serta filter Foto Asli (<em>Original</em>).</li>
                <li><strong>Konversi Foto Galeri & Berkas Teks:</strong> Gabungkan puluhan foto galeri sekaligus ke dalam satu file PDF atau ubah berkas teks (.txt, .csv, .log) menjadi lembar PDF berhalaman siap cetak.</li>
                <li><strong>Pratinjau Interaktif & Zoom 400%:</strong> Tinjau setiap halaman sebelum dibagikan dengan fitur perbesar hingga 400% (double-tap / pinch-to-zoom) dan ubah nama file secara fleksibel.</li>
                <li><strong>Pengelolaan Berkas Terpadu:</strong> Riwayat dokumen terbaru lengkap dengan ukuran dan tanggal, simpan ke memori internal/folder Download/Google Drive, tombol bagikan cepat ke WhatsApp, Telegram, Email, atau Bluetooth, serta dialog hapus aman.</li>
                <li><strong>100% Offline & Privasi Terjaga:</strong> Tidak membutuhkan koneksi internet untuk memproses dokumen dan tanpa risiko kebocoran data pribadi ke server luar.</li>
            </ul>
        `
    },
    'musicstream': {
        title: 'MusicStream',
        type: 'Aplikasi Mobile',
        status: 'Repositori Publik',
        shortDescription: 'MusicStream adalah aplikasi pemutar dan streaming musik Android modern dengan tampilan kaca gelap (Fluid Glassmorphism) futuristik, lirik lagu real-time sinkron (karaoke), pemutaran cepat hemat kuota, dan kontrol pemutaran lengkap.',
        badges: ['Android Native', 'Kotlin', 'Jetpack Compose', 'Fluid Glassmorphism', 'AndroidX Media3', 'ExoPlayer'],
        aspectRatio: '9-16',
        images: [],
        githubUrl: 'https://github.com/MuhammadKrisna18/musicstream',
        repoInfo: '<strong>Struktur Proyek:</strong> Aplikasi Android Native modern berbasis Jetpack Compose dengan arsitektur audio streaming berlatar belakang dan antarmuka Fluid Glassmorphism.',
        architectureHighlights: '<ul><li><strong>Fluid Glassmorphism UI:</strong> Desain antarmuka gelap modern dengan sentuhan efek kaca es transparan dan aksen tosca neon yang futuristik serta nyaman di mata.</li><li><strong>Sistem Caching Hemat Kuota:</strong> Caching cerdas yang menyimpan lagu yang pernah didengarkan di penyimpanan lokal, membuat pemutaran ulang instan tanpa menguras kuota internet.</li><li><strong>Sinkronisasi Audio & Lirik Real-Time:</strong> Mesin parsing lirik tersinkronisasi presisi yang bergulir otomatis mengikuti alunan lagu dengan fitur lompat waktu instan saat baris lirik disentuh.</li><li><strong>Background Audio Service & In-App Update:</strong> Pemutaran audio stabil di latar belakang dengan kontrol notifikasi media, didukung pemeriksaan pembaruan langsung dari GitHub Releases.</li></ul>',
        featureHighlights: '<ul><li><strong>Jutaan Lagu & Autoplay:</strong> Streaming katalog lagu dari seluruh dunia dengan transisi mulus, rekomendasi otomatis lagu berikutnya, shuffle, dan repeat.</li><li><strong>Lirik Real-Time (Karaoke):</strong> Bernyanyi bersama musisi favorit dengan lirik berjalan dinamis dan fitur interaktif ketuk baris lirik untuk lompat langsung ke durasi lagu.</li><li><strong>Pengatur Waktu Tidur (Sleep Timer):</strong> Timer otomatis (15, 30, 45, 60 menit, atau akhir lagu) untuk mematikan pemutaran musik saat Anda beristirahat.</li><li><strong>Song Action Sheet & Floating Mini Player:</strong> Menu titik tiga cepat untuk menyimpan lagu, menambah ke favorit, dan menyisipkan antrean, didampingi pemutar mini melayang saat menjelajah.</li></ul>',
        content: `
            <h3>Gambaran Umum</h3>
            <p><strong>MusicStream</strong> adalah aplikasi pemutar dan streaming musik Android modern yang dirancang untuk memberikan pengalaman mendengarkan musik terbaik tanpa kompromi. Dengan tampilan antarmuka kaca gelap (<em>Fluid Glassmorphism</em>) yang futuristik dan memanjakan mata, MusicStream menghadirkan jutaan lagu dari berbagai genre dengan streaming yang cepat, ukuran aplikasi ringan (~16 MB), hemat kuota, serta bebas hambatan.</p>

            <h3>Arsitektur Sistem & Audio Engine</h3>
            <p>Aplikasi dibangun sepenuhnya dengan pendekatan <strong>Android Native</strong> menggunakan bahasa <strong>Kotlin</strong> dan toolkit antarmuka modern <strong>Jetpack Compose</strong>. Struktur kode mengadopsi <strong>Clean Architecture</strong> dengan pola MVVM (Model-View-ViewModel) yang memisahkan lapisan UI, state management, dan domain pemutaran audio.</p>
            <p>Sistem audio didukung oleh <strong>AndroidX Media3 (ExoPlayer)</strong> yang dijalankan di dalam <em>Foreground Service</em> khusus pemutaran media. Pendekatan ini memastikan pemutaran musik tetap stabil di latar belakang (<em>background playback</em>) meski layar mati atau pengguna membuka aplikasi lain. Subsistem <em>smart caching</em> secara otomatis menyimpan segmen audio yang telah didengarkan ke penyimpanan lokal sehingga pemutaran ulang lagu favorit menjadi instan dan hemat kuota data internet.</p>

            <h3>Tech Stack</h3>
            <ul>
                <li><strong>Bahasa & Framework:</strong> Kotlin, Android SDK (minSdk 24 / Android 7.0 hingga Android 15), Jetpack Compose, Material Design 3.</li>
                <li><strong>Audio & Media Engine:</strong> AndroidX Media3 (ExoPlayer), MediaSessionService, MediaNotificationManager, AudioFocusHandler.</li>
                <li><strong>Konkurensi & Arsitektur:</strong> Kotlin Coroutines, StateFlow / SharedFlow, MVVM Clean Architecture.</li>
                <li><strong>Penyimpanan & Caching:</strong> SimpleCache (ExoPlayer), Room Database / DataStore untuk metadata lagu favorit dan daftar antrean putar.</li>
                <li><strong>UI & Styling:</strong> Custom Glassmorphism Canvas Shaders, Dynamic Accent Color Palette, Synchronized Real-Time Lyrics View.</li>
                <li><strong>Pembaruan & Distribusi:</strong> In-App Auto Update terintegrasi dengan GitHub Releases API.</li>
            </ul>

            <h3>Fitur-Fitur Utama</h3>
            <ul>
                <li><strong>Jutaan Lagu Tanpa Batas:</strong> Akses katalog lagu global mulai dari tren pop terkini, lagu indie senja, nostalgia, hingga lagu relaksasi belajar/kerja.</li>
                <li><strong>Putar Cepat & Hemat Kuota:</strong> Pemutaran lagu berkecepatan tinggi dengan sistem caching cerdas di penyimpanan lokal perangkat.</li>
                <li><strong>Lirik Real-Time (Karaoke Mode):</strong> Teks lirik yang sinkron dan bergulir otomatis mengikuti vokal lagu, dengan fitur interaktif tap-to-seek untuk melompat langsung ke bait yang dipilih.</li>
                <li><strong>Pengatur Waktu Tidur (Sleep Timer):</strong> Pilihan durasi 15, 30, 45, atau 60 menit, serta opsi berhenti otomatis tepat ketika lagu saat ini selesai diputar.</li>
                <li><strong>Menu Praktis Titik Tiga (Song Action Sheet):</strong> Akses cepat untuk menyimpan lagu ke koleksi, menandai lagu favorit secara dinamis, dan menyisipkan ke antrean berikutnya.</li>
                <li><strong>Playlist Mandiri Favorit & Tersimpan:</strong> Tab Favorit dan Tersimpan bertindak sebagai playlist mandiri yang dapat diputar dan diacak (*shuffle*) secara eksklusif.</li>
                <li><strong>Antrean Musik & Autoplay Cerdas:</strong> Rekomendasi lagu berikutnya yang senada secara otomatis setelah antrean berakhir, lengkap dengan opsi acak (*shuffle*) dan ulang (*repeat*).</li>
                <li><strong>Pemutar Mini Melayang (Floating Mini Player):</strong> Pulau mini player melayang di bawah layar memudahkan kendali saat menjelajahi koleksi lagu atau halaman pencarian.</li>
                <li><strong>Dukungan Multi-Bahasa:</strong> Lokalisasi lengkap Bahasa Indonesia dan Bahasa Inggris yang menyesuaikan bahasa perangkat secara otomatis.</li>
            </ul>
        `
    },
    'screenrecording': {
        title: 'Screen Recorder',
        type: 'Aplikasi Mobile',
        status: 'Repositori Publik',
        shortDescription: 'Screen Recorder adalah aplikasi perekam layar Android Native berkinerja tinggi berbasis Jetpack Compose dengan kualitas Full HD 1080p, dukungan frame rate hingga 120 FPS, perekaman audio internal murni, serta in-app auto updater dari GitHub Releases.',
        badges: ['Android Native', 'Kotlin', 'Jetpack Compose', 'MediaProjection', 'MediaCodec', 'AudioPlaybackCapture'],
        aspectRatio: '9-16',
        images: [],
        githubUrl: 'https://github.com/MuhammadKrisna18/screenrecording',
        repoInfo: '<strong>Struktur Proyek:</strong> Aplikasi Android Native dengan MediaProjection API modern dan akselerasi hardware MediaCodec untuk perekaman layar 1080p performa tinggi.',
        architectureHighlights: '<ul><li><strong>Akselerasi Perangkat Keras (MediaCodec):</strong> Memanfaatkan encoder hardware perangkat untuk merekam video Full HD 1080p dengan konsumsi daya optimal dan frame rate stabil (60, 90, 120 FPS).</li><li><strong>Audio Internal Murni:</strong> Merekam suara internal game atau aplikasi secara jernih melalui AudioPlaybackCaptureConfiguration (Android 10+) tanpa polusi suara mikrofon.</li><li><strong>Kepatuhan Standar Android 14 & 15:</strong> Mengimplementasikan Foreground Service bertipe mediaProjection modern yang aman, stabil, dan sesuai standar keamanan Android terbaru.</li><li><strong>Pembaruan Otomatis Terpadu:</strong> Terintegrasi dengan in-app auto updater yang otomatis mendeteksi dan memperbarui aplikasi langsung dari GitHub Releases.</li></ul>',
        featureHighlights: '<ul><li><strong>Resolusi Tetap 1080p Proposional:</strong> Menghasilkan rekaman video beresolusi Full HD dengan aspect ratio yang otomatis menyesuaikan dimensi layar ponsel secara presisi.</li><li><strong>Pilihan Frame Rate Tinggi (60, 90, 120 FPS):</strong> Mendukung perekaman gameplay kompetitif dan animasi cepat dengan pilihan frame rate tinggi hingga 120 FPS.</li><li><strong>Deteksi Cerdas Kapabilitas Layar:</strong> Secara pintar mendeteksi batas refresh rate layar fisik dan kapabilitas encoder; opsi yang tidak didukung akan dinonaktifkan secara otomatis.</li><li><strong>Perekaman Audio Fleksibel:</strong> Opsi perekaman audio internal murni, audio mikrofon eksternal, atau kombinasi keduanya dengan latensi ultra-rendah.</li></ul>',
        content: `
            <h3>Gambaran Umum</h3>
            <p><strong>Screen Recorder</strong> adalah aplikasi perekam layar Android Native berkinerja tinggi yang dibangun menggunakan <strong>Jetpack Compose</strong>. Aplikasi ini dirancang untuk pengguna yang membutuhkan rekaman layar berkualitas tinggi dengan resolusi <strong>Full HD 1080p</strong>, kehalusan frame rate hingga <strong>120 FPS</strong>, tangkapan audio internal murni tanpa gangguan suara luar, serta performa sistem yang efisien berkat pemanfaatan akselerasi perangkat keras.</p>

            <h3>Arsitektur Sistem & Rekayasa Media</h3>
            <p>Aplikasi dikembangkan secara murni menggunakan <strong>Android Native</strong> dengan bahasa <strong>Kotlin</strong>. Arsitektur aplikasi berfokus pada pemrosesan multimedia latensi rendah dan pemanfaatan API tingkat rendah (<em>low-level media API</em>) pada platform Android.</p>
            <p>Sistem perekaman video mengintegrasikan <strong>MediaProjection API</strong> yang terhubung ke <em>VirtualDisplay</em> dan di-encode secara real-time menggunakan <strong>Android MediaCodec</strong> berbasis akselerasi perangkat keras GPU/VPU. Hal ini mencegah terjadinya penurunan frame rate (<em>frame drops</em>) atau lag saat merekam sesi gaming yang intensif. Untuk perekaman suara, aplikasi memanfaatkan <strong>AudioPlaybackCaptureConfiguration</strong> (tersedia sejak Android 10) untuk menangkap aliran audio digital internal secara eksklusif. Seluruh sesi perekaman dikontrol melalui <strong>Foreground Service</strong> bertipe <code>mediaProjection</code> yang sepenuhnya mematuhi regulasi keamanan dan privasi Android 14 dan Android 15.</p>

            <h3>Tech Stack</h3>
            <ul>
                <li><strong>Bahasa & Framework:</strong> Kotlin, Android SDK (Target Android 14/15, minSdk 24), Jetpack Compose, Material 3.</li>
                <li><strong>Video Subsystem:</strong> MediaProjection API, VirtualDisplay, MediaCodec (H.264/AVC & H.265/HEVC Hardware Encoding), MediaMuxer.</li>
                <li><strong>Audio Subsystem:</strong> AudioRecord, AudioPlaybackCapture API (Internal Audio Capture), AAC Audio Encoder.</li>
                <li><strong>Layanan Latar Belakang:</strong> Foreground Service (type: mediaProjection & microphone), NotificationManager dengan aksi kontrol cepat (Stop / Pause).</li>
                <li><strong>Pembaruan & Distribusi:</strong> In-App Auto Update dari GitHub Releases API via OkHttp / DownloadManager.</li>
            </ul>

            <h3>Fitur-Fitur Utama</h3>
            <ul>
                <li><strong>Resolusi Tetap 1080p Proposional:</strong> Video rekaman Full HD 1080p dengan rasio aspek proporsional terhadap layar fisik perangkat (19.5:9, 20:9, 21:9) tanpa distorsi atau garis hitam (<em>letterboxing</em>).</li>
                <li><strong>Pilihan Frame Rate Tinggi:</strong> Pilihan fleksibel 60 FPS, 90 FPS, dan 120 FPS untuk menangkap setiap gerakan animasi dan gameplay secara ultra-mulus.</li>
                <li><strong>Deteksi Otomatis Kapabilitas Hardware:</strong> Secara cerdas membaca batas <em>refresh rate</em> layar perangkat dan dukungan hardware encoder; opsi yang tidak didukung akan dinonaktifkan secara otomatis demi menjaga stabilitas sistem.</li>
                <li><strong>Perekaman Audio Internal Eksklusif:</strong> Tangkapan audio game dan aplikasi yang jernih dan murni langsung dari sistem operasi tanpa noise mikrofon eksternal.</li>
                <li><strong>Kepatuhan Standar Android 14/15:</strong> Implementasi Foreground Service yang aman, transparan, dan terstandarisasi sesuai pedoman platform terbaru.</li>
                <li><strong>In-App Auto Update:</strong> Notifikasi dan pembaruan aplikasi satu sentuhan langsung dari rilis resmi di GitHub Releases.</li>
            </ul>
        `
    },
    'younoads': {
        title: 'YounoAds',
        type: 'Aplikasi Mobile',
        status: 'Repositori Publik',
        shortDescription: 'YounoAds adalah aplikasi pemutar video Android modern tanpa gangguan iklan, mendukung pemutaran latar belakang saat layar mati, mode Picture-in-Picture (PiP), efek lampu bioskop Ambient Glow, dan privasi penuh tanpa perlu login.',
        badges: ['Android Native', 'Kotlin', 'Jetpack Compose', 'ExoPlayer', 'Picture-in-Picture', 'Ambient Glow'],
        aspectRatio: '9-16',
        images: [],
        githubUrl: 'https://github.com/MuhammadKrisna18/younoads',
        repoInfo: '<strong>Struktur Proyek:</strong> Aplikasi Android Native berfokus pada kenyamanan menonton video tanpa iklan, kontrol gestur responsif, dan pemutaran audio di latar belakang.',
        architectureHighlights: '<ul><li><strong>Bebas Iklan & Tanpa Akun:</strong> Menonton seluruh konten video tanpa jeda iklan video yang memotong tontonan, serta bebas dari kewajiban login akun Google maupun langganan berbayar.</li><li><strong>Pemutaran Latar Belakang & PiP:</strong> Dukungan penuh pemutaran audio saat layar mati atau saat membuka aplikasi lain, didampingi jendela melayang Picture-in-Picture yang fleksibel.</li><li><strong>Efek Bioskop Ambient Glow:</strong> Menghasilkan bias pendaran cahaya lembut di sekeliling pemutar yang warnanya dinamis mengikuti alur adegan video yang sedang diputar.</li><li><strong>Desain Gelap & Data Lokal:</strong> Tampilan Dark Mode elegan hemat baterai, dengan seluruh riwayat tontonan dan kata kunci pencarian tersimpan secara privat di penyimpanan lokal HP.</li></ul>',
        featureHighlights: '<ul><li><strong>Layar Mengambang & Audio Latar:</strong> Menonton sambil membalas pesan obrolan via jendela kecil melayang atau dengarkan podcast/musik saat ponsel di dalam saku dengan layar mati.</li><li><strong>Kontrol Sentuh Presisi:</strong> Ketuk dua kali (double-tap) untuk melompat 10 detik maju/mundur, geser slider waktu dengan mulus, dan respons sentuhan membal (bounce effect).</li><li><strong>Riwayat & Lanjutkan Otomatis:</strong> Aplikasi otomatis mengingat detik terakhir video yang ditonton sehingga dapat dilanjutkan kapan saja tanpa harus mencari manual.</li><li><strong>Jelajahi Channel & Bagikan di Menit Tertentu:</strong> Telusuri profil kreator lengkap dengan filter video terbaru/terpopuler, serta bagikan tautan video tepat pada momen adegan tertentu.</li></ul>',
        content: `
            <h3>Gambaran Umum</h3>
            <p><strong>YounoAds</strong> adalah aplikasi pemutar video modern untuk perangkat Android yang dirancang khusus untuk memberikan pengalaman menonton video terbaik tanpa gangguan. Sering kali pengguna merasa terganggu saat video atau lagu favorit terpotong oleh iklan tiba-tiba di tengah alur cerita. YounoAds hadir sebagai solusi mandiri, cepat, dan ringan tanpa memerlukan login akun ataupun biaya langganan.</p>

            <h3>Arsitektur Sistem & Rekayasa Pemutar Video</h3>
            <p>YounoAds dibangun menggunakan pendekatan <strong>Android Native</strong> dengan bahasa <strong>Kotlin</strong> dan antarmuka deklaratif <strong>Jetpack Compose</strong> (Material 3). Arsitektur aplikasi mengadopsi pola <strong>Clean Architecture</strong> yang memisahkan lapisan UI, manajemen status (State Management), dan <em>Video Playback Engine</em>.</p>
            <p>Mesin pemutaran didukung oleh <strong>ExoPlayer</strong> yang dikonfigurasi secara optimal untuk menangani <em>buffering</em> adaptif berdasarkan kecepatan internet pengguna. Layanan latar belakang dikelola oleh <strong>Foreground Service</strong> khusus untuk menjaga audio tetap mengalun jernih saat layar ponsel dimatikan atau saat berganti ke aplikasi lain. Fitur <strong>Picture-in-Picture (PiP)</strong> memanfaatkan Android PiP API bawaan untuk rendering jendela melayang dengan rasio aspek dinamis. Selain itu, subsistem visual <em>Ambient Glow</em> secara efisien mengekstrak palet warna dari <em>frame buffer</em> video menggunakan algoritma sampling warna berlatensi rendah untuk menciptakan pendaran cahaya lembut tanpa membebani daya komputasi perangkat.</p>

            <h3>Tech Stack</h3>
            <ul>
                <li><strong>Bahasa & Framework:</strong> Kotlin, Android SDK (minSdk 24 hingga Android 15), Jetpack Compose, Material Design 3.</li>
                <li><strong>Video Engine:</strong> ExoPlayer (Media3), Adaptive Bitrate Streaming, TrackSelector (pengaturan resolusi fleksibel & kontrol kecepatan putar).</li>
                <li><strong>Layanan & Sistem:</strong> Android Picture-in-Picture (PiP) API, Foreground Service untuk background playback, AudioFocusManager.</li>
                <li><strong>UI & Visual Effects:</strong> Custom Ambient Glow Canvas Shader, Dynamic Palette Extraction, Gesture-based Seek Controller.</li>
                <li><strong>Penyimpanan Lokal & Distribusi:</strong> SharedPreferences / Room untuk riwayat tontonan dan kata kunci pencarian lokal, In-App Auto Update terintegrasi dengan GitHub Releases API.</li>
            </ul>

            <h3>Fitur-Fitur Utama</h3>
            <ul>
                <li><strong>Bebas Iklan Video Sepenuhnya:</strong> Tonton video, podcast, tutorial, maupun musik dari awal hingga tuntas tanpa interupsi jeda iklan.</li>
                <li><strong>Putar di Latar Belakang (Layar Mati Tetap Bersuara):</strong> Mendengarkan lagu atau podcast sambil berolahraga atau sebelum tidur tanpa perlu membiarkan layar menyala terus-menerus.</li>
                <li><strong>Layar Mengambang (Picture-in-Picture):</strong> Jendela video mini yang dapat digeser bebas ke sudut layar mana saja selagi Anda berbalas pesan atau membaca berita.</li>
                <li><strong>Efek Lampu Bioskop (Ambient Glow):</strong> Pendaran cahaya bioskop modern di sekitar pemutar video yang warnanya dinamis mengikuti suasana adegan video.</li>
                <li><strong>Kontrol Sentuh Cepat:</strong> Ketuk dua kali (double-tap) untuk melompat 10 detik, slider garis waktu halus, dan respons sentuhan membal (bounce effect).</li>
                <li><strong>Riwayat Tontonan & Pencarian Lokal:</strong> Melanjutkan video otomatis dari menit terakhir yang ditonton, serta pencarian instan dengan riwayat yang dapat dihapus sewaktu-waktu.</li>
                <li><strong>Jelajahi Profil Kreator (Channel):</strong> Menampilkan informasi saluran kreator lengkap dengan daftar video yang dapat diurutkan berdasarkan rilisan terbaru atau popularitas.</li>
                <li><strong>Pengaturan Kualitas & Berbagi Spesifik:</strong> Pilihan kualitas video adaptif (hemat kuota hingga HD jernih) dan fitur berbagi tautan video langsung tepat di menit dan detik tertentu.</li>
                <li><strong>Tema Gelap & In-App Update:</strong> Desain gelap elegan kombinasi merah-hitam yang hemat baterai serta deteksi versi aplikasi terbaru secara otomatis.</li>
            </ul>
        `
    },
    'stickerwamaker': {
        title: 'Sticker WA Maker',
        type: 'Aplikasi Mobile',
        status: 'Repositori Publik',
        shortDescription: 'Sticker WA Maker adalah aplikasi pembuat stiker WhatsApp Android yang 100% bebas iklan dan beroperasi offline, dilengkapi penghapus background otomatis berbasis Google ML Kit on-device, generator garis tepi putih, editor meme caption, dan integrasi resmi WhatsApp.',
        badges: ['Android Native', 'Kotlin', 'Jetpack Compose', 'Google ML Kit', 'ContentProvider', 'WebP'],
        aspectRatio: '9-16',
        images: [],
        githubUrl: 'https://github.com/MuhammadKrisna18/stickerwamaker',
        repoInfo: '<strong>Struktur Proyek:</strong> Aplikasi Android Native modern dengan arsitektur MVVM + Clean Architecture, integrasi Binder IPC ContentProvider resmi ke WhatsApp, dan AI segmentasi on-device.',
        architectureHighlights: '<ul><li><strong>100% Bebas Iklan & Tanpa Paywall:</strong> Dibangun murni tanpa iklan interstitial yang mengganggu, tanpa pemblokiran fitur berbayar, dan tanpa kewajiban membuat akun.</li><li><strong>AI Segmentasi On-Device (Google ML Kit):</strong> Penghapusan background dan pemotongan objek otomatis berjalan 100% di memori lokal gawai tanpa bergantung pada server internet.</li><li><strong>Jembatan Resmi WhatsApp via Binder IPC:</strong> Mengimplementasikan StickerContentProvider dan FileProvider kustom sesuai spesifikasi teknis WhatsApp (WebP 512x512 px, &lt; 100 KB).</li><li><strong>Clean Architecture & SOLID:</strong> Mengadopsi prinsip SOLID, Unidirectional Data Flow (UDF), type-safe navigation (Navigation3), dan ekspor paket stiker ke arsip .zip untuk backup offline.</li></ul>',
        featureHighlights: '<ul><li><strong>Auto Cutout & White Outline:</strong> Memisahkan subjek foto secara otomatis dan menambahkan garis tepi putih khas stiker WhatsApp dengan ketebalan kustom.</li><li><strong>Meme Caption & Tipografi Kontras Tinggi:</strong> Tambahkan teks kutipan dengan garis tepi hitam pekat yang terbaca jelas di atas tema chat terang maupun gelap.</li><li><strong>Manajemen Paket Stiker Fleksibel:</strong> Buat dan atur paket stiker (3–30 stiker per paket), pilih ikon sampul (tray icon), dan atur urutan stiker dengan mudah.</li><li><strong>Ekspor Satu Klik ke WA & WA Business:</strong> Deteksi pintar keberadaan WhatsApp dan WhatsApp Business di perangkat serta ekspor langsung via intent resmi.</li></ul>',
        content: `
            <h3>Gambaran Umum</h3>
            <p><strong>Sticker WA Maker</strong> adalah aplikasi pembuat stiker WhatsApp untuk perangkat Android yang dirancang bersih, modern, dan <strong>100% bebas iklan</strong>. Dibuat berdasarkan kebutuhan pengguna yang menginginkan solusi pembuatan stiker cepat tanpa harus terganggu oleh iklan layar penuh (interstitial), langganan berbayar, atau keharusan registrasi akun. Seluruh berkas gambar dan pemrosesan stiker tetap berada di dalam perangkat pengguna (<em>Privacy-First</em>).</p>

            <h3>Arsitektur Sistem & Pemrosesan Grafis</h3>
            <p>Aplikasi dikembangkan menggunakan <strong>Android Native</strong> dengan bahasa pemrograman <strong>Kotlin (2.2 / 2.3)</strong> dan <strong>Jetpack Compose</strong> berpedoman Material Design 3. Arsitektur mengadopsi <strong>MVVM + Clean Architecture + SOLID Principles</strong> dengan alur data satu arah (<em>Unidirectional Data Flow / UDF</em>) serta sistem navigasi tipe-aman (<em>Type-Safe Navigation3</em>).</p>
            <p>Fitur pemotongan otomatis ditenagai oleh <strong>Google ML Kit Selfie Segmentation</strong> yang berjalan sepenuhnya secara <em>on-device</em> tanpa biaya komputasi awan. Hasil segmentasi kemudian diproses oleh mesin perender grafis kustom berbasis <strong>Android Canvas API</strong> untuk menghasilkan efek garis tepi putih (<em>white outline/stroke generator</em>) dengan ketebalan adaptif, serta perenderan teks kutipan meme dengan kontras tinggi.</p>
            <p>Untuk integrasi ke WhatsApp, aplikasi mengimplementasikan <strong>StickerContentProvider</strong> kustom yang melayani berkas gambar terkonversi dalam format <strong>WebP 512x512 piksel (&lt; 100 KB)</strong> melalui protokol Binder IPC dan FileProvider yang sesuai dengan spesifikasi resmi WhatsApp dan WhatsApp Business.</p>

            <h3>Tech Stack</h3>
            <ul>
                <li><strong>Bahasa & Framework:</strong> Kotlin 2.2/2.3, Android SDK (minSdk 24 / Nougat hingga target Android 16 / API 36/37), Jetpack Compose, Material 3.</li>
                <li><strong>Machine Learning On-Device:</strong> Google ML Kit Segmentation Selfie (Offline, zero-latency inference).</li>
                <li><strong>Pemrosesan Gambar & Rendering:</strong> Android Graphics / Canvas API, Coil Image Loader, WebP Lossless Encoder (512x512 px, &lt; 100 KB constraint).</li>
                <li><strong>Integrasi WhatsApp:</strong> Android Binder IPC ContentProvider (StickerContentProvider), Android FileProvider, WhatsApp Intent Action Bridge.</li>
                <li><strong>Arsitektur & Navigasi:</strong> Clean Architecture, MVVM, SOLID, UDF, AndroidX Navigation3, Kotlinx Serialization JSON.</li>
            </ul>

            <h3>Fitur-Fitur Utama</h3>
            <ul>
                <li><strong>Tanpa Iklan & Tanpa Bloatware:</strong> Pengalaman bersih tanpa jeda iklan video, tanpa sistem pembayaran terselubung, dan tanpa keharusan login.</li>
                <li><strong>Privasi Penuh (100% Offline):</strong> Seluruh pemotongan gambar dan penyimpanan paket stiker tersimpan lokal di perangkat pengguna.</li>
                <li><strong>Auto Cutout Cerdas (AI Background Removal):</strong> Menghapus latar belakang foto subjek/orang secara otomatis dalam sekejap dengan Google ML Kit.</li>
                <li><strong>Generator White Stroke / Outline:</strong> Menambahkan garis tepi putih khas stiker WhatsApp di sekitar potongan objek dengan ketebalan yang dapat diatur.</li>
                <li><strong>Editor Teks & Meme Caption:</strong> Menambahkan teks dengan garis luar hitam pekat berdaya baca tinggi di latar belakang chat WhatsApp mode terang maupun gelap.</li>
                <li><strong>Manajemen Paket Stiker (3–30 Stiker):</strong> Pengaturan nama paket stiker, nama pembuat, pemilihan ikon sampul (tray icon), dan pratinjau grid interaktif.</li>
                <li><strong>Integrasi Resmi WhatsApp & WA Business:</strong> Ekspor paket stiker langsung ke WhatsApp atau WhatsApp Business hanya dengan satu sentuhan tombol.</li>
                <li><strong>Ekspor & Backup Offline (.ZIP):</strong> Kemampuan mengarsipkan paket stiker menjadi berkas .zip untuk dicadangkan atau dibagikan ke teman tanpa koneksi internet.</li>
            </ul>
        `
    },
    'youtubedownloader-krzz': {
        title: 'YouTube Music Downloader',
        type: 'Aplikasi Mobile',
        status: 'Repositori Publik',
        shortDescription: 'YouTube Music Downloader adalah aplikasi Android mandiri berbasis Jetpack Compose untuk mengunduh dan mentranscode audio YouTube berkualitas tinggi langsung di perangkat (on-device) via yt-dlp & FFmpeg tanpa server eksternal.',
        badges: ['Android Native', 'Kotlin', 'Jetpack Compose', 'yt-dlp', 'FFmpeg', 'MediaStore'],
        aspectRatio: '9-16',
        images: [],
        githubUrl: 'https://github.com/MuhammadKrisna18/youtubedownloader-krzz',
        repoInfo: '<strong>Struktur Proyek:</strong> Aplikasi Android Native berarsitektur Clean Architecture dengan runtime yt-dlp & binari FFmpeg bawaan serta MediaStore Scoped Storage compliant.',
        architectureHighlights: '<ul><li><strong>Eksekusi On-Device Murni:</strong> Proses ekstraksi audio dan transkoding berjalan 100% di perangkat menggunakan runtime yt-dlp dan binari FFmpeg bawaan tanpa bergantung pada server backend eksternal.</li><li><strong>Transcoding Audio Resolusi Tinggi:</strong> Mendukung konversi audio berkualitas tinggi ke berbagai format populer (MP3, M4A, OPUS, FLAC) dengan penyematan metadata otomatis (judul, artis, cover art).</li><li><strong>Bypass Bot-Check via Cookies:</strong> Fitur impor cookies lokal (cookies.txt) yang aman melalui Storage Access Framework (SAF) untuk melewati batasan usia dan verifikasi bot YouTube.</li><li><strong>Foreground Service & MediaStore:</strong> Pengunduhan di latar belakang dengan notifikasi progres transkoding real-time dan ekspor langsung ke folder publik Music/YTDownloader via Android MediaStore.</li></ul>',
        featureHighlights: '<ul><li><strong>Ekstraksi Format Lengkap:</strong> Pilihan format output audio fleksibel (MP3, M4A, OPUS, FLAC) sesuai kebutuhan kualitas dan kompatibilitas pemutar audio.</li><li><strong>Penyematan Metadata & Sampul Otomatis:</strong> Otomatis menyematkan ID3 tag lengkap termasuk cover art album, judul lagu, dan nama artis ke dalam berkas audio.</li><li><strong>Impor Cookies Aman:</strong> Integrasi Storage Access Framework untuk impor cookies.txt secara privat tanpa risiko kebocoran kredensial.</li><li><strong>Manajemen Unduhan Latar Belakang:</strong> Layanan Foreground Service stabil dengan kontrol notifikasi status unduhan serta in-app auto updater dari GitHub Releases.</li></ul>',
        content: `
            <h3>Gambaran Umum</h3>
            <p><strong>YouTube Music Downloader</strong> adalah aplikasi pengunduh audio YouTube mandiri untuk perangkat Android yang dirancang untuk bekerja secara murni pada perangkat (<em>pure on-device execution</em>) tanpa memerlukan perantara server backend eksternal. Dibangun menggunakan <strong>Kotlin</strong> dan antarmuka modern <strong>Jetpack Compose</strong> (Material 3), aplikasi ini memberikan kebebasan bagi penikmat musik untuk menyimpan lagu, rekaman konser, dan podcast dalam format audio berkualitas tinggi (MP3, M4A, OPUS, FLAC) langsung ke galeri musik perangkat.</p>

            <h3>Arsitektur Sistem & Mesin Transcoding Lokal</h3>
            <p>Aplikasi mengadopsi prinsip <strong>Clean Architecture</strong> dan <strong>SOLID</strong> dengan pola <em>Dependency Inversion</em> ringan untuk memisahkan domain UI dari subsistem eksekusi biner tingkat rendah.</p>
            <p>Pondasi ekstraksi audio ditenagai oleh integrasi <strong>youtubedl-android</strong> yang membundel runtime <strong>yt-dlp</strong> dan binari <strong>FFmpeg</strong> terkompilasi langsung di dalam aplikasi Android. Pendekatan ini memungkinkan proses pengunduhan segmen stream dan transkoding audio beresolusi tinggi berlangsung secara lokal pada CPU perangkat tanpa latensi antrean server pihak ketiga. Untuk mengatasi pembatasan usia dan verifikasi anti-bot dari platform, aplikasi menyediakan mekanisme impor berkas <code>cookies.txt</code> lokal menggunakan <strong>Storage Access Framework (SAF)</strong> yang menjaga keamanan akun pengguna secara privat di dalam <em>sandbox</em> aplikasi.</p>
            <p>Proses unduhan dan transkoding yang memakan waktu dijalankan di dalam <strong>Foreground Service</strong> Android dengan notifikasi status progres interaktif real-time. Hasil akhir audio beserta metadata ID3 lengkap (judul, nama artis, dan cover art album) diekspor langsung ke folder publik <code>Music/YTDownloader</code> menggunakan <strong>Android MediaStore API</strong> yang sepenuhnya mematuhi regulasi <em>Scoped Storage</em> modern.</p>

            <h3>Tech Stack</h3>
            <ul>
                <li><strong>Bahasa & Framework:</strong> Kotlin, Android SDK (minSdk 24 hingga target Android 16 / API 36), Jetpack Compose, Material Design 3.</li>
                <li><strong>Core Engine & Binaries:</strong> youtubedl-android, yt-dlp native runtime, FFmpeg binary (audio demuxing & transcoding).</li>
                <li><strong>Format Audio:</strong> MP3, M4A, OPUS, FLAC, Vorbis (dengan ID3 Tagging & Embedded Album Art).</li>
                <li><strong>Sistem File & Keamanan:</strong> Android MediaStore API (Scoped Storage compliant ke <code>Music/YTDownloader</code>), Storage Access Framework (SAF) untuk impor cookies.txt.</li>
                <li><strong>Layanan & Konkurensi:</strong> Android Foreground Service dengan notifikasi progres persentase real-time, Kotlin Coroutines.</li>
                <li><strong>Pembaruan & Distribusi:</strong> In-App Auto Update dari GitHub Releases API via OkHttp.</li>
            </ul>

            <h3>Fitur-Fitur Utama</h3>
            <ul>
                <li><strong>Eksekusi On-Device Murni:</strong> Ekstraksi dan transkoding audio berjalan sepenuhnya di dalam ponsel pengguna tanpa transmisi data ke server backend pihak ketiga.</li>
                <li><strong>Pilihan Format Audio Luas:</strong> Dukungan konversi audio ke format MP3 (fleksibel), M4A (kompak), OPUS (efisien), hingga FLAC (lossless kualitas studio).</li>
                <li><strong>Penyematan Metadata & Cover Art Otomatis:</strong> Menghasilkan berkas audio rapi dengan tag judul lagu, artis, serta gambar sampul album tersemat otomatis agar langsung terbaca di pemutar musik apa pun.</li>
                <li><strong>Impor Cookies Aman (SAF):</strong> Fitur impor cookies.txt lokal untuk melewati pembatasan usia (age-restricted) dan verifikasi bot tanpa risiko pembajakan akun.</li>
                <li><strong>Folder Tujuan Publik Rapi:</strong> Berkas musik tersimpan langsung di folder publik <code>Music/YTDownloader</code> sehingga langsung terindeks di pemutar musik favorit perangkat.</li>
                <li><strong>Pengunduhan di Latar Belakang:</strong> Tetap mengunduh dan melakukan transkoding meskipun aplikasi diminimalkan berkat Foreground Service dengan notifikasi progres informatif.</li>
                <li><strong>In-App Auto Update:</strong> Otomatis memeriksa ketersediaan rilis baru dan mengunduh pembaruan langsung dari repositori GitHub.</li>
            </ul>
        `
    }
};
