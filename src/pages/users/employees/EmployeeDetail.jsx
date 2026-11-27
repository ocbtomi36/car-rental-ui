import DetailComponent from "../../../shared/detail/DetailComponent"
import { getAuthToken } from "../../../../util/auth"
import { useRouteLoaderData } from "react-router-dom"
import { useParams } from "react-router-dom"

function EmployeeDetail() {

    const param = useParams();
    const title = 'Employee Datas'
    const id = param.employeeId;
    const data = useRouteLoaderData('employee-detail');

    const detailItems = [
    { label: 'Given Name', value: data.given_name},
    { label: 'Family Name', value: data.family_name },
    { label: 'Pin Number', value: data.pin_number },
    { label: 'Email', value: data.email },
    { label: 'Is Employed', value: data.is_employed },
    { label: 'Locality', value: data.locality_name },
    { label: 'Postal Code', value: data.postal_code },
    { label: 'Street Name', value: data.street_name },
    { label: 'Street Type', value: data.street_type },
    { label: 'House Number', value: data.house_number }
    ];
  return (
    
    < DetailComponent title={title} detailItems={ detailItems }/>
   
  )
}

export default EmployeeDetail

export async function loader({request, params}) {

    const id = params.employeeId;
    const token = getAuthToken();
    const response = await fetch("http://localhost:4000/users/employee/" + id,{
            headers: {
                'Authorization': 'Bearer ' + token
            }
        });
        if(!response.ok) {
             throw new Response(JSON.stringify({ message: 'Could not a fetch details for selected employee.'}), {status: 500})
        } else {
            const resData = await response.json();
            console.log(resData.data)
            return resData.data;
        }

}