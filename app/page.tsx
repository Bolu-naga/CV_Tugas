const profile = {
  name: "Paul Yang",
  role: "Full Stack Developer & Junior Graphic Designer",
  email: "paulyang0706@gmail.com",
  phone: "0812345678910",
  location: "Denpasar, Bali",
  linkedin:
    "https://www.linkedin.com/in/paul-yang-a602a1328/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3B1io0D3wuRD2yCFqv5puopA%3D%3D",
};

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React.js",
  "Next.js",
  "Node.js",
  "Express.js",
  "REST API",
  "MySQL",
  "PostgreSQL",
  "Figma",
  "Canva",
  "Adobe Photoshop",
  "Adobe Illustrator",
  "Git",
  "GitHub",
];

const skillCategories = [
  {
    title: "Frontend Development",
    description: "HTML, CSS, JavaScript, React.js, and Next.js",
  },
  {
    title: "Backend Development",
    description: "Node.js, Express.js, REST API, and database integration",
  },
  {
    title: "Database Management",
    description: "MySQL and PostgreSQL for managing application data",
  },
  {
    title: "Design Skills",
    description: "UI design, wireframing, branding, and social media design",
  },
  {
    title: "Design Tools",
    description: "Figma, Canva, Adobe Photoshop, and Adobe Illustrator",
  },
  {
    title: "Soft Skills",
    description: "Creativity, problem solving, communication, and teamwork",
  },
];

const experiences = [
  {
    role: "Communication and Information Division Staff",
    company: "Luxra Esport",
    period: "2024 - 2025",
    points: [
      "Created social media design content to support the organization's online presence and branding.",
      "Assisted in documenting events, activities, and organizational programs through photos and visual content.",
      "Collaborated with team members to prepare digital publications and social media materials.",
      "Helped maintain consistent visual communication across social media platforms.",
    ],
  },
];

const projects = [
  {
    title: "Kanovi POS System",
    type: "Full Stack Project",
    description:
      "Kanovi POS System is a web-based point of sale application designed to help manage product data, transactions, and sales records more efficiently. This project helped me improve my skills in full stack development, database management, and user interface design.",
    features: [
      "Developed a web-based POS system for managing products, transactions, and sales data.",
      "Designed a simple and user-friendly interface to support cashier and admin activities.",
      "Implemented basic features such as product management, sales recording, and transaction history.",
      "Improved my understanding of frontend, backend, and database integration.",
    ],
    technologies: "Next.js, Node.js, MySQL, Tailwind CSS",
    link: "#",
  },
];

function SectionHeader({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-12">
      <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-[#848469]">
        {label}
      </p>

      <h2 className="max-w-3xl text-4xl font-black tracking-[-0.04em] text-[#575757] md:text-6xl">
        {title}
      </h2>

      <p className="mt-5 max-w-2xl text-base leading-8 text-[#575757]/75">
        {description}
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#DFDFDF] text-[#575757]">
      <style>{`
        html {
          scroll-behavior: smooth;
          scroll-padding-top: 110px;
        }
      `}</style>

      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute left-[-10%] top-[-10%] h-[420px] w-[420px] rounded-full bg-[#A9AA8A]/50 blur-3xl" />
        <div className="absolute right-[-10%] top-[20%] h-[420px] w-[420px] rounded-full bg-[#C7CCB1]/70 blur-3xl" />
        <div className="absolute bottom-[-15%] left-[25%] h-[420px] w-[420px] rounded-full bg-[#848469]/30 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(87,87,87,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(87,87,87,0.08)_1px,transparent_1px)] bg-[size:58px_58px] opacity-30" />
      </div>

      {/* NAVBAR */}
      <header className="sticky top-0 z-[999] border-b border-[#848469]/20 bg-[#DFDFDF]/85 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a
            href="#home"
            className="text-sm font-black uppercase tracking-[0.35em] text-[#575757]"
          >
            PY.
          </a>

          <nav className="hidden items-center gap-7 text-sm font-bold text-[#575757]/65 md:flex">
            <a
              href="#about"
              className="transition duration-300 hover:text-[#848469]"
            >
              About
            </a>
            <a
              href="#skills"
              className="transition duration-300 hover:text-[#848469]"
            >
              Skills
            </a>
            <a
              href="#experience"
              className="transition duration-300 hover:text-[#848469]"
            >
              Experience
            </a>
            <a
              href="#projects"
              className="transition duration-300 hover:text-[#848469]"
            >
              Projects
            </a>
            <a
              href="#contact"
              className="rounded-full bg-[#575757] px-5 py-2.5 text-[#DFDFDF] transition duration-300 hover:bg-[#848469]"
            >
              Contact
            </a>
          </nav>

          <a
            href="#contact"
            className="rounded-full bg-[#575757] px-4 py-2 text-xs font-black text-[#DFDFDF] transition duration-300 hover:bg-[#848469] md:hidden"
          >
            Contact
          </a>
        </div>
      </header>

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative z-10 mx-auto grid min-h-[calc(100vh-84px)] max-w-7xl scroll-mt-32 items-center gap-16 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr]"
      >
        <div>
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#848469]/25 bg-[#C7CCB1]/60 px-5 py-3 shadow-[0_20px_70px_rgba(87,87,87,0.08)]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#848469]" />
            <p className="text-xs font-black uppercase tracking-[0.25em] text-[#575757]">
              Online Curriculum Vitae
            </p>
          </div>

          <p className="mb-5 text-sm font-black uppercase tracking-[0.35em] text-[#848469]">
            {profile.role}
          </p>

          <h1 className="max-w-5xl text-6xl font-black leading-[0.95] tracking-[-0.07em] text-[#575757] md:text-8xl lg:text-9xl">
            Paul
            <span className="block text-[#848469]">Yang</span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-9 text-[#575757]/80">
            I am a Full Stack Developer and Junior Graphic Designer passionate
            about creating functional, user-friendly, and visually engaging
            digital solutions.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full bg-[#575757] px-8 py-4 text-sm font-black text-[#DFDFDF] shadow-[0_25px_80px_rgba(87,87,87,0.28)] transition duration-300 hover:-translate-y-1 hover:bg-[#848469]"
            >
              Email Me
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[#848469]/30 bg-[#DFDFDF]/70 px-8 py-4 text-sm font-black text-[#575757] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-[#C7CCB1]"
            >
              LinkedIn
            </a>
          </div>

          <div className="mt-12 grid gap-4 text-sm font-semibold text-[#575757]/70 sm:grid-cols-3">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#848469]">
                Location
              </p>
              <p className="mt-2">{profile.location}</p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#848469]">
                Email
              </p>
              <p className="mt-2 break-all">{profile.email}</p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#848469]">
                Phone
              </p>
              <p className="mt-2">{profile.phone}</p>
            </div>
          </div>
        </div>

        {/* HERO CARD */}
        <div className="relative">
          <div className="absolute -left-8 -top-8 h-32 w-32 rounded-full bg-[#848469]/30 blur-2xl" />
          <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-[#C7CCB1]/90 blur-2xl" />

          <div className="relative rounded-[3rem] border border-[#848469]/20 bg-[#C7CCB1]/50 p-5 shadow-[0_45px_120px_rgba(87,87,87,0.22)] backdrop-blur-2xl">
            <div className="rounded-[2.5rem] bg-[#575757] p-8 text-[#DFDFDF]">
              <div className="mb-10 flex items-start justify-between gap-6">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.28em] text-[#C7CCB1]">
                    Profile Card
                  </p>
                  <h2 className="mt-3 text-3xl font-black">{profile.name}</h2>
                </div>

                <div className="rounded-2xl bg-[#848469] px-4 py-3 text-lg font-black">
                  CV
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-[2rem] border border-[#DFDFDF]/10 bg-[#DFDFDF]/10 p-5">
                  <p className="text-xs font-black uppercase tracking-[0.25em] text-[#C7CCB1]">
                    Main Focus
                  </p>
                  <p className="mt-3 text-2xl font-black">
                    Web Development & Visual Design
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[2rem] border border-[#DFDFDF]/10 bg-[#DFDFDF]/10 p-5">
                    <p className="text-xs font-black uppercase tracking-[0.25em] text-[#C7CCB1]">
                      Developer
                    </p>
                    <p className="mt-3 font-bold">Full Stack</p>
                  </div>

                  <div className="rounded-[2rem] border border-[#DFDFDF]/10 bg-[#DFDFDF]/10 p-5">
                    <p className="text-xs font-black uppercase tracking-[0.25em] text-[#C7CCB1]">
                      Designer
                    </p>
                    <p className="mt-3 font-bold">Junior Graphic</p>
                  </div>
                </div>

                <div className="rounded-[2rem] bg-[#DFDFDF] p-5 text-[#575757]">
                  <p className="text-xs font-black uppercase tracking-[0.25em] text-[#848469]">
                    Career Goal
                  </p>
                  <p className="mt-3 text-sm font-semibold leading-7">
                    To grow as a professional who combines technical skills,
                    creativity, and problem-solving abilities to build impactful
                    digital products.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="relative z-10 mx-auto max-w-7xl scroll-mt-32 px-6 py-24"
      >
        <SectionHeader
          label="About Me"
          title="Clean code, clean visuals, and strong curiosity."
          description="A short introduction about my background, interests, career goals, and strengths."
        />

        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="rounded-[3rem] border border-[#848469]/20 bg-[#DFDFDF]/75 p-8 shadow-[0_30px_90px_rgba(87,87,87,0.10)] backdrop-blur-xl md:p-12">
            <p className="text-xl leading-10 text-[#575757]/85">
              I am a student with an interest in full stack development and
              graphic design. I enjoy building user-friendly websites and
              creating clean, attractive visual designs. I aim to grow as a
              professional who combines technical skills, creativity, and
              problem-solving abilities.
            </p>
          </div>

          <div className="rounded-[3rem] bg-[#575757] p-8 text-[#DFDFDF] shadow-[0_35px_100px_rgba(87,87,87,0.20)]">
            <p className="text-xs font-black uppercase tracking-[0.28em] text-[#C7CCB1]">
              Education
            </p>

            <h3 className="mt-5 text-3xl font-black">
              Universitas Pendidikan Nasional
            </h3>

            <p className="mt-5 leading-8 text-[#DFDFDF]/75">
              Information and Technology
              <br />
              2024 - Now
            </p>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section
        id="skills"
        className="relative z-10 mx-auto max-w-7xl scroll-mt-32 px-6 py-24"
      >
        <SectionHeader
          label="Skills"
          title="A hybrid skill set for digital product creation."
          description="My skills combine web development, interface design, visual design, and teamwork."
        />

        <div className="mb-8 flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-[#848469]/20 bg-[#C7CCB1]/60 px-5 py-3 text-sm font-black text-[#575757] shadow-[0_12px_40px_rgba(87,87,87,0.06)]"
            >
              {skill}
            </span>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((skill) => (
            <div
              key={skill.title}
              className="rounded-[2rem] border border-[#848469]/20 bg-[#DFDFDF]/75 p-7 shadow-[0_25px_80px_rgba(87,87,87,0.10)] backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:bg-[#DFDFDF]"
            >
              <h3 className="text-xl font-black text-[#575757]">
                {skill.title}
              </h3>

              <p className="mt-4 leading-8 text-[#575757]/75">
                {skill.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section
        id="experience"
        className="relative z-10 mx-auto max-w-7xl scroll-mt-32 px-6 py-24"
      >
        <SectionHeader
          label="Experience"
          title="Experience that builds creativity and responsibility."
          description="This experience shows my involvement in communication, documentation, and visual content creation."
        />

        <div className="space-y-6">
          {experiences.map((experience) => (
            <div
              key={experience.role}
              className="rounded-[3rem] border border-[#848469]/20 bg-[#DFDFDF]/75 p-8 shadow-[0_30px_90px_rgba(87,87,87,0.10)] backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:bg-[#DFDFDF] md:p-10"
            >
              <div className="flex flex-col justify-between gap-5 md:flex-row md:items-start">
                <div>
                  <h3 className="text-2xl font-black text-[#575757]">
                    {experience.role}
                  </h3>
                  <p className="mt-2 text-lg font-black text-[#848469]">
                    {experience.company}
                  </p>
                </div>

                <span className="w-fit rounded-full bg-[#C7CCB1] px-5 py-3 text-xs font-black uppercase tracking-[0.22em] text-[#575757]">
                  {experience.period}
                </span>
              </div>

              <ul className="mt-8 space-y-4 text-base leading-8 text-[#575757]/80">
                {experience.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-3 h-2 w-2 shrink-0 rounded-full bg-[#848469]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section
        id="projects"
        className="relative z-10 mx-auto max-w-7xl scroll-mt-32 px-6 py-24"
      >
        <SectionHeader
          label="Portfolio"
          title="Projects that prove my technical ability."
          description="Kanovi POS System is my main project that demonstrates full stack development, database management, and interface design."
        />

        {projects.map((project) => (
          <div
            key={project.title}
            className="overflow-hidden rounded-[3rem] bg-[#575757] p-4 shadow-[0_45px_120px_rgba(87,87,87,0.25)]"
          >
            <div className="grid gap-6 rounded-[2.5rem] border border-[#DFDFDF]/10 bg-[#575757] p-7 text-[#DFDFDF] md:grid-cols-[0.9fr_1.1fr] md:p-10">
              <div className="flex min-h-[330px] flex-col justify-between rounded-[2rem] bg-[#C7CCB1] p-7 text-[#575757]">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.25em] text-[#848469]">
                    {project.type}
                  </p>
                  <h3 className="mt-4 text-5xl font-black tracking-[-0.05em]">
                    {project.title}
                  </h3>
                </div>

                <div className="rounded-[1.5rem] bg-[#DFDFDF]/75 p-5">
                  <p className="text-xs font-black uppercase tracking-[0.22em] text-[#848469]">
                    Technologies
                  </p>
                  <p className="mt-3 text-sm font-black leading-7">
                    {project.technologies}
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between">
                <div>
                  <p className="text-lg leading-9 text-[#DFDFDF]/80">
                    {project.description}
                  </p>

                  <ul className="mt-8 space-y-4 text-[#DFDFDF]/75">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex gap-3 leading-8">
                        <span className="mt-3 h-2 w-2 shrink-0 rounded-full bg-[#C7CCB1]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={project.link}
                  className="mt-10 inline-flex w-fit rounded-full bg-[#DFDFDF] px-8 py-4 text-sm font-black text-[#575757] transition duration-300 hover:-translate-y-1 hover:bg-[#C7CCB1]"
                >
                  View Project
                </a>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="relative z-10 mx-auto max-w-7xl scroll-mt-32 px-6 py-24"
      >
        <div className="rounded-[3rem] bg-[#848469] p-8 text-[#DFDFDF] shadow-[0_45px_120px_rgba(87,87,87,0.25)] md:p-14">
          <p className="mb-5 text-sm font-black uppercase tracking-[0.32em] text-[#C7CCB1]">
            Contact
          </p>

          <h2 className="max-w-4xl text-5xl font-black leading-tight tracking-[-0.05em] md:text-7xl">
            Let&apos;s create something useful and visually memorable.
          </h2>

          <p className="mt-7 max-w-2xl text-lg leading-9 text-[#DFDFDF]/80">
            I am open to opportunities, collaborations, internships, and
            projects that allow me to grow as a developer and designer.
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-[2rem] bg-[#DFDFDF] p-6 text-[#575757] transition duration-300 hover:-translate-y-1 hover:bg-[#C7CCB1]"
            >
              <p className="text-xs font-black uppercase tracking-[0.25em] text-[#848469]">
                Email
              </p>
              <p className="mt-3 break-all font-black">{profile.email}</p>
            </a>

            <div className="rounded-[2rem] border border-[#DFDFDF]/25 p-6">
              <p className="text-xs font-black uppercase tracking-[0.25em] text-[#C7CCB1]">
                Phone
              </p>
              <p className="mt-3 font-black">{profile.phone}</p>
            </div>

            <div className="rounded-[2rem] border border-[#DFDFDF]/25 p-6">
              <p className="text-xs font-black uppercase tracking-[0.25em] text-[#C7CCB1]">
                Location
              </p>
              <p className="mt-3 font-black">{profile.location}</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-[#848469]/20 px-6 py-8 text-center text-sm font-semibold text-[#575757]/60">
        © 2025 {profile.name}. Built with Next.js and Tailwind CSS.
      </footer>
    </main>
  );
}