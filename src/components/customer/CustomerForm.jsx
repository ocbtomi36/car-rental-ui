import { Form, redirect, useActionData } from "react-router-dom";
import FormInput from '../../shared/formInput/FormInput'
import { useState } from "react";
import { getAuthToken } from "../../../util/auth";
import "../../shared/formInput/Form.css"

function CustomerForm({method, customer}) {
    const data = useActionData();

    const personaFileds = [
        {
            id:1,
            label:'Given Name',
            placeholder:'Enter your given name',
            name:'given_name',
            value: customer?.given_name || ''
        },
        {
            id:2,
            label:'Family Name',
            placeholder:'Enter your family name',
            name:'family_name',
            value: customer?.family_name || ''
        },
        {
            id:3,
            label:'Pin Number',
            placeholder:'Enter your pin number',
            name:'pin_number',
            value: customer?.pin_number || ''
        },
        {
            id:4,
            label:'Phone Number',
            placeholder:'Enter your phone number',
            name:'phone_number',
            value: customer?.phone_number || ''
        }
    ]
    const addressFileds = [
        {
            id:1,
            label:'Locality',
            placeholder:'Enter your locality name',
            name: 'locality_name',
            value: customer?.locality_name || ''
        },
        {
            id:2,
            label:'Postal Code',
            placeholder:'Enter your postal code',
            name: 'postal_code',
            value: customer?.postal_code || ''
        },
        {
            id:3,
            label:'Street Name',
            placeholder:'Enter your street name',
            name: 'street_name',
            value: customer?.street_name || ''
        },
        {
            id:4,
            label:'Street Type',
            placeholder:'Enter street type',
            name: 'street_type',
            value: customer?.street_type || ''
        },
        {
            id:5,
            label:'House Number',
            placeholder:'Enter your house number',
            name: 'house_number',
            value: customer?.house_number || ''
        },
    ]
  return (
    <div className='user-form--customer'>
        <div className="user-form__title"></div>
        <Form className="form" method={method}>
            {data && data.data && <ul>
                {Object.values(data.data).map(msg => <li key={msg.msg} className="warning">{msg.msg}</li>)}
                </ul>}
            {data && data.message && 
            <h2 className="warning-red">{data.message}</h2>}
            <div className="form__user-details">
                <div className="form__user-data">
                    <div className="form__headline">
                        Customer Datas
                    </div>
                    {personaFileds.map(field => (
                        <FormInput key={field.id} label={field.label} name={field.name} placeholder={field.placeholder} defaultValue={field.value}/>
                    ))}
                </div>
            
                <div className="form__user-data">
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
                    <input className="form__button-input" type="submit" value={"Send"}/>
                </div>
            </div>
        </Form> 
    </div>
  )
}

export default CustomerForm

export async function action({request, params}) {
    
    const method = request.method;
    const token = getAuthToken();

    const data = await request.formData();

    const customerData = {
        given_name: data.get('given_name'),
        family_name: data.get('family_name'),
        pin_number: data.get('pin_number'),
        locality_name: data.get('locality_name'),
        postal_code: data.get('postal_code'),
        street_name: data.get('street_name'),
        street_type: data.get('street_type'),
        house_number: data.get('house_number'),
        phone_number: data.get('phone_number')
    }
    let url;
    if(method === 'POST') {
        url = `http://localhost:4000/users/customer`
    } else if (method === 'PUT') {
        const id = params.customerId;
        url = `http://localhost:4000/users/customer/${id}`
    }
    
    const response = await fetch(url, {
        method: method,
        headers: {
            'Content-Type' : 'application/json',
            'Authorization': 'Bearer ' + token
        },
        body: JSON.stringify(customerData)
    })
    const responseData = await response.json();
    if(response.status === 422 || response.status === 409 ) {
        return responseData;
    }
    
    if(!response.ok) {
         throw new Response(JSON.stringify({ message: responseData.message}), {status: response.status})
    } 
    return redirect('/customers');

}