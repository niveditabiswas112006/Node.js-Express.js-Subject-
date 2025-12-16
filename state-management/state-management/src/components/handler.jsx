function welcome(){
    function handleClick(){
        alert("Button Clicked")
    }

    return <button onClick={handleClick}>Click Me</button>
}
export default welcome;
// react is a spa framework