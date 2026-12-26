import { useEffect, useState } from 'react';
import { api, studentNo } from '../api';
import { Alert } from '../components/ui';

// Finds every object in the response that carries a temporary password
function findCredentials(node, parentNo) {
  if (!node || typeof node !== 'object') return [];
  const no = node.student_no ?? node.studentNo ?? parentNo;
  const pick = (re) => Object.entries(node).find(([k, v]) => re.test(k) && !/hash/i.test(k) && typeof v === 'string')?.[1];
  const password = pick(/pass/i);
  if (password) return [{ no, email: pick(/email/i), password }];
  return Object.values(node).flatMap((v) => findCredentials(v, no));
}

export default function CreateAccounts() {
  const [students, setStudents] = useState([]);
  const [selected, setSelected] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  useEffect(() => { api.students().then(setStudents).catch((e) => setError(e.message)); }, []);

  const create = async (no) => {
    if (!no && !window.confirm('Create email accounts for all students?')) return;
    if (result?.rows.length && !window.confirm('This clears the passwords shown now. Have you saved them?')) return;
    setBusy(true); setError(''); setResult(null);
    try {
      const json = await api.create(no);
      setResult({ message: json.message || 'Request completed.', rows: findCredentials(json, no), raw: json });
    } catch (e) { setError(e.message); }
    setBusy(false);
  };

  return (
    <>
      <header><h1>Create email accounts</h1></header>
      <section>
        <h3>One student</h3>
        <div className="row">
          <select value={selected} onChange={(e) => setSelected(e.target.value)} aria-label="Student">
            <option value="">Select a student</option>
            {students.map((s) => <option key={studentNo(s)}>{studentNo(s)}</option>)}
          </select>
          <button disabled={!selected || busy} onClick={() => create(selected)}>Create account</button>
        </div>
      </section>
      <section>
        <h3>All students</h3>
        <button disabled={busy} onClick={() => create()}>Create all accounts</button>
      </section>
      {busy && <p>Creating…</p>}
      <Alert>{error}</Alert>
      {result && <>
        <Alert type="success">{result.message}</Alert>
        {result.rows.length ? (
          <section className="scroll">
            <p>Save these now. Temporary passwords disappear when you leave this page.</p>
            <table>
              <thead><tr><th>Student number</th><th>Campus email</th><th>Temporary password</th></tr></thead>
              <tbody>{result.rows.map((r, i) => <tr key={i}><td>{r.no}</td><td>{r.email}</td><td><code>{r.password}</code></td></tr>)}</tbody>
            </table>
          </section>
        ) : <section><p>No temporary passwords found. Server response:</p><pre>{JSON.stringify(result.raw, null, 2)}</pre></section>}
      </>}
    </>
  );
}
