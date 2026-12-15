import DetailComponent from "../../../shared/detail/DetailComponent"
import { getAuthToken } from "../../../../util/auth"
import { useRouteLoaderData } from "react-router-dom"


function EmployeeDetail() {

    const title = 'Employee Datas';
    const tokenObj = useRouteLoaderData('root');
    const userRole = tokenObj.user_role;
    const componentDetail = 'EmployeeDetail';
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
    
    < DetailComponent title={title} detailItems={ detailItems } role={userRole} componentDetail={componentDetail}/>
   
  )
}

export default EmployeeDetail

export async function loader({ params}) {

    const id = params.employeeId;
    const tokenObj = getAuthToken();
    const token = tokenObj.token;
    const response = await fetch("http://localhost:4000/users/employee/" + id,{
            headers: {
                'Authorization': 'Bearer ' + token
            }
        });
    const responseData = await response.json();
    if(response.status === 422 || response.status === 409 ) {
        return responseData;
    }
    if(!response.ok) {
            throw new Response(JSON.stringify({ message: responseData.message}), {status: response.status})
    } else {
        const resData = responseData;
        return resData.data;
    }

}