
import Header from '../Header'
import Summary from './Summary'
import History from './History'
import Breakdown from './Breakdown'
import './DashBar.css'

function DashBar() {
    return (
        <div>
            <Header title='Financial Overview' />
            <div className='mainbar-d'>
                <Summary />
                <History />
                <Breakdown />
            </div> 
        </div>
        
    );
}

export default DashBar;