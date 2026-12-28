import { api } from '../../lib/apiClient.js';
import { run, values } from '../../lib/form.js';

const fields = [['studentName', 'Naam'], ['fatherName', 'Father naam'], ['dob', 'Date of birth', 'date'],
  ['contact', 'Contact no.'], ['address', 'Address'], ['admissionDate', 'Admission date', 'date'],
  ['securityMoney', 'Security money', 'number'], ['seatNumber', 'Seat no.', 'number']];

export default function EditStudent({ admission: a, onSaved }) {
  const save = (e) => {
    e.preventDefault();
    const v = values(e.target);
    const body = { ...v, securityMoney: Number(v.securityMoney), seatNumber: Number(v.seatNumber) };
    run(() => api('/admissions/' + a._id, 'PATCH', body), 'Student update ho gaya', onSaved);
  };
  return (
    <details className="w-full">
      <summary className="cursor-pointer font-semibold">Student edit karo</summary>
      <form onSubmit={save} className="grid gap-2 py-2 sm:grid-cols-2">
        {fields.map(([name, label, type = 'text']) => (
          <label key={name}>{label}
            <input name={name} type={type} required defaultValue={type === 'date' ? a[name].slice(0, 10) : a[name]} />
          </label>
        ))}
        <label>Shift<select name="shift" defaultValue={a.shift}><option>FIRST</option><option>SECOND</option><option>FULL</option></select></label>
        <button>Save</button>
      </form>
    </details>
  );
}