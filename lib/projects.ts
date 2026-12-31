import { contact } from "./site";
const repo = contact.GitHub + "/",
  hf = contact["Hugging Face"],
  db = repo + "dappsql",
  mx = hf + "AxonAI-MX4-2.0",
  knight = repo + "chess-enggine",
  nola = "https://github.com/RamJabbar/NoLa";
export type Project = {
  slug: string;
  name: string;
  type: string;
  intro: string;
  role: string;
  why: string;
  design: string;
  choice: string;
  limits: string;
  alt: string;
  links: [string, string][];
};
export function projects(id: boolean): Project[] {
  const t = (en: string, indo: string) => (id ? indo : en);
  const src = t("Source code", "Kode sumber");
  return [
    {
      slug: "dappsql",
      name: "DappsQL",
      type: t("Database engine", "Mesin basis data"),
      intro: t(
        "A relational database engine in Rust, from the first SQL token to the last byte on disk.",
        "Mesin basis data relasional dalam Rust, dari token SQL pertama hingga byte terakhir di disk.",
      ),
      role: t(
        "Database design & implementation",
        "Desain & implementasi basis data",
      ),
      why: t(
        "What does it take to read one row? I wanted to follow a query through every decision that separates a line of SQL from a page of bytes.",
        "Seberapa banyak pekerjaan di balik pembacaan satu baris data? Saya ingin mengikuti setiap keputusan yang menghubungkan perintah SQL dengan data di disk.",
      ),
      design: t(
        "An embedded Rust session and a PostgreSQL wire protocol v3 server share the same SQL pipeline. After parsing, the planner compares access costs and the executor reads the rows visible to the current MVCC snapshot.",
        "Sesi Rust tertanam dan server dengan protokol PostgreSQL v3 memakai alur SQL yang sama. Setelah parsing, perencana membandingkan biaya akses. Eksekutor lalu membaca baris yang terlihat dalam snapshot MVCC saat itu.",
      ),
      choice: t(
        "A slotted page keeps row references stable while records move during compaction. A write-ahead log supports recovery. The engine snapshots its in-memory B+Tree indexes to disk and rebuilds stale indexes when needed.",
        "Halaman berslot menjaga acuan baris tetap valid saat pemadatan memindahkan rekaman. Write-ahead log mendukung pemulihan. Mesin menyimpan snapshot indeks B+Tree dari memori ke disk dan membangun ulang indeks yang kedaluwarsa.",
      ),
      limits: t(
        "Writes are serialized. Indexes need to fit in memory, and the server has no native TLS. PostgreSQL clients can connect, but SQL compatibility is partial.",
        "Operasi tulis berjalan bergiliran. Indeks harus muat di memori dan server belum mendukung TLS bawaan. Klien PostgreSQL bisa terhubung dengan dukungan SQL yang masih terbatas.",
      ),
      alt: t(
        "An exploded study of stacked storage pages and their record slots.",
        "Ilustrasi tumpukan halaman penyimpanan dan slot rekamannya.",
      ),
      links: [
        [src, db],
        [t("Query trace", "Alur kueri"), db + "/blob/main/docs/query-trace.md"],
        [
          t("Page format", "Format halaman"),
          db + "/blob/main/docs/page-format.md",
        ],
      ],
    },
    {
      slug: "axonai",
      name: "AxonAI",
      type: t("Language models", "Model bahasa"),
      intro: t(
        "Adapters, quantized weights and the practical question of running a language model locally.",
        "Eksperimen dengan adaptor, kuantisasi bobot, dan cara menjalankan model bahasa di perangkat sendiri.",
      ),
      role: t(
        "Fine-tuning, quantization & packaging",
        "Penyetelan model, kuantisasi & distribusi",
      ),
      why: t(
        "Running a model on personal hardware changes the research question. How much of a pretrained model do I need to update, and what do I need to ship?",
        "Perangkat pribadi punya batas memori. Berapa banyak bagian model pralatih yang perlu saya perbarui dan apa saja yang perlu saya distribusikan?",
      ),
      design: t(
        "MX4 2.0 adapts Qwen3-4B. Its published DoRA adapter has rank 32 and targets attention and feed-forward projections. For 7B VERTEX, I fine-tuned Qwen2.5-7B-Instruct with LoRA.",
        "MX4 2.0 mengadaptasi Qwen3-4B. Adaptor DoRA yang dirilis memiliki rank 32 dan menyasar proyeksi attention serta feed-forward. Untuk 7B VERTEX, saya menyetel Qwen2.5-7B-Instruct dengan LoRA.",
      ),
      choice: t(
        "The adapter separates the learned update from the base model. For local inference, the MX4 GGUF releases include Q2_K, Q4_K_M and Q8_0 for runtimes such as llama.cpp. VERTEX is available in Q4_K_M.",
        "Adaptor memisahkan pembaruan hasil pelatihan dari model dasar. Rilis GGUF MX4 menyediakan Q2_K, Q4_K_M dan Q8_0 untuk inferensi lokal lewat runtime seperti llama.cpp. VERTEX tersedia dalam Q4_K_M.",
      ),
      limits: t(
        "Multimodal input is an experimental direction for MX4. The public artifacts here document text generation. Memory use varies with the runtime and context length.",
        "Masukan multimodal masih menjadi arah eksperimen MX4. Artefak publik ini mendokumentasikan generasi teks. Penggunaan memori bergantung pada runtime dan panjang konteks.",
      ),
      alt: t(
        "A generative drawing of values sampled across a continuous surface.",
        "Ilustrasi sampel nilai pada sebuah permukaan kontinu.",
      ),
      links: [
        ["MX4 2.0", mx],
        ["MX4 GGUF", mx + "-GGUF"],
        [t("MX4 adapter", "Adaptor MX4"), mx + "-Adapter"],
        ["7B VERTEX GGUF", hf + "AXONAI-7B-VERTEX-GGUF"],
      ],
    },
    {
      slug: "nola",
      name: "NoLa",
      type: t("Language learning", "Pembelajaran bahasa"),
      intro: t(
        "A classroom and independent language-learning platform with a pronunciation studio in the browser.",
        "Platform belajar bahasa untuk kelas dan belajar mandiri, dengan studio pelafalan di peramban.",
      ),
      role: t(
        "Team project · Audio, inference & offline collaboration",
        "Proyek tim · Audio, inferensi & kolaborasi luring",
      ),
      why: t(
        "Learners need to hear a difference and understand how to produce it. Our team brought classroom practice and individual feedback into one application.",
        "Pelajar perlu mengenali perbedaan bunyi dan memahami cara menghasilkannya. Tim kami menyatukan latihan kelas dan umpan balik individu dalam satu aplikasi.",
      ),
      design: t(
        "I worked on live pronunciation feedback and a Rust DSP module compiled to WebAssembly. YIN estimates pitch and linear prediction estimates vowel formants. The articulation viewer gives learners a reference for tongue and lip placement.",
        "Saya mengerjakan umpan balik pelafalan langsung dan modul DSP Rust yang dikompilasi ke WebAssembly. YIN memperkirakan tinggi nada, sementara prediksi linear memperkirakan forman vokal. Tampilan artikulasi memberi acuan posisi lidah dan bibir.",
      ),
      choice: t(
        "I moved local inference into a worker. Qwen3-0.6B uses WebGPU on compatible devices and can fall back to WASM. I also contributed to the ADK whiteboard agent and WebRTC synchronization on shared networks.",
        "Saya memindahkan inferensi lokal ke worker. Qwen3-0.6B memakai WebGPU pada perangkat yang mendukungnya dan bisa beralih ke WASM. Saya juga berkontribusi pada agen papan tulis ADK dan sinkronisasi WebRTC di jaringan lokal.",
      ),
      limits: t(
        "The default Prana path sends encrypted audio to a remote service for phoneme inference. Offline inference requires a separate model download. Network isolation can prevent peer connections.",
        "Mode bawaan Prana mengirim audio terenkripsi ke layanan jarak jauh untuk inferensi fonem. Mode luring memerlukan unduhan model terpisah. Isolasi antarperangkat dalam jaringan bisa menghambat koneksi.",
      ),
      alt: t(
        "Two articulation targets from NoLa showing the positions for /ŋ/ and /θ/.",
        "Dua contoh posisi artikulasi /ŋ/ dan /θ/ dari NoLa.",
      ),
      links: [
        [t("Application", "Aplikasi"), "https://nola-study.vercel.app/"],
        [src, nola],
        [
          t("My DSP contribution", "Kontribusi DSP saya"),
          nola + "/commit/2745dc21e0610e4d11dd693d02180e7330d1aa42",
        ],
      ],
    },
    {
      slug: "knight",
      name: "Knight-NNUE",
      type: t("Chess engines", "Mesin catur"),
      intro: t(
        "Rook-NNUE and Knight-NNUE are my experiments in neural chess evaluation. This study follows the public Knight v2 evaluator.",
        "Rook-NNUE dan Knight-NNUE adalah eksperimen saya dalam evaluasi catur dengan jaringan saraf. Studi ini membahas evaluator publik Knight v2.",
      ),
      role: t(
        "Engine development & neural evaluation",
        "Pengembangan mesin & evaluasi neural",
      ),
      why: t(
        "A search visits many positions that differ by just one move. Can an evaluator reuse what it already knows about the board?",
        "Pencarian menelusuri banyak posisi yang hanya berbeda satu langkah. Bisakah evaluator memanfaatkan kembali informasi dari posisi sebelumnya?",
      ),
      design: t(
        "Knight updates integer accumulators as pieces move. For each side, the king position selects one of eight buckets. Piece-square features feed 512 hidden values per perspective. A squared clipped ReLU and a game-phase output produce the evaluation.",
        "Knight memperbarui akumulator bilangan bulat saat bidak bergerak. Posisi raja memilih satu dari delapan kelompok untuk tiap sisi. Fitur bidak dan petak menghasilkan 512 nilai tersembunyi per sudut pandang. Aktivasi SCReLU dan keluaran sesuai fase permainan menghasilkan skor.",
      ),
      choice: t(
        "The native C++ UCI engine uses iterative deepening, alpha-beta negamax and quiescence search. The lab pairs the WebAssembly build with the v2 weights in a dedicated worker so the board stays responsive.",
        "Mesin UCI C++ menggunakan iterative deepening, negamax alpha-beta, dan quiescence search. Lab menjalankan versi WebAssembly dengan bobot v2 di worker terpisah agar papan tetap responsif.",
      ),
      limits: t(
        "The v2 evaluation file records 3,154,440 trainable parameters. Its parity test compares evaluator outputs. Playing strength and Rook results remain unverified.",
        "Berkas evaluasi v2 mencatat 3.154.440 parameter yang bisa dilatih. Uji paritasnya membandingkan keluaran evaluator. Kekuatan bermain dan hasil Rook belum terverifikasi.",
      ),
      alt: t(
        "A layered knight silhouette representing incremental position evaluation.",
        "Siluet kuda berlapis untuk menggambarkan evaluasi posisi secara bertahap.",
      ),
      links: [
        [src, knight],
        [
          t("Evaluation file", "Berkas evaluasi"),
          knight + "/blob/main/knight-nnue/results/evaluation-v2.json",
        ],
        ["WebAssembly", knight + "/tree/main/web"],
      ],
    },
    {
      slug: "locus",
      name: "Locus",
      type: t("Agent runtime", "Runtime agen"),
      intro: t(
        "A personal Rust harness for assigning work to AI agents and reviewing what they did from a terminal.",
        "Perangkat Rust pribadi untuk membagi pekerjaan ke agen AI dan memeriksa hasilnya dari terminal.",
      ),
      role: t("Runtime & workflow design", "Desain runtime & alur kerja"),
      why: t(
        "When several tools share a repository, I need to know which task is ready, who owns it and what evidence supports completion.",
        "Saat beberapa alat memakai repositori yang sama, saya perlu tahu tugas mana yang siap, siapa yang bertanggung jawab, dan bukti penyelesaiannya.",
      ),
      design: t(
        "Locus runs on Herdr. A coordinator checks task dependencies and matches keywords with available worker skills. SQLite FTS5 makes stored notes searchable. Markdown export keeps them portable.",
        "Locus berjalan di atas Herdr. Koordinator memeriksa dependensi tugas dan mencocokkan kata kunci dengan kemampuan worker yang tersedia. SQLite FTS5 mendukung pencarian catatan dan ekspor Markdown memudahkan pemindahannya.",
      ),
      choice: t(
        "Assignment and execution are separate actions. The coordinator can record a match without starting an engine. Launching a worker needs approval, and verification can inspect files or run separately permitted tests.",
        "Penugasan dan eksekusi berlangsung terpisah. Koordinator bisa mencatat kecocokan sebelum mesin dijalankan. Peluncuran worker memerlukan persetujuan. Verifikasi dapat memeriksa berkas atau menjalankan pengujian dengan izin tersendiri.",
      ),
      limits: t(
        "The release candidate limits concurrent work to two workers. The screenshots use sample tasks in the real interface. Authenticated provider runs still need end-to-end verification.",
        "Kandidat rilis ini membatasi pekerjaan bersamaan hingga dua worker. Tangkapan layar menggunakan tugas contoh pada antarmuka asli. Eksekusi dengan akun penyedia masih perlu diuji secara menyeluruh.",
      ),
      alt: t(
        "The Herdr task board running Locus with sample tasks.",
        "Papan tugas Locus di Herdr dengan data contoh.",
      ),
      links: [
        [src, repo + "locus"],
        [
          t("Terminal gallery", "Galeri terminal"),
          repo + "locus/blob/main/docs/terminal/INDEX.md",
        ],
      ],
    },
    {
      slug: "bahasa",
      name: "Bahasa Nusantara",
      type: t("Interpreter", "Interpreter"),
      intro: t(
        "An early interpreter that lets Indonesian learners write their first programs with familiar words.",
        "Interpreter awal yang memungkinkan pelajar Indonesia menulis program pertama dengan kata yang akrab.",
      ),
      role: t(
        "Language design & Python implementation",
        "Desain bahasa & implementasi Python",
      ),
      why: t(
        "A beginner is learning two vocabularies at once. I wanted to see how a first lesson would feel if the keywords sounded like everyday instructions.",
        "Pemula mempelajari dua kosakata sekaligus. Saya ingin melihat bagaimana rasanya belajar pemrograman jika kata kuncinya terdengar seperti instruksi sehari-hari.",
      ),
      design: t(
        "The interpreter reads .nus files or an interactive prompt. It translates Indonesian keywords, then passes the resulting source to Python for compilation and execution.",
        "Interpreter membaca berkas .nus atau masukan interaktif. Kata kunci Indonesia diterjemahkan sebelum Python mengompilasi dan menjalankan hasilnya.",
      ),
      choice: t(
        "Before applying keyword replacements, the translator sets aside string literals and comments. That keeps a word like “fungsi” untouched inside a greeting.",
        "Sebelum mengganti kata kunci, penerjemah memisahkan string dan komentar. Dengan begitu, kata seperti “fungsi” di dalam pesan tetap utuh.",
      ),
      limits: t(
        "The translator relies on pattern matching and the Python runtime. Programs have the permissions of the local Python process, so only run trusted code.",
        "Penerjemah bergantung pada pencocokan pola dan runtime Python. Program memiliki izin proses Python lokal, jadi jalankan hanya kode tepercaya.",
      ),
      alt: t(
        "Indonesian keywords for a function that prints a greeting.",
        "Contoh fungsi untuk menampilkan sapaan dengan kata kunci Indonesia.",
      ),
      links: [
        ["PyPI", "https://pypi.org/project/bahasa-nusantara/"],
        [src, repo + "bahasa-nusantara"],
      ],
    },
  ];
}
