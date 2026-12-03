// the box around the login and sign up forms: the form on the left, a picture on the right
const AuthCard = ({ title, subtitle, children }) => {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:py-16">
      <div className="grid overflow-hidden rounded-3xl border border-line bg-white shadow-sm md:grid-cols-2">
        <div className="p-6 sm:p-10">
          <h1 className="text-3xl font-bold">{title}</h1>
          <p className="mt-2 text-sm text-muted">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>

        <div className="hidden flex-col items-center justify-center gap-6 bg-brand p-10 text-center text-cream md:flex">
          <img src="/images/character-scene.webp" alt="" className="w-full max-w-xs rounded-2xl" />
          <p className="text-xs font-semibold uppercase tracking-widest">
            Quiet spaces. Big ideas. Better you.
          </p>
        </div>
      </div>
    </div>
  )
}

export default AuthCard
