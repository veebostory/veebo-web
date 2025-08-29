// pages/index.js

import axios from 'axios';
import { useEffect, useState } from 'react';

export default function Home() {
  const [ip, setIp] = useState('');

  useEffect(() => {
    const fetchIp = async () => {
      const res = await axios.get("https://ipinfo.io/?format=jsonp");
      console.log(res.data);
      // console.log(ip)
      // const res = await fetch('/api/get-ip');
      // const data = await res.json();
      // setIp(data.ip);
    };

    fetchIp();
  }, []);

  return (
    <div>
      <h1>Your IP Address</h1>
      <p className='text-black'>{ip}</p>
    </div>
  );
}
