import AuthForm from "../../components/authentication/AuthForm" 
import { redirect } from "react-router-dom";

function Authentication() {
  return (
    <AuthForm />
  )
}

export default Authentication

export async function action({request}) {
    const data = await request.formData();
    const authData = {
        email: data.get('email'),
        password: data.get('password')
    }
    const response = await fetch('http://localhost:4000/auth/login', {
        method: 'POST',
        headers: {
            'Content-type' : 'application/json'
        },
        body: JSON.stringify(authData)
    });
    if(!response.ok) {
        return response
    }
    const resData = await response.json();
    localStorage.setItem("token", resData.token);
    localStorage.setItem("userId",resData.userId);
    localStorage.setItem("user_role",resData.user_role);
    return redirect('/');
}