import './OptionBar.css'

function OptionBar({sortBy, defaultValue, handleSelect, label}) {

  return (    
    <div className="list-controlls__options">
        <label className='list-controlls__options__label'>{label}</label>
        <select className="list-controlls__options__list" name="employee" onChange={handleSelect} value={defaultValue}>
            {
              sortBy ? 
              sortBy.map((data, index) => (
                <option key={index} value={data.optionValue}>{data.value}</option>
              )) : ''
            }
        </select>
    </div>
  )
}

export default OptionBar