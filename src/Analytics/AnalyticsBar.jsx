
import Header from '../Header';
import Summary from './Summary';
import History from './History';
// import Category from '';
import './AnalyticsBar.css';


function AnalyticsBar() {
    return (
        <div className='analytics'>
            <Header title="Spending Analytics" />
            <div className="mainbar-a">
                <Summary />
                <History />
                {/* <Category /> */}
            </div>
        </div>
        
    );
}

export default AnalyticsBar;