
import SumBox from '../SumBox.jsx';
import './Summary.css';
import totalbalancesum from './assets/totalbalancesum.svg';
import spendingsum from './assets/spendingsum.svg';
import savingssum from './assets/savingssum.svg';
import downtrend from './assets/downtrend.svg';

function Summary() {
    return (
        <div className="summary-d">
            <SumBox id='summary_totalbalance' name='Total Balance' value='0.00' stats='-3% this month' svg={ totalbalancesum } trend={ downtrend } />
            <SumBox id='summary_spending' name='Monthly Spending' value='0.00' stats='+10% from last month' svg={ spendingsum } trend={ downtrend } />
            <SumBox id='summary_savings' name='Savings Goal' value='0.00' stats='-3% this month' svg={ savingssum } trend={ downtrend } />
        </div>
    );
}

export default Summary;