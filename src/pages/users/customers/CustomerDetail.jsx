
import { useParams } from "react-router-dom";
import { getAuthToken } from "../../../../util/auth";
import { useRouteLoaderData } from "react-router-dom";
import DetailComponent from "../../../shared/detail/DetailComponent";

function CustomerDetail() {

    const title = 'Customer Datas';
    const data = useRouteLoaderData('customer-detail');
    const token = getAuthToken();
    const componentDetail = 'CustomerDetail';
    const user_role = token.user_role;


    const detailItems = [
    { label: 'Given Name', value: data.given_name },
    { label: 'Family Name', value: data.family_name },
    { label: 'Pin Number', value: data.pin_number },
    { label: 'Locality', value: data.locality_name },
    { label: 'Postal Code', value: data.postal_code },
    { label: 'Street Name', value: data.street_name },
    { label: 'Street Type', value: data.street_type },
    { label: 'House Number', value: data.house_number }
];
  return (
        <DetailComponent title={title} detailItems={ detailItems } role={user_role} componentDetail={componentDetail}/>
  )
}

export default CustomerDetail

export async function loader({ params}) {

    const id = params.customerId;
    const tokenObj = getAuthToken();
    const token = tokenObj.token;

    const response = await fetch('http://localhost:4000/users/customer/' + id, {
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