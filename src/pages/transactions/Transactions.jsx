import Pagination from "../../shared/pagination/Pagination"
import OptionBar from "../../components/optionBar/OptionBar"
import "../ListControlls.css"
import { useLoaderData } from "react-router-dom"
import { getAuthToken } from "../../../util/auth"
import TransactionList from "../../components/transaction/TransactionList"
import { useState } from "react"

function Transactions() {

  const transactions = useLoaderData();
  const label = 'Sort by transaction type';
  const defaultValue = 'all';
  const [typeOfTrans, setTypeOfTrans] = useState(defaultValue);
  const recordsPerPage = 8;
  const sortBy = [
  {
    optionValue: 'all',
    value: 'all'
  },
  {
    optionValue: 'rent',
    value: 'rent'
  },
  {
    optionValue: 'rented-back',
    value: 'rented-back'
  },
  {
    optionValue: 'sold',
    value: 'sold'
  },
  {
    optionValue: 'buyback',
    value: 'buyback'
  },
  {
    optionValue: 'inservice',
    value: 'inservice'
  },
  {
    optionValue: 'service-back',
    value: 'service-back'
  },
  {
    optionValue: 'suspended',
    value: 'suspended'
  },
  {
    optionValue: 'activated',
    value: 'activated'
  }
];

function handleSelect(event) {
    setTypeOfTrans(event.target.value)
  }

let filteredTransactions = transactions;


/* Sort by Optionbar */ 
  if(typeOfTrans !== 'all') {
    filteredTransactions = filteredTransactions.filter((transaction) => {
      if(typeOfTrans === 'rent' &&  transaction.transaction_name === 'rent') {
        return transaction;
      } else if (typeOfTrans === 'rented-back' &&  transaction.transaction_name === 'rented-back') {
        return transaction;
      }
    })
  }
/* Sort by page */



const entity = 'transactions'
  return (
    <>
      <div className="list-controlls container">
        <div className="list-controlls__option-alone">
          <OptionBar sortBy={sortBy} defaultValue={typeOfTrans} handleSelect={handleSelect} label={label}/>
        </div>
      </div>
      <TransactionList transactions={filteredTransactions}/>
      <Pagination path={entity}/>
    </>    
  )
}

export default Transactions

export async function loader() {
    const token = getAuthToken();
    const response = await fetch('http://localhost:4000/transactions/transactions',{
            headers: {
                'Authorization': 'Bearer ' + token
            }
        });
    if(!response.ok) {
        throw new Response(JSON.stringify({ message: 'Could not fetch transactions.'}), {status: response.status})
    } else {
        const resData = await response.json();
        return resData.data;
    }
}