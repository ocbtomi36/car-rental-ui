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
  const [currentPage, setCurrentPage] = useState(1)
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
      } else if(typeOfTrans === 'sold' &&  transaction.transaction_name === 'sold') {
        return transaction;
      } else if(typeOfTrans === 'buyback' &&  transaction.transaction_name === 'buyback') {
        return transaction;
      } else if(typeOfTrans === 'inservice' &&  transaction.transaction_name === 'inservice') {
        return transaction;
      } else if(typeOfTrans === 'service-back' &&  transaction.transaction_name === 'service-back') {
        return transaction;
      } else if(typeOfTrans === 'suspended' &&  transaction.transaction_name === 'suspended') {
        return transaction;
      } else if(typeOfTrans === 'activated' &&  transaction.transaction_name === 'activated') {
        return transaction;
      } 
    })
  }
  const totalPages = Math.ceil(filteredTransactions.length / recordsPerPage);
/* Sort by page */
  let startIndex = (currentPage - 1) * recordsPerPage;
  let endIndex = startIndex + recordsPerPage;
  filteredTransactions = filteredTransactions.slice(startIndex, endIndex);


const entity = 'transactions'
  return (
    <>
      <div className="list-controlls container">
        <div className="list-controlls__option-alone">
          <OptionBar sortBy={sortBy} defaultValue={typeOfTrans} handleSelect={handleSelect} label={label}/>
        </div>
      </div>
      <TransactionList transactions={filteredTransactions}/>
      <Pagination setCurrentPage={setCurrentPage} currentPage={currentPage} totalPages={totalPages}/>
    </>    
  )
}

export default Transactions

export async function loader() {
    const tokenObj = getAuthToken();
    const token = tokenObj.token;
    const response = await fetch('http://localhost:4000/transactions/transactions',{
            headers: {
                'Authorization': 'Bearer ' + token
            }
        });
    const responseData = await response.json();
    if(response.status === 422 || response.status === 409 || response.status === 403 ) {
        return responseData;
    }
    if(!response.ok) {
        throw new Response(JSON.stringify({ message: 'Could not fetch transactions.'}), {status: response.status})
    } else {
        return responseData.data;
    }
}