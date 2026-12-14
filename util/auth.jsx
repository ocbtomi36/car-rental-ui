import { redirect } from "react-router-dom";

export function getAuthToken() {

    const token = localStorage.getItem('token');
    const userId = localStorage.getItem('userId');
    const user_role = localStorage.getItem('user_role');
    const tokenObj = {
        token: token,
        userId: userId,
        user_role: user_role
    }
    return tokenObj;
}

export function tokenLoader() {
    return getAuthToken();
}

export function action() {
    localStorage.removeItem('token');
    return redirect('/');
}