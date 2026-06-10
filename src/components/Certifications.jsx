export default function Certifications() {
  const certifications = [
    {
      title: 'Full Stack Web Development (MERN)',
      issuer: 'Smart Bridge',
      date: '',
      icon: '⚛️',
      credentialId: '',
      link: 'https://drive.google.com/file/d/1hrqW3hirdC_eRzfyhZWkN4wYwIPfppBO/view?usp=drivesdk'
    },
    {
      title: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services (AWS)',
      date: '',
      icon: '☁️',
      credentialId: '',
      link: 'https://drive.google.com/file/d/1Ne06Z_rgytGeBtej4oNZUX62bmYvAE-X/view?usp=drivesdk'
    }
  ]

  return (
    <section id="certifications" className="py-20 px-4 bg-dark-bg">
      <div className="max-w-6xl mx-auto">
        <h2 className="section-title">Certifications</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="skill-card flex flex-col h-full"
            >
              <div className="text-5xl mb-4">{cert.icon}</div>
              <h3 className="text-lg font-bold text-white mb-2">{cert.title}</h3>
              <p className="text-primary-400 text-sm font-semibold mb-2">{cert.issuer}</p>
              <p className="text-gray-400 text-sm mb-2">{cert.date}</p>
              <p className="text-gray-500 text-xs mb-4 font-mono">{cert.credentialId}</p>
              <a
                href={cert.link}
                target="_blank"
                rel="noreferrer"
                className="mt-auto inline-flex items-center text-primary-400 hover:text-primary-300 transition text-sm"
              >
                View Credential →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
