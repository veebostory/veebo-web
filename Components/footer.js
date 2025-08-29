import React from "react";
import Image from "next/image";
import { useRouter } from "next/router";
import { useTranslation } from 'react-i18next';
import Link from "next/link";

function Footer() {
  const router = useRouter();
  const { t } = useTranslation();
  return (
    <>
      <footer className="bg-black text-white  py-2">
        <div className="md:max-w-7xl mx-auto w-full md:px-5">
          {/* <div className='flex md:items-left items-center md:flex-row flex-col max-w-7xl mx-auto mb-10 justify-between px-10 py-10 border-b-2 border-gray-100'>
            <div className='md:text-4xl text-2xl  '>
              Make your dreams a <span className='text-amber-500'>reality</span>
            </div>
            <button className="bg-amber-500 text-white md:py-3 py-3 md:px-10 px-5 rounded-tr-lg flex items-center w-44  md:w-52 space-x-4 md:mt-0 mt-5 ">
              <div className='mx-1 text-black text-base -mr-2' >
                Work with us
              </div>
              <Image
                // src="/Arrow.png"
                className="cursor-pointer"
                width={20}
                height={20}
              />
            </button>
          </div> */}
          {/* <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2  md:gap-8 gap-2 md:place-items-start place-items-center justify-start md:flex mt-10 mb-10"> */}
          <div className="flex md:justify-start justify-center md:items-start items-center">
            <Image
              src="/Logo3.png"
              width="205"
              height="75"
              className="cursor-pointer"
              priority
            />
          </div>
          <div className="max-w-7xl mx-auto
           px-4 sm:px-6 lg:px-0 
           grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 md:gap-8 gap-2 md:place-items-start place-items-center justify-between mt-5 mb-10">
            {/* <div className="mb-8">
              <Image
                src="/Logo.png"
                width="205"
                height="75"
                className="cursor-pointer"
                priority
              /> */}
            <div className="mb-8  flex md:items-start flex-col justify-center">
              <h3 className="text-xl font-semibold mb-4 text-center md:text-start ">
                {/* ABOUT THE COMPANY */}
                {t('ABOUT THE COMPANY')}
              </h3>
              <p className="text-center md:text-start">
                {/* Sapien luctus lesuada sentus pharetra nisi quisuea aenean eros
                mus magnis arcu vehicula nascetur feugiat */}
                {/* At Veebo Story, our mission is to inspire and nurture the creativity of young writers and readers. We believe that storytelling is a powerful tool for self-expression and imagination. */}
                {t('At Veebo Story, our mission is to inspire and nurture the creativity of young writers and readers. We believe that storytelling is a powerful tool for self-expression and imagination.')}
              </p>
              <div className="flex md:gap-5 gap-7 mt-5 justify-center ">
                <Image
                  src="/facebook.png"
                  width="10"
                  height="10"
                  className="cursor-pointer"
                  priority
                />
                <Image
                  src="/twitter.png"
                  width="20"
                  height="10"
                  className="cursor-pointer"
                  priority
                />
                <Image
                  src="/instagram.png"
                  width="20"
                  height="10"
                  className="cursor-pointer"
                  priority
                />
              </div>
            </div>

            <div className="mb-8  flex md:justify-start justify-center md:items-start items-center flex-col md:justify-self-end">
              <h3 className="text-xl font-semibold mb-4">
                {/* Our Services */}
                {t('Our Services')}
              </h3>
              <ul className="list-none">
                <li>
                  <Link href="/" className="hover:text-gray-400">
                    {/* Home */}
                    {t('Home')}
                  </Link>
                </li>
                <li>
                  <Link href="/aboutus" className="hover:text-gray-400">
                    {/* About us */}
                    {t('About us')}
                  </Link>
                </li>
                <li>
                  <Link href="/write" className="hover:text-gray-400">
                    {/* Write */}
                    {t('Write')}
                  </Link>
                </li>
                <li>
                  <Link href="/read" className="hover:text-gray-400">
                    {/* Read */}
                    {t('Read')}
                  </Link>
                </li>
                {/* <li>
                  <a href="#" className="hover:text-gray-400">
                    Activity
                  </a>
                </li> */}
                <li>
                  <Link href="/pricing" className="hover:text-gray-400">
                    {/* Pricing */}
                    {t('Pricing')}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="mb-8  flex md:justify-start justify-center md:items-start items-center flex-col md:justify-self-end">
              <h3 className="text-xl font-semibold mb-4">{t('Quick link')}</h3>
              <ul className="list-none">
                <li className="w-full md:text-start text-center">
                  <Link href="/terms-and-conditions" className="hover:text-gray-400">
                    {t('Terms and condition')}
                  </Link>
                </li>
                <li className="w-full md:text-start text-center">
                  <Link href="/privacy-policy" className="hover:text-gray-400">
                    {t('Privacy Policies')}
                  </Link>
                </li>
                <li className="w-full md:text-start text-center">
                  <Link href="/community-content-and-guidelines" className="hover:text-gray-400">
                    {t('Community Content & Guidelines')}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="mb-8  flex md:justify-start justify-center md:items-start items-center flex-col md:justify-self-end">
              <h3 className="text-xl font-semibold mb-4">{t('Contact us')}</h3>
              <div className=" w-full  md:flex ">
                <button className="bg-[#FFC909] text-white md:py-2 py-3 md:px-3 px-5 rounded-lg flex items-center space-x-4 md:hover:scale-[110%] md:duration-[500ms]" onClick={() => router.push('/contact')}>
                  <div className="mx-1 text-black text-base md:hover:text-white ">{t('Know more')}</div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
