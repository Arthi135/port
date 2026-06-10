export default function Projects() {
  const projects = [
    {
      title: 'Smart – Farmer Assistance Platform',
      description: 'Full-stack MERN application that helps farmers with crop recommendations, weather forecasting, soil analysis, and market price tracking.',
      tech: ['MERN',  'JWT Authentication', 'REST APIs'],
      link: 'https://smartfamer-forntend.vercel.app',
      repo: 'https://github.com/Arthi135/Smartfamer--Forntend',
      image: '🌾'
    },
    {
  title: 'QuickPhish – Phishing Detection Platform',
  description: 'Full-stack security platform that analyzes URLs and detects phishing threats using real-time threat analysis and monitoring.',
  tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'REST APIs', 'Cybersecurity'],
  link: 'https://quick-phish.netlify.app/',
  repo: 'https://github.com/Arthi135/quickphish',
  image: '🛡️'
},
    {
  title: 'SMC-Hospital Management System',
  description: 'Responsive web application providing healthcare information including doctors, medical services, ambulance facilities, and bed availability.',
  tech: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
  repo: 'https://github.com/Arthi135/SMC-healthcare-system',
  image: '🏥'
}
  ]

  return (
    <section id="projects" className="py-20 px-4 bg-dark-bg">
      <div className="max-w-6xl mx-auto">
        <h2 className="section-title">Projects</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div key={index} className="project-card group h-full flex flex-col">
              {/* Project Icon */}
              <div className="text-6xl mb-4">{project.image}</div>

              {/* Project Title */}
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary-400 transition">{project.title}</h3>

              {/* Project Description */}
              <p className="text-gray-400 mb-4 flex-grow">{project.description}</p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="bg-primary-600 bg-opacity-10 border border-primary-500 border-opacity-30 text-primary-300 px-2 py-1 rounded text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-3">
                <a
                  href={project.link}
                  className="flex-1 bg-primary-600 hover:bg-primary-700 text-white py-2 px-3 rounded text-center text-sm font-semibold transition"
                >
                  Live Demo
                </a>
                <a
                  href={project.repo}
                  className="flex-1 border border-primary-600 hover:bg-primary-600 hover:bg-opacity-10 text-primary-400 py-2 px-3 rounded text-center text-sm font-semibold transition"
                >
                  GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
