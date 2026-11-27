import  './Transaction.css'

function TransactionItem({item}) {

  return (
    
        <div className="transaction__data">
            <div className="transaction__pin-number">
                <span className='transaction__label'>Pin Number: </span>
                <span>{item.pin_number} </span>
            </div>
            <div className="transaction__vin-number">
                <span className='transaction__label'>Vin Number: </span>
                <span>{item.vin_number}</span>
            </div>
            <div className="transaction__name">
                <span className='transaction__label'>Transacion Type: </span>
                <span>{item.transaction_name}</span>
            </div>
        </div>
    
  )
}

export default TransactionItem