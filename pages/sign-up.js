import React, { useState } from "react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/footer";
import { useRouter } from "next/router";
import { IoEyeOffOutline, IoEyeOutline } from "react-icons/io5";
import { checkForEmptyKeys } from "@/services/InputsNullChecker";
import { Api } from "@/services/service";
import { useTranslation } from 'react-i18next';

export default function Signup(props) {
  const router = useRouter();
  const { t } = useTranslation();
  const [eye, seteye] = useState(false);
  const [eye2, seteye2] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [userDetail, setUserDetail] = useState({
    email: "",
    username: "",
    password: "",
    cnfpassword: "",
    type: "USER",
    isAgree: false,
    // educational_department: "",
    // school_name: "",
    user_type: ""
  });


  const submit = (e) => {
    e.preventDefault()

    // let { anyEmptyInputs } = checkForEmptyKeys(userDetail);
    // if (anyEmptyInputs.length > 0) {
    //   setSubmitted(true);
    //   return;
    // }
    if (userDetail.password != userDetail.cnfpassword) {
      props.toaster({ type: "error", message: "Password and Confirm Password are not same" });
      return;
    }
    props.loader(true);
    const data = {
      email: userDetail.email.toLowerCase(),
      username: userDetail.username,
      password: userDetail.cnfpassword,
      type: "USER",
      user_type: userDetail.user_type
    };
    Api("post", "register", data, router).then(
      (res) => {
        console.log("res================>", res);
        props.loader(false);

        if (res?.success) {
          router.push("/sign-in");
          props.toaster({ type: "success", message: 'You have been registered successfully. please log in.' });
          setUserDetail({
            email: "",
            password: "",
            username: "",
            user_type: ""
            // educational_department: "",
            // school_name: ""
          });
        } else {
          console.log(res?.message);
          // props.toaster({ type: "error", message: res?.message });
        }
      },
      (err) => {
        props.loader(false);
        // console.log(err);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };
  return (
    <div className="w-full bg-white">
      {/* <Navbar /> */}
      {/* <img src="/navnext.png" className="w-full md:mt-[-20px] mt-[-4px]" /> */}
      <div
        className="  w-full  mb-[100px] flex md:justify-center md:items-center items-center justify-center bg-no-repeat mt-[-4px] "
        style={{
          backgroundImage: `url("/wave2.png")`,
          backgroundSize: "100% 100%",
          // backgroundPosition: "center",
        }}
      >
        <div className="md:flex md:max-w-7xl mx-auto w-full my-[130px]">
          <div className="md:w-full w-[90%] bg-[#FFC909] flex md:flex-row flex-col items-center mt-[-50px] md:mt-[0px] self-center p-[20px] rounded-[20px] ml-[20px]">
            <form className="md:w-[50%] w-[100%] md:px-[40px]" onSubmit={submit}>
              <p className="text-[#710A85] text-[30px] font-bold font-['Righteous']">
                {t('Hello,')}
              </p>
              <p className="text-[#710A85] text-[36px] font-bold font-['Righteous']">
                {t('Register Now !,')}
              </p>
              <p className="font-bold text-[#710A85] text-[25px] ">{t("Note - Please select one of the two username options based on your preferences.")}</p>
              <div className="mt-[15px] md:mr-[40px]">
                <p className="text-[#710A85] text-[16px] font-bold">
                  {t('User Name')}
                </p>
                <select
                  className=" bg-transparent w-full outline-none border-[#710A85] border-[1px] py-[12px] rounded-[10px] text-[#710A85] px-[10px]"
                  value={userDetail.user_type}
                  onChange={(text) => {
                    setUserDetail({
                      ...userDetail,
                      user_type: text.target.value,
                    });
                  }}
                  required
                >
                  <option value=''>{t("Select User Name")}</option>
                  <option value='for Basic & Premium Individual Plans Only'>{t("User Name")} ({t("for Basic & Premium Individual Plans Only")})</option>
                  <option value='for Educational/School Plans Only'>{t("User Name")} ({t("for Educational/School Plans Only")})</option>
                </select>
              </div>
              <div className="mt-[15px] md:mr-[40px]">
                <p className="text-[#710A85] text-[16px] font-bold">
                  {t('Enter Your User Name')} {userDetail?.user_type && <span>({t(userDetail.user_type)})</span>}
                </p>
                <input
                  className=" bg-transparent w-full outline-none border-[#710A85] border-[1px] py-[10px] rounded-[10px] text-[#710A85] px-[10px]"
                  value={userDetail.username}
                  // placeholder={t('Enter Your User Name')}
                  disabled={!userDetail.user_type}
                  onChange={(text) => {
                    setUserDetail({
                      ...userDetail,
                      username: text.target.value,
                    });
                  }}
                  required
                ></input>
              </div>
              {/* <div className="mt-[15px] md:mr-[40px]">
                <p className="text-[#710A85] text-[16px] font-bold">
                  {t('Enter Your Educational Department')} (For Educatinal Organizations)
                </p>
                <input
                  className=" bg-transparent w-full outline-none border-[#710A85] border-[1px] py-[10px] rounded-[10px] text-[#710A85] px-[10px]"
                  value={userDetail.educational_department}
                  onChange={(text) => {
                    setUserDetail({
                      ...userDetail,
                      educational_department: text.target.value,
                    });
                  }}

                ></input>
              </div>
              <div className="mt-[15px] md:mr-[40px]">
                <p className="text-[#710A85] text-[16px] font-bold">
                  {t('Enter Your School Name')} (For School Registration)
                </p>
                <input
                  className=" bg-transparent w-full outline-none border-[#710A85] border-[1px] py-[10px] rounded-[10px] text-[#710A85] px-[10px]"
                  value={userDetail.school_name}
                  onChange={(text) => {
                    setUserDetail({
                      ...userDetail,
                      school_name: text.target.value,
                    });
                  }}

                ></input>
              </div> */}

              <div className="mt-[15px] md:mr-[40px]">
                <p className="text-[#710A85] text-[16px] font-bold">
                  {t('Enter Your Email.')}
                </p>
                <input
                  className=" bg-transparent w-full outline-none border-[#710A85] border-[1px] py-[10px] rounded-[10px] text-[#710A85] px-[10px]"
                  value={userDetail.email}
                  onChange={(text) => {
                    setUserDetail({ ...userDetail, email: text.target.value });
                  }}
                  required
                ></input>
              </div>
              {submitted && userDetail.email === "" && (
                <p className="text-red-700 mt-1">{t('Email is required')}</p>
              )}
              <div className="mt-[15px] md:mr-[40px]">
                <p className="text-[#710A85] text-[16px] font-bold">
                  {t('Enter Your Password.')}
                </p>
                <div className="flex flex-row border-[#710A85] border-[1px] rounded-[10px]">
                  <input
                    className=" bg-[#FFC909] w-full outline-none  py-[10px] text-[#710A85] px-[10px] rounded-[10px]"
                    type={eye ? "text" : "password"}
                    value={userDetail.password}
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
              </div>
              {submitted && userDetail.password === "" && (
                <p className="text-red-700 mt-1">{t('Password is required')}</p>
              )}
              <div className="mt-[15px] md:pr-[40px]">
                <p className="text-[#710A85] text-[16px] font-bold">
                  {t('Enter Your Re-confirmed Password')}
                </p>
                <div className="flex flex-row border-[#710A85] border-[1px] rounded-[10px]">
                  <input
                    className=" bg-[#FFC909] w-full outline-none  py-[10px] text-[#710A85] px-[10px] rounded-[10px]"
                    type={eye2 ? "text" : "password"}
                    value={userDetail.cnfpassword}
                    onChange={(text) => {
                      setUserDetail({
                        ...userDetail,
                        cnfpassword: text.target.value,
                      });
                    }}
                    required
                  ></input>
                  <div
                    className="flex px-[10px]"
                    onClick={() => seteye2(!eye2)}
                  >
                    {eye2 ? (
                      <IoEyeOutline className="h-[30px] w-[30px] text-[#710A85] self-center" />
                    ) : (
                      <IoEyeOffOutline className="h-[30px] w-[30px] text-[#710A85] self-center" />
                    )}
                  </div>
                </div>
                {/* <p className="text-[#710A85] text-[16px] font-bold text-end">Forgot password. ?</p> */}
              </div>
              {submitted && userDetail.cnfpassword === "" && (
                <p className="text-red-700 mt-1">
                  {t('Confirm Password is required')}
                </p>
              )}

              <div className="flex items-center mt-5 ml-2">
                <label className="text-[#710A85] text-[16px] font-bold">
                  <input type='checkbox' className="text-[20px] mr-2" required checked={userDetail.isAgree}
                    onChange={(text) => {
                      setUserDetail({
                        ...userDetail,
                        isAgree: text.target.checked,
                      });

                    }} />
                  I agree to the <a className="text-black" href="/terms-and-conditions">{`'Terms and Conditions'`}</a> and <a className="text-black" href="/privacy-policy">{`'Privacy Policy'`}</a>
                </label>

              </div>
              <div className="flex">
                <button
                  className="bg-[#710A85] text-white md:py-2 py-3 md:px-5 px-5 rounded-lg flex items-center space-x-4 md:my-[15px] my-[20px]  md:hover:scale-[110%] md:duration-[500ms]" type="submit">
                  <div className="mx-1 text-white text-base  font-bold md:hover:text-[#FFC909]">
                    {t('Submit')}
                  </div>
                </button>
                {/* <button className="bg-[#FFC909] text-white md:py-2 py-3 md:px-5 px-5 rounded-lg flex items-center space-x-4 md:my-[15px] my-[20px] mx-[20px] border-[#710A85] border-[3px]">
              <div className="mx-1 text-[#710A85] text-base font-bold ">Sign up</div>
            </button> */}
              </div>
            </form>
            <div className="w-[50%]">
              <img src="/book.webp" className="hover:scale-[0.98] hover:rotate-3 transition duration-300" />
            </div>
          </div>
        </div>
      </div>
      {/* <Footer /> */}
    </div>
  );
}
