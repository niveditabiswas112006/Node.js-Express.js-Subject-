import React, { useState } from 'react';

function ToggleMessage(){
    const [show, setshow] = useState(true);

    return(
        <div>
            {show && <h3>Hello React</h3>}
            <button onClick={() => setshow(!show)}>
                {show ? 'Hide' : 'show'} Click Here for Toggle Message
                </button>
        </div>
    );
}

export default ToggleMessage;