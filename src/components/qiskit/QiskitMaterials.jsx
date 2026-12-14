export default function QiskitMaterials() {
  const lectureVideos = [
    {
      title: 'Basics of Quantum Computing',
      url: 'https://www.youtube.com/watch?v=7Vjq-AqGnhA',
    },
    {
      title: 'Introduction to Density matrices and Basic Quantum Circuits - Part 1',
      url: 'https://www.youtube.com/watch?v=qUHjKEg7EoE',
    },
    {
      title: 'Lecture Video 3',
      url: '/assets/qiskit-documents/lecture3.pdf',
    },
  ];

  const materials = [
    {
      title: 'Tutorial 1',
      url: '/assets/qiskit-documents/QiskitFallFest_Tutorial_1.pdf',
    },
    {
      title: 'Tutorial 2',
      url: '/assets/qiskit-documents/QiskitFallFest_Tutorial_2.pdf',
    },
    {
      title: 'Reference Guide',
      url: '/assets/qiskit-documents/reference.pdf',
    },
  ];

  return (
    <section className="qiskit-section">
      <h2 className="qiskit-section__title" style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>
        Materials &amp; Lecture Notes
      </h2>

      {/* Lecture Videos Section with big subheading */}
      <div className="qiskit-panel" style={{ marginBottom: '1.5rem' }}>
        <h3 className="qiskit-section__title" style={{ fontSize: '1.5rem', margin: '0', color: 'var(--color-text)' }}>
          Lecture Videos
        </h3>
      </div>

      <div className="qiskit-calendar__list" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, 1fr)', gap: '1.5rem' }}>
        {lectureVideos.map((video, index) => (
          <div key={index} className="qiskit-calendar__item" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span className="qiskit-calendar__title" style={{ fontWeight: '500', fontSize: '1rem', whiteSpace: 'nowrap' }}>
              {video.title}
            </span>
            <a
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              className="qiskit-btn qiskit-btn--secondary"
            >
              {'{'}
              {video.url.startsWith('http') ? (
                <>
                  <i className="fa-brands fa-youtube" style={{ marginRight: '0.5rem' }} />
                  Watch
                </>
              ) : (
                <>
                  <i className="fa-solid fa-file-pdf" style={{ marginRight: '0.5rem' }} />
                  Download
                </>
              )}
              {'}'}
            </a>
          </div>
        ))}
      </div>

      {/* Materials Section */}
      <div className="qiskit-panel" style={{ marginBottom: '1.5rem' }}>
        <h3 className="qiskit-section__title" style={{ fontSize: '1.5rem', margin: '0', color: 'var(--color-text)' }}>
          Materials
        </h3>
      </div>

      <div className="qiskit-calendar__list" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, 1fr)', gap: '1.5rem' }}>
        {materials.map((material, index) => (
          <div key={index} className="qiskit-calendar__item" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span className="qiskit-calendar__title" style={{ fontWeight: '500', fontSize: '1rem', whiteSpace: 'nowrap' }}>
              {material.title}
            </span>
            <a
              href={material.url}
              target="_blank"
              rel="noopener noreferrer"
              className="qiskit-btn qiskit-btn--secondary"
            >
              {'{'}
              {material.url.startsWith('http') ? (
                <>
                  <i className="fa-brands fa-youtube" style={{ marginRight: '0.5rem' }} />
                  View
                </>
              ) : (
                <>
                  <i className="fa-solid fa-file-pdf" style={{ marginRight: '0.5rem' }} />
                  Download
                </>
              )}
              {'}'}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
