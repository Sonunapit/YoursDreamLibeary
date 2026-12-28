const base = 'rounded-3xl border border-black/10 bg-white p-6 text-black dark:border-white/10 dark:bg-slate-900 dark:text-white';

export default function Panel({ as: Tag = 'div', className = '', ...props }) {
  return <Tag className={`${base} ${className}`} {...props} />;
}
