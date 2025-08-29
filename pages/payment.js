import Image from "next/image";
import { Inter } from "next/font/google";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/footer";
import { useEffect, useState } from "react";
import { Api } from "@/services/service";
import { useRouter } from "next/router";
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
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_API_KEY);

// const inter = Inter({ subsets: ["latin"] });

export default function Payment(props) {
  const router = useRouter();
  const [showcard, setshowcard] = useState(false);
  const [plan1, setplan1] = useState(false);
  //   const [plandata, setplandata] = useState([]);
  const [showans, setshowans] = useState(null);
  //   const [planid, setplanid] = useState(null);
  // const [paymentid, setpaymentid] = useState(null);
  const [expire, setexpire] = useState(null);
  const [plantype, setplantype] = useState(null);
  // const [planroutid, setplanroutid] = useState(null);
  const [res, setres] = useState(null);
  //   const [price, setPrice] = useState("0");
  //   const [clientSecret, setClientSecret] = useState("");
  console.log(router);
  console.log("routerquary", router.query);
  //   const paymentid=router.query.payment_intent_client_secret;
  //   const planroutid=router.query.id;
  //   console.log(paymentid)
  const planid = router.query.planid
  const month = router.query.month
  const price = router.query.price
  const currency = router.query.currency
  const clientSecret = router.query.clientSecret

  //   const payment = (id) => {
  //     const data = {
  //       price: id,
  //     };
  //     console.log(data);
  //     // console.log(storydata)
  //     props.loader(true);
  //     Api("post", `poststripe`, data, router).then(
  //       (res) => {
  //         props.loader(false);
  //         console.log("Payment called", res);
  //         setClientSecret(res.clientSecret);
  //         setPrice(res.price);
  //         // setratingno(res.data.newresponse.rating)
  //       },
  //       (err) => {
  //         console.log(err);
  //         props.loader(false);
  //         props.toaster({ type: "error", message: err?.message });
  //       }
  //     );
  //   };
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

  return (
    <div className="w-full bg-[#710A85]">
      {clientSecret && (
        <div>
          <Elements options={options} stripe={stripePromise} key={clientSecret}>
            {/* <PaymentElement
                  options={{
                    layout: "tabs",
                    paymentMethodOrder: ["apple_pay", "google_pay", "card"],
                  }}
                > */}
            <CheckoutForm
              price={price}
              loader={props.loader}
              // currency={settings.settingsData.currency}
              currency={currency}
              planid={planid}
              month={month}
            />
            {/* </PaymentElement> */}
          </Elements>
        </div>
      )}
    </div>
  );
}
