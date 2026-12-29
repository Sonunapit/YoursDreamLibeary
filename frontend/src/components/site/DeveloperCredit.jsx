export default function DeveloperCredit() {
  const link = 'font-semibold underline';
  return (
    <p className="px-4 py-4 text-center text-sm">
      Website developed by{' '}
      <a className={link} href="https://www.linkedin.com/company/138564291/" target="_blank" rel="noreferrer">GradScript</a>
      <span className="block">
        <a className={link} href="https://www.linkedin.com/in/sonu-kumar-napit-988a152a1/" target="_blank" rel="noreferrer">Sonu Kumar Napit</a>
        , Founder &amp; Software Engineer
      </span>
    </p>
  );
}