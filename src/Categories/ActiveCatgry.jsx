import './ActiveCatgry.css';
import Addnew from './assets/addnew.svg?react';


function ActiveCatgry() {
    return (
        <div className='content-catgry'>
            {/* <h3 className='primary-text'>Active Categories</h3> */}
            <div className='content-catgry-grid'>
                <div className='grid-item item'>
                    <div className='item-head'>
                        <div className='svg-cont'>
                            {/* <!-- svg here --> */}
                        </div> 
                        <div className='heading'>
                            <span className='primary-text'>Groceries</span>
                            <span className='secondary-text small-text'>Monthly Limit</span>
                        </div>
                    </div>
                    <div className='item-trans'>
                        <div className='item-trans-details'>
                            <span className='primary-text'>Spent $300</span>
                            <span className='secondary-text small-text'>75&percnt;</span>
                        </div>
                        <div className='progress-bar'>
                            <span></span>
                        </div>
                        <div className='item-trans-number'>
                            <span className='secondary-text small-text'>10 TRANSACTIONS THIS MONTH</span>
                        </div>
                    </div>
                </div>
                <div className='grid-item add-catgry'>
                    <Addnew />
                    <span className='primary-text'>Add Category</span>
                    <span className='secondary-text'>Set up a new category</span>
                </div>
            </div>
        </div>
    );
}

export default ActiveCatgry;