import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, NavLink, useLocation } from "react-router-dom";
import IconMenu from "src/assets/Icon/IconMenu";
import IconX from "src/assets/Icon/IconX";
import logoImg from "src/assets/images/logo.png";
import ChangeLngButton from "./ChangeLngButton";
import { checkIsAuthenticated } from "src/utils/utils";
import IconUser from "src/assets/Icon/IconUser";

const navLinks = [
  {
    route: "/",
    title: "home",
  },
  {
    route: "/services",
    title: "services",
  },
  // Not Working Yet
  // {
  //   route: "/blogs",
  //   title: "blogs",
  // },
  {
    route: "/aboutus",
    title: "about",
  },
  {
    route: "/contact",
    title: "contact",
  },
];

const Navbar = () => {
  const [isBurgorActive, setIsBurgorActive] = useState(false);
  const location = useLocation();
  const { t } = useTranslation();

  useEffect(() => {
    setIsBurgorActive(false);
  }, [location]);

  return (
    <div className=" py-4 ">
      <nav className="container bg-light-blue justify-between rounded-md flex items-center px-6 py-4">
        {/* logo */}

        <Link className="text-24 font-bold flex-[1]" to="/">
          <img src={logoImg} className="size-[40px] aspect-square" />
        </Link>
        {/* Burgor Menu */}
        {/* links */}
        <div
          className={`flex  md:justify-end justify-between flex-[3] md:static fixed items-center top-0 right-0 md:h-fit h-dvh bg-white md:bg-transparent md:w-fit sm:w-[60%] w-[80%] md:flex-row flex-col md:p-0 md:translate-x-0 duration-300 md:transition-none  transition-all px-6 py-8 md:opacity-100 z-[100] ${isBurgorActive ? "translate-x-[0] opacity-100" : "translate-x-[100%] opacity-0"}`}>
          <ul className="flex gap-4 md:flex-row flex-col md:items-start items-center md:text-18 text-20 md:mr-14 mr-0 md:w-auto  w-full md:mt-0 mt-4">
            {navLinks.map((item, index) => {
              return (
                <li className="md:md:w-auto w-full border-b md:border-none">
                  <NavLink
                    className={({ isActive }) =>
                      [
                        "py-2 px-4 capitalize md:w-full inline-block ",
                        isActive
                          ? "text-black font-bold"
                          : "text-gray-500 hover:text-mid-blue",
                      ].join("")
                    }
                    to={item.route}>
                    {t(item.title)}
                  </NavLink>
                </li>
              );
            })}
          </ul>
          <div className="flex items-center  md:w-auto w-full justify-around md:mb-0 mb-3 md:ms-3">
            {/* Book button */}
            {checkIsAuthenticated() ? (
              <Link
                to="/profile"
                title="user profile"
                className="bg-white flex items-center justify-center rounded-md shadow-sm size-10">
                <IconUser />
              </Link>
            ) : (
              <div className="flex gap-4 items-center  capitalize md:rtl:ms-auto">
                <Link to="/account/login" className="font-bold">
                  {t("sign in")}
                </Link>

                <Link to="/account/register" className="btn bg-mid-blue">
                  {t("sign up")}
                </Link>
              </div>
            )}

            <ChangeLngButton />
          </div>

          <button
            className="absolute md:hidden block top-4 left-4"
            onClick={() => setIsBurgorActive(false)}>
            <IconX className="size-7" />
          </button>
        </div>

        <button
          className="md:hidden block"
          onClick={() => setIsBurgorActive(true)}>
          <IconMenu className="size-8 text-mid-blue" />
        </button>
      </nav>
    </div>
  );
};

export default Navbar;
