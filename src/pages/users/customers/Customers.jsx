import UsersList from "../../../components/usersList/UsersList"
import SearchBar from "../../../shared/searchBar/SearchBar"
import Pagination from "../../../shared/pagination/Pagination"
import { getAuthToken } from "../../../../util/auth"
import { useLoaderData } from "react-router-dom"
import OptionBar from "../../../components/optionBar/OptionBar"
import "../../ListControlls.css"
import { useState } from "react"


function Customers() {

  const entity = 'customers';
  const loadedData = useLoaderData();
  const users = loadedData;
  const placeHolder = "Search customers by family name"
  const [filter, setFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 10;

  let filteredCustomers = users.filter((user) => {
    return user.family_name.toLowerCase().includes(filter.toLowerCase())
  })

  const totalPages = Math.ceil(filteredCustomers.length / recordsPerPage);

  /* Sort by Page  */
    let startIndex = (currentPage - 1) * recordsPerPage;
    let endIndex = startIndex + recordsPerPage;
    filteredCustomers = filteredCustomers.slice(startIndex, endIndex);

  console.log(totalPages)
  return (
    <>
      <div className="list-controlls container">
        <SearchBar filter={filter} onFilterChange={setFilter} placeholder={placeHolder}/>
      </div>
      <UsersList entity={entity} users={filteredCustomers}/>
      <Pagination setCurrentPage={setCurrentPage} currentPage={currentPage} totalPages={totalPages} />
    </>
  )
}

export default Customers

export async function loader() {

    const tokenObj = getAuthToken();
    const token = tokenObj.token;
    const response = await fetch('http://localhost:4000/users/customers' ,{
            headers: {
                'Authorization': 'Bearer ' + token
            }
        });
    const responseData = await response.json();
    if(response.status === 422 || response.status === 409 || response.status === 403 ) {
        return responseData;
    }
    if(!response.ok) {
        throw new Response(JSON.stringify({ message: 'Could not fetch employees.'}), {status: response.status})
    } else {
        return responseData.data;
    }
}