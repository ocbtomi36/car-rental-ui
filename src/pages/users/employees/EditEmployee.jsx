import EmployeeForm from "../../../components/employee/EmployeeForm"
import { useRouteLoaderData } from "react-router-dom"

function EditEmployee() {

    const employee = useRouteLoaderData('employee-detail');

  return (
    <EmployeeForm method="PUT" employee={employee} />
  )
}

export default EditEmployee