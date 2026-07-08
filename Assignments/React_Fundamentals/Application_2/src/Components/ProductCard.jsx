
function ProductCard({productName, productPrice}) {
  return (
    <div style={{border:"2px solid red", display:"inline-block", padding:"10px", borderRadius:"10px"}}>
        <div style={{fontSize:"1.3rem", color:"darkblue"}}>
            Item: {productName}
        </div>
        <div style={{fontWeight:"bold"}}>
            Price: {productPrice}
        </div>
    </div>
  )
}

export default ProductCard