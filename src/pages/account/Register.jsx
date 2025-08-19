import React from "react";
import { Link } from "react-router-dom";
import IconGoogle from "src/assets/Icon/IconGoogle";
import IconLockPassword from "src/assets/Icon/IconLockPassword";
import IconMail from "src/assets/Icon/IconMail";
import Navbar from "src/components/Navbar";
import registerImg from "src/assets/images/register-image.png";
import IconUser from "src/assets/Icon/IconUser";
import { useTranslation } from "react-i18next";

const Register = () => {
  const { t } = useTranslation();

  return (
    <div className="w-full md:h-screen h-auto  flex flex-col">
      <Navbar />
      <div className="flex  items-center md:w-full md:max-w-full container md:mt-auto mb-20 mt-20 md:mb-0">
        {/* Bg Image */}
        <div className="flex-[2] md:block hidden h-full">
          <img src={registerImg} alt="" className="h-[600px] w-[500px]" />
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
            <div className="flex items-center w-full gap-2 border h-14 ps-2 rounded-md">
              <IconUser className="size-6 text-gray-500" />
              <input
                type="text"
                id="email"
                placeholder={t("type your name")}
                className="w-full  h-12 p-2 bg-transparent outline-none "
              />
            </div>
            {/* row */}
            <div className="flex items-center w-full gap-2 border h-14 ps-2 mt-4 rounded-md">
              <IconMail className="size-6 text-gray-500" />
              <input
                type="text"
                id="email"
                placeholder={t("enterEmail")}
                className="w-full  h-12 p-2 bg-transparent outline-none "
              />
            </div>
            {/* row */}
            <div className="flex items-center w-full gap-2 border h-14 ps-2 rounded-md mt-4">
              <IconLockPassword className="size-6 text-gray-500" />
              <input
                type="text"
                id="email"
                placeholder={t("enterPassword")}
                className="w-full  h-12 p-2 bg-transparent outline-none "
              />
            </div>
            {/* row */}
            <div className="flex items-center w-full  mt-4 text-14 justify-between">
              <div className="flex items-center gap-2 ">
                <input
                  type="checkbox"
                  id="rememberme"
                  className="size-4 bg-transparent outline-none "
                />
                <label htmlFor="rememberme">
                  {t("I agree with Terms and Privacy")}
                </label>
              </div>
            </div>
            {/* Submit */}
            <button className="btn bg-mid-blue mt-4">{t("signup")}</button>
            <div className="w-full justify-center text-14 flex mt-4">
              <Link to="/account/login">{t("signupHaveAccount")}</Link>
            </div>
            <div></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
