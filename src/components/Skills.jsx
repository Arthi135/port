export default function Skills() {
  const skillsData = [
    {
      category: 'Frontend',
      icon: '🎨',
      skills: ['React.js', 'HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS']
    },
    {
      category: 'Backend',
      icon: '⚙️',
      skills: ['Node.js', 'Express.js', 'REST APIs']
    },
    {
      category: 'Database',
      icon: '🗄️',
      skills: ['MongoDB', 'MySQL', 'SQL Queries']
    },
    {
      category: 'Programming',
      icon: '💻',
      skills: ['Java', 'Data Structures', 'Algorithms (DSA)', 'C', 'Python']
    },
    {
      category: 'Soft Skills',
      skills: ['Team Leadership', 'Problem Solving', 'Adaptability',  'Time Management']
    }
  ]

  return (
    <section id="skills" className="py-20 px-4 bg-gradient-dark">
      <div className="max-w-6xl mx-auto">
        <h2 className="section-title">Skills </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((skillGroup, index) => (
            <div key={index} className="skill-card">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">{skillGroup.icon}</span>
                <h3 className="text-2xl font-bold text-white">{skillGroup.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skillGroup.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="bg-primary-600 bg-opacity-20 border border-primary-500 border-opacity-50 text-primary-300 px-3 py-1 rounded-full text-sm font-medium hover:bg-opacity-40 transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
