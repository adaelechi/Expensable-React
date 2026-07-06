
import SumBox from '../SumBox';
import totalbalancesum from './assets/totalbalancesum.svg';
import spendingsum from './assets/spendingsum.svg';
import savingssum from './assets/savingssum.svg';
import downtrend from './assets/downtrend.svg';
import './Summary.css';

function Summary() {
    return (
        <div className="summary-a">
            <SumBox id='summary_totalincome' name='Total Income' value='0.00' stats='-3% this month' svg={ totalbalancesum } trend={ downtrend } />
            <SumBox id='summary_totalexpense' name='Monthly Expenses' value='0.00' stats='+10% from last month' svg={ spendingsum } trend={ downtrend } />
            <SumBox id='summary_netsavings' name='Net Savings' value='0.00' stats='-3% this month' svg={ savingssum } trend={ downtrend } />
            {/* <SumBox id='summary_savingsrate' name='Savings Rate' value='0.00' stats='-3% this month' svg={ savingssum } trend={ downtrend } /> */}
        </div>
    );
}

export default Summary;