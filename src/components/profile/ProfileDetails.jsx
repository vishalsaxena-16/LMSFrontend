import React, { useState } from "react";

export default function ProfileDetails({ user, setUser }) {
  const [formData, setFormData] = useState({
    name: user?.name || "Vishal Saxena",
    email: user?.email || "vishalsaxena1605@gmail.com",
    phone: user?.phone || "7417753411",
    password: "••••••••"
  });

  const [isSaved, setIsSaved] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [newPassword, setNewPassword] = useState("");

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (setUser) {
      setUser({ ...user, name: formData.name, phone: formData.phone });
    }
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleUpdatePassword = () => {
    if (newPassword.length >= 6) {
      setFormData({ ...formData, password: newPassword });
      setIsChangingPassword(false);
      setNewPassword("");
      alert("Password updated!");
    } else {
      alert("Password must be at least 6 characters!");
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-8 tracking-tight">
        Profile
      </h1>

      {isSaved && (
        <div className="p-3.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
          Profile saved successfully!
        </div>
      )}

      <form onSubmit={handleSaveProfile} className="space-y-6">
        {/* Name Input */}
        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            Name
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full bg-[#121215] border border-white/10 rounded-md px-4 py-3 text-sm text-white focus:outline-none focus:border-[#f97316] transition-colors"
            required
          />
        </div>

        {/* E-Mail Input */}
        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            E-Mail
          </label>
          <input
            type="email"
            value={formData.email}
            disabled
            className="w-full bg-[#16161b] border border-white/10 rounded-md px-4 py-3 text-sm text-gray-400 cursor-not-allowed"
          />
          <p className="text-xs text-gray-400 mt-1.5">
            You can't change your email address
          </p>
        </div>

        {/* Phone Number Input */}
        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            Phone Number
          </label>
          <input
            type="text"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full bg-[#121215] border border-white/10 rounded-md px-4 py-3 text-sm text-white focus:outline-none focus:border-[#f97316] transition-colors"
            required
          />
        </div>

        {/* Password Input with inline Change button */}
        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            Password
          </label>
          <div className="relative flex items-center">
            <input
              type="password"
              value={formData.password}
              disabled
              className="w-full bg-[#16161b] border border-white/10 rounded-md pl-4 pr-24 py-3 text-sm text-gray-300"
            />
            <button
              type="button"
              onClick={() => setIsChangingPassword(!isChangingPassword)}
              className="absolute right-4 text-sm font-medium text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              Change
            </button>
          </div>

          {/* Expandable Password Drawer */}
          {isChangingPassword && (
            <div className="mt-3 p-4 bg-[#121215] border border-white/10 rounded-lg space-y-3">
              <label className="block text-xs text-gray-300">Enter New Password</label>
              <input
                type="password"
                placeholder="New password (min 6 chars)"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full bg-[#070708] border border-white/10 rounded-md px-3.5 py-2 text-xs text-white focus:border-[#f97316] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleUpdatePassword}
                className="px-4 py-2 bg-[#f97316] hover:bg-[#ea580c] text-white rounded-md text-xs font-bold cursor-pointer"
              >
                Update Password
              </button>
            </div>
          )}
        </div>

        {/* Save Changes Button */}
        <div className="pt-2">
          <button
            type="submit"
            className="px-7 py-3 rounded-md bg-[#f97316] hover:bg-[#ea580c] text-white font-bold text-sm transition-all cursor-pointer shadow-md shadow-[#f97316]/20"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}

