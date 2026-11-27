import VehicleItem from "./VehicleItem"

function VehicleList({vehicles}) {
    
  if(!vehicles || vehicles.length === 0) {
    return <div className="no-data container">
      <p className="hint">There is no vehicles to display</p>
    </div>
  }

  return (
    <div className='card-container container' >
            {vehicles.map((item) => (
                <VehicleItem key={item.idcar} item={item}/>
            ))}
        </div>
  )
}

export default VehicleList