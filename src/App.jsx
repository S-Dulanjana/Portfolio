import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiDownload,
  FiPhone,
  FiSend,
  FiSun,
  FiMoon,
} from 'react-icons/fi';
import { AiOutlinePlayCircle } from 'react-icons/ai';

export default function SahanPortfolio() {
  const [theme, setTheme] = useState('dark');
  const [activeProject, setActiveProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: 'Travel Lanka – Discover the Beauty of Sri Lanka',
      desc: 'Developed a mobile travel guide application using Flutter and Dart to showcase Sri Lanka’s top destinations, cultural heritage, and transport options. The app helps users explore tourist attractions and plan journeys conveniently.',
      tech: ['Flutter', 'Dart'],
      img: '/assets/project-1.png',
      github: 'https://github.com/S-Dulanjana/awesome-places',
    },
    {
      id: 2,
      title: 'Workout Planner – Mobile Application',
      desc: 'Developed a simple and user-friendly workout planner app using Flutter and Dart, featuring categorized exercises, basic tracking, and smooth navigation. Focused on clean UI/UX design and improving my practical Flutter development skills.',
      tech: ['Flutter', 'Dart'],
      img: '/assets/project-2.png',
      github: 'https://github.com/S-Dulanjana/Workout-Planner',
    },
    {
      id: 3,
      title: 'InternLink (Internship Finder Mobile App)',
      desc: 'Designed a modern and user-friendly internship finder app using Figma, enabling students and job seekers to search, explore, and apply for internships easily. The app includes internship search filters, application tracking, and profile management, with a strong focus on clean UI/UX and usability.',
      tech: ['Figma'],
      img: '/assets/project-3.png',
     github: 'https://www.figma.com/design/u3tst3NMfRDjPfge8SfTVW/Untitled?node-id=0-1&p=f&t=BRQj2idpWDBlqquj-0',
    },
    {
      id: 4,
      title: 'ServiceLink Mobile Application (Flutter/Dart/UI/UX Design)',
      desc: 'Developed a cross-platform mobile application to connect users with service providers. Designed the complete UI/UX in Figma and implemented the frontend using Flutter and Dart.',
      tech: ['Flutter', 'Dart','Figma'],
      img: '/assets/project-4.png',
      github: 'https://github.com/S-Dulanjana/ServiceLink',
    },
  ];

  const skills = [
  { name: 'Flutter', img: '/assets/Flutter.jpg' },
  { name: 'Dart', img: '/assets/Dart.png' },
  { name: 'Figma', img: '/assets/figma.png' },
  { name: 'UI/UX', img: '/assets/UI_UX.png' },
  { name: 'HTML', img: '/assets/Html.png' },
  { name: 'CSS', img: '/assets/css.png' },
  { name: 'Git', img: '/assets/Git.png' },
  { name: 'Firebase', img: '/assets/Firebase.jpg' },
];


  return (
    <div className={theme === 'dark' ? 'min-h-screen bg-gray-900 text-gray-100' : 'min-h-screen bg-white text-gray-900'}>
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Top bar */}
        <header className="flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 shadow-lg flex items-center justify-center text-black font-bold">SD</div>
            <div>
              <div className="text-sm font-medium">Sahan Dulanjana</div>
              <div className="text-xs opacity-70">Flutter Developer • UI/UX Designer</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              aria-label="toggle-theme"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-lg backdrop-blur-md bg-white/5 hover:bg-white/10"
            >
              {theme === 'dark' ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>

            <a href="/assets/Sahan_Dulanjana_CV.pdf" download className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gradient-to-r from-cyan-400 to-violet-500 text-black font-semibold">
              <FiDownload /> Download CV
            </a>
          </div>
        </header>

        {/* Hero */}
        <section className="grid lg:grid-cols-2 gap-8 items-center py-12">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight">
                <span className="inline-block mr-2">👋</span>
                Hi, I’m <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-violet-400">Sahan Dulanjana</span>
                <span className="block text-lg font-medium mt-2">Flutter Developer & UI/UX Designer & ICT Student</span>
              </h1>

              <p className="text-gray-300 max-w-xl">Turning ideas into smooth, functional apps that users love. I build responsive mobile apps with attention to design, performance, and delightful UX.</p>

              <div className="flex flex-wrap gap-3 mt-4">
                <a href="#projects" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/6 hover:bg-white/10">View My Projects</a>
                <a href="/assets/Sahan_Dulanjana_CV.pdf" download className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-400 to-violet-500 text-black">Download CV</a>
              </div>

              <div className="mt-6 flex gap-3 items-center">
                <a aria-label="github" href="https://github.com/S-Dulanjana" className="p-3 rounded-lg bg-white/3 hover:bg-white/6"><FiGithub /></a>
                <a aria-label="linkedin" href="https://www.linkedin.com/in/sahan-dulanjana-5ba65833b/" className="p-3 rounded-lg bg-white/3 hover:bg-white/6"><FiLinkedin /></a>
                <a aria-label="email" href="herathsd89@gmail.com" className="p-3 rounded-lg bg-white/3 hover:bg-white/6"><FiMail /></a>
              </div>

            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="flex justify-center lg:justify-end">
            <div className="w-full max-w-md p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/5 shadow-2xl">
              <img src="/assets/profile.jpg" alt="Sahan Dulanjana" className="w-65 h-65 object-cover rounded-xl mx-auto shadow-lg" />
              <div className="mt-4 text-center">
                <div className="font-semibold">Sahan Dulanjana</div>
                <div className="text-sm opacity-70">3rd-year BICT Honours Student • Faculty of Technology, UoSJ</div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* About & Highlights */}
        <section className="grid md:grid-cols-3 gap-6 py-8 items-start">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="md:col-span-2 p-6 rounded-xl bg-white/3 border border-white/5">
            <h2 className="text-xl font-semibold mb-3">About Me</h2>
            <p className="text-gray-300">I am an BICT undergraduate at the Faculty of Technology, University of Sri Jayewardenepura. Motivated and passionate Flutter Developer with a strong interest in mobile app development, UI/UX design, and modern digital experiences. Skilled in using Flutter and Dart to build responsive, visually appealing, and user-friendly mobile applications.</p>

            <div className="mt-6 grid sm:grid-cols-2 gap-3">
              <div className="p-4 rounded-lg bg-white/5">
                <div className="font-semibold">🎓 Education</div>
                <div className="text-sm opacity-70">3rd-year BICT Honours Student</div>
              </div>

              <div className="p-4 rounded-lg bg-white/5">
                <div className="font-semibold">⚙️ Current Focus</div>
                <div className="text-sm opacity-70">Flutter, UI/UX, Mobile Accessibility</div>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="p-6 rounded-xl bg-white/3 border border-white/5">
            <h3 className="text-lg font-semibold mb-3">Quick Stats</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>📚 3rd-year BICT Honours — University of Sri Jayewardenepura</li>
              <li>💻 Flutter Developer — 2025–Present</li>
              <li>🏆 UI/UX Designer — 2025–Present</li>
            </ul>
          </motion.div>
        </section>

 <section className="py-12">
  <h2 className="text-xl font-semibold mb-6 text-center">Technical Skills</h2>

  <motion.div
    className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.6 }}
  >
    {skills.map((skill, index) => {
      // Define different gradients for each skill
      const gradients = [
        'from-cyan-400 to-violet-500',
        'from-green-400 to-blue-500',
        'from-pink-400 to-purple-500',
        'from-yellow-400 to-orange-500',
        'from-red-400 to-pink-500',
        'from-indigo-400 to-blue-500',
        'from-teal-400 to-cyan-500',
        'from-purple-400 to-pink-500',
      ];
      const gradient = gradients[index % gradients.length];

      return (
        <motion.div
  key={skill.name}
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: index * 0.05 }}
  whileHover={{ scale: 1.06, y: -6 }}
  className={`group relative p-5 rounded-2xl
  bg-gradient-to-br from-white/10 to-white/5
  border border-white/10
  backdrop-blur-xl
  shadow-lg hover:shadow-2xl
  transition-all duration-300`}
>
  {/* Glow Effect */}
  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition
  bg-gradient-to-r from-cyan-400/20 to-violet-500/20 blur-xl"></div>

  {/* Content */}
  <div className="relative z-10 flex flex-col items-center text-center">
    <img
      src={skill.img}
      alt={skill.name}
      className="w-12 h-12 object-contain mb-3"
    />

    <span className="font-medium text-sm tracking-wide">
      {skill.name}
    </span>
  </div>
</motion.div>

      );
    })}
  </motion.div>
</section>

{/* Projects */}
<section id="projects" className="py-14">
  <div className="flex items-center justify-between mb-6">
    <h2 className="text-xl font-semibold">Projects</h2>
  </div>

  <motion.div
    className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    variants={{
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 },
      },
    }}
  >
    {projects.map((p) => (
      <motion.article
        key={p.id}
        variants={{
          hidden: { opacity: 0, y: 40 },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        whileHover={{ y: -10, scale: 1.02 }}
        className="group rounded-2xl overflow-hidden
        bg-white/5 border border-white/10
        backdrop-blur-xl shadow-xl hover:shadow-2xl
        transition-all"
      >
        {/* Image */}
        <div className="relative overflow-hidden">
          <img
            src={p.img}
            alt={p.title}
            className="w-full h-44 object-cover
            transition-transform duration-500
            group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t
          from-black/70 via-black/20 to-transparent opacity-0
          group-hover:opacity-100 transition" />
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="font-semibold text-base">
            {p.title}
          </h3>

          <p className="text-sm text-gray-300 mt-2 line-clamp-3">
            {p.desc}
          </p>

          {/* Tech */}
          <div className="mt-4 flex flex-wrap gap-2">
            {p.tech.map((t) => (
              <span
                key={t}
                className="px-3 py-1 rounded-full text-xs
                bg-white/5 border border-white/10"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Button */}
          <div className="mt-5 flex justify-end">
            <button
              onClick={() => setActiveProject(p)}
              className="px-4 py-2 rounded-lg text-sm font-medium
              bg-gradient-to-r from-cyan-400 to-violet-500
              text-black shadow-lg hover:scale-105 transition"
            >
              View Details
            </button>
          </div>
        </div>
      </motion.article>
    ))}
  </motion.div>
</section>

{/* Project Modal */}
{activeProject && (
  <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
    {/* Backdrop */}
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      onClick={() => setActiveProject(null)}
    />

    {/* Modal */}
    <motion.div
      initial={{ opacity: 0, y: 60, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="relative z-10 w-full max-w-3xl
      rounded-2xl overflow-hidden
      bg-white/10 border border-white/10
      backdrop-blur-xl shadow-2xl"
    >
      <img
        src={activeProject.img}
        alt={activeProject.title}
        className="w-full h-56 object-cover"
      />

      <div className="p-6">
        <h3 className="text-xl font-semibold">
          {activeProject.title}
        </h3>

        <p className="text-gray-300 mt-3">
          {activeProject.desc}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {activeProject.tech.map((t) => (
            <span
              key={t}
              className="px-3 py-1 rounded-full text-xs
              bg-white/5 border border-white/10"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <a
            href={activeProject.github}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-sm"
          >
            GitHub Repo
          </a>

          <button
            onClick={() => setActiveProject(null)}
            className="px-4 py-2 rounded-lg
            bg-gradient-to-r from-cyan-400 to-violet-500
            text-black text-sm"
          >
            Close
          </button>
        </div>
      </div>
    </motion.div>
  </div>
)}

        {/* Timeline */}
<section className="py-14">
  <h2 className="text-xl font-semibold mb-10 text-center">
    Education & Experience
  </h2>

  <div className="relative max-w-3xl mx-auto">
    {/* Vertical Line */}
    <div className="absolute left-4 top-0 h-full w-[2px] bg-gradient-to-b from-cyan-400/60 to-violet-500/60"></div>

    <div className="space-y-10">
      {/* Item 1 */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative pl-12"
      >
        {/* Dot */}
        <div className="absolute left-0 top-2 w-8 h-8 rounded-full
        bg-gradient-to-r from-cyan-400 to-blue-500
        shadow-lg flex items-center justify-center text-black font-bold">
          🎓
        </div>

        {/* Card */}
        <div className="p-5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-lg shadow-lg">
          <div className="font-semibold text-base">
            Bachelor of ICT (Honours)
          </div>
          <div className="text-sm opacity-70 mt-1">
            University of Sri Jayewardenepura
          </div>
          <div className="text-xs opacity-60 mt-1">
            2022 – Present
          </div>
        </div>
      </motion.div>

      {/* Item 2 */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="relative pl-12"
      >
        {/* Dot */}
        <div className="absolute left-0 top-2 w-8 h-8 rounded-full
        bg-gradient-to-r from-violet-400 to-purple-500
        shadow-lg flex items-center justify-center text-black font-bold">
          💻
        </div>

        {/* Card */}
        <div className="p-5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-lg shadow-lg">
          <div className="font-semibold text-base">
            Flutter Developer
          </div>
          <div className="text-sm opacity-70 mt-1">
            Personal & Group Projects
          </div>
          <div className="text-xs opacity-60 mt-1">
            2025 – Present
          </div>
        </div>
      </motion.div>

      {/* Item 3 */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="relative pl-12"
      >
        {/* Dot */}
        <div className="absolute left-0 top-2 w-8 h-8 rounded-full
        bg-gradient-to-r from-pink-400 to-rose-500
        shadow-lg flex items-center justify-center text-black font-bold">
          🎨
        </div>

        {/* Card */}
        <div className="p-5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-lg shadow-lg">
          <div className="font-semibold text-base">
            UI/UX Designer
          </div>
          <div className="text-sm opacity-70 mt-1">
            Personal & Group Projects
          </div>
          <div className="text-xs opacity-60 mt-1">
            2025 – Present
          </div>
        </div>
      </motion.div>
    </div>
  </div>
</section>


        {/* Contact */}
        <section className="py-12">
          <div className="rounded-xl p-6 bg-white/4 border border-white/5">
            <h2 className="text-xl font-semibold">Let’s Build Something Amazing Together</h2>
            <p className="text-gray-300 mt-2">Have a project or internship opportunity? I’d love to hear from you.</p>

            <form className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={(e) => { e.preventDefault(); alert('Thanks! I will get back to you soon.'); }}>
              <input required name="name" placeholder="Your name" className="px-4 py-3 rounded-lg bg-white/5 border border-white/5" />
              <input required name="email" type="email" placeholder="Your email" className="px-4 py-3 rounded-lg bg-white/5 border border-white/5" />
              <textarea required name="message" placeholder="Message" className="md:col-span-2 px-4 py-3 rounded-lg bg-white/5 border border-white/5 h-32" />
              <button type="submit" className="md:col-span-2 inline-flex items-center gap-2 justify-center px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-400 to-violet-500 text-black"><FiSend /> Send Message</button>
            </form>

            <div className="mt-4 flex gap-3">
              <a href="https://www.linkedin.com/in/sahan-dulanjana-5ba65833b/" aria-label="linkedin" className="p-3 rounded-lg bg-white/3"><FiLinkedin /></a>
              <a href="https://github.com/S-Dulanjana" aria-label="github" className="p-3 rounded-lg bg-white/3"><FiGithub /></a>
              <a href="herathsd89@gmail.com" aria-label="email" className="p-3 rounded-lg bg-white/3"><FiMail /></a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="border-t border-white/5 pt-6">
              <div>Copyright © 2025 Sahan Dulanjana</div>
              <div className="text-sm opacity-70">Designed & Built with 💙 using React, Tailwind CSS & Framer Motion</div>
            </div>
          </div>
        </footer>

      </div>

    </div>
  );
}
