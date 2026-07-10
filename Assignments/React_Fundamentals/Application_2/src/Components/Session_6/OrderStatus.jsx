
function OrderStatus({isDelivered}) {
  return (
    <div>
        <h2 className="text-xl font-bold">Order Status</h2>
        {isDelivered 
            ?
                <p>Order Delivered 🎉</p>
            :
                <p>Order on the way 🚚</p>
        }
    </div>
  )
}

export default OrderStatus