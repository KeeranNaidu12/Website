const contacts = [
  { label: "LinkedIn", detail: "Connect with me", href: "https://www.linkedin.com/in/keeran-naidu-a28012260/", icon: "/icons/LinkedIn.svg" },
  { label: "GitHub", detail: "See my code", href: "https://github.com/KeeranNaidu12", icon: "/icons/GitHub.svg" },
];

import ContactForm from "../components/ContactForm";

export default function Contact() {
  return (
    <main className="min-h-screen bg-slate-950 px-4 sm:px-6 py-12 sm:py-16 md:py-20">
      <section className="mx-auto max-w-6xl">
        <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-sky-400/80 text-center">
          Contact
        </p>
        <h1 className="text-center text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight bg-gradient-to-r from-sky-300 to-fuchsia-300 bg-clip-text text-transparent">
          Get in touch
        </h1>
        <p className="mt-4 mb-10 sm:mb-14 max-w-xl mx-auto text-center text-sm sm:text-base md:text-lg text-slate-400">
          Whether it's about a role, a project or just a quick question, I'd love to hear from you.
        </p>

        <div className="grid gap-6 sm:gap-8 lg:grid-cols-5">
          <aside className="flex flex-col gap-6 lg:col-span-2">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-7">
              <h2 className="text-lg sm:text-xl font-semibold text-slate-100">Let's connect</h2>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-400">
                Send me a message using the form, or reach out on LinkedIn. I'm open to new
                opportunities and always happy to chat.
              </p>
            </div>

            <ul className="flex flex-col gap-3">
              {contacts.map(({ label, detail, href, icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 sm:p-5 transition hover:border-sky-500/60 hover:bg-slate-900"
                  >
                    <img
                      src={icon}
                      alt=""
                      className="h-11 w-11 sm:h-12 sm:w-12 rounded-full bg-white p-2.5 object-contain"
                    />
                    <span className="flex flex-col">
                      <span className="text-base sm:text-lg font-medium text-slate-100 group-hover:text-sky-400">{label}</span>
                      <span className="text-sm text-slate-400">{detail}</span>
                    </span>
                    <span className="ml-auto text-slate-500 transition group-hover:translate-x-1 group-hover:text-sky-400">
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          <ContactForm />
        </div>
      </section>
    </main>
  );
}
