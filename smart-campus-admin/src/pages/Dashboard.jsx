import { useCallback, useEffect, useState } from 'react';
import { api, studentNo, statusOf } from '../api';
import { Alert } from '../components/ui';

// There is no "list accounts" endpoint, so each student's account is checked, 8 at a time.
async function loadStats() {
  const students = await api.students();
  const stats = { students: students.length, accounts: 0, active: 0, suspended: 0, failed: 0 };
  for (let i = 0; i < students.length; i += 8) {
    const results = await Promise.allSettled(students.slice(i, i + 8).map((s) => api.account(studentNo(s))));
    for (const r of results) {
      if (r.status === 'rejected') { if (r.reason.status !== 404) stats.failed++; continue; }
      if (!r.value) continue;
      stats.accounts++;
      const status = statusOf(r.value);
      if (status === 'active') stats.active++;
      if (status === 'suspended') stats.suspended++;
    }
  }
  return stats;
}

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');
  const load = useCallback(() => {
    setStats(null); setError('');
    loadStats().then(setStats).catch((e) => setError(e.message));
  }, []);
  useEffect(load, [load]);
  const cards = [['Total students', 'students'], ['Total email accounts', 'accounts'], ['Active accounts', 'active'], ['Suspended accounts', 'suspended']];
  return (
    <>
      <header><h1>Dashboard</h1><button className="ghost" onClick={load}>Refresh</button></header>
      <Alert>{error}</Alert>
      <Alert>{stats?.failed ? `${stats.failed} account lookups failed, so the account totals are incomplete.` : ''}</Alert>
      <div className="cards">{cards.map(([title, key]) => (
        <div className="card" key={key}><span>{title}</span><strong>{stats ? stats[key] : error ? '–' : '…'}</strong></div>
      ))}</div>
    </>
  );
}
