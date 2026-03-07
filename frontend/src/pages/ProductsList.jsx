import { useEffect, useState } from "react";
import BackAxios from "../api/axios";

export default function ProductsList(){
    const [products,setProducts] = useState([]);

    useEffect(()=>{
        BackAxios.get('/api/products')
          .then(res => setProducts(res.data.products))
          .catch(err => console.log(err));
    },[]);

    return (
        <div>
            <h1>Products</h1>
            <div className="bg-gray-50 shadow rounded p-4 hover:shadow-lg transition">
              <img src="glasses.jpg" className="w-full h-48 object-cover rounded mb-2" />
              <h2 className="text-gray-900 font-semibold text-lg">RayBan Classic</h2>
              <p className="text-gray-700">$120</p>
              <button className="mt-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded">Add to Cart</button>
            </div>
            {products.map(p=>(
                <div key={p.id}>
                    <h3>{p.name}</h3>
                    <p>{p.description}</p>
                    <p>Price: {p.price}</p>
                </div>
            ))}
        </div>
    );
}