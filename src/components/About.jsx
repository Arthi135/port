export default function About() {
  const stats = [
    { number: '8.7+', label: 'CGPA' },
    { number: '3+', label: 'Projects' },
    { number: '2+', label: 'Certifications' },
  ]

  return (
  <section id="about" className="py-20 px-4 bg-dark-bg">
    <div className="max-w-6xl mx-auto">
      <h2 className="section-title text-center">About Me</h2>

      <div className="max-w-4xl mx-auto text-center">
        <p className="text-lg text-gray-300 mb-10 leading-relaxed">
          Computer Science student and aspiring MERN Stack Developer with
          knowledge of Java, Data Structures & Algorithms, JavaScript,
          React.js, Node.js, Express.js, and MongoDB. Experienced in
          developing full-stack web applications and solving coding problems
          to strengthen analytical and problem-solving skills. Passionate
          about software development, continuous learning, and building
          scalable web solutions.
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="glass-effect p-4 rounded-lg text-center hover:bg-opacity-10 transition"
            >
              <div className="text-3xl font-bold text-primary-400 mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-gray-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
)
}
