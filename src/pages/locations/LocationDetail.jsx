import { getAuthToken } from '../../../util/auth';
import { useRouteLoaderData } from 'react-router-dom';
import DetailComponent from '../../shared/detail/DetailComponent';

function LocationDetail() {

    const title = 'Location Datas'
    const tokenObj = useRouteLoaderData('root');
    const userRole = tokenObj.user_role;
    const componentDetail = 'LocationDetail';
    const data = useRouteLoaderData('location-detail'); 

    const detailItems = [
    { label: 'Location Name', value: data.location_name },
    { label: 'Phone Number', value: data.phone_number },
    { label: 'Locality Name', value: data.locality_name },
    { label: 'Postal Code', value: data.postal_code },
    { label: 'Street Name', value: data.street_name },
    { label: 'Street Type', value: data.street_type },
    { label: 'House Number', value: data.house_number}
];

  return (
    <DetailComponent title={title} detailItems={ detailItems} role={userRole} componentDetail={componentDetail}/>
  )
}

export default LocationDetail

export async function loader({params}) {

    const id = params.locationId;
    const tokenObj = getAuthToken();
    const token = tokenObj.token;

    const response = await fetch('http://localhost:4000/locations/location/' + id, {
         headers: {
                'Authorization': 'Bearer ' + token
            }
    }) 
    if(!response.ok) {
            throw new Response(JSON.stringify({ message: 'Could not fetch details for selected customer.'}), {status: response.status})
        } else {
            const resData = await response.json();
            return resData.data;
        }
}