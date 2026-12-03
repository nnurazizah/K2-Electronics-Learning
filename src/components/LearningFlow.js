
export function LearningFlow() {
  const steps = [
    {
      number: '01',
      title: 'Pengenalan',
      description: 'Kenali tujuan pembelajaran dan materi yang akan dipelajari.',
      icon: '✦'
    },
    {
      number: '02',
      title: 'Penyajian Materi',
      description: 'Pelajari konsep elektronika melalui penjelasan bertahap.',
      icon: '▤'
    },
    {
      number: '03',
      title: 'Latihan',
      description: 'Uji pemahaman melalui pertanyaan interaktif.',
      icon: '✎'
    },
    {
      number: '04',
      title: 'Umpan Balik',
      description: 'Dapatkan respons dan penjelasan berdasarkan jawaban.',
      icon: '↗'
    },
    {
      number: '05',
      title: 'Evaluasi',
      description: 'Ukur pencapaian hasil belajar setelah menyelesaikan materi.',
      icon: '◎'
    }
  ]

  return `
    <section class="learning-section" id="tutorial">

      <div class="section-heading">
        <span class="section-label">HOW IT WORKS</span>
        <h2>Your Learning Journey</h2>
        <p>
          Ikuti tahapan pembelajaran interaktif untuk
          memahami elektronika secara mandiri.
        </p>
      </div>

      <div class="learning-grid">
        ${steps.map(step => `
          <article class="learning-card">
            <div class="learning-icon">${step.icon}</div>
            <span class="learning-number">${step.number}</span>
            <h3>${step.title}</h3>
            <p>${step.description}</p>
          </article>
        `).join('')}
      </div>

    </section>
  `
}
