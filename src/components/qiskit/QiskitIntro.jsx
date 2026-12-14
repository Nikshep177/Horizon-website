export default function QiskitIntro() {
  return (
    <section className="qiskit-section">
      <h2 className="qiskit-section__title">Welcome to Qiskit Fallfest 2026!</h2>

      <p className="qiskit-body" style={{ marginBottom: '1.5rem' }}>
        Hi Junta! Welcome to Qiskit Fallfest 2026. Qiskit Fallfest is a collection of events
        related to Quantum computing and Quantum information supported by IBM and organized by
        various institutes across the world.
      </p>

      <p className="qiskit-body" style={{ marginBottom: '1.5rem' }}>
        Last year Horizon club along with Quantum computing society of IITM hosted Qiskit
        Fallfest in IITM. Various events related to Quantum computing and Quantum key
        distribution using Qiskit were conducted and concluded with a Hackathon.
      </p>

      <p className="qiskit-body" style={{ marginBottom: '1.5rem' }}>
        We are back this year. This year we have planned to conduct sessions related to Open
        quantum systems, Error correction and Optimization using Quantum computers. We have
        also planned fun tasks and exercises to keep the learning process engaging and fun.
      </p>

      <div className="qiskit-panel qiskit-panel--accent" style={{ marginBottom: '1.5rem' }}>
        <h3 className="qiskit-section__title" style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>
          What you gain through the Fallfest
        </h3>
        <ul className="qiskit-highlight-list">
          <li>Introductory knowledge in Quantum computation and Quantum information.</li>
          <li>Error correction and error mitigation in Quantum computing.</li>
          <li>Domain knowledge of existing quantum computing hardware and their capabilities.</li>
        </ul>
      </div>

      <p className="qiskit-body" style={{ marginBottom: '1.5rem' }}>
        Participation is <strong>free of cost</strong>. Every participant with considerable
        involvement in sessions shall receive{' '}
        <strong>certificates authorized by IBM</strong>.
      </p>

      <div className="qiskit-panel qiskit-panel--highlight" style={{ marginBottom: '2rem' }}>
        <h3 className="qiskit-section__title" style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>
          Session Overview
        </h3>
        <p className="qiskit-body" style={{ fontSize: '1rem', color: 'var(--color-text)', opacity: 0.5 }}>
          Event has Ended
        </p>
      </div>

      <blockquote className="qiskit-quote">
        <span className="qiskit-quote__text">&quot;WINTER IS COMING !!&quot;</span>
        <cite>— But first comes the fall ....</cite>
      </blockquote>
    </section>
  );
}