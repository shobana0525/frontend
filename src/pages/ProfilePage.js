import React, { useState } from "react";
import { useNavigate } from "react-router-dom";   
import logo from "../assets/ecofind.png"; 

function ProfilePage() {
  const [user, setUser] = useState({
    name: "Shobana Karunanithi",
    email: "shobanakarunanethi@gmail.com",
    otherInfo: "Premium Member",
    profilePic: logo,
  });

  const [editing, setEditing] = useState(false);
  const [tempUser, setTempUser] = useState(user);
  const navigate = useNavigate();   

  // Handle input change when editing
  const handleChange = (e) => {
    const { name, value } = e.target;
    setTempUser({ ...tempUser, [name]: value });
  };

  // Save profile changes
  const handleSave = () => {
    setUser(tempUser);
    setEditing(false);
  };

  return (
    <div className="profile-page" style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h2>User Profile</h2>

      {/* Profile Section */}
      <div 
        className="profile-card" 
        style={{ border: "1px solid #ccc", borderRadius: "10px", padding: "20px", marginBottom: "20px" }}
      >
        {/* Profile Picture */}
        <img 
          src={user.profilePic} 
          alt="Profile" 
          style={{ width: "100px", height: "100px", borderRadius: "50%", marginBottom: "10px" }} 
        />

        {!editing ? (
          <>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Other Info:</strong> {user.otherInfo}</p>
            <button onClick={() => { setTempUser(user); setEditing(true); }}>
              Edit Profile
            </button>
          </>
        ) : (
          <>
            <p>
              <strong>Name:</strong> 
              <input 
                type="text" 
                name="name" 
                value={tempUser.name} 
                onChange={handleChange} 
              />
            </p>
            <p>
              <strong>Email:</strong> 
              <input 
                type="email" 
                name="email" 
                value={tempUser.email} 
                onChange={handleChange} 
              />
            </p>
            <p>
              <strong>Other Info:</strong> 
              <input 
                type="text" 
                name="otherInfo" 
                value={tempUser.otherInfo} 
                onChange={handleChange} 
              />
            </p>
            <button onClick={handleSave}>Save</button>
            <button onClick={() => setEditing(false)}>Cancel</button>
          </>
        )}
      </div>

      {/* Navigation Box */}
      <div 
        className="profile-navigation" 
        style={{ border: "1px solid #ccc", borderRadius: "10px", padding: "20px" }}
      >
        <h4>Navigation</h4>
        <button 
          style={{ marginRight: "10px" }} 
          onClick={() => navigate("/mylistings")}
        >
          My Listings
        </button>
        

      </div>
    </div>
  );
}

export default ProfilePage;
