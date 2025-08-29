import React, { useContext, useEffect, useState } from "react";
import Link from "next/link";
// import { useState } from "react";
import { useRouter } from "next/router";
// import { TiArrowSortedDown, TiArrowSortedUp } from "react-icons/ti";
// import { Api } from "@/services/service";
// import { userContext } from "@/pages/_app";
// import { RiMailFill } from 'react-icons/ri'
// import { FaPhoneAlt } from 'react-icons/fa'
import Image from "next/image";
import { languageContext, userContext } from "@/pages/_app";
import { RxCross2 } from "react-icons/rx";
import { useTranslation } from "react-i18next";
import { useSyncLanguage } from "ni18n";
import { TiArrowSortedDown, TiArrowSortedUp } from "react-icons/ti";
// import useGeoLocation from "react-ipgeolocation";
// import i18next from 'i18next';
// import i18n from 'i18next';
// import { i18n } from "next-i18next";
// import { i18n } from "@/next-i18next.config";

const Navbar = (props) => {
  const [viewPopup, setviewPopup] = useState(false);
  // const [pop, setpop] = useState(false);
  const [user, setUser] = useContext(userContext);
  const router = useRouter();
  const [navbar, setNavbar] = useState(false);
  const [showSub, setShowSub] = useState("");
  const [services, setServices] = useState([]);
  const [title, setTitle] = useState("HOME");
  const [logInButoon, setLogInButton] = useState("");
  const [person, setperson] = useState(false);
  const { i18n } = useTranslation();
  const { t } = useTranslation();
  const [lang, setLang] = useState(null);
  const [showHover, setShowHover] = useState(true);
  const [globallang, setgloballang] = useContext(languageContext);
  // const location = useGeoLocation();
  // console.log(location.country);

  useSyncLanguage(lang);
  console.log(lang);

  function handleClick(idx) {
    try {
      setLang(idx);
      // setShow(false);
      const language = idx || "en";
      console.log(language);
      i18n.changeLanguage(language);
      // document.documentElement.lang = language;
      setgloballang(language);
      localStorage.setItem("LANGUAGE", language);
    } catch (err) {
      console.log(err.message);
    }
  }
  useEffect(() => {
    // const iplang = localStorage.getItem("LANGUAGE");
    // console.log('iplang',iplang)
    if (globallang) {
      setLang(globallang);
      console.log("globallang", globallang);
    }
  }, [globallang]);

  // useEffect(() => {

  //   const lan = i18n.language;
  //   console.log("lang=================>", lan);
  //   if (lan) {
  //     setLang(lan);
  //   }
  // }, [i18n]);

  // useEffect(() => {
  //   try {
  //     const lang = window?.localStorage.getItem("LANGUAGE");
  //     if (lang && lang.length > 0) {
  //       const id = findId(lang);
  //       if (id > -1) {
  //         setLang(id);
  //         document.documentElement.lang = lists[id].id;
  //       }
  //     } else {
  //       const id = findId(defaultLanguage);
  //       if (id > -1) {
  //         setLang(id);
  //         document.documentElement.lang = lists[id].id;
  //       }
  //     }
  //   } catch (err) {
  //     console.log(err.message);
  //   }
  // }, []);

  const changeLanguage = (lng) => {
    console.log(lng);
    // i18n.changeLanguage(lng);
    // i18n.changeLanguage

    // router.push(router.pathname, router.asPath, { locale: lng });
  };

  //  useEffect(() => {
  //   getUserDetail();
  // }, []);

  // const getUserDetail = () => {
  //   const user = localStorage.getItem("userDetail");
  //   console.log("drfdtftfyfgyhftgytgfygf", user);
  //   if (user) {

  //   } else {

  //   }
  // };
  console.log("navberuser==>", user);
  const logout = () => {
    router.push(`/`);
    localStorage.removeItem("userDetail");
    localStorage.removeItem("token");
    setUser("");
  };
  console.log("lang", lang);

  // useEffect(() => {
  //   if (user?.token) {
  //     setperson(true)
  //   } else {
  //     setperson(false)
  //   }
  // }, [user]);
  // useEffect(() => {
  //   if (user?.token) {
  //     setLogInButton("LOG OUT");
  //   } else {
  //     setLogInButton("LOG IN");
  //   }
  // }, [user]);

  // const loginHandler = () => {
  //   setNavbar(!navbar);
  //   if (user?.token) {
  //     localStorage.removeItem("user");
  //     localStorage.removeItem("token");
  //     setUser({});
  //     props.toaster({ type: "success", message: "Logout Successful" });
  //     console.log('out')
  //     router.replace("/");
  //   } else {
  //     router.replace("/auth/login");
  //   }
  // };

  // const getServices = () => {
  //   props.loader(true);
  //   Api("get", `service/allservices`, "", router).then(
  //     (res) => {
  //       // console.log("res================>", res);
  //       props.loader(false);

  //       if (res?.status) {
  //         const service = [];
  //         res?.data?.services.forEach((element) => {
  //           service.push({
  //             href: `/services/${element.value}?label=${element?.label}&value=${element?.value} `,
  //             title: element.label,
  //           });
  //         });
  //         setServices(service);
  //         // console.log(service);
  //       } else {
  //         console.log(res?.data?.message);
  //         props.toaster({ type: "error", message: res?.data?.message });
  //       }
  //     },
  //     (err) => {
  //       props.loader(false);
  //       console.log(err);
  //       props.toaster({ type: "error", message: err?.data?.message });
  //       props.toaster({ type: "error", message: err?.message });
  //     }
  //   );
  // };

  const menuItems = [
    {
      href: "/",
      title: "Home",
      sub: false,
    },
    {
      href: "/aboutus",
      title: "About us",
      sub: false,
    },
    {
      href: "/write",
      title: "Write",
      sub: false,
    },
    {
      href: "/read",
      title: "Read",
      sub: false,
    },
    {
      href: "/pricing",
      title: "Pricing",
      sub: false,
    },
    {
      href: "/library",
      title: "My Library",
      sub: true,
    },

    // {
    //   href: "#ourProduct",
    //   title: "Careers",
    //   sub: false,
    // },
    // {
    //   href: "#about",
    //   title: "Presence Across India",
    //   sub: false,
    // },
  ];

  return (
    <nav
      className={`flex justify-center  md:h-28 min-h-max ${navbar ? "h-auto" : "h-20"
        }  bg-[#9C29B2] w-full z-50 md:p-0 p-3`}
    >
      <div className="flex md:max-w-7xl mx-auto w-full justify-center items-center ">
        <div className="container items-center md:justify-center justify-between w-full grid md:grid-cols-12">
          <div className="flex justify-left items-center col-span-2">
            <div className={`flex justify-left items-center `}>
              <img
                className=" md:h-[130px] h-[80px] object-contain cursor-pointer"
                src="/Logo3.png"
                onClick={() => router.push("/")}
              />
            </div>
          </div>

          <div className="md:hidden flex md:order-2 col-span-5 justify-end">
            <button
              onClick={() => {
                setNavbar(!navbar);
                console.log("dsgjkj");
              }}
              data-collapse-toggle="navbar-sticky"
              type="button"
              className="inline-flex self-end items-center p-2 text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 "
              aria-controls="navbar-sticky"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className="w-6 h-6"
                aria-hidden="true"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                  clipRule="evenodd"
                ></path>
              </svg>
            </button>
          </div>

          <div className=" justify-between  w-full  md:col-span-7 col-span-7 flex">
            <div
              className={`flex-1 justify-self-center w-full md:block pb-0 md:mt-0 ${navbar ? "block" : "hidden"
                }`}
            >
              <ul className="flex md:items-center justify-center mx-auto flex-col p-2 mt-1 md:h-20 rounded-lg bg-custom-theme  md:flex-row md:space-x-12 md:mt-0 md:text-sm md:font-medium md:border-0  md:pl-0 pl-3 ">
                {menuItems.map((menu, i) => (
                  <li key={i} className={`${!menu.sub ? 'block' : 'hidden'}`}>
                    <div className="flex">
                      <div className="group ">
                        <div className="md:h-16 h-10 flex items-center">
                          <div
                            onClick={() => {
                              router.push(menu.href);
                              setNavbar(!navbar);
                              setTitle(menu.title);
                            }}
                            className="block md:text-lg  font-normal text-sm py-1  justify-self  pl-0  text-white  md:text-center cursor-pointer	 md:hover:scale-[105%] md:duration-[500ms] md:hover:text-[#FFC909] font-Copperplate"
                            aria-current="page"
                          >
                            {/* {menu.title} */}
                            {t(menu.title)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
                {/* {user?.token && (
                  <li className="md:hidden">
                    <div className=" h-10 flex items-center">
                      <div
                        onClick={() => {
                          router.push("/library");
                          setNavbar(!navbar);
                        }}
                        className="block md:text-lg font-nunito font-normal text-sm py-1  justify-self  pl-0  text-white  md:text-center cursor-pointer	"
                        aria-current="page"
                      >
                        {t("Profile")}
                      </div>
                    </div>
                  </li>
                )} */}
                {user?.token && <li className="md:hidden">
                  <div className="flex">
                    <div className="group ">
                      <div className="md:h-16 h-10 flex items-center">
                        <div
                          onClick={() => {
                            router.push('library');
                            setNavbar(!navbar);
                            setTitle('/library');
                          }}
                          className="block md:text-lg  font-normal text-sm py-1  justify-self  pl-0  text-white  md:text-center cursor-pointer	 md:hover:scale-[105%] md:duration-[500ms] md:hover:text-[#FFC909] font-Copperplate"
                          aria-current="page"
                        >
                          {/* {menu.title} */}
                          {t('My Library')}
                        </div>
                      </div>
                    </div>
                  </div>
                </li>}
                {user?.token ? (
                  <li className="md:hidden">
                    <button
                      className="bg-amber-500 text-white md:py-3 py-3 md:px-10 px-5 rounded-lg flex items-center space-x-4 "
                      onClick={() => {
                        logout(), setNavbar(!navbar);
                      }}
                    >
                      <div className="mx-1 text-black text-base -mr-2 ">
                        {/* Sign Out */}
                        {t("Sign Out")}
                      </div>
                      <Image
                        src="/lock.png"
                        className="cursor-pointer"
                        width={20}
                        height={10}
                      />
                    </button>
                  </li>
                ) : (
                  <>
                    <li className="md:hidden">
                      <button
                        className="bg-amber-500 text-white md:py-3 py-3 md:px-10 px-5 rounded-lg flex items-center space-x-4 "
                        onClick={() => {
                          router.push("sign-in"), setNavbar(!navbar);
                        }}
                      >
                        <div className="mx-1 text-black text-base -mr-2 ">
                          {/* Sign In */}
                          {t("Sign In")}
                        </div>
                        <Image
                          src="/lock.png"
                          className="cursor-pointer"
                          width={20}
                          height={10}
                        />
                      </button>
                    </li>

                  </>
                )}
                {/* <li className="md:hidden">
                  <div
                    className="bg-amber-500 text-black md:py-3 py-3 md:px-10 px-5 rounded-lg flex items-center space-x-4 w-[120px] mt-[10px]"
                    // onClick={() => {
                    //   logout(), setNavbar(!navbar);
                    // }}
                  >
                    <select
                      className="bg-transparent  space-x-4 outline-none w-full "
                      style={{ backgroundColor: "#f59e0b" }}
                      onChange={(e) => handleClick(e.target.value)}
                    >
                      <option value={"en"}>English</option>
                      <option value={"es"}>Spanish</option>
                      <option value={"de"}>German</option>
                      <option value={"el"}>Greek</option>
                      <option value={"fr"}>French</option>
                    </select>
                  </div>
                </li> */}
              </ul>
            </div>
          </div>
          <div className="col-span-3 flex md:justify-end md:gap-5 md:ml-0 ml-3 relative">
            {user?.token ? (
              <div
                className="bg-[#FFC909] text-white  h-[40px] w-[40px] rounded-full  items-center justify-center md:justify-self-end cursor-pointer md:flex hidden relative group"
                // onClick={() => router.push("library")}
                onClick={() => { setShowHover(true) }}
              >
                <p className="font-bold text-black text-center capitalize">
                  {user?.username && user?.username[0]}
                </p>
                {showHover && (
                  // <div>
                  <div
                    className={` lg:absolute top-4 right-0 lg:min-w-[250px] group-hover:text-black   hidden group-hover:lg:block hover:lg:block md:z-40`}
                  >
                    <div className="bg-white  lg:shadow-inner z-10 rounded-md lg:mt-8 shadow-inner">
                      {/* border-2 border-[#6C55F9] */}
                      <TiArrowSortedUp
                        className={`group-hover:lg:block lg:hidden h-5 w-5 text-white  absolute top-5 right-0`}
                      />
                      <ul>
                        <li className="px-5 py-2 shadow-inner feature1 border-b-2 border-black">
                          <Link
                            href={"/profile"}
                            onClick={() => {
                              // setNavbar(!navbar);
                              setShowHover(false);

                              // setTimeout(() => {
                              //   setShowHover(true);
                              // }, 1000);
                            }}
                            className="block font-Copperplate px-5  py-1  pl-0  text-black    text-left   "
                            // text-lg font-semibold hover:font-bold md:text-md
                            aria-current="page"
                          >
                            {t("Profile")}
                          </Link>
                        </li>

                        <li className="px-5 py-2 shadow-inner feature1 border-b-2 border-black">
                          <Link
                            href={"/library"}
                            onClick={() => {
                              // setNavbar(!navbar);
                              setShowHover(false);

                              // setTimeout(() => {
                              //   setShowHover(true);
                              // }, 1000);
                            }}
                            className="block font-Copperplate px-5  py-1  pl-0  text-black    text-left   "
                            // text-lg font-semibold hover:font-bold md:text-md
                            aria-current="page"
                          >
                            {t("My Library")}
                          </Link>
                        </li>

                        <li className="px-5 shadow-inner feature1  py-2">
                          <Link
                            href={""}
                            onClick={() => {
                              // setNavbar(!navbar);
                              setShowHover(false);
                              setviewPopup(true)

                              // setTimeout(() => {
                              //   setShowHover(true);
                              // }, 1000);
                            }}
                            className="block font-Copperplate px-5  py-1  pl-0  text-black    text-left   "
                            // text-lg font-semibold hover:font-bold md:text-md
                            aria-current="page"
                          >
                            {t("Sign Out")}
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                  // </div>
                )}
              </div>
            ) : (
              <div></div>
            )}
            {user?.token && navbar ? (
              <div
                className="bg-[#FFC909] text-white mr-5  h-[40px] w-[40px] rounded-full  items-center justify-center md:justify-self-end cursor-pointer md:hidden flex"
                onClick={() => { router.push("profile"), setNavbar(!navbar) }}
              // onClick={() => setpop(true)}
              >
                <p className="font-bold text-black text-center capitalize">
                  {user?.username && user?.username[0]}
                </p>
              </div>
            ) : (
              <div></div>
            )}

            <div className="md:flex hidden  border-[#FFC909] border-[2px] text-white md:py-[6px] py-3 md:px-3 px-5 rounded-lg items-center md:justify-self-center ">
              <select
                className="bg-transparent  space-x-4 outline-none w-full "
                style={{ backgroundColor: "#9C29B2" }}
                value={lang}
                onChange={(e) => handleClick(e.target.value)}
              >
                <option value={"en"}>English</option>
                <option value={"es"}>Spanish</option>
                <option value={"de"}>German</option>
                <option value={"el"}>Greek</option>
                <option value={"fr"}>French</option>
              </select>
            </div>
            {navbar && (
              <div className="md:hidden flex  border-[#FFC909] border-[2px] text-white md:py-[6px] py-3 md:px-3 px-5 rounded-lg items-center md:justify-self-center ">
                <select
                  className="bg-transparent  space-x-4 outline-none w-full "
                  style={{ backgroundColor: "#9C29B2" }}
                  value={lang}
                  onChange={(e) => handleClick(e.target.value)}
                >
                  <option value={"en"}>English</option>
                  <option value={"es"}>Spanish</option>
                  <option value={"de"}>German</option>
                  <option value={"el"}>Greek</option>
                  <option value={"fr"}>French</option>
                </select>
              </div>
            )}
            {user?.token ? (
              // <div
              //   className="   md:flex hidden md:justify-self-center "
              //   onClick={() => setviewPopup(true)}
              // >
              //   <button className="bg-[#FFC909] text-white md:py-2 py-3 md:px-1 px-2 rounded-lg flex items-center space-x-4 md:justify-self-end">
              //     <div className="mx-1 text-black text-base -mr-2 ">
              //       {t("Sign Out")}
              //     </div>
              //     <Image
              //       src="/lock.png"
              //       className="cursor-pointer"
              //       width={20}
              //       height={10}
              //     />
              //   </button>
              // </div>
              null
            ) : (
              <div
                className=" md:justify-self-center   md:flex hidden"
                onClick={() => router.push("sign-in")}
              >
                <button className="bg-[#FFC909] text-white md:py-2 py-3 md:px-1 px-2 rounded-lg flex items-centers space-x-4 md:justify-self-end">
                  <div className="mx-1 text-black text-base -mr-2 ">
                    {/* Sign in */}
                    {t("Sign In")}
                  </div>
                  <Image
                    src="/lock.png"
                    className="cursor-pointer self-center"
                    width={20}
                    height={10}
                  />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      {viewPopup && (
        <div className="fixed top-0 left-0 w-screen h-screen bg-black/30 flex justify-center items-center z-50">
          <div className=" relative w-[300px] md:w-[550px] h-auto  bg-white rounded-md m-auto border-[#710A85] border-[4px]">
            <div
              className=" absolute top-2 right-2  rounded-full  text-white w-12 h-12 cursor-pointer bg-[#710A85] flex justify-center items-center"
              onClick={() => setviewPopup(false)}
            >
              <RxCross2 className="h-7 w-7 font-semibold " />
            </div>

            <div className="flex justify-center flex-col items-center py-[60px] px-[30px]">
              <div className=" w-full mb-[10px] text-xl font-medium text-center  text-[#710A85]">
                <p className="md:text-[54px] leading-[70px]">
                  {/* Do you want to Signout ? */}
                  {t("Do you want to Signout ?")}
                </p>
              </div>

              <div className="flex">
                <button
                  className="h-[50px] w-[130px] bg-[#FFC909] p-2 rounded-[10px] text-black font-medium text-[18px]  text-center mx-[10px] border-[#FFE7C0] border-[2px]"
                  onClick={() => {
                    setviewPopup(false);
                    logout();
                  }}
                >
                  {/* Yes */}
                  {t("Yes")}
                </button>
                <button
                  className="h-[50px] w-[130px] bg-[red] p-2 rounded-[10px] text-white font-medium text-[18px]  text-center mx-[10px] border-[#FFE7C0] border-[2px]"
                  onClick={() => {
                    setviewPopup(false);
                  }}
                >
                  {/* No */}
                  {t("No")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
