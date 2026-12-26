import { useState } from 'react';
import { api, statusOf } from '../api';
import { Alert, Badge, Details, SearchForm } from '../components/ui';

export default function AccountDetails() {
  const [account, setAccount] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const search = async (no) => {
    setBusy(true); setError(''); setAccount(null);
    try {
      const a = await api.account(no);
      if (a) setAccount(a); else setError('No email account found for this student.');
    } catch (e) { setError(e.message); }
    setBusy(false);
  };

  return (
    <>
      <header><h1>Account details</h1></header>
      <SearchForm onSearch={search} busy={busy} />
      <Alert>{error}</Alert>
      {account && <section><Badge value={statusOf(account)} /><Details data={account} /></section>}
    </>
  );
}
