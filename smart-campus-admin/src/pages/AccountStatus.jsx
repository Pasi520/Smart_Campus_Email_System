import { useState } from 'react';
import { api, statusOf } from '../api';
import { Alert, Badge, SearchForm } from '../components/ui';

const actions = [['Activate', 'active'], ['Suspend', 'suspended'], ['Deactivate', 'deactivated']];

export default function AccountStatus() {
  const [current, setCurrent] = useState(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const fetchAccount = async (no) => {
    const account = await api.account(no);
    if (!account) throw new Error('No email account found for this student.');
    setCurrent({ no, account });
  };
  const run = async (task) => {
    setBusy(true); setError(''); setMessage('');
    try { await task(); } catch (e) { setError(e.message); }
    setBusy(false);
  };
  const search = (no) => { setCurrent(null); run(() => fetchAccount(no)); };
  const change = (status) => {
    if (!window.confirm(`Change ${current.no} to ${status}?`)) return;
    run(async () => {
      await api.setStatus(current.no, status);
      setMessage(`${current.no} is now ${status}.`);
      await fetchAccount(current.no);
    });
  };

  return (
    <>
      <header><h1>Account status</h1></header>
      <SearchForm onSearch={search} busy={busy} />
      <Alert>{error}</Alert>
      <Alert type="success">{message}</Alert>
      {current && <section>
        <h3>{current.no} <Badge value={statusOf(current.account)} /></h3>
        <p>{current.account.campus_email || current.account.email}</p>
        <div className="row">{actions.map(([text, status]) => (
          <button key={status} className={status === 'active' ? '' : 'danger'} disabled={busy || statusOf(current.account) === status} onClick={() => change(status)}>{text}</button>
        ))}</div>
      </section>}
    </>
  );
}
