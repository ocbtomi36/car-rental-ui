import LocationItem from "./LocationItem"

function LocationList({locations}) {

   if(!locations || locations.length === 0) {
    return <div className="no-data container">
      <p className="hint">There is no location to display</p>
    </div>

   }
  return (
    <>
        <div className='card-container container' >
            {locations.map((item) => (
                <LocationItem key={item.idlocation} item={item}/>
            ))}
        </div>
    </>
  )
}

export default LocationList