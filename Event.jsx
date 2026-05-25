function Event() {
    const mystyle = {
        color: "white", backgroundColor: "blue", padding: "10px 20px", margin: "200px"
    }
    function handleClick() {
        alert("Welcome to lju")
    }
    return (
        <>
            <button style={mystyle} onClick={handleClick}>
                click me
            </button>
        </>
    )

}

export default Event