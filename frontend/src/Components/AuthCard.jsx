import Sketch from "./Sketch"

const points = [
  "Requests are ranked fairly by purpose and priority",
  "Choose your own seats on the seat map",
  "An alternative room or the waitlist when it is full",
]

// the box around the login and sign up forms: a teal side with a drawing, and the form
const AuthCard = ({ title, subtitle, children, footer }) => {
  return (
    <div className="bg-linear-to-br from-mint/40 via-paper to-blush/60">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl items-center px-4 py-10">
        <div className="grid w-full overflow-hidden rounded-4xl bg-white shadow-2xl shadow-brand/15 md:grid-cols-5">
          <div className="relative hidden flex-col justify-between gap-8 overflow-hidden bg-brand p-10 text-cream md:col-span-2 md:flex">
            <span className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-brand-light/50"></span>
            <span className="absolute -bottom-20 -left-16 h-60 w-60 rounded-full bg-brand-dark/60"></span>

            <div className="relative flex items-center gap-2 text-lg font-bold">
              <img src="/favicon.svg" alt="" className="h-8 w-8" />
              Atlas Room
            </div>

            <div className="relative">
              <Sketch name="student" className="mx-auto w-full max-w-xs text-cream" />
              <h2 className="mt-6 text-2xl font-bold">Quiet spaces. Big ideas. Better you.</h2>
              <ul className="mt-4 space-y-2 text-sm text-cream/85">
                {points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="text-peach">✓</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-6 sm:p-10 md:col-span-3 md:p-12">
            <div className="mb-6 flex items-center gap-2 text-lg font-bold text-brand md:hidden">
              <img src="/favicon.svg" alt="" className="h-7 w-7" />
              Atlas Room
            </div>
            <h1 className="text-3xl font-bold">{title}</h1>
            <p className="mt-2 text-sm text-muted">{subtitle}</p>
            <div className="mt-8">{children}</div>
            {footer && <div className="mt-8 border-t border-line pt-6 text-sm text-muted">{footer}</div>}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuthCard
