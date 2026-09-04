import './App.css';
import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Sidebar from './Sidebar-Components/Sidebar';
import DashBar from './Dashboard/DashBar';
import AnalyticsBar from './Analytics/AnalyticsBar';
// import Addtransaction from './Addtransaction'

import AddTransaction from './AddTransaction.jsx';
import CategoriesBar from './Categories/CategoriesBar.jsx';

function App() {
  const [isDark, setIsDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches);
  const [showAddtrans, setShowAddtrans] = useState(false);
  const [setIsActive, setShowActive] = useState(false);
  // const [fileName, setFileName] = useState('File');

  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add('dark-color-scheme');
      html.classList.remove('light-color-scheme');
    } else {
      html.classList.add('light-color-scheme');
      html.classList.remove('dark-color-scheme');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);


  return (
    <>
      <div className='body'>
        <Sidebar onAddtransClick={()=> setShowAddtrans(true)} isActive={()=> setIsActive(true)} onSideLinkClick={()=> setShowActive(true)} />
        <div className='main'>
          <Routes>
            <Route path='/' element={<DashBar isDark={isDark} toggleTheme={toggleTheme} />} />
            <Route path='/analytics' element={<AnalyticsBar isDark={isDark} toggleTheme={toggleTheme} />} />
            <Route path='/categories' element={<CategoriesBar isDark={isDark} toggleTheme={toggleTheme} />} />
          </Routes>
        </div>
        {showAddtrans && <AddTransaction isOpen={()=> setShowAddtrans(true)} onClose={()=> setShowAddtrans(false)} />}
      </div>
    </>
  );
}

export default App;
