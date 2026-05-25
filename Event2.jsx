function Event2() {
    function handleSubmit(event) {
        event.preventDefault()
        alert("you clicked submit")
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <input type="text" />
                <input className="btn btn-success" type="submit" />
            </form>
        </>
    )
}

export default Event2