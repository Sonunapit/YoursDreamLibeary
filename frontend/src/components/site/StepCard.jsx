import Panel from './Panel.jsx';

export default function StepCard({ number, text }) {
  return (
    <Panel as="li">
      <span className="mb-4 grid h-10 w-10 place-items-center rounded-full bg-plum font-bold text-white">{number}</span>
      {text}
    </Panel>
  );
}
