function Catalog({product}){

    return (
      
            <div className="card" style={{ width: '18rem' }}>
                <img className="card-img-top" src={product.image} alt={product.name} />
                <div className="card-body">
                    <h5 className="card-title">{product.name}</h5>
                    <p className="card-text">{product.price}</p>
                    <a href="#" class="btn btn-primary">Buy Now</a>
                </div>
            </div>
       
    )
}

export default Catalog