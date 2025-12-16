import React, { useState } from 'react';

function Counter(){
    const [count, setCount] = useState(0); //[variable, updater function]

    // useEffect(()=>{
    //     console.log("Count updated: ", );  
    // },[])

    useEffect(()=>{
        const timer = setInterval(()=>{
            console.log("Running ", count);
        }, 1000);

        return () => cleanInterval(interval); //cleanup
    },[]);

    return (
    <div>
        <h2>Count</h2>
        {/* <button onClick={() => setCount(count + 1)}>Increment</button>
        <button onClick={() => setCount(count - 1)}>Decrement</button> */}
    </div>

    );
}

export default Counter;
