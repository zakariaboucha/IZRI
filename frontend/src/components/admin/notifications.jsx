import { useEffect, useState } from "react";
import BackAxios from "../../api/axios";
import { useNavigate } from "react-router-dom";

export default function Notifications(){

 const [notifications,setNotifications] = useState([]);
const [filter,setFilter] = useState("all");
const navigate = useNavigate();

const filtered = notifications.filter(n => {

 if(filter === "read") return n.read_at;
 if(filter === "unread") return !n.read_at;

 return true;

});
const icon = (title)=>{

 if(title.includes("User")) return "👤";
 if(title.includes("Test")) return "🔬";
 if(title.includes("Appointment")) return "📅";
 if(title.includes("Order")) return "🛒";
 if(title.includes("Stock")) return "⚠️";

 return "🔔";

};
 useEffect(()=>{
  const fetchNotifications = async ()=>{
  const res = await BackAxios.get("/api/notifications");
  setNotifications(res.data.data || res.data);
 }
   fetchNotifications();
 },[]);

 

 const markAllRead = async ()=>{
  const fetchNotifications = async ()=>{
  const res = await BackAxios.get("/api/notifications");
  setNotifications(res.data.data || res.data);
  }
   await BackAxios.post("/api/notifications/read-all");
   fetchNotifications();
 }
 const openNotification = async(n)=>{

 if(!n.read_at){
   await BackAxios.post(`/api/notifications/read/${n.id}`);
 }

 navigate(n.data.url);

};

 return(

  <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">

   <div className="bg-white rounded-xl shadow-lg p-6 mb-6 border border-gray-200">
    <div className="flex justify-between items-center">
      <h1 className="text-3xl font-bold text-gray-800 mb-1">Notifications</h1>
      <button onClick={markAllRead} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
       Mark all as read
      </button>
    </div>
   </div>

   <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
    <div className="mb-4">
      <select value={filter} onChange={(e)=>setFilter(e.target.value)} className="border border-gray-300 p-2 rounded-lg">
        <option value="all">All</option>
        <option value="read">Read</option>
        <option value="unread">Unread</option>
      </select>
    </div>

   <table className="w-full">

    <thead className="bg-gray-50 border-b">
      <tr>
        <th className="p-3 text-left">Title</th>
        <th className="p-3 text-left">Message</th>
        <th className="p-3 text-left">Status</th>
        <th className="p-3 text-left">Date</th>
      </tr>
    </thead>

    <tbody>

     {filtered.map(n =>(

     <tr key={n.id} onClick={()=>openNotification(n)} className="border-b hover:bg-gray-50 cursor-pointer">

    <td className="p-3">
      <span className="mr-2">{icon(n.data?.title || '')}</span>
      {n.data?.title || ''}
    </td>

    <td className="p-3">{n.data?.message || ''}</td>

    <td className="p-3">
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
        n.read_at ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
      }`}>
        {n.read_at ? "Read" : "Unread"}
      </span>
    </td>

    <td className="p-3 text-sm text-gray-600">
      {new Date(n.created_at).toLocaleDateString()}
    </td>

    </tr>

     ))}

    </tbody>

   </table>

   {filtered.length === 0 && (
     <div className="p-8 text-center text-gray-500">
       No notifications found.
     </div>
   )}

   </div>

  </div>

 )
}