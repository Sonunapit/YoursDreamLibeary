import { Section } from '../ui.jsx';

export default function LegalSection({ title, text }) {
  return <Section title={title}><p className="max-w-2xl text-lg leading-8">{text}</p></Section>;
}
