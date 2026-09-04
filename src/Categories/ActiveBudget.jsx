import './ActiveBudget.css';
import Addnew from './assets/addnew.svg?react';

function ActiveBudget() {
    return (
        <div className='content-buudget'>
            <h3 className='primary-text'>Active Budgets</h3>
            <div className='content-budget-grid'>
                <div className='grid-item item'>
                    <div className='item-head'>
                        <div className='svg-cont'>
                            {/* <!-- svg here --> */}
                        </div> 
                        <div className='heading'>
                            <span className='primary-text'>Groceries</span>
                            <span className='secondary-text'>Monthly Renewal</span>
                        </div>
                    </div>
                    <div className='item-trans'>
                        <div className='item-trans-details'>
                            <div className='item-amount primary-text'>
                                $300 <span className='primary-text'>of $400</span>
                            </div>
                            <span className='secondary-text small-text'>75&percnt;</span>
                        </div>
                        <div className='progress-bar'>
                            <span></span>
                        </div>
                        <div className='item-trans-status'>
                            <span className='secondary-text small-text'>10 DAYS LEFT</span>
                            <span className='secondary-text small-text'>NEARING LIMIT</span>
                        </div>
                    </div>
                </div>
                <div className='grid-item add-budget'>
                    <Addnew />
                    <span className='primary-text'>Add New Budget</span>
                    <span className='secondary-text'>Set up a new monthly limit</span>
                </div>
            </div>
        </div>
    );
}

export default ActiveBudget;