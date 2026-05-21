function HelloL2() {
    const n = "xyz"
    return (<>
        <h1>{n}</h1>
        <h1>'{n}'</h1>
        <h1>{'{n}'}</h1>
        <h1>{'n'}</h1>
        <h1>{n + "test"}</h1>
        <h1>{[1, 2, 3]}</h1>
        <h1>{[1, 2, 3]}</h1>

    </>)
}

export default HelloL2
