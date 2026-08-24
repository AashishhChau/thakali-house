export const restaurantInfo = {
  name: "Thakali House",
  tagline: "Authentic Nepali Flavors, Served With Love",
  phone: "+977 98XXXXXXXX",
  whatsappNumber: "+97798XXXXXXXX", 
  email: "hello@thakalihouse.example.com",
  address: "Krishna Galli Marg, Lalitpur, Kathmandu Valley, Nepal",
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1766.0!2d85.3157!3d27.6710!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjfCsDQwJzE1LjYiTiA4NcKwMTgnNTYuNSJF!5e0!3m2!1sen!2snp!4v0",
  mapsDirectionsUrl: "https://maps.google.com/?q=Krishna+Galli+Marg+Lalitpur+Kathmandu",
  social: {
    instagram: "https://instagram.com/thakalihouse",
    facebook: "https://facebook.com/thakalihouse",
  },
  hours: [
    { days: "Sunday – Friday", lunch: "11:00 AM – 3:00 PM", dinner: "5:00 PM – 10:00 PM" },
    { days: "Saturday", lunch: "12:00 PM – 3:30 PM", dinner: "5:00 PM – 10:30 PM" },
  ],
  // Used to power the frontend "Open Now / Closed Now" indicator.
  // 0 = Sunday ... 6 = Saturday, times in 24h.
  weeklySchedule: {
    0: [{ open: 8, close: 22 }],
    1: [{ open: 8, close: 22 }],
    2: [{ open: 8, close: 22 }],
    3: [{ open: 8, close: 22 }],
    4: [{ open: 8, close: 22 }],
    5: [{ open: 8, close: 22 }],
    6: [{ open: 8, close: 22.5 }],
  },
};
