import React, { useState } from "react";
import { useNavigate } from "react-router-dom";   // ✅ import navigate
import logo from "../assets/ecofind.png"; 

function ProfilePage() {
  const [user, setUser] = useState({
    name: "Shobana Karunanithi",
    email: "shobana@example.com",
    otherInfo: "Premium Member",
    profilePic: logo,
  });

  const [editing, setEditing] = useState(false);
  const navigate = useNavigate();   // ✅ create navigate hook

  // ...your existing code for profile

  return (
    <div className="profile-page" style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h2>User Profile</h2>

      {/* User Info Section */}
      {/* ...keep your profile card here */}

      
      <div className="profile-navigation">
        <h4>Navigation</h4>
        <button 
          onClick={() => navigate("/mylistings")}   // ✅ should move to MyListings.js
          className="btn btn-success w-100 mb-2"
        >
          My Listings
        </button>

        <button 
          onClick={() => navigate("/mypurchases")}  // ✅ should move to MyPurchases.js
          className="btn btn-success w-100"
        >
          My Purchases
        </button>
      </div>
    </div>
  );
}

export default ProfilePage;
