import SidebarHeader from './SidebarHeader'
import SidebarList from './SidebarList'
import SidebarFooter from './SidebarFooter'
import './Sidebar.css'

function Sidebar() {
    return (
        <div className='sidebar'>
            <SidebarHeader />
            <SidebarList />
            <SidebarFooter />
        </div>
    );
}

export default Sidebar;