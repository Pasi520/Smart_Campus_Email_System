import { useState } from 'react';

export const Alert = ({ type = 'error', children }) => children ? <p className={`alert ${type}`} role="alert">{children}</p> : null;

export const Badge = ({ value }) => <span className={`badge ${String(value).toLowerCase()}`}>{String(value || 'unknown')}</span>;

const label = (k) => k.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase());
const show = (v) => v === null || v === undefined || v === '' ? 'Not set' : typeof v === 'object' ? JSON.stringify(v) : String(v);

export const Details = ({ data }) => (
  <dl>{Object.entries(data).filter(([k]) => !/password|hash/i.test(k)).map(([k, v]) => (
    <div key={k}><dt>{label(k)}</dt><dd>{show(v)}</dd></div>
  ))}</dl>
);

export function SearchForm({ onSearch, busy }) {
  const [value, setValue] = useState('');
  return (
    <form className="row" onSubmit={(e) => { e.preventDefault(); if (value.trim()) onSearch(value.trim()); }}>
      <input value={value} onChange={(e) => setValue(e.target.value)} placeholder="Student number, e.g. ST001" aria-label="Student number" />
      <button disabled={busy || !value.trim()}>{busy ? 'Searching…' : 'Search'}</button>
    </form>
  );
}
