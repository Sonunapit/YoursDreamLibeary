import { api } from '../../lib/apiClient.js';
import { run } from '../../lib/form.js';

async function shrink(file) {
  const img = await createImageBitmap(file);
  const scale = Math.min(1, 240 / Math.max(img.width, img.height));
  const canvas = document.createElement('canvas');
  canvas.width = img.width * scale;
  canvas.height = img.height * scale;
  canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.8);
}

export default function PhotoUpload({ user, onSaved }) {
  const change = (e) => {
    const file = e.target.files[0];
    if (file) run(async () => api('/auth/me/photo', 'PATCH', { photo: await shrink(file) }), 'Photo badal gayi', onSaved);
  };
  return (
    <div className="flex items-center gap-3">
      {user.photoUrl && <img src={user.photoUrl} alt="Profile" className="h-20 w-20 rounded-full object-cover" />}
      <label>Profile photo badlo<input type="file" accept="image/*" onChange={change} /></label>
    </div>
  );
}