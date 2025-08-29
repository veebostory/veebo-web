// import "@/styles/globals.css";

// export default function App({ Component, pageProps }) {
//   return <Component {...pageProps} />;
// }
/* eslint-disable @next/next/no-document-import-in-page */
/* eslint-disable @next/next/no-page-custom-font */
/* eslint-disable react-hooks/exhaustive-deps */
import "../styles/globals.css";
import Layout from "@/Components/Layout";
import Toaster from "@/Components/toaster";
import Loader from "@/Components/loader";
import { useEffect, useState, createContext } from "react";
import { useRouter } from "next/router";
import dynamic from "next/dynamic";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
export const Context = createContext();
export const userContext = createContext();
export const serviceContext = createContext();
export const storyContext = createContext();
export const languageContext = createContext();
import { appWithI18Next } from "ni18n";
import { ni18nConfig } from "../ni18n.config";
import CountryLanguage from "@ladjs/country-language";
import { useTranslation } from "react-i18next";
import getip from "@/services/myip";

function App({ Component, pageProps }) {
  const [initial, setInitial] = useState({});
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState({});
  const [story, setstory] = useState({});
  const [globallang, setgloballang] = useState('en');
  const [pageURL, setPageURL] = useState("");
  const [isNativeShare, setNativeShare] = useState(false);
  const [serviceDetails, setServiceDetails] = useState({});
  const [toasts, setToast] = useState({
    type: "",
    message: "",
    id: new Date().getTime()
  });
  const router = useRouter();
  const { i18n } = useTranslation();

  useEffect(() => {
    setOpen(open);
  }, [open]);

  useEffect(() => {
    setToast(toasts);
    if (!!toasts.message) {
      setTimeout(() => {
        setToast({ type: "", message: "", id: new Date().getTime() });
      }, 5000);
    }
  }, [toasts]);

  useEffect(() => {
    getUserDetail();
  }, []);

  const getUserDetail = async () => {
    const user = localStorage.getItem("userDetail");
    console.log("drfdtftfyfgyhftgytgfygf", user);
    if (user) {
      setUser(JSON.parse(user));
      // router.push("/");
    }
    // else {
    //   if (router.route !== "/login" && router.route !== "/signup") {
    //     router.push("/login");
    //   }
    // }
    const myip = await getip();
    console.log("myip==============>", myip);
    CountryLanguage.getCountryLanguages(
      myip.country,
      async function (err, languages) {
        if (err) {
          console.log(err);
        } else {
          console.log("language-------------------------->", languages);
          let l = {}
          if (languages.length > 0) {
            const supportedLngs = ["en", "es", "de", "el", "fr"];
            l = languages.find((f) => supportedLngs.includes(f.iso639_1));
            console.log("l-------------------------->", l);
            if (l?.iso639_1) localStorage.setItem("LANGUAGE", l.iso639_1);
          }
          const iplang = localStorage.getItem("LANGUAGE");
          console.log("iplang", iplang);
          if (iplang) {
            i18n.changeLanguage(iplang);
            setgloballang(iplang)
          } else {
            if (l?.iso639_1) {
              i18n.changeLanguage(l.iso639_1);
              setgloballang(l.iso639_1)
            }

          }
          // languages.forEach(function (languageCodes) {
          //   console.log(languageCodes.iso639_1);
          // });
        }
      }
    );
  };

  return (
    <languageContext.Provider value={[globallang, setgloballang]}>
      <storyContext.Provider value={[story, setstory]}>
        <userContext.Provider value={[user, setUser]}>
          <Context.Provider value={[initial, setInitial]}>
            <serviceContext.Provider value={[serviceDetails, setServiceDetails]}>
              <ToastContainer containerId={new Date().getTime()} />
              {/* <Loader open={open} /> */}

              {/* <div className="fixed right-5 top-20 min-w-max z-50">
            {!!toast.message && (
              <Toaster type={toast.type} message={toast.message} />
            )}
          </div> */}

              <Layout loader={setOpen} toaster={(t) => toast(t.message)} open={open}>

                {/* <Loader open={open} /> */}
                {/* <div className="fixed right-5 top-20 min-w-max">
              {!!toast.message && (
                <Toaster type={toast.type} message={toast.message} />
              )}
            </div> */}
                {/* <Home /> */}
                <Component
                  {...pageProps}
                  loader={setOpen}
                  open={open}
                  toaster={(t) => toast(t.message)}
                  organization={initial}
                  user={user}
                />
              </Layout>
            </serviceContext.Provider>
          </Context.Provider>
        </userContext.Provider>
      </storyContext.Provider>
    </languageContext.Provider>
  );
}
// export default App;
export default appWithI18Next(App, ni18nConfig);
