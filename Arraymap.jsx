const Arraymap=()=>{
    const arr=["a","b","c","D"]

    return(<>
            {
                arr.map((u)=>{
                    return <h1>value={u.toUpperCase()}</h1>
                })
            }
    </>)
}

export default Arraymap