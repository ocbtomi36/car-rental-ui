import { Outlet } from "react-router-dom";
import SubNavigation from "../../../components/subNavigation/SubNavigation";
import { useState } from "react";

function CustomerRoot() {

    const navbarHeadlineText = "Customer Management";
    const menuItems = [
        {
            id: '1',
            to: '',
            title: 'List All Customer',
            end: true
        },
        {
            id: '2',
            to: 'new',
            title: 'Add New Customer'
        },
    ];
    const [menuOpen, setMenuOpen] = useState(false);
    const handleClick = () => {
                setMenuOpen(prev => !prev);
    }
  return (
    <>
        <SubNavigation handleClick={handleClick} navbarHeadlineText={navbarHeadlineText} menuItems={menuItems} menuOpen={menuOpen}/>
        <Outlet />
    </>
  )
}

export default CustomerRoot