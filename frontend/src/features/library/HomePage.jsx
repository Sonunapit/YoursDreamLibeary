import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLoad } from '../../hooks/useLoad.js';
import { run } from '../../lib/form.js';
import { getLibraryInfo } from '../library/api.js';
import { getAvailability } from '../seats/api.js';
import { createRequest } from '../requests/api.js';
import SeatStudents from '../seats/SeatStudents.jsx';

const color = { available: 'bg-emerald-200 text-emerald-950', booked: 'bg-rose-400 text-rose-950', hold: 'bg-amber-300 text-amber-950' };
const status = { available: 'khali', booked: 'booked', hold: 'hold' };
const legend = [['available', 'Khali'], ['hold', 'Hold'], ['booked', 'Booked']];

export default function Home({ user }) {
  const info = useLoad(getLibraryInfo);
  const seats = useLoad(getAvailability);
  const [seat, setSeat] = useState(null);
  const [shift, setShift] = useState('');
  const [gender, setGender] = useState('male');

  const error = info.error || seats.error;
  if (error) return <p role="alert" className="rounded-2xl bg-rose-100 p-4 text-rose-900">{error}</p>;
  if (!info.data || !seats.data) return <p className="py-20 text-center">Seats load ho rahi hain…</p>;

  const { library, shifts, summary } = info.data;
  const halves = seat ? { FIRST: seat.first, SECOND: seat.second, FULL: seat.full } : {};
  const open = Object.keys(halves).filter((code) => halves[code] === 'available');
  const chosen = open.includes(shift) ? shift : open[0];
  const who = seat?.reservedFor ? 'female' : gender;
  const nameOf = (code) => shifts.find((s) => s.code === code)?.name || code;
  const priceOf = (code) => shifts.find((s) => s.code === code)?.[who === 'female' ? 'priceGirls' : 'priceBoys'];

  const request = (e) => {
    e.preventDefault();
    run(
      () => createRequest({ shift: chosen, gender: who, seatNumber: seat.number }),
      'Request bhej di. Seat 48 ghante hold rahegi.',
      () => { setSeat(null); seats.load(); },
    );
  };

  const pill = (active) => `cursor-pointer rounded-xl border-2 px-4 py-2 focus-within:ring-2 focus-within:ring-plum ${active ? 'border-plum bg-pink' : 'border-black/10 bg-white'}`;

  return (
    <div className="space-y-10">
      <header className="rounded-3xl bg-plum p-6 text-white sm:p-10">
        <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">Apni seat chuniye</h1>
        <p className="mt-3 max-w-xl text-white/80">{library.address}. Phone <a className="underline" href={`tel:${library.phone}`}>{library.phone}</a></p>
        <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-3">
          {[['1st shift', summary.firstAvailable], ['2nd shift', summary.secondAvailable], ['Full day', summary.fullAvailable]].map(([label, count]) => (
            <div key={label}>
              <dd className="text-3xl font-bold">{count}<span className="text-base font-normal text-white/60"> / {summary.totalSeats}</span></dd>
              <dt className="text-sm text-white/80">{label} me khali</dt>
            </div>
          ))}
        </dl>
      </header>

      <section className="grid gap-3 sm:grid-cols-3">
        {shifts.map((s) => (
          <div key={s.code} className="rounded-2xl border border-black/10 bg-white p-4 text-black">
            <h2 className="font-bold">{s.name}</h2>
            <p className="text-sm text-black/60">{s.startTime} – {s.endTime}</p>
            <p className="mt-3 text-sm">Boys <b className="text-lg">₹{s.priceBoys}</b>, girls <b className="text-lg">₹{s.priceGirls}</b></p>
          </div>
        ))}
      </section>

      {library.facilities.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {library.facilities.map((f) => <li key={f} className="rounded-full bg-pink px-4 py-1 text-sm text-black">{f}</li>)}
        </ul>
      )}

      <section>
        <h2 className="text-2xl font-bold">Seat map</h2>
        <p className="text-sm">Upar ka half 1st shift, neeche ka 2nd shift.</p>
        <div className="my-3 flex flex-wrap gap-4 text-sm">
          {legend.map(([key, label]) => <span key={key} className="flex items-center gap-2"><i className={`h-3 w-3 rounded-full ${color[key]}`} />{label}</span>)}
        </div>
        <div className="grid grid-cols-5 gap-3 sm:grid-cols-9">
          {seats.data.seats.map((s) => (
            <div key={s.number} role="button" tabIndex={0} title={s.label}
              aria-pressed={seat?.number === s.number}
              aria-label={`Seat ${s.number}, 1st ${status[s.first]}, 2nd ${status[s.second]}${s.reservedFor ? ', girls ke liye' : ''}`}
              onClick={() => setSeat(s)}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setSeat(s))}
              className={`cursor-pointer overflow-hidden rounded-b-md rounded-t-2xl border border-black/10 text-center text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-plum ${seat?.number === s.number ? 'ring-4 ring-plum' : ''}`}>
              <div className={`py-2 ${color[s.first]}`}>{s.number}</div>
              <div className={`h-7 border-t border-white text-xs leading-7 ${color[s.second]}`}>{s.reservedFor ? 'Girls' : ''}</div>
            </div>
          ))}
        </div>
      </section>

      {seat && (
        <section aria-live="polite" className="sticky bottom-3 max-h-[70vh] overflow-y-auto rounded-3xl border-2 border-plum bg-white p-5 text-black shadow-2xl">
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-xl font-bold">Seat {seat.number}: {seat.label}</h2>
            {user?.role === 'admin' && <SeatStudents key={seat.number} seat={seat} />}
            <span role="button" tabIndex={0} className="cursor-pointer underline" onClick={() => setSeat(null)}
              onKeyDown={(e) => e.key === 'Enter' && setSeat(null)}>Band karo</span>
          </div>
          {user?.role !== 'student' ? (
            <p className="mt-2">{user ? 'Request sirf student account se hoti hai.' : <Link to="/login" className="font-semibold underline">Request bhejne ke liye login karein</Link>}</p>
          ) : !chosen ? (
            <p className="mt-2">Ye seat abhi khali nahi hai. Koi aur seat chuniye.</p>
          ) : (
            <form onSubmit={request} className="mt-3 space-y-3">
              <div className="flex flex-wrap gap-2">
                {(seat.reservedFor ? [['female', 'Girl']] : [['male', 'Boy'], ['female', 'Girl']]).map(([value, label]) => (
                  <label key={value} className={pill(who === value)}>
                    <input type="radio" name="gender" className="!sr-only" checked={who === value} onChange={() => setGender(value)} />{label}
                  </label>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {open.map((code) => (
                  <label key={code} className={pill(chosen === code)}>
                    <input type="radio" name="shift" className="!sr-only" checked={chosen === code} onChange={() => setShift(code)} />
                    {nameOf(code)} {priceOf(code) != null && <b>₹{priceOf(code)}</b>}
                  </label>
                ))}
              </div>
              <button className="w-full">Seat request bhejo</button>
            </form>
          )}
        </section>
      )}
    </div>
  );
}