import { Link } from 'react-router-dom';
import FaqItem from '../components/site/FaqItem.jsx';
import PlanCard from '../components/site/PlanCard.jsx';
import { faqs, site } from '../data/site.js';
import { team } from '../data/team.js';
import { useLibrary } from '../hooks/useLibrary.js';

const box = 'mx-auto max-w-6xl px-4';
const tint = 'bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-white';
const plain = 'bg-white text-slate-900 dark:bg-slate-950 dark:text-white';
const button = 'inline-block rounded-xl bg-orange-600 px-6 py-3 font-bold text-white hover:bg-orange-700';
const card = 'rounded-2xl bg-white p-6 text-slate-900 shadow-xl shadow-slate-900/10 dark:bg-slate-800 dark:text-white';
const offers = [
  ['🤫', 'Shaant mahaul', 'Keep silence aur mobile silent rule.'],
  ['💡', 'Apna cabin', 'Numbered seat aur padhne ke liye light.'],
  ['👩', 'Girls ke liye', 'Alag hall aur washroom ki vyavastha.'],
  ['🏍️', 'Parking', 'Bike aur cycle khadi karne ki jagah.'],
];

const Heading = ({ eyebrow, children, center }) => (
  <div className={`mb-10 ${center ? 'text-center' : ''}`}>
    <p className="font-semibold text-orange-600 dark:text-orange-400">{eyebrow}</p>
    <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">{children}</h2>
  </div>
);

export default function Home() {
  const { data } = useLibrary();
  const summary = data?.summary;

  return (
    <>
      <section className="overflow-hidden bg-plum text-white">
        <div className={`${box} grid items-center gap-12 py-14 lg:grid-cols-2 lg:py-24`}>
          <div>
            <p className="font-medium text-white/80">Self study centre, Mahuda More, Dhanbad</p>
            <h1 className="mt-3 text-4xl font-black leading-tight sm:text-6xl">Har student ke liye, <span className="text-orange-400">apni seat.</span></h1>
            <p className="mt-5 max-w-lg text-lg text-white/80">Competitive exam, school aur college ki taiyari ke liye shaant jagah.</p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link to="/seats" className={button}>Seat chunein</Link>
              <a className="font-semibold underline" href="tel:+916205571926">6205571926</a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div aria-hidden="true" className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-orange-500" />
            <div aria-hidden="true" className="absolute -bottom-6 -left-6 h-40 w-40 rounded-full bg-sky-400" />
            <img src="/gallery/boys-night.jpg" alt="Study hall me padhte students" className="relative aspect-[4/5] w-full rounded-b-full rounded-t-3xl object-cover" />
          </div>
        </div>
      </section>

      <section className={`${tint} py-16`}>
        <div className={box}>
          <Heading eyebrow="Hum kya dete hain" center>Padhai ke liye sab kuch</Heading>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {offers.map(([icon, title, text]) => (
              <div key={title} className={card}>
                <span aria-hidden="true" className="grid h-14 w-14 place-items-center rounded-full bg-plum text-2xl">{icon}</span>
                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm opacity-70">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${plain} py-16`}>
        <div className={`${box} grid items-center gap-12 lg:grid-cols-2`}>
          <div className="grid grid-cols-2 items-end gap-4">
            <img src="/gallery/girls-hall.jpg" alt="Girls hall" loading="lazy" className="aspect-[3/5] w-full rounded-b-full rounded-t-3xl object-cover" />
            <div className="space-y-4">
              <img src="/gallery/boys-day.jpg" alt="Boys hall" loading="lazy" className="aspect-square w-full rounded-b-3xl rounded-t-full object-cover" />
              <img src="/gallery/event.jpg" alt="Library event" loading="lazy" className="aspect-square w-full rounded-full object-cover" />
            </div>
          </div>
          <div>
            <Heading eyebrow="Library ke baare me">Ek jagah jahan padhai me man lage</Heading>
            <ul className="mb-8 grid grid-cols-2 gap-4 font-semibold">
              {['1st, 2nd ya full shift', 'Online seat request', 'Admission record', 'Affordable fees'].map((t) => (
                <li key={t}><span className="mr-2 text-orange-600">✔</span>{t}</li>
              ))}
            </ul>
            <Link to="/gallery" className={button}>Poori gallery dekhein</Link>
          </div>
        </div>
      </section>

      {summary && (
        <section className="bg-plum py-10 text-white">
          <dl className={`${box} grid grid-cols-3 gap-4 text-center`}>
            {[['Total seats', summary.totalSeats], ['1st shift khali', summary.firstAvailable], ['2nd shift khali', summary.secondAvailable]].map(([label, value]) => (
              <div key={label}>
                <dd className="text-4xl font-black sm:text-5xl">{value}</dd>
                <dt className="text-sm text-white/80">{label}</dt>
              </div>
            ))}
          </dl>
        </section>
      )}

      {data?.shifts?.length > 0 && (
        <section className={`${tint} py-16`}>
          <div className={box}>
            <Heading eyebrow="Fees" center>Apni shift chunein</Heading>
            <div className="grid gap-5 md:grid-cols-3">
              {data.shifts.map((p) => <PlanCard key={p.code} plan={p} />)}
            </div>
          </div>
        </section>
      )}

      <section className={`${plain} py-16`}>
        <div className={box}>
          <Heading eyebrow="Hamari team" center>Aapki madad ke liye</Heading>
          <div className="grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
            {team.map((p) => (
              <figure key={p.photo}>
                <img src={p.photo} alt={p.name} loading="lazy" className="mx-auto aspect-square w-full max-w-44 rounded-full object-cover object-top ring-8 ring-slate-100 dark:ring-slate-800" />
                <figcaption className="mt-5">
                  <b className="block">{p.name}</b>
                  <span className="text-sm opacity-60">{p.role}</span>
                  {p.phone && <a className="block underline" href={`tel:+91${p.phone}`}>{p.phone}</a>}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className={`${tint} py-16`}>
        <div className={box}>
          <Heading eyebrow="FAQ">Aksar puche jaane wale sawaal</Heading>
          <div className="max-w-3xl space-y-3">
            {faqs.map(([q, a]) => <FaqItem key={q} question={q} answer={a} />)}
          </div>
        </div>
      </section>

      <section className={`${plain} py-16`}>
        <div className={box}>
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-orange-50 p-8 text-slate-900 sm:p-12 lg:flex-row lg:items-center">
            <div>
              <p className="font-semibold text-orange-700">Admission open</p>
              <h2 className="mt-2 text-3xl font-extrabold">Aaj hi apni seat book karein</h2>
              <p className="mt-2 text-slate-600">{site.address}</p>
            </div>
            <Link to="/seats" className={button}>Khali seat dekhein</Link>
          </div>
        </div>
      </section>
    </>
  );
}