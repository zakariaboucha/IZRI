// src/components/OrderItem.jsx
export default function OrderItem({ item }) {
  return (
    <li>
      {item.product.name} x {item.quantity} = {item.total} MAD
    </li>
  );
}