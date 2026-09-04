import { Link } from 'react-router-dom';
import './Content.css';


function Content() {
    return(
        <div className='content'>
            <div className='content-head'>
                <Link to='/categories' ><span id='catgry-bar' className='head-item primary-text'>All Categories</span></Link>
                <Link to='/categories'><span id='budget-bar' className='head-item primary-text'>All Budgets</span></Link>
                <Link to='/categories'><span id='uncatg-bar' className='head-item primary-text'>Uncategorized</span></Link>
            </div>
        </div>
    );
}

export default Content;