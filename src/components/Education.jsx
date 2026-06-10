export default function Education() {
  const education = [
    {
      school: 'Rajeev Gandhi Memorial College of Engineering & Technology, Nandyal',
      degree: 'B.Tech in CSE',
      specialization: '',
      year: '2023 - 2027',
      cgpa: '8.7 CGPA',
      details: 'Focused on web development, and data structures with hands-on projects'
    },
    {
      school: 'Raos junior college, nandyal',
      degree: 'intermediate',
      specialization: '',
      year: '2023',
      cgpa: '9.6',
      details: 'Completed higher secondary with strong scores in Maths stream'
    },
    {
      school: 'Sri Ravi Krian High School, Banganapalli',
      degree: 'Secondary School (SSC)',
      specialization: '',
      year: '2021',
      cgpa: '10.0',
      details: 'Completed secondary education with top grades'
    }
  ]

  return (
    <section id="education" className="py-20 px-4 bg-gradient-dark">
      <div className="max-w-6xl mx-auto">
        <h2 className="section-title">Education</h2>

        <div className="space-y-6">
          {education.map((edu, index) => (
            <div key={index} className="glass-effect p-8 rounded-xl hover:bg-opacity-10 transition">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">{edu.degree}</h3>
                  <p className="text-primary-400 font-semibold mb-1">{edu.school}</p>
                  <p className="text-gray-400">{edu.specialization}</p>
                </div>
                <div className="text-right">
                  <p className="text-primary-300 font-bold text-lg">{edu.cgpa}</p>
                  <p className="text-gray-400 text-sm">{edu.year}</p>
                </div>
              </div>
              <p className="text-gray-300">{edu.details}</p>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="py-20 px-4 bg-gradient-dark">
          <div className="skill-card">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <span>🎓</span> Achievements
            </h3>
            <ul className="text-gray-300 space-y-2">
              <li>• Intermediate Campus Topper in my college.</li>
              <li>•Participated as a Volunteer in a Hackathon, assisting in event coordination and support.</li>
              <li>• Active in Coding Competitions</li>
              <li>• Cre8 club Member</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
