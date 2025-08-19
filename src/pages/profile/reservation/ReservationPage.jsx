import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import IconClock from "src/assets/Icon/IconClock";

const ReservationPage = () => {
  const [data, setData] = useState([]);
  const { t } = useTranslation();

  useEffect(() => {
    const existingReservation =
      JSON.parse(localStorage.getItem("appointments")) || [];

    if (existingReservation.length) {
      setData(existingReservation);
    }
  }, [data]);

  const cancelReservationHandler = (reserve) => {
    const existingReservation =
      JSON.parse(localStorage.getItem("appointments")) || [];

    if (existingReservation.length) {
      const newItems = existingReservation.filter(
        (item) => item.appoitmentTime !== reserve
      );
      toast.success("نوبت شما با موفقیت لغو شد", {
        position: "top-center",
      });
      localStorage.setItem("appointments", JSON.stringify(newItems));
      setData(newItems);
    }
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className=" py-10 flex flex-col gap-10 container ">
        <h1 className="text-5xl capitalize text-mid-blue font-semibold flex items-center gap-2">
          {t("reservation")}
        </h1>

        <div className="flex flex-col gap-4">
          {data.map((item, index) => {
            return (
              <div className="p-4 border-mid-blue border shadow-sm bg-light-blue rounded-md flex flex-col gap-4">
                <div className="flex items-center justify-between font-semibold text-mid-blue">
                  <span>{`${item.fname} ${item.lname}`}</span>
                  <span>{item.email}</span>
                </div>
                <div className="flex items-center justify-between font-semibold">
                  <div className="flex items-center gap-2 ">
                    <IconClock className="size-6" />
                    <span className="capitalize">
                      {t("time")} : {item.appoitmentTime}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between font-semibold">
                  <p className="capitalize">
                    {t("description")}: <br />
                    {item.description}
                  </p>
                </div>
                <div className="flex items-center justify-between font-semibold">
                  <button
                    className="bg-red-500 py-2 px-4 rounded-md text-white shadow-sm capitalize"
                    onClick={() =>
                      cancelReservationHandler(item.appoitmentTime)
                    }>
                    {t("cancel reservation")}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ReservationPage;
