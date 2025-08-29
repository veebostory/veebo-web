import React, { useContext, useEffect, useState } from "react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/footer";
import { useRouter } from "next/router";
import { userContext } from "./_app";
import { Api } from "@/services/service";
import { useTranslation } from "react-i18next";
import getip from "@/services/myip";
import { RxCross2 } from "react-icons/rx";
import Swal from "sweetalert2";
// import 'sweetalert2/src/sweetalert2.scss'


export default function Write(props) {
  const router = useRouter();
  const { t } = useTranslation();
  const [viewPopup2, setviewPopup2] = useState(false);
  const [usercurdata, setusercurdata] = useState();
  const [user, setUser] = useContext(userContext);
  const [storyDetail, setStoryDetail] = useState({
    character: "",
    charactertype: "",
    storytype: "",
    storyname: "",
    writer: "",
  });


  useEffect(() => {
    const user = localStorage.getItem("userDetail");

    if (user) {
      getuserbyid();
    }
  }, []);
  const getuserbyid = async () => {
    props.loader(true);
    Api("get", `getuserbyid`, "", router).then(
      (res) => {
        props.loader(false);
        console.log("res================>", res);
        setusercurdata(res);
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };
  const submit = async (e) => {
    e.preventDefault();
    if (usercurdata.write === 0) {
      genstory();
    } else if (usercurdata.paymentid) {
      props.loader(true);
      Api("get", "cheakdevice?ischeck=true", "", router).then(
        (res) => {
          props.loader(false);
          console.log("res================>", res);
          genstory();
        },
        (err) => {
          props.loader(false);
          console.log(err);
          setUser({})
          props.toaster({ type: "error", message: err?.message });
        }
      );
    }
    else {
      props.toaster({
        type: "error",
        message: "Please Subscribe to Write Story",
      });
    }
  };

  const genstory = async () => {
    const myip = await getip();
    // const user = localStorage.getItem("userDetail");
    console.log("user==>", user);
    if (!user?._id) {
      props.toaster({ type: "error", message: "Please login to Write Story" });
    } else {
      const data = {
        id: user?._id,
        character: storyDetail.character,
        charactertype: storyDetail.charactertype,
        storytype: storyDetail.storytype,
        storyname: storyDetail.storyname,
        writer: storyDetail.writer,
        // ip:myip.ip,
        localip: myip.localip,
      };
      console.log(data);
      props.loader(true);
      Api("post", "generate_story", data, router).then(
        (res) => {
          console.log("res================>", res);
          props.loader(false);

          if (res?.success) {
            router.push(
              `/story?storydata=${res.storyid}&type=confirm`
            );
            // router.push(`/`);
            //setUser(res.data);
            setStoryDetail({
              character: "",
              charactertype: "",
              storytype: "",
              storyname: "",
              writer: "",
            });
          } else {
            console.log(res?.data?.message);
            props.toaster({ type: "error", message: res?.data?.message });
          }
        },
        (err) => {
          props.loader(false);
          console.log(err);
          if (err?.error?.message) {
            Swal.fire({
              icon: "error",
              title: "Oops...",
              text: err?.error?.message,
            });
          }
          props.toaster({ type: "error", message: err?.message });
        }
      );
    }
  };
  return (
    <div className="w-full bg-white">
      {viewPopup2 && (
        <div className="fixed top-0 left-0 w-screen h-screen bg-black/30 flex justify-center items-center z-50">
          <div className=" relative w-[300px] md:w-[550px] h-auto  bg-white rounded-md m-auto border-[#710A85] border-[4px]">
            <div
              className=" absolute top-2 right-2  rounded-full  text-white w-12 h-12 cursor-pointer bg-[#710A85] flex justify-center items-center"
              onClick={() => {
                setviewPopup2(false), router.push(`/`);
              }}
            >
              <RxCross2 className="h-7 w-7 font-semibold " />
            </div>

            <div className="flex justify-center flex-col items-center py-[60px] px-[30px]">
              {/* <div className=" w-full mb-[10px] text-xl font-medium text-center  text-[#710A85]">
                <p className="md:text-[54px]">Join us now</p>
              
              </div> */}
              <div className=" w-full mb-[10px] text-xl font-medium text-center  text-[#710A85] py-[20px]">
                <p className="md:text-[36px]">
                  {/* {t('You have used the maximum number of write story feature ,please subscribe to our plan to continiue writing.')} */}
                  {/* Please Log in to Write Story */}
                  {t("Please Log in to Write Story")}
                </p>
              </div>

              <button
                className="h-[50px] w-[130px] bg-[#FFC909] p-2 rounded-[10px] text-black font-medium text-[18px]  text-center mx-[10px] border-[#FFE7C0] border-[2px]"
                onClick={() => {
                  router.push(`/sign-in`);
                }}
              >
                {/* Log in */}
                {t("Log in")}
                {/* {t('Subcribe')} */}
              </button>
            </div>
          </div>
        </div>
      )}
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
        <div className="flex md:max-w-7xl mx-auto w-full md:mt-[70px] md:mb-[150px] flex-col  my-[60px]">
          <p className="text-center md:text-[30px] text-[24px] fill-none  font-bold md:my-[20px] text-white font-rockwell">
            {t("Lets Build your Story !")}
          </p>
          <div className="md:w-full w-[90%] bg-[#FFC909] flex items-center md:mt-[0px] justify-center p-[20px] rounded-[20px] ml-[20px] mb-[80px]">
            <form
              className="md:w-full w-[100%] md:px-[80px] flex justify-center flex-col items-center py-[30px]"
              onSubmit={submit}
            >
              <p className="text-[#710A85] text-[16px] font-rockwell font-bold text-center py-[10px]">
                {t("OK,")}
              </p>
              <textarea
                className=" bg-transparent w-full outline-none border-[#710A85] border-[1px] min-h-[30px] rounded-[10px] text-[#710A85] px-[10px]"
                value={storyDetail.character}
                onChange={(text) => {
                  console.log(user);
                  if (!user?._id) {
                    // props.toaster({ type: "error", message: "Please login to Write Story" });
                    setviewPopup2(true);
                  } else {
                    setStoryDetail({
                      ...storyDetail,
                      character: text.target.value,
                    });
                  }
                }}
                required
              ></textarea>
              <p className="text-[#710A85] text-[16px] font-rockwell font-bold text-center py-[10px] ">
                {t("Now,")}
              </p>
              <textarea
                className=" bg-transparent w-full outline-none border-[#710A85] border-[1px] min-h-[30px] rounded-[10px] text-[#710A85] px-[10px]"
                value={storyDetail.charactertype}
                onChange={(text) => {
                  if (!user?._id) {
                    // props.toaster({ type: "error", message: "Please login to Write Story" });
                    setviewPopup2(true);
                  } else {
                    setStoryDetail({
                      ...storyDetail,
                      charactertype: text.target.value,
                    });
                  }
                }}
                required
              ></textarea>
              <p className="text-[#710A85] text-[16px] font-rockwell font-bold text-center py-[10px] ">
                {t("Tell")}
              </p>
              <textarea
                className=" bg-transparent w-full outline-none border-[#710A85] border-[1px] min-h-[100px] rounded-[10px] text-[#710A85] px-[10px]"
                value={storyDetail.storytype}
                onChange={(text) => {
                  if (!user?._id) {
                    // props.toaster({ type: "error", message: "Please login to Write Story" });
                    setviewPopup2(true);
                  } else {
                    setStoryDetail({
                      ...storyDetail,
                      storytype: text.target.value,
                    });
                  }
                }}
                required
              ></textarea>
              <p className="text-[#710A85] text-[16px] font-bold font-rockwell text-center py-[10px] ">
                {t(
                  "Nearly there - what would you like the name of your story to be?"
                )}
              </p>
              <textarea
                className=" bg-transparent w-full outline-none border-[#710A85] border-[1px] min-h-[30px] rounded-[10px] text-[#710A85] px-[10px]"
                value={storyDetail.storyname}
                onChange={(text) => {
                  if (!user?._id) {
                    // props.toaster({ type: "error", message: "Please login to Write Story" });
                    setviewPopup2(true);
                  } else {
                    setStoryDetail({
                      ...storyDetail,
                      storyname: text.target.value,
                    });
                  }
                }}
                required
              ></textarea>
              <p className="text-[#710A85] text-[16px] font-bold font-rockwell text-center py-[10px] ">
                {t(
                  "One last thing - please tell me your name so we can get going.."
                )}
              </p>
              <textarea
                className=" bg-transparent w-full outline-none border-[#710A85] border-[1px] min-h-[30px] rounded-[10px] text-[#710A85] px-[10px]"
                value={storyDetail.writer}
                onChange={(text) => {
                  if (!user?._id) {
                    // props.toaster({ type: "error", message: "Please login to Write Story" });
                    setviewPopup2(true);
                  } else {
                    setStoryDetail({
                      ...storyDetail,
                      writer: text.target.value,
                    });
                  }
                }}
                required
              ></textarea>
              <button
                className="bg-[#710A85] text-white md:py-2 py-3 md:px-5 px-5 rounded-lg flex items-center space-x-4 md:my-[25px] my-[20px]  md:hover:scale-[110%] md:duration-[500ms]"
                type="submit"
              >
                <div className="mx-1 text-white text-base  font-bold md:hover:text-[#FFC909]">
                  {t("Submit")}
                </div>
              </button>
            </form>
          </div>
        </div>
      </div>
      {/* <Footer /> */}
    </div>
  );
}
