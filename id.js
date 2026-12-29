// Project data; preview markup is rendered inside each card's thumbnail.
const projects = [
  {
    id: "perdiknas",
    name: "Perdiknas Web App",
    type: "APLIKASI WEB",
    summary: "Landing page dan dashboard administrasi yayasan.",
    status: "Pengembangan",
    detail:
      "Saya merancang dan mengembangkan landing page (beranda, tentang Perdiknas, unit kerja, login) serta dashboard administrasi untuk mengelola data pegawai, surat masuk dan keluar, dan arsip aset. Login memakai token, dengan desain yang mengikuti identitas visual resmi Perdiknas.",
    tech: "React · Vite · React Router · Node.js · Express.js · MySQL · Prisma ORM",
  },
  {
    id: "staff-data",
    name: "Aplikasi Data Kepegawaian",
    type: "GOOGLE APPS SCRIPT",
    summary: "Pengelolaan data dosen, guru, dan pegawai.",
    status: "Sudah diterapkan",
    detail:
      "Aplikasi untuk mengelola data dosen, guru, dan pegawai dengan Google Sheets sebagai database dan login akun Google. Data disusun dalam satu sheet global pusat, juga dipisah per unit kerja dan kategori pegawai untuk memudahkan pelaporan.",
    tech: "Google Apps Script · Google Sheets · Login akun Google",
  },
  {
    id: "finance-tracker",
    name: "Pencatat Keuangan Pribadi",
    type: "PROYEK PRIBADI",
    summary: "Catat pemasukan, pengeluaran, dan transfer antar akun.",
    status: "Proyek pribadi",
    detail:
      "Aplikasi berbasis web untuk mencatat pemasukan dan pengeluaran, memindahkan dana antar akun, dan melihat dashboard grafik keuangan. Mendukung mode terang dan gelap, dikembangkan di lingkungan Linux Ubuntu (WSL).",
    tech:
      "React · Vite · React Router · SweetAlert2 · Node.js · Express.js · MySQL · Prisma ORM",
  },
];
// Chart bar heights (%) for the dashboard previews.
const barHeights = [22, 34, 29, 41, 36, 50, 56, 48, 62, 70, 66, 82];
const bars = barHeights.map((h) => `<i style="height:${h}%"></i>`).join("");

const previews = [
  // Perdiknas dashboard
  `<div class="mock">
    <header><b>◈ &nbsp; Perdiknas</b></header>
    <div class="dash">
      <div class="side">Dashboard<br>Unit kerja<br>Pegawai<br>Surat<br>Arsip</div>
      <div>
        <b>Dashboard Yayasan</b>
        <div class="metrics"><i>Unit kerja</i><i>Pegawai</i><i>Arsip</i></div>
        <small>Statistik tahunan</small>
        <div class="bars">${bars}</div>
      </div>
    </div>
  </div>`,
  // Staff data spreadsheet
  `<div class="mock sheet">
    <header><b>Data kepegawaian</b></header>
    <table>
      <tr><th>Nama</th><th>Unit kerja</th><th>Kategori</th></tr>
      <tr><td>Data 01</td><td>Unit A</td><td>Dosen</td></tr>
      <tr><td>Data 02</td><td>Unit B</td><td>Guru</td></tr>
      <tr><td>Data 03</td><td>Unit A</td><td>Pegawai</td></tr>
      <tr><td>Data 04</td><td>Unit C</td><td>Guru</td></tr>
    </table>
    <small>Global · Per unit · Per kategori</small>
  </div>`,
  // Finance tracker dashboard
  `<div class="mock">
    <header><b>Keuangan</b></header>
    <b>Ringkasan keuangan</b>
    <div class="metrics"><i>Pemasukan</i><i>Pengeluaran</i><i>Transfer</i></div>
    <small>Grafik bulanan</small>
    <div class="bars">${bars}</div>
  </div>`,
];
const copy = {
  stage: "Tahap",
  illustration: "Visual proyek merupakan ilustrasi antarmuka.",
  sending: "Mengirim pesan…",
  sent: "Pesan Anda sudah tersimpan. Terima kasih sudah menghubungi saya.",
  error: "Pesan belum terkirim. Periksa koneksi dan coba lagi.",
};
