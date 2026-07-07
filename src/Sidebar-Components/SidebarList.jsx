
import { Link } from 'react-router-dom';
import Dashboard from './assets/dashboard.svg?react';
import Analytics from './assets/analytics.svg?react';
import Categories from './assets/categories.svg?react';
import Transactions from './assets/transactions.svg?react';
import Settings from './assets/settings.svg?react';
import './SidebarList.css';

function SidebarList() {
    return (
        <ul className="sidebar_list">
            <li className="sidebar_listitem">
                <Link to="/">
                    <Dashboard className="dashboard svg" />
                    <span className="secondary-text">Dashboard</span>
                </Link>
            </li>
            <li className="sidebar_listitem">
                <Link to="/analytics">
                    <Analytics className="analytics svg" />
                    <span className="secondary-text">Analytics</span>  
                </Link>
            </li>
            <li className="sidebar_listitem">
                <Link to="/categories">
                    <Categories className="categories svg" />
                    <span className="secondary-text">Categories</span>
                </Link>
            </li>
            <li className="sidebar_listitem">
                <Link to="/transactions">
                    <Transactions className="transactions svg" />
                    <span className="secondary-text">Transactions</span>
                </Link>
            </li>
            <li className="sidebar_listitem">
                <Link to="/settings">
                    <Settings className="settings svg" />
                    <span className="secondary-text">Settings</span>
                </Link>
            </li>
        </ul>
    );
}

export default SidebarList;