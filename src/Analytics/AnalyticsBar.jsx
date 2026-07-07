
import Header from '../Header';
import Summary from './Summary';
import Overview from './Overview';
// import Category from '';
import './AnalyticsBar.css';

function AnalyticsBar({ isDark, toggleTheme }) {
    return (
        <div className='analytics'>
            <Header title="Spending Analytics" isDark={isDark} toggleTheme={toggleTheme} />
            <div className="mainbar-a">
                <Summary />
                <Overview />
                {/* <Category /> */}
            </div>
        </div>
        
    );
}

export default AnalyticsBar;