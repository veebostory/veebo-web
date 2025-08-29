import Image from "next/image";
import { Inter } from "next/font/google";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/footer";
import { useContext, useEffect, useState } from "react";
import { Api } from "@/services/service";
import { useRouter } from "next/router";
import { RxCross2 } from "react-icons/rx";
import Collapse from "@mui/material/Collapse";
import ListItemButton from "@mui/material/ListItemButton";
import { TiArrowSortedDown, TiArrowSortedUp } from "react-icons/ti";
import {
  Elements,
  useElements,
  useStripe,
  ElementProps,
  PaymentElement,
  Ele,
} from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import CheckoutForm from "@/Components/Checkout/stripe";
// const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_API_KEY);
import { useTranslation } from "react-i18next";
import { userContext } from "./_app";
import getip from "@/services/myip";
import { IoIosCheckmarkCircleOutline } from "react-icons/io";


const inter = Inter({ subsets: ["latin"] });

export default function Pricing(props) {
  const { t } = useTranslation();
  const [viewPopup2, setviewPopup2] = useState(false);
  const router = useRouter();
  const [showcard, setshowcard] = useState(false);
  const [plan1, setplan1] = useState(false);
  const [plandata, setplandata] = useState([]);
  const [showans, setshowans] = useState(null);
  const [planid, setplanid] = useState(null);
  // const [paymentid, setpaymentid] = useState(null);
  const [expire, setexpire] = useState(null);
  const [plantype, setplantype] = useState(null);
  // const [planroutid, setplanroutid] = useState(null);
  const [res, setres] = useState(null);
  const [price, setPrice] = useState("0");
  const [clientSecret, setClientSecret] = useState("");
  const [usercurdata, setusercurdata] = useState();
  const handleClick = (i) => {
    setshowans(i);
    if (showans == i) {
      setshowans(null);
    }
  };
  console.log(router);
  console.log("routerquary", router.query);
  const paymentid = router.query.payment_intent_client_secret;
  const planroutid = router.query.id;
  const planmonth = router.query.month;
  console.log(planmonth);
  console.log(paymentid);
  const [user, setUser] = useContext(userContext);
  useEffect(() => {
    getplan();
    const user = localStorage.getItem("userDetail");
    if (user) {
      getuserbyid();
    }
  }, [user]);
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
      ip: myip.ip,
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
  //  {router.query.payment_intent_client_secret &&  useEffect(() => {
  //       cnfpayment()
  //   }, []);}
  // {router.query.payment_intent_client_secret &&
  //   cnfpayment()
  // }

  // {
  //   router.query &&

  // setpaymentid(router.query.payment_intent_client_secret);
  // setplanroutid(router.query.id);}
  const getplan = async () => {
    props.loader(true);
    Api("get", "getallplan", "", router).then(
      (res) => {
        props.loader(false);
        let newdata = res.data
        if (user?.user_type) {
          let requireType = []
          if (user.user_type === 'for Basic & Premium Individual Plans Only') {
            requireType = ["Basic Individual Plan", "Premium Individual Plan"]
          } else {
            requireType = ["Educational School Plan"]
          }
          newdata = res.data.filter(f => requireType.includes(f.plantype))
        }
        setplandata(newdata);
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };
  const result = plandata.find((item) => {
    //  item._id === planroutid;
    if (item._id === planroutid) {
      return item.plantype;
    }
  });
  // setres(result)
  // console.log('res',res)
  console.log("result", result);
  const payment = (price, id, month, currency) => {
    // const user = localStorage.getItem("userDetail");
    const cur = {
      "$": "USD",
      "£": "GBP",
      "€": "EUR"
    }
    console.log("user==>", user);
    if (!user?._id) {
      props.toaster({ type: "error", message: "Please login to Purches Plan" });
    } else {
      const data = {
        price: price,
        currency: cur[currency]
      };
      console.log(data);
      // console.log(storydata)
      props.loader(true);
      Api("post", `poststripe`, data, router).then(
        (res) => {
          props.loader(false);
          console.log("Payment called", res);
          setClientSecret(res.clientSecret);
          router.push(
            `/payment?clientSecret=${res.clientSecret}&price=${res.price}&planid=${id}&month=${month}&currency=${currency}`
          );
          setPrice(res.price);
          // setratingno(res.data.newresponse.rating)
        },
        (err) => {
          console.log(err);
          props.loader(false);
          props.toaster({ type: "error", message: err?.message });
        }
      );
    }
  };
  console.log("planid", planid);
  const cnfpayment = () => {
    const date = new Date(); // Now
    date.setMonth(date.getMonth() + Number(planmonth)); // Set now + 30 days as the new date
    // date.setMonth(date.getMonth() + 12); // Set now + 30 days as the new date
    // date.setDate(date.getDate() + 30*12); // Set now + 30 days as the new date
    console.log(date);
    const data = {
      paymentid: paymentid,
      expire: date,
      plantype: result?.plantype,
      subscriptionplan: result,
    };
    console.log(data);
    // console.log(storydata)
    props.loader(true);
    Api("put", `updateplaninuser`, data, router).then(
      (res) => {
        props.loader(false);
        console.log("CNFPayment called", res);
      },
      (err) => {
        console.log(err);
        props.loader(false);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };

  {
    router.query.payment_intent_client_secret && cnfpayment();
  }
  const appearance = {
    theme: "stripe",
    // theme: "default",
    // layout: "tabs",
    // paymentMethodOrder: ["apple_pay", "google_pay", "card"],
  };
  const options = {
    clientSecret,
    appearance,
  };

  console.log(plandata);
  return (
    <div className="w-full bg-[#710A85]">
      {/* <Navbar /> */}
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
        className="  w-full flex md:justify-start md:items-center items-end  md:mt-[-20px] mt-[-20px]"
        style={{
          backgroundImage: `url("/bg.png")`,
          backgroundSize: "100% 100%",
          //   backgroundPosition: "center",
        }}
      >
        <div className="flex md:max-w-7xl py-[50px] mx-auto w-full justify-between items-center ">
          <div className="md:flex md:flex-row flex-col w-full md:justify-between">
            <div className=" md:self-center  pl-[20px] md:w-[50%]">
              <p className="md:text-[35px] text-[28px] font-rockwell text-[#710A85] font-bold md:leading-[55px]">
                {/* {t("You can see the how we charge.")} */}
                Have a closer look to our price plans.
              </p>
              <p className="text-[#550964] text-[28px] mt-[35px] font-htowert">
                {t(
                  "Helping young writers make cool stories with awesome pictures. art-inspired writing makes learning fun!"
                )}
              </p>
              {/* <p className="md:text-[32px] text-[20px] font-Righteous text-[#710A85] font-bold my-[20px]">
                Total stories we have
              </p>
              <div>
                <button className="bg-[#710A85] text-white md:py-4 py-3 md:px-7 px-5 rounded-lg flex items-center space-x-4 ">
                  <div className="mx-1 text-white text-base  font-bold">50</div>
                </button>
              </div> */}
            </div>
            <div className="">
              <img src="/pricingimg.png" className="my-[30px] px-[15px]" />
            </div>
          </div>
        </div>
      </div>
      {/* <div className="">
      <div className="ml-[40px] mb-[30px] "> */}
      <div className="flex  py-[50px] w-full md:max-w-7xl md:justify-between items-center md:flex-row flex-col px-[20px] mx-auto min-h-[600px]">
        <div>
          <p className="md:text-[30px] text-[24px] font-rockwell text-white font-bold md:leading-[55px] md:w-[550px]">
            {t("Simple pricing only for you !")}
          </p>
          <p className="text-white text-[18px] font-htowert mt-[20px] md:w-[80%]">
            {t("Helping")}
          </p>
          <div className="md:w-[60%] w-full bg-white flex flex-col  p-[10px] rounded-[10px] my-[10px] items-center  ">
            <p className="text-[#710A85] text-[20px] font-bold mt-[10px]">
              {t("Free 1 time use for new user")}
            </p>
            {usercurdata?.write > 0 || usercurdata?.paymentid ? (
              <button
                className="bg-[#710A85] text-white md:py-2 py-3 md:px-5 px-5 rounded-lg flex items-center space-x-4 md:my-[15px] my-[10px] md:hover:scale-[110%] md:duration-[500ms]"
                onClick={createstory}
              >
                <div className="mx-1 text-white text-base  font-bold md:hover:text-[#FFC909]">
                  {t("Create Story")}
                </div>
              </button>
            ) : (
              <button
                className="bg-[#710A85] text-white md:py-2 py-3 md:px-5 px-5 rounded-lg flex items-center space-x-4 md:my-[15px] my-[10px] md:hover:scale-[110%] md:duration-[500ms] "
                onClick={createstory2}
              >
                <div className="mx-1 text-white text-base  font-bold md:hover:text-[#FFC909]">
                  {t("Try it out!")}
                </div>
              </button>
            )}
          </div>
        </div>
        <div className="md:w-[50%] w-full">
          {plandata.map((item, i) => (
            <div key={i} >
              {/* {showans != i ? (
                <div className="md:w-[100%] w-full bg-white flex flex-row justify-between p-[10px] rounded-[10px] my-[20px] ">
                  <p className="text-[#710A85] text-[20px] font-bold">
                    {item.plantype}
                  </p>
                  <img
                    src="/dropdown.png"
                    className=""
                    onClick={() => {
                      setshowans(i);
                      if (showans == i) {
                        setshowans(null);
                      }
                    }}
                  />
                </div>
              ) : null} */}
              <ListItemButton
                onClick={() => handleClick(i)}
                className={showans == i ? "!md:w-[100%] !w-full !bg-[url('/planbg2.png')] !flex !flex-row !justify-between !p-[10px] !rounded-tl-[10px] !rounded-tr-[10px] !mt-[20px] hover:bg-white " : "!md:w-[100%] !w-full !bg-white !flex !flex-row !justify-between !p-[10px] !rounded-[10px] !mt-[20px] !hover:bg-white "}
              >
                <p className={showans == i ? "text-white text-[20px] font-bold" : "text-[#710A85] text-[20px] font-bold"}>
                  {item.plantype} {item.is_best && <span className="text-green-700 text-xl">(Best Seller)*</span>}
                </p>
                {showans == i ? (
                  <TiArrowSortedUp className="text-white text-xl" />
                ) : (
                  <TiArrowSortedDown className="text-[#710A85] text-xl" />
                )}
              </ListItemButton>
              {
                <Collapse in={showans == i} timeout="auto" unmountOnExit>
                  <div
                    className="  md:w-[100%] flex flex-col  pt-[10px] px-[20px] rounded-bl-[10px] rounded-br-[10px] mb-[20px]  "
                    style={{
                      backgroundImage: `url("/planbg2.png")`,
                      backgroundSize: "100% 100%",
                      //   backgroundPosition: "center",
                    }}
                  >
                    <div className="flex flex-row justify-between w-full">
                      {/* <p className="text-white text-[20px]  font-bold ">
                        {item.plantype}
                      </p> */}
                      {/* <img
                        src="arrowup.png"
                        className="h-[30px] w-[30px]"
                        onClick={() => {
                          setshowans(i);
                          if (showans == i) {
                            setshowans(null);
                          }
                        }}
                      /> */}
                    </div>
                    {/* <p className="text-[16px] text-white">
                      • {item.month}{" "}
                      {t("month premium subscription all premium features.")}
                    </p>
                    <p className="text-[16px] text-white">
                      • {item.device ? item.device : "Unlimited"}{" "}
                      {t("device logins.")}
                    </p> */}
                    {item?.extra_feature.map((plan, idx) => (<p key={idx} className="text-[20px] mt-2 flex items-start text-white">
                      <IoIosCheckmarkCircleOutline className="text-[#FFC909] text-2xl mr-2" />
                      {plan.key}
                    </p>))}
                    <div className="flex flex-row justify-between w-full pt-5">
                      <div className="flex justify-center items-center bg-[#FFC909] rounded-full h-14 px-2">
                        <p className="text-black">
                          <text className="text-[24px]">{item.currency}</text>
                          <text className="text-[24px] font-bold">
                            {item.price}
                          </text>
                          {item.month < 12 && <text className="text-[21px]">/{item.month}{t("months")}</text>}
                          {item.month === 12 && <text className="text-[21px]">/1 {t("year")}</text>}
                        </p>
                      </div>
                      <button
                        className="bg-[#FFC909] text-white md:py-3 py-3 md:px-10 px-5 rounded-[20px] flex items-center space-x-4 md:my-[15px] my-[10px]  md:hover:scale-[110%] md:duration-[500ms]"
                        onClick={() => {
                          payment(item.price, item._id, item.month, item.currency),
                            setplanid(item.month);
                        }}
                      >
                        <div className="mx-1 text-[#1A1A1A] text-[20px]  font-bold">
                          {/* Buy now */}
                          {t("Buy now")}
                        </div>
                      </button>
                    </div>
                  </div>
                </Collapse>
              }
            </div>
          ))}

          {/* <div className="md:w-[80%] w-full bg-white flex flex-row justify-between p-[10px] rounded-[10px] my-[20px]">
            <p className="text-[#710A85] text-[20px] font-bold">
              Premium Individual Plan
            </p>
            <img src="/dropdown.png" className="" />
          </div>
          <div className="md:w-[80%] w-full bg-white flex flex-row justify-between p-[10px] rounded-[10px] my-[20px]" onClick={()=>setshowcard(true)}>
            <p className="text-[#710A85] text-[20px] font-bold">School Plan</p>
            <img src="/dropdown.png" className="" />
          </div> */}
          {/* <div
            className="  md:w-[80%] flex flex-col  py-[20px] px-[20px] rounded-[10px] my-[20px]"
            style={{
              backgroundImage: `url("/planbg2.png")`,
              backgroundSize: "100% 100%",
              //   backgroundPosition: "center",
            }}
          >
            <div className="flex flex-row justify-between w-full">
              <p className="text-white text-[20px] font-['Righteous'] font-bold ">
                School plan
              </p>
              <img
                src="arrowup.png"
                className="h-[30px] w-[30px]"
                onClick={() => setshowcard(false)}
              />
            </div>
            <p className="text-[16px]">
              • 12 month premium subscription all premium features.
            </p>
            <p>• Unlimited device logins.</p>
            <div className="flex flex-row justify-between w-full">
              <div className="text-white self-center">
                <p className="">
                  <text className="text-[16px]">$</text>
                  <text className="text-[24px] font-bold">123</text>
                  <text className="text-[21px]">/month</text>
                </p>
              </div>
              <button className="bg-[#FFC909] text-white md:py-3 py-3 md:px-10 px-5 rounded-[20px] flex items-center space-x-4 md:my-[15px] my-[10px]">
                <div className="mx-1 text-[#1A1A1A] text-[20px]  font-bold">
                  Buy now
                </div>
              </button>
            </div>
          </div> */}
          {/* <div className="bg-[url('/planbg.png')] md:w-[80%] bg-[100% 100%]">
         <p className="text-white h-[40px]">school plan</p>
         </div> */}
        </div>
      </div>
      {/* </div>
      </div> */}
      <img src="/cloud.png" className="md:mt-[45px] mt-[40px] w-full " />
      <div className="w-full bg-white h-[100px] md:mt-[-85px] mt-[-26px]"></div>
      {/* <Footer /> */}
      {/* {clientSecret && (
        <div>
          <Elements options={options} stripe={stripePromise} key={clientSecret}>
           
            <CheckoutForm
              price={price}
              loader={props.loader}
              // currency={settings.settingsData.currency}
              currency={"INR"}
              planid={planid}
            />
            
          </Elements>
        </div>
      )} */}
    </div>
  );
}
