import logo from './logo.svg';
import './App.css';
import  Addcomp from './Component/Addcomp';
import Example1 from './Example1';



  let message = "";
  const curDate = new Date().getHours();
  const style = {};

  if (curDate >= 1 && curDate < 12) {
    message = "Good Morning";
    style.color = "white";

  } else if (curDate >= 12 && curDate < 15) {
    message = "Good Afternoon";
    style.color = "white";

  }
   else {
    message = "Good Night";
    style.color = "black";
  }

    const now = new Date();
  const hour = now.getHours();
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const day = days[now.getDay()];

  let messa = "";
  let color = "";

  if (hour < 12) {
    messa = "Good Morning";
    color = "green";
  } else if (hour < 18) {
    messa = "Good Afternoon";
    color = "white";
  } else {
    messa = "Good Evening";
    color = "blue";
  }
function App() {
  return (
   <>
<addcompcomp />
   <h1>EXAMPLE 1</h1>
  <div style={{ textAlign: "center", marginTop: "30px", border:"3px solid orange", height:"100px",borderRadius:"50px",width:"500px",backgroundColor:"lightblue" }}>
      <h1>
        Hello, <span style={style}>{message}</span>
      </h1>
      {/* <p>Current Hour: {curDate}</p> */}
    </div>
               {/* dayes */}
      <h1>EXAMPLE 2</h1>
      <div style={{ backgroundColor:"brown", padding: "30px", textAlign: "center",height:"100px", border:"5px solid yellow", width:"600px", borderRadius:"50px"}}>
     <h1 style={{ color }}>{messa}, Happy {day}! </h1>

    </div>
    <Addcomp/>
    <Example1 />
 
    
  </>


  );
}

export default App;
