import SearchBar from "../../../shared/searchBar/SearchBar"
import Pagination from "../../../shared/pagination/Pagination"
import UsersList from "../../../components/usersList/UsersList"
import { getAuthToken } from "../../../../util/auth"
import { useLoaderData } from "react-router-dom"
import '../../ListControlls.css'
import OptionBar from "../../../components/optionBar/OptionBar"
import { useState } from "react"

function Employees() {

  const entity = 'employees';
  const label = 'Sort by is employed:'
  const loadedData = useLoaderData();
  const users = loadedData.returnData;
  const placeHolder = "Search employee by family name"
  const defaultValue = 'all';
  const recordsPerPage = 10;
  
  const [filter, setFilter] = useState('');
  const [isEmployed, setIsEmployed] = useState(defaultValue);
  const [currentPage, setCurrentPage] = useState(1)
  
/* Sort by Searchbar */
  let filteredEmployees = users.filter((user) => {
    return user.family_name.toLowerCase().includes(filter.toLowerCase());
  });
 /* Sort by Optionbar */ 
 
  if(isEmployed !== 'all') {
    filteredEmployees = filteredEmployees.filter((user) => {
      if(isEmployed === 'no' &&  user.is_employed === 'no') {
        return user;
      } else if (isEmployed === 'yes' &&  user.is_employed === 'yes') {
        return user;
      }
    })
  }
  const totalPages = Math.ceil(filteredEmployees.length / recordsPerPage);
  /* Sort by Page  */
    let startIndex = (currentPage - 1) * recordsPerPage;
    let endIndex = startIndex + recordsPerPage;
    filteredEmployees = filteredEmployees.slice(startIndex, endIndex);
  /* Pagination */

  const sortBy = [
    {
      optionValue: 'all',
      value: 'all'
    },
    {
      optionValue: 'yes',
      value: 'yes'
    },
    {
      optionValue: 'no',
      value: 'no'
    }

  ]
  function handleSelect(event) {
    setIsEmployed(event.target.value)
  }
  return (
    <>
    <div className="list-controlls container">
      <SearchBar filter={filter} onFilterChange={setFilter} placeholder={placeHolder}/>
      <OptionBar sortBy={sortBy} defaultValue={isEmployed} handleSelect={handleSelect} label={label} />
    </div>
      <UsersList users={filteredEmployees} entity={entity}/>
      <Pagination setCurrentPage={setCurrentPage} currentPage={currentPage} totalPages={totalPages} />
    </>
  )
}

export default Employees

export async function loader({request}) {
    const url = new URL(request.url);

    const token = getAuthToken();
    const response = await fetch('http://localhost:4000/users/employees', {
            headers: {
                'Authorization': 'Bearer ' + token
            }
        });
    if(!response.ok) {
        throw new Response(JSON.stringify({ message: 'Could not fetch employees.'}), {status: response.status})
    } else {
        const resData = await response.json();
        const returnData = resData.data;
        const numOfPages = resData.pages;
        const param =  Number(url.searchParams.get('page'));
        return {
          returnData,
          numOfPages,
          param
        };
    }
}