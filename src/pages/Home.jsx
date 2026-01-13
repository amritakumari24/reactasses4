import { Link } from 'react-router-dom'
import { useProducts, useAddToCart } from '../api/queries'

function Home(){
    const { data: products = [], isLoading, isError } = useProducts()
    const addToCartMutation = useAddToCart()

    if (isLoading) {
        return <p>Loading products...</p>
    }

    if (isError) {
        return <p>Failed to load products.</p>
    }
    return(

        <div>
            <h2>Products</h2>
            {products.map((p)=>(
                <div key={p.id}>
                    <Link to={`/product/${p.id}`}>
                    <h3>{p.title}</h3>
                    </Link>


                    <p>${p.price}</p>
                    <button onClick={()=> addToCartMutation.mutate({
                        title: p.title,
                        price: p.price,
                        quantity: 1,
                    })}>Add to Cart</button>
                </div>
            ))}

        </div>

    )
}
export default Home;