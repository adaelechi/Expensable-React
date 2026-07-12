import SidebarHeader from './SidebarHeader'
import SidebarList from './SidebarList'
import SidebarFooter from './SidebarFooter'
import './Sidebar.css'

function Sidebar( {onSideLinkClick, onAddtransClick} ) {
    return (
        <div className='sidebar'>
            <SidebarHeader />
            <SidebarList onSideLinkClick={onSideLinkClick} />
            <SidebarFooter onAddtransClick={onAddtransClick} />
        </div>
    );
}

export default Sidebar;