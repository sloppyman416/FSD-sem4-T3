import Ex from './Example2.jsx'
function Example1() {
    const s = {
        backgroundColor: "green",
        fontSize: "50px",
        fontStyle: "italic",
        textTransform: "uppercase"
    }

    return (
        <>
            <Ex value1={s} />
        </>
    )
}

export default Example1