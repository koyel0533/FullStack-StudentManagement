import React from "react";
import StudentTable from "./StudentTable";
import img from "./Images/image.jpg";

console.log(img);
function App() {
  return( 
    <div
    
    style={{padding:"20px",
   
    }}>
   <img src={img} alt="images" style={{width:"30%",height:"20%"}}/>
    <h1> Student Management</h1>
    <StudentTable/>

    </div>
  )
}

export default App
