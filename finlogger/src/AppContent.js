import React from 'react';
import Header from './components/Header';
import Overview from './components/Overview';
import Expenses from './components/Expenses';

function AppContent() {
  return (
    <div className="app-shell">
      <Header />
      <main>
        <Overview />
        <Expenses />
      </main>
    </div>
  );
}

export default AppContent;
