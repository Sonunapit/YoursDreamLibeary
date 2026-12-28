import { useState } from "react";
import { useLoad } from "../../hooks/useLoad.js";
import { run, values } from "../../lib/form.js";
import { changePassword } from "../auth/api.js";
import { cancelRequest } from "../requests/api.js";
import { createChange } from "../changes/api.js";
import { getNotifications, readAll } from "../notifications/api.js";
import { getStudentDashboard } from "../dashboard/api.js";
import History from "./History.jsx";
import PhotoUpload from "../auth/PhotoUpload.jsx";
import FeeReceipts from '../fees/FeeReceipts.jsx';



export default function Student() {
  const dash = useLoad(getStudentDashboard);
  const notes = useLoad(getNotifications);
  const [type, setType] = useState("seat_shift");

  if (!dash.data) return <p>{dash.error || "Loading..."}</p>;

  const { profile, admission: a, seatRequest: r } = dash.data;

  const change = (e) => {
    e.preventDefault();

    const v = values(e.target);

    if (v.seatNumber) {
      v.seatNumber = Number(v.seatNumber);
    }

    run(() => createChange({ type, ...v }), "Request bhej di", dash.load);
  };

  const password = (e) => {
    e.preventDefault();

    run(
      () => changePassword(values(e.target)),
      "Password badal gaya",
      () => e.target.reset()
    );
  };
  

  return (
    <>
      {/* Student Profile */}
      <section className="space-y-3 rounded-lg border p-4 shadow">
        <h2 className="text-2xl font-bold">
          Namaste, {profile.name}
        </h2>

        {/* Profile Photo */}
        <PhotoUpload user={profile} onSaved={dash.load} />

        {a ? (
          <>
            <p>
              <strong>Admission No:</strong> {a.admissionNo}
            </p>

            <p>
              <strong>Seat Number:</strong> {a.seatNumber}
            </p>

            <p>
              <strong>Shift:</strong> {a.shift}
            </p>

            <p>
              <strong>Monthly Fee:</strong> ₹{a.monthlyFee}
            </p>

            <p>
              <strong>Admission Date:</strong>{" "}
              {new Date(a.admissionDate).toLocaleDateString("en-IN")}
            </p>
          </>
        ) : r ? (
          <p>
            Seat {r.seatNumber} ({r.shift}) ki request admin ke paas hai.
          </p>
        ) : (
          <p>Abhi koi admission nahi hai. Home page se seat chuniye.</p>
        )}

        {r && (
          <button
            onClick={() =>
              run(
                () => cancelRequest(r._id),
                "Request cancel ho gayi",
                dash.load
              )
            }
          >
            Request Cancel Karo
          </button>
        )}
      </section>

      {/* Change Request */}
      {a && (
        <section className="mt-6">
          <h2 className="text-xl font-semibold mb-3">
            Badlav ki Request
          </h2>

          <form
            onSubmit={change}
            className="max-w-sm space-y-2"
          >
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="seat_shift">Seat ya Shift</option>
              <option value="name">Naam</option>
              <option value="phone">Phone</option>
              <option value="address">Address</option>
              <option value="leave">Library Chhodna</option>
            </select>

            {type === "seat_shift" && (
              <>
                <input
                  name="seatNumber"
                  type="number"
                  min="1"
                  placeholder="Nayi Seat Number"
                  required
                />

                <select name="shift">
                  <option>FIRST</option>
                  <option>SECOND</option>
                  <option>FULL</option>
                </select>
              </>
            )}

            {["name", "phone", "address"].includes(type) && (
              <input
                key={type}
                name="value"
                placeholder="Naya Value"
                required
              />
            )}

            <button>Request Bhejo</button>
          </form>
        </section>
      )}
     <FeeReceipts />
      {/* History */}
      <History />

      {/* Notifications */}
      <section className="mt-6">
        <h2 className="text-xl font-semibold">Notifications</h2>

        {notes.data?.unread > 0 && (
          <button
            onClick={() =>
              run(() => readAll(), "", notes.load)
            }
          >
            {notes.data.unread} naye, Read Mark Karo
          </button>
        )}

        <ul>
          {notes.data?.notifications.map((n) => (
            <li
              key={n._id}
              className={n.readAt ? "" : "font-semibold"}
            >
              {n.message}
            </li>
          ))}
        </ul>

        {notes.data?.notifications.length === 0 && (
          <p>Abhi koi notification nahi.</p>
        )}
      </section>

      {/* Change Password */}
      <form
        onSubmit={password}
        className="max-w-sm space-y-2 mt-6"
      >
        <h2 className="text-xl font-semibold">
          Password Badlo
        </h2>

        <input
          name="oldPassword"
          type="password"
          placeholder="Purana Password"
          required
        />

        <input
          name="newPassword"
          type="password"
          placeholder="Naya Password"
          minLength={8}
          required
        />

        <button>Password Badlo</button>
      </form>
    </>
  );
}