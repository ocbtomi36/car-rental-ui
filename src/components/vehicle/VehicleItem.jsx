import { Link } from "react-router-dom"
import CardItem from "../../shared/cardItem/CardItem"

function VehicleItem({item}) {

    const cardData = [
        {label: 'Licence Plate:', data: item?.licence_plate},
        {label: 'Body Type:', data: item?.bodytype},
        {label: 'Performance:', data: item?.car_performance},
        {label: 'Size of Engine:', data: item?.engine_size},
        
    ]

  return (
    <>
        <Link className="card" to={String(item.idcar)}>
            <div className="card__headline">
                <span className="card_headline-text">{item?.manufacturer} {item?.type}</span>
            </div>
            <ul className="card__list">
                {cardData.map((oneItem) => (
                    <CardItem key={oneItem.label} title={oneItem.label} item={oneItem.data}/>
                ))}
            </ul>
        </Link>
    </>
  )
}

export default VehicleItem