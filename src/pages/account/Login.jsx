import React, { useEffect, useState } from "react";
import Navbar from "src/components/Navbar";
import loginImg from "src/assets/images/aboutus-image.png";
import IconGoogle from "src/assets/Icon/IconGoogle";
import IconMail from "src/assets/Icon/IconMail";
import IconLockPassword from "src/assets/Icon/IconLockPassword";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { authCheck } from "src/utils/utils";
import { toast } from "react-toastify";

const Login = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState({ email: "", password: "" });

  const navigate = useNavigate();

  const loginHandler = async () => {
    if (!email || email.trim().length < 0) {
      setError((prev) => {
        return { ...prev, email: "email is Required!" };
      });
    } else {
      setError((prev) => {
        return { ...prev, email: "" };
      });
    }

    if (!password || password.trim().length < 0) {
      setError((prev) => {
        return { ...prev, password: "password is Required!" };
      });
    } else {
      setError((prev) => {
        return { ...prev, password: "" };
      });
    }

    if (!error.email && !error.password) {
      const toastID = toast.loading("درحال بررسی اطلاعات...", {
        position: "top-center",
      });
      const isAuthenticated = await authCheck({ email, password });
      if (isAuthenticated) {
        navigate("/profile");
        toast.update(toastID, {
          render: "احراز هویت با موفقیت انجام شد",
          type: "success",
          isLoading: false,
          position: "top-center",
          autoClose: true,
        });
      } else {
        toast.update(toastID, {
          render: "نام کاربری یا رمز عبور اشتباه است ",
          type: "error",
          isLoading: false,
          position: "top-center",
          autoClose: true,
        });
      }
    }
  };

  return (
    <div className="w-full md:h-screen  flex flex-col">
      <Navbar />
      <div className="flex items-center md:w-full md:max-w-full container md:mt-auto my-20 md:my-0">
        {/* Bg Image */}
        <div className="flex-[2] md:block hidden">
          <img src={loginImg} alt="" className="h-[600px] w-[500px] " />
        </div>
        {/* Body Form */}
        <div className="flex justify-center flex-[3] md:w-fit w-full">
          <div className="flex flex-col w-[400px] max-w-full">
            <h1 className="text-42 font-bold">{t("signInTitle")}</h1>
            <p className="text-18 font-light">{t("signInDescription")}</p>
            <div className="border rounded-xl p-4 flex justify-center w-full items-center gap-3 mt-4">
              <IconGoogle />
              Log in with Google
            </div>
            <div className="w-full flex items-center gap-2 my-6">
              <hr className="w-full" />
              Or
              <hr className="w-full" />
            </div>

            {/* row */}
            <div
              className={`flex items-center w-full gap-2 border h-14 ps-2 rounded-md ${error.email && "border-red-500"}`}>
              <IconMail className="size-6 text-gray-500" />
              <input
                type="text"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("enterEmail")}
                className={`w-full  h-12 p-2 bg-transparent outline-none `}
              />
            </div>
            <span className="text-14 text-red-500 mt-2">{error.email}</span>
            {/* row */}
            <div
              className={`flex items-center w-full gap-2 border h-14 ps-2 rounded-md mt-4 ${error.password && "border-red-500"}`}>
              <IconLockPassword className="size-6 text-gray-500" />
              <input
                type="text"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t("enterPassword")}
                className="w-full  h-12 p-2 bg-transparent outline-none "
              />
            </div>
            <span className="text-14 text-red-500 mt-2">{error.password}</span>

            {/* row */}
            <div className="flex items-center w-full  mt-4 text-14 justify-between">
              <div className="flex items-center gap-2 ">
                <input
                  type="checkbox"
                  id="rememberme"
                  className="size-4 bg-transparent outline-none "
                />
                <label htmlFor="rememberme">{t("remeber me")}</label>
              </div>

              <Link className="underline underline-offset-2">
                {t("forgot password")}
              </Link>
            </div>
            {/* Submit */}
            <button className="btn bg-mid-blue mt-4" onClick={loginHandler}>
              {t("login")}
            </button>
            <div className="w-full justify-center text-14 flex mt-4">
              <Link to="/account/register">{t("noAccountCreate")}</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
