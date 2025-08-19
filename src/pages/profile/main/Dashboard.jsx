import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import logo from "src/assets/images/logo.png";

const Dashboard = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-gradient-to-t from-light-blue to-white w-full h-full ">
      <div className="container relative h-full">
        <div className="pt-10 flex flex-col ">
          <h1 className="md:text-7xl text-2xl capitalize text-mid-blue font-semibold ">
            {t("wellcome")} <br />
            {t("to Dental Website")}
          </h1>
          <p className="max-w-[66ch] text-justify mt-6 md:text-lg">
            {t("dashboardDescription")}
          </p>
          <Link
            to="/"
            className="px-4 py-2 rounded-full text-light-blue bg-mid-blue shadow-sm mt-6 w-fit">
            {t("home page")}
          </Link>
        </div>
        <img
          src={logo}
          className="size-[200px] md:block hidden absolute md:end-5 end-[50%] md:translate-x-0 translate-x-[-50%] bottom-[50px] "
        />
      </div>
    </div>
  );
};

export default Dashboard;
