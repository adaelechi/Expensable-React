import Sidebar from './Sidebar-Components/Sidebar';
import DashBar from './Dashboard/DashBar';
import AnalyticsBar from './Analytics/AnalyticsBar';
import { Route, Routes } from 'react-router-dom'
// import Addtransaction from './Addtransaction'
import './App.css'


function App() {
  // const html = document.querySelector('html');
  // const themeSwitch = document.querySelector('.dark-light');
  // const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
 
  // if (prefersLight) {
  //   themeSwitch.classList.remove('active');
  // } else {
  //   themeSwitch.classList.add('active');
  // }

  // themeSwitch.addEventListener('click', ()=> {
  //   themeSwitch.classList.toggle('active');
  //   if (themeSwitch.classList.contains('active')) {
  //     html.classList.add('dark-color-scheme');
  //     html.classList.remove('light-color-scheme');
  //   } else {
  //     html.classList.add('light-color-scheme');
  //     html.classList.remove('dark-color-scheme');
  //   }
  // })

  return (
    <>
      <div className='body'>
        <Sidebar />
        <div className='main'>
          <Routes>
            <Route path='/' element={ <DashBar /> } />
            <Route path='/analytics' element={ <AnalyticsBar /> } />
            
          </Routes>
        </div>
        {/* <Addtransaction /> */}
      </div>
    </>
  );
}

export default App;
