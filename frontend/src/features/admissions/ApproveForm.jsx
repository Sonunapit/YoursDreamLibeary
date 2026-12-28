import { run, values } from '../../lib/form.js';
import { approveAdmission } from './api.js';

export default function ApproveForm({ request: r, onSaved, onReject }) {
  const submit = (e) => {
    e.preventDefault();
    const v = values(e.target);
    const body = {
      ...v,
      seatNumber: Number(v.seatNumber),
      securityMoney: Number(v.securityMoney || 0),
      monthlyFee: v.monthlyFee ? Number(v.monthlyFee) : undefined,
      aadhaarLast4: v.aadhaarLast4 || undefined,
    };
    run(() => approveAdmission(r._id, body), 'Admission ho gaya', onSaved);
  };

  return (
    <form onSubmit={submit} className="grid gap-2 py-2 sm:grid-cols-2">
      <label>Admission no.<input name="admissionNo" required /></label>
      <label>Date of admission<input name="admissionDate" type="date" defaultValue={new Date().toLocaleDateString('en-CA')} required /></label>
      <label>Student naam<input name="studentName" defaultValue={r.user?.name} required /></label>
      <label>Father naam<input name="fatherName" required /></label>
      <label>Date of birth<input name="dob" type="date" required /></label>
      <label>Gender<select name="gender" defaultValue={r.gender}><option value="male">Male</option><option value="female">Female</option></select></label>
      <label>Contact no.<input name="contact" defaultValue={r.user?.phone} required /></label>
      <label>Aadhaar ke last 4 digit<input name="aadhaarLast4" inputMode="numeric" pattern="\d{4}" maxLength={4} /></label>
      <label>Address<input name="address" required /></label>
      <label>Seat no.<input name="seatNumber" type="number" min="1" defaultValue={r.seatNumber} required /></label>
      <label>Shift<select name="shift" defaultValue={r.shift}><option>FIRST</option><option>SECOND</option><option>FULL</option></select></label>
      <label>Monthly fee<input name="monthlyFee" type="number" min="0" placeholder="Khali = automatic" /></label>
      <label>Security money<input name="securityMoney" type="number" min="0" defaultValue="0" /></label>
      <button>Approve admission</button>
      <button type="button" onClick={onReject}>Reject</button>
    </form>
  );
}