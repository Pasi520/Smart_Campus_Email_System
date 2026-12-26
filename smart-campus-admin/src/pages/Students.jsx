import { useEffect, useState } from 'react';
import { api, studentNo } from '../api';
import { Alert, Details } from '../components/ui';

const nameOf = (s) => s.full_name || s.name || [s.first_name, s.last_name].filter(Boolean).join(' ');

export default function Students() {
  const [list, setList] = useState(null);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => { api.students().then(setList).catch((e) => setError(e.message)); }, []);

  const view = async (no) => {
    setError(''); setSelected(null);
    try { setSelected(await api.student(no)); } catch (e) { setError(e.message); }
  };
  const rows = (list || []).filter((s) => String(studentNo(s)).toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <>
      <header><h1>Students</h1></header>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by student number" aria-label="Search by student number" />
      <Alert>{error}</Alert>
      {selected && <section><button className="ghost close" onClick={() => setSelected(null)}>Close</button><h3>Student details</h3><Details data={selected} /></section>}
      {!list ? !error && <p>Loading students…</p> : (
        <section className="scroll">
          <table>
            <thead><tr><th>Student number</th><th>Name</th><th></th></tr></thead>
            <tbody>{rows.map((s) => (
              <tr key={studentNo(s)}><td>{studentNo(s)}</td><td>{nameOf(s)}</td>
                <td><button className="ghost" onClick={() => view(studentNo(s))}>View</button></td></tr>
            ))}</tbody>
          </table>
          {!rows.length && <p>No students found.</p>}
        </section>
      )}
    </>
  );
}
