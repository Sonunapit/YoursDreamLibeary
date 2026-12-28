import Panel from './Panel.jsx';

export default function FaqItem({ question, answer }) {
  return (
    <Panel as="details">
      <summary className="cursor-pointer font-semibold">{question}</summary>
      <p className="mt-3 opacity-80">{answer}</p>
    </Panel>
  );
}
