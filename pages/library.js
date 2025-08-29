import Image from "next/image";
import { Inter } from "next/font/google";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/footer";
import { useContext, useEffect, useState } from "react";
import { RxCross2 } from "react-icons/rx";
import { userContext } from "./_app";
import { Api } from "@/services/service";
import { useRouter } from "next/router";
import { useTranslation } from 'react-i18next';

const inter = Inter({ subsets: ["latin"] });

export default function Library(props) {
  const { t } = useTranslation();
  const router = useRouter();
  const [user, setUser] = useContext(userContext);
  // console.log("user==>", user);
  const [viewPopup, setviewPopup] = useState(false);
  const [usercurdata, setusercurdata] = useState();
  const [deleteid, setdeleteid] = useState(null);
  const [allstory, setallstory] = useState([]);
  useEffect(() => {
    getallstory()
    const user = localStorage.getItem("userDetail");

    if (user) {
      getuserbyid();
    }
  }, [])

  const getallstory = async () => {
    const user = JSON.parse(localStorage.getItem('userDetail'));
    console.log("user==>", user);
    const id = user._id
    props.loader(true);
    Api("get", `getstorybyuser/${id}`, "", router).then(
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
  const deleteStory = async (id) => {
    props.loader(true);
    Api("delete", `deletestory/${id}`, "", router).then(
      (res) => {
        props.loader(false);
        console.log("res================>", res);
        getallstory();
        setviewPopup(false);
        setdeleteid(null);
        // setServiceList(res)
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
        setusercurdata(res)
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };
  const move = ((item) => {
    const user = localStorage.getItem("userDetail");
    console.log("user==>", user);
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

        props.toaster({ type: "error", message: "Please Subscribe to Read Story" });
      }
    }
    else {
      props.toaster({ type: "error", message: "Please login to Read Story" });
    }
  })
  return (
    <div className="w-full bg-white">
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
                <p className="md:text-[54px] leading-[70px]">{t('Do you want to delete the story ?')}</p>
              </div>


              <div className="flex">
                <button
                  className="h-[50px] w-[130px] bg-[#FFC909] p-2 rounded-[10px] text-black font-medium text-[18px]  text-center mx-[10px] border-[#FFE7C0] border-[2px]"
                  onClick={() => {
                    setviewPopup(false),
                      deleteStory(deleteid)
                  }}
                >
                  {t('Yes')}
                </button>
                <button
                  className="h-[50px] w-[130px] bg-[red] p-2 rounded-[10px] text-white font-medium text-[18px]  text-center mx-[10px] border-[#FFE7C0] border-[2px]"
                  onClick={() => {
                    setviewPopup(false);
                  }}
                >
                  {t('No')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div
        className="md:h-screen  w-full flex md:justify-start md:items-center items-end z-40 md:mt-[-20px] mt-[-30px]"
        style={{
          backgroundImage: `url("/bg.png")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="flex md:max-w-7xl mx-auto w-full justify-between items-center ">
          <div className="md:flex md:flex-row flex-col w-full md:justify-between">
            <div className=" md:self-center  mt-[80px] pl-[20px]">
              <p className="md:text-[54px] text-[24px] font-rockwell text-[#710A85] font-bold md:leading-[55px] md:w-[70%]">
                {t('Read our best stories !')}
              </p>
              <p className="text-[#550964] text-[18px] font-htowert mt-[20px] md:w-[70%]">
                {t('Helping')}
              </p>
              <p className="md:text-[32px] text-[20px] font-rockwell text-[#710A85] font-bold my-[20px]">
                {t('Total stories we have')}
              </p>
              <div>
                <button className="bg-[#710A85] text-white md:py-4 py-3 md:px-7 px-5 rounded-lg flex items-center space-x-4 ">
                  <div className="mx-1 text-white text-base  font-bold">{allstory.length}</div>
                  {/* <div className="mx-1 text-white text-base  font-bold">50</div> */}
                </button>
              </div>
            </div>

            <div className="">
              <img src="/readtopimg.png" className="my-[30px] px-[15px]" />
            </div>
          </div>
        </div>
      </div>

      {/* card */}

      <div className="flex items-center w-full flex-col">
        <img src="/book.png" className="h-[30px] w-[30px]" />
        <p className="text-[#9C29B2] text-[20px] font-bold font-rockwell my-[20px]">
          {t('Read Stories')}
        </p>
        <p className="text-black md:text-[36px] md:w-[500px] w-[250px] font-bold text-center font-rockwell">
          {t('Take a look & Start Learning From Today')}
        </p>
        {/* <div className="my-[20px]  w-[60%] flex flex-row md:h-[50px] h-[40px] ">
        <input className="bg-[#FFEDAE] flex w-full rounded-l-[10px] text-black 
        outline-none px-[10px] placeholder:text-[#FFEDAE]" placeholder="Search..."></input>
        <div className=" bg-[#FFC909] px-[20px] flex rounded-r-[10px]"><img  src="/search.png" className="h-[18px] w-[18px] self-center"/></div>
        </div> */}
        <div
          className="  w-full  flex md:justify-center md:items-center items-center justify-center bg-no-repeat  mt-[-4px]"
          style={{
            backgroundImage: `url("/readcardbg.png")`,
            backgroundSize: "100% 100%",
            // backgroundPosition: "center",
          }}
        >
          <div className="md:flex md:max-w-7xl mx-auto md:mb-[80px]">
            <div className="grid md:grid-cols-4 grid-cols-1 md:gap-10 gap-2 mb-[20px]">
              {allstory.map((item) => (
                <div className=" w-[250px] bg-[#710A85] rounded-lg flex  flex-col items-left my-[20px] border-[#FFC909] border-[4px] p-[10px] md:hover:scale-[110%] md:duration-[500ms]">
                  <img
                    src="/delete.png"
                    className="h-[40px] w-[40px] absolute ml-[175px] mt-[5px] cursor-pointer"
                    onClick={() => { setviewPopup(true), setdeleteid(item._id) }} />
                  <img
                    src={item.image}
                    onError={(e) => (e.target.src = "/cardimg4.png")}
                    className="h-[150px] w-full self-center mb-[10px]"
                  />
                  <p className="text-white font-bold text-[18px] mb-[10px]">
                    {item.storyname}
                  </p>
                  <p className="text-white font-bold text-[14px] mb-[10px] line-clamp-3" dangerouslySetInnerHTML={{ __html: item?.story }}>
                  </p>
                  <button className="bg-[#FFC909] text-white md:py-2 py-3 md:px-3 px-5  flex items-center space-x-4 justify-center" onClick={() => move(item._id)}>
                    <div className="mx-1 text-[#710A85] text-base  ">
                      {t('Read More')}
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
                      <p className="text-[red]">{item.like.length}</p>
                    </div>
                    <div className="flex flex-row">
                      <img
                        src="/star.png"
                        className="h-[20px] w-[20px] self-center mr-[5px]"
                      />
                      <p className="text-[yellow]">{item.favourite.length}</p>
                    </div>
                  </div>
                </div>))}
              {/* <div className=" w-[250px] bg-[#710A85] rounded-lg flex  flex-col items-left my-[20px] border-[#FFC909] border-[4px] p-[10px]">
                <img
                  src="/delete.png"
                  className="h-[40px] w-[40px] absolute ml-[175px] mt-[5px]"
                />
                <img
                  src="/cardimg4.png"
                  className="h-[150px] w-full self-center mb-[10px]"
                />
                <p className="text-white font-bold text-[18px] mb-[10px]">
                  Story Name
                </p>
                <p className="text-white font-bold text-[14px] mb-[10px]">
                  Interactively brand client center through is customized value
                  good ideas.
                </p>
                <button className="bg-[#FFC909] text-white md:py-2 py-3 md:px-3 px-5  flex items-center space-x-4 justify-center">
                  <div className="mx-1 text-[#710A85] text-base  ">
                    Join now
                  </div>
                </button>
                <div className="flex flex-row justify-evenly my-[15px]">
                  <div className="flex flex-row ">
                    <img
                      src="/eye.png"
                      className="h-[15px] w-[20px] self-center mr-[5px]"
                    />
                    <p className="text-white">2341</p>
                  </div>
                  <div className="flex flex-row">
                    <img
                      src="/heart.png"
                      className="h-[20px] w-[20px] self-center mr-[5px]"
                    />
                    <p className="text-[red]">2341</p>
                  </div>
                  <div className="flex flex-row">
                    <img
                      src="/star.png"
                      className="h-[20px] w-[20px] self-center mr-[5px]"
                    />
                    <p className="text-[yellow]">2341</p>
                  </div>
                </div>
              </div>
              <div className=" w-[250px] bg-[#710A85] rounded-lg flex  flex-col items-left my-[20px] border-[#FFC909] border-[4px] p-[10px]">
                <img
                  src="/delete.png"
                  className="h-[40px] w-[40px] absolute ml-[175px] mt-[5px]"
                />
                <img
                  src="/cardimg4.png"
                  className="h-[150px] w-full self-center mb-[10px]"
                />
                <p className="text-white font-bold text-[18px] mb-[10px]">
                  Story Name
                </p>
                <p className="text-white font-bold text-[14px] mb-[10px]">
                  Interactively brand client center through is customized value
                  good ideas.
                </p>
                <button className="bg-[#FFC909] text-white md:py-2 py-3 md:px-3 px-5  flex items-center space-x-4 justify-center">
                  <div className="mx-1 text-[#710A85] text-base  ">
                    Join now
                  </div>
                </button>
                <div className="flex flex-row justify-evenly my-[15px]">
                  <div className="flex flex-row ">
                    <img
                      src="/eye.png"
                      className="h-[15px] w-[20px] self-center mr-[5px]"
                    />
                    <p className="text-white">2341</p>
                  </div>
                  <div className="flex flex-row">
                    <img
                      src="/heart.png"
                      className="h-[20px] w-[20px] self-center mr-[5px]"
                    />
                    <p className="text-[red]">2341</p>
                  </div>
                  <div className="flex flex-row">
                    <img
                      src="/star.png"
                      className="h-[20px] w-[20px] self-center mr-[5px]"
                    />
                    <p className="text-[yellow]">2341</p>
                  </div>
                </div>
              </div>
              <div className=" w-[250px] bg-[#710A85] rounded-lg flex  flex-col items-left my-[20px] border-[#FFC909] border-[4px] p-[10px]">
                <img
                  src="/delete.png"
                  className="h-[40px] w-[40px] absolute ml-[175px] mt-[5px]"
                />
                <img
                  src="/cardimg4.png"
                  className="h-[150px] w-full self-center mb-[10px]"
                />
                <p className="text-white font-bold text-[18px] mb-[10px]">
                  Story Name
                </p>
                <p className="text-white font-bold text-[14px] mb-[10px]">
                  Interactively brand client center through is customized value
                  good ideas.
                </p>
                <button className="bg-[#FFC909] text-white md:py-2 py-3 md:px-3 px-5  flex items-center space-x-4 justify-center">
                  <div className="mx-1 text-[#710A85] text-base  ">
                    Join now
                  </div>
                </button>
                <div className="flex flex-row justify-evenly my-[15px]">
                  <div className="flex flex-row ">
                    <img
                      src="/eye.png"
                      className="h-[15px] w-[20px] self-center mr-[5px]"
                    />
                    <p className="text-white">2341</p>
                  </div>
                  <div className="flex flex-row">
                    <img
                      src="/heart.png"
                      className="h-[20px] w-[20px] self-center mr-[5px]"
                    />
                    <p className="text-[red]">2341</p>
                  </div>
                  <div className="flex flex-row">
                    <img
                      src="/star.png"
                      className="h-[20px] w-[20px] self-center mr-[5px]"
                    />
                    <p className="text-[yellow]">2341</p>
                  </div>
                </div>
              </div>
              <div className=" w-[250px] bg-[#710A85] rounded-lg flex  flex-col items-left my-[20px] border-[#FFC909] border-[4px] p-[10px]">
                <img
                  src="/delete.png"
                  className="h-[40px] w-[40px] absolute ml-[175px] mt-[5px]"
                />
                <img
                  src="/cardimg4.png"
                  className="h-[150px] w-full self-center mb-[10px]"
                />
                <p className="text-white font-bold text-[18px] mb-[10px]">
                  Story Name
                </p>
                <p className="text-white font-bold text-[14px] mb-[10px]">
                  Interactively brand client center through is customized value
                  good ideas.
                </p>
                <button className="bg-[#FFC909] text-white md:py-2 py-3 md:px-3 px-5  flex items-center space-x-4 justify-center">
                  <div className="mx-1 text-[#710A85] text-base  ">
                    Join now
                  </div>
                </button>
                <div className="flex flex-row justify-evenly my-[15px]">
                  <div className="flex flex-row ">
                    <img
                      src="/eye.png"
                      className="h-[15px] w-[20px] self-center mr-[5px]"
                    />
                    <p className="text-white">2341</p>
                  </div>
                  <div className="flex flex-row">
                    <img
                      src="/heart.png"
                      className="h-[20px] w-[20px] self-center mr-[5px]"
                    />
                    <p className="text-[red]">2341</p>
                  </div>
                  <div className="flex flex-row">
                    <img
                      src="/star.png"
                      className="h-[20px] w-[20px] self-center mr-[5px]"
                    />
                    <p className="text-[yellow]">2341</p>
                  </div>
                </div>
              </div>
              <div className=" w-[250px] bg-[#710A85] rounded-lg flex  flex-col items-left my-[20px] border-[#FFC909] border-[4px] p-[10px]">
                <img
                  src="/delete.png"
                  className="h-[40px] w-[40px] absolute ml-[175px] mt-[5px]"
                />
                <img
                  src="/cardimg4.png"
                  className="h-[150px] w-full self-center mb-[10px]"
                />
                <p className="text-white font-bold text-[18px] mb-[10px]">
                  Story Name
                </p>
                <p className="text-white font-bold text-[14px] mb-[10px]">
                  Interactively brand client center through is customized value
                  good ideas.
                </p>
                <button className="bg-[#FFC909] text-white md:py-2 py-3 md:px-3 px-5  flex items-center space-x-4 justify-center">
                  <div className="mx-1 text-[#710A85] text-base  ">
                    Join now
                  </div>
                </button>
                <div className="flex flex-row justify-evenly my-[15px]">
                  <div className="flex flex-row ">
                    <img
                      src="/eye.png"
                      className="h-[15px] w-[20px] self-center mr-[5px]"
                    />
                    <p className="text-white">2341</p>
                  </div>
                  <div className="flex flex-row">
                    <img
                      src="/heart.png"
                      className="h-[20px] w-[20px] self-center mr-[5px]"
                    />
                    <p className="text-[red]">2341</p>
                  </div>
                  <div className="flex flex-row">
                    <img
                      src="/star.png"
                      className="h-[20px] w-[20px] self-center mr-[5px]"
                    />
                    <p className="text-[yellow]">2341</p>
                  </div>
                </div>
              </div>
              <div className=" w-[250px] bg-[#710A85] rounded-lg flex  flex-col items-left my-[20px] border-[#FFC909] border-[4px] p-[10px]">
                <img
                  src="/delete.png"
                  className="h-[40px] w-[40px] absolute ml-[175px] mt-[5px]"
                />
                <img
                  src="/cardimg4.png"
                  className="h-[150px] w-full self-center mb-[10px]"
                />
                <p className="text-white font-bold text-[18px] mb-[10px]">
                  Story Name
                </p>
                <p className="text-white font-bold text-[14px] mb-[10px]">
                  Interactively brand client center through is customized value
                  good ideas.
                </p>
                <button className="bg-[#FFC909] text-white md:py-2 py-3 md:px-3 px-5  flex items-center space-x-4 justify-center">
                  <div className="mx-1 text-[#710A85] text-base  ">
                    Join now
                  </div>
                </button>
                <div className="flex flex-row justify-evenly my-[15px]">
                  <div className="flex flex-row ">
                    <img
                      src="/eye.png"
                      className="h-[15px] w-[20px] self-center mr-[5px]"
                    />
                    <p className="text-white">2341</p>
                  </div>
                  <div className="flex flex-row">
                    <img
                      src="/heart.png"
                      className="h-[20px] w-[20px] self-center mr-[5px]"
                    />
                    <p className="text-[red]">2341</p>
                  </div>
                  <div className="flex flex-row">
                    <img
                      src="/star.png"
                      className="h-[20px] w-[20px] self-center mr-[5px]"
                    />
                    <p className="text-[yellow]">2341</p>
                  </div>
                </div>
              </div>
              <div className=" w-[250px] bg-[#710A85] rounded-lg flex  flex-col items-left my-[20px] border-[#FFC909] border-[4px] p-[10px]">
                <img
                  src="/delete.png"
                  className="h-[40px] w-[40px] absolute ml-[175px] mt-[5px]"
                />
                <img
                  src="/cardimg4.png"
                  className="h-[150px] w-full self-center mb-[10px]"
                />
                <p className="text-white font-bold text-[18px] mb-[10px]">
                  Story Name
                </p>
                <p className="text-white font-bold text-[14px] mb-[10px]">
                  Interactively brand client center through is customized value
                  good ideas.
                </p>
                <button className="bg-[#FFC909] text-white md:py-2 py-3 md:px-3 px-5  flex items-center space-x-4 justify-center">
                  <div className="mx-1 text-[#710A85] text-base  ">
                    Join now
                  </div>
                </button>
                <div className="flex flex-row justify-evenly my-[15px]">
                  <div className="flex flex-row ">
                    <img
                      src="/eye.png"
                      className="h-[15px] w-[20px] self-center mr-[5px]"
                    />
                    <p className="text-white">2341</p>
                  </div>
                  <div className="flex flex-row">
                    <img
                      src="/heart.png"
                      className="h-[20px] w-[20px] self-center mr-[5px]"
                    />
                    <p className="text-[red]">2341</p>
                  </div>
                  <div className="flex flex-row">
                    <img
                      src="/star.png"
                      className="h-[20px] w-[20px] self-center mr-[5px]"
                    />
                    <p className="text-[yellow]">2341</p>
                  </div>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </div>
      <img src="/cloud.png" className="md:mt-[-50px] mt-[-20px] w-full" />
      {/* <Footer /> */}
    </div>
  );
}
