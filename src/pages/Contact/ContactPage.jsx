import React, { useState } from "react";
import IconChatDot from "src/assets/Icon/IconChatDot";
import IconClock from "src/assets/Icon/IconClock";
import IconMail from "src/assets/Icon/IconMail";
import IconPhone from "src/assets/Icon/IconPhone";
import InfoCard from "src/components/InfoCard";
import FaqSection from "../Home/Sections/FaqSection";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

const ContactPage = () => {
  const { t } = useTranslation();
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");
  const [appoitmentTime, setAppoitmentTime] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const dates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return d;
  });

  const formatedDates = dates.map((item) =>
    item.toLocaleDateString("fa-IR", {
      weekday: "long",
      day: "numeric",
      month: "long",
    })
  );

  const reservingHandler = (e) => {
    e.preventDefault();

    // Validation
    if (!fname || !lname || !email || !number || !appoitmentTime) {
      setError("لطفا همه فیلدها را پر کنید.");
      return;
    }

    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      setError("ایمیل معتبر نیست.");
      return;
    }

    const phoneRegex = /^[0-9]+$/;
    if (!phoneRegex.test(number)) {
      setError("شماره تلفن باید فقط شامل عدد باشد.");
      return;
    }

    setError("");

    // ذخیره در localStorage
    const appointment = {
      fname,
      lname,
      email,
      number,
      appoitmentTime,
      description,
    };

    // اگر چندتا رزرو باشه، آرایه ذخیره کنیم
    const existing = JSON.parse(localStorage.getItem("appointments")) || [];
    existing.push(appointment);
    localStorage.setItem("appointments", JSON.stringify(existing));

    toast.success("نوبت با موفقیت ثبت شد ✅", {
      position: "top-center",
    });

    // پاک کردن فرم
    setFname("");
    setLname("");
    setEmail("");
    setNumber("");
    setAppoitmentTime("");
    setDescription("");
  };

  return (
    <div>
      <div className="container mt-[7.5rem] flex flex-col">
        {/* Head */}
        <div className="flex flex-col items-center md:text-center gap-4">
          <h2 className="md:text-64 text-42 font-bold">
            {t("contactPageTitle")}
          </h2>
          <p className="text-18 font-light text-center">
            {t("contactPageDescription")}
          </p>
        </div>

        {/* Body */}
        <div className="flex gap-6 justify-between mt-20 md:container w-full md:flex-row flex-col">
          {/* Info */}
          <div className="flex flex-col gap-6 flex-[2] md:order-1 order-2">
            {/* Map */}
            <div className="border-2 border-mid-blue rounded-xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d47918.557315270446!2d55.25878817806643!3d25.235443854492683!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sdental%20clinic%20usa!5e0!3m2!1sen!2s!4v1732693207609!5m2!1sen!2s"
                style={{ border: 0 }}
                className="rounded-xl max-w-full w-full h-[300px]"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"></iframe>
            </div>

            <InfoCard
              title="Office Timings"
              description={`Monday - Saturday (9:00am to 5pm) Sunday (Closed)`}>
              <IconClock className="size-7 text-white " />
            </InfoCard>

            <InfoCard title="Email Address" description={`Smile0110@gmail.com`}>
              <IconMail className="size-7 text-white " />
            </InfoCard>

            <InfoCard title="Phone Number" description={`0900-784601`}>
              <IconPhone className="size-7 text-white " />
            </InfoCard>

            <InfoCard title="Live chat" description={`+1-2064512559`}>
              <IconChatDot className="size-7 text-white " />
            </InfoCard>
          </div>

          {/* Form */}
          <form
            onSubmit={reservingHandler}
            className="flex flex-col gap-6 border-2 border-mid-blue rounded-xl flex-[3] max-w-full px-6 py-8  md:order-2 order-1">
            {/* Errors */}
            {error && (
              <div className="text-red-500 text-sm text-center">{error}</div>
            )}

            {/* First & Last name */}
            <div className="flex gap-5">
              <div className="flex flex-col flex-1 gap-2">
                <label>{t("firstname")}</label>
                <input
                  type="text"
                  value={fname}
                  onChange={(e) => setFname(e.target.value)}
                  placeholder="First name"
                  className="w-full border rounded-md h-12 p-2"
                />
              </div>

              <div className="flex flex-col flex-1 gap-2">
                <label>{t("lastname")}</label>
                <input
                  type="text"
                  value={lname}
                  onChange={(e) => setLname(e.target.value)}
                  placeholder="Last name"
                  className="w-full border rounded-md h-12 p-2"
                />
              </div>
            </div>

            {/* Email */}
            <div className="flex flex-col w-full gap-2">
              <label htmlFor="email">{t("email")}</label>
              <input
                type="text"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full border rounded-md h-12 p-2"
              />
            </div>

            {/* Phone */}
            <div className="flex flex-col w-full gap-2">
              <label htmlFor="phone number">{t("phone number")}</label>
              <input
                type="text"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
                placeholder="0900..."
                className="w-full border rounded-md h-12 p-2"
              />
            </div>

            {/* Date */}
            <div className="flex flex-col w-full gap-2">
              <label htmlFor="dateSelect">{t("select date")}</label>
              <select
                id="dateSelect"
                className="w-full border rounded-md h-12 p-2"
                value={appoitmentTime}
                onChange={(e) => setAppoitmentTime(e.target.value)}>
                <option value="">یک تاریخ انتخاب کنید</option>
                {formatedDates.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* Message */}
            <div className="flex flex-col w-full gap-2">
              <label htmlFor="message">{t("message")}</label>
              <textarea
                id="message"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                className="w-full border rounded-md resize-none p-2"></textarea>
            </div>

            {/* Submit */}
            <div className="flex justify-center mt-auto">
              <button type="submit" className="btn bg-mid-blue w-fit">
                {t("book an appointment")}
              </button>
            </div>
          </form>
        </div>

        <FaqSection />
      </div>
    </div>
  );
};

export default ContactPage;
