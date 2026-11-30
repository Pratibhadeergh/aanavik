import ContactForm from "@/app/components/ContactForm";

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-14 lg:py-28">
      <header className="max-w-4xl">
        <h1 className="font-serif text-5xl leading-[1.08] tracking-tight text-[var(--soil)] sm:text-6xl lg:text-7xl">
          Write to Aanavik
        </h1>
        <p className="mt-8 max-w-3xl text-xl leading-relaxed text-[var(--muted)] sm:text-2xl">
          Have a question, an idea, a perspective to share, or something you
          would like to explore together? I’d be glad to hear from you.
        </p>
      </header>

      <section className="mt-14 max-w-3xl">
        <h2 className="font-serif text-3xl leading-tight text-[var(--soil)] sm:text-4xl">
          What might we explore together?
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-[var(--muted)]">
          I’m interested in thoughtful questions and collaborations that connect
          science, living systems and everyday experience. Some areas I’m
          especially drawn to include:
        </p>
        <ul className="mt-5 space-y-3 text-lg leading-relaxed text-[var(--muted)]">
          <li>
            <span className="font-medium text-[var(--soil)]">Research and evidence:</span>{" "}
            making sense of complex questions in biology, health and ageing.
          </li>
          <li>
            <span className="font-medium text-[var(--soil)]">Living systems:</span>{" "}
            microbiomes, fermentation, gardens and the relationships that help
            systems thrive.
          </li>
          <li>
            <span className="font-medium text-[var(--soil)]">Human health:</span>{" "}
            preventive healthcare, personalisation and the conditions that shape
            wellbeing.
          </li>
          <li>
            <span className="font-medium text-[var(--soil)]">Ideas and communication:</span>{" "}
            writing, science communication and interdisciplinary projects that
            bring different perspectives together.
          </li>
        </ul>
        <p className="mt-5 text-lg leading-relaxed text-[var(--muted)]">
          This isn’t an exhaustive list. If your question sits between fields,
          that may be all the more interesting.
        </p>
      </section>

      <section className="mt-16 max-w-3xl border-t border-[var(--line)] pt-10">
        <ContactForm />
      </section>
    </main>
  );
}
