// ===== VocaPath - Navigator Karir SMK =====
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initParticles();
  initScrollAnimations();
  initChatbot();
  initDiscoveryTest();
  initDashboardBars();
});

// ===== NAVBAR =====
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('active');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
    });
  });
}

// ===== PARTICLES =====
function initParticles() {
  const container = document.querySelector('.hero-particles');
  if (!container) return;
  const colors = ['#6C5CE7', '#00CEC9', '#FD79A8', '#FDCB6E', '#A29BFE'];
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 6 + 2;
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    p.style.left = Math.random() * 100 + '%';
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.animationDuration = (Math.random() * 15 + 10) + 's';
    p.style.animationDelay = (Math.random() * 10) + 's';
    container.appendChild(p);
  }
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

// ===== CHATBOT =====
function initChatbot() {
  const toggle = document.getElementById('chatbot-toggle');
  const win = document.getElementById('chatbot-window');
  const input = document.getElementById('chat-input');
  const sendBtn = document.getElementById('chat-send');
  const messages = document.getElementById('chatbot-messages');
  if (!toggle) return;

  const responses = {
    'jurusan': 'Di SMK kami, tersedia 6 jurusan unggulan: Teknik Pengelasan, Teknik Mekatronika, TKJ, DPIB, TKR, dan Pemasaran. Mau tahu lebih lanjut tentang jurusan mana? 😊',
    'tes': 'Kamu bisa memulai tes bakat di menu Discovery Center! Ada 3 tahap: Tes RIASEC, Tes Bakat Spesifik, dan Matching Engine yang akan mencocokkan profilmu dengan jurusan terbaik.',
    'modul': 'Buka menu Ruang Belajar untuk mengakses modul PDF, jobsheet, dan video tutorial. Semua materi bisa diunduh untuk belajar offline! 📚',
    'simulasi': 'Di Voca-Lab, kamu bisa mencoba simulasi PLC, virtual workshop, dan lainnya. Ini ruang aman untuk belajar tanpa takut salah! 🔧',
    'lomba': 'Cek Competition Hub untuk info terbaru tentang LKS, O2SN, dan lomba kewirausahaan. Jika skor tesmu tinggi, guru akan mendapat notifikasi untuk membimbingmu!',
    'help': 'Aku bisa membantu kamu dengan:\n• Info jurusan\n• Cara mengikuti tes bakat\n• Mengakses modul belajar\n• Info simulasi Voca-Lab\n• Info lomba\nKetik salah satu topik di atas! 🚀',
    'halo': 'Halo! 👋 Aku Voca-Bot, asisten virtualmu di VocaPath. Aku siap membantumu menemukan jalur karier terbaikmu! Ketik "help" untuk melihat apa saja yang bisa aku bantu.',
    'hai': 'Hai! 👋 Selamat datang di VocaPath! Aku Voca-Bot, siap membantumu. Ketik "help" untuk daftar topik yang bisa kubantu!'
  };

  toggle.addEventListener('click', () => {
    win.classList.toggle('active');
    if (win.classList.contains('active') && messages.children.length === 0) {
      addBotMessage('Halo! 👋 Aku Voca-Bot, asisten virtual VocaPath. Aku siap membantumu menjelajahi potensi kariermu! Ketik "help" untuk melihat bantuan.');
    }
  });

  function sendMessage() {
    const text = input.value.trim();
    if (!text) return;
    addUserMessage(text);
    input.value = '';
    setTimeout(() => {
      const lower = text.toLowerCase();
      let reply = 'Maaf, aku belum mengerti pertanyaan itu. Coba ketik "help" untuk melihat topik yang bisa kubantu! 😊';
      for (const [key, val] of Object.entries(responses)) {
        if (lower.includes(key)) { reply = val; break; }
      }
      addBotMessage(reply);
    }, 800);
  }

  sendBtn.addEventListener('click', sendMessage);
  input.addEventListener('keypress', e => { if (e.key === 'Enter') sendMessage(); });

  function addBotMessage(text) {
    const div = document.createElement('div');
    div.className = 'chat-msg bot';
    div.textContent = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }
  function addUserMessage(text) {
    const div = document.createElement('div');
    div.className = 'chat-msg user';
    div.textContent = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }
}

// ===== DISCOVERY TEST =====
function initDiscoveryTest() {
  const startBtn = document.getElementById('start-test-btn');
  const modal = document.getElementById('test-modal');
  const closeBtn = document.getElementById('test-modal-close');
  if (!startBtn || !modal) return;

  const questions = [
    { q: 'Kamu lebih suka aktivitas yang melibatkan...', opts: [
      { text: 'Bekerja dengan tangan, merakit, dan memperbaiki benda', type: 'R' },
      { text: 'Menyelidiki, menganalisis, dan memecahkan masalah', type: 'I' },
      { text: 'Berkreasi, mendesain, dan berimajinasi', type: 'A' },
      { text: 'Membantu orang lain dan bekerja dalam tim', type: 'S' },
      { text: 'Memimpin proyek dan mengambil keputusan', type: 'E' },
      { text: 'Mengorganisir data dan mengikuti prosedur', type: 'C' }
    ]},
    { q: 'Di waktu luang, kamu lebih memilih...', opts: [
      { text: 'Membongkar gadget untuk melihat cara kerjanya', type: 'R' },
      { text: 'Membaca artikel sains atau teknologi', type: 'I' },
      { text: 'Menggambar, mendesain, atau membuat konten kreatif', type: 'A' },
      { text: 'Menjadi sukarelawan atau mentor teman', type: 'S' },
      { text: 'Berjualan online atau membuat bisnis kecil', type: 'E' },
      { text: 'Membuat spreadsheet atau mengatur jadwal', type: 'C' }
    ]},
    { q: 'Pekerjaan impianmu lebih dekat dengan...', opts: [
      { text: 'Teknisi mesin, welder, atau mekanik handal', type: 'R' },
      { text: 'Programmer, data analyst, atau network engineer', type: 'I' },
      { text: 'Arsitek, desainer interior, atau animator 3D', type: 'A' },
      { text: 'Konsultan, guru, atau HR manager', type: 'S' },
      { text: 'Entrepreneur, marketing manager, atau sales leader', type: 'E' },
      { text: 'Akuntan, admin, atau quality control', type: 'C' }
    ]},
    { q: 'Dalam sebuah proyek kelompok, kamu biasanya...', opts: [
      { text: 'Langsung mengerjakan bagian teknis dan praktek', type: 'R' },
      { text: 'Melakukan riset dan menyiapkan strategi', type: 'I' },
      { text: 'Merancang tampilan visual dan presentasi', type: 'A' },
      { text: 'Memastikan semua anggota nyaman dan terlibat', type: 'S' },
      { text: 'Memimpin tim dan membagi tugas', type: 'E' },
      { text: 'Membuat timeline dan memastikan semua teratur', type: 'C' }
    ]},
    { q: 'Lingkungan kerja yang paling kamu sukai...', opts: [
      { text: 'Workshop atau bengkel dengan alat-alat teknis', type: 'R' },
      { text: 'Lab komputer dengan jaringan dan server', type: 'I' },
      { text: 'Studio desain dengan software kreatif', type: 'A' },
      { text: 'Ruang kolaborasi yang ramai dan interaktif', type: 'S' },
      { text: 'Ruang meeting untuk negosiasi dan presentasi', type: 'E' },
      { text: 'Kantor rapi dengan sistem yang terstruktur', type: 'C' }
    ]}
  ];

  let currentQ = 0;
  let scores = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };

  startBtn.addEventListener('click', () => {
    currentQ = 0;
    scores = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    modal.classList.add('active');
    renderQuestion();
  });

  closeBtn.addEventListener('click', () => modal.classList.remove('active'));
  modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('active'); });

  function renderQuestion() {
    const container = document.getElementById('test-content');
    if (currentQ >= questions.length) { showResult(container); return; }
    const q = questions[currentQ];
    const progress = ((currentQ) / questions.length) * 100;
    container.innerHTML = `
      <div class="test-progress"><div class="test-progress-fill" style="width:${progress}%"></div></div>
      <div class="test-question">
        <p style="color:var(--text-muted);font-size:0.85rem;margin-bottom:8px;">Pertanyaan ${currentQ + 1} dari ${questions.length}</p>
        <h3>${q.q}</h3>
        <div class="test-options">${q.opts.map((o, i) =>
          `<div class="test-option" data-index="${i}" data-type="${o.type}">${o.text}</div>`
        ).join('')}</div>
      </div>`;
    container.querySelectorAll('.test-option').forEach(opt => {
      opt.addEventListener('click', () => {
        scores[opt.dataset.type]++;
        currentQ++;
        renderQuestion();
      });
    });
  }

  function showResult(container) {
    const jurusanMap = {
      'Teknik Pengelasan': { types: ['R'], color: '#E17055' },
      'Teknik Mekatronika': { types: ['R', 'I'], color: '#00CEC9' },
      'TKJ': { types: ['I', 'C'], color: '#6C5CE7' },
      'DPIB': { types: ['A', 'I'], color: '#FDCB6E' },
      'TKR': { types: ['R'], color: '#00B894' },
      'Pemasaran': { types: ['E', 'S'], color: '#FD79A8' }
    };
    const maxScore = questions.length;
    const results = {};
    for (const [name, info] of Object.entries(jurusanMap)) {
      const avg = info.types.reduce((s, t) => s + scores[t], 0) / info.types.length;
      results[name] = Math.round((avg / maxScore) * 100);
    }
    const sorted = Object.entries(results).sort((a, b) => b[1] - a[1]);
    const topMatch = sorted[0];

    container.innerHTML = `
      <div class="test-progress"><div class="test-progress-fill" style="width:100%"></div></div>
      <div class="test-result">
        <div style="font-size:3rem;margin-bottom:16px;">🎯</div>
        <h3>Hasil Tes RIASEC-mu!</h3>
        <p style="color:var(--text-muted);margin-bottom:8px;">Jurusan paling cocok untukmu:</p>
        <p style="font-size:1.5rem;font-weight:800;background:var(--gradient-1);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:24px;">${topMatch[0]} (${topMatch[1]}%)</p>
        <div class="result-bars">
          ${sorted.map(([name, pct]) => `
            <div class="result-bar-item">
              <div class="result-bar-label"><span>${name}</span><span>${pct}%</span></div>
              <div class="result-bar"><div class="result-bar-fill" style="width:${pct}%;background:${jurusanMap[name].color}"></div></div>
            </div>
          `).join('')}
        </div>
        <button class="btn btn-primary" style="margin-top:24px;" onclick="document.getElementById('test-modal').classList.remove('active')">Tutup & Lanjutkan Eksplorasi →</button>
      </div>`;
  }
}

// ===== DASHBOARD BARS =====
function initDashboardBars() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.dash-bar-fill').forEach(bar => {
          bar.style.width = bar.dataset.width;
        });
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.dashboard-preview').forEach(el => observer.observe(el));
}
