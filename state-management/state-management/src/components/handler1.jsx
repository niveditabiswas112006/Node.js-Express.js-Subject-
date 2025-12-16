function Greet(){
    function sayHello(name){
        alert("Hello " + name);
    }

    return <button onClick={() => sayHello("ABC")}>Greet Me</button>
}
export default Greet;