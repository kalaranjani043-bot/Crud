// import { useState } from "react"

import { useState } from "react";
import Parent from "../Props/Parent";
import Dashboard from "./dashboard";

// export default function Usestate() {

//   const [count,setCount]=useState(0);

//   const[change,setChange]=Usestate()

//   function incre(){
//     setCount(count+1)
//   }
//   return (
//     <>
    

//     <button onClick={incre}>+</button>

//     <p>{count}</p>

//     <button onClick={()=>setCount(count-1)}>-</button>


//     <input type="text" onChange={(e)=>setChange(e.target.value)}/>
//     <p>{change}</p>
    
    
//     </>
//   )
// }


// // syntax

// const[state,setState]=useState(initialValue);



// function Usestate(){

//     const[state,setState]=useState()    
//     return(
//         <>
//         <input type="text" onChange={(e)=>setState(e.target.value)}/> 
//         <p>name:{state}</p>   

//         {/* event object - e
//         get the entered value - e.target.value */}
        
//         </>
//     )
// }
// export default Usestate;

// function Usestate(){

//     const[student,setStudent]=useState(["ranjani","sabari","vino"])   

//     return(
//         <>
//             {
//                 student.map((student)=>(
//                     <p>{student[0]}</p>
//                 ))
//             }
//         </>
//     )
// }
// export default Usestate;



// function Usestate(){

//     const isLogin=true;

//     if(isLogin){
//         return <Dashboard/>
//     }
//     else{
//         return <h2>please login</h2>
//     }
   
// }
// export default Usestate;


// function Usestate(){
//     const[show,setshow]=useState(false)

//     return(
//         <>
        
//         <button onClick={()=>setshow(!show)}>show/hide</button>
//         {
//             show && <h1>Hiii</h1>
//         }
        
//         </>
//     )


   
   
// }
// export default Usestate;







function Usestate(){
     const [count, setCount] = useState(0);

    return(
        <>
        
       <button onClick={() => setCount(count + 1)}>+</button>

            <h1>{count}</h1>

            <button onClick={() => setCount(count - 1)}>-</button>


            <h2>{count>0?"positive number":"negative number"}</h2>
        </>
    )
   
   
}
export default Usestate;




