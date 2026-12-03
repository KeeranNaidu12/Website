import Project from "../components/Project";

export default function Projects() {
  return (
    <div>
      <main className="relative overflow-hidden bg-slate-950">
        <section>
          <div className="w-full mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-24">
            <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-sky-400/80 text-center">
              Projects
            </p>
            <h1 className="mt-3 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-center bg-linear-to-r from-sky-300 to-fuchsia-300 bg-clip-text text-transparent">
              Projects I have worked on
            </h1>

            <div className="mt-8 sm:mt-14 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              <Project
                name="NuTeach"
                image="/project_icons/NuTeach.png"
                description="Working under the supervision of Dr Abdallah Mohamed on a gamification platform that will be integrated into Canvas courses. I build the user interface and the algorithms that decide how rewards are earned, and I write unit and end-to-end tests to make sure the system works as expected before it reaches students."
                date="January 2026 - Present"
                tech={["TypeScript", "React", "Node.js", "SQL", "MariaDB", "Cypress"]}
              />
              <Project
                name="FireWatch"
                image="/project_icons/FireWatch.png"
                description="An SMS check-in app for wildfire evacuations, built with a team of 5 at the BC Hacks 2026 hackathon. A street captain texts every home at once, and replies update a live map showing who is safe and who needs help. I built the AI reader with Groq, which understands replies in any language and can flag someone for help but never overlook them. I also added roles for helper captains and deployed the app with Docker. In a load test it handled 500 households, processing each reply in 24 ms."
                date="November 2026"
                github="https://github.com/KeeranNaidu12/BCHacks2026"
                link="https://firewatch-zsuk.onrender.com"
                tech={["Python", "Flask", "React", "TypeScript", "PostgreSQL", "Groq AI", "Twilio"]}
              />
              <Project
                name="Vancouver Intersection Crash Risk"
                image="/project_icons/VancouverCrashRisk.png"
                description="Predicts which of Vancouver's 4,400+ intersections are most at risk of crashes in 2026, using five years of ICBC crash data and City of Vancouver open data. I built the data pipeline in Python and PostgreSQL and applied Empirical Bayes, the method road safety agencies use to find high-risk sites. Tested on past years, 94–95% of actual crash counts fell within the forecast range. An interactive Tableau dashboard maps the hotspots, where just 100 intersections account for about a third of all crashes."
                date="October 2026"
                github="https://github.com/KeeranNaidu12/bc-crash-risk-prediction"
                link="https://public.tableau.com/app/profile/keeran.naidu/viz/VancouverIntersectionCrashRisk/Dashboard1"
                tech={["Python", "PostgreSQL", "Tableau"]}
              />
              <Project
                name="Toronto Crime Analysis"
                image="/project_icons/CrimeAnalysis.png"
                description="Turned 11 Toronto Police Service crime and traffic datasets into neighbourhood safety scores and two interactive Power BI dashboards on crime trends and traffic collisions. I helped clean and load the data into PostgreSQL, then built the scoring in Python, giving more weight to recent and more serious crimes."
                date="March 2026 - April 2026"
                github="https://github.com/KeeranNaidu12/CrimeAnalysis.git"
                tech={["Python", "PostgreSQL", "Power BI"]}
              />
              <Project
                name="Examinator"
                image="/project_icons/Examinator.png"
                description="My capstone project: a platform that generates unique versions of an exam by mixing question types, difficulty and topics while keeping required content. It also analyses results with statistical models to flag likely cheating or collusion, helping protect academic integrity."
                date="May 2025 - August 2025"
                tech={["Java", "JavaScript", "React", "Spring Boot", "MySQL"]}
              />
              <Project
                name="Plata-Boom"
                image="/project_icons/Plataboom.png"
                description="A two-player local co-op game inspired by Pong, built in Unity and C#. Instead of paddles, players fire projectiles and race over 4 rounds to destroy each other's target on stages full of moving platforms, spikes, expressive 2D art and chaotic sound."
                date="March 2025 - April 2025"
                github="https://github.com/Battlebee12/416-Game-Jam"
                link="https://battlebee12.itch.io/plata-boom"
                tech={["C#", "Unity"]}
              />
              <Project
                name="Jurassic Care"
                image="/project_icons/JurassicCare.png"
                description="An online store for &quot;adopting&quot; dinosaurs. Users can sign up, browse, add to cart, leave reviews and check out, while an admin portal lets staff manage products and moderate users."
                date="January 2025 - April 2025"
                github="https://github.com/ThunderIW/COSC360_final-Project"
                tech={["PHP", "JavaScript", "HTML", "CSS", "SQL"]}
              />
              <Project
                name="Personal Website"
                image="/project_icons/website.png"
                description="The site you're on right now. I designed and built it from scratch to showcase my projects and skills, using reusable components and a layout that works on any screen, and I keep it updated as I take on new work."
                date="May 2026 - Present"
                github="https://github.com/KeeranNaidu12/Website"
                link="https://keerandev.com"
                tech={["TypeScript", "React", "Next.js", "Vercel"]}
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
