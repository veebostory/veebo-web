/* eslint-disable react-hooks/exhaustive-deps */
import Footer from "@/Components/footer";
import Header from "@/Components/header";
import { useRouter } from "next/router";
import { ToastContainer, toast } from 'react-toastify';

import { useEffect, useState, useContext } from "react";
import { userContext } from "../pages/_app";
// import Service from "@/components/Service";
// import Works from "@/components/Works";
// import Cleaning from "@/components/Cleaning";
import Navbar from "@/Components/Navbar";

// import constant from "./constant";

const Layout = ({ children, loader, toaster, constant, open }) => {
  // const [user, setUser] = useContext(userContext);
  const router = useRouter();

  const goToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  useEffect(() => {

    router.events.on("routeChangeComplete", () => {
      loader(false);
    });
    router.events.on("routeChangeStart", () => {
      loader(true);
    });
    loader(false);
  }, []);

  return (
    <>

      <ToastContainer />


      <div>

        <div className="  flex-col bg-white relative">
          {/* md:pt-28 pt-20 */}
          {/* mt-28 " style={{
          height: 'calc(99vh-112px)'
        }} */}
          <div className="!z-40 fixed w-full top-0">

            <Navbar
              loader={loader}
              toaster={toast}
            />
          </div>
          {/* <div className="z-0 fixed md:top-28 top-20 bottom-0 overflow-auto right-0 left-0  flex-1"> */}
          {open && <div className="h-screen w-screen fixed flex justify-center items-center backdrop-blur-sm z-50">
            <img src="/book1.gif" className=" absolute rounded-full h-60 w-60 object-contain" dir="rtl" />
          </div>}
          <main className={" h-full flex-1 md:pt-28 pt-20 "}>{children}</main>
          <Footer loader={loader} toaster={toast} />
          {/* </div> */}
        </div>

      </div>
    </>
  );
};

export default Layout;
