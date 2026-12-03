
export function Materials() {
  const materials = [
    {
      number: '01',
      title: 'BJT',
      subtitle: 'Bipolar Junction Transistor',
      description: 'Pelajari prinsip kerja, karakteristik, dan konfigurasi transistor BJT.',
      icon: '◈',
      level: 'Dasar'
    },
    {
      number: '02',
      title: 'JFET',
      subtitle: 'Junction Field Effect Transistor',
      description: 'Kenali cara kerja transistor JFET dan karakteristik pengendaliannya.',
      icon: '⌁',
      level: 'Menengah'
    },
    {
      number: '03',
      title: 'MOSFET',
      subtitle: 'Metal Oxide Semiconductor FET',
      description: 'Pelajari struktur, prinsip kerja, dan aplikasi MOSFET.',
      icon: '◇',
      level: 'Lanjutan'
    }
  ]

  return `
    <section class="materials-section" id="materi">
      <div class="section-heading">
        <span class="section-label">LEARNING MATERIALS</span>
        <h2>Explore Electronics Materials</h2>
        <p>Pahami konsep elektronika melalui materi yang disusun secara bertahap.</p>
      </div>

      <div class="materials-grid">
        ${materials.map(item => `
          <article class="material-card">
            <div class="material-top">
              <span class="material-icon">${item.icon}</span>
              <span class="material-number">${item.number}</span>
            </div>

            <span class="material-level">${item.level}</span>

            <h3>${item.title}</h3>
            <h4>${item.subtitle}</h4>

            <p>${item.description}</p>

            <a href="#tutorial" class="material-link">
              Pelajari Materi →
            </a>
          </article>
        `).join('')}
      </div>
    </section>
  `
}
