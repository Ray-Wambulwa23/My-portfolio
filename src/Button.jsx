
function Button(){

    const HandleClick = (event) => event.target.textContent="I hate you!😭😭"

    return(
         <button onClick={HandleClick}>Please click Me 🥺</button>

    );

}

export default Button