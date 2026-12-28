import { toast } from 'react-toastify';

export const values = (form) => Object.fromEntries(new FormData(form));

export async function run(action, done, reload) {
  try { await action(); if (done) toast.success(done); reload?.(); }
  catch (e) { toast.error(e.message); }
}
