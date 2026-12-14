import { useState } from "react";
import SubNavigation from "../../../components/subNavigation/SubNavigation";
import { Outlet, useRouteLoaderData } from "react-router-dom";

function EmployeeRoot() {

    const navbarHeadlineText = "Employee Management"
    const [menuOpen, setMenuOpen] = useState(false);
    const token = useRouteLoaderData('root');
    const menuItems = [
        {
            id: '1',
            to: '',
            title: 'List All Employees',
            end: true
        },
        {
            id: '2',
            to: 'new',
            title: 'Add New Employee'
        },
    ];
    const handleClick = () => {
                setMenuOpen(prev => !prev);
    }
  return (
        <> 
            <SubNavigation handleClick={handleClick} menuOpen={menuOpen} navbarHeadlineText={navbarHeadlineText} menuItems={menuItems}/>
            <Outlet />
        </>
  )
}

export default EmployeeRoot