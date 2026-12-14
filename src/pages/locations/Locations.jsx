import SearchBar from "../../shared/searchBar/SearchBar"
import Pagination from "../../shared/pagination/Pagination"
import LocationList from "../../components/location/LocationList"
import { getAuthToken } from "../../../util/auth"
import { useLoaderData } from "react-router-dom"
import "../ListControlls.css"
import { useState } from "react"
function Locations() {

  const locations = useLoaderData();
  const placeHolder = "Search locations by location name"
  const [filter, setFilter] = useState('');
  const recordsPerPage = 2;
  const [currentPage, setCurrentPage] = useState(1)
  let filteredLocation = locations.filter((location) => {
    return location.location_name.toLowerCase().includes(filter.toLowerCase())
  })

  const totalPages = Math.ceil(filteredLocation.length / recordsPerPage);
  /* Sort by Page  */
    let startIndex = (currentPage - 1) * recordsPerPage;
    let endIndex = startIndex + recordsPerPage;
    filteredLocation = filteredLocation.slice(startIndex, endIndex);
  return (
    <>
      <div className="list-controlls container">
        <SearchBar filter={filter} onFilterChange={setFilter} placeholder={placeHolder}/>
      </div>
      <LocationList locations={filteredLocation}/>
      <Pagination setCurrentPage={setCurrentPage} currentPage={currentPage} totalPages={totalPages}/>
    </>
  )
}

export default Locations

export async function loader() {
    const tokenObj = getAuthToken();
    const token = tokenObj.token;
    const response = await fetch('http://localhost:4000/locations/locations', {
            headers: {
                'Authorization': 'Bearer ' + token
            }
        });
    
    if(!response.ok) {
        throw new Response(JSON.stringify({ message: 'Could not fetch any location'}), {status: response.status})
    } else {
        const resData = await response.json();
        return resData.data;
    }
}