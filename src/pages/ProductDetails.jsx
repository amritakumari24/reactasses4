import { useParams } from 'react-router-dom'
import { useProductById, useAddToCart } from '../api/queries'

function ProductDetails(){
    const {id} = useParams();
    const { data: product, isLoading, isError } = useProductById(id)
    const addToCartMutation = useAddToCart()

    if (isLoading){
        return <p>Loading...</p>

    }

    if (isError || !product){
        return <p>Failed to load product.</p>
    }
    return(
        <div>
            <h2>{product.title}</h2>
              <p>{product.description}</p>
                <p>{product.price}</p>

                <button onClick={()=> addToCartMutation.mutate({
                    title: product.title,
                    price: product.price,
                    quantity: 1,

                })}>Add to Cart</button>
        </div>
    )
}
export default ProductDetails;