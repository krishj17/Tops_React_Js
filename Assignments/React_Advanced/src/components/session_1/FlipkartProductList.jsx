import { useFetchData } from "./useFetchData"

function FlipkartProductList() {
    const {loading, data, error} = useFetchData("https://fakestoreapi.com/products");
    if(loading){
        return (
            <div>Loading Data...</div>
        )
    }
    console.log(data)

    return (
        <div className="flex flex-wrap">
           {
                !error 
                ?
                    data.slice(0,5).map((product)=> (
                        <div key={product.id} className="w-60 p-3 border rounded-lg shadow-sm">
                            <img src={product.image} alt={product.title} className="h-36 mx-auto object-contain" />
                            <h3 className="font-bold truncate mt-2">{product.title}</h3>
                            <p className="text-sm font-semibold text-green-600">${product.price}</p>
                        </div>
                    ))
                :
                    <div>Error Occured while fetching data</div>
           } 
        </div>
    )
}

export default FlipkartProductList