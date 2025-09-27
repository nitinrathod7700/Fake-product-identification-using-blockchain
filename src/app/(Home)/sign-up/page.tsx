"use client";

import { IconEye, IconEyeOff } from "@tabler/icons-react";
import axios, { AxiosResponse } from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function SignUp() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    profileImage: "",
    role: "",
    password: "",
    address: {
      street: "",
      taluka: "",
      district: "",
      state: "",
      pincode: "",
    },
    website: "",
    otp: "",
    captchaInput: "",
  });
  const [profileImage, setProfileImage] = useState<File | null>(null);
  const [isEmailVerified, setIsEmailVerified] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [captcha, setCaptcha] = useState("");
  const [otpSent, setOtpSent] = useState("");
  const router = useRouter();

  const genereateCaptcha = () => {
    const randomCaptcha = Math.random()
      .toString(36)
      .substring(2, 8)
      .toUpperCase();
    setCaptcha(randomCaptcha);
  };

  useEffect(() => {
    genereateCaptcha();
  }, []);

  const isFormValid = (() => {
    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.password ||
      !formData.address.street ||
      !formData.address.taluka ||
      !formData.address.district ||
      !formData.address.state ||
      !formData.address.pincode ||
      !formData.captchaInput ||
      formData.captchaInput !== captcha ||
      !isEmailVerified ||
      !profileImage ||
      (formData.role === "Company" && !formData.website) ||
      (formData.role === "Delivery Agency" && !formData.website)
    ) {
      return false;
    } else if (formData.phone.length !== 10) {
      return false;
    } else if (formData.address.pincode.length !== 6) {
      return false;
    } else if (formData.password.length < 6) {
      return false;
    } else {
      return true;
    }
  })();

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

  const verifyEmail = async () => {
    if (
      !formData.email ||
      !formData.email.includes("@") ||
      !formData.email.includes(".")
    ) {
      toast.error("Please enter a valid email address");
      return;
    }
    if (!formData.name) {
      toast.error("Please enter your name first");
      return;
    }
    try {
      const response = axios.post("/api/helper/verify-email", {
        name: formData.name,
        email: formData.email,
      });
      toast.promise(response, {
        loading: "Sending Email...",
        success: (data: AxiosResponse) => {
          (
            document.getElementById("otpContainer") as HTMLDialogElement
          ).showModal();
          setOtpSent(data.data.token);
          return "Email Sent!!";
        },
        error: (err) => err.data?.response.message || "Something went wrong",
      });
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong!!!");
    }
  };

  const handleSubmit = async () => {
    if (!isFormValid) {
      toast.error("Please fill all the required fields");
      return;
    }
    try {
      const response = axios.post(
        `/api/auth/signup/${formData.role
          .split(" ")
          .map((role) => role.toLowerCase())
          .join("-")}`,
        { formData }
      );
      toast.promise(response, {
        loading: "Creating Account...",
        success: () => {
          router.push("/login");
          return "Account Created Successfully";
        },
        error: (err) => err.data?.response.message || "Something went wrong",
      });
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong!!!");
    }
  };

  return (
    <>
      <section className="bg-base-100 min-h-[calc(100vh-64px)] w-full py-20">
        <div className="max-w-xl mx-auto border border-primary rounded-lg pt-10">
          <h1 className="mb-4 text-4xl text-base-content font-extrabold tracking-tight leading-none text-center">
            Sign Up
          </h1>
          <div className="p-6 space-y-4 sm:p-8">
            <fieldset className="fieldset">
              <legend className="legend">
                Role <span className="text-red-500">*</span>
              </legend>
              <select
                value={formData.role}
                onChange={(e) =>
                  setFormData({ ...formData, role: e.target.value })
                }
                className="select w-full"
                required
              >
                <option value="">Select a role</option>
                <option value={"Company"}>Company</option>
                <option value={"Delivery Agency"}>Delivery Agency</option>
                <option value={"Consumer"}>Consumer</option>
              </select>
            </fieldset>
            {formData.role && (
              <>
                <fieldset className="fieldset">
                  <legend className="legend">
                    {formData.role} Name <span className="text-red-500">*</span>
                  </legend>
                  <input
                    type="text"
                    name="name"
                    className="input w-full"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                </fieldset>
                <div className="flex flex-row gap-4">
                  <fieldset className="fieldset w-full">
                    <legend className="legend">
                      {formData.role} Email{" "}
                      <span className="text-red-500">*</span>
                    </legend>
                    <input
                      type="email"
                      name="email"
                      className="input w-full"
                      disabled={isEmailVerified}
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                    />
                  </fieldset>
                  {!isEmailVerified && (
                    <button
                      className="btn btn-outline mt-5.5"
                      disabled={!formData.email}
                      onClick={verifyEmail}
                    >
                      Verify
                    </button>
                  )}
                </div>
                <fieldset className="fieldset">
                  <legend className="legend">
                    {formData.role} Phone{" "}
                    <span className="text-red-500">*</span>
                  </legend>
                  <input
                    type="tel"
                    name="phone"
                    className="input w-full"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        phone:
                          e.target.value.length > 10
                            ? formData.phone
                            : e.target.value,
                      })
                    }
                  />
                </fieldset>
                <div className="flex flex-row gap-4">
                  <fieldset className="fieldset w-full">
                    <legend className="legend">
                      {formData.role} Profile Image{" "}
                      <span className="text-red-500">*</span>
                    </legend>
                    <input
                      type="file"
                      accept="image/*"
                      className="file-input w-full"
                      disabled={!!formData.profileImage || !formData.name}
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          setProfileImage(e.target.files[0]);
                        }
                      }}
                    />
                  </fieldset>
                  {profileImage && !formData.profileImage && (
                    <button
                      className="btn btn-outline mt-5.5"
                      onClick={() =>
                        handleProfileImageUpload(
                          "profileImages",
                          formData.name,
                          "profileImage"
                        )
                      }
                    >
                      Upload
                    </button>
                  )}
                </div>
                {(formData.role === "Company" ||
                  formData.role === "Delivery Agency") && (
                  <fieldset className="fieldset">
                    <legend className="legend">
                      {formData.role} Website{" "}
                      <span className="text-red-500">*</span>
                    </legend>
                    <input
                      type="url"
                      name="website"
                      className="input w-full"
                      value={formData.website}
                      onChange={(e) =>
                        setFormData({ ...formData, website: e.target.value })
                      }
                    />
                  </fieldset>
                )}
                <fieldset className="fieldset">
                  <legend className="legend">
                    {formData.role} Password{" "}
                    <span className="text-red-500">*</span>
                  </legend>
                  <div className="join">
                    <input
                      type={isPasswordVisible ? "text" : "password"}
                      name="password"
                      className="input w-full join-item"
                      value={formData.password}
                      onChange={(e) =>
                        setFormData({ ...formData, password: e.target.value })
                      }
                    />
                    <button
                      type="button"
                      className="btn btn-outline join-item"
                      onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                    >
                      {isPasswordVisible ? (
                        <IconEyeOff size={16} />
                      ) : (
                        <IconEye size={16} />
                      )}
                    </button>
                  </div>
                </fieldset>
                <fieldset className="fieldset">
                  <legend className="legend">
                    {formData.role} Address{" "}
                    <span className="text-red-500">*</span>
                  </legend>
                  <textarea
                    name="address"
                    className="textarea w-full"
                    value={formData.address.street}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        address: {
                          ...formData.address,
                          street: e.target.value,
                        },
                      })
                    }
                  ></textarea>
                </fieldset>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <fieldset className="fieldset">
                    <legend className="legend">
                      Taluka <span className="text-red-500">*</span>
                    </legend>
                    <input
                      type="text"
                      name="taluka"
                      className="input w-full"
                      value={formData.address.taluka}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          address: {
                            ...formData.address,
                            taluka:
                              e.target.value.charAt(0).toUpperCase() +
                              e.target.value.slice(1),
                          },
                        })
                      }
                    />
                  </fieldset>
                  <fieldset className="fieldset">
                    <legend className="legend">
                      District <span className="text-red-500">*</span>
                    </legend>
                    <input
                      type="text"
                      name="district"
                      className="input w-full"
                      value={formData.address.district}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          address: {
                            ...formData.address,
                            district:
                              e.target.value.charAt(0).toUpperCase() +
                              e.target.value.slice(1),
                          },
                        })
                      }
                    />
                  </fieldset>
                  <fieldset className="fieldset">
                    <legend className="legend">
                      State <span className="text-red-500">*</span>
                    </legend>
                    <input
                      type="text"
                      name="state"
                      className="input w-full"
                      value={formData.address.state}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          address: {
                            ...formData.address,
                            state:
                              e.target.value.charAt(0).toUpperCase() +
                              e.target.value.slice(1),
                          },
                        })
                      }
                    />
                  </fieldset>
                  <fieldset className="fieldset">
                    <legend className="legend">
                      Pincode <span className="text-red-500">*</span>
                    </legend>
                    <input
                      type="text"
                      name="pincode"
                      className="input w-full"
                      value={formData.address.pincode}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          address: {
                            ...formData.address,
                            pincode:
                              e.target.value.length > 6
                                ? formData.address.pincode
                                : e.target.value,
                          },
                        })
                      }
                    />
                  </fieldset>
                </div>
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">Captcha</legend>
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="join">
                      <div className="bg-base-300 text-center px-4 py-1 text-xl font-mono tracking-widest join-item">
                        {captcha}
                      </div>
                      <button
                        type="button"
                        className="btn btn-neutral join-item px-4 py-2"
                        aria-label="Regenerate Captcha"
                        onClick={genereateCaptcha}
                      >
                        &#x21bb;
                      </button>
                    </div>
                    <input
                      type="text"
                      className="input"
                      value={formData.captchaInput}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          captchaInput: e.target.value.toUpperCase(),
                        })
                      }
                      placeholder="Enter Captcha"
                    />
                  </div>
                </fieldset>
                <div className="flex items-center justify-between">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />I agree to the{" "}
                    <a href="/terms" className="text-primary underline ml-1">
                      Terms and Conditions
                    </a>
                  </label>
                </div>
                <button
                  className="btn btn-primary w-full mt-4"
                  onClick={handleSubmit}
                >
                  Sign Up
                </button>
              </>
            )}
            <p className="text-sm text-center">
              Already have an account?{" "}
              <Link href="/login" className="text-primary underline">
                Log in
              </Link>
            </p>
          </div>
        </div>
      </section>
      <dialog id="otpContainer" className="modal">
        <div className="modal-box space-y-6">
          <form method="dialog">
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2 text-base-content hover:text-primary transition duration-200">
              ✕
            </button>
          </form>
          <h3 className="font-bold text-xl text-center text-base-content uppercase my-4">
            Please Enter The OTP
          </h3>

          <div className="flex justify-center gap-4">
            {/* OTP Input fields for 6 digits */}
            {[...Array(6)].map((_, index) => (
              <input
                key={index}
                type="text"
                maxLength={1}
                className="input input-bordered input-primary text-center w-12 h-12 text-xl font-semibold placeholder:text-base-content/70"
                value={formData.otp?.[index] ?? ""}
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^\d$/.test(value) || value === "") {
                    const otp = [...formData.otp!];
                    otp[index] = value;
                    setFormData({ ...formData, otp: otp.join("") });
                    if (value && index < 5) {
                      document
                        .getElementById(`otp-input-${index + 1}`)
                        ?.focus();
                    }
                  }
                }}
                id={`otp-input-${index}`}
                placeholder="●"
              />
            ))}
          </div>

          <button
            className="btn btn-primary w-full mt-4 py-2"
            onClick={(e) => {
              e.preventDefault();
              if (formData.otp?.length === 6 && formData.otp === otpSent) {
                setIsEmailVerified(true);
                (
                  document.getElementById("otpContainer") as HTMLDialogElement
                )?.close();
                toast.success("OTP Verified");
              } else {
                toast.error("Invalid OTP!!!");
              }
            }}
          >
            Verify
          </button>
        </div>
      </dialog>
    </>
  );
}
