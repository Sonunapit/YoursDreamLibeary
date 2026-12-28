import { site } from '../../data/site.js';
import { team } from '../../data/team.js';

export default function ContactCard({ info, shifts = [] }) {
  return (
    <address className="space-y-4 rounded-3xl bg-plum p-6 not-italic text-white sm:p-8">
      <h3 className="text-2xl font-bold">{info.name}</h3>
      <p>{info.address}</p>
      <ul className="space-y-3">
        {team.filter((p) => p.phone).map((p) => (
          <li key={p.phone} className="flex items-center gap-3">
            <img src={p.photo} alt="" className="h-12 w-12 rounded-full object-cover" />
            <span>
              {p.name}, {p.role}
              <a href={`tel:+91${p.phone}`} className="block text-lg font-bold underline">+91 {p.phone}</a>
            </span>
          </li>
        ))}
      </ul>
      <p><a className="underline" href={`mailto:${site.email}`}>{site.email}</a></p>
      <ul>{shifts.map((s) => <li key={s.code}>{s.name}: {s.startTime} – {s.endTime}</li>)}</ul>
    </address>
  );
}
