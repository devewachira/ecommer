import React from 'react'
import { useSelector } from 'react-redux'
import NoData from '../components/NoData'

const MyOrders = () => {
  const orders = useSelector(state => state.orders.order) || []

  console.log("order Items", orders)

  return (
    <div>
      <div className='bg-white shadow-md p-3 font-semibold'>
        <h1>Order</h1>
      </div>
      {
        !orders[0] && (
          <NoData />
        )
      }
      {
        orders.map((order, index) => {
          // Support both old schema (order.product_details) and new schema (order.products[])
          const firstProduct = order?.products?.[0]
          const productDetails = order?.product_details || firstProduct?.product_details || {}

          const imageField = productDetails?.image
          const imageUrl = Array.isArray(imageField) ? imageField[0] : imageField || ''
          const productName = productDetails?.name || 'Product'

          return (
            <div key={order?._id + index + "order"} className='order rounded p-4 text-sm'>
              <p>Order No : {order?.orderId}</p>
              <div className='flex gap-3 items-center'>
                {imageUrl && (
                  <img
                    src={imageUrl}
                    alt={productName}
                    className='w-14 h-14 object-cover rounded'
                  />
                )}
                <p className='font-medium'>{productName}</p>
              </div>
            </div>
          )
        })
      }
    </div>
  )
}

export default MyOrders
