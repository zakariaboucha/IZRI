import { useState } from "react";


export default function ProductCard({ product, addToOrder }) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="product-card">
      <img 
        src={product.image_url || product.image || '/placeholder.png'} 
        alt={product.name} 
        width={100} 
        onError={(e) => {
          e.target.src = '/placeholder.png';
        }}
      />
      <h3>{product.name}</h3>
      <p>{product.price} MAD</p>
      <input
        type="number"
        min={1}
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
      />
      <button onClick={() => addToOrder(product.id, quantity)}>أضف للطلب</button>
    </div>
  );
}