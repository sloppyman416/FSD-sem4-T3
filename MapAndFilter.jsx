function MAF() {
    const obj = [{ name: "Bob", id: "123", std: 5 }, { name: "Charlie", id: "123", std: 4 }, { name: "Delta", id: "123", std: 7 }]

    const newobj = obj.filter((n) => {
        if (n.std == 5) {
            return true
        }
        else {
            return false
        }
    })

    return (<>
        <h1>{newobj.map((u) =>  `${u.name} ${u.id} ${u.std}` ).join(",")}</h1>
    </>)
}

export default MAF