const BASE_URL = "https://backendapi-cwp7.onrender.com/api";


export async function getProducts(){
    const res = await fetch(`${BASE_URL}/products`);
    return res.json();
}

export async function getProductById(id){
    const res = await fetch(`${BASE_URL}/products/${id}`);
    return res.json();
}

export async function getCart(){
    const res = await fetch(`${BASE_URL}/cart`);
    return res.json();
}

export async function addToCart(item){
    const res = await fetch(`${BASE_URL}/cart`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(item)
    });
    return res.json();
}

export async function updateCartItem(id, quantity){
    const res = await fetch(`${BASE_URL}/cart/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({quantity})
    });
    return res.json();
}

export async function deleteCartItem(id){
    const res = await fetch(`${BASE_URL}/cart/${id}`, {
        method: "DELETE"
    });
    return res.json();
}