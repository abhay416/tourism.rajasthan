import tourImg01 from "../images/tour-img01.jpg";
import tourImg02 from "../images/tour-img02.jpg";
import tourImg03 from "../images/tour-img03.jpg";
import tourImg04 from "../images/tour-img04.jpg";
import tourImg05 from "../images/tour-img05.jpg";
import tourImg06 from "../images/tour-img06.jpg";
import tourImg07 from "../images/tour-img07.jpg";

const tours = [
  {
    id: "01",
    title: "Amber Palace",
    city: "Rajsthan",
    // distance: 300,
    address:'Jaipur',
    price: 8511,
    maxGroupSize: 10,
    desc: "Architectural Buildings, Castles",
    reviews: [
      {
        name: "jhon doe",
        rating: 4.6,
      },
      {
        name: "jhon doe",
        rating: 5,
      },
    ],
    avgRating: 4.6,
    photo: tourImg01,
    featured: true,
    mapsrc:"//www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d56903.28652636946!2d75.78373547560315!3d26.95247406532744!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e9!4m5!1s0x396db34db37177a7%3A0xd09ef7ad34606e69!2sJaipur%20railway%20station%2C%20Railway%20station%2C%20Gopalbari%2C%20Jaipur%2C%20Rajasthan!3m2!1d26.918937999999997!2d75.7887458!4m5!1s0x396db04e77c71ae3%3A0x3031aa874c8fbea4!2sAmer%2C%20Jaipur%2C%20Rajasthan!3m2!1d26.9880088!2d75.861032!5e0!3m2!1sen!2sin!4v1744737507275!5m2!1sen!2sin"
  },
  {
    id: "02",
    title: "Jal Mahal",
    city: "Jaipur",
    // distance: 400,
    address:'Amer Rd, Jaipur, Rajasthan 302002',
    price: 2386,
    maxGroupSize: 8,
    desc: "Explore the “Pink City” of Jaipur on this all-day guided sightseeing tour. Visit historical monuments and landmarks including the Amber Fort, the Water Palace, Wind Palace, the City Palace, and more. Plus, there will be time to browse and shop for signature items such as precious gemstones, silver jewelry, bangles, and blue pottery.",
    reviews: [
      {
        name: "jhon doe",
        rating: 4.6,
      },
    ],
    avgRating: 4.5,
    photo: tourImg02,
    featured: true,
    mapsrc:"https://www.google.com/maps/embed?pb=!1m34!1m12!1m3!1d28456.041074809666!2d75.8046236239199!3d26.935051704533628!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m19!3e9!4m5!1s0x396db34db37177a7%3A0xd09ef7ad34606e69!2sJaipur%20railway%20station%2C%20Railway%20station%2C%20Gopalbari%2C%20Jaipur%2C%20Rajasthan!3m2!1d26.918937999999997!2d75.7887458!4m5!1s0x396db11be9767295%3A0x97d34f11a313abd2!2sJal%20Mahal%2C%20Jal%20Mahal%2C%20Amer%2C%20Jaipur%2C%20Rajasthan!3m2!1d26.9534584!2d75.84612349999999!4m5!1s0x396db111ee62fa23%3A0x462bcc2fda578b97!2sXV35%2BG8W%20Jal%20Mahal%20View%20Point%2C%20Band%20ki%20Ghati%2C%20Man%20Sagar%20Lake%2C%20Delhi%20Byepass%2C%20opp.%20Jal%20Mahal%2C%20Jal%20Mahal%2C%20Amer%2C%20Jaipur%2C%20Rajasthan%20302027!3m2!1d26.9538723!2d75.85832119999999!5e0!3m2!1sen!2sin!4v1744734378233!5m2!1sen!2sin",
  },
  {
    id: "03",
    title: "Mehrangarh Fort",
    city: "Jodhpur",
    // distance: 500,
    address:' Historical landmark in Jodhpur, Rajasthan',
    price: 3516,
    maxGroupSize: 8,
    desc: "A private tour of Jodhpur makes it easy to see the city’s top attractions in just a day. After pickup in your private, air-conditioned vehicle, head out to Jodhpur’s must-see attractions, including Mehrangarh Fort and the Umaid Bhawan Palace, all while learning about the city’s history and culture from your English-speaking driver. You'll then head out to traditional Bishnoi villages to learn about life in the desert.",
    reviews: [
      
    ],
    avgRating: 4.7,
    photo: tourImg03,
    featured: true,
    mapsrc:""
  },
  {
    id: "04",
    title: "Lake Pichola",
    city: "Udaipur",
    // distance: 500,
    address:'Rameshwar Ghat, City Palace Complex, Udaipur, Rajasthan, 313001, India',
    price: 2065,
    maxGroupSize: 8,
    desc: "Visit top attractions in Udaipur on this private full-day tour with your own private driver. Explore the City Palace on Lake Pichola, check out Hindu traditions at Jagdish Temple, delve into folk culture at Bharatiya Lok Kala Mandal, and take in the greenery of Gulab Bagh (Sajjan Niwas Garden). Have the flexibility to hire a local guide at major sites, and to purchase lunch or snacks when you want (own expense). Your tour includes a private driver and air-conditioned vehicle, and hotel pickup and drop-off.",
    reviews: [
      {
        name: "jhon doe",
        rating: 4.5,
      },
    ],
    avgRating: 4.9,
    photo: tourImg04,
    featured: true,
    
  },
  {
    id: "05",
    title: "Chand Baori (Step well)",
    city: "Jaipur",
    // distance: 500,
    address:'Abhaneri Road, Jaipur, Rajasthan 303326',
    price: 4747,
    maxGroupSize: 8,
    desc: "Conquer your fear and visit what’s often said to be the most haunted place in India on a private day trip to Bhangarh Fort from Jaipur. Explore the 17th-century ruins and hear the theories about why the village was deserted by its residents 300 years ago. Also admire the 1,000-year-old Chand Baori stepwell, famed for its precise geometrical pattern. Hotel pickup and drop-off are included, for your convenience.",
    reviews: [
      {
        name: "jhon doe",
        rating: 4.6,
      },
    ],
    avgRating: 4.6,
    photo: tourImg05,
    featured: false,
  },
  {
    id: "06",
    title: "Shri Ekling Ji Temple",
    city: "Udaipur",
    // distance: 500,
    address:'National Highway No 8, Kailashpuri, Udaipur, Rajasthan, 313202, India',
    price: 1000,
    maxGroupSize: 8,
    desc: "Visit the beautiful Udaipur City of Lakes in all its splendor. With intricately carved temples and palaces, the city of Udaipur will entice you to visit again. If you love exploring religious cultures than this is the perfect vacation for you.- Visit Eklingji, a little village with a number of ancient temples situated in a religious complex in the northern region of Mewar houses 108 temples chiseled out of sandstone and marble built in 734 AD. - Nagda is a small town in the Indian state of Rajasthan. Nagda is located besides Bagela Lake at a distance of 23 kms in the north-west of Udaipur on the way to Nathdwara. Nagda comprises many small and big temples, but the main attraction is gained by its 'Sahastra Bahu' Temples.",
    reviews: [
      {
        name: "jhon doe",
        rating: 4.6,
      },
    ],
    avgRating: 4.5,
    photo: tourImg06,
    featured: false,
  },
  {
    id: "07",
    title: "Holmen Lofoten",
    city: "France",
    distance: 500,
    address:'Somewhere',
    price: 99,
    maxGroupSize: 8,
    desc: "this is the description",
    reviews: [
      
    ],
    avgRating: 4.5,
    photo: tourImg07,
    featured: false,
  },
  {
    id: "08",
    title: "Snowy Mountains, Thailand",
    city: "Thailand",
    distance: 500,
    address:'Somewhere',
    price: 99,
    maxGroupSize: 8,
    desc: "this is the description",
    reviews: [
      {
        name: "jhon doe",
        rating: 4.6,
      },
    ],
    avgRating: 4.5,
    photo: tourImg03,
    featured: false,
  },
];

export default tours;
