import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Here you would typically send the form data to a backend service
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' })
      setSubmitted(false)
    }, 3000)
  }

  const contactMethods = [
    {
      icon: '📧',
      title: 'Email',
      value: 'arthireddy26@gmail.com',
      link: 'mailto:arthireddy26@gmail.com'
    },
    {
      icon: '💼',
      title: 'LinkedIn',
      value: 'linkedin.com/in/bekkamarthi',
      link: 'https://www.linkedin.com/in/arthi-bekkam/'
    },
    {
      icon: '🐙',
      title: 'GitHub',
      value: 'github.com/Arthi135',
      link: 'https://github.com/Arthi135'
    }
 ]

  return (
    <section id="contact" className="py-20 px-4 bg-gradient-dark">
      <div className="max-w-6xl mx-auto">
        <h2 className="section-title">Get In Touch</h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <p className="text-lg text-gray-300 mb-8">
              I'm always interested in hearing about new projects and opportunities. Whether you have a question or just want to chat, feel free to reach out!
            </p>

            <div className="space-y-4">
              {contactMethods.map((method, index) => (
                <a
                  key={index}
                  href={method.link}
                  className="glass-effect p-6 rounded-xl hover:bg-opacity-10 transition transform hover:scale-105 block"
                >
                  <div className="flex items-start gap-4">
                    <span className="text-3xl mt-1">{method.icon}</span>
                    <div>
                      <h3 className="text-white font-bold text-lg">{method.title}</h3>
                      <p className="text-primary-300 hover:text-primary-200">{method.value}</p>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-effect p-8 rounded-xl">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-white font-semibold mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-dark-bg bg-opacity-50 border border-primary-600 border-opacity-30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary-400 focus:bg-opacity-100 transition"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-white font-semibold mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-dark-bg bg-opacity-50 border border-primary-600 border-opacity-30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary-400 focus:bg-opacity-100 transition"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-white font-semibold mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full bg-dark-bg bg-opacity-50 border border-primary-600 border-opacity-30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary-400 focus:bg-opacity-100 transition"
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-white font-semibold mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full bg-dark-bg bg-opacity-50 border border-primary-600 border-opacity-30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary-400 focus:bg-opacity-100 transition resize-none"
                  placeholder="Your message here..."
                />
              </div>

              <button
                type="submit"
                className="w-full gradient-btn text-white font-bold py-3 rounded-lg transition hover:shadow-xl hover:shadow-primary-600/50"
              >
                {submitted ? 'Message Sent! ✓' : 'Send Message'}
              </button>
            </form>

            {submitted && (
              <div className="mt-4 p-4 bg-green-600 bg-opacity-20 border border-green-600 border-opacity-50 rounded-lg text-green-300">
                ✓ Thank you! I'll get back to you soon.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
