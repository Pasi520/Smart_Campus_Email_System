import { NavLink, Outlet } from 'react-router-dom';
const links = [['/', 'Dashboard'], ['/students', 'Students'], ['/create', 'Create accounts'], ['/accounts', 'Account details'], ['/status', 'Account status']];

export default function Layout() {
  return (
    <div className="app">
      <aside>
        <h2>Smart Campus<small>Staff and admin</small></h2>
        <nav>{links.map(([to, label]) => <NavLink key={to} to={to} end>{label}</NavLink>)}</nav>
      </aside>
      <main><Outlet /></main>
    </div>
  );
}
