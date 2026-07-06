
import './SumBox.css';

function SumBox(box) {
    return (
        <div className={`sum-box ${ box.id }`}>
            <div className="sum-box_head">
                <span className="primary-text">{ box.name }</span>
                <div className="sum-box_head_svg">
                    <img src={ box.svg } alt="" />
                </div>   
            </div>
            <div className="sum-box_value">
                <span id="sum-box_value-text" className="primary-text">{ box.value }</span>
            </div>
            <div className="sum-box_stats">
                <img src={ box.trend } />
                <span className="secondary-text">{ box.stats }</span>
            </div>
        </div>
    );
}

export default SumBox;