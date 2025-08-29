import React, { useState } from "react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/footer";
import { useRouter } from "next/router";
import { Api } from "@/services/service";
import { useTranslation } from 'react-i18next';
import { IoEyeOffOutline, IoEyeOutline } from "react-icons/io5";
export default function ForgetPass(props) {
  const router = useRouter();
  const { t } = useTranslation();
  const [eye, seteye] = useState(false);
  const [eye2, seteye2] = useState(false);
  const [showEmail, setShowEmail] = useState(true);
  const [showOtp, setShowOtp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [token, setToken] = useState();

  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const sendOtp = () => {
    if (email === "") {
      props.toaster({ type: "error", message: "Email is required" });
      return;
    }

    const data = {
      email: email,
    };
    console.log(data);
    props.loader(true);
    Api("post", "sendOTPForforgetpass", data, router).then(
      (res) => {
        console.log("res================>", res);
        props.loader(false);

        if (res?.status) {
          setShowEmail(false);
          setShowOtp(true);
          setShowPassword(false);
          setToken(res?.data?.token);
          props.toaster({ type: "success", message: res?.data?.message });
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
  const verifyOtp = () => {
    if (otp === "") {
      props.toaster({ type: "error", message: "Otp is required" });
      return;
    }

    const data = {
      otp,
      token,
    };

    console.log(data);
    props.loader(true);
    Api("post", "verifyOTP", data, router).then(
      (res) => {
        console.log("res================>", res);
        props.loader(false);

        if (res?.status) {
          setShowEmail(false);
          setShowOtp(false);
          setShowPassword(true);
          setToken(res?.data?.token);
          props.toaster({ type: "success", message: res?.data?.message });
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
  const Submit = () => {
    if (confirmPassword !== password) {
      props.toaster({
        type: "error",
        message: "Your password is not matched with confirm password",
      });
      return;
    }

    if (password === "") {
      props.toaster({ type: "error", message: "New Password is required" });
      return;
    }
    if (confirmPassword === "") {
      props.toaster({ type: "error", message: "Confirm Password is required" });
      return;
    }

    const data = {
      password,
      token,
    };
    Api("post", "changePassword", data, router).then(
      (res) => {
        console.log("res================>", res);
        props.loader(false);

        if (res?.status) {
          setShowEmail(true);
          setShowOtp(false);
          setShowPassword(false);
          router.push("/sign-in");
          props.toaster({ type: "success", message: res?.data?.message });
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
        className="  w-full  mb-[100px] flex md:justify-center md:items-center items-center justify-center bg-no-repeat  mt-[-4px] "
        style={{
          backgroundImage: `url("/wave2.png")`,
          backgroundSize: "100% 100%",
          // backgroundPosition: "center",
        }}
      >
        <div className="md:flex md:max-w-7xl mx-auto w-full my-[130px]">
          <div className="md:w-full w-[90%] bg-[#FFC909] flex md:flex-row flex-col items-center mt-[-50px] md:mt-[0px] self-center p-[20px] rounded-[20px] ml-[20px]">
            <div className="md:w-[50%] w-[100%] md:px-[40px]">
              <p className="text-[#710A85] text-[30px] font-bold font-['Righteous']">
                {t('Hello,')}
              </p>
              <p className="text-[#710A85] text-[36px] font-bold font-['Righteous']">
                {t('Forgot Password. ?')}
              </p>
              {showEmail && (
                <div className="mt-[20px] md:mr-[40px]">
                  <p className="text-[#710A85] text-[16px] font-bold">
                    {t('Enter Your Email.')}
                  </p>
                  <input
                    className=" bg-transparent w-full outline-none border-[#710A85] border-[1px] py-[10px] rounded-[10px] text-[#710A85] px-[10px]"
                    value={email}
                    onChange={(text) => {
                      setEmail(text.target.value);
                    }}
                  ></input>
                </div>
              )}
              {showOtp && (
                <div className="mt-[20px] md:pr-[40px]">
                  <p className="text-[#710A85] text-[16px] font-bold">
                    {t('Enter Otp')}
                  </p>
                  <input
                    className=" bg-transparent w-full outline-none border-[#710A85] border-[1px] py-[10px] rounded-[10px] text-[#710A85] px-[10px]"
                    value={otp}
                    onChange={(text) => {
                      setOtp(text.target.value);
                    }}
                  ></input>
                </div>
              )}
              {showPassword && (
                <div>
                  <p className="text-[#710A85] text-[16px] font-bold">
                    {t('Enter Your Password.')}
                  </p>
                  <div className="flex flex-row border-[#710A85] border-[1px] rounded-[10px]">
                    <input
                      className=" bg-[#FFC909] w-full outline-none  py-[10px] text-[#710A85] px-[10px] rounded-[10px]"
                      type={eye ? "text" : "password"}
                      value={password}
                      onChange={(text) => {
                        setPassword(text.target.value);
                      }}
                    ></input>
                    <div
                      className="flex px-[10px]"
                      onClick={() => seteye(!eye)}
                    >
                      {eye ? (
                        <IoEyeOutline className="h-[30px] w-[30px] text-[#710A85] self-center" />
                      ) : (
                        <IoEyeOffOutline className="h-[30px] w-[30px] text-[#710A85] self-center" />
                      )}
                    </div>
                  </div>
                </div>
              )}
              {showPassword && (
                <div>
                  <p className="text-[#710A85] text-[16px] font-bold">
                    {t('Enter Your Re-confirmed Password')}
                  </p>
                  <div className="flex flex-row border-[#710A85] border-[1px] rounded-[10px]">
                    <input
                      className=" bg-[#FFC909] w-full outline-none  py-[10px] text-[#710A85] px-[10px] rounded-[10px]"
                      type={eye2 ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(text) => {
                        setConfirmPassword(text.target.value);
                      }}
                    ></input>
                    <div
                      className="flex px-[10px]"
                      onClick={() => seteye2(!eye)}
                    >
                      {eye2 ? (
                        <IoEyeOutline className="h-[30px] w-[30px] text-[#710A85] self-center" />
                      ) : (
                        <IoEyeOffOutline className="h-[30px] w-[30px] text-[#710A85] self-center" />
                      )}
                    </div>
                  </div>
                </div>
              )}
              {showEmail &&
                <div className="flex">
                  <button className="bg-[#710A85] text-white md:py-2 py-3 md:px-5 px-5 rounded-lg flex items-center space-x-4 md:my-[15px] my-[20px] md:hover:scale-[110%] md:duration-[500ms]" onClick={sendOtp}>
                    <div className="mx-1 text-white text-base  font-bold md:hover:text-[#FFC909]">
                      {t('Send OTP')}
                    </div>
                  </button>
                </div>}
              {showOtp &&
                <div className="flex">
                  <button className="bg-[#710A85] text-white md:py-2 py-3 md:px-5 px-5 rounded-lg flex items-center space-x-4 md:my-[15px] my-[20px] md:hover:scale-[110%] md:duration-[500ms]" onClick={verifyOtp}>
                    <div className="mx-1 text-white text-base  font-bold md:hover:text-[#FFC909]">
                      {t('Verify')}
                    </div>
                  </button>
                </div>}
              {showPassword &&
                <div className="flex">
                  <button className="bg-[#710A85] text-white md:py-2 py-3 md:px-5 px-5 rounded-lg flex items-center space-x-4 md:my-[15px] my-[20px] md:hover:scale-[110%] md:duration-[500ms]" onClick={Submit}>
                    <div className="mx-1 text-white text-base  font-bold md:hover:text-[#FFC909]">
                      {t('Submit')}
                    </div>
                  </button>
                </div>}
            </div>
            <div className="w-[50%]">
              <img src="/pass.png" className="hover:scale-[0.98] hover:rotate-3 transition duration-300" />
            </div>
          </div>
        </div>
      </div>
      {/* <Footer /> */}
    </div>
  );
}
