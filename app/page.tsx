export default function VAPortfolio() {
  const projects = [
    {
      title: 'Data Entry & Spreadsheet Management',
      description:
        'Organized customer information, cleaned spreadsheets, formatted tables, and managed accurate data records using Excel and Google Sheets.',
    },
    {
      title: 'Web Research & Lead Collection',
      description:
        'Collected business information including company names, websites, emails, and social media profiles for lead generation projects.',
    },
    {
      title: 'Email & Calendar Management',
      description:
        'Managed inbox organization, scheduling, follow-ups, and appointment tracking to improve productivity and communication.',
    },
  ];

  const skills = [
    'Data Entry',
    'Google Sheets',
    'Microsoft Excel',
    'Internet Research',
    'Email Management',
    'Calendar Scheduling',
    'Customer Support',
    'File Organization',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-gray-200 text-gray-900 p-6">
      <div className="max-w-6xl mx-auto">
        <header className="bg-white/90 backdrop-blur-sm border border-gray-200 rounded-3xl shadow-2xl p-10 mb-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
           <img
  src="/profile.jpg"
  alt="Profile"
  className="w-40 h-40 rounded-full object-cover border-4 border-white shadow-2xl"
/>

            <div>
              <h1 className="text-4xl font-bold mb-3">Maryzza Manzano</h1>

              <p className="text-lg text-gray-600 mb-4 max-w-2xl">
                Entry-Level Virtual Assistant helping businesses stay organized
                with data entry, admin support, internet research, and
                scheduling assistance.
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href="mailto:mgmnzno@gmail.com"
                  className="bg-black text-white px-5 py-3 rounded-2xl hover:opacity-90 transition"
                >
                  Contact Me
                </a>

                <a
                  href="#projects"
                  className="border border-black px-5 py-3 rounded-2xl hover:bg-black hover:text-white transition"
                >
                  View Projects
                </a>
              </div>
            </div>
          </div>
        </header>

        <section className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-3xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-4">About Me</h2>

            <p className="text-gray-700 leading-7">
              I help businesses stay organized through accurate data entry, internet research, email management, and scheduling support. I am reliable, organized, and eager to learn new tools..
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-4">Skills</h2>

            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="bg-gradient-to-r from-slate-200 to-gray-100 px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:shadow-md transition"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="mb-8">
          <h2 className="text-3xl font-bold mb-6">Portfolio Projects</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div
                key={project.title}
                className="bg-white/90 backdrop-blur-sm border border-gray-200 rounded-3xl shadow-xl p-6 hover:-translate-y-2 hover:shadow-2xl transition duration-300"
              >
                <h3 className="text-xl font-semibold mb-3">
                  {project.title}
                </h3>

                <p className="text-gray-600 leading-6">
                  {project.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-3xl shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold mb-6">Tools I Use</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'Google Sheets',
              'Microsoft Excel',
              'Google Docs',
              'ChatGpt',
              'Email Management',
              'Google Calendar',
              'Gmail',
            ].map((tool) => (
              <div
                key={tool}
                className="bg-gray-100 rounded-2xl p-4 text-center font-medium"
              >
                {tool}
              </div>
            ))}
          </div>
        </section>

        <footer className="bg-gradient-to-r from-black via-gray-900 to-slate-800 text-white rounded-3xl p-8 text-center shadow-2xl">
          <h2 className="text-2xl font-bold mb-3">
            Let’s Work Together
          </h2>

          <p className="mb-4 text-gray-300">
            Available for freelance Virtual Assistant and administrative support
            work.
          </p>

          <div className="space-y-2">
            <p>Email: mgmnzno@gmail.com</p>
            <a
  href="https://www.linkedin.com/in/mgmanzano/"
  target="_blank"
  className="text-blue-400 underline"
>
  LinkedIn Profile
</a>
          </div>
        </footer>
      </div>
    </div>
  );
}