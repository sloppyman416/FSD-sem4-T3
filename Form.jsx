import './Form.css'
function Form() {
    return (
        <div>
            <form action="">
                Name : <input type="text" id="name"/>
                <br />
                email : <input type="email" id="email"/>
                <br />
                <input type="submit" value="submit" />
            </form>

        </div>
    )
}

export default Form