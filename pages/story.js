import React, { useContext, useEffect, useState } from "react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/footer";
import { useRouter } from "next/router";
import { storyContext, userContext } from "./_app";
import { Api } from "@/services/service";
import { FaHeart } from "react-icons/fa";
import { MdStars } from "react-icons/md";
import { Rating, colors } from "@mui/material";
import { useTranslation } from "react-i18next";
import { MdOutlineStarRate } from "react-icons/md";
import { useSpeechSynthesis } from 'react-speech-kit';


export default function Story(props) {
  const { speak, cancel } = useSpeechSynthesis();

  const [storydetail, setstorydetail] = useState();
  const [rating, setrating] = useState();
  const [avgrate, setavgrate] = useState();
  const [userid, setuserid] = useState();
  const [ratingno, setratingno] = useState(0);
  const [likedata, setlikedata] = useState([]);
  const [favouritedata, setfavouritedata] = useState([]);
  const [usercurdata, setusercurdata] = useState();
  const [isSpeack, setIsSpeack] = useState(false);
  const router = useRouter();
  const [user, setUser] = useContext(userContext);
  console.log("router", router);
  const { t } = useTranslation();

  const storydata = router.query.storydata;
  const storytype = router.query.type;
  console.log(storydata);
  console.log(storytype);
  console.log(storydetail);
  useEffect(() => {
    getServicebyid();
    if (user) {
      getuserbyid();
    }
  }, [storydata]);
  const getServicebyid = async () => {
    const user = JSON.parse(localStorage.getItem("userDetail"));
    console.log("user==>", user);
    setuserid(user?._id);
    props.loader(true);
    Api("get", `getstory/${storydata}`, "", router).then(
      //Api("get", `getstory/6669627e0934492ae081ca89`, "", router).then(
      (res) => {
        props.loader(false);
        console.log("res================>", res);
        setstorydetail(res.serviceid);
        console.log(res);
        setlikedata(res.serviceid.like);
        setfavouritedata(res.serviceid.favourite);
        setratingno(res.rating);
        setavgrate(res.avg?.toFixed(1));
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
  const cancels = async (id) => {
    props.loader(true);
    Api("delete", `deletestory/${id}`, "", router).then(
      (res) => {
        props.loader(false);
        console.log("res================>", res);
        router.push(`/write`);
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };
  console.log(ratingno);

  const rate = (id) => {
    const data = {
      rating: id,
    };
    console.log(data);
    console.log(storydata);
    props.loader(true);
    Api("post", `postrating/${storydata}`, data, router).then(
      (res) => {
        props.loader(false);
        console.log("story confirm", res);
        setratingno(res.data.newresponse.rating);
      },
      (err) => {
        console.log(err);
        props.loader(false);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };

  const confirm = (id) => {
    Api("put", `updatepstory/${id}`, "", router).then(
      (res) => {
        console.log("story confirm", res);
        router.push(`/read`);
      },
      (err) => {
        console.log(err);
        props.loader(false);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };
  const like = (id) => {
    props.loader(true);
    Api("put", `likeplus/${id}`, "", router).then(
      (res) => {
        props.loader(false);
        console.log("story confirm", res);
        setlikedata(res.like);
        // router.push(`/read`);
      },
      (err) => {
        console.log(err);
        props.loader(false);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };
  const favourite = (id) => {
    Api("put", `favouriteplus/${id}`, "", router).then(
      (res) => {
        console.log("story confirm", res);
        setfavouritedata(res.favourite);
        // router.push(`/read`);
      },
      (err) => {
        console.log(err);
        props.loader(false);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };
  console.log(likedata);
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
        <div className="flex md:max-w-7xl mx-auto w-full md:mt-[70px] md:mb-[150px] flex-col items-center rounded-[20px]  my-[60px]" style={{
          background: "url('/kidbg.png')",
          backgroundRepeat: 'no-repeat',
          backgroundSize: '100% 100%'
        }}>

          <img
            src={storydetail?.image}
            onError={(e) => (e.target.src = "/storyimg.png")}
            className="md:w-[600px] w-[300px] object-contain md:ml-[20px] rounded-[20px] md:mt-[100px] mt-[30px] "
          />
          <div className="md:w-full w-[90%] flex items-center md:mt-[0px] justify-center md:p-[20px] p-[10px]  mb-[100px] flex-col">
            <div className="md:w-full w-[100%] md:px-[80px] flex justify-center   pb-[30px] md:flex-row flex-col">
              <div>
                <div className="">
                  <p className="text-[#710A85] md:text-[54px] text-[30px] font-bold capitalize">
                    {storydetail?.storyname}
                  </p>
                </div>
                <p className="text-[#710A85] text-2xl font-semibold" dangerouslySetInnerHTML={{ __html: storydetail?.story }}></p>
                <p className="text-black text-lg text-right w-full italic font-bold mt-5" >Story created by ~ {storydetail?.writer} </p>
              </div>
              {/* <img src="/storyimg.png" className="h-[300px] w-[300px] mt-[100px] ml-[20px]" /> */}

            </div>

            {storytype === "view" ? (
              <div className="flex gap-[15px] md:self-start  md:ml-[80px] md:flex-row flex-col w-full">
                <div className="flex flex-row justify-evenly md:gap-[20px]">
                  {usercurdata?.subscriptionplan?.device !== 1 && (
                    <div className="h-[45px] w-[45px] rounded-[10px] bg-[#710A85] flex items-center justify-center" onClick={() => {
                      console.log(storydetail?.plainstory)
                      if (!isSpeack) {
                        setIsSpeack(true)

                        speak({ text: storydetail?.plainstory })
                      } else {
                        setIsSpeack(false);
                        cancel()
                      }

                    }}>
                      <img src="/pdf.png" className="h-[30px] w-[30px]" />
                    </div>
                  )}
                  <div
                    className="h-[45px] w-[45px] rounded-[10px] bg-[#710A85] flex items-center justify-center"
                    onClick={() => favourite(storydata)}
                  >
                    {favouritedata.includes(userid) ? (
                      <MdStars className="h-[30px] w-[30px] text-[#FFC909]" />
                    ) : (
                      <MdStars className="h-[30px] w-[30px]" />
                    )}
                  </div>
                  <div
                    className="h-[45px] w-[45px] rounded-[10px] bg-[#710A85] flex items-center justify-center"
                    onClick={() => like(storydata)}
                  >
                    {likedata?.includes(userid) ? (
                      <FaHeart className="h-[30px] w-[30px] text-[#FD5C5C]" />
                    ) : (
                      <FaHeart className="h-[30px] w-[30px]" />
                    )}
                  </div>
                </div>
                <p className="text-[#9C29B2] text-[20px] font-[Righteous] font-bold self-center">
                  {t("Rewiews")}
                </p>
                <div className="flex flex-row md:gap-[20px] justify-evenly  ">
                  <div className="px-[10px] gap-[10px] rounded-[10px] bg-[#710A85] flex items-center justify-center">
                    <Rating
                      name="hover-feedback"
                      value={ratingno}
                      size="large"
                      color="#ffffff"
                      emptyIcon={<MdOutlineStarRate className="text-white" />}
                      style={{ borderColor: "white" }}
                      onChange={(event, nev) => rate(nev)}
                    // precision={0.5}
                    />
                  </div>
                  {avgrate && (
                    <div className="h-[45px] w-[45px] rounded-[10px] bg-[#710A85] flex items-center justify-center text-white font-bold">
                      {avgrate}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex gap-[50px]">
                <button
                  className="bg-[#710A85] text-white md:py-2 py-3 md:px-5 px-5 rounded-lg flex items-center space-x-4 md:my-[25px] my-[20px]"
                  onClick={() => cancels(storydata)}
                >
                  <div className="mx-1 text-white text-base  font-bold">
                    Cancel
                  </div>
                </button>
                <button
                  className="bg-[#710A85] text-white md:py-2 py-3 md:px-5 px-5 rounded-lg flex items-center space-x-4 md:my-[25px] my-[20px]"
                  onClick={() => confirm(storydata)}
                >
                  <div className="mx-1 text-white text-base  font-bold">
                    Confirm
                  </div>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* <Footer /> */}
    </div>
  );
}
