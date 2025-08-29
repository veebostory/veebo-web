import Image from "next/image";
import { Inter } from "next/font/google";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/footer";
import { RxCross2 } from "react-icons/rx";
import { useContext, useEffect, useState } from "react";
import { Api } from "@/services/service";
import { useRouter } from "next/router";
import Head from "next/head";
import { useTranslation } from "react-i18next";
import getip from "@/services/myip";
import { userContext } from "./_app";
import { IoIosCheckmarkCircleOutline } from "react-icons/io";
// import useGeoLocation from "react-ipgeolocation";

const inter = Inter({ subsets: ["latin"] });

export default function Home(props) {
  //somewhere in your app/component
  // const location = useGeoLocation();
  // console.log(location.country);
  const router = useRouter();
  const { t } = useTranslation();
  const [viewPopup, setviewPopup] = useState(false);
  const [viewPopup2, setviewPopup2] = useState(false);
  const [allstory, setallstory] = useState([]);
  const [usercurdata, setusercurdata] = useState();
  const [savalocal, setsavelocal] = useState();
  const [user, setUser] = useContext(userContext);
  const [plandata, setplandata] = useState([]);
  // const { i18n } = useTranslation();

  // const changeLanguage = (lng) => {
  //   i18n.changeLanguage(lng);
  //   router.push(router.pathname, router.asPath, { locale: lng });
  // };

  useEffect(() => {
    getallstory();
    getplan();
    const user = localStorage.getItem("userDetail");
    setsavelocal(JSON.parse(user));
    if (user) {
      getuserbyid();
    }
  }, []);
  console.log("user==>", savalocal);
  // console.log("user==>", user);
  const getallstory = async () => {
    props.loader(true);
    Api("get", "getallstory", "", router).then(
      (res) => {
        props.loader(false);
        console.log("res================>", res);
        setallstory(res);
        // setmainList(res.data)
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };
  const getplan = async () => {
    props.loader(true);
    Api("get", "getallplan", "", router).then(
      (res) => {
        props.loader(false);
        console.log("res================>", res);
        setplandata(res.data);
        // setmainList(res.data)
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };
  const device = async () => {
    props.loader(true);
    Api("get", "deviceMiddleware", "", router).then(
      (res) => {
        props.loader(false);
        console.log("res================>", res);
        // setplandata(res.data);
        // setmainList(res.data)
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };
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
  console.log(usercurdata);
  const move = (item) => {
    const user = localStorage.getItem("userDetail");
    // console.log("user==>", user);
    if (user) {
      if (usercurdata.read === 0) {
        router.push(`/story?storydata=${item}&type=view`);
        // props.loader(true);
        // Api("get", "cheakdevice?ischeck=true", "", router).then(
        //   (res) => {
        //     props.loader(false);
        //     console.log("res================>", res);
        //   },
        //   (err) => {
        //     props.loader(false);
        //     console.log(err);
        //     props.toaster({ type: "error", message: err?.message });
        //   }
        // );
      }
      else if (usercurdata.paymentid) {
        props.loader(true);
        Api("get", "cheakdevice?ischeck=true", "", router).then(
          (res) => {
            props.loader(false);
            console.log("res================>", res);
            router.push(`/story?storydata=${item}&type=view`);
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
          message: "Please Subscribe to Read Story",
        });
      }
    } else {
      props.toaster({ type: "error", message: "Please login to Read Story" });
    }
  };
  const createstory = () => {
    if (usercurdata.paymentid) {
      router.push(`/write`);
    } else {
      setviewPopup2(true);
    }
  };
  const createstory2 = async () => {
    const myip = await getip();
    const data = {
      // ip:myip.ip,
      localip: myip.loc,
    };
    console.log(data);
    props.loader(true);
    Api("post", `postip`, data, router).then(
      (res) => {
        props.loader(false);
        console.log("ip", res);
        router.push(`/write`);
      },
      (err) => {
        console.log(err);
        props.loader(false);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };
  return (
    <div className="w-full bg-white">
      <Head>
        <title>
          Veebo Story | The Best Story Writing and Reading Site for Kids and
          Young People
        </title>
        <meta
          name="description"
          content="Join Veebo Story, the ultimate story writing and reading site for young people and kids. Write, read, and generate stories with AI. Discover a community of storytellers today!"
        />
      </Head>
      {/* <Navbar /> */}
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
                <p className="md:text-[54px] md:leading-[50px]">
                  {t("Join us now")}
                </p>
                {/* <p className="md:text-[54px]">Join us now !</p> */}
              </div>
              <div className=" w-full mb-[10px] text-xl font-medium text-center  text-[#710A85] py-[20px]">
                <p className="md:text-[17px]">
                  {t(
                    "Join us now for Read the stories for the full access of the website join us to access all features of the website."
                  )}
                </p>
              </div>

              <button
                className="h-[50px] w-[130px] bg-[#FFC909] p-2 rounded-[10px] text-black font-medium text-[18px]  text-center mx-[10px] border-[#FFE7C0] border-[2px]"
                onClick={() => {
                  router.push(`/sign-in`);
                }}
              >
                {/* Join Now */}
                {t("Join")}
              </button>
            </div>
          </div>
        </div>
      )}
      {viewPopup2 && (
        <div className="fixed top-0 left-0 w-screen h-screen bg-black/30 flex justify-center items-center z-50">
          <div className=" relative w-[300px] md:w-[550px] h-auto  bg-white rounded-md m-auto border-[#710A85] border-[4px]">
            <div
              className=" absolute top-2 right-2  rounded-full  text-white w-12 h-12 cursor-pointer bg-[#710A85] flex justify-center items-center"
              onClick={() => setviewPopup2(false)}
            >
              <RxCross2 className="h-7 w-7 font-semibold " />
            </div>

            <div className="flex justify-center flex-col items-center py-[60px] px-[30px]">
              {/* <div className=" w-full mb-[10px] text-xl font-medium text-center  text-[#710A85]">
                <p className="md:text-[54px]">Join us now</p>
              
              </div> */}
              <div className=" w-full mb-[10px] text-xl font-medium text-center  text-[#710A85] py-[20px]">
                <p className="md:text-[17px]">
                  {t(
                    "You have used the maximum number of write story feature ,please subscribe to our plan to continiue writing."
                  )}
                </p>
              </div>

              <button
                className="h-[50px] w-[130px] bg-[#FFC909] p-2 rounded-[10px] text-black font-medium text-[18px]  text-center mx-[10px] border-[#FFE7C0] border-[2px]"
                onClick={() => {
                  router.push(`/pricing`);
                }}
              >
                {t("Subcribe")}
              </button>
            </div>
          </div>
        </div>
      )}
      <div
        className="md:py-[130px]  w-full flex md:justify-start md:items-center items-start  z-40 md:mt-[-20px] mt-[-30px] flex-col"
        style={{
          backgroundImage: `url("/bg.png")`,
          backgroundSize: "100% 100%",
          backgroundPosition: "center",
        }}
      >
        <h1 className="md:text-[36px] text-[24px] font-rockwell text-[#710A85] font-bold md:leading-[55px] mt-[50px] md:mt-[0px] md:w-[50%] md:text-center pl-[20px] md:pl-[0px]">
          {t("welcome")}
        </h1>
        <div className="flex md:max-w-7xl mx-auto w-full justify-between items-center pb-[30px] mt-[-50px] md:mt-[0px]">

          <div className="md:flex md:flex-row flex-col w-full md:justify-between">
            <div className="   mt-[40px] pl-[20px] md:w-[50%]">
              <h1 className="md:text-[30px] text-[24px] font-rockwell text-[#710A85] font-bold md:leading-[45px]">
                {t("welcome2")}

              </h1>
              <p className="text-[#550964] text-[20px] my-[20px] md:leading-[35px] font-htowert">
                {/* Helping young writers make cool stories with awesome <br />
                pictures. Storybird's art-inspired writing makes learning fun! */}
                {/* At Veebo Story, we are dedicated to nurturing the creativity of
                young writers and readers. Our story writing and reading site is
                designed specifically for kids and young people, providing a
                safe and engaging environment where they can explore their
                passion for storytelling. Whether you’re looking to write your
                own stories or dive into the imaginative worlds created by
                others, Veebo Story is the perfect place for you. */}
                {t("At")}
              </p>
              <div>
                {savalocal ? (
                  <button
                    className="bg-[#710A85] text-white md:py-2 py-3 md:px-3 px-5 rounded-lg flex items-center space-x-4  md:hover:scale-[110%] md:duration-[500ms] "
                    onClick={() => router.push(`/read`)}
                  >
                    <div className="mx-1 text-white text-base md:hover:text-[#FFC909] ">
                      {t("Read Story")}
                    </div>
                  </button>
                ) : (
                  <button
                    className="bg-[#710A85] text-white md:py-2 py-3 md:px-3 px-5 rounded-lg flex items-center space-x-4 "
                    onClick={() => setviewPopup(true)}
                  >
                    <div className="mx-1 text-white text-base  ">
                      {t("Join")}
                    </div>
                  </button>
                )}
              </div>
            </div>
            {/* <div className="">
              <div className="flex md:flex-row flex-col my-[20px]">
                <img src="/image1.png" className="mx-[10px]" />
                <img src="/image2.png" className="mx-[10px]" />
              </div>
              <div className="flex md:flex-row flex-col  my-[20px] md:ml-[150px] mb-[70px]">
                <img src="/image3.png" className="mx-[10px]" />
                <img src="/image4.png" className="mx-[10px]" />
              </div>
            </div> */}
            <div className="">
              <img src="/group4.png" className="my-[30px] px-[15px] " />
            </div>
          </div>
        </div>
      </div>
      <div
        className="  w-full flex md:justify-start md:items-center items-end z-40 md:mt-[-20px] mt-[-10px]"
        style={{
          backgroundImage: `url("/bg2.png")`,
          backgroundSize: "100% 100%",
          backgroundPosition: "center",
        }}
      >
        <div className="md:flex md:max-w-7xl mx-auto ">
          <div className="flex w-full md:justify-center md:items-center flex-col md:my-[50px] md:px-0 px-5 ">
            <p className="md:text-[34px] text-[24px]  text-[#710A85] font-bold md:leading-[55px]  my-[30px] w-full md:text-center text-center font-rockwell">
              {/* Get Started */}
              {t("Get Started")}
            </p>
            <div className="flex md:flex-row flex-col md:gap-[60px] gap-5">
              <div className="md:min-h-[250px] md:w-[250px] w-full bg-[#B887C1] rounded-lg flex  flex-col items-center md:p-3 p-5  md:hover:scale-[110%] md:duration-[500ms]">
                <img
                  src="/cardimg1.png"
                  className="h-[60px] w-[60px] self-center my-[10px] "
                />
                <p className="text-[#710A85] font-bold text-[22px] text-center my-[10px] font-rockwell">
                  {t("Sign Up Today")}
                </p>
                <p className=" text-[#710A85] font-bold text-[16px] text-center my-[10px] ">
                  {t(
                    "Start your creative journey by creating an account. Try free (1) story reading and writing!"
                  )}
                </p>
              </div>
              <div className="md:min-h-[300px] md:w-[250px] w-full bg-[#550964] rounded-lg flex  flex-col md:p-3 p-5  md:hover:scale-[110%] md:duration-[500ms]">
                <img
                  src="/cardimg2.png"
                  className="h-[60px] w-[60px] self-center my-[10px]"
                />
                <p className="text-white font-bold text-[22px] text-center my-[10px] font-rockwell">
                  {t("Write Your Story")}
                </p>
                <p className=" text-white font-bold text-[16px] text-center my-[10px]">
                  {t(
                    "Use our intuitive AI tools to write, edit, and share your stories with the world."
                  )}
                </p>
              </div>
              <div className="md:min-h-[300px] md:w-[250px] w-full bg-[#B887C1] rounded-lg  flex  flex-col md:p-3 p-5  md:hover:scale-[110%] md:duration-[500ms]">
                <img
                  src="/cardimg3.png"
                  className="h-[60px] w-[60px] self-center my-[10px]"
                />
                <p className="text-[#710A85] font-bold text-[22px] text-center my-[10px] font-rockwell">
                  {t("Explore Our Library")}
                </p>
                <p className=" text-[#710A85] font-bold text-[16px] text-center my-[10px]">
                  {t(
                    "Dive into a world of captivating stories written by talented young authors."
                  )}
                </p>
              </div>
            </div>
            <div className="self-center my-[30px]">
              {usercurdata?.write > 0 || usercurdata?.paymentid ? (
                <button
                  className="bg-[#710A85] text-white md:py-2 py-3 md:px-3 px-5 rounded-lg flex items-center space-x-4 md:hover:scale-[110%] md:duration-[500ms]"
                  onClick={createstory}
                >
                  <div className="mx-1 text-white text-base md:hover:text-[#FFC909] ">
                    {t("Create Story")}
                  </div>
                </button>
              ) : (
                <button
                  className="bg-[#710A85] text-white md:py-2 py-3 md:px-3 px-5 rounded-lg flex items-center space-x-4 md:hover:scale-[110%] md:duration-[500ms]"
                  onClick={createstory2}
                >
                  <div className="mx-1 text-white text-base  md:hover:text-[#FFC909]">
                    {t("Try it now")}
                  </div>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      <img src="/cloud.png" className="w-full" />
      <div
        className="  w-full flex md:justify-start md:items-center items-end z-40 md:mt-[-60px] mt-[-20px]"
        style={{
          backgroundImage: `url("/bg3.png")`,
          backgroundSize: "cover",
          // backgroundPosition: "center",
        }}
      >
        <div className="flex md:max-w-7xl mx-auto w-full justify-between md:items-center flex-col md:my-[130px] mt-[50px] md:mb-[90px] mb-[60px] px-[20px]">
          <p className="md:text-[30px] text-[24px]  text-white font-bold md:leading-[55px] font-rockwell md:mt-[-20px] md:mb-[30px]">
            {t("let’s know More About Us")}
          </p>
          <div className="md:flex md:flex-row flex-col w-full md:justify-between ">
            <div className=" md:self-start ">
              <h2 className="md:text-[30px] text-[24px] font-rockwell text-white font-bold md:leading-[55px]">
                {/* Join now to <br />
                know more ! */}
                {t("Join a Community of Storytellers")}
              </h2>
              <p className="text-white text-[18px] my-[20px] md:w-[500px] font-htowert md:leading-[35px]">
                {t("Veebo")}
              </p>
              <div>
                <button
                  className="bg-white text-white md:py-2 py-3 md:px-3 px-5 rounded-lg flex items-center space-x-4  md:hover:scale-[110%] md:duration-[500ms]"
                  onClick={() => router.push(`/aboutus`)}
                >
                  <div className="mx-1 text-[#710A85] text-base  font-bold md:hover:text-[#FFC909]">
                    {t("Learn more")}
                  </div>
                </button>
              </div>
            </div>
            <div className="md:pt-0 pt-10">
              <img
                src="/image5.png"
                className="md:mx-[10px] md:mr-[10px] md:hover:scale-[110%] md:duration-[500ms]"
              />
              {/* <div className="flex md:flex-row flex-col my-[20px]">
                <img src="/image2.png" className="mx-[10px]" />
              </div>
              <div className="flex md:flex-row flex-col  my-[20px] md:ml-[150px] mb-[70px]">
                <img src="/image3.png" className="mx-[10px]" />
                <img src="/image4.png" className="mx-[10px]" />
              </div> */}
            </div>
          </div>
        </div>
      </div>
      <img src="/cloud.png" className="md:mt-[-60px] mt-[-40px] w-full" />
      {/* card */}
      <div
        className="  w-full  flex md:justify-center md:items-center items-center justify-center bg-no-repeat  mt-[-4px]"
        style={{
          backgroundImage: `url("/readcardbg.png")`,
          backgroundSize: "100% 100%",
          // backgroundPosition: "center",
        }}
      >
        <div className="md:flex md:max-w-7xl mx-auto md:mb-[50px]">
          <div className="flex items-center w-full flex-col">
            <img src="/book.png" className="h-[30px] w-[30px] animate-bounce" />
            <p className="text-[#9C29B2] text-[20px] font-bold my-[20px] font-rockwell">
              {t("Read Stories")}
            </p>
            <p className="text-black md:text-[36px] md:w-[500px] w-[250px] font-bold text-center font-rockwell">
              {t("Take a look & Start Learning From Today")}
            </p>
            <div className="grid md:grid-cols-4 grid-cols-1 md:gap-10 gap-2 ">
              {allstory.slice(0, 8).map((item) => (
                <div className=" w-[250px] bg-[#710A85] rounded-lg flex  flex-col items-left my-[20px] border-[#FFC909] border-[4px] p-[10px] md:hover:scale-[110%] md:duration-[500ms]">
                  <img
                    src={item.image}
                    onError={(e) => (e.target.src = "/cardimg4.png")}
                    // src="/cardimg4.png"
                    className="h-[150px] w-full self-center mb-[10px]"
                  />
                  <p className="text-white font-bold text-[18px] mb-[10px]">
                    {item.storyname}
                  </p>
                  <p className="text-white font-bold text-[14px] mb-[10px] line-clamp-3" dangerouslySetInnerHTML={{ __html: item?.story }}>
                    {/* {item.story} */}
                  </p>
                  <button
                    className="bg-[#FFC909] text-white md:py-2 py-3 md:px-3 px-5  flex items-center space-x-4 justify-center "
                    onClick={() => move(item._id)}
                  >
                    <div className="mx-1 text-[#710A85] text-base font-medium ">
                      {t("Read More")}
                    </div>
                  </button>
                  <div className="flex flex-row justify-evenly my-[15px]">
                    <div className="flex flex-row ">
                      <img
                        src="/eye.png"
                        className="h-[15px] w-[20px] self-center mr-[5px]"
                      />
                      <p className="text-white">{item.view}</p>
                    </div>
                    <div className="flex flex-row">
                      <img
                        src="/heart.png"
                        className="h-[20px] w-[20px] self-center mr-[5px]"
                      />
                      <p className="text-[red]">{item?.like?.length}</p>
                    </div>
                    <div className="flex flex-row">
                      <img
                        src="/star.png"
                        className="h-[20px] w-[20px] self-center mr-[5px]"
                      />
                      <p className="text-[yellow]">{item?.favourite?.length}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className=" my-[30px]">
              <button
                className="bg-[#710A85] text-white md:py-3 py-3 md:px-5 px-5 rounded-lg flex items-center space-x-4  md:hover:scale-[110%] md:duration-[500ms]"
                onClick={() => router.push(`/read`)}
              >
                <div className="mx-1 text-white text-base  md:hover:text-[#FFC909]">
                  {t("Explore more")}
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div
        className="md:min-h-screen  w-full flex md:justify-start md:items-center items-end  "
        style={{
          backgroundImage: `url("/bg5.png")`,
          backgroundSize: "cover",
          // backgroundPosition: "center",
        }}
      >
        <div className="flex md:max-w-7xl mx-auto w-full justify-between items-center py-20 ">
          <div className="flex items-center flex-col  w-full md:my-[30px] py-[20px] md:py-[0px]  md:px-0 px-5">
            <p className="text-[#9C29B2] text-[20px] md:font-bold font-bold font-rockwell">
              {t("Pricing")}
            </p>
            <p className="text-[#2E0336] md:text-[36px] text-[24px] font-bold my-[10px] md:w-[520px] md:text-center text-center font-rockwell">
              {t("Our subscription plans for you that we provide !")}
            </p>

            <div className="flex md:grid md:grid-cols-2 flex-col  mt-[50px] md:gap-[10px]">
              {plandata.map((item, i) => (
                <div className={i < 2 ? "py-[30px] bg-white rounded-3xl flex items-center px-[20px] md:m-[10px] md:mb-0 mb-5 md:w-[600px]" : "py-[30px] bg-white rounded-3xl flex items-center px-[20px] md:m-[10px] md:mb-0 mb-5 md:ml-[50%] md:w-[600px]"} >
                  <img src="/boximg1.png" className="h-[150px] w-[170px]" />
                  <div className="text-black mx-[10px] ">
                    <p className="text-[#710A85] md:text-[20px] font-['Righteous'] text-[16px] font-bold">
                      {/* Basic Individual Plan */}
                      {item.plantype} {item.is_best && <span className="text-green-700 text-xl">(Best Seller)*</span>}
                    </p>
                    {/* <p className="text-black text-[16px]  my-[10px]">
                      • {item.month}{" "}
                      {t("month premium subscription all premium features.")}
                    </p>
                    <p className="text-black text-[16px]  my-[10px]">
                      • {item.device ? item.device : "Unlimited"}{" "}
                      {t("device logins.")}
                    </p> */}
                    {item?.extra_feature.map((plan, idx) => (<p key={idx} className="text-[16px] mt-2 flex items-start text-black">
                      <IoIosCheckmarkCircleOutline className="text-blck text-2xl mr-2" />
                      {plan.key}
                    </p>))}
                    <div
                      className="flex flex-row cursor-pointer mt-2"
                      onClick={() => router.push(`/pricing`)}
                    >
                      <p className="text-[#710A85] underline">
                        {t("Know more")}
                      </p>
                      <img
                        src="/arrow.png"
                        className="h-[15px] w-[20px] self-center ml-[10px] mt-[5px]"
                      />
                    </div>
                  </div>
                </div>
              ))}

              {/* <div className="py-[30px] bg-white rounded-3xl flex items-center px-[20px] md:m-[10px] md:mb-0 mb-5">
                <img src="/boximg2.png" className="h-[150px] w-[170px]" />
                <div className="text-black mx-[10px] w-[200px]">
                  <p className="text-[#710A85] md:text-[20px] font-['Righteous'] text-[16px] font-bold">
                    Premium Individual Plan
                  </p>
                  <p className="text-black text-[16px] mt-[20px] my-[15px]">
                    Eu turpis egestas pretium aenean pharetra magna ac.
                  </p>
                  <div
                    className="flex flex-row cursor-pointer"
                    onClick={() => router.push(`/pricing`)}
                  >
                    <p className="text-[#710A85] underline">{t('Know more')}</p>
                    <img
                      src="/arrow.png"
                      className="h-[15px] w-[20px] self-center ml-[10px] mt-[5px]"
                    />
                  </div>
                </div>
              </div> */}
            </div>
            {/* <div className="py-[30px] bg-white rounded-3xl flex items-center px-[20px] md:m-[20px] md:mb-0 mb-5">
              <img src="/boximg1.png" className="h-[150px] w-[170px]" />
              <div className="text-black mx-[10px] w-[200px]">
                <p
                  className="text-[#710A85] md:text-[20px] text-[16px] font-bold 
                font-['Righteous']"
                >
                  School Plan
                </p>
                <p className="text-black text-[16px] mt-[20px] my-[15px]">
                  Eu turpis egestas pretium aenean pharetra magna ac.
                </p>
                <div
                  className="flex flex-row cursor-pointer"
                  onClick={() => router.push(`/pricing`)}
                >
                  <p className="text-[#710A85] underline">{t('Know more')}</p>
                  <img
                    src="/arrow.png"
                    className="h-[15px] w-[20px] self-center ml-[10px] mt-[5px]"
                  />
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </div>

      <div className="flex md:max-w-7xl mx-auto w-full justify-between items-center ">
        <div
          className=" w-full flex md:justify-start md:items-center items-end  md:my-[70px] my-10 py-[50px] "
          style={{
            backgroundImage: `url("/bg4.png")`,
            backgroundSize: "100% 100%",
            backgroundPosition: "center",
          }}
        >
          <div className="flex items-center flex-col justify-center w-full md:my-[30px]">
            <p className="text-[#F39C12] text-[16px] font-rockwell">{t("GET IN TOUCH")}</p>
            <h2 className="text-[#550964] md:text-[30px] text-center text-[24px] font-bold my-[20px] font-rockwell">
              {t("Get in Touch with Veebo Story")}
            </h2>
            <p className="text-[#550964] md:w-[500px] text-center text-[18px] px-[20px] font-htowert md:leading-[35px]">
              {t("Ready")}
            </p>
            <button
              className="bg-[#710A85] text-white md:py-2 py-3 md:px-5 px-5 rounded-lg flex items-center space-x-4 md:my-[30px] my-[20px]  md:hover:scale-[110%] md:duration-[500ms]"
              onClick={() =>
                // device()
                router.push(`/contact`)
              }
            >
              <div className="mx-1 text-white text-base  md:hover:text-[#FFC909]">
                {t("Contact us")}
              </div>
            </button>
          </div>
        </div>
      </div>
      {/* <Footer /> */}
    </div>
  );
}
