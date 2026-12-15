import DetailComponent from "../../shared/detail/DetailComponent";
import { getAuthToken } from "../../../util/auth";
import { useRouteLoaderData } from "react-router-dom";
import { Link } from "react-router-dom";


function VehicleDetail() {

    const title = 'Vehicle Datas'
    const data = useRouteLoaderData('vehicle-detail');
    const tokenObj = useRouteLoaderData('root');
    const userRole = tokenObj.user_role;
    const componentDetail = 'VehicleDetail'
    const detailItems = [
    { label: 'Modell', value: data.manufacturer},
    { label: 'Type', value: data.type },
    { label: 'Production Time', value: new Date(data.production_time).toLocaleDateString('en-US')},
    { label: 'Color', value: data.color },
    { label: 'Body Type', value: data.bodytype },
    { label: 'Technical Validity', value: new Date(data.technical_validity).toLocaleDateString('en-US')},
    { label: 'Performace', value: data.car_performance + ' HP'},
    { label: 'Status', value: data.status},
    ];


  return (
    <div>
      <DetailComponent title={title} detailItems={ detailItems } role={userRole} componentDetail={componentDetail} />
      <Link to="options" className="card-detail__btn login-btn"><p>Options</p></Link>
    </div>
  )
}

export default VehicleDetail

export async function loader({request, params}) {
    const id = params.idcar;
    const tokenObj = getAuthToken();
    const token = tokenObj.token;

    const response = await fetch('http://localhost:4000/cars/car/' + id, {
        headers: {
                'Authorization': 'Bearer ' + token
         }
    });
    if(!response.ok) {
             throw new Response(JSON.stringify({ message: 'Could not a fetch details for selected vehicles.'}), {status: response.status})
        } else {
            const resData = await response.json();
            return resData.data;
        }

}