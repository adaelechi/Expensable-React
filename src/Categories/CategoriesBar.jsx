
import './CategoriesBar.css';
// import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Header from '../Header';
import Content from './Content';
import Summary from './Summary';
import ActiveBudget from './ActiveBudget';
import ActiveCatgry from './ActiveCatgry';



function CategoriesBar( {isDark, toggleTheme} ) {
    return (
        <div className='main-c'>
            <Header title='Categories & Budgeting' isDark={isDark} toggleTheme={toggleTheme} />
            <div className="mainbar-c">
                <Summary />
                <Content />
                {/* <Routes>
                    <Route path='/categories' element={<ActiveCatgry />} />
                </Routes> */}
                <div>
                    <ActiveCatgry />
                    {/* <ActiveBudget /> */}
                </div>
                
            </div>
        </div>
    );
}

export default CategoriesBar;