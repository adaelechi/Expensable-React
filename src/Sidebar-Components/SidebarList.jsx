
import { Link, useLocation } from 'react-router-dom';
import Dashboard from './assets/dashboard.svg?react';
import Analytics from './assets/analytics.svg?react';
import Categories from './assets/categories.svg?react';
import Transactions from './assets/transactions.svg?react';
import Settings from './assets/settings.svg?react';
import './SidebarList.css';

function SidebarList( {onSideLinkClick} ) {
    const location = useLocation();
    const path = location.pathname;

    return (
        <ul className="sidebar_list">
            <li className={`sidebar_listitem ${path === '/' ? 'active-link' : 'inactive-link'}`} onClick={onSideLinkClick}>
                <Link to="/">
                    <Dashboard className="dashboard svg" />
                    <span className="secondary-text">Dashboard</span>
                </Link>
            </li>
            <li className={`sidebar_listitem ${path === '/analytics' ? 'active-link' : 'inactive-link'}`} onClick={onSideLinkClick}>
                <Link to="/analytics">
                    <Analytics className="analytics svg" />
                    <span className="secondary-text">Analytics</span>  
                </Link>
            </li>
            <li className={`sidebar_listitem ${path === '/categories' ? 'active-link' : 'inactive-link'}`}>
                <Link to="/categories">
                    <Categories className="categories svg" />
                    <span className="secondary-text">Categories</span>
                </Link>
            </li>
            <li className={`sidebar_listitem ${path === '/transactions' ? 'active-link' : 'inactive-link'}`}>
                <Link to="/transactions">
                    <Transactions className="transactions svg" />
                    <span className="secondary-text">Transactions</span>
                </Link>
            </li>
            <li className={`sidebar_listitem ${path === '/settings' ? 'active-link' : 'inactive-link'}`}>
                <Link to="/settings">
                    <Settings className="settings svg" />
                    <span className="secondary-text">Settings</span>
                </Link>
            </li>
        </ul>
    );
}

export default SidebarList;