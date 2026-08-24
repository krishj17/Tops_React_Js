import { useCallback, useEffect, useMemo, useState } from "react"
import LikeButton from "./LikeButton";

function ProductList() {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");

    // One time call.
    useEffect(()=>{
        async function fetchProducts() {
            console.log("Fetching data from server...")
            const response = await fetch("https://dummyjson.com/products?limit=100");
            const data = await response.json();
            const productWithLike = data.products.map((product)=> ({...product, likes:0}))
            setProducts(productWithLike);
        }
        fetchProducts();
    }, []);

    const filteredProducts =useMemo(() =>{
        console.log("Filtering products...");
        return products.filter((product)=> product.title.toLowerCase().includes(search.toLowerCase()));
    }, [products, search]);

    const handleLike = useCallback((pid)=> {
        setProducts((prev)=>
            prev.map((product) => 
                product.id === pid ? {...product, likes:product.likes+1} : product
            )
        );
    }, [])

    return (
        <div>
            <div>
                <input type="text" placeholder="Search" className="bg-white px-2 py-1 rounded-2xl focus:outline-0"
                    value={search} onChange={(e)=> setSearch(e.target.value)} 
                />
            </div>
            <div className="flex flex-wrap"> 
                {
                    filteredProducts.slice(0,10).map((product)=> (
                        <div key={product.id} className="border-2 border-red-300 m-1 w-sm">
                            <div className="font-bold">{product.title}</div>
                            <div>${product.price}</div>
                            <LikeButton pid={product.id} likes={product.likes} handleLike={handleLike} />
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default ProductList