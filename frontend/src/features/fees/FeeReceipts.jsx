import { useState } from 'react';
import { api } from '../../lib/apiClient.js';
import { useLoad } from '../../hooks/useLoad.js';
import { run, values } from '../../lib/form.js';

const getAll = () => api('/fees');
const getMine = () => api('/fees/me');
const date = (d) => new Date(d).toLocaleDateString('en-IN');

const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
function words(n) {
  if (n < 20) return ones[n];
  if (n < 100) return `${tens[Math.floor(n / 10)]} ${ones[n % 10]}`.trim();
  if (n < 1000) return `${ones[Math.floor(n / 100)]} Hundred ${words(n % 100)}`.trim();
  return `${words(Math.floor(n / 1000))} Thousand ${words(n % 1000)}`.trim();
}

const Row = ({ label, children }) => (
  <p className="flex items-end gap-2"><span className="whitespace-nowrap">{label}</span>
    <span className="grow border-b border-dotted border-red-800 font-semibold text-blue-900">{children}</span></p>
);

// payment ho to saved receipt, warna admin ka form
function Receipt({ account, payment, onSaved, onClose }) {
  const a = account.admission;
  const save = (e) => {
    e.preventDefault();
    const v = values(e.target);
    run(async () => {
      const { payment: saved } = await api('/fees', 'POST', { ...v, admissionId: a._id, month: account.nextMonth });
      onSaved(saved);
    }, 'Fee save ho gayi');
  };
  const Box = payment ? 'div' : 'form';

  return (
    <div className="receipt-bg fixed inset-0 z-20 overflow-auto bg-black/60 p-4">
      <Box onSubmit={payment ? undefined : save} className="receipt mx-auto max-w-xl space-y-2 border-4 border-double border-red-800 bg-yellow-100 p-5 text-red-800">
        <h3 className="text-center font-serif text-2xl font-bold italic">** Your dream’s library **</h3>
        <p className="text-center text-sm">Self Study Centre<br />At- Mahuda More, (Near MRF Showroom), Dhanbad-828305<br />Mob. No. : 6205571926 (Rajesh Sir)</p>
        <p className="text-center font-bold underline">FEE RECEIPT</p>
        <Row label="Admission No.">{a.admissionNo}</Row>
        <Row label="Date">{payment ? date(payment.paidOn || payment.createdAt) : <input name="paidOn" type="date" defaultValue={new Date().toLocaleDateString('en-CA')} required />}</Row>
        <Row label="Mr/Ms">{a.studentName}</Row>
        <Row label="S/o, D/o">{a.fatherName}</Row>
        <Row label="Shift">{a.shift}</Row>
        <Row label="Seat">{a.seatNumber}</Row>
        <Row label="Monthly fee">₹{a.monthlyFee}</Row>
        <Row label="Mode of payment">{payment ? payment.mode : <select name="mode"><option>Cash</option><option>Online</option></select>}</Row>
        {!payment && <Row label="UPI ref. (online)"><input name="reference" maxLength={40} /></Row>}
        {payment?.reference && <Row label="Reference">{payment.reference}</Row>}
        <Row label="Rs.">{payment ? payment.amount : a.monthlyFee}</Row>
        <Row label="Amount in words">{words(payment ? payment.amount : a.monthlyFee)} Only</Row>
        <p className="pt-8 text-right">Director’s Sign.</p>
        <p className="border-t border-red-800 text-center text-xs">Note : Fee once paid will not be returned in any circumstances.</p>
        <div className="no-print flex gap-2 pt-2">
          {payment ? <button type="button" onClick={() => window.print()}>Print / PDF</button> : <button>Save fee</button>}
          <button type="button" onClick={onClose}>Band karo</button>
        </div>
      </Box>
      <style>{`@media print { body * { visibility: hidden; } .receipt, .receipt * { visibility: visible; } .receipt-bg { position: absolute; background: none; } .no-print { display: none; } }`}</style>
    </div>
  );
}

export default function FeeReceipts({ admin }) {
  const { data, error, load } = useLoad(admin ? getAll : getMine);
  const [open, setOpen] = useState(null);

  return (
    <section>
      <h2>Fee receipts</h2>
      {error && <p>{error}</p>}
      {data?.accounts.map((x) => (
        <div key={x.admission._id} className="space-y-2 border-b py-2">
          <p><b>{x.admission.studentName}</b>, seat {x.admission.seatNumber}. {x.dueAmount ? `Baaki ₹${x.dueAmount}` : 'Koi baaki nahi'}, agli unpaid date {date(x.nextDate)}</p>
          <div className="flex flex-wrap gap-2">
            {admin && <button onClick={() => setOpen({ account: x })}>Fee jama karo</button>}
            {x.payments.map((p) => <button key={p._id} onClick={() => setOpen({ account: x, payment: p })}>Receipt {date(p.paidOn || p.createdAt)}</button>)}
          </div>
        </div>
      ))}
      {open && <Receipt {...open} onClose={() => setOpen(null)} onSaved={(payment) => { setOpen({ ...open, payment }); load(); }} />}
    </section>
  );
}