import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Link,
  Navigate,
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";
import IconHome from "src/assets/Icon/IconHome";
import IconMenu from "src/assets/Icon/IconMenu";
import IconSave from "src/assets/Icon/IconSave";
import IconX from "src/assets/Icon/IconX";
import { checkIsAuthenticated, logout } from "src/utils/utils";

const PanelLayout = () => {
  const { t } = useTranslation();
  const [isBurgerActive, setIsBurgerActive] = useState(false);
  const location = useLocation();

  const listItems = [
    {
      title: "dashboard",
      icon: IconHome,
      path: "",
    },
    {
      title: "reservation",
      icon: IconSave,
      path: "reservation",
    },
  ];

  if (!checkIsAuthenticated()) {
    return <Navigate to={"/account/login"} replace />;
  }

  useEffect(() => {
    setIsBurgerActive(false);
  }, [location]);
  return (
    <div className="flex flex-col h-dvh">
      <div className="p-4 shadow-sm z-10 flex items-center gap-4">
        <button className="" onClick={() => setIsBurgerActive(!isBurgerActive)}>
          {isBurgerActive ? (
            <IconX className="size-8" />
          ) : (
            <IconMenu className="size-8" />
          )}
        </button>

        <Link to="/" className="font-semibold capitalize ">
          {t("home")}
        </Link>

        <button
          className="flex items-center gap-1 bg-red-500 text-white font-semibold rounded-md py-2 px-4 ms-auto text-14"
          onClick={logout}>
          خروج از حساب کاربری
        </button>
      </div>
      <div className="flex flex-1 overflow-hidden relative">
        <div
          className={`py-4 shadow-md px-2 z-10 overflow-hidden transition-all md:static absolute h-full right-0 bg-white top-0 ${isBurgerActive ? "md:w-[20%] sm:w-[60%] w-[80%] translate-x-0" : "w-0 p-0 opacity-0 translate-x-full"}`}>
          <ul className="flex flex-col  ">
            {listItems.map((item, index) => {
              return (
                <li key={item.title}>
                  <NavLink
                    className={({ isActive }) =>
                      [
                        "p-4 flex items-center gap-3 capitalize text-14 rounded-xl ",
                        isActive
                          ? "bg-light-blue text-mid-blue font-semibold"
                          : "text-black font-normal",
                      ].join("")
                    }
                    end={item.path === ""}
                    to={item.path}>
                    <item.icon className="size-6 " />
                    {t(item.title)}
                    {}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="flex-1 overflow-y-auto ">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default PanelLayout;
