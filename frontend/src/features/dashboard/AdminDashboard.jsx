import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLoad } from '../../hooks/useLoad.js';
import { run } from '../../lib/form.js';
import { getUsers, resetPassword } from '../users/api.js';
import { getPendingRequests, rejectRequest } from '../requests/api.js';
import { getActiveAdmissions, deactivate } from '../admissions/api.js';
import { getPendingChanges, approveChange, rejectChange } from '../changes/api.js';
import { getNotifications, readAll } from '../notifications/api.js';
import { getAdminDashboard } from '../dashboard/api.js';
import ApproveForm from '../admissions/ApproveForm.jsx';
import AdmissionDetails from '../admissions/AdmissionDetails.jsx';
import EditStudent from '../admissions/EditStudent.jsx';
import FeeReceipts from '../fees/FeeReceipts.jsx';
import InactiveStudents from '../admissions/InactiveStudents.jsx';




const card = 'rounded-2xl border border-black/10 bg-white p-4 text-black dark:border-white/10 dark:bg-slate-900 dark:text-white';
const input = '!w-full rounded-xl border border-black/20 bg-white px-4 py-3 text-black sm:!w-auto';
const has = (query, ...values) => values.join(' ').toLowerCase().includes(query.trim().toLowerCase());
const searchBy = [['all', 'Sab'], ['studentName', 'Naam'], ['admissionNo', 'Admission no.'], ['fatherName', 'Father naam']];
const Empty = ({ children }) => <p className="rounded-2xl border-2 border-dashed border-black/15 p-8 text-center">{children}</p>;

export default function Admin() {
  const dash = useLoad(getAdminDashboard);
  const requests = useLoad(getPendingRequests);
  const changes = useLoad(getPendingChanges);
  const students = useLoad(getActiveAdmissions);
  const users = useLoad(getUsers);
  const notes = useLoad(getNotifications);
  const [tab, setTab] = useState('students');
  const [query, setQuery] = useState('');
  const [shift, setShift] = useState('');
  const [field, setField] = useState('all');
  const [updated, setUpdated] = useState(new Date());

  const loads = [dash.load, requests.load, changes.load, students.load, users.load, notes.load];
  const reload = () => Promise.all(loads.map((load) => load())).then(() => setUpdated(new Date()));

  // har 15 second me aur tab par wapas aane par taza data
  useEffect(() => {
    const refresh = () => document.visibilityState === 'visible' && reload();
    const timer = setInterval(refresh, 15000);
    document.addEventListener('visibilitychange', refresh);
    return () => { clearInterval(timer); document.removeEventListener('visibilitychange', refresh); };
  }, loads);

  if (!dash.data) return <p className="py-20 text-center">{dash.error || 'Loading…'}</p>;
  const d = dash.data;
  const failed = [dash, requests, changes, students, users, notes].find((x) => x.error)?.error;

  const list = (students.data?.admissions || []).filter((s) =>
    (!shift || s.shift === shift) &&
    (field === 'all'
      ? has(query, s.studentName, s.fatherName, s.admissionNo, s.contact, `seat ${s.seatNumber}`)
      : has(query, s[field])));
  const accounts = (users.data?.users || []).filter((u) => u.role === 'student' && has(query, u.name, u.phone));

  const reject = (send, id) => {
    const reason = prompt('Reject karne ka reason');
    if (reason) run(() => send(id, { reason }), 'Reject ho gaya', reload);
  };
  const reset = (id) => confirm('Password reset karein?') && run(async () => {
    const { tempPassword } = await resetPassword(id);
    prompt('Ye temporary password student ko dein', tempPassword);
  });

  const tabs = [
    ['students', 'Students', d.activeStudents],
    ['fees', 'Fees'],
    ['requests', 'Seat requests', d.pending.seatRequests],
    ['changes', 'Change requests', d.pending.changeRequests],
    ['accounts', 'Passwords'],
    ['notes', 'Notifications', notes.data?.unread],
  ];
  const short = { students: 'Students', fees: 'Fees', requests: 'Requests', changes: 'Changes', accounts: 'Password', notes: 'Alerts' };
  const search = (placeholder) => (
    <input type="search" className={`${input} grow`} placeholder={placeholder} aria-label={placeholder} value={query} onChange={(e) => setQuery(e.target.value)} />
  );

  return (
    <div className="space-y-4 pb-28 sm:space-y-6 sm:pb-0">
      <header className="rounded-3xl bg-plum p-4 text-white sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-extrabold sm:text-3xl">Admin dashboard</h1>
          <Link to="/admin/settings" className="underline">Price, timing aur seats settings</Link>
        </div>
        <dl className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[['Active students', d.activeStudents], ['1st shift me khali', d.seats.firstAvailable], ['2nd shift me khali', d.seats.secondAvailable], ['Monthly fee total', `₹${d.monthlyFeeTotal}`]].map(([label, value]) => (
            <div key={label}><dt className="text-sm text-white/75">{label}</dt><dd className="text-2xl font-bold sm:text-3xl">{value}</dd></div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-white/75">Aakhri update {updated.toLocaleTimeString('en-IN')}. <button type="button" className="!w-auto !bg-transparent !p-0 !text-white underline" onClick={reload}>Abhi refresh karo</button></p>
      </header>

      {failed && <p role="alert" className="rounded-xl bg-rose-100 p-3 text-rose-900">Data update nahi hua: {failed}</p>}

      {/* mobile par neeche, badi screen par upar */}
      <nav aria-label="Admin sections" className="fixed inset-x-0 bottom-0 z-10 grid grid-cols-6 gap-1 border-t border-black/10 bg-white p-2 pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))] sm:static sm:flex sm:border-0 sm:bg-transparent sm:p-0">
        {tabs.map(([key, label, count]) => (
          <button key={key} type="button" aria-pressed={tab === key} onClick={() => { setTab(key); setQuery(''); }}
            className={`relative min-h-12 !w-full !rounded-xl !px-1 !py-2 text-[11px] sm:!w-auto sm:!px-4 sm:text-sm ${tab === key ? '!bg-plum !text-white' : '!bg-pink !text-black'}`}>
            {short[key]}
            {count > 0 && <span className="ml-1 inline-block rounded-full bg-rose-600 px-1.5 text-xs text-white">{count}</span>}
          </button>
        ))}
      </nav>

      {tab === 'fees' && <FeeReceipts admin />}

      {tab === 'students' && (
        <section className="space-y-3">
          <div className="sticky top-0 z-10 space-y-2 rounded-2xl bg-white p-3 text-black shadow-md">
            <div className="flex">{search(field === 'all' ? 'Naam, admission no. ya father naam' : `${searchBy.find(([key]) => key === field)[1]} se khojein`)}</div>
            <div className="flex gap-2 overflow-x-auto">
              {searchBy.map(([key, label]) => (
                <button key={key} type="button" aria-pressed={field === key} onClick={() => setField(key)}
                  className={`!w-auto shrink-0 !rounded-full !px-4 !py-2 text-sm ${field === key ? '!bg-plum !text-white' : '!bg-pink !text-black'}`}>
                  {label}
                </button>
              ))}
            </div>
            <select className={input} aria-label="Shift filter" value={shift} onChange={(e) => setShift(e.target.value)}>
              <option value="">Sabhi shift</option><option>FIRST</option><option>SECOND</option><option>FULL</option>
            </select>
          </div>
          <p className="text-sm">{list.length} students dikh rahe hain</p>
          {list.map((s) => (
            <details key={s._id} className={card}>
              <summary className="flex cursor-pointer list-none items-center gap-3">
                <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-plum text-lg font-bold text-white">{s.studentName?.[0]?.toUpperCase()}</span>
                <span className="min-w-0 grow">
                  <b className="block truncate">{s.studentName}</b>
                  <span className="block truncate text-sm opacity-70">Father: {s.fatherName}</span>
                  <span className="block truncate text-sm opacity-70">Adm. no. {s.admissionNo}</span>
                </span>
                <span className="shrink-0 rounded-xl bg-pink px-2 py-1 text-center text-xs text-black"><b className="block text-base">{s.seatNumber}</b>{s.shift}</span>
              </summary>
              <div className="mt-3 space-y-3 border-t border-black/10 pt-3">
                <a href={`tel:+91${s.contact}`} className="block rounded-xl border-2 border-plum py-3 text-center font-semibold">Call {s.contact}</a>
                <AdmissionDetails a={s} />
                <EditStudent admission={s} onSaved={reload} />
                <button type="button" className="!bg-rose-700 !text-white" onClick={() => confirm('Student inactive karein?') && run(() => deactivate(s._id), 'Inactive ho gaya', reload)}>Inactive karo</button>
              </div>
            </details>
          ))}
          {students.data && !list.length && <Empty>Koi student nahi mila.</Empty>}
          <InactiveStudents onSaved={reload} />
        </section>
      )}

      {/* hidden rakha hai taaki bhara hua form tab badalne par na mite */}
      <section className="space-y-3" hidden={tab !== 'requests'}>
        {requests.data?.requests.map((r) => (
          <details key={r._id} className={card}>
            <summary className="cursor-pointer"><b>{r.user?.name}</b>, {r.user?.phone}: seat {r.seatNumber}, {r.shift}</summary>
            <ApproveForm request={r} onSaved={reload} onReject={() => reject(rejectRequest, r._id)} />
          </details>
        ))}
        {requests.data && !requests.data.requests.length && <Empty>Koi seat request pending nahi hai.</Empty>}
      </section>

      {tab === 'changes' && (
        <section className="space-y-3">
          {changes.data?.changes.map((c) => (
            <div key={c._id} className={`${card} flex flex-wrap items-center gap-3`}>
              <p className="grow"><b>{c.user?.name}</b>: {c.type} {c.value} {c.seatNumber && `seat ${c.seatNumber}, ${c.shift}`}</p>
              <button type="button" onClick={() => run(() => approveChange(c._id), 'Approve ho gaya', reload)}>Approve</button>
              <button type="button" onClick={() => reject(rejectChange, c._id)}>Reject</button>
            </div>
          ))}
          {changes.data && !changes.data.changes.length && <Empty>Koi change request pending nahi hai.</Empty>}
        </section>
      )}

      {tab === 'accounts' && (
        <section className="space-y-3">
          {search('Naam ya phone se khojein')}
          {accounts.map((u) => (
            <div key={u._id} className={`${card} flex items-center gap-3`}>
              <p className="grow"><b>{u.name}</b><span className="block text-sm opacity-70">{u.phone}</span></p>
              <button type="button" className="!w-auto" onClick={() => reset(u._id)}>Reset password</button>
            </div>
          ))}
          {users.data && !accounts.length && <Empty>Koi account nahi mila.</Empty>}
        </section>
      )}

      {tab === 'notes' && (
        <section className="space-y-3">
          <button type="button" onClick={() => run(readAll, '', reload)}>Sab read karo</button>
          <ul className="space-y-2">{notes.data?.notifications.slice(0, 20).map((n) => <li key={n._id} className={`${card} ${n.readAt ? '' : 'font-semibold'}`}>{n.message}</li>)}</ul>
          {notes.data && !notes.data.notifications.length && <Empty>Abhi koi notification nahi.</Empty>}
        </section>
      )}
    </div>
  );
}