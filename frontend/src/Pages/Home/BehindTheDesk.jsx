import Reveal from "../../Components/Reveal"

const BehindTheDesk = () => {
  return (
    <section id="algorithm" className="mx-auto mt-20 max-w-6xl px-4">
      <div className="grid overflow-hidden rounded-3xl md:grid-cols-2">
        <Reveal from="left" className="h-full">
          <div className="flex h-full flex-col justify-center bg-brand p-8 text-cream sm:p-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-peach">Behind the desk</p>
            <h2 className="mt-3 text-3xl font-bold">A library that studies with you.</h2>
            <p className="mt-4 text-cream/80">
              Live availability, fair rules, and room details, organized so your next study session feels effortless.
            </p>
          </div>
        </Reveal>

        <Reveal from="right" className="h-full">
          <div className="flex h-full flex-col justify-center gap-6 bg-cream p-8 sm:p-12">
            <div className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-brand">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
              </span>
              <div>
                <h3 className="font-bold">Live availability</h3>
                <p className="mt-1 text-sm text-muted">No more double bookings or manual room checks.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-brand">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 11l3 3L22 4"></path>
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                </svg>
              </span>
              <div>
                <h3 className="font-bold">Rules with room to breathe</h3>
                <p className="mt-1 text-sm text-muted">
                  Purpose, priority score and group size are checked by the server for every request.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default BehindTheDesk
