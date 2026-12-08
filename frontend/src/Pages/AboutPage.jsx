import Icon from "../Components/Icon"

const team = [
  {
    letter: "J",
    name: "Jasandeep",
    role: "Rooms, bookings and the booking screens",
    text: "Built the resources and reservations part of the API, and the pages where students request rooms, pick seats and follow their bookings.",
    tags: ["Resources", "Reservations", "Seat picker"],
  },
  {
    letter: "L",
    name: "Lovish Manchanda",
    role: "Accounts, allocation and the database",
    text: "Built the login with JWT, the priority score, the allocation that ranks the requests, the offers and the migration to MongoDB Atlas.",
    tags: ["Auth", "Allocation", "MongoDB Atlas"],
  },
  {
    letter: "K",
    name: "Krishna Rawat",
    role: "Admin panel and library staff tools",
    text: "Built the admin panel, the exam windows, the messages to the library desk and the editor for the seat maps of the rooms.",
    tags: ["Admin panel", "Exam windows", "Seat map editor"],
  },
]

const principles = [
  {
    icon: "book",
    title: "Purpose comes first",
    text: "A job interview or an exam is placed before general study. Inside the same purpose, the priority score decides.",
  },
  {
    icon: "clock",
    title: "Reliability is rewarded",
    text: "Every no-show in the last 90 days lowers the reliability part of the score, so students who come keep their place.",
  },
  {
    icon: "users",
    title: "Groups stay together",
    text: "A group is never split. If it does not fit, the group gets one alternative room or can wait on the waitlist.",
  },
]

const AboutPage = () => {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <section className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-brand">About Atlas Room</p>
        <h1 className="mt-2 text-4xl font-bold">
          Crafted for focus. <span className="text-brand">Built for scholars.</span>
        </h1>
        <p className="mt-4 text-muted">
          Atlas Room solves the fight for seats in busy exam weeks. Students send a request, and the admin runs one
          allocation that gives out the rooms and seats in a fair order.
        </p>
      </section>

      <section className="mt-14 grid gap-6 md:grid-cols-3">
        {team.map((member) => (
          <div key={member.name} className="rounded-2xl border border-line bg-white p-6 shadow-sm">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-lg font-bold text-white">
              {member.letter}
            </span>
            <h2 className="mt-4 text-lg font-bold">{member.name}</h2>
            <p className="text-sm font-semibold text-brand">{member.role}</p>
            <p className="mt-3 text-sm text-muted">{member.text}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {member.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-cream px-3 py-1 text-xs font-medium text-muted">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="mt-14">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">How we decide</p>
          <h2 className="mt-1 text-2xl font-bold">Built on three principles</h2>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {principles.map((principle) => (
            <div key={principle.title} className="rounded-2xl bg-blush p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand">
                <Icon name={principle.icon} size={22} />
              </span>
              <h3 className="mt-2 text-lg font-bold">{principle.title}</h3>
              <p className="mt-2 text-sm text-muted">{principle.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default AboutPage
