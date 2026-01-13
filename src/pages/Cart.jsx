import { useCart, useDeleteCartItem, useUpdateCartItem } from '../api/queries'
function Cart(){
    const { data: cartItems = [], isLoading, isError } = useCart()
    const deleteCartItemMutation = useDeleteCartItem()
    const updateCartItemMutation = useUpdateCartItem()
    if (isLoading){
        return <p>Loading cart...</p>
    }
          if (isError){
        return <p>Failed to load cart.</p>
    }
      if (cartItems.length === 0){
        return <p>Your cart is empty</p>
    }
        const subtotal = cartItems.reduce((sum, item)=> sum+ item.price * item.quantity, 0);
        const tax = subtotal * 0.1;
     const total = subtotal + tax;
    return (
        <div>
            <h2>CART</h2>
            {cartItems.map((item)=>(
                <div key={item.id}>
                    <h4>{item.title}</h4>
                    <p>${item.price}</p>

                    <button disabled={item.quantity ===1 } onClick={()=> updateCartItemMutation.mutate({ id: item.id, quantity: item.quantity-1 })}> -</button>
                    <span>{item.quantity}</span>
                    <button onClick={()=> updateCartItemMutation.mutate({ id: item.id, quantity: item.quantity+1 })}>+</button>
                    <button onClick={()=> deleteCartItemMutation.mutate(item.id)}>Remove</button>
                </div>
            ))}
        <hr/>
        <p> Subtotal: ${subtotal}</p>
        <p> Tax: ${tax}</p>
        <p> Total: ${total}</p>
        </div>
    );

}
export default Cart;