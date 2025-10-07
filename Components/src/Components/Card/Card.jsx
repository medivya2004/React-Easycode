import React from "react" 
import './Card.css'

const Card = ({name,age}) => {
    return(
    <div className="card-body">
       <h3>{name}</h3>
       <h5>{age}</h5>
    </div>
    )
}
export default  Card