import React, { useState } from "react";

const AccountSettings = () => {
  const { name, email } = JSON.parse(localStorage.getItem("data"));
  const [file, setFile] = useState(null);

  const handlechange = (e) => {
    console.log(e.target.files);
    setFile(URL.createObjectURL(e.target.files[0]));
  };
  return (
    <div className="screen-shell">
      <div className="w-[360px] p-4 shadow">
        {/* Header */}

        <div className="px-2 py-2 border-b">
          <h1 className="text-lg font-semibold">Account Settings</h1>
        </div>

        {/* Profile Section */}
        <div className="px-4 py-4 flex gap-4 items-center">
          <div className="relative">
            <img
              src={
                file ? file : "https://randomuser.me/api/portraits/women/44.jpg"
              }
              alt="profile"
              className="w-16 h-16 rounded-full object-cover"
            />

            {/* Camera Icon */}
            <div
              className="absolute bottom-0 right-0 bg-primary w-6 h-6 rounded-full
                          flex items-center justify-center"
            >
              <label className="text-white font-bold">
                +
                <input
                  type="file"
                  accept="image/*"
                  capture="user"
                  className="hidden"
                  onChange={handlechange}
                />
              </label>
            </div>
          </div>

          <div>
            <p className="font-semibold text-sm">
              {name ? name : "Marry Doe"}{" "}
            </p>
            <p className="text-sm text-textGray">
              {email ? email : "Marry@gmail.com"}
            </p>
          </div>
        </div>

        {/* Description */}
        <div className="px-6 text-sm leading-6 text-gray-800">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat,
          Sed Diam
        </div>

        {/* Dashed Divider */}
        <div className="px-6 my-6">
          <div className="border-t border-dashed border-borderGray"></div>
        </div>

        {/* Empty Space */}
        <div className="flex-1"></div>

        {/* Bottom Dashed Divider */}
        <div className="px-6 pb-6">
          <div className="border-t border-dashed border-borderGray"></div>
        </div>
      </div>
    </div>
  );
};

export default AccountSettings;
