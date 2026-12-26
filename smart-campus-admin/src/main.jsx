import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import CreateAccounts from './pages/CreateAccounts';
import AccountDetails from './pages/AccountDetails';
import AccountStatus from './pages/AccountStatus';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <BrowserRouter><Routes><Route element={<Layout />}>
    <Route index element={<Dashboard />} />
    <Route path="students" element={<Students />} />
    <Route path="create" element={<CreateAccounts />} />
    <Route path="accounts" element={<AccountDetails />} />
    <Route path="status" element={<AccountStatus />} />
  </Route></Routes></BrowserRouter>
);
