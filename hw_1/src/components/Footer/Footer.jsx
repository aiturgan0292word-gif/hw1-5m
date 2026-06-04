import { useState } from "react"
const Footer = () => {
    function click () {
        console.log("lorem");
        
    }
    return(
        <div>
            <h2>Footer</h2>
                     <button onClick={click}>
                        click
                        </button>
        </div>
    )
}
export default Footer  