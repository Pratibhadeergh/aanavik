import ContactForm from "@/app/components/ContactForm";

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-14 lg:py-28">
      <header className="max-w-4xl">
        <h1 className="font-serif text-5xl leading-[1.08] tracking-tight text-[var(--soil)] sm:text-6xl lg:text-7xl">
          Write to Aanavik
        </h1>
        <p className="mt-8 max-w-3xl text-xl leading-relaxed text-[var(--muted)] sm:text-2xl">
          Have a question, an observation, or something you’re curious about?
          I’d be glad to hear from you.
        </p>
      </header>

      <section className="mt-14 max-w-3xl">
        <h2 className="font-serif text-3xl leading-tight text-[var(--soil)] sm:text-4xl">
          What are you exploring?
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-[var(--muted)]">
          You might be exploring a question about your health, wellbeing or
          performance; thinking about a garden or growing space; curious about
          how gardens, food and microbes connect with human health; or
          interested in research, ideas and collaborations.
        </p>
        <p className="mt-5 text-lg leading-relaxed text-[var(--muted)]">
          Perhaps you’re trying to make sense of conflicting information,
          separate what is relevant and credible from everything available
          online, or understand what it might mean in the context of your own
          circumstances.
        </p>
        <p className="mt-5 text-lg leading-relaxed text-[var(--muted)]">
          At Aanavik, I’m interested in connecting evidence with context — and
          translating understanding into practical, personalised and actionable
          possibilities.
        </p>
        <p className="mt-5 text-lg leading-relaxed text-[var(--muted)]">
          You don’t need to have a fully formed proposal. Sometimes a good
          question is enough to start a conversation.
        </p>
      </section>

      <section className="mt-12 max-w-3xl border-t border-[var(--line)] pt-8">
        <h2 className="font-serif text-2xl leading-tight text-[var(--soil)] sm:text-3xl">
          A note on health-related enquiries
        </h2>
        <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">
          I’m a scientist, not a physician. Aanavik explores evidence, makes
          sense of information and considers how it applies to individual
          circumstances. I can help identify relevant questions, interpret
          information, understand possible connections and explore practical
          approaches to health and wellbeing. This is not a substitute for
          medical advice, diagnosis or treatment.
        </p>
        <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">
          Your physician remains an essential part of the process. Aanavik is
          intended to complement clinical care, not replace it or take
          physicians out of the loop. Medical decisions should always be made
          in consultation with an appropriately qualified healthcare
          professional.
        </p>
      </section>

      <section className="mt-16 max-w-3xl border-t border-[var(--line)] pt-10">
        <ContactForm />
      </section>
    </main>
  );
}
