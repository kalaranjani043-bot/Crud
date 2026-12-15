
export default function Mini({stu}) {
  return (
    <>
    <div>mini</div>
    {/* <p>{stu[0].name}</p> */}

    {
        stu.map((value)=>(

            <p key={value.name}>{value.name}</p>
        ))
    }

    
    
    </>
  )
}
