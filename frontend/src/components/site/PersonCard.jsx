import Panel from './Panel.jsx';

export default function PersonCard({ name, role, photo, phone }) {
  return (
    <Panel as="figure" className="overflow-hidden !p-0">
      <img src={photo} alt={name} loading="lazy" className="aspect-[4/5] w-full object-cover" />
      <figcaption className="p-3 sm:p-4">
        <b className="block sm:text-lg">{name}</b>
        <span className="text-sm opacity-70">{role}</span>
        {phone && <a href={`tel:+91${phone}`} className="mt-2 block font-semibold underline">{phone}</a>}
      </figcaption>
    </Panel>
  );
}
