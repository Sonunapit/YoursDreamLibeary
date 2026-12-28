import { useLoad } from '../../hooks/useLoad.js';
import { getMyRequests } from '../requests/api.js';
import { getMyChanges } from '../changes/api.js';
import { getMyAdmissions } from '../admissions/api.js';

export default function History() {
  const requests = useLoad(getMyRequests);
  const changes = useLoad(getMyChanges);
  const admissions = useLoad(getMyAdmissions);
  return (
    <section>
      <h2>History</h2>
      <ul>
        {admissions.data?.admissions.map((a) => <li key={a._id}>Admission {a.admissionNo}: seat {a.seatNumber}, {a.status}</li>)}
        {requests.data?.requests.map((r) => <li key={r._id}>Seat {r.seatNumber} request: {r.status} {r.adminNote}</li>)}
        {changes.data?.changes.map((c) => <li key={c._id}>{c.type} change: {c.status} {c.adminNote}</li>)}
      </ul>
    </section>
  );
}
