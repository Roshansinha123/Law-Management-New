// import React, { useState } from "react";
// import proimg from "../../assets/images/profile.webp";

// export default function EditProfileForm() {
//   const [formData, setFormData] = useState({
    
  
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Form Data:", formData);
//   };

//   return (
//     <div className="bg-gray-100 ">
//       <div className="flex flex-col items-start mb-6">
//         <h4 className="text-lg font-semibold mb-2">Profile</h4>
//         <div className="flex flex-col items-start">
//           <img
//             src={proimg}
//             className="w-28 h-28 rounded-full object-cover mb-2"
//             alt="Profile"
//           />
//           <button className="text-sm text-[#2B4B65] hover:underline">
//             Edit image
//           </button>
//         </div>
//       </div>
//       <hr className="text-[#caced1] mb-5 hover:text-[#2B4B65]" />
//       <form onSubmit={handleSubmit}>
//         <div className="grid grid-cols-2 gap-6">
//           <div className="flex items-center gap-4">
//             <label className="w-30 font-medium">First Name</label>
//             <input
//               type="text"
//               onChange={handleChange}
//               placeholder="John"
//               className="w-2/3 bg-white border border-[#BABABA] rounded px-3 py-2"
//             />
//           </div>

//           <div className="flex items-center gap-4">
//             <label className="w-30 font-medium">Last Name</label>
//             <input
//               type="text"
            
//               onChange={handleChange}
//               placeholder="Weak"
//               className="w-2/3 bg-white border border-[#BABABA] rounded px-3 py-2"
//             />
//           </div>

//           <div className="flex items-center gap-4">
//             <label className="w-30 font-medium">Email</label>
//             <input
//               type="email"
             
//               onChange={handleChange}
//               placeholder="mikejackson@gmail.com"
//               className="w-2/3 bg-white border border-[#BABABA]  rounded px-3 py-2"
//             />
//           </div>

//           <div className="flex items-center gap-4">
//             <label className="w-30 font-medium">Phone</label>
//             <input
//               type="tel"
              
//               onChange={handleChange}
//               placeholder="+44 (0) XXXX XXX XXX"
//               className="w-2/3 bg-white border border-[#BABABA] rounded px-3 py-2"
//             />
//           </div>

//           <div className="flex items-center gap-4">
//             <label className="w-30 font-medium">Password</label>
//             <input
//               type="password"
            
//               onChange={handleChange}
//               className="w-2/3 bg-white border border-[#BABABA] rounded px-3 py-2"
//             />
//           </div>

//           <div className="flex items-center gap-4">
//             <label className="w-30 font-medium">Confirm Password</label>
//             <input
//               type="password"
          
//               onChange={handleChange}
//               className="w-2/3 bg-white border border-[#BABABA] rounded px-3 py-2"
//             />
//           </div>
//         </div>

//         <div className="flex justify-center gap-4 mt-30">
//           <button
//             type="submit"
//           className="px-6 py-2 bg-[#2B4B65] text-white rounded text-sm hover:bg-[#32495c] transition-colors"
//           >
//             Save
//           </button>
//           <button
//             type="button"
//             onClick={() => alert("Next clicked")}
//            className="px-6 py-2 border border-gray-300 text-gray-700 rounded text-sm hover:bg-gray-100  bg-white transition-colors"
//           >
//             Next
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }


import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import proimg from "../../assets/images/profile.webp";

export default function EditProfileForm() {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    password: "",
    confirm_password: "",
  });
  const [profileImage, setProfileImage] = useState(proimg);
  const fileInputRef = useRef(null);

  const handleImageClick = () => {
    fileInputRef.current.click(); // Trigger hidden file input
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfileImage(imageUrl); // Show preview
      // TODO: Upload file to backend if needed
    }
  };


  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_APP_BASE_URL}/superuser-info/`)
      .then((res) => {
        const user = res.data["Super-user"];
        setFormData((prev) => ({
          ...prev,
          first_name: user.first_name || "",
          last_name: user.last_name || "",
          email: user.email || "",
          phone: user.phone || "",
        }));
      })
      .catch((err) => {
        console.error("Error fetching superuser info:", err);
      });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .put(`${import.meta.env.VITE_APP_BASE_URL}/superuser-edit-profile/`, formData)
      .then((res) => {
        alert("Profile updated successfully!");
        console.log("Updated User:", res.data.user);
      })
      .catch((err) => {
        console.error("Error updating profile:", err);
        alert("Failed to update profile.");
      });
  };

  return (
    <div className="bg-gray-100 ">
      {/* <div className="flex flex-col items-start mb-6">
        <h4 className="text-lg font-semibold mb-2">Profile</h4>
        <div className="flex flex-col items-start">
          <img
            src={proimg}
            className="w-28 h-28 rounded-full object-cover mb-2"
            alt="Profile"
          />
          <button className="text-sm text-[#2B4B65] hover:underline">
            Edit image
          </button>
        </div>
      </div> */}

       <div className="flex flex-col items-start mb-6">
      <h4 className="text-lg font-semibold mb-2">Profile</h4>
      <div className="flex flex-col items-start">
        <img
          src={profileImage}
          onClick={handleImageClick}
          className="w-28 h-28 rounded-full object-cover mb-2 cursor-pointer hover:opacity-80 transition"
          alt="Profile"
        />
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleFileChange}
          style={{ display: "none" }}
        />
        <button
          type="button"
          onClick={handleImageClick}
          className="text-sm text-[#2B4B65] hover:underline"
        >
          Edit image
        </button>
      </div>
      </div>
      <hr className="text-[#caced1] mb-5 hover:text-[#2B4B65]" />
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-6">
          <div className="flex items-center gap-4">
            <label className="w-30 font-medium">First Name</label>
            <input
              type="text"
              name="first_name"
              value={formData.first_name}
              onChange={handleChange}
              placeholder="Enter First Name"
              className="w-2/3 bg-white border border-[#BABABA] rounded px-3 py-2"
            />
          </div>

          <div className="flex items-center gap-4">
            <label className="w-30 font-medium">Last Name</label>
            <input
              type="text"
              name="last_name"
              value={formData.last_name}
              onChange={handleChange}
              placeholder="Enter Last Name"
              className="w-2/3 bg-white border border-[#BABABA] rounded px-3 py-2"
            />
          </div>

          <div className="flex items-center gap-4">
            <label className="w-30 font-medium">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter Email"
              className="w-2/3 bg-white border border-[#BABABA] rounded px-3 py-2"
            />
          </div>

          <div className="flex items-center gap-4">
            <label className="w-30 font-medium">Phone</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter Phone Number"
              className="w-2/3 bg-white border border-[#BABABA] rounded px-3 py-2"
            />
          </div>

          <div className="flex items-center gap-4">
            <label className="w-30 font-medium">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter Password"
              className="w-2/3 bg-white border border-[#BABABA] rounded px-3 py-2"
            />
          </div>

          <div className="flex items-center gap-4">
            <label className="w-30 font-medium">Confirm Password</label>
            <input
              type="password"
              name="confirm_password"
              value={formData.confirm_password}
              placeholder="Enter Confirm Password"
              onChange={handleChange}
              className="w-2/3 bg-white border border-[#BABABA] rounded px-3 py-2"
            />
          </div>
        </div>

        <div className="flex justify-center gap-4 mt-30">
          <button
            type="submit"
            className="px-6 py-2 bg-[#2B4B65] text-white rounded text-sm hover:bg-[#32495c] transition-colors"
          >
            Save
          </button>
          <button
            type="button"
            onClick={() => alert("Next clicked")}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded text-sm hover:bg-gray-100  bg-white transition-colors"
          >
            Next
          </button>
        </div>
      </form>
    </div>
  );
}
