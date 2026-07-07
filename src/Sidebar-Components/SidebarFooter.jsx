
import './SidebarFooter.css';
import AddTransaction from '../AddTransaction';

import Quickadd from './assets/quickadd.svg?react';
import Userprofile from './assets/userprofile.svg?react';


function SidebarFooter({onAddtransClick}) {

    return (
        <div className='sidebar_footer'>
            <button type="button" id="addbutton" onClick={onAddtransClick}>
                <Quickadd className='quickadd' />
                <span className='primary-text'>Quick Add</span>
            </button>
            <div className="profile">
                <Userprofile className='userprofile' />
                <span className='secondary-text'>User Profile</span>
            </div>
        </div>
    );
}

export default SidebarFooter;