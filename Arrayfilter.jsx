const Arrayfilter=()=>{
    const arr=[1,2,3,4,5]
    const newarr=arr.filter((n)=>{
        if(n==3){
            return false
        }
        else{
            return true
        }
    })

    return(<>
        <h1>Before:{arr}</h1>
        <h1>after:{newarr}</h1>
    </>)
}

export default Arrayfilter