import React from "react";
import profileImg from "../assets/profile.png";

const ProfileHeader = () => {
  return (
    <header className="w-full bg-black text-white py-6">
      <div className="max-w-6xl mx-auto px-6 flex items-center gap-4">
        
        {/* Profile Image */}
        <img
          src={profileImg}
          alt="Ankita Tiwari"
          className="w-12 h-12 rounded-full object-cover border border-gray-600"
        />

        {/* Name */}
        <h1 className="text-xl font-semibold tracking-wide">
          Ankita Tiwari
        </h1>

      </div>
    </header>
  );
};

export default ProfileHeader;
