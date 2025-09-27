"use client";

import { IconEye, IconEyeOff } from "@tabler/icons-react";
import axios, { AxiosResponse } from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "",
    captchaInput: "",
  });
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [captcha, setCaptcha] = useState("");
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

  const handleSubmit = async () => {
    try {
      const response = axios.post(`/api/auth/login`, { formData });
      toast.promise(response, {
        loading: "Logging In...",
        success: () => {
          router.push(
            `/${formData.role.toLowerCase().replace(" ", "-")}/dashboard`
          );
          return "Login Successful";
        },
        error: (err) => {
          console.log(err);
          if (err?.response?.data?.message) {
            return err?.response?.data?.message;
          } else {
            return "Error logging in";
          }
        },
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
            Login
          </h1>
          <div className="p-6 space-y-4 sm:p-8">
            <fieldset className="fieldset">
              <legend className="legend">
                Role <span className="text-error">*</span>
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
                <option value={"Admin"}>Admin</option>
                <option value={"Company"}>Company</option>
                <option value={"Delivery Agency"}>Delivery Agency</option>
                <option value={"Consumer"}>Consumer</option>
              </select>
            </fieldset>
            {formData.role && (
              <>
                <fieldset className="fieldset w-full">
                  <legend className="legend">
                    {formData.role} Email <span className="text-error">*</span>
                  </legend>
                  <input
                    type="email"
                    name="email"
                    className="input w-full"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                </fieldset>
                <fieldset className="fieldset">
                  <legend className="legend">
                    {formData.role} Password{" "}
                    <span className="text-error">*</span>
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
                    <input type="checkbox" className="mr-2" />
                    Remember Me
                  </label>
                  <a href="#" className="text-sm text-primary hover:underline">
                    Forgot Password?
                  </a>
                </div>
                <button
                  className="btn btn-primary w-full mt-4"
                  onClick={handleSubmit}
                >
                  Login
                </button>
              </>
            )}
            <p className="text-sm text-center">
              Don't have an account?{" "}
              <Link href="/sign-up" className="text-primary underline">
                Register here
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
