import Panel from './Panel.jsx';

export default function TestimonialCard({ name, course, rating, review }) {
  return (
    <Panel as="figure">
      <p role="img" aria-label={`${rating} out of 5`} className="text-xl text-amber-500">{'★'.repeat(Math.round(rating))}</p>
      <blockquote className="my-3 text-lg">{review}</blockquote>
      <figcaption><b>{name}</b>, {course}</figcaption>
    </Panel>
  );
}
