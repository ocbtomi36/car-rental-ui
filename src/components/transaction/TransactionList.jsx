import  './Transaction.css'
import TransactionItem from './TransactionItem'

function TransactionList({transactions}) {
  return (
    <div className='transaction__container container'>
      {
          transactions.map((item) => (
              <TransactionItem key={item.idtransaction} item={item} />
          ))
      }
    </div>
    
  )
}

export default TransactionList