"use client";

import { useAuth } from "@/context/AuthContext";
import { useState, useEffect } from "react";
import axios, { AxiosResponse } from "axios";
import Image from "next/image";
import toast from "react-hot-toast";
import { IconEye, IconEyeOff } from "@tabler/icons-react";

export default function CompanySettingsPage() {
  const { user } = useAuth();
  const [profileImage, setProfileImage] = useState<File | null>(null);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: user?.email || "",
    profileImage: "",
    password: "",
    website: "",
    address: {
      street: "",
      taluka: "",
      district: "",
      state: "",
      pincode: "",
    },
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        phone: user.phone || "",
        profileImage: user.profileImage || "",
        password: "",
        website: user.website || "",
        email: user.email || "",
        address: {
          street: user.address?.street || "",
          taluka: user.address?.taluka || "",
          district: user.address?.district || "",
          state: user.address?.state || "",
          pincode: user.address?.pincode || "",
        },
      });
    }
  }, [user]);

  const handleSubmit = async () => {
    try {
      const res = axios.put("/api/companies/update", { formData });
      toast.promise(res, {
        loading: "Updating Settings...",
        success: "Settings Updated Successfully",
        error: "Failed to update settings",
      });
    } catch (error) {
      console.error(error);
      toast.error("Failed to update settings");
    }
  };
  const handleProfileImageUpload = (
    folderName: string,
    imageName: string,
    path: string
  ) => {
    if (!formData.name) {
      toast.error("Name is required for images");
      return;
    }
    if (profileImage) {
      const file = profileImage;
      if (file.size > 5 * 1024 * 1024) {
        alert("File size exceeds 5MB");
        return;
      }
      const imageResponse = axios.postForm("/api/helper/upload-img", {
        file,
        name: imageName,
        folderName: folderName,
      });
      console.log(imageResponse);
      toast.promise(imageResponse, {
        loading: "Uploading Image...",
        success: (data: AxiosResponse) => {
          setFormData({
            ...formData,
            [path]: data.data.path,
          });
          return "Image Uploaded Successfully";
        },
        error: (err: unknown) => `This just happened: ${err}`,
      });
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-base-200 rounded-lg shadow space-y-6">
      <h1 className="text-3xl font-bold text-center">Company Settings</h1>

      <div className="space-y-6">
        {/* Profile Image */}
        <div className="flex flex-col items-center space-y-2">
          {formData.profileImage && (
            <img
              src={formData.profileImage}
              alt="Profile"
              className="rounded-full border h-28 w-28 object-cover border-primary"
            />
          )}
          <div className="join">
            <input
              type="file"
              accept="image/*"
              className="file-input file-input-bordered w-full max-w-xs join-item"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  setProfileImage(e.target.files[0]);
                }
              }}
            />
            <button
              className="btn btn-primary join-item"
              onClick={() =>
                handleProfileImageUpload(
                  "profile",
                  formData.name,
                  "profileImage"
                )
              }
            >
              Upload
            </button>
          </div>
        </div>

        {/* Basic Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <fieldset className="fieldset">
            <legend className="legend">Basic Information</legend>
            <input
              name="name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="Company Name"
              className="input input-bordered w-full"
              required
            />
          </fieldset>
          <fieldset className="fieldset">
            <legend className="legend">Contact Information</legend>
            <input
              name="phone"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              placeholder="Phone Number"
              className="input input-bordered w-full"
              required
            />
          </fieldset>
          <fieldset className="fieldset">
            <legend className="legend">Email</legend>
            <p className="input w-full input-bordered">{user?.email}</p>
          </fieldset>
        </div>

        <fieldset className="fieldset">
          <legend className="legend">Website</legend>
          <input
            name="website"
            value={formData.website}
            onChange={(e) =>
              setFormData({ ...formData, website: e.target.value })
            }
            placeholder="Website"
            className="input input-bordered w-full"
          />
        </fieldset>

        <fieldset className="fieldset">
          <legend className="legend">Password</legend>
          <div className="join">
            <input
              type={isPasswordVisible ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              placeholder="New Password (leave blank to keep same)"
              className="input input-bordered w-full item-join"
            />
            <button
              type="button"
              className="btn btn-square join-item"
              onClick={() => setIsPasswordVisible(!isPasswordVisible)}
            >
              {isPasswordVisible ? (
                <IconEyeOff size={20} />
              ) : (
                <IconEye size={20} />
              )}
            </button>
          </div>
        </fieldset>

        <div>
          <h2 className="text-xl font-semibold mb-2">Address</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <fieldset className="fieldset">
              <legend className="legend">Street</legend>
              <input
                name="address.street"
                value={formData.address.street}
                onChange={(e) => {
                  setFormData({
                    ...formData,
                    address: {
                      ...formData.address,
                      street: e.target.value,
                    },
                  });
                }}
                placeholder="Street"
                className="input input-bordered w-full"
                required
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="legend">Taluka</legend>
              <input
                value={formData.address.taluka}
                onChange={(e) => {
                  setFormData({
                    ...formData,
                    address: {
                      ...formData.address,
                      taluka: e.target.value,
                    },
                  });
                }}
                placeholder="Taluka"
                className="input input-bordered w-full"
                required
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="legend">District</legend>
              <input
                name="District"
                value={formData.address.district}
                onChange={(e) => {
                  setFormData({
                    ...formData,
                    address: {
                      ...formData.address,
                      district: e.target.value,
                    },
                  });
                }}
                placeholder="District"
                className="input input-bordered w-full"
                required
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="legend">State</legend>
              <input
                name="state"
                value={formData.address.state}
                onChange={(e) => {
                  setFormData({
                    ...formData,
                    address: {
                      ...formData.address,
                      state: e.target.value,
                    },
                  });
                }}
                placeholder="State"
                className="input input-bordered w-full"
                required
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="legend">Pincode</legend>
              <input
                name="pincode"
                value={formData.address.pincode}
                onChange={(e) => {
                  setFormData({
                    ...formData,
                    address: {
                      ...formData.address,
                      pincode: e.target.value,
                    },
                  });
                }}
                placeholder="Pincode"
                className="input input-bordered w-full"
                required
              />
            </fieldset>
          </div>
        </div>

        <button className="btn btn-primary w-full" onClick={handleSubmit}>
          Save Changes
        </button>
      </div>
    </div>
  );
}
