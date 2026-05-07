const profile = {
  name: "Paul Yang",
  role: "Full Stack Developer & Junior Graphic Designer",
  email: "paulyang0706@gmail.com",
  phone: "0812345678910",
  location: "Denpasar, Bali",
  linkedin:
    "https://www.linkedin.com/in/paul-yang-a602a1328/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3B1io0D3wuRD2yCFqv5puopA%3D%3D",
  kanoviLive: "https://presentasi-kanovi.vercel.app/",
  kanoviRepo: "https://github.com/bliDedok/presentasi-kanovi.git",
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

const skillCards = [
  {
    number: "01",
    title: "Frontend Development",
    text: "Building responsive and user-friendly interfaces using HTML, CSS, JavaScript, React.js, and Next.js.",
  },
  {
    number: "02",
    title: "Backend Development",
    text: "Developing server-side features using Node.js, Express.js, REST API, and database integration.",
  },
  {
    number: "03",
    title: "Database Management",
    text: "Managing application data using MySQL and PostgreSQL for structured and reliable systems.",
  },
  {
    number: "04",
    title: "Graphic Design",
    text: "Creating branding materials, social media content, posters, and clean visual layouts.",
  },
  {
    number: "05",
    title: "UI Design",
    text: "Designing wireframes, layouts, and digital interfaces with attention to user experience.",
  },
  {
    number: "06",
    title: "Soft Skills",
    text: "Creative thinking, problem solving, teamwork, communication, and willingness to learn.",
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

const projectFeatures = [
  "Designed a web-based POS project presentation with a modern and interactive visual style.",
  "Presented project overview, team roles, planning, execution, monitoring, and closing sections.",
  "Showcased Kanovi POS System as a digital solution for product, transaction, and sales management.",
  "Contributed as Full Stack Developer and Quality Assurance in the project team.",
];

const projectStats = [
  {
    label: "Project Type",
    value: "POS",
  },
  {
    label: "Role",
    value: "Full Stack / QA",
  },
  {
    label: "Focus",
    value: "Web System",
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
      <div className="mb-5 inline-flex rounded-full border border-[#decda0]/20 bg-[#decda0]/10 px-5 py-2 text-xs font-black uppercase tracking-[0.28em] text-[#decda0]">
        {label}
      </div>

      <h2 className="max-w-4xl text-4xl font-black leading-tight tracking-[-0.05em] text-[#f6efe1] md:text-6xl">
        {title}
      </h2>

      <p className="mt-5 max-w-2xl text-base leading-8 text-[#f6efe1]/65">
        {description}
      </p>
    </div>
  );
}

function GlowCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-[2rem] border border-white/10 bg-white/[0.06] shadow-[0_30px_100px_rgba(0,0,0,0.25)] backdrop-blur-xl ${className}`}
    >
      {children}
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#191812] text-[#f6efe1]">
      {/* BACKGROUND */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute left-[-12%] top-[-10%] h-[520px] w-[520px] rounded-full bg-[#7d8f69]/25 blur-3xl" />
        <div className="absolute right-[-10%] top-[20%] h-[460px] w-[460px] rounded-full bg-[#d7b46a]/20 blur-3xl" />
        <div className="absolute bottom-[-15%] left-[30%] h-[500px] w-[500px] rounded-full bg-[#49583c]/30 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(246,239,225,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(246,239,225,0.05)_1px,transparent_1px)] bg-[size:64px_64px] opacity-30" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(246,239,225,0.08),transparent_35%)]" />
      </div>

      {/* NAVBAR */}
      <header className="relative z-50 border-b border-white/10 bg-[#191812]/85 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a
            href="#home"
            className="text-sm font-black uppercase tracking-[0.36em] text-[#decda0]"
          >
            PAUL.
          </a>

          <nav className="hidden items-center gap-7 text-sm font-bold text-[#f6efe1]/65 md:flex">
            <a href="#about" className="transition hover:text-[#decda0]">
              About
            </a>
            <a href="#skills" className="transition hover:text-[#decda0]">
              Skills
            </a>
            <a href="#experience" className="transition hover:text-[#decda0]">
              Experience
            </a>
            <a href="#project" className="transition hover:text-[#decda0]">
              Project
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full bg-[#decda0] px-5 py-2.5 text-[#191812] transition hover:bg-[#f6efe1]"
            >
              Contact
            </a>
          </nav>

          <a
            href={`mailto:${profile.email}`}
            className="rounded-full bg-[#decda0] px-4 py-2 text-xs font-black text-[#191812] md:hidden"
          >
            Contact
          </a>
        </div>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative z-10 mx-auto grid min-h-[calc(100vh-81px)] max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-[1.05fr_0.95fr]"
      >
        <div>
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#decda0]/20 bg-[#decda0]/10 px-5 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#decda0]" />
            <p className="text-xs font-black uppercase tracking-[0.28em] text-[#decda0]">
              Online CV / Portfolio Website
            </p>
          </div>

          <p className="mb-5 text-sm font-black uppercase tracking-[0.35em] text-[#9cab7d]">
            {profile.role}
          </p>

          <h1 className="max-w-5xl text-6xl font-black leading-[0.9] tracking-[-0.08em] text-[#f6efe1] md:text-8xl lg:text-9xl">
            Building
            <span className="block text-[#decda0]">digital</span>
            products.
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-9 text-[#f6efe1]/70">
            I am Paul Yang, a Full Stack Developer and Junior Graphic Designer
            passionate about creating functional, user-friendly, and visually
            engaging digital solutions.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={profile.kanoviLive}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-[#decda0] px-8 py-4 text-sm font-black text-[#191812] shadow-[0_25px_80px_rgba(222,205,160,0.22)] transition hover:-translate-y-1 hover:bg-[#f6efe1]"
            >
              View Kanovi Project
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/15 bg-white/[0.06] px-8 py-4 text-sm font-black text-[#f6efe1] backdrop-blur-xl transition hover:-translate-y-1 hover:border-[#decda0]/40 hover:bg-white/[0.1]"
            >
              LinkedIn
            </a>
          </div>

          <div className="mt-12 grid max-w-3xl gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-5">
              <p className="text-xs font-black uppercase tracking-[0.24em] text-[#9cab7d]">
                Location
              </p>
              <p className="mt-3 text-sm font-bold text-[#f6efe1]/80">
                {profile.location}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-5">
              <p className="text-xs font-black uppercase tracking-[0.24em] text-[#9cab7d]">
                Email
              </p>
              <p className="mt-3 break-all text-sm font-bold text-[#f6efe1]/80">
                {profile.email}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-5">
              <p className="text-xs font-black uppercase tracking-[0.24em] text-[#9cab7d]">
                Phone
              </p>
              <p className="mt-3 text-sm font-bold text-[#f6efe1]/80">
                {profile.phone}
              </p>
            </div>
          </div>
        </div>

        {/* DASHBOARD MOCKUP */}
        <div className="relative">
          <div className="absolute -left-6 -top-6 h-32 w-32 rounded-full bg-[#decda0]/25 blur-2xl" />
          <div className="absolute -bottom-8 -right-8 h-40 w-40 rounded-full bg-[#7d8f69]/30 blur-2xl" />

          <GlowCard className="relative overflow-hidden p-5">
            <div className="rounded-[1.6rem] bg-[#242319] p-6">
              <div className="mb-7 flex items-center justify-between">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.26em] text-[#9cab7d]">
                    Developer Profile
                  </p>
                  <h2 className="mt-2 text-3xl font-black text-[#f6efe1]">
                    Paul Yang
                  </h2>
                </div>

                <div className="rounded-2xl bg-[#decda0] px-4 py-3 text-lg font-black text-[#191812]">
                  CV
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-3xl bg-[#decda0] p-5 text-[#191812]">
                  <p className="text-xs font-black uppercase tracking-[0.22em] opacity-70">
                    Main Role
                  </p>
                  <p className="mt-4 text-2xl font-black">Full Stack</p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/[0.07] p-5">
                  <p className="text-xs font-black uppercase tracking-[0.22em] text-[#9cab7d]">
                    Design
                  </p>
                  <p className="mt-4 text-2xl font-black">Graphic</p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/[0.07] p-5">
                  <p className="text-xs font-black uppercase tracking-[0.22em] text-[#9cab7d]">
                    Project
                  </p>
                  <p className="mt-4 text-2xl font-black">Kanovi</p>
                </div>
              </div>

              <div className="mt-4 rounded-[1.6rem] border border-white/10 bg-white/[0.07] p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.22em] text-[#9cab7d]">
                      Kanovi POS System
                    </p>
                    <h3 className="mt-2 text-2xl font-black">
                      Web-Based POS Project
                    </h3>
                  </div>
                  <span className="rounded-full bg-[#7d8f69]/30 px-4 py-2 text-xs font-black text-[#dce8c9]">
                    Featured
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  {projectStats.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl bg-[#191812]/70 p-4"
                    >
                      <p className="text-xs font-bold text-[#f6efe1]/45">
                        {item.label}
                      </p>
                      <p className="mt-2 text-lg font-black text-[#decda0]">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 rounded-[1.6rem] bg-[#f6efe1] p-5 text-[#191812]">
                <p className="text-xs font-black uppercase tracking-[0.22em] text-[#7d8f69]">
                  Career Goal
                </p>
                <p className="mt-3 text-sm font-semibold leading-7">
                  To grow as a professional who combines technical skills,
                  creativity, and problem-solving abilities to build useful and
                  visually memorable digital products.
                </p>
              </div>
            </div>
          </GlowCard>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="relative z-10 mx-auto max-w-7xl px-6 py-24">
        <SectionHeader
          label="About Me"
          title="A developer with design sensitivity."
          description="I combine technical development, visual taste, and problem-solving to create web experiences that are useful and attractive."
        />

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <GlowCard className="p-8 md:p-10">
            <p className="text-xl leading-10 text-[#f6efe1]/75">
              I am a student with an interest in full stack development and
              graphic design. I enjoy building user-friendly websites and
              creating clean, attractive visual designs. I aim to grow as a
              professional who combines technical skills, creativity, and
              problem-solving abilities.
            </p>
          </GlowCard>

          <div className="grid gap-6">
            <GlowCard className="p-8">
              <p className="text-xs font-black uppercase tracking-[0.28em] text-[#decda0]">
                Education
              </p>
              <h3 className="mt-4 text-3xl font-black">
                Universitas Pendidikan Nasional
              </h3>
              <p className="mt-4 leading-8 text-[#f6efe1]/65">
                Information and Technology
                <br />
                2024 - Now
              </p>
            </GlowCard>

            <GlowCard className="p-8">
              <p className="text-xs font-black uppercase tracking-[0.28em] text-[#decda0]">
                Strengths
              </p>
              <div className="mt-5 grid gap-3">
                <p className="rounded-2xl bg-white/[0.06] px-4 py-3 font-bold text-[#f6efe1]/75">
                  Creative problem solving
                </p>
                <p className="rounded-2xl bg-white/[0.06] px-4 py-3 font-bold text-[#f6efe1]/75">
                  Detail-oriented visual thinking
                </p>
                <p className="rounded-2xl bg-white/[0.06] px-4 py-3 font-bold text-[#f6efe1]/75">
                  Fast learning and teamwork
                </p>
              </div>
            </GlowCard>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="relative z-10 mx-auto max-w-7xl px-6 py-24">
        <SectionHeader
          label="Skills"
          title="Skill set for building and presenting digital products."
          description="The combination of development, UI, and graphic design makes this CV feel more like a real digital portfolio."
        />

        <div className="mb-10 flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-[#decda0]/15 bg-[#decda0]/10 px-5 py-3 text-sm font-black text-[#f6efe1]/75 transition hover:-translate-y-1 hover:border-[#decda0]/40 hover:text-[#decda0]"
            >
              {skill}
            </span>
          ))}
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCards.map((skill) => (
            <GlowCard
              key={skill.title}
              className="group p-7 transition duration-300 hover:-translate-y-2 hover:border-[#decda0]/30 hover:bg-white/[0.09]"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="text-sm font-black text-[#decda0]">
                  {skill.number}
                </span>
                <span className="h-3 w-3 rounded-full bg-[#7d8f69]" />
              </div>
              <h3 className="text-2xl font-black text-[#f6efe1]">
                {skill.title}
              </h3>
              <p className="mt-4 leading-8 text-[#f6efe1]/62">{skill.text}</p>
            </GlowCard>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section
        id="experience"
        className="relative z-10 mx-auto max-w-7xl px-6 py-24"
      >
        <SectionHeader
          label="Experience"
          title="Experience in communication, design, and documentation."
          description="This section shows organizational experience that supports my profile as a junior designer and digital creator."
        />

        <div className="grid gap-6">
          {experiences.map((experience) => (
            <GlowCard key={experience.role} className="p-8 md:p-10">
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.28em] text-[#decda0]">
                    {experience.company}
                  </p>
                  <h3 className="mt-4 text-3xl font-black text-[#f6efe1]">
                    {experience.role}
                  </h3>
                </div>

                <span className="w-fit rounded-full border border-[#decda0]/20 bg-[#decda0]/10 px-5 py-3 text-xs font-black uppercase tracking-[0.22em] text-[#decda0]">
                  {experience.period}
                </span>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {experience.points.map((point, index) => (
                  <div
                    key={point}
                    className="rounded-3xl border border-white/10 bg-white/[0.05] p-5"
                  >
                    <p className="mb-3 text-sm font-black text-[#decda0]">
                      0{index + 1}
                    </p>
                    <p className="leading-8 text-[#f6efe1]/70">{point}</p>
                  </div>
                ))}
              </div>
            </GlowCard>
          ))}
        </div>
      </section>

      {/* PROJECT */}
      <section id="project" className="relative z-10 mx-auto max-w-7xl px-6 py-24">
        <SectionHeader
          label="Featured Project"
          title="Kanovi POS System as proof of practical project experience."
          description="This project becomes the strongest portfolio section because it shows development, documentation, teamwork, and project presentation ability."
        />

        <div className="overflow-hidden rounded-[2.5rem] border border-[#decda0]/15 bg-[#decda0]/10 p-4 shadow-[0_45px_140px_rgba(0,0,0,0.35)]">
          <div className="grid gap-6 rounded-[2rem] bg-[#242319] p-6 md:grid-cols-[0.85fr_1.15fr] md:p-8">
            <div className="flex min-h-[440px] flex-col justify-between rounded-[1.7rem] bg-[#decda0] p-7 text-[#191812]">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.28em] opacity-70">
                  Project Showcase
                </p>
                <h3 className="mt-5 text-5xl font-black leading-none tracking-[-0.06em]">
                  Kanovi POS System
                </h3>
                <p className="mt-5 leading-8 font-semibold opacity-75">
                  A web-based point of sale project designed to support cafe
                  operations, transaction management, product data, and sales
                  reporting.
                </p>
              </div>

              <div className="grid gap-3">
                <a
                  href={profile.kanoviLive}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-[#191812] px-6 py-4 text-center text-sm font-black text-[#f6efe1] transition hover:bg-[#3a392e]"
                >
                  Open Live Website
                </a>
                <a
                  href={profile.kanoviRepo}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-[#191812]/20 px-6 py-4 text-center text-sm font-black transition hover:bg-[#191812]/10"
                >
                  Open GitHub Repository
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <div className="mb-6 grid gap-4 sm:grid-cols-3">
                  {projectStats.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-3xl border border-white/10 bg-white/[0.06] p-5"
                    >
                      <p className="text-xs font-black uppercase tracking-[0.22em] text-[#9cab7d]">
                        {item.label}
                      </p>
                      <p className="mt-3 text-2xl font-black text-[#decda0]">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="rounded-[1.7rem] border border-white/10 bg-white/[0.06] p-6">
                  <p className="text-xs font-black uppercase tracking-[0.26em] text-[#decda0]">
                    Project Role
                  </p>
                  <h4 className="mt-4 text-3xl font-black">
                    Full Stack Developer / Quality Assurance
                  </h4>
                  <p className="mt-4 leading-8 text-[#f6efe1]/65">
                    My contribution focuses on supporting feature development,
                    testing, bug fixing, and validating the POS system flow.
                  </p>
                </div>

                <div className="mt-6 grid gap-4">
                  {projectFeatures.map((feature, index) => (
                    <div
                      key={feature}
                      className="flex gap-4 rounded-3xl border border-white/10 bg-white/[0.05] p-5"
                    >
                      <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#decda0] text-sm font-black text-[#191812]">
                        {index + 1}
                      </span>
                      <p className="leading-8 text-[#f6efe1]/70">{feature}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-[1.7rem] bg-[#f6efe1] p-6 text-[#191812]">
                <p className="text-xs font-black uppercase tracking-[0.26em] text-[#7d8f69]">
                  Technologies / Tools
                </p>
                <p className="mt-4 text-lg font-black leading-8">
                  React, Vite, Tailwind CSS, Motion, Lucide React, GitHub, and
                  Vercel deployment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CAREER TIMELINE */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 py-24">
        <SectionHeader
          label="Career Direction"
          title="My path is focused on web development, design, and real-world projects."
          description="This makes the website feel more like a professional portfolio, not just a static CV."
        />

        <div className="grid gap-5 md:grid-cols-3">
          <GlowCard className="p-7">
            <p className="text-sm font-black text-[#decda0]">01</p>
            <h3 className="mt-5 text-2xl font-black">Build</h3>
            <p className="mt-4 leading-8 text-[#f6efe1]/65">
              Create functional web applications with clean structure and
              responsive interfaces.
            </p>
          </GlowCard>

          <GlowCard className="p-7">
            <p className="text-sm font-black text-[#decda0]">02</p>
            <h3 className="mt-5 text-2xl font-black">Design</h3>
            <p className="mt-4 leading-8 text-[#f6efe1]/65">
              Improve visual communication through UI design, branding, and
              social media content.
            </p>
          </GlowCard>

          <GlowCard className="p-7">
            <p className="text-sm font-black text-[#decda0]">03</p>
            <h3 className="mt-5 text-2xl font-black">Grow</h3>
            <p className="mt-4 leading-8 text-[#f6efe1]/65">
              Keep learning through projects, collaboration, testing, and
              continuous improvement.
            </p>
          </GlowCard>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative z-10 mx-auto max-w-7xl px-6 py-24">
        <div className="rounded-[2.5rem] bg-[#decda0] p-8 text-[#191812] shadow-[0_45px_140px_rgba(222,205,160,0.18)] md:p-14">
          <p className="mb-5 text-sm font-black uppercase tracking-[0.32em] opacity-65">
            Contact
          </p>

          <h2 className="max-w-4xl text-5xl font-black leading-tight tracking-[-0.06em] md:text-7xl">
            Let&apos;s create something useful and visually memorable.
          </h2>

          <p className="mt-7 max-w-2xl text-lg font-semibold leading-9 opacity-75">
            I am open to opportunities, collaborations, internships, and
            projects that allow me to grow as a developer and designer.
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-[1.7rem] bg-[#191812] p-6 text-[#f6efe1] transition hover:-translate-y-1 hover:bg-[#2d2b20]"
            >
              <p className="text-xs font-black uppercase tracking-[0.25em] text-[#decda0]">
                Email
              </p>
              <p className="mt-3 break-all font-black">{profile.email}</p>
            </a>

            <div className="rounded-[1.7rem] border border-[#191812]/15 p-6">
              <p className="text-xs font-black uppercase tracking-[0.25em] opacity-60">
                Phone
              </p>
              <p className="mt-3 font-black">{profile.phone}</p>
            </div>

            <div className="rounded-[1.7rem] border border-[#191812]/15 p-6">
              <p className="text-xs font-black uppercase tracking-[0.25em] opacity-60">
                Location
              </p>
              <p className="mt-3 font-black">{profile.location}</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10 px-6 py-8 text-center text-sm font-semibold text-[#f6efe1]/45">
        © 2025 {profile.name}. Built with Next.js and Tailwind CSS.
      </footer>
    </main>
  );
}