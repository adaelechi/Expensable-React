import SumBox from '../SumBox';
import Piggybank from './assets/piggybank.svg';
import Budget from './assets/budget.svg';
import Wallet from './assets/wallet.svg';
import Downtrend from './assets/downtrend.svg';
import Uptrend from './assets/uptrend.svg';
import './Summary.css';


function Summary() {
    return (
        <div className='summary'>
            <SumBox id='total-catgry' name='Total Categories' value='0.00' stats='-3% this month' svg={Piggybank} trend={Downtrend} />
            <SumBox id='active-budget' name='Active Budgets' value='0.00' stats='+10% from last month' svg={Budget} trend={Uptrend} />
            <SumBox id='rem-balance' name='Remaining Balance' value='0.00' stats='25% remaining' svg={Wallet} />
        </div>
    );
}

export default Summary;