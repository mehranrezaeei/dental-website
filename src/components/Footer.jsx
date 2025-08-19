import React from "react";
import { useTranslation } from "react-i18next";
import { Link, NavLink } from "react-router-dom";
import IconGithub from "src/assets/Icon/IconGithub";
import IconInstagram from "src/assets/Icon/IconInstagram";
import IconLinkedin from "src/assets/Icon/IconLinkedin";
import logoImg from "src/assets/images/logo.png";

const socialMedias = [
  {
    icon: IconInstagram,
    link: "",
  },
  {
    icon: IconLinkedin,
    link: "",
  },
  {
    icon: IconGithub,
    link: "",
  },
];

const navLinks = [
  {
    route: "/",
    title: "home",
  },
  {
    route: "/services",
    title: "services",
  },

  {
    route: "/aboutus",
    title: "about",
  },
  {
    route: "/contact",
    title: "contact",
  },
];

const Footer = () => {
  const { t } = useTranslation();

  return (
    <div className="mt-[7.5rem] flex flex-col container ">
      <div className="flex justify-between">
        <div className="text-24 font-bold">
          <Link className="text-24 font-bold flex-[1]" to="/">
            <img src={logoImg} className="size-[40px] aspect-square" />
          </Link>
        </div>
        {/* links */}
        <ul className=" gap-4 md:flex hidden">
          {navLinks.map((item, index) => {
            return (
              <li>
                <NavLink className="py-2 px-4 capitalize" to={item.route}>
                  {t(item.title)}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </div>

      <hr className="h-2 rounded-full bg-black my-8" />

      <div className="flex justify-between mb-8 items-center md:flex-row flex-col">
        <div className="md:text-16 text-14 mb-2">
          <span className="text-14">
            Designed and Developed by ®{" "}
            <Link
              to="https://mehran-r.ir"
              target="_blank"
              className="font-semibold">
              Mehran Rezaei
            </Link>
          </span>
        </div>
        {/* links */}
        <ul className="flex gap-4  items-center ">
          {socialMedias.map((item, index) => {
            return (
              <li className="">
                <NavLink to={item.link}>
                  {
                    <item.icon className="size-10 bg-dark-blue text-white rounded-full p-2" />
                  }
                </NavLink>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default Footer;
