import { useState } from "react";
import { useAuth } from "../../context/userContext";
import BackAxios from "../../api/axios";
import { toast } from "react-hot-toast";

export default function ProfilePage() {
  const { user, setUser } = useAuth();
  const [activeTab, setActiveTab] = useState("profile");
  const [loading, setLoading] = useState(false);

  // Profile form
  const [formData, setFormData] = useState({ name: user.name, email: user.email });

  // Password form
  const [passwords, setPasswords] = useState({ current: "", new: "", confirm: "" });

  // Photo upload
  const [photo, setPhoto] = useState(null);

  // Handlers
  const handleProfileChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handlePasswordChange = (e) => setPasswords({ ...passwords, [e.target.name]: e.target.value });
  const handlePhotoChange = (e) => setPhoto(e.target.files[0]);

  // 🔹 Submit profile
  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await BackAxios.put("/api/user", formData);
      setUser(res.data);
      toast.success("Profile updated!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Error updating profile");
    } finally { setLoading(false); }
  };

  // 🔹 Submit password
  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (passwords.new !== passwords.confirm) return toast.error("Passwords do not match");
    setLoading(true);
    try {
      await BackAxios.put("/api/user/password", {
        current: passwords.current,
        new: passwords.new,
        new_confirmation: passwords.confirm,
      });
      setPasswords({ current: "", new: "", confirm: "" });
      toast.success("Password changed!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Error changing password");
    } finally { setLoading(false); }
  };

  // 🔹 Submit photo
  const handlePhotoSubmit = async (e) => {
    e.preventDefault();
    if (!photo) return toast.error("Select a photo");
    setLoading(true);
    try {
      const data = new FormData();
      data.append("photo", photo);
      const res = await BackAxios.post("/api/user/photo", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setUser(res.data);
      toast.success("Profile picture updated!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Error uploading photo");
    } finally { setLoading(false); }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      {/* Tabs */}
      <div className="flex space-x-4 border-b mb-6">
        <button
          className={`px-4 py-2 font-semibold ${activeTab==="profile"?"border-b-2 border-blue-600":""}`}
          onClick={()=>setActiveTab("profile")}
        >
          Edit Profile
        </button>
        <button
          className={`px-4 py-2 font-semibold ${activeTab==="password"?"border-b-2 border-blue-600":""}`}
          onClick={()=>setActiveTab("password")}
        >
          Change Password
        </button>
        <button
          className={`px-4 py-2 font-semibold ${activeTab==="photo"?"border-b-2 border-blue-600":""}`}
          onClick={()=>setActiveTab("photo")}
        >
          Profile Picture
        </button>
      </div>

      {/* Tab content */}
      {activeTab === "profile" && (
        <form onSubmit={handleProfileSubmit} className="space-y-4 bg-white p-6 rounded shadow">
          <input type="text" name="name" value={formData.name} onChange={handleProfileChange} placeholder="Name" className="w-full border px-3 py-2 rounded" />
          <input type="email" name="email" value={formData.email} onChange={handleProfileChange} placeholder="Email" className="w-full border px-3 py-2 rounded" />
          <button type="submit" disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">{loading ? "Saving..." : "Save"}</button>
        </form>
      )}

      {activeTab === "password" && (
        <form onSubmit={handlePasswordSubmit} className="space-y-4 bg-white p-6 rounded shadow">
          <input type="password" name="current" value={passwords.current} onChange={handlePasswordChange} placeholder="Current Password" className="w-full border px-3 py-2 rounded" />
          <input type="password" name="new" value={passwords.new} onChange={handlePasswordChange} placeholder="New Password" className="w-full border px-3 py-2 rounded" />
          <input type="password" name="confirm" value={passwords.confirm} onChange={handlePasswordChange} placeholder="Confirm New Password" className="w-full border px-3 py-2 rounded" />
          <button type="submit" disabled={loading} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">{loading ? "Saving..." : "Change Password"}</button>
        </form>
      )}

      {activeTab === "photo" && (
        <form onSubmit={handlePhotoSubmit} className="space-y-4 bg-white p-6 rounded shadow">
          <input type="file" accept="image/*" onChange={handlePhotoChange} />
          <button type="submit" disabled={loading} className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700">{loading ? "Uploading..." : "Upload Photo"}</button>
        </form>
      )}
    </div>
  );
}