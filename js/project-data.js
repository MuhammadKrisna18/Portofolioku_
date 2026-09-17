export const projectsData = {
    'siakad-pro': {
        title: 'SIAKAD Pro',
        type: 'Fullstack Application',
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
        type: 'Fullstack Application',
        content: `
            <h3>Gambaran Umum</h3>
            <p>K-Social 1.2 adalah aplikasi media sosial fullstack yang dibangun menggunakan <strong>SvelteKit</strong> sebagai framework utama dengan <strong>Svelte 5</strong> untuk frontend dan <strong>TypeScript</strong> di seluruh stack. Database menggunakan <strong>PostgreSQL</strong> via <strong>Drizzle ORM</strong>.</p>
            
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
    'candipiroai': {
        title: 'CandipiroAI',
        type: 'AI-powered Assistant',
        content: `
            <h3>Arsitektur Sistem</h3>
            <p>CandipiroAI adalah Single Page Application (SPA) modern yang dibangun di atas <strong>Next.js 15 (App Router)</strong>. Sistem mengikuti pola client-server terpisah: rendering UI melalui React Client Components ("use client"), dan proxy AI eksternal melalui API Route di <code>/api/chat</code>. Aplikasi merender satu komponen utama <code>ChatInterface</code> sebagai pusat interaksi.</p>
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
        type: 'Desktop Application',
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
    }
};
