import { useLoad } from '../../hooks/useLoad.js';
import { run, values } from '../../lib/form.js';
import { getShifts, updateShift } from '../shifts/api.js';
import { createSeat, updateSeat, bookSeat, freeSeat } from './api.js';
import { api } from '../../lib/apiClient.js';

const Pick = ({ name, options }) => (
  <select name={name}>
    {options.map(([v, t]) => (
      <option key={v} value={v}>
        {t}
      </option>
    ))}
  </select>
);
const shiftOptions = [
  ['FIRST', '1st'],
  ['SECOND', '2nd'],
  ['FULL', 'Full'],
];

export default function SettingsPage() {
  const shifts = useLoad(getShifts);
  const submit = (handler, done) => (e) => {
    e.preventDefault();
    run(() => handler(values(e.target)), done, shifts.load);
  };

  return (
    <>
      <section>
        <h2>Shift timing aur price</h2>
        {shifts.data?.shifts.map((s) => (
          <form
            key={s.code}
            className="mb-3 grid grid-cols-2 gap-2 sm:grid-cols-5"
            onSubmit={submit(
              (v) =>
                updateShift(s.code, {
                  ...v,
                  priceBoys: Number(v.priceBoys),
                  priceGirls: Number(v.priceGirls),
                }),
              'Shift update ho gayi',
            )}
          >
            <label>
              {s.name} start
              <input name="startTime" type="time" defaultValue={s.startTime} />
            </label>
            <label>
              End
              <input name="endTime" type="time" defaultValue={s.endTime} />
            </label>
            <label>
              Boys ₹<input name="priceBoys" type="number" min="0" defaultValue={s.priceBoys} />
            </label>
            <label>
              Girls ₹<input name="priceGirls" type="number" min="0" defaultValue={s.priceGirls} />
            </label>
            <button>Save</button>
          </form>
        ))}
      </section>

      <form
        className="max-w-sm space-y-2"
        onSubmit={submit((v) => createSeat({ number: Number(v.number) }), 'Seat add ho gayi')}
      >
        <h2>Nayi seat</h2>
        <input name="number" type="number" min="1" placeholder="Seat number" required />
        <button>Add seat</button>
      </form>

      <form
        className="max-w-sm space-y-2"
        onSubmit={submit((v) => {
          if (!window.confirm(`Seat ${v.number} delete karein?`)) throw new Error('Delete cancel kiya');
          return api('/seats/' + v.number, 'DELETE');
        }, 'Seat delete ho gayi')}
      >
        <h2>Seat delete karo</h2>
        <input name="number" type="number" min="1" placeholder="Seat number" required />
        <button>Delete seat</button>
      </form>

      <form
        className="max-w-sm space-y-2"
        onSubmit={submit(
          (v) => updateSeat(v.number, { reservedFor: v.reserved || null, isEnabled: v.enabled === 'yes' }),
          'Seat update ho gayi',
        )}
      >
        <h2>Seat edit</h2>
        <input name="number" type="number" min="1" placeholder="Seat number" required />
        <Pick
          name="reserved"
          options={[
            ['', 'General'],
            ['girls', 'Girls reserved'],
          ]}
        />
        <Pick
          name="enabled"
          options={[
            ['yes', 'Chalu'],
            ['no', 'Band'],
          ]}
        />
        <button>Update seat</button>
      </form>

      <form
        className="max-w-sm space-y-2"
        onSubmit={submit(({ number, ...body }) => bookSeat(number, body), 'Seat book ho gayi')}
      >
        <h2>Direct booking</h2>
        <input name="number" type="number" min="1" placeholder="Seat number" required />
        <Pick name="shift" options={shiftOptions} />
        <Pick
          name="gender"
          options={[
            ['male', 'Boy'],
            ['female', 'Girl'],
          ]}
        />
        <input name="studentName" placeholder="Student naam" />
        <button>Book</button>
      </form>

      <form
        className="max-w-sm space-y-2"
        onSubmit={submit((v) => freeSeat(v.number, v.shift), 'Seat free ho gayi')}
      >
        <h2>Direct booking free karo</h2>
        <input name="number" type="number" min="1" placeholder="Seat number" required />
        <Pick name="shift" options={shiftOptions} />
        <button>Free</button>
      </form>
    </>
  );
}
