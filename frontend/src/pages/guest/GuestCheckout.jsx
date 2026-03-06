import { useState } from "react";
import BackAxios from "../api/axios";

export default function GuestCheckout({cart}){
    const [info,setInfo] = useState({name:'',email:'',phone:''});

    const handleSubmit = async (e)=>{
        e.preventDefault();
        try {
            const res = await BackAxios.post('/api/orders/guest',{...info,products:cart});
            alert('Order placed! ID: '+res.data.order.id);
        } catch(err){ console.log(err); }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input placeholder="Name" value={info.name} onChange={e=>setInfo({...info,name:e.target.value})} />
            <input placeholder="Email" value={info.email} onChange={e=>setInfo({...info,email:e.target.value})} />
            <input placeholder="Phone" value={info.phone} onChange={e=>setInfo({...info,phone:e.target.value})} />
            <button type="submit">Place Order</button>
        </form>
    );
}