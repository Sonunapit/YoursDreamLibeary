import { api } from '../../lib/apiClient.js';
import { useLoad } from '../../hooks/useLoad.js';
import { run, values } from '../../lib/form.js';

const getInactive = () => api('/admissions?status=inactive');

export default function InactiveStudents({ onSaved }) {
  const { data, load } = useLoad(getInactive);
  const readmit = (id) => (e) => {
    e.preventDefault();
    const v = values(e.target);
    run(() => api(`/admissions/${id}/readmit`, 'POST', { ...v, seatNumber: Number(v.seatNumber) }),
      'Re-admission ho gaya', () => { load(); onSaved(); });
  };

  return (
    <section className="space-y-2">
      <h2>Inactive students</h2>
      <button type="button" onClick={load}>List refresh karo</button>
      {data?.admissions.map((a) => (
        <details key={a._id} className="rounded-xl border p-3">
          <summary>{a.studentName}, purana no. {a.admissionNo}</summary>
          <form onSubmit={readmit(a._id)} className="space-y-2 pt-2">
            <input name="admissionNo" placeholder="Naya admission no." required />
            <input name="seatNumber" type="number" min="1" placeholder="Nayi seat no." required />
            <select name="shift"><option>FIRST</option><option>SECOND</option><option>FULL</option></select>
            <input name="admissionDate" type="date" required />
            <button>Re-admit karo</button>
          </form>
        </details>
      ))}
    </section>
  );
}