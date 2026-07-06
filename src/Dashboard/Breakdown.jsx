
import { Link } from 'react-router-dom';
import './Breakdown.css'

function Breakdown() {
    return (
        <div className="breakdown">
            <h3 className="primary-text">Spending Breakdown</h3>
            <div className="breakdown_cont">
                <div className="breakdown_stats">

                </div>
                <div className="breakdown_report">
                    <Link to="/analytics" className='breakdown_report_link'>
                        View Full Report
                    </Link>
                </div>   
            </div>
        </div>
    );
}

export default Breakdown;