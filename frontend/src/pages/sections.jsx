import { Link } from 'react-router-dom';
import { Section } from '../components/ui.jsx';
import { facilities, faqs, gallery, site, testimonials } from '../data/site.js';
import { team } from '../data/team.js';
import EnquiryForm from '../features/enquiry/EnquiryForm.jsx';
import { useLibrary } from '../hooks/useLibrary.js';
import ContactCard from '../components/site/ContactCard.jsx';
import FaqItem from '../components/site/FaqItem.jsx';
import LegalSection from '../components/site/LegalSection.jsx';
import PersonCard from '../components/site/PersonCard.jsx';
import PlanCard from '../components/site/PlanCard.jsx';
import StepCard from '../components/site/StepCard.jsx';
import TestimonialCard from '../components/site/TestimonialCard.jsx';

export const About = () => (
  <Section title="About us">
    <p className="max-w-3xl text-2xl font-semibold leading-relaxed">A peaceful, student friendly study space with modern infrastructure and comfortable seating, for competitive exam, board and college students.</p>
    <h3 className="mb-4 mt-10 text-2xl font-bold">Hamari team</h3>
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {team.map((p) => <PersonCard key={p.photo} {...p} />)}
    </div>
  </Section>
);

export const Facilities = () => (
  <Section title="Facilities">
    <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
      {facilities.map((f) => <li key={f} className="border-t-2 border-plum py-5 text-lg font-semibold">{f}</li>)}
    </ul>
  </Section>
);

export const Gallery = () => (
  <Section title="Gallery">
    <div className="columns-2 gap-4 md:columns-3">
      {gallery.map((g, i) => (
        <figure key={g} className={`mb-4 flex break-inside-avoid items-end rounded-3xl bg-plum p-5 font-semibold text-white ${i % 3 ? 'h-44' : 'h-64'}`}><figcaption>{g}</figcaption></figure>
      ))}
    </div>
  </Section>
);

export function Plans() {
  const { data, isLoading, isError } = useLibrary();
  return (
    <Section title="Membership plans">
      {isLoading && <div className="h-40 animate-pulse rounded-3xl bg-slate-300 motion-reduce:animate-none dark:bg-slate-800" />}
      {isError && <p role="alert">Price load nahi ho paye. Thodi der baad try karein.</p>}
      <div className="grid gap-5 md:grid-cols-3">
        {data?.shifts.map((p) => <PlanCard key={p.code} plan={p} />)}
      </div>
    </Section>
  );
}

const steps = ['Account banayein ya login karein.', 'Khali seat aur shift chunein, request bhejein.', 'Seat 48 ghante hold rahegi; admin admission approve karega.'];

export const Admission = () => (
  <Section title="Admission">
    <ol className="mb-8 grid gap-5 md:grid-cols-3">
      {steps.map((text, i) => <StepCard key={text} number={i + 1} text={text} />)}
    </ol>
    <Link to="/seats" className="btn">Seat chunein</Link>
  </Section>
);

export const Testimonials = () => (
  <Section title="Testimonials">
    {testimonials.length ? (
      <div className="grid gap-5 md:grid-cols-2">
        {testimonials.map((t) => <TestimonialCard key={t.name} {...t} />)}
      </div>
    ) : <p>Students ke reviews jald aayenge.</p>}
  </Section>
);

export const Faq = () => (
  <Section title="FAQ">
    <div className="max-w-3xl space-y-3">
      {faqs.map(([q, a]) => <FaqItem key={q} question={q} answer={a} />)}
    </div>
  </Section>
);

export const Location = () => (
  <Section title="Location">
    <p className="mb-4">{site.address}</p>
    <iframe title="Library location map" loading="lazy" className="h-96 w-full rounded-3xl border-0" src={`https://maps.google.com/maps?q=${encodeURIComponent('Mahuda More, Dhanbad, Jharkhand 828305')}&output=embed`} />
  </Section>
);

export function Contact() {
  const { data } = useLibrary();
  const info = data?.library ?? site;
  return (
    <>
      <Section title="Contact">
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <ContactCard info={info} shifts={data?.shifts} />
          <EnquiryForm />
        </div>
      </Section>
      <Location />
    </>
  );
}

export const Privacy = () => <LegalSection title="Privacy Policy" text="Account aur admission ki jankari (naam, phone, pita ka naam, janm tithi, address, Aadhaar ke aakhri 4 ank) library ke system me rakhi jaati hai. Contact form ka message WhatsApp se jaata hai. Jankari hatwane ke liye humse sampark karein." />;
export const Terms = () => <LegalSection title="Terms & Conditions" text="Admission fee aur monthly charges wapas nahi hote; sirf security money wapas hoti hai. Fee date ke baad chhodne par security money zabt ho sakti hai. Library assets ko nuksan hone par student ko bharpai karni hogi." />;

export const NotFound = () => (
  <Section title="404">
    <p className="mb-6 text-lg">Ye page nahi mila.</p>
    <Link to="/" className="btn">Home par jayein</Link>
  </Section>
);
