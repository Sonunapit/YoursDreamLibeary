import { run, values } from '../../lib/form.js';
import { register, login } from '../auth/api.js';
import { useState } from 'react';

export default function Auth({ onLogin }) {
  const [isNew, setNew] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    const body = values(e.target);
    run(async () => onLogin((await (isNew ? register : login)(body)).user));
  };
  return (
    <form onSubmit={submit} className="mx-auto max-w-sm space-y-3">
      <h2>{isNew ? 'Account banao' : 'Login'}</h2>
      {isNew && <input name="name" placeholder="Poora naam" required minLength={2} />}
      <input name="phone" placeholder="10 digit mobile number" pattern="[6-9][0-9]{9}" required />
      <input name="password" type="password" placeholder="Password" required minLength={isNew ? 8 : 1} />
      <button className="w-full">{isNew ? 'Register' : 'Login'}</button>
      <p className="cursor-pointer text-center underline" onClick={() => setNew(!isNew)}>{isNew ? 'Pehle se account hai? Login' : 'Naya account banao'}</p>
      {!isNew && <p className="text-sm">Password bhool gaye? Library admin se reset karwayein.</p>}
    </form>
  );
}
