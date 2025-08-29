import React, { useContext, useState } from "react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/footer";
import { useRouter } from "next/router";
import { IoEyeOffOutline, IoEyeOutline } from "react-icons/io5";
import { checkForEmptyKeys } from "@/services/InputsNullChecker";
import { Api } from "@/services/service";
import { userContext } from "./_app";
import { useTranslation } from 'react-i18next';

export default function signIn(props) {
  const { t } = useTranslation();
  const router = useRouter();
  const [eye, seteye] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [userDetail, setUserDetail] = useState({
    username: "",
    password: "",
  });

  const [user, setUser] = useContext(userContext);

  const submit = (e) => {
    e.preventDefault()
    // let { anyEmptyInputs, errorString } = checkForEmptyKeys(userDetail);
    // if (anyEmptyInputs.length > 0) {
    //   setSubmitted(true);
    //   props.toaster({ type: "error", message: errorString });
    //   return;
    // }
    const data = {
      username: userDetail.username.toLowerCase(),
      password: userDetail.password,
    };
    props.loader(true);
    Api("post", "login", data, router).then(
      (res) => {
        console.log("res================>", res);
        props.loader(false);

        if (res?.status) {
          router.push(`/`);
          localStorage.setItem("userDetail", JSON.stringify(res.data));
          localStorage.setItem("token", res.data.token);
          setUser(res.data)
          setUserDetail({
            username: "",
            password: "",
          });
        } else {
          console.log(res?.data?.message);
          props.toaster({ type: "error", message: res?.data?.message });
        }
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.data?.message });
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };

  return (
    <div className="w-full bg-white">
      {/* <Navbar /> */}
      {/* <img src="/navnext.png" className="w-full md:mt-[-20px] mt-[-4px]" /> */}
      <div
        className="  w-full  mb-[100px] flex md:justify-center md:items-center items-center justify-center bg-no-repeat  mt-[-4px]"
        style={{
          backgroundImage: `url("/wave2.png")`,
          backgroundSize: "100% 100%",
          // backgroundPosition: "center",
        }}
      >
        <div className="md:flex md:max-w-7xl mx-auto w-full my-[130px] ">
          <div className="md:w-full w-[90%] bg-[#FFC909] flex md:flex-row flex-col items-center mt-[-50px] md:mt-[0px] self-center p-[20px] rounded-[20px] ml-[20px]">
            <form className="md:w-[50%] w-[100%] md:px-[40px]" autoComplete="off" onSubmit={submit}>
              <p className="text-[#710A85] text-[30px] font-bold font-['Righteous']">
                {t('Hello,')}
              </p>
              <p className="text-[#710A85] text-[36px] font-bold font-['Righteous']">
                {t('Welcome back')}
              </p>
              <p className="text-[#710A85] text-[20px] font-bold">{t('If you are not registered yet, please sign up first')}</p>
              <div className="mt-[20px] md:mr-[40px]">
                <p className="text-[#710A85] text-[16px] font-bold">
                  {t('Enter Your Email.')}
                </p>
                <input
                  className=" bg-[#FFC909] w-full outline-none border-[#710A85] border-[1px] py-[10px] rounded-[10px]  text-[#710A85] px-[10px]"
                  value={userDetail.username}
                  autoComplete="off"
                  onChange={(text) => {
                    setUserDetail({
                      ...userDetail,
                      username: text.target.value,
                    });
                  }}
                  required
                ></input>
                {submitted && userDetail.username === "" && (
                  <p className="text-red-700 mt-1">{t('Email is required')}</p>
                )}
              </div>
              <div className="mt-[20px] md:pr-[40px]">
                <p className="text-[#710A85] text-[16px] font-bold">
                  {t('Enter Your Password.')}
                </p>
                <div className="flex flex-row border-[#710A85] border-[1px] rounded-[10px]">
                  <input
                    className=" bg-[#FFC909] w-full outline-none  py-[10px] text-[#710A85] px-[10px] rounded-[10px]"
                    type={eye ? "text" : "password"}
                    value={userDetail.password}
                    autoComplete="off"
                    onChange={(text) => {
                      setUserDetail({
                        ...userDetail,
                        password: text.target.value,
                      });
                    }}
                    required
                  ></input>
                  <div className="flex px-[10px]" onClick={() => seteye(!eye)}>
                    {eye ? (
                      <IoEyeOutline className="h-[30px] w-[30px] text-[#710A85] self-center" />
                    ) : (
                      <IoEyeOffOutline className="h-[30px] w-[30px] text-[#710A85] self-center" />
                    )}
                  </div>
                </div>
                {submitted && userDetail.password === "" && (
                  <p className="text-red-700 mt-1">{t('Password is required')}</p>
                )}
                <p
                  className="text-[#710A85] text-[16px] font-bold text-end cursor-pointer"
                  onClick={() => router.push("forget-password")}
                >
                  {t('Forgot Password. ?')}
                </p>
              </div>
              <div className="flex">
                <button className="bg-[#710A85] text-white md:py-2 py-3 md:px-5 px-5 rounded-lg flex items-center space-x-4 md:my-[10px] my-[20px]  md:hover:scale-[110%] md:duration-[500ms]" type="submit">
                  <div className="mx-1 text-white text-base  font-bold md:hover:text-[#FFC909]">
                    {t('Log in')}
                  </div>
                </button>
                <div
                  className="bg-[#FFC909] text-white md:py-2 py-3 md:px-5 px-5 rounded-lg flex items-center space-x-4 md:my-[10px] my-[20px] mx-[20px] border-[#710A85] border-[3px] cursor-pointer  md:hover:scale-[110%] md:duration-[500ms]"
                  onClick={() => router.push("sign-up")}
                >
                  <div className="mx-1 text-[#710A85] text-base font-bold ">
                    {t('Sign up')}
                  </div>
                </div>
              </div>
            </form>
            <div className="w-[50%]">
              <img src="/signimg.png" className="hover:scale-[0.98] hover:rotate-3 transition duration-300" />
            </div>
          </div>
        </div>
      </div>
      {/* <Footer /> */}
    </div>
  );
}
