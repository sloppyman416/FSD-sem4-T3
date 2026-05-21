import Example from './Example'
function App1(){
    var n="ABC"
    return(<>
        <Example name={n} rollno="101" marks="25"/>
        <Example name="DEF" rollno="102" marks="16"/>
    </>)
}

export default App1 