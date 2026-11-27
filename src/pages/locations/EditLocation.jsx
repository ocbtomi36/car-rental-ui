import { useRouteLoaderData } from "react-router-dom"
import LocationForm from "../../components/location/LocationForm"

function EditLocation() {

    const location = useRouteLoaderData('location-detail');

  return (
    <LocationForm method="PUT" location={location}/>
  )
}

export default EditLocation