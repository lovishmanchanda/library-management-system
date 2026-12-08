import Reveal from "../../Components/Reveal"
import Icon from "../../Components/Icon"
import Sketch from "../../Components/Sketch"

// the library wings: one big card with a picture and three smaller ones
const BentoSection = () => {
  return (
    <section id="spaces" className="mt-20 bg-brand py-16 text-cream">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-widest text-peach">Explore library wings</p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Designed for focus.</h2>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <Reveal className="md:col-span-2">
            <div className="grid h-full overflow-hidden rounded-3xl bg-cream text-ink sm:grid-cols-2">
              <div className="p-6">
                <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand">
                  <Icon name="library" size={16} />
                  Featured space
                </span>
                <h3 className="mt-2 text-xl font-bold">The Atlas Reading Room</h3>
                <p className="mt-2 text-sm text-muted">
                  A central haven with high ceilings, long oak tables, and dedicated research stations.
                </p>
              </div>
              <div className="flex items-center justify-center bg-blush p-6">
                <Sketch name="shelf" className="w-full max-w-xs text-ink" />
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="h-full rounded-3xl bg-cream p-6 text-ink">
              <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand">
                <Icon name="book" size={16} />
                Quiet wing
              </span>
              <h3 className="mt-2 text-xl font-bold">Quiet desks</h3>
              <p className="mt-2 text-sm text-muted">Individual window alcoves for work that needs silence.</p>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="h-full rounded-3xl bg-cream p-6 text-ink">
              <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand">
                <Icon name="users" size={16} />
                Media wing
              </span>
              <h3 className="mt-2 text-xl font-bold">Media suites</h3>
              <p className="mt-2 text-sm text-muted">Projector rooms for rehearsals, group work, and presentations.</p>
            </div>
          </Reveal>

          <Reveal delay={300} className="md:col-span-2">
            <div className="h-full rounded-3xl bg-cream p-6 text-ink">
              <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand">
                <Icon name="search" size={16} />
                Archive level
              </span>
              <h3 className="mt-2 text-xl font-bold">Archive reference room</h3>
              <p className="mt-2 text-sm text-muted">
                Surrounded by reference books, wide tables, and independent lighting for intensive research.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default BentoSection
