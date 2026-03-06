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