import './TransActionVehicle.css'
import { Form, redirect, useRouteLoaderData } from 'react-router-dom'
import { getAuthToken } from '../../../util/auth';
import valueOptions from '../../../util/transactionOptions'

function TransActionVehicle() {
    const vehicleDetail = useRouteLoaderData('vehicle-detail');
    const status = vehicleDetail.status;
    const vehicleStatus = 'suspended'
    

  return (
    <Form method='post' className='transaction__vehicle container'>
        {
            valueOptions.map((item, index) => (
                <div key={index} className="transaction__vehicle__button-container">
                    <div className="form__button center">
                        <input className="form__button-input" disabled={ status !== item.disabled ? true : false} type="submit" name='transActionType' value={item.value}/>
                    </div>
                </div>
            ))
        }
    </Form>
  )
}

export default TransActionVehicle

export async function action({request, params}) {
    const token = getAuthToken();
    const idcar = params.idcar
    const data = await request.formData();
    const actionType = data.get('transActionType');
    const value = valueOptions.find(item => item.value === actionType);
    let transactionData = {
        transaction_name: value.value,
        cars_idcar: idcar
        }
    let url = `http://localhost:4000/transactions${value.path}`
    const response = await fetch(url, {
        method: "POST",
        headers: {
            'Content-Type' : 'application/json',
            'Authorization': 'Bearer ' + token
            },
            body: JSON.stringify(transactionData)
            })
    const responseData = await response.json();
    if(response.status === 422 || response.status === 409 ) {
        return responseData;
    }
    if(!response.ok) {
        console.log(response.status)
         throw new Response(JSON.stringify({ message: responseData.message}), {status: response.status})
    } 
    return redirect('/vehicles')
}