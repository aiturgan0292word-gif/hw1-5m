const Header = () => {
    function headerClick () {
        console.log("работает")
    }
   
  return(
    <div>
      <h1>Geeks</h1>
        <button onClick={headerClick}>Click</button>
    </div>
  )
}
export default Header 