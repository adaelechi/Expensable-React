
import { Link } from 'react-router-dom';
import Dashboard from './assets/dashboard.svg'
import Analytics from './assets/analytics.svg'
import Categories from './assets/categories.svg'
import Transactions from './assets/transactions.svg'
import Settings from './assets/settings.svg'
import './SidebarList.css'

function SidebarList() {
    return (
        <ul className="sidebar_list">
            <li className="sidebar_listitem">
                <Link to="/">
                    <img src={ Dashboard } alt="" />
                    <span className="secondary-text">Dashboard</span>
                </Link>
            </li>
            <li className="sidebar_listitem">
                <Link to="/analytics">
                    <img src={ Analytics } />
                    <span className="secondary-text">Analytics</span>  
                </Link>
            </li>
            <li className="sidebar_listitem">
                <Link to="/categories">
                    <img src={ Categories } />
                    <span className="secondary-text">Categories</span>
                </Link>
            </li>
            <li className="sidebar_listitem">
                <Link to="/transactions">
                    <img src={ Transactions } />
                    <span className="secondary-text">Transactions</span>
                </Link>
            </li>
            <li className="sidebar_listitem">
                <Link to="/settings">
                    <img src={ Settings } />
                    <span className="secondary-text">Settings</span>
                </Link>
            </li>
        </ul>
    );
}

export default SidebarList;