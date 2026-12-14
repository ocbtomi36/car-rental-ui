import SearchBar from "../../shared/searchBar/SearchBar"
import Pagination from "../../shared/pagination/Pagination"
import OptionBar from "../../components/optionBar/OptionBar"
import { getAuthToken } from "../../../util/auth"
import { useLoaderData } from "react-router-dom"
import VehicleList from "../../components/vehicle/VehicleList"
import "../ListControlls.css"
import { useState } from "react"

function Vehicles() {

  const vehicles = useLoaderData();
  const label = 'Sort by state of vehicles:'
  const placeHolder = "Seach vehicle by manufacturer"
  const [filter, setFilter] = useState('');
  const [stateOfVehicle, setStateOfVehicle] = useState('all');
  const recordsPerPage = 10;
  const [currentPage, setCurrentPage] = useState(1);
  const sortBy = [
    {
      optionValue: 'all',
      value: 'all'
    },
    {
      optionValue: 'available',
      value: 'available'
    },
    {
      optionValue: 'rented',
      value: 'rented'
    },
    {
      optionValue: 'inservice',
      value: 'inservice'
    },
    {
      optionValue: 'sold',
      value: 'sold'
    },
    {
      optionValue: 'suspended',
      value: 'suspended'
    }

  ]

  function handleSelect(event) {
    setStateOfVehicle(event.target.value)
  }

  let filteredVehicle = vehicles.filter((vehicle) => {
    return vehicle.manufacturer.toLowerCase().includes(filter.toLowerCase());
  });
  /* Sort by Optionbar */ 
  if(stateOfVehicle !== 'all') {
    filteredVehicle = filteredVehicle.filter((vehicle) => {
      if(stateOfVehicle === 'available' &&  vehicle.status === 'available') {
        return vehicle;
      } else if (stateOfVehicle === 'rented' &&  vehicle.status === 'rented') {
        return vehicle;
      } else if (stateOfVehicle === 'inservice' &&  vehicle.status === 'inservice') {
        return vehicle;
      } else if (stateOfVehicle === 'sold' &&  vehicle.status === 'sold') {
        return vehicle;
      } else if (stateOfVehicle === 'suspended' &&  vehicle.status === 'suspended') {
        return vehicle;
      }
    })
  }

  const totalPages = Math.ceil(filteredVehicle.length / recordsPerPage);

  
  /* Sort by Page  */
    let startIndex = (currentPage - 1) * recordsPerPage;
    let endIndex = startIndex + recordsPerPage;
    filteredVehicle = filteredVehicle.slice(startIndex, endIndex);

  return (
    <>
      <div className="list-controlls container">
        <SearchBar filter={filter} onFilterChange={setFilter} placeholder={placeHolder}/>
        <OptionBar sortBy={sortBy} defaultValue={stateOfVehicle} handleSelect={handleSelect} label={label} />
      </div>
      <VehicleList vehicles={filteredVehicle}/>
      <Pagination setCurrentPage={setCurrentPage} currentPage={currentPage} totalPages={totalPages}/>
    </>
  )
}

export default Vehicles

export async function loader() {

    const tokenObj = getAuthToken();
    const token = tokenObj.token;
    const response = await fetch('http://localhost:4000/cars/cars',{
        headers: {
            'Authorization': 'Bearer ' + token
        }
    });
    if(!response.ok) {
        throw new Response(JSON.stringify({ message: 'Could not fetch any vechicle.'}), {status: response.status})
    } else {
        const resData = await response.json();
        return resData.data;
    }
}