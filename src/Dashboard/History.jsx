import './History.css'

function History() {
    return (
        <div className="history">
            <div className="history_head">
                <h3 className="primary-text">Recent Transactions</h3>
                <span className="secondary-text"><a href="./transactions.html">View All</a></span>
            </div>
            
            <div className="history_table primary-text">
                <div className="table-head">
                    <span className="table-trans">Transaction</span>
                    <span className="table-catgry">Category</span>
                    <span className="table-date">Date</span>
                    <span className="table-amount">Amount</span>
                </div>
                <div className="table-body">
                    <div className="table-row">
                        <span></span>
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default History;