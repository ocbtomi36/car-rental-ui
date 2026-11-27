import { useState } from "react"
import SubNavigation from "../../components/subNavigation/SubNavigation"
import { Outlet } from "react-router-dom"


function TransactionsRoot() {

    const navbarHeadlineText = "Transactions Management";
    const menuItems = [
        {
            id: '1',
            to: '',
            title: 'List All Transactions',
            end: true
        }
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

export default TransactionsRoot