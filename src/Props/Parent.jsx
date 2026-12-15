import Child from "./Child";
import Grandchild from "./Grandchild";
import Mini from "./mini";

export default function Parent() {

    let students=[
        {
            name:"arun",
            age:21
        },
        {
            name:"ragu",
            age:30
        }
    ]
   
  return (
    <>
    <div>Parent</div>
    {/* <Child />
    <Child />
    <Child /> */}

    <Child name="sam"/>
    <Child  name="sai"/>
    <Child  name="savi"/>

    <Grandchild name="subbu"/>


    <Mini stu={students}/>

    


    
    </>
  )
}



// import Child from "./Child";

// export default function Parent() {
//   return (
//     <>
//     <div>Parent</div>
//     <Child name="sam" age="21" city="chennai"/>
    


    
//     </>
//   )
// }
