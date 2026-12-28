import { Link } from 'react-router-dom';
import Panel from './Panel.jsx';

export default function PlanCard({ plan }) {
  return (
    <Panel className="flex flex-col">
      <h3 className="text-xl font-bold">{plan.name}</h3>
      <p className="opacity-70">{plan.startTime} – {plan.endTime}</p>
      <dl className="my-6 space-y-2">
        {[['Boys', plan.priceBoys], ['Girls', plan.priceGirls]].map(([who, price]) => (
          <div key={who} className="flex items-baseline justify-between border-b border-current/10 pb-2">
            <dt>{who}</dt>
            <dd><b className="text-3xl">₹{price}</b> / month</dd>
          </div>
        ))}
      </dl>
      <Link to="/seats" className="btn mt-auto text-center">Seat chunein</Link>
    </Panel>
  );
}