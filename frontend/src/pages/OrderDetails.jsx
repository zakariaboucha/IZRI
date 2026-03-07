// src/pages/User/OrderDetails.jsx
import { useEffect, useState } from 'react';

import OrderItem from '../components/client/OrderItem';
import BackAxios from '../api/axios';

export default function OrderDetails({ orderId }) {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    if (!orderId) return;
    BackAxios.get(`/orders/${orderId}`)
      .then(res => setOrder(res.data.order))
      .catch(err => console.log(err));
  }, [orderId]);

  if (!order) return <p>Loading...</p>;

  return (
    <div>
      <h1>تفاصيل الطلب #{order.id}</h1>
      <p>المستخدم: {order.user_id}</p>
      <p>المجموع: {order.total_price} MAD</p>
      <ul>
        {order.items.map(item => (
          <OrderItem key={item.id} item={item} />
        ))}
      </ul>
    </div>
  );
}