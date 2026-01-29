import React from "react";

import { useState, useEffect } from "react";

function Example1(){
    const[time, setTime]=useState(new Date());

           //Toggle Show/Hide
           const[show, setShow] = useState(true);

           //input form
           const[text, setText] = useState("");
                

        //     Fetch API effact
    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date());
            
        }, 1000);

        return () => clearInterval(timer);
    }, []);

     const [users, setUsers] = useState([]);

  useEffect(() => {
    async function loadUsers() {
      const res = await fetch("");
      const data = await res.json();
      setUsers(data);
    }

    loadUsers();
  }, []);

    return (
 <>
        <h1>{time.toLocaleTimeString()}</h1>
        <br />


           {/* //Toggle Show/Hide */}
        <button onClick={() => setShow(!show)}>
            {show ? "Hide" : "Show"}
        </button>

        {show && <h2>Hello world</h2>}


                    {/* /input form */}
        <input type="text" value={text} onChange={(e) => setText(e.target.value)} />
        <h3>typed:{text}</h3>

                     {/* Fetch API effact */}
                  <h2>Users List</h2>
      {users.map((u) => (
        <p key={u.id}>{u.name}</p>
      ))}
      

        </>
    );
}



export default Example1;