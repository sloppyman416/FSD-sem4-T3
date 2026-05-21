const Image = () => {
    const arr = ["../public/God.jfif", "../public/Coconut.jfif"]

    return (<>
        {
            arr.map((u) => {
                return <img src={u} alt="Naaa" />
            })
        }
    </>)
}

export default Image