import BackAxios from "../api/axios";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Checkout({cart}){
    const {user} = useContext(AuthContext);

    const handleSubmit = async ()=>{
        try {
            const res = await BackAxios.post('/api/orders',{products:cart});
            alert('Order placed! ID: '+res.data.order.id);
        } catch(err){ console.log(err); }
    };

    return (
        <div>
            <h2>Checkout for {user.name}</h2>
            <button onClick={handleSubmit}>Place Order</button>
        </div>
    );
}