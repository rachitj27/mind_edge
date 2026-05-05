import { HTMLAttributes } from 'react';

export default function Card({ children, className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-xl border border-slate-800 p-6 ${className}`}
      style={{ background: '#1A1D27' }}
      {...props}
    >
      {children}
    </div>
  );
}
