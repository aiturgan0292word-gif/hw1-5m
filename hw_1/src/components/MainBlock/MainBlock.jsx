import { useState } from "react"

const MainBlock = () => {
    function showMessange () {
        alert("work")
    }
    return(<div>
        <button onClick={showMessange}>Нажмите на кнопку</button>
    </div>)
}
export default MainBlock  


