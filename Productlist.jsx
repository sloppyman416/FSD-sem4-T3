/* Create react app to pass product image, name and price as properties from one component to 
another component. Add an array of objects with pic, name and price properties of 2 products. 
Display Image name and price of the products in browser using map method. */


import ProductCard from './ProductCard'
import i1 from './image1.jfif'
import i2 from './image2.png'

function Productlist() {
    const product = [
        { image: i1, price: 99999, title: 'iphone', rating: 4.9 },
        { image: i2, price: 59999, title: 'samsung', rating: 5.0 }
    ]

    return (
        <>
            <ProductCard list={product} />
        </>
    )
}

export default Productlist