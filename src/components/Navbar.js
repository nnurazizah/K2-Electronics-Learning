
export function Navbar() {
  return `
    <nav class="navbar">
      <div class="nav-brand">
        <span class="brand-icon">⚡</span>
        <span>K2 Electronics</span>
      </div>

      <div class="nav-menu">
        <a href="#home" class="active">Home</a>
        <a href="#materi">Materi</a>
        <a href="#tutorial">Tutorial</a>
        <a href="#simulasi">Simulasi</a>
        <a href="#about">Tentang</a>
      </div>

      <button class="nav-button">
        Mulai Belajar
      </button>
    </nav>
  `
}
