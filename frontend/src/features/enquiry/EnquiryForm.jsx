import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'react-toastify';
import { site } from '../../data/site.js';

const base = { name: z.string().trim().min(2, 'Naam likhein'), mobile: z.string().regex(/^[6-9]\d{9}$/, '10 digit mobile'), message: z.string().max(300) };
const schema = z.object(base);

export default function EnquiryForm() {
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema), defaultValues: { message: '' } });
  const send = (data) => {
    const text = Object.entries(data).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
    window.open(`https://wa.me/91${site.phone}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    toast.info('WhatsApp me message bhejne ke liye Send dabayein');
  };
  return (
    <form onSubmit={handleSubmit(send)} noValidate className="card max-w-xl space-y-3">
      {Object.keys(schema.shape).map((key) => (
        <label key={key} className="block capitalize">{key}
          <input className="field" aria-invalid={!!errors[key]} {...register(key)} />
          {errors[key] && <span role="alert" className="text-sm text-red-600">{errors[key].message}</span>}
        </label>
      ))}
      <button className="btn">WhatsApp par bhejein</button>
    </form>
  );
}
