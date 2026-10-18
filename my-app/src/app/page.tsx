import Technology from "./components/Technology";
import Interest from "./components/Interest";

type SkillGroup = { title: string; items: { name: string; icon?: string }[] };

const professionalSkills: SkillGroup[] = [
  {
    title: "Customer & Client Support",
    items: [
      { name: "Phone & Email Support" },
      { name: "Client, Vendor & Student Support" },
      { name: "Front Desk & Event Registration" },
      { name: "Issue Resolution" },
    ],
  },
  {
    title: "Productivity & AI",
    items: [
      { name: "Microsoft Teams" },
      { name: "Microsoft PowerPoint" },
      { name: "Microsoft Loop" },
      { name: "Microsoft Copilot" },
      { name: "Claude" },
    ],
  },
];

const technicalSkills: SkillGroup[] = [
  {
    title: "Data & Analytics",
    items: [
      { name: "Excel", icon: "/icons/Excel.svg" },
      { name: "Power BI", icon: "/icons/Power BI.svg" },
      { name: "Tableau", icon: "/icons/Tableau.png" },
    ],
  },
  {
    title: "Languages",
    items: [
      { name: "Python", icon: "/icons/Python.svg" },
      { name: "Java", icon: "/icons/Java.png" },
      { name: "JavaScript", icon: "/icons/JavaScript.png" },
      { name: "TypeScript", icon: "/icons/TypeScript.svg" },
      { name: "SQL", icon: "/icons/SQL.svg" },
    ],
  },
  {
    title: "Frontend",
    items: [
      { name: "React", icon: "/icons/React.svg" },
      { name: "Next.js", icon: "/icons/Next.js.svg" },
      { name: "HTML", icon: "/icons/HTML.svg" },
      { name: "CSS", icon: "/icons/CSS.svg" },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", icon: "/icons/Node.js.svg" },
      { name: "Express.js", icon: "/icons/Express.js.svg" },
      { name: "Django", icon: "/icons/Django.svg" },
      { name: "FastAPI", icon: "/icons/Fastapi.png" },
      { name: "Spring Boot", icon: "/icons/Spring Boot.svg" },
    ],
  },
  {
    title: "Databases",
    items: [
      { name: "MySQL", icon: "/icons/MySQL.svg" },
      { name: "PostgreSQL", icon: "/icons/PostgreSQL.svg" },
      { name: "Firebase", icon: "/icons/Firebase.svg" },
      { name: "Supabase", icon: "/icons/Supabase.svg" },
    ],
  },
  {
    title: "DevOps & Tools",
    items: [
      { name: "Docker", icon: "/icons/Docker.svg" },
      { name: "GitHub", icon: "/icons/GitHub.svg" },
      { name: "Vercel", icon: "/icons/Vercel.png" },
    ],
  },
];

const highlights = [
  { label: "Education", value: "B.Sc. Computer Science", detail: "UBC Okanagan" },
  { label: "Strengths", value: "Problem Solving & Communication", detail: "Explaining technical ideas in plain language" },
  { label: "Interested in", value: "Sales Development & Tech", detail: "Software, data and AI" },
];

const personalInterests = [
  {
    name: "Hiking",
    description: "Exploring trails and getting outdoors to recharge.",
    icon: <path d="m8 3 4 8 5-5 5 15H2L8 3z" />,
  },
  {
    name: "Gaming",
    description: "Playing games and studying what makes them fun.",
    icon: (
      <>
        <line x1="6" x2="10" y1="11" y2="11" />
        <line x1="8" x2="8" y1="9" y2="13" />
        <line x1="15" x2="15.01" y1="12" y2="12" />
        <line x1="18" x2="18.01" y1="10" y2="10" />
        <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z" />
      </>
    ),
  },
  {
    name: "Cooking",
    description: "Trying new recipes and experimenting with flavours.",
    icon: (
      <>
        <path d="M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z" />
        <path d="M6 17h12" />
      </>
    ),
  },
  {
    name: "Digital Art",
    description: "Sketching and designing as a creative outlet.",
    icon: (
      <>
        <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
        <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
        <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
        <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
      </>
    ),
  },
];

export default function Home() {
  return (
    <div>
      <main className="relative overflow-hidden bg-slate-950">
        <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="pointer-events-none absolute top-[60%] -right-32 h-96 w-96 rounded-full bg-fuchsia-500/10 blur-3xl" />

        <section
          id="about"
          className="relative bg-transparent text-slate-100"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 py-10 sm:py-14 md:py-20">
            <div className="flex flex-col-reverse items-center gap-8 md:flex-row md:justify-between md:gap-12">
              <div className="max-w-2xl">
                <p className="text-sm sm:text-base md:text-lg text-sky-400 font-semibold">Hi there, I'm</p>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mt-2">Keeran Naidu.</h1>
                <p className="text-lg sm:text-xl md:text-2xl text-slate-300 mt-3">
                  Computer Science graduate who connects technology with people.
                </p>
                <p className="mt-5 text-sm sm:text-base md:text-lg text-slate-400 leading-relaxed">
                  I studied Computer Science at UBC Okanagan, where I built web apps, data dashboards
                  and team projects from start to finish. I enjoy understanding how things work, figuring
                  out what people actually need, and explaining ideas in a clear, simple way. I'm looking
                  to grow my career in a role that combines technical know-how with working closely
                  with people.
                </p>
              </div>

              <img
                src="/KeeranNaidu.png"
                alt="Keeran Naidu"
                className="w-36 h-36 sm:w-48 sm:h-48 md:w-60 md:h-60 lg:w-72 lg:h-72 shrink-0 rounded-full object-cover object-bottom ring-4 ring-sky-500/30"
              />
            </div>

            <dl className="mt-10 sm:mt-14 grid gap-3 sm:gap-4 sm:grid-cols-3">
              {highlights.map((h) => (
                <div key={h.label} className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
                  <dt className="text-xs uppercase tracking-[0.2em] text-sky-400/80">{h.label}</dt>
                  <dd className="mt-2 text-base sm:text-lg font-semibold text-slate-100">{h.value}</dd>
                  <dd className="text-sm text-slate-400">{h.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section
          id="interests"
          className="relative bg-transparent text-slate-100"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 py-10 sm:py-14">
            <p className="text-xs uppercase tracking-[0.3em] text-sky-400/80 text-center">Beyond Work</p>
            <h2 className="mt-3 pb-2 text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-center bg-gradient-to-r from-sky-300 to-fuchsia-300 bg-clip-text text-transparent">
              What I enjoy outside of tech
            </h2>

            <div className="mt-8 sm:mt-10 grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {personalInterests.map((i) => (
                <Interest key={i.name} name={i.name} description={i.description} icon={i.icon} />
              ))}
            </div>
          </div>
        </section>

        <section
          id="skills"
          className="relative bg-transparent text-slate-100"
        >
          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 md:px-10 py-12 sm:py-16 md:py-20">
            <p className="text-xs uppercase tracking-[0.3em] text-sky-400/80 text-center">Skills</p>
            <h2 className="mt-3 pb-2 text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-center bg-gradient-to-r from-sky-300 to-fuchsia-300 bg-clip-text text-transparent">
              Skills &amp; tools I bring
            </h2>
            <p className="mt-3 max-w-2xl mx-auto text-center text-sm sm:text-base text-slate-400">
              From supporting customers and clients to building software and turning data into clear dashboards.
            </p>

            {[
              { heading: "Professional Skills", groups: professionalSkills },
              { heading: "Technical Skills", groups: technicalSkills },
            ].map((part) => (
              <div key={part.heading} className="mt-10 sm:mt-14">
                <h3 className="flex items-center gap-4 text-lg sm:text-xl font-semibold text-slate-100">
                  {part.heading}
                  <span className="h-px flex-1 bg-white/10" />
                </h3>
                <div className="mt-5 sm:mt-6 grid gap-4 sm:gap-5 md:grid-cols-2">
                  {part.groups.map((category) => (
                    <div key={category.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
                      <h4 className="mb-4 text-base sm:text-lg font-semibold text-slate-200">
                        {category.title}
                      </h4>
                      <div className="flex flex-wrap gap-2 sm:gap-3">
                        {category.items.map((t) => (
                          <Technology key={t.name} name={t.name} icon={t.icon} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
