import SidebarHeader from './SidebarHeader'
import SidebarList from './SidebarList'
import SidebarFooter from './SidebarFooter'
import './Sidebar.css'

function Sidebar( {onAddtransClick} ) {
    return (
        <div className='sidebar'>
            <SidebarHeader />
            <SidebarList />
            <SidebarFooter onAddtransClick={onAddtransClick} />
        </div>
    );
}

export default Sidebar;