// pages/api/get-ip.js

export default function handler(req, res) {
  const ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress;
  res.status(200).json({ ip });
}

// pages/api/get-country.js

// export default async function handler(req, res) {
//     const ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress;
    
//     try {
//       const response = await fetch(`https://ipinfo.io/${ip}/json?token=<YOUR_API_KEY>`);
//       const data = await response.json();
//       const country = data.country;
//       res.status(200).json({ country });
//     } catch (error) {
//       res.status(500).json({ error: 'Failed to fetch country information' });
//     }
//   }
  
