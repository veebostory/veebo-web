import Image from "next/image";
import { Inter } from "next/font/google";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/footer";
import { useState } from "react";
import { Api } from "@/services/service";
import { useRouter } from "next/router";
import { useTranslation } from 'react-i18next';
import { validateEmailAddress } from "@/services/validator";

const inter = Inter({ subsets: ["latin"] });


export default function Contact(props) {
  const { t } = useTranslation();
  const router = useRouter();
  const [contactdata, setcontactdata] = useState({
    email: "",
    name: "",
    subject: "",
    message: "",
  });
  const submit = (e) => {
    e.preventDefault();
    if (!(validateEmailAddress(contactdata.email, props.toaster))) {
      return
    }
    const data = {
      email: contactdata.email,
      name: contactdata.name,
      subject: contactdata.subject,
      message: contactdata.message,
    };
    console.log(data);
    props.loader(true);
    Api("post", "postcontact", data, router).then(
      (res) => {
        console.log("res================>", res);
        props.loader(false);
        props.toaster({ type: "success", message: 'Submitted successfully' });
        setcontactdata({
          email: "",
          name: "",
          subject: "",
          message: "",
        });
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
      {/* <div className="flex md:max-w-7xl mx-auto w-full justify-between items-center ">
      <div className="bg-[url('/bg.png')] w-full h-[700px] bg-no-repeat">
      </div>
      </div> */}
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
            <div className=" md:self-center  mt-[20px] pl-[20px]">
              <p className="md:text-[30px] text-[24px] font-rockwell text-[#710A85] font-bold md:leading-[55px] md:w-[70%]">
                {t('You can contact us anytime.')}
              </p>
              <p className="text-[#550964] text-[18px] font-htowert my-[20px] md:w-[70%]">
                {t('Helping')}
              </p>
              {/* <div>
                <button className="bg-[#710A85] text-white md:py-2 py-3 md:px-3 px-5 rounded-lg flex items-center space-x-4 ">
                  <div className="mx-1 text-white text-base  ">{t('Join')}</div>
                </button>
              </div> */}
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
              <img src="/contactimg.png" className="my-[30px] px-[15px]" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex md:max-w-7xl mx-auto w-full justify-between items-center ">
        <div
          className=" w-full flex md:justify-start md:items-center items-end  md:mt-[70px] mt-[0px] py-[50px] "
          style={{
            backgroundImage: `url("/bg4.png")`,
            backgroundSize: "100% 100%",
            // backgroundPosition: "center",
          }}
        >
          <form
            className="flex items-center flex-col justify-center w-full md:my-[30px] px-[40px]"
            onSubmit={submit}
          >
            <p className="text-[#F39C12] text-[16px] font-rockwell">{t('GET IN TOUCH')}</p>
            <p className="text-[#550964] md:text-[36px] text-[24px] font-bold my-[20px] font-rockwell">
              {t('Needs Help? Let’s Get in Touch')}
            </p>
            <div className="flex flex-row w-full justify-between mt-[20px]">
              <input
                className="w-full py-[15px] mr-[10px] text-black outline-none px-[10px]"
                placeholder={t('Your name')}
                value={contactdata.name}
                onChange={(text) => {
                  setcontactdata({
                    ...contactdata,
                    name: text.target.value,
                  });
                }}
                required
              ></input>
              <input
                className="w-full py-[15px] ml-[10px] text-black outline-none px-[10px]"
                placeholder={t('Your email')}
                value={contactdata.email}
                onChange={(text) => {
                  setcontactdata({
                    ...contactdata,
                    email: text.target.value,
                  });
                }}
                required
              ></input>
            </div>
            <input
              className="w-full  py-[15px] px-[10px] text-black outline-none mt-[20px]"
              placeholder={t('Subject')}
              value={contactdata.subject}
              onChange={(text) => {
                setcontactdata({
                  ...contactdata,
                  subject: text.target.value,
                });
              }}
              required
            ></input>
            <textarea
              className="w-full  py-[10px] px-[10px] text-black outline-none mt-[20px] h-[150px]"
              placeholder={t('Message')}
              value={contactdata.message}
              onChange={(text) => {
                setcontactdata({
                  ...contactdata,
                  message: text.target.value,
                });
              }}
              required
            ></textarea>

            <button
              className="bg-[#F39C12] text-white md:py-2 py-3 md:px-20 px-5  flex items-center space-x-4 md:my-[30px] my-[20px]  md:hover:scale-[110%] md:duration-[500ms]"
              type="submit"
            >
              <div className="mx-1 text-white text-base  md:hover:text-[#710A85]">{t('Submit')}</div>
            </button>
          </form>
        </div>
      </div>
      <img src="/cloud.png" className="md:mt-[-50px] mt-[-20px] w-full " />
      {/* <Footer /> */}
    </div>
  );
}
