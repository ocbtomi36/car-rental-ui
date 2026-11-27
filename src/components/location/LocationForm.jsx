import { Form, redirect, useActionData, useLoaderData } from "react-router-dom";
import FormInput from "../../shared/formInput/FormInput";
import { useState } from "react";
import { getAuthToken } from "../../../util/auth";

import "../../shared/formInput/Form.css"

function LocationForm({method, location}) {

    const data = useActionData();
    const [value, setValue] = useState('admin');
    function handleSelect(event) {
        setValue(event.target.value);
    }
    const personaFileds = [
        {
            id:1,
            label:'Location Name',
            placeholder:'Enter location name',
            name:'location_name',
            value: location?.location_name || ''
        },
        {
            id:2,
            label:'Phone Number',
            placeholder:'Enter phone name',
            name:'phone_number',
            value: location?.phone_number || ''
        }
    ]
    const addressFileds = [
        {
            id:1,
            label:'Locality',
            placeholder:'Enter your locality name',
            name: 'locality_name',
            value: location?.locality_name || ''
        },
        {
            id:2,
            label:'Postal Code',
            placeholder:'Enter your postal code',
            name: 'postal_code',
            value: location?.postal_code || ''
        },
        {
            id:3,
            label:'Street Name',
            placeholder:'Enter your street name',
            name: 'street_name',
            value: location?.street_name || ''
        },
        {
            id:4,
            label:'Street Type',
            placeholder:'Enter street type',
            name: 'street_type',
            value: location?.street_type || ''
        },
        {
            id:5,
            label:'House Number',
            placeholder:'Enter your house number',
            name: 'house_number',
            value: location?.house_number || ''
        },
    ]
  return (
    <div className='user-form--location '>
        <div className="user-form__title"></div>
        <Form className="form" method={method}>
            {data && data.data && <ul>
                {Object.values(data.data).map(msg => <li key={msg.msg} className="warning">{msg.msg}</li>)}
                </ul>}
            {data && data.message && 
            <h2 className="warning-red">{data.message}</h2>}
            <div className="form__user-details">
                <div className="form__user-data--location">
                    <div className="form__headline">
                        Personal Datas
                    </div>
                    {personaFileds.map(field => (
                        <FormInput key={field.id} label={field.label} name={field.name} placeholder={field.placeholder} defaultValue={field.value}/>
                    ))}
                </div>
            
                <div className="form__user-data--location">
                    <div className="form__headline">
                        Address
                    </div>
                    {addressFileds.map(field => (
                        <FormInput key={field.id} label={field.label} name={field.name} placeholder={field.placeholder} defaultValue={field.value}/>
                    ))}
                </div>
            </div>
            <div className="form__buttons">
                <div className="form__button">
                    <input className="form__button-input" type="submit" value={"Submit"}/>
                </div>
            </div>
        </Form> 
    </div>
  )
}

export default LocationForm

export async function action({request, params}) {
    const method = request.method;
    const token = getAuthToken();
    
    const data = await request.formData();
    const locationData = {
        location_name: data.get('location_name'),
        phone_number: data.get('phone_number'),
        locality_name: data.get('locality_name'),
        postal_code: data.get('postal_code'),
        street_name: data.get('street_name'),
        street_type: data.get('street_type'),
        house_number: data.get('house_number'),
        phone_number: data.get('phone_number')
    }

    let url;
    if(method === "POST") {
      url = 'http://localhost:4000/locations/location'
    } else if (method === "PUT") {
      const id = params.locationId;
      url = `http://localhost:4000/locations/${id}`
    }
    
    const response = await fetch(url, {
        method: method,
        headers: {
            'Content-Type' : 'application/json',
            'Authorization': 'Bearer ' + token
        },
        body: JSON.stringify(locationData)})

    const responseData = await response.json();
    console.log(responseData)
    if(response.status === 422 || response.status === 409 ) {
        return responseData;
    }
    if(!response.ok) {
         throw new Response(JSON.stringify({ message: responseData.message}), {status: response.status})
    } 
        return redirect('/locations');
    }