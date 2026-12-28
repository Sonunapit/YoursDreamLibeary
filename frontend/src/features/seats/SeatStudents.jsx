import { useLoad } from '../../hooks/useLoad.js';
import { getActiveAdmissions } from '../admissions/api.js';
import { getPendingRequests } from '../requests/api.js';

const halves = { FIRST: [1], SECOND: [2], FULL: [1, 2] };

export default function SeatStudents({ seat }) {
  const admissions = useLoad(getActiveAdmissions);
  const requests = useLoad(getPendingRequests);
  const error = admissions.error || requests.error;
  if (error) return <p>{error}</p>;
  if (!admissions.data || !requests.data) return <p>Loading…</p>;

  const booked = admissions.data.admissions.filter((a) => a.seatNumber === seat.number);
  const holds = requests.data.requests.filter((r) => r.seatNumber === seat.number);

  // booked dikh raha ho par admission na ho, to admin ki direct booking hai
  const covered = booked.flatMap((a) => halves[a.shift]);
  const direct = [[1, seat.first, '1st shift'], [2, seat.second, '2nd shift']]
    .filter(([half, status]) => status === 'booked' && !covered.includes(half));

  return (
    <div className="space-y-2">
      {booked.map((a) => (
        <div key={a._id} className="rounded-xl border p-3">
          <p><b>{a.studentName}</b> ({a.shift} shift)</p>
          <p>Father: {a.fatherName}</p>
          <p>Phone: <a href={`tel:+91${a.contact}`} className="underline">{a.contact}</a></p>
          <p>Admission no: {a.admissionNo}, fee ₹{a.monthlyFee}</p>
          <p>Admission date: {new Date(a.admissionDate).toLocaleDateString('en-IN')}</p>
        </div>
      ))}
      {holds.map((r) => (
        <p key={r._id} className="rounded-xl border p-3">
          <b>{r.user?.name}</b> ({r.shift}), {r.user?.phone}: request pending (hold)
        </p>
      ))}
      {direct.map(([half, , label]) => <p key={half}>{label}: direct booking, student ka record nahi hai.</p>)}
      {!booked.length && !holds.length && !direct.length && <p>Ye seat khali hai.</p>}
    </div>
  );
}