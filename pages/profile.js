import React, { useContext, useEffect, useRef, useState } from "react";
import { checkForEmptyKeys } from "@/services/InputsNullChecker";
import { Api, ApiFormData } from "@/services/service";
import { IoIosContact } from "react-icons/io";
import { AiOutlineMail, AiFillLock } from "react-icons/ai";
import { BiSolidSchool } from "react-icons/bi";
import { FaSchool } from "react-icons/fa";

import { useRouter } from "next/router";
import Swal from "sweetalert2";
import Head from "next/head";

import { MdEdit } from "react-icons/md";
import { userContext } from "./_app";
import ChangePassword from "@/Components/changePassword";
import { useTranslation } from "react-i18next";


function Profile(props) {
    const router = useRouter();
    const { t } = useTranslation();
    const [user, setUser] = useContext(userContext);
    const f = useRef(null);
    const [ProfileData, setProfileData] = useState([]);
    const [submitted, setSubmitted] = useState(false);
    const [userDetail, setUserDetail] = useState({
        name: "",
        email: "",
        profile: "",
        userimg: ''
    });

    useEffect(() => {
        profile();
        props.loader(false);
    }, []);

    const handleImageChange = (event) => {
        const file = event.target.files[0];
        const reader = new FileReader();
        let key = event.target.name;
        reader.onloadend = () => {
            const base64 = reader.result;
            console.log(base64);
            setUserDetail({ ...userDetail, userimg: base64, profile: file });
        };

        if (file) {
            reader.readAsDataURL(file);
        }
    };

    const profile = () => {
        props.loader(true);
        Api("get", "getuserbyid", "", router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);

                // if (res?.status) {
                setProfileData(res);
                setUserDetail({
                    name: res?.username,
                    email: res?.email,
                    user_type: res.user_type,
                    // educational_department: res.educational_department
                    // userimg: res?.data?.profile || "/Rectangle-62.png",
                    // profile: res?.data?.profile
                });
                // } else {
                //     console.log(res?.data?.message);
                //     props.toaster({ type: "error", message: res?.data?.message });
                // }
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.data?.message });
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    const submit = (e) => {
        e.preventDefault()
        // let { anyEmptyInputs } = checkForEmptyKeys(userDetail);
        // if (anyEmptyInputs.length > 0) {
        //     setSubmitted(true);
        //     return;
        // }
        props.loader(true);
        const data = {
            email: userDetail.email.toLowerCase(),
            username: userDetail.name,
            user_type: userDetail.user_type,
            // educational_department: userDetail.educational_department
            //   profile: userDetail.profile,
        };
        // const data = new FormData()
        // data.append('email', userDetail.email.toLowerCase())
        // data.append('username', userDetail.name)
        // data.append('profile', userDetail.profile)
        Api("post", "updateprofile", data, router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);

                if (res?.status) {
                    // localStorage.setItem("userDetail", JSON.stringify(res.data));
                    // localStorage.setItem("token", res.data.token);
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

    const deleteAccount = () => {
        Swal.fire({
            position: "center",
            icon: "error",
            title:
                "Delete your Account ?",
            showConfirmButton: true,
            showCancelButton: true,
            confirmButtonText: "Delete",
            cancelButtonText: "Cancel",
        }).then((result) => {
            if (result.isConfirmed) {
                setUser({})
                localStorage.removeItem("userDetail")
                router.push('/')
                props.toaster({ type: "success", message: "Account Deleted" });
            }
        });

    }

    return (
        <div className="bg-white w-full min-h-screen py-20  px-2 md:px-0 md:mt-[-22px] mt-[-30px]  " style={{
            background: "url('/bg.png')", backgroundSize: "100% 100%",
            backgroundPosition: "center",
        }}>
            <div className="flex w-full justify-between items-center flex-col ">


                <form className="w-full md:max-w-7xl mx-auto max-w-2xl bg-[#710A85] md:py-20 py-5 flex flex-col  justify-center items-center self-center  rounded-xl shadow-xl  p-5" onSubmit={submit}>
                    <div className="flex flex-col justify-center items-center md:pt-5 pt-5 pb-5">
                        <h1 className="text-3xl font-nunito font-bold text-white ">My Profile</h1>

                    </div>
                    {/* <h1 className="text-xl font-nunito font-bold text-white ">({t(ProfileData?.user_type)})</h1> */}
                    <div className="flex flex-col justify-center items-center md:max-w-2xl ">
                        {userDetail.userimg &&
                            <div className="w-28 h-28 rounded-full relative">
                                <img
                                    src={userDetail.userimg}

                                    className="w-28 h-28 rounded-full object-cover border-2 border-custom-orange p-1"
                                    alt=""
                                />
                                <MdEdit onClick={() => {
                                    f.current.click();
                                }} className="bg-dark-blue absolute z-50 cursor-pointer text-white p-1 border-2 border-white rounded-full h-8 w-8 right-0 bottom-1" />
                            </div>}

                        <input
                            type="file"
                            ref={f}
                            className="hidden"
                            onChange={handleImageChange}
                        />
                    </div>

                    <div className="md:px-20 px-5 py-5 self-center rounded-xl w-full md:max-w-2xl ">
                        {/* <div className="mr-2 bg-white relative w-full  sm:pb-0 pb-1 flex rounded-2xl  justify-start items-center border outline-custom-orange ">
                            <IoIosContact className=" text-[#710A85] h-5 w-5 ml-2" />
                            <select
                                className=" w-full pl-2  text-black  sm:text-lg text-sm rounded-2xl sm:py-4 py-2 outline-none"
                                placeholder="Name"
                                required
                                autoComplete="off"
                                value={userDetail.user_type}
                                disabled
                                onChange={(text) => {
                                    setUserDetail({ ...userDetail, user_type: text.target.value });
                                }}
                            >
                                <option value=''>{t("Select User Name")}</option>
                                <option value='Indivisual / Person'>{t("User Name")} ({t("Indivisual / Person")})</option>
                                <option value='Educatinal Organizations / School Name'>{t("User Name")} ({t("Educatinal Organizations / School Name")})</option>
                            </select>
                        </div> */}
                        <div className="mr-2 bg-white relative w-full  sm:pb-0 pb-1 flex rounded-2xl  justify-start items-center border outline-custom-orange  mt-4">
                            <IoIosContact className=" text-[#710A85] h-5 w-5 ml-2" />
                            <input
                                className=" w-full pl-2  text-black  sm:text-lg text-sm rounded-2xl sm:py-4 py-2 outline-none"
                                placeholder="Name"
                                readOnly
                                autoComplete="off"
                                value={t('User Name') + " " + t(userDetail.user_type)}
                                onChange={(text) => {
                                    setUserDetail({ ...userDetail, user_type: text.target.value });
                                }}
                            />
                        </div>

                        <div className="mr-2 bg-white relative w-full  sm:pb-0 pb-1 flex rounded-2xl  justify-start items-center border outline-custom-orange  mt-4">
                            <IoIosContact className=" text-[#710A85] h-5 w-5 ml-2" />
                            <input
                                className=" w-full pl-2  text-black  sm:text-lg text-sm rounded-2xl sm:py-4 py-2 outline-none"
                                placeholder="Name"
                                required
                                autoComplete="off"
                                value={userDetail.name}
                                onChange={(text) => {
                                    setUserDetail({ ...userDetail, name: text.target.value });
                                }}
                            />
                        </div>


                        <div className="mr-2 bg-white relative w-full  sm:pb-0 pb-1 flex rounded-2xl  justify-start items-center border outline-custom-orange mt-4">
                            <AiOutlineMail className=" text-[#710A85] h-5 w-5 ml-2" />
                            <input
                                className=" w-full pl-2  text-black  sm:text-lg text-sm rounded-2xl sm:py-4 py-2 outline-none"
                                placeholder="Email"
                                value={userDetail.email}
                                required
                                readOnly
                                autoComplete="off"
                                onChange={(text) => {
                                    setUserDetail({ ...userDetail, email: text.target.value });
                                }}
                            />
                        </div>
                        {/* <div className="mr-2 bg-white relative w-full  sm:pb-0 pb-1 flex rounded-2xl  justify-start items-center border outline-custom-orange mt-4">
                            <BiSolidSchool className=" text-[#710A85] h-5 w-5 ml-2" />
                            <input
                                className=" w-full pl-2  text-black  sm:text-lg text-sm rounded-2xl sm:py-4 py-2 outline-none"
                                placeholder="Educational Department"
                                value={userDetail.educational_department}
                                autoComplete="off"
                                onChange={(text) => {
                                    setUserDetail({ ...userDetail, educational_department: text.target.value });
                                }}
                            />
                        </div>
                        <div className="mr-2 bg-white relative w-full  sm:pb-0 pb-1 flex rounded-2xl  justify-start items-center border outline-custom-orange mt-4">
                            <FaSchool className=" text-[#710A85] h-5 w-5 ml-2" />
                            <input
                                className=" w-full pl-2  text-black  sm:text-lg text-sm rounded-2xl sm:py-4 py-2 outline-none"
                                placeholder="School Name"
                                value={userDetail.school_name}
                                autoComplete="off"
                                onChange={(text) => {
                                    setUserDetail({ ...userDetail, school_name: text.target.value });
                                }}
                            />
                        </div> */}


                        <div className="flex justify-center items-center mt-5">
                            <button
                                // onClick={submit}
                                type="submit"
                                className="border-4 border-white text-black font-extrabold bg-[#FFC909] font-nunito   text-center md:h-14 h-10 w-full rounded-2xl"
                            >
                                {t("Update")}
                            </button>
                        </div>
                        {/* <div className="flex justify-center items-center mt-5">
                            <p
                                onClick={deleteAccount}
                                type="button"
                                className="text-white bg-red-500  font-nunito flex items-center justify-center  cursor-pointer   text-center md:h-14 h-10 w-full rounded-2xl"
                            >
                                Delete Account
                            </p>
                        </div> */}
                    </div>
                </form>
                <div className="mt-10 w-full ">
                    <ChangePassword {...props} />
                </div>

            </div>
        </div>
    );
}
export default Profile;
// export default isAuth(Profile);
