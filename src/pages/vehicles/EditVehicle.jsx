import VehicleForm from '../../components/vehicle/VehicleForm'
import { useRouteLoaderData } from 'react-router-dom'

function EditVehicle() {

    const vehicle = useRouteLoaderData('vehicle-detail')

  return (
    <>
        <VehicleForm method="PUT" vehicle={vehicle}/>
    </>
  )
}

export default EditVehicle