import CustomerForm from "../../../components/customer/CustomerForm";
import { useRouteLoaderData } from "react-router-dom";

function EditCustomer() {

    const customer = useRouteLoaderData('customer-detail')

  return (
    <>
        <CustomerForm method="PUT" customer={customer}/>
    </>
  )
}

export default EditCustomer