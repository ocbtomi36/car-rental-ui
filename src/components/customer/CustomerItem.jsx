import { Link } from "react-router-dom"
import CardItem from "../../shared/cardItem/CardItem";

function CustomerItem({item}) {

     const cardData = [
        { label: 'Pin Number:', data: item?.pin_number},
        { label: 'Phone:', data: item?.phone_number}
    ] 
  return (
    <Link className="card" to={String(item.iduser)}>
            <div className="card__headline">
                <span className="card_headline-text">{item.given_name} {item.family_name}</span>
             </div>
            <ul className="card__list">
               {cardData.map((item, index) => (
                <CardItem key={index} title={item.label} item={item.data} />
               ))}
            </ul>
        </Link>
     );
}

export default CustomerItem