/** Test-only page: the real ward round list screen. The spec plays the server. */
import React from 'react';
import { createRoot } from 'react-dom/client';
import '../src/index.css';
import WardListReconcilePage from '../src/pages/WardListReconcilePage';

localStorage.setItem('auth_token', 'test-token');
createRoot(document.getElementById('root')!).render(<div className="p-4"><WardListReconcilePage /></div>);
