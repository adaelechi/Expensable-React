import './AddTransaction.css';
import Closebtn from './assets/closebtn.svg?react';
import File from './assets/file.svg?react';
import Save from './assets/save.svg?react';
import Arrow from './assets/arrowdown.svg?react';
import { useState } from 'react';

function AddTransaction( {isOpen, onClose} ) {
    console.log('log is working');

    const [transaction, setTransaction] = useState({
        description: '',
        amount: '',
        type: '',
        category: '',
        date: '',
        notes: '',
        receipt: {}
    });

    function handleChange(e) {
        setTransaction({
            ...transaction,
            [e.target.name]: [e.target.value]
        })
    };

    function handleSubmit(e) {
        e.preventDefault();
        console.log(transaction);
    };

    return (
        <div>
            <div id='addtransaction' className={isOpen ? 'addtransaction show' : 'addtransaction'}>
                <div className='add-overlay' onClick={onClose}></div>
                <div id='trans-layout' className='trans-layout'>
                    <div className='trans_head'>
                        <h2 className='primary-text'>Add Transaction</h2>
                        <Closebtn className='close-trans svg' onClick={onClose} />
                    </div>
                    <div className='trans_amount sub-layout'>
                        <label for='trans-amount' className='primary-text'>AMOUNT</label>
                        <div className='amount-input'>
                            <input type='number' name='trans-amount' id='trans-amount' min='0' placeholder='0.00' onChange={handleChange} />
                            <span className='amount-sign'>&#x20A6;</span>
                        </div>
                    </div>
                    <div className='trans_type'>
                        <label for='income'>INCOME</label>
                        <input type='radio' name='trans-type' id='income' value='INCOME' onChange={handleChange} />

                        <label for='expense'>EXPENSE</label>
                        <input type='radio' name='trans-type' id='expense' value='EXPENSE' onChange={handleChange} />

                        {/* <!-- <button type="button" class="type_income">INCOME</button>
                        <button type="button" class="type_expense">EXPENSE</button> --> */}
                    </div>
                    <div className='trans_desc sub-layout'>
                        <label for='trans-desc' className='primary-text'>DESCRIPTION</label>
                        <input type='text' name='trans-desc' id='trans-desc' onChange={handleChange} />
                    </div>
                    <div className='trans_catgry select sub-layout'>
                        <label for='trans-catgry' className='primary-text'>CATEGORY</label>
                        <select name='trans-catgry' id='trans-catgry' onChange={handleChange}>
                            <option value=''>Select a Category</option>
                            <option value=''></option>
                            <option value=''></option>
                            <option value=''></option>
                            <option value=''></option>
                        </select>
                        <Arrow className='arrowdown svg' />
                    </div>
                    <div class='trans_date sub-layout'>
                        <label for='trans-date' className='primary-text'>DATE</label>
                        <input type='date' name='trans-date' id='trans-date' onChange={handleChange} />
                    </div>
                    <div className='trans_notes sub-layout'>
                        <label for='trans-notes' className='primary-text'>NOTES (OPTIONAL)</label>
                        <textarea name='trans-notes' id='trans-notes' maxlength='60' onChange={handleChange}></textarea>
                        {/* <!-- <input type="text" name="trans-notes" id="trans-notes"> --> */}
                    </div>
                    <div className='trans_receipt sub-layout'>
                        <label for='trans-receipt' className='primary-text'>RECEIPT</label>
                        <div className='receipt-input'>
                            <input onChange={handleChange} type='file' name='trans-receipt' id='trans-receipt' accept='image/*' />
                            <File className='file svg' />
                            <span className='file-upload primary-text'>Choose File</span>
                        </div>
                    </div>
                    <div className='trans_foot'>
                        <button type='submit' onClick={handleSubmit}>
                            <Save className='save svg' />
                            <span className='primary-text'>Save Transaction</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AddTransaction;