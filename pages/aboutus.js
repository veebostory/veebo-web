import Image from "next/image";
import { Inter } from "next/font/google";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/footer";
import Head from "next/head";
import { useTranslation } from 'react-i18next';
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { Api } from "@/services/service";

const inter = Inter({ subsets: ["latin"] });

export default function aboutus(props) {
  const router = useRouter();
  const [usercurdata, setusercurdata] = useState();
  const [savalocal, setsavelocal] = useState();
  useEffect(() => {
    const user = localStorage.getItem("userDetail");
    setsavelocal(JSON.parse(user))
    // props.loader(true);
    if (user) {
      getuserbyid()
    }
  }, [])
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
  console.log("user==>", savalocal);
  console.log(usercurdata)
  const { t } = useTranslation();
  return (
    <div className="w-full bg-white">
      <Head>
        <title>
          About Veebo Story | Story Writing and Reading Site for Kids and Young
          People
        </title>
        <meta
          name="description"
          content="Learn more about Veebo Story, the ultimate story writing and reading site for young people and kids. Discover our mission to inspire creativity and provide a safe platform for storytelling."
        />
      </Head>
      {/* <Navbar /> */}
      {/* <div className="flex md:max-w-7xl mx-auto w-full justify-between items-center ">
      <div className="bg-[url('/bg.png')] w-full h-[700px] bg-no-repeat">
      </div>
      </div> */}
      <div
        className="md:h-screen  w-full flex md:justify-start md:items-center items-end z-40 md:mt-[-20px] mt-[-30px]"
        style={{
          backgroundImage: `url("/bg.png")`,
          backgroundSize: "100% 100%",
          backgroundPosition: "center",
        }}
      >
        <div className="flex md:max-w-7xl mx-auto w-full justify-between items-center pb-[40px] md:pb-[0px]">
          <div className="md:flex md:flex-row flex-col  w-full md:justify-between">
            <div className=" md:self-center md:w-[50%]  mt-[80px] px-[20px]">
              <h1 className="md:text-[36px] text-[24px] font-rockwell text-[#710A85] font-bold md:leading-[55px]">
                {/* Let’s know more<br />About us ! */}
                {t('About Veebo Story')}
              </h1>
              <p className="text-[#550964]  font-htowert md:leading-[35px] text-[18px] my-[20px]">
                {t('about at')}
              </p>
              <div>
                {savalocal && usercurdata?.paymentid ?
                  <button className="bg-[#710A85] text-white md:py-2 py-3 md:px-3 px-5 rounded-lg flex items-center space-x-4  md:hover:scale-[110%] md:duration-[500ms]" onClick={() => {
                    router.push(`/read`);
                  }}>
                    <div className="mx-1 text-white text-base  md:hover:text-[#FFC909]">
                      {t('Know more')}
                    </div>
                  </button> :
                  <button className="bg-[#710A85] text-white md:py-2 py-3 md:px-3 px-5 rounded-lg flex items-center space-x-4  md:hover:scale-[110%] md:duration-[500ms]" onClick={() => {
                    router.push(`/pricing`);
                  }}>
                    <div className="mx-1 text-white text-base  md:hover:text-[#FFC909]">{t('Join')}</div>
                  </button>}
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
              <img src="/aboutbg.png" className="my-[30px] px-[15px]" />
            </div>
          </div>
        </div>
      </div>
      <div
        className="  w-full flex md:justify-start md:items-center items-end z-40 md:mt-[-20px] mt-[-10px]"
        style={{
          backgroundImage: `url("/bg2.png")`,
          backgroundSize: "cover",
          // backgroundPosition: "center",
        }}
      >
        <div className="flex md:max-w-7xl mx-auto w-full justify-between items-center  md:my-[110px] mt-[50px] md:mb-[20px] mb-[20px] px-[20px] flex-col">
          <p className="md:text-[30px] text-[24px] font-rockwell text-[#710A85] font-bold md:leading-[55px] md:mt-[-20px] md:mb-[30px]">
            {t('Join now to know more About us!')}
          </p>
          <div className="md:flex md:flex-row flex-col w-full md:justify-between">
            <div className="   md:mt-[30px] mt-[20px]">
              <h2 className="md:text-[30px] text-[24px] font-rockwell text-[#710A85] font-bold ">
                {t('Who We Are')}
              </h2>
              <p className="text-[#710A85] text-[18px] font-htowert my-[20px] md:w-[500px]">
                {t('Veebo Story was')}
              </p>
              {/* <div>
                <button className="bg-white text-white md:py-2 py-3 md:px-3 px-5 rounded-lg flex items-center space-x-4 ">
                  <div className="mx-1 text-[#710A85] text-base  font-bold">
                    Learn more
                  </div>
                </button>
              </div> */}
            </div>
            <div className="">
              <img src="/aboutcardimg.png" className="md:mx-[10px] mr-[10px]  hover:scale-[0.98] hover:rotate-3 transition duration-300" />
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
        <div className="flex md:max-w-7xl mx-auto w-full justify-between md:items-center md:my-[130px] mt-[50px] md:mb-[90px] mb-[60px] px-[20px] flex-col ">
          <p className="md:text-[30px] text-[24px] font-rockwell text-white font-bold md:leading-[55px] md:mt-[-20px] md:mb-[30px]">
            {t('Our Journey story')}
          </p>
          <div className="md:flex md:flex-row flex-col w-full md:justify-between ">
            <div className=" md:self-center  md:mt-[0px] ">
              <h2 className="md:text-[30px] text-[24px] font-rockwell text-white font-bold md:leading-[55px]">
                {/* Our Journey<br /> story */}
                {t('What We Offer')}
              </h2>
              <p className="text-white text-[18px] font-htowert my-[20px] md:w-[500px]">
                {t('Veebo Story offers a range of features designed to enhance the storytelling experience:')}<br />- {t('Story Writing Tools: Our platform provides intuitive writing tools that make it easy for users to draft, edit, and publish their stories.')}<br /> - {t('AI Story Generator: This innovative tool helps users generate stories by providing a few key details, making it easier to overcome writer’s block and find inspiration.')}<br /> -{t('Extensive Story Library: Users can explore a wide variety of stories written by their peers, offering endless opportunities for reading and enjoyment.')}<br /> - {t('Community Engagement: Veebo Story fosters a sense of community by allowing users to connect, share feedback, and participate in writing challenges.')}
                <br />-{t('Safe Environment: We prioritize the safety and well-being of our users, ensuring a secure and child-friendly platform.')}
              </p>
              {/* <div>
                <button className="bg-white text-white md:py-2 py-3 md:px-3 px-5 rounded-lg flex items-center space-x-4 ">
                  <div className="mx-1 text-[#710A85] text-base  font-bold">
                    Learn more
                  </div>
                </button>
              </div> */}
            </div>
            <div className="md:pt-0 pt-10  md:flex">
              <img src="/image5.png" className="md:mx-[10px] md:mr-[10px] md:hover:scale-[110%] md:duration-[500ms] " />
            </div>
          </div>
        </div>
      </div>
      <img src="/cloud.png" className="md:mt-[-60px] mt-[-40px] w-full" />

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
            <p className="text-[#F39C12] text-[16px] font-rockwell">{t('GET IN TOUCH')}</p>
            <h2 className="text-[#550964] md:text-[30px] text-[24px] font-bold my-[20px] font-rockwell text-center">
              {/* Needs Help? Let’s Get in Touch */}
              {t('Get in Touch with Veebo Story')}
            </h2>
            <p className="text-[#550964] md:w-[500px] text-center text-[18px] px-[20px] font-htowert">
              {t('Ready')}
            </p>
            <button className="bg-[#710A85] text-white md:py-2 py-3 md:px-5 px-5 rounded-lg flex items-center space-x-4 md:my-[30px] my-[20px]  md:hover:scale-[110%] md:duration-[500ms]" onClick={() => router.push(`/contact`)}>
              <div className="mx-1 text-white text-base  md:hover:text-[#FFC909]">{t('Contact us')}</div>
            </button>
          </div>
        </div>
      </div>
      {/* <Footer /> */}
    </div>
  );
}
