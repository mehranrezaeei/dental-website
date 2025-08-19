import { RouterProvider } from "react-router-dom";
import router from "./router";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";
import { ToastContainer } from "react-toastify";

function App() {
  const { i18n } = useTranslation();

  useEffect(() => {
    const dir = i18n.dir(i18n.language);
    document.documentElement.setAttribute("dir", dir);
  }, [i18n.language]);

  return (
    <>
      <RouterProvider router={router} />
      <ToastContainer />
    </>
  );
}

export default App;
