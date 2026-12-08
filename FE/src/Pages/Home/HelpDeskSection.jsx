import Reveal from "../../Components/Reveal"
import Sketch from "../../Components/Sketch"
import Icon from "../../Components/Icon"
import Button from "../../Components/Button"

// a message to the library desk, for example to ask for a quiet corner before an exam
const HelpDeskSection = ({ onOpen }) => {
  return (
    <section className="mx-auto mt-16 max-w-6xl px-4">
      <div className="grid items-center gap-8 rounded-3xl border border-line bg-white p-6 sm:p-10 md:grid-cols-[minmax(0,18rem)_1fr]">
        <Reveal from="left">
          <div className="rounded-2xl bg-cream p-5">
            <Sketch name="desk" className="mx-auto w-full max-w-xs text-ink" />
          </div>
        </Reveal>
        <div>
          <Reveal delay={100}>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand">
              <Icon name="bell" size={16} />
              Library desk
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Need a corner held for you?</h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-3 text-muted">
              Before an exam, a defense or an interview, or if you need a special accommodation, send the librarians a
              note. They read every request and answer it from the admin panel.
            </p>
          </Reveal>
          <Reveal delay={300} className="mt-6">
            <Button onClick={onOpen}>Ask the library desk →</Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default HelpDeskSection
