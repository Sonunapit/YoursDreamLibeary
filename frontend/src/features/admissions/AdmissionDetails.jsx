const date = (d) => (d ? new Date(d).toLocaleDateString('en-IN') : '-');

export default function AdmissionDetails({ a }) {
  const rows = [
    ['Admission No', a.admissionNo],
    ['Date of admission', date(a.admissionDate)],
    ['Student name', a.studentName],
    ['Father name', a.fatherName],
    ['Date of birth', date(a.dob)],
    ['Gender', a.gender],
    ['Contact', a.contact],
    ['Aadhaar (last 4)', a.aadhaarLast4 || '-'],
    ['Address', a.address],
    ['Seat', a.seatNumber],
    ['Shift', a.shift],
    ['Monthly fee', `₹${a.monthlyFee}`],
    ['Security money', `₹${a.securityMoney}`],
  ];

  return (
    <div className="py-2">
      {rows.map(([label, value]) => (
        <p key={label}><strong>{label}:</strong> {value}</p>
      ))}
    </div>
  );
}