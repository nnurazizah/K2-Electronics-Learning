
export function About() {
  const features = [
    {
      icon: '▤',
      title: 'Structured Learning',
      description: 'Materi disusun secara sistematis dan bertahap.'
    },
    {
      icon: '✦',
      title: 'Interactive Tutorial',
      description: 'Pembelajaran dilengkapi latihan dan umpan balik.'
    },
    {
      icon: '◈',
      title: '3D Visualization',
      description: 'Visualisasi komponen elektronika melalui teknologi AR.'
    }
  ]

  const members = [
    {
      name: 'Nur Azizah',
      nim: '24065051'
    },
    {
      name: 'Muhammad Rizky Fadillah',
      nim: '24065047'
    },
    {
      name: 'Revan Andesco',
      nim: '24065052'
    },
    {
      name: 'Haikal Agus Rizal',
      nim: '24065036'
    },
    {
      name: 'Khairil Azmi',
      nim: '24065041'
    }
  ]

  return `
    <section class="about-section" id="about">

      <div class="section-heading">
        <span class="section-label">ABOUT THE PLATFORM</span>
        <h2>Learn Electronics in a Better Way</h2>
        <p>
          K2 Electronics Learning merupakan media pembelajaran
          digital yang dirancang untuk membantu peserta didik
          memahami konsep elektronika secara mandiri,
          interaktif, dan terstruktur.
        </p>
      </div>

      <div class="about-grid">
        ${features.map(feature => `
          <article class="about-card">
            <div class="about-icon">${feature.icon}</div>
            <h3>${feature.title}</h3>
            <p>${feature.description}</p>
          </article>
        `).join('')}
      </div>

      <div class="team-section">
        <div class="section-heading">
          <span class="section-label">DEVELOPMENT TEAM</span>
          <h2>Meet Our Team</h2>
          <p>
            Dikembangkan oleh Kelompok 2
            Pendidikan Teknik Elektronika.
          </p>
        </div>

        <div class="team-grid">
          ${members.map((member, index) => `
            <article class="team-card">
              <div class="team-avatar">
                ${member.name.charAt(0)}
              </div>

              <span class="team-number">
                MEMBER 0${index + 1}
              </span>

              <h3>${member.name}</h3>
              <p>NIM. ${member.nim}</p>
            </article>
          `).join('')}
        </div>
      </div>

    </section>
  `
}
