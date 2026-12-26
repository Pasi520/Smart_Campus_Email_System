const BASE = import.meta.env.VITE_API_URL || '/api';

async function request(path, method = 'GET', body) {
  let res;
  try {
    res = await fetch(BASE + path, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error('Cannot reach the server. Check that the backend is running.');
  }
  const json = await res.json().catch(() => null);
  if (!res.ok || json?.success === false) {
    const err = new Error(json?.message || json?.error || `Request failed (HTTP ${res.status})`);
    err.status = res.status;
    throw err;
  }
  if (json === null) throw new Error('The server did not return JSON. Check that the backend is running.');
  return json;
}

// Accepts either raw data or a wrapper such as { data: ... }
const unwrap = (j) => j?.data ?? j?.students ?? j?.student ?? j?.emailAccount ?? j?.account ?? j;
const one = (v) => (Array.isArray(v) ? v[0] : v);
const id = encodeURIComponent;

export const api = {
  students: async () => {
    const list = unwrap(await request('/students'));
    if (!Array.isArray(list)) throw new Error('Unexpected response from GET /students');
    return list;
  },
  student: async (no) => one(unwrap(await request(`/students/${id(no)}`))),
  account: async (no) => one(unwrap(await request(`/email-accounts/${id(no)}`))),
  create: (studentNo) => request('/email-accounts', 'POST', studentNo ? { student_no: studentNo } : {}),
  setStatus: (no, account_status) => request(`/email-accounts/${id(no)}/status`, 'PATCH', { account_status }),
};

export const studentNo = (s) => s.student_no ?? s.studentNo;
export const statusOf = (a) => String(a.account_status ?? a.status ?? '').toLowerCase();
