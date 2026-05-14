import {
  FaGoogle,
  FaDropbox,
  FaVideo,
} from "react-icons/fa";

import { SiGooglesheets } from "react-icons/si";
import Image from "next/image";

export default function VAPortfolio() {

  const skills = [
    "Data Entry",
    "Google Workspace",
    "Email Management",
    "Scheduling",
    "Web Research",
  ];

  const projects = [
    {
      title: "Data Entry & Spreadsheet Management",
      description:
        "Organized customer information, cleaned spreadsheets, formatted tables, and managed accurate data records using Excel and Google Sheets.",
    },
    {
      title: "Web Research & Lead Collection",
      description:
        "Collected business information including company names, websites, emails, and social media profiles for lead generation projects.",
    },
    {
      title: "Email & Calendar Management",
      description:
        "Managed inbox organization, scheduling, follow-ups, and appointment tracking to improve productivity and communication.",
    },
  ];

  const tools = [
   {
  name: "ChatGPT",
  icon: (
    <Image
      src="/chatgpt.png"
      alt="ChatGPT"
      width={60}
      height={60}
      className="mx-auto"
    />
  ),
  description: "AI assistance for writing, research, and productivity.",
},

    {
  name: "Google Workspace",
  icon: (
    <Image
      src="/googleworkspace.png"
      alt="Google Workspace"
      width={80}
      height={80}
      className="mx-auto"
    />
  ),
  description: "Docs, Gmail, Calendar, and collaboration tools.",

},

    {
      name: "Zoom",
      icon: <FaVideo className="text-blue-400 text-5xl" />,
      description: "Virtual meetings and communication support.",
    },

    {
      name: "Dropbox",
      icon: <FaDropbox className="text-blue-600 text-5xl" />,
      description: "Cloud storage and file organization.",
    },
  ];

  return (
  <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-purple-100 text-gray-900 p-6">
      <div className="max-w-6xl mx-auto">

        <header className="bg-gradient-to-r from-white via-slate-50 to-gray-100 backdrop-blur-sm border border-gray-200 rounded-3xl shadow-2xl p-10 mb-8">
          <div className="flex flex-col items-center text-center gap-8">

            <Image
  src="/profile.jpg"
  alt="Profile"
  width={160}
  height={160}
  className="rounded-full object-cover object-top border-4 border-white hover:scale-105 transition duration-500"
/>

            <div className="flex flex-col items-center">
              <h1 className="text-5xl font-bold mb-3 hover:scale-110 transition duration-300 cursor-pointer">
                Maryzza Manzano
              </h1>

              <p className="text-lg text-gray-600 mb-4 max-w-2xl">
                Entry-Level Virtual Assistant 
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

        <section className="bg-gradient-to-r from-white via-slate-50 to-gray-100 backdrop-blur-sm border border-gray-200 rounded-3xl shadow-2xl p-10 mb-8 animate-fadeIn">

          <div className="bg-white rounded-3xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">👤</span>

              <h2 className="text-2xl font-bold">
                About Me
              </h2>
            </div>

            <p className="text-gray-700 text-lg leading-8 hover:scale-[1.02] transition duration-300">
  I am an Entry-level Virtual Assistant who is willing to learn new
  tools and continuously improve my skills while working. I help
  businesses stay organized through accurate Data entry, Internet
  Research, Email Management, and Scheduling Support. I am reliable,
  organized, detail-oriented, and eager to learn new tools and
  processes.
</p>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">🛠️</span>

              <h2 className="text-2xl font-bold">
                Skills
              </h2>
            </div>

            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="bg-gradient-to-r from-slate-200 to-gray-100 px-4 py-2 rounded-full text-sm font-medium hover:bg-purple-200 hover:scale-105 transition duration-300 cursor-pointer"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

        </section>

        <section id="projects" className="mb-8">
          <h2 className="text-3xl font-bold mb-6">
            Portfolio Projects
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div
  key={project.title}
  className="bg-white/90 backdrop-blur-sm border border-gray-200 rounded-3xl shadow-xl p-6 hover:-translate-y-2 hover:shadow-2xl transition duration-300"
>
                <h3 className="flex items-center gap-2 text-xl font-semibold mb-3">
                  {project.title === "Data Entry & Spreadsheet Management" && "📊 "}
                  {project.title === "Web Research & Lead Collection" && "🔍 "}
                  {project.title === "Email & Calendar Management" && "📅 "}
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
          <h2 className="text-3xl font-bold mb-6">
            Tools I Use
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tools.map((tool) => (
              <div
                key={tool.name}
                className="bg-white rounded-3xl shadow-lg p-6 text-center hover:scale-105 hover:-translate-y-2 transition duration-300"
              >
                <div className="flex justify-center mb-4">
                  {tool.icon}
                </div>

                <h3 className="text-xl font-bold mb-2">
                  {tool.name}
                </h3>

                <p className="text-gray-600 text-sm">
                  {tool.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <footer className="bg-gradient-to-r from-black via-slate-900 to-blue-950 text-white rounded-3xl shadow-2xl p-10">
          <h2 className="text-2xl font-bold mb-3">
            Let’s Work Together
          </h2>

          <p className="mb-4 text-gray-300">
            Available for freelance Virtual Assistant and administrative support work.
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