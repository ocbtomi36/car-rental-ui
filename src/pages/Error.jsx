import ErrorContent from "../shared/errorContent/ErrorContent";
import { useRouteError } from "react-router-dom";

function Error() {

    const error = useRouteError();
    let title = "An Error Occured";
    let message = 'Something went wrong';
    if(error.status === 500) {
        message = JSON.parse(error.data).message;
    } 
    if (error.status === 401) {
        title = 'Unauthorized';
        message = 'Please log in to access this resource.';
    }
    if (error.status === 403) {
        title = 'Access Denied';
        message = JSON.parse(error.data).message;
    }
    if(error.status === 404) {
        title = 'Page Not found';
        message = 'Could not find resource or page'
    }

  return (
    <ErrorContent title={title}>
        <p className="error">{message}</p>
    </ErrorContent>
  )
}

export default Error