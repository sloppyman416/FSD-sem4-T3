function ProductCard(props) {
    return (
        <>
            {
                props.list.map((u) => {
                    return (
                        <div>
                            <img src={u.image} alt="hii" />
                            <h1>{u.title}</h1>
                            <h1>{u.rating}</h1>
                            <h1>{u.price}</h1>
                        </div>
                    )
                })
            }
        </>
    )
}

export default ProductCard