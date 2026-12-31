import type {
  CategoryItem,
  CollectionItem,
  CommunityPhoto,
  Destination,
  DistrictPath,
  HeroSlide,
  Language,
  MapPin,
  ProvinceItem,
  RouteLeg,
  RouteStop,
  TravelStory,
} from '../types/atlas';

export const IMAGES = {
  heroSigiriya:
    'https://lh3.googleusercontent.com/aida/ALJJyrCPEbRT6Ru0Kt3el-FDB2olejtEohAXrYzvm_g5-yqHqYaz5ieV_xz_uK5_CQkbdjOiOHPk481zqoAD8EjCLIZUKbo2TLrk2zaJrYeNi_-_1GzkyfUwnyrTR5Zm0db_BHuqvxK-BI5ppb9AUW7UjQPbqRlavGCnhob8Bux1SMxZk-dYQcVq2NmTQQf-J669lWf9SeIHGssKv8fxj6gXTFMpqKaSO-U0vSQR1zk0fPCkiEaTPeWGGIbh',
  heroEllaTrain:
    'https://lh3.googleusercontent.com/aida/ALJJyrDv1VJvZ00Hh6Nlf_122NDQ-Bo_FDayB21dwIaPjzLdbpRzGqwRs0o802FhLjPxWdu8sIV-QcNK6-Yej5CsweKbJK0IZ6AemmD9Bbv1O_x3dtcRC1w5L-OLEQKX7TJTWi6BJy7f7YmIhHvDIpJpv4cujBdVyM-N_YzVAF1KzcQla3THagu3rdg-ASbLQX-yEfxDwwVb-CAaLhP2BzkuEmHWKYUGp9SqW_koKOcmZpkgh8Mz3noPJR16X1c',
  destNineArches:
    'https://lh3.googleusercontent.com/aida/ALJJyrDZtpGughqdaPd-mAi0oNw9hhpLwBjPIDNc807B-PeU8a2bYjX1bjhQVKrR6DsBdlMGjOuRbHo3DjdfbW00ou9HB83sPyboyUkwGI0BHQZ7nwziU5l_PP0F99Fnioc_ByNR-NESLRq_qdBZH7sP59BueXNWtprel4k4qWCtiP357gKtgVn1IgcUikJ6aASPT3G2Y7hOcrpu7iQS7HxPrS0wR27x_lZdF-3FaQ5iaK2VYGQoI8iKL0Hc9hw',
  destMirissaCoconut:
    'https://lh3.googleusercontent.com/aida/ALJJyrDIBNXi30qRs3qvDQEJLZ-LWkMLegNad93mhIaBeWNl_zRj-VfI3TJ3hTox7sJYBh_EQIK1vz_zLcXrjZ6-WqRvyUWFHf_ey01-Erts2OKOOEm1X2pWlTKlVuxMUYVDd0g0M8532l8GGSnU5DttBmiZ1Glmt9pvVDjdFPp-M89lWqtUdlu4ZmiYePTy_x6tWSocs1hz-u_E_2Hd1xCWDTdqB2CalPyi8aoMjxELnuEqoEhyf3jOCzAWkNYy2GClJw',
  destGalleFort:
    'https://lh3.googleusercontent.com/aida/ALJJyrBbxFlNdUTmjadc8fXJdCXOUnhaOuxXDB-46WQglegY1tel73Fd1kk351rKeL8oq6VuPnLRm4nzoKQYXRkLRp5ZJf-ZvSwtCsD_6t8LVizZlauhqF38FfscMLDF0FjsVBiVYRZUk1GWKM_0A5K-Zpf1UxP7ELjmFszoQ3E42eiPKI7ppjpWHodB25dagnRqtueOHnzdN82O3qQEZN9dORTwcKkX-ksHeWQ6aQdno_IWUZnBvYUE1hd7AQ',
  destDiyaluma:
    'https://lh3.googleusercontent.com/aida/ALJJyrBN0yukyDAqdFC0MbdpSDQ26zv-zBkiEuCCD-VKDY-kJg8i9a5LiOh9_WRMLOZMPlj8dZcoPGlTVecuHt0UZCMOQhGZ8ACZIk8h6sTMO6LpeTIFo89Nri5BtQpiptxASpPzMVytt2GOM47vwLe4e74fG6e2MxOn9P0aTgiMiE0ZYXDd2EYsLjR0oc9n_F25FeEpzjLfXDqM-to54w0XdvKXVJwWfftJLpO2MQY8bfTFdLLDhOZpMk4',
  destKandyTemple:
    'https://lh3.googleusercontent.com/aida/ALJJyrDdOCAnCOrllhFRS3a1c39twa-Sd1TC7vhNhtYvmVc9FIouPzR3d0UCxEBHywjTFYp8aNCpRj2IQnFBKoR0YVjdPXT9Crxmpj0U9n0r3052VEYTZ8pwoA0o2MTruq_4A2Na2_8BldSK1KK4BbXo3glIQKfJOCbT6nQvZxC5Yw2S1bKMVbc0cM2St7lVicaz9YgRg1Xh4V4w7-ThjljPA9NtgppjOdB_5uAzzM_6roqEvAA2zQg_Yn4Yx-AvBg',
  destHortonPlains:
    'https://lh3.googleusercontent.com/aida/ALJJyrDPLn8z2sm2ZfajQyHjPUoEY_kGvLKztvSvdX47T_XlzYeRqBob-cq5s16_K4yA7Z72ITU6LpKVCmjH4I6x2LtR_nzAVJZ0q6ByeJ1s-OlKyz86jb7JjTgAAi6V_HfiTYdP_zq89eiBdfS-J9Qnr-oMNf2QtlxPD5BjPkD1HxY1ifGSv30L0tyli3Sc5R3SBrCszQt_hnpHhxrdA2NC2o37xW1PR-lVjK-VYtMEis3Sz_Ul2j_0qRxr1iXvVs4',
  destYalaLeopard:
    'https://lh3.googleusercontent.com/aida/ALJJyrCQ14FbWwB1W8bKx49wHUpM-N3CYDZ2WDT3QwBztNhsnRZpWdM5lBOl-Y1X-j7xuYb4G_IP7xyIWfv_zqzY7llO8EfNUn_U388tSGovH9KWcrdD9wXG0caZUj5dNc9hIfhvnzZID_swkJKOp2edVL-sf05L4xZaUZJIcZbstEklfVmnXMK5xL3thnd_UvKT7hd8oVyz81cT4fIkZpM2oAkN6F01eEsBF6lWo4WMyTAfX6Mfk1pEKsnkZeY6hg',
  gemChariotPath:
    'https://lh3.googleusercontent.com/aida/ALJJyrAxrblTG_q5MUw2_qr4WDZgqzc6XTZCFdwPFtziQcMtQ85TURtLeHB_6oQGyeRCPM_VreHEK4_OQ0gUzt68buTgI5QC0GFOklo94pjS4rR4MQN_oSzzIomlA1RqBcsdvSQ3e4SFsXUQ_FF3DE9e2-cDvMYMOtsxVfysJhWndIfbJUmXuT_-gGcc385bY_-DozPd37MqWYSH2DmnLO7aruALPbI_K-83OZungUsP9aiFnH63hE2GAWYmkvsg',
  gemMandaramNuwara:
    'https://lh3.googleusercontent.com/aida/ALJJyrCCLiifJSrm2AmY23E9qMR6t_exEJa9yukEf59RUOD0WcDxQ86RkaurHWzh6pE62bLKstOg5KUK_aj02k0qC5tpXT21PCMsTgAcDHuQrqD0QeRHnYFvfXOmct66Kkl7a34yTgpU8GFL4edQLw7tx4RyVa-hySoM91_GGqGVWQ7QZoytVszIepXRNqPxKAisgl4XnaaV7WzdDOR_ULCiZq5abQjSClNXDa81y9MWQiIGcFOf-YPXL6kjtgypkXAo',
  gemGalbodaFalls:
    'https://lh3.googleusercontent.com/aida/ALJJyrCgjVsNJLow3X2ekwa3ikrSHuo6phMVgKmZNzmdFcaF_vDtvXvnyvA6Reeihom9tCJf3mVZtY9AYetLoaWlcm3ppsz6V-p6KZvG0nmmop_rJC8uuzUm1L-z-VFoFzB-6cW_bWOisKYKa0NWr5JbqUE01mxl0B_E36LsulcfdNQQdUysCkPmwZDnb4BhJY2--V2Tgb2W8kM868LJg--Rry--_Fx7rGh2oVaM96rhkFh3O-_An6GMLQiqYHyMVw',
  gemRiverston:
    'https://lh3.googleusercontent.com/aida/ALJJyrBvn__T4w_G3z_HWfbawQPLTrpgxmhJIcySXlA8a1hEmcNNY5pqXdabxp8yCh-j4CTZBlYql9Eibzrv5eq8R9052oWSjoRFDlR6cfES4fiU3LqDYb1Y2PELQxgWUDg5b_8Oy_Tp8h1B8cB79lQZ3s_4Zhc5QUpA2FIXb49q_0WY4bkb1a0x4KlN6qPL0zESLl8kdt5aMBEcgtVZFw29gHiFYJMuYXKpj43ZbGNTns3c0rmjJMZmu3Q',
  gemKudumbigala:
    'https://lh3.googleusercontent.com/aida/ALJJyrBrzBFcjzvG6cOvOt9v7Bs37YNQ3_SVhliMMVxOqvPEQNve8LcR2EE5zaRcpgsMPHGDwyQoO_TNMLqVHHDLjZ7ffwL8MQhz9YqU8p8Lj5Qw02qW6U8jXYglsjyDXtRytN1w9gtrWF9PrKHuJgcOE5QU3_RmsUdMRzseBP1s-tb3dL4Zkk2sZsImB3tMA6dyxlGkEfX9Lj1iSqZPQPGdJrXoWHxeL5BP-4ynLxN5Zf6FzyZDGYl-YHMUUs0',
  provJaffnaNorth:
    'https://lh3.googleusercontent.com/aida/ALJJyrBbazoR2PVbVHLJKpR4ASOlOJGupLYYK_Jw18wJoPi9dlBh0Cn_JEfr8gL2gg_MpDyvFaA00t2zlz8ZGjATXbFre7qRHLw3wYhfBi8wQy0nXZ2Vd1Bwo9i33Gw09SQwEQU_t76pO-qjXHrmAwi1VJazcUkFG_Hf6iA-8oMKY1h8CbdjKq7dfey7NK4zjHmDSF1cQ0PKBMOntrUAgVykQNkhuf236R77I8yJMep_BYfeduRLuA-W3VwWVM8P',
  provTrincoEast:
    'https://lh3.googleusercontent.com/aida/ALJJyrD2zd8RsdNVPYLl8G5kixj6rpXqceCY0cdIQ2eXBChCF6ExJ9Y5prFKQkQw_nlycxT1KyTvtw-VaBNXdb_cdGZ9l2afK06mno844oWbt8nzh-kI4yGX9z0s7_xcRlEdJeNebhMElhn3VuYXNrD6FeJNJSywu6_TXH2XAZjEeerG2b0wZE_p3iSFFntyn5nb4nJqAftmb2hJrWrXbQa2kR_aqw0cOD5DLuH58CfHmx3S0vq_G59V6LBozLXe',
  tripTeaTrain:
    'https://lh3.googleusercontent.com/aida/ALJJyrCjnwMjfkPrjwZbHp4AaIkJ5ODLBii1wuq3DTB7IVK-oIc5PACO4N6yYnba7atakIYRa5VJtYze9KakQ-EEFYJ6205IHTKoxaKiqq_heGOahiHxZ-oxluYnaqgGMI3Wt8mi1iWOVmewWv0bCdVrnC-sRXIkEAkMmUPT1gPj3iwSXaZggETIE-JQKZ4MnwzltIJ4Ste3VIojC3T6x9sGez-6E4c81izkohr68KRnp9-4R6vu2JXGE58G5w',
  storySouthCoast:
    'https://lh3.googleusercontent.com/aida/ALJJyrA7YtHk7QE0_fUrfBiBIbtMSREfdEoVzXGfexTCieu5HfXAw9VgM9EXWFMcjYITyvbhY3Z9N2bB6nKwJXltmKGod6ElEcqj--R7PPB7eLnd1eZCpWywvpzjsTAvn9_yDLBG5X_zRnfgrPT4E9coQlbewRrDG_5q7L2vRDbmTr_mPF_jgoZ_98lH0L5U7POmLPDE2pWqH9E8mg5wcmgD3SA4ErQm44tc5iF8p3V4OtmCYxDEt8Y-uDkfeEmaOw',
};

export const UI_COPY: Record<
  Language,
  {
    kicker: string;
    heroLine1: string;
    heroLine2Prefix: string;
    heroAccent: string;
    heroSubtitle: string;
    searchPlaceholder: string;
    searchBtn: string;
    catHeading: string;
    popularKicker: string;
    popularHeading: string;
    viewAll: string;
    mapKicker: string;
    mapHeading1: string;
    mapHeading2: string;
    mapSubtitle: string;
    hiddenHeading: string;
    hiddenSubtitle: string;
    provinceHeading: string;
    plannerHeading: string;
    plannerSubtitle: string;
    planBtn: string;
    escapesHeading: string;
    storiesHeading: string;
    communityHeading: string;
    newsletterHeading: string;
  }
> = {
  en: {
    kicker: 'DISCOVER THE PEARL OF THE INDIAN OCEAN',
    heroLine1: 'Discover the',
    heroLine2Prefix: 'Beauty of',
    heroAccent: 'Sri Lanka.',
    heroSubtitle: 'From misty mountains to golden coastlines, discover extraordinary places across the island.',
    searchPlaceholder: 'Where do you want to go?',
    searchBtn: 'Search',
    catHeading: 'What are you looking for?',
    popularKicker: 'POPULAR PLACES',
    popularHeading: 'Places everyone is exploring',
    viewAll: 'View all destinations',
    mapKicker: '25 DISTRICTS • 9 PROVINCES',
    mapHeading1: 'One island.',
    mapHeading2: 'Endless discoveries.',
    mapSubtitle: 'Explore Sri Lanka district by district and find your next unforgettable destination.',
    hiddenHeading: 'Beyond the usual.',
    hiddenSubtitle: "Uncover Sri Lanka's lesser-known treasures.",
    provinceHeading: 'Explore Sri Lanka by region',
    plannerHeading: 'Your journey, your way.',
    plannerSubtitle: 'Discover destinations, save your favourite places and build your perfect Sri Lankan itinerary.',
    planBtn: 'Plan My Trip',
    escapesHeading: 'Find your kind of escape.',
    storiesHeading: 'Stories from the island.',
    communityHeading: 'Through the eyes of travellers.',
    newsletterHeading: 'A little Sri Lanka in your inbox.',
  },
  si: {
    kicker: 'ඉන්දියානු සාගරයේ මුතු ඇටය සොයා යන්න',
    heroLine1: 'ශ්‍රී ලංකාවේ',
    heroLine2Prefix: 'අසිරිමත්',
    heroAccent: 'සුන්දරත්වය.',
    heroSubtitle: 'මීදුමින් වැසුණු කඳුකරයේ සිට රන්වන් වෙරළ තීරයන් දක්වා දිවයිනේ අපූරු ස්ථාන සොයා ගන්න.',
    searchPlaceholder: 'ඔබට යාමට අවශ්‍ය කොහාටද?',
    searchBtn: 'සොයන්න',
    catHeading: 'ඔබ සොයන්නේ කුමක්ද?',
    popularKicker: 'ජනප්‍රිය ස්ථාන',
    popularHeading: 'සැවොම ගවේෂණය කරන තැන්',
    viewAll: 'සියලුම ස්ථාන බලන්න',
    mapKicker: 'දිස්ත්‍රික්ක 25 • පළාත් 9',
    mapHeading1: 'එකම දිවයිනක්.',
    mapHeading2: 'නිමක් නැති අත්දැකීම්.',
    mapSubtitle: 'දිස්ත්‍රික්කයෙන් දිස්ත්‍රික්කයට ශ්‍රී ලංකාව ගවේෂණය කරන්න.',
    hiddenHeading: 'සාමාන්‍යයෙන් එහා ගිය.',
    hiddenSubtitle: 'ශ්‍රී ලංකාවේ සැඟවුණු සුන්දර ස්ථාන සොයා ගන්න.',
    provinceHeading: 'පළාත් අනුව ගවේෂණය කරන්න',
    plannerHeading: 'ඔබේ ගමන, ඔබේ රටාවට.',
    plannerSubtitle: 'ප්‍රියතම ස්ථාන සුරකින්න සහ ඔබේ පරිපූර්ණ සංචාරක සැලැස්ම සාදන්න.',
    planBtn: 'සැලසුම් කරන්න',
    escapesHeading: 'ඔබට ගැලපෙන නිවාඩුව.',
    storiesHeading: 'දිවයිනේ සංචාරක කතා.',
    communityHeading: 'සංචාරකයින්ගේ ඇසින්.',
    newsletterHeading: 'ශ්‍රී ලංකාවේ පුවත් ඔබේ වෙතට.',
  },
  ta: {
    kicker: 'இந்தியப் பெருங்கடலின் முத்தைக் கண்டறியுங்கள்',
    heroLine1: 'இலங்கையின்',
    heroLine2Prefix: 'அழகைக்',
    heroAccent: 'கண்டறியுங்கள்.',
    heroSubtitle: 'பனி சூழ்ந்த மலைகளிலிருந்து தங்கக் கடற்கரைகள் வரை தீவு முழுவதும் உள்ள அற்புத இடங்களை அறியுங்கள்.',
    searchPlaceholder: 'நீங்கள் எங்கு செல்ல விரும்புகிறீர்கள்?',
    searchBtn: 'தேடுக',
    catHeading: 'நீங்கள் எதைத் தேடுகிறீர்கள்?',
    popularKicker: 'பிரபலமான இடங்கள்',
    popularHeading: 'அனைவரும் விரும்பும் இடங்கள்',
    viewAll: 'அனைத்து இடங்களையும் காண்க',
    mapKicker: '25 மாவட்டங்கள் • 9 மாகாணங்கள்',
    mapHeading1: 'ஒரு தீவு.',
    mapHeading2: 'எல்லையற்ற கண்டுபிடிப்புகள்.',
    mapSubtitle: 'மாவட்டம் வாரியாக இலங்கையை ஆராய்ந்து புதிய இடங்களைக் கண்டறியுங்கள்.',
    hiddenHeading: 'வழக்கத்திற்கு அப்பால்.',
    hiddenSubtitle: 'இலங்கையின் மறைந்திருக்கும் பொக்கிஷங்களை அறியுங்கள்.',
    provinceHeading: 'மாகாணம் வாரியாக ஆராயுங்கள்',
    plannerHeading: 'உங்கள் பயணம், உங்கள் வழியில்.',
    plannerSubtitle: 'பிடித்த இடங்களைச் சேமித்து உங்கள் சிறந்த பயணத் திட்டத்தை உருவாக்குங்கள்.',
    planBtn: 'பயணத்தைத் திட்டமிடுங்கள்',
    escapesHeading: 'உங்களுக்கான பயண வகை.',
    storiesHeading: 'தீவின் பயணக் கதைகள்.',
    communityHeading: 'பயணிகளின் பார்வையில்.',
    newsletterHeading: 'இலங்கைச் செய்திகள் உங்கள் இன்பாக்ஸில்.',
  },
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-0',
    image: IMAGES.heroSigiriya,
    alt: 'Aerial view of Sigiriya Rock Fortress surrounded by lush green forests and morning mist',
    locationLabel: 'Sigiriya Rock Fortress • Matale District',
    counter: '01 / 02',
    destinationId: 'sigiriya',
  },
  {
    id: 'slide-1',
    image: IMAGES.heroEllaTrain,
    alt: 'Iconic blue Sri Lankan highland train crossing Nine Arches Bridge in Ella',
    locationLabel: 'Nine Arches Bridge • Ella, Badulla District',
    counter: '02 / 02',
    destinationId: 'nine-arches',
  },
];

export const CATEGORIES: CategoryItem[] = [
  { id: 'Beaches', label: 'Beaches', mobileVisible: true },
  { id: 'Mountains', label: 'Mountains', mobileVisible: true },
  { id: 'Waterfalls', label: 'Waterfalls', mobileVisible: true },
  { id: 'Wildlife', label: 'Wildlife', mobileVisible: true },
  { id: 'Heritage', label: 'Heritage', mobileVisible: true },
  { id: 'Hiking', label: 'Hiking', mobileVisible: true },
  { id: 'Religious Places', label: 'Religious' },
  { id: 'Camping', label: 'Camping' },
  { id: 'Viewpoints', label: 'Viewpoints' },
  { id: 'Hidden Gems', label: 'Hidden Gems', mobileVisible: true },
];

export const ALL_DISTRICTS: string[] = [
  'Ampara',
  'Anuradhapura',
  'Badulla',
  'Batticaloa',
  'Colombo',
  'Galle',
  'Gampaha',
  'Hambantota',
  'Jaffna',
  'Kalutara',
  'Kandy',
  'Kegalle',
  'Kilinochchi',
  'Kurunegala',
  'Mannar',
  'Matale',
  'Matara',
  'Monaragala',
  'Mullaitivu',
  'Nuwara Eliya',
  'Polonnaruwa',
  'Puttalam',
  'Ratnapura',
  'Trincomalee',
  'Vavuniya',
];

export const DESTINATIONS: Destination[] = [
  {
    id: 'nine-arches',
    name: 'Nine Arches Bridge, Ella',
    shortName: 'Nine Arches',
    district: 'Badulla',
    province: 'Uva Province',
    category: 'Heritage',
    secondaryCategories: ['Viewpoints', 'Hiking'],
    collections: ['Photography Spots', 'Budget Travel', 'Solo Travel', 'Scenic Road Trips'],
    rating: 4.9,
    reviewCount: 2410,
    duration: '2–3 hrs',
    image: IMAGES.destNineArches,
    imageAlt: 'Nine Arches Bridge in Ella surrounded by lush tea hills',
    description:
      'Constructed entirely of stone, brick, and cement in 1921 without a single piece of steel, the Nine Arches Bridge arches gracefully above emerald tea estates near Demodara.',
    bestTime: '06:30–09:30 AM for golden light and morning highland trains',
    highlights: ['Colonial stone viaduct', 'Tea trail walk from Ella', 'Blue train crossing viewpoint'],
    coordinates: '6.8768° N, 81.0608° E',
    isTrending: true,
  },
  {
    id: 'sigiriya',
    name: 'Sigiriya Rock Fortress',
    shortName: 'Sigiriya Rock',
    district: 'Matale',
    province: 'Central Province',
    category: 'Heritage',
    secondaryCategories: ['Viewpoints', 'Hiking'],
    collections: ['Weekend Adventures', 'Family Trips', 'Photography Spots', 'Solo Travel'],
    rating: 4.9,
    reviewCount: 3890,
    duration: '3–4 hrs',
    image: IMAGES.heroSigiriya,
    imageAlt: 'Sigiriya Rock Fortress rising above emerald forest',
    description:
      'King Kashyapa’s 5th-century sky citadel rises 200 metres above the surrounding dry-zone canopy, crowned by terraced water gardens, luminous frescoes, and the monumental Lion’s Paws.',
    bestTime: 'Early morning ascent before 08:00 AM',
    highlights: ['UNESCO World Heritage site', 'Ancient water gardens', '360° summit panorama'],
    coordinates: '7.9570° N, 80.7603° E',
    isTrending: true,
  },
  {
    id: 'mirissa-coconut',
    name: 'Coconut Tree Hill, Mirissa',
    shortName: 'Coconut Hill',
    district: 'Matara',
    province: 'Southern Province',
    category: 'Beaches',
    secondaryCategories: ['Viewpoints'],
    collections: ['Romantic Getaways', 'Photography Spots', 'Budget Travel', 'Solo Travel'],
    rating: 4.8,
    reviewCount: 1920,
    duration: '1–2 hrs',
    image: IMAGES.destMirissaCoconut,
    imageAlt: 'Coconut Tree Hill in Mirissa overlooking turquoise ocean',
    description:
      'A dramatic red-cliff headland studded with towering palms overlooking the Indian Ocean. One of Sri Lanka’s most celebrated sunrise and sunset silhouettes along the southern coast.',
    bestTime: 'Sunrise or golden hour before 06:00 PM',
    highlights: ['Ocean cliff panorama', 'Nearby Mirissa surf bay', 'Whale watching harbor'],
    coordinates: '5.9410° N, 80.4648° E',
    isTrending: true,
  },
  {
    id: 'galle-fort',
    name: 'Galle Dutch Fort',
    shortName: 'Galle Fort',
    district: 'Galle',
    province: 'Southern Province',
    category: 'Heritage',
    secondaryCategories: ['Beaches', 'Viewpoints'],
    collections: ['Romantic Getaways', 'Family Trips', 'Solo Travel', 'Weekend Adventures'],
    rating: 4.9,
    reviewCount: 3150,
    duration: '3–4 hrs',
    image: IMAGES.destGalleFort,
    imageAlt: 'Galle Dutch Fort lighthouse and stone ramparts at sunset',
    description:
      'A living 17th-century fortified town blending Portuguese foundations, Dutch coral-stone ramparts, breezy verandas, independent bookshops, and oceanfront sunset walks.',
    bestTime: 'Late afternoon rampart walk ending at the lighthouse',
    highlights: ['Flag Rock sunset', 'Dutch Reformed Church', 'Pedlar Street cafés'],
    coordinates: '6.0267° N, 80.2170° E',
    isTrending: true,
  },
  {
    id: 'diyaluma',
    name: 'Diyaluma Falls',
    shortName: 'Diyaluma Falls',
    district: 'Badulla',
    province: 'Uva Province',
    category: 'Waterfalls',
    secondaryCategories: ['Hiking', 'Camping', 'Viewpoints'],
    collections: ['Adventure Experiences', 'Weekend Adventures', 'Photography Spots'],
    rating: 4.8,
    reviewCount: 1480,
    duration: '4–5 hrs',
    image: IMAGES.destDiyaluma,
    imageAlt: 'Diyaluma Falls cascading down green cliffs',
    description:
      'Sri Lanka’s second-highest waterfall plunges 220 metres down a sheer granite cliff near Koslanda, offering natural rock infinity pools along the upper plateau.',
    bestTime: 'Dry mornings between January and April',
    highlights: ['Natural upper rock pools', 'Upper ridge trail from Makaldenya', 'Sweeping valley drops'],
    coordinates: '6.7333° N, 81.0319° E',
    isTrending: true,
  },
  {
    id: 'kandy-temple',
    name: 'Temple of the Sacred Tooth',
    shortName: 'Sacred Tooth',
    district: 'Kandy',
    province: 'Central Province',
    category: 'Religious Places',
    secondaryCategories: ['Heritage'],
    collections: ['Family Trips', 'Solo Travel', 'Weekend Adventures'],
    rating: 4.9,
    reviewCount: 4120,
    duration: '2–3 hrs',
    image: IMAGES.destKandyTemple,
    imageAlt: 'Temple of the Sacred Tooth Relic in Kandy',
    description:
      'Nestled beside Kandy Lake within the royal palace complex, Sri Dalada Maligawa is one of Buddhism’s most sacred pilgrimage sites, echoing with evening drumming rituals.',
    bestTime: 'Evening Thevava ceremony around 06:30 PM',
    highlights: ['Royal Palace complex', 'Evening ceremonial drumming', 'Kandy Lake promenade'],
    coordinates: '7.2936° N, 80.6413° E',
    isTrending: true,
  },
  {
    id: 'horton-plains',
    name: 'Horton Plains National Park',
    shortName: 'Horton Plains',
    district: 'Nuwara Eliya',
    province: 'Central Province',
    category: 'Mountains',
    secondaryCategories: ['Hiking', 'Wildlife', 'Viewpoints'],
    collections: ['Scenic Road Trips', 'Adventure Experiences', 'Photography Spots', 'Weekend Adventures'],
    rating: 4.8,
    reviewCount: 1760,
    duration: '4–5 hrs',
    image: IMAGES.destHortonPlains,
    imageAlt: "Horton Plains World's End escarpment in Nuwara Eliya",
    description:
      'High-altitude cloud forests and windswept montane grasslands terminating abruptly at World’s End—an 880-metre vertical drop revealing tea valleys far below.',
    bestTime: 'Enter at 06:00 AM before cloud mist rolls in',
    highlights: ["World's End escarpment", "Baker's Falls trail", 'Endemic sambar deer & birdlife'],
    coordinates: '6.8096° N, 80.8020° E',
    isTrending: true,
  },
  {
    id: 'yala',
    name: 'Yala National Park',
    shortName: 'Yala Park',
    district: 'Hambantota',
    province: 'Southern Province',
    category: 'Wildlife',
    secondaryCategories: ['Camping', 'Beaches'],
    collections: ['Adventure Experiences', 'Family Trips', 'Scenic Road Trips', 'Photography Spots'],
    rating: 4.7,
    reviewCount: 2630,
    duration: 'Half day',
    image: IMAGES.destYalaLeopard,
    imageAlt: 'Wild Sri Lankan leopard resting on a granite rock in Yala',
    description:
      'A dramatic mosaic of coastal dunes, monsoon lagoons, and dry scrub forest famous for having one of the highest densities of wild Sri Lankan leopards on Earth.',
    bestTime: 'February to June during dry waterhole season',
    highlights: ['Dawn leopard safaris', 'Wild elephants & sloth bears', 'Ancient Patanangala coast'],
    coordinates: '6.3725° N, 81.5185° E',
    isTrending: true,
  },
  {
    id: 'chariot-path',
    name: 'Chariot Path',
    shortName: 'Chariot Path',
    district: 'Nuwara Eliya',
    province: 'Central Province',
    category: 'Hidden Gems',
    secondaryCategories: ['Hiking', 'Mountains', 'Camping', 'Viewpoints'],
    collections: ['Solo Travel', 'Adventure Experiences', 'Photography Spots'],
    rating: 4.8,
    reviewCount: 410,
    duration: 'Half day',
    image: IMAGES.gemChariotPath,
    imageAlt: 'Chariot Path misty highland ridge trail',
    description:
      'A high-elevation ridge near Ramboda steeped in Ramayana legend, where cloud-brushed plains open toward panoramic tea valleys rarely visited by tour buses.',
    bestTime: 'Clear mornings from January to March',
    highlights: ['Untouched highland ridge', 'Ramayana folklore trail', 'Quiet sunrise camping'],
    coordinates: '7.0439° N, 80.7069° E',
    isHiddenGem: true,
    gemLabel: 'Nuwara Eliya • Highland Trail',
  },
  {
    id: 'mandaram-nuwara',
    name: 'Mandaram Nuwara',
    shortName: 'Mandaram Nuwara',
    district: 'Nuwara Eliya',
    province: 'Central Province',
    category: 'Hidden Gems',
    secondaryCategories: ['Mountains', 'Waterfalls', 'Hiking'],
    collections: ['Romantic Getaways', 'Budget Travel', 'Scenic Road Trips'],
    rating: 4.9,
    reviewCount: 520,
    duration: 'Full day',
    image: IMAGES.gemMandaramNuwara,
    imageAlt: 'Mandaram Nuwara misty valley village',
    description:
      'Known affectionately as the Misty City, this secluded valley beneath Pidurutalagala shelters terraced paddies, cool forest waterfalls, and serene mountain hamlets.',
    bestTime: 'December to April for crisp morning views',
    highlights: ['Kolapathana Falls', 'Terraced village valleys', 'Secluded misty mornings'],
    coordinates: '7.0321° N, 80.8242° E',
    isHiddenGem: true,
    gemLabel: 'Misty Valley',
  },
  {
    id: 'galboda-falls',
    name: 'Galboda Falls',
    shortName: 'Galboda Falls',
    district: 'Kandy',
    province: 'Central Province',
    category: 'Hidden Gems',
    secondaryCategories: ['Waterfalls', 'Hiking'],
    collections: ['Budget Travel', 'Weekend Adventures', 'Adventure Experiences'],
    rating: 4.7,
    reviewCount: 385,
    duration: '3–4 hrs',
    image: IMAGES.gemGalbodaFalls,
    imageAlt: 'Galboda Falls hidden jungle waterfall',
    description:
      'Accessible via a scenic railway stop between Nawalapitiya and Hatton, this misty rainforest cascade plunges 30 metres into a fern-lined granite basin.',
    bestTime: 'Just after monsoon rains for peak cascade',
    highlights: ['Rail-to-trail hike', 'Lush rainforest canopy', 'Quiet natural plunge pool'],
    coordinates: '7.0156° N, 80.4958° E',
    isHiddenGem: true,
    gemLabel: 'Nawalapitiya',
  },
  {
    id: 'riverston',
    name: 'Riverston',
    shortName: 'Riverston',
    district: 'Matale',
    province: 'Central Province',
    category: 'Hidden Gems',
    secondaryCategories: ['Mountains', 'Hiking', 'Camping', 'Viewpoints'],
    collections: ['Weekend Adventures', 'Scenic Road Trips', 'Adventure Experiences'],
    rating: 4.8,
    reviewCount: 640,
    duration: 'Full day',
    image: IMAGES.gemRiverston,
    imageAlt: 'Riverston mountain gap in Knuckles Range',
    description:
      'A dramatic gateway into the Knuckles Mountain Range where whistling winds funnel through sheer emerald passes overlooking terraced valleys and Mini World’s End.',
    bestTime: 'Morning ascent between May and September',
    highlights: ["Mini World's End viewpoint", 'Bambarakiri Ella', 'Knuckles ridge trekking'],
    coordinates: '7.5262° N, 80.7397° E',
    isHiddenGem: true,
    gemLabel: 'Knuckles Range',
  },
  {
    id: 'kudumbigala',
    name: 'Kudumbigala',
    shortName: 'Kudumbigala',
    district: 'Ampara',
    province: 'Eastern Province',
    category: 'Hidden Gems',
    secondaryCategories: ['Religious Places', 'Heritage', 'Wildlife'],
    collections: ['Solo Travel', 'Scenic Road Trips', 'Photography Spots'],
    rating: 4.8,
    reviewCount: 295,
    duration: '2–3 hrs',
    image: IMAGES.gemKudumbigala,
    imageAlt: 'Kudumbigala ancient rock monastery',
    description:
      'An ancient cliffside forest monastery dating to 246 BCE near Kumana, featuring a rare cylindrical stupa perched above sweeping eastern jungle and distant lagoons.',
    bestTime: 'Late afternoon golden light over Kumana',
    highlights: ['Ancient rock cave inscriptions', 'Rare cylindrical stupa', 'Quiet jungle vistas'],
    coordinates: '6.6095° N, 81.6931° E',
    isHiddenGem: true,
    gemLabel: 'Ampara Coast',
  },
  {
    id: 'jaffna-fort',
    name: 'Jaffna Cultural Heritage',
    shortName: 'Jaffna',
    district: 'Jaffna',
    province: 'Northern Province',
    category: 'Heritage',
    secondaryCategories: ['Religious Places', 'Beaches'],
    collections: ['Solo Travel', 'Budget Travel', 'Family Trips'],
    rating: 4.7,
    reviewCount: 890,
    duration: 'Full day',
    image: IMAGES.provJaffnaNorth,
    imageAlt: 'Golden gopuram temple and coastal heritage in Jaffna',
    description:
      'Explore Sri Lanka’s distinct northern peninsula through Nallur Kandaswamy Kovil, coral-built star fortresses, palmyra-lined causeways, and vibrant Tamil cuisine.',
    bestTime: 'January to September dry season',
    highlights: ['Nallur Kandaswamy Kovil', 'Jaffna Dutch Fort', 'Casuarina Beach & islands'],
    coordinates: '9.6615° N, 80.0255° E',
  },
  {
    id: 'trincomalee-bays',
    name: 'Trincomalee Turquoise Bays',
    shortName: 'Trincomalee',
    district: 'Trincomalee',
    province: 'Eastern Province',
    category: 'Beaches',
    secondaryCategories: ['Wildlife', 'Religious Places'],
    collections: ['Romantic Getaways', 'Family Trips', 'Weekend Adventures'],
    rating: 4.8,
    reviewCount: 1120,
    duration: '2 days',
    image: IMAGES.provTrincoEast,
    imageAlt: 'Morning fishing boats along turquoise Trincomalee bay',
    description:
      'Home to calm east-coast waters, Pigeon Island coral reefs, cliffside Koneswaram Temple, and sweeping golden arcs along Nilaveli and Uppuveli.',
    bestTime: 'April to October when the east coast shines',
    highlights: ['Pigeon Island snorkeling', 'Koneswaram cliff temple', 'Nilaveli lagoon sunrise'],
    coordinates: '8.5874° N, 81.2152° E',
  },
];

export const DISTRICT_PATHS: DistrictPath[] = [
  // Northern Province
  { id: 'Jaffna', name: 'Jaffna', province: 'Northern Province', path: 'M108 32 L144 26 L154 44 L122 54 L104 44 Z', fill: '#B2EFD8', placesCount: 14, featuredPlaceId: 'jaffna-fort', categoryGroup: 'Heritage & Culture', tagline: 'Northern Heritage' },
  { id: 'Kilinochchi', name: 'Kilinochchi', province: 'Northern Province', path: 'M116 54 L154 48 L166 78 L126 84 Z', fill: '#CFEAD9', placesCount: 4, featuredPlaceId: 'jaffna-fort', categoryGroup: 'Heritage & Culture', tagline: 'Lagoon Plains' },
  { id: 'Mullaitivu', name: 'Mullaitivu', province: 'Northern Province', path: 'M154 48 L184 72 L196 112 L162 116 L156 78 Z', fill: '#A7D9BC', placesCount: 5, featuredPlaceId: 'trincomalee-bays', categoryGroup: 'Beaches & Coast', tagline: 'Quiet East Shores' },
  { id: 'Mannar', name: 'Mannar', province: 'Northern Province', path: 'M104 82 L134 84 L138 134 L106 138 L94 110 Z', fill: '#D8EFE0', placesCount: 7, featuredPlaceId: 'jaffna-fort', categoryGroup: 'Wildlife & Safaris', tagline: "Adam's Bridge Sands" },
  { id: 'Vavuniya', name: 'Vavuniya', province: 'Northern Province', path: 'M134 84 L164 84 L166 132 L136 134 Z', fill: '#BBE2CB', placesCount: 5, featuredPlaceId: 'jaffna-fort', categoryGroup: 'Heritage & Culture', tagline: 'Northern Gateway' },
  // North Central
  { id: 'Anuradhapura', name: 'Anuradhapura', province: 'North Central', path: 'M118 134 L182 132 L194 198 L138 206 L112 172 Z', fill: '#CFEAD9', placesCount: 19, featuredPlaceId: 'sigiriya', categoryGroup: 'Heritage & Culture', tagline: 'Ancient Capital' },
  { id: 'Polonnaruwa', name: 'Polonnaruwa', province: 'North Central', path: 'M182 152 L226 168 L234 224 L188 228 L182 198 Z', fill: '#A7D9BC', placesCount: 12, featuredPlaceId: 'sigiriya', categoryGroup: 'Heritage & Culture', tagline: 'Medieval Kingdom' },
  // Eastern
  { id: 'Trincomalee', name: 'Trincomalee', province: 'Eastern Province', path: 'M196 112 L236 146 L232 184 L186 164 L184 132 Z', fill: '#B2EFD8', placesCount: 15, featuredPlaceId: 'trincomalee-bays', categoryGroup: 'Beaches & Coast', tagline: 'Turquoise Bays' },
  { id: 'Batticaloa', name: 'Batticaloa', province: 'Eastern Province', path: 'M232 184 L268 232 L264 276 L226 266 L224 224 Z', fill: '#CFEAD9', placesCount: 9, featuredPlaceId: 'trincomalee-bays', categoryGroup: 'Beaches & Coast', tagline: 'Singing Fish Lagoon' },
  { id: 'Ampara', name: 'Ampara', province: 'Eastern Province', path: 'M264 276 L284 338 L272 388 L232 372 L228 288 Z', fill: '#A7D9BC', placesCount: 11, featuredPlaceId: 'kudumbigala', categoryGroup: 'Wildlife & Safaris', tagline: 'Surf & Monastery Coast' },
  // North Western
  { id: 'Puttalam', name: 'Puttalam', province: 'North Western', path: 'M94 174 L124 178 L118 264 L88 258 L84 214 Z', fill: '#D8EFE0', placesCount: 12, featuredPlaceId: 'yala', categoryGroup: 'Wildlife & Safaris', tagline: 'Kalpitiya & Wilpattu' },
  { id: 'Kurunegala', name: 'Kurunegala', province: 'North Western', path: 'M124 196 L168 204 L166 268 L118 264 Z', fill: '#BBE2CB', placesCount: 12, featuredPlaceId: 'sigiriya', categoryGroup: 'Heritage & Culture', tagline: 'Elephant Rock Citadels' },
  // Central
  { id: 'Matale', name: 'Matale', province: 'Central Province', path: 'M168 204 L206 216 L202 262 L166 262 Z', fill: '#97D3BC', placesCount: 18, featuredPlaceId: 'sigiriya', categoryGroup: 'Heritage & Culture', tagline: 'UNESCO Fortress' },
  { id: 'Kandy', name: 'Kandy', province: 'Central Province', path: 'M164 262 L206 262 L204 304 L158 302 Z', fill: '#7CB7A1', placesCount: 24, featuredPlaceId: 'kandy-temple', categoryGroup: 'Heritage & Culture', tagline: 'Cultural Capital' },
  { id: 'Nuwara Eliya', name: 'Nuwara Eliya', province: 'Central Province', path: 'M166 302 L204 304 L196 346 L162 342 Z', fill: '#A7D9BC', placesCount: 16, featuredPlaceId: 'horton-plains', categoryGroup: 'Misty Highlands', tagline: 'Tea Country Peaks' },
  // Uva
  { id: 'Badulla', name: 'Badulla', province: 'Uva Province', path: 'M206 262 L236 276 L234 348 L196 346 L204 304 Z', fill: '#B2EFD8', placesCount: 31, featuredPlaceId: 'nine-arches', categoryGroup: 'Misty Highlands', tagline: 'Tea & Trains' },
  { id: 'Monaragala', name: 'Monaragala', province: 'Uva Province', path: 'M234 316 L272 372 L254 416 L208 398 L206 346 Z', fill: '#CFEAD9', placesCount: 16, featuredPlaceId: 'yala', categoryGroup: 'Wildlife & Safaris', tagline: 'Wild Dry Zone' },
  // Western
  { id: 'Gampaha', name: 'Gampaha', province: 'Western Province', path: 'M88 258 L128 264 L124 304 L88 302 Z', fill: '#CFEAD9', placesCount: 11, featuredPlaceId: 'galle-fort', categoryGroup: 'Beaches & Coast', tagline: 'Negombo Lagoons' },
  { id: 'Colombo', name: 'Colombo', province: 'Western Province', path: 'M88 302 L124 304 L122 338 L90 338 Z', fill: '#BBE2CB', placesCount: 22, featuredPlaceId: 'galle-fort', categoryGroup: 'Heritage & Culture', tagline: 'Coastal Metropolis' },
  { id: 'Kalutara', name: 'Kalutara', province: 'Western Province', path: 'M90 338 L128 338 L134 388 L98 392 Z', fill: '#D8EFE0', placesCount: 9, featuredPlaceId: 'mirissa-coconut', categoryGroup: 'Beaches & Coast', tagline: 'Bentota River & Sea' },
  // Sabaragamuwa
  { id: 'Kegalle', name: 'Kegalle', province: 'Sabaragamuwa', path: 'M128 264 L164 268 L162 316 L124 312 Z', fill: '#BBE2CB', placesCount: 12, featuredPlaceId: 'galboda-falls', categoryGroup: 'Misty Highlands', tagline: 'Rainforest Foothills' },
  { id: 'Ratnapura', name: 'Ratnapura', province: 'Sabaragamuwa', path: 'M128 312 L166 316 L176 388 L134 388 Z', fill: '#A7D9BC', placesCount: 17, featuredPlaceId: 'diyaluma', categoryGroup: 'Misty Highlands', tagline: 'Sinharaja & Gems' },
  // Southern
  { id: 'Galle', name: 'Galle', province: 'Southern Province', path: 'M98 392 L138 388 L144 446 L108 438 Z', fill: '#B2EFD8', placesCount: 28, featuredPlaceId: 'galle-fort', categoryGroup: 'Beaches & Coast', tagline: 'Coastal Fort' },
  { id: 'Matara', name: 'Matara', province: 'Southern Province', path: 'M138 388 L178 392 L176 458 L144 446 Z', fill: '#97D3BC', placesCount: 19, featuredPlaceId: 'mirissa-coconut', categoryGroup: 'Beaches & Coast', tagline: 'Mirissa & Surf Coves' },
  { id: 'Hambantota', name: 'Hambantota', province: 'Southern Province', path: 'M178 392 L254 416 L224 456 L176 458 Z', fill: '#CFEAD9', placesCount: 17, featuredPlaceId: 'yala', categoryGroup: 'Wildlife & Safaris', tagline: 'Leopard Country' },
];

export const MAP_PINS: MapPin[] = [
  { id: 'pin-jaffna', place: 'Jaffna', district: 'Jaffna District', cx: 128, cy: 40, tag: 'Northern Heritage', image: IMAGES.provJaffnaNorth, destinationId: 'jaffna-fort' },
  { id: 'pin-trinco', place: 'Trincomalee', district: 'Trincomalee District', cx: 216, cy: 146, tag: 'Turquoise Bays', image: IMAGES.provTrincoEast, destinationId: 'trincomalee-bays' },
  { id: 'pin-sigiriya', place: 'Sigiriya', district: 'Matale District', cx: 182, cy: 222, tag: 'UNESCO Fortress', image: IMAGES.heroSigiriya, destinationId: 'sigiriya' },
  { id: 'pin-kandy', place: 'Kandy', district: 'Kandy District', cx: 182, cy: 282, tag: 'Cultural Capital', image: IMAGES.destKandyTemple, destinationId: 'kandy-temple' },
  { id: 'pin-ella', place: 'Ella', district: 'Badulla District', cx: 218, cy: 322, tag: 'Tea & Trains', image: IMAGES.destNineArches, destinationId: 'nine-arches' },
  { id: 'pin-galle', place: 'Galle', district: 'Galle District', cx: 122, cy: 422, tag: 'Coastal Fort', image: IMAGES.destGalleFort, destinationId: 'galle-fort' },
];

export const PROVINCES: ProvinceItem[] = [
  { id: 'Western Province', name: 'Western Province', shortName: 'Western Province', destinationsCount: 42, image: IMAGES.destGalleFort, alt: 'Western Province', highlight: 'Colombo, Negombo & Bentota' },
  { id: 'Central Province', name: 'Central Province', shortName: 'Central Province', destinationsCount: 58, image: IMAGES.destKandyTemple, alt: 'Central Province', highlight: 'Kandy, Sigiriya & Nuwara Eliya' },
  { id: 'Southern Province', name: 'Southern Province', shortName: 'Southern Province', destinationsCount: 64, image: IMAGES.destMirissaCoconut, alt: 'Southern Province', highlight: 'Galle, Mirissa & Yala' },
  { id: 'Northern Province', name: 'Northern Province', shortName: 'Northern Province', destinationsCount: 28, image: IMAGES.provJaffnaNorth, alt: 'Northern Province', highlight: 'Jaffna, Mannar & Delft' },
  { id: 'Eastern Province', name: 'Eastern Province', shortName: 'Eastern Province', destinationsCount: 35, image: IMAGES.provTrincoEast, alt: 'Eastern Province', highlight: 'Trincomalee & Arugam Bay' },
  { id: 'North Western', name: 'North Western', shortName: 'North Western', destinationsCount: 24, image: IMAGES.gemKudumbigala, alt: 'North Western Province', highlight: 'Kalpitiya & Yapahuwa' },
  { id: 'North Central', name: 'North Central', shortName: 'North Central', destinationsCount: 31, image: IMAGES.heroSigiriya, alt: 'North Central Province', highlight: 'Anuradhapura & Polonnaruwa' },
  { id: 'Uva Province', name: 'Uva Province', shortName: 'Uva Province', destinationsCount: 47, image: IMAGES.destNineArches, alt: 'Uva Province', highlight: 'Ella, Haputale & Diyaluma' },
  { id: 'Sabaragamuwa', name: 'Sabaragamuwa', shortName: 'Sabaragamuwa', destinationsCount: 29, image: IMAGES.gemGalbodaFalls, alt: 'Sabaragamuwa Province', highlight: 'Sinharaja & Kitulgala' },
];

export const COLLECTIONS: CollectionItem[] = [
  { id: 'Romantic Getaways', title: 'Romantic Getaways', image: IMAGES.destMirissaCoconut, alt: 'Romantic Getaways', description: 'Oceanfront sunsets and secluded hill-country estates.' },
  { id: 'Weekend Adventures', title: 'Weekend Adventures', image: IMAGES.gemRiverston, alt: 'Weekend Adventures', description: 'Two-day mountain escapes and coastal loops.' },
  { id: 'Family Trips', title: 'Family Trips', image: IMAGES.destGalleFort, alt: 'Family Trips', description: 'Gentle walks, wildlife safaris, and calm bays.' },
  { id: 'Scenic Road Trips', title: 'Scenic Road Trips', image: IMAGES.destHortonPlains, alt: 'Scenic Road Trips', description: 'Switchback passes linking tea estates to coastal highways.' },
  { id: 'Budget Travel', title: 'Budget Travel', image: IMAGES.heroEllaTrain, alt: 'Budget Travel', description: 'Scenic rail journeys, guesthouses, and street eateries.' },
  { id: 'Solo Travel', title: 'Solo Travel', image: IMAGES.gemChariotPath, alt: 'Solo Travel', description: 'Welcoming trails, heritage towns, and slow mornings.' },
  { id: 'Photography Spots', title: 'Photography Spots', image: IMAGES.destNineArches, alt: 'Photography Spots', description: 'Golden-hour ridges, coral forts, and wild canyons.' },
  { id: 'Adventure Experiences', title: 'Adventure Experiences', image: IMAGES.destDiyaluma, alt: 'Adventure Experiences', description: 'Waterfall treks, cloud ridges, and dawn safaris.' },
];

export const TRAVEL_STORIES: TravelStory[] = [
  {
    id: 'south-coast-guide',
    category: 'Coastal Guide',
    readTime: '7 min read',
    title: '10 Beautiful Places to Visit in Southern Sri Lanka',
    excerpt: "From Galle's coral ramparts to hidden coves near Tangalle, trace the sun-drenched southern shore.",
    image: IMAGES.storySouthCoast,
    alt: 'Southern Sri Lanka coastline',
    author: 'Nadeesha Perera',
    publishedDate: 'March 2026',
    paragraphs: [
      'Follow the southern railway line from Colombo and watch the landscape shift from busy harbour fronts into palm-fringed arcs of turquoise surf. Between December and April, this entire coast settles into calm golden mornings and warm twilight breezes.',
      'Start inside Galle Dutch Fort before the morning heat settles. Walk the coral-stone bastion toward the lighthouse, duck into quiet courtyard cafés along Church Street, and linger near Flag Rock as locals gather to watch the horizon turn copper.',
      'Further east, Mirissa and Weligama offer easygoing surf breaks and sweeping headlands like Coconut Tree Hill. Continue past Matara to discover quieter limestone coves around Hiriketiya and Tangalle before concluding at the wild salt flats and dunes bordering Yala National Park.',
    ],
    tips: [
      'Take the coastal morning train from Colombo Fort to Galle for oceanfront seats on the right side.',
      'Visit Coconut Tree Hill at sunrise to enjoy the headland before midday crowds arrive.',
      'Pair your south coast stay with an early dawn safari in Yala Block 1 or Bundala Bird Sanctuary.',
    ],
    relatedDestinationIds: ['galle-fort', 'mirissa-coconut', 'yala'],
  },
  {
    id: 'seven-day-guide',
    category: 'Itinerary',
    readTime: '9 min read',
    title: 'The Ultimate 7-Day Sri Lanka Travel Guide',
    excerpt: 'A balanced week linking ancient rock citadels, highland tea trails, and leopard safaris.',
    image: IMAGES.heroSigiriya,
    alt: 'Sigiriya and Cultural Triangle',
    author: 'Kavinda Fernando',
    publishedDate: 'February 2026',
    paragraphs: [
      'Sri Lanka rewards travellers who resist rushing. Within seven compact days, you can rise above jungle mist atop a 5th-century rock fortress, ride one of the world’s most scenic highland railways, and end each evening beside the Indian Ocean.',
      'Dedicate Days 1 and 2 to the Cultural Triangle anchored around Sigiriya and Kandy. Climb Sigiriya at first light, then descend south through Matale’s spice hills toward the sacred lakeside city of Kandy for evening drumming at Sri Dalada Maligawa.',
      'Board the morning blue train into Ella for Days 3 to 5—pausing for Nine Arches Bridge, Little Adam’s Peak, and upper-pool hikes at Diyaluma Falls. Finish on Days 6 and 7 along the southern coast, tracing Galle’s ramparts and Mirissa’s golden headland.',
    ],
    tips: [
      'Book reserved highland train tickets between Kandy and Ella 30 days prior to departure.',
      'Pack a light fleece for Horton Plains mornings where temperatures can drop to 8°C.',
      'Travel with a local driver on multi-stop hill country days to maximize scenic viewpoint stops.',
    ],
    relatedDestinationIds: ['sigiriya', 'kandy-temple', 'nine-arches'],
  },
  {
    id: 'tea-country-rail',
    category: 'Rail & Culture',
    readTime: '6 min read',
    title: "A Journey Through Sri Lanka's Tea Country",
    excerpt: 'Step aboard the highland railway from Kandy to Ella for mist-draped estates and warm Ceylon tea.',
    image: IMAGES.tripTeaTrain,
    alt: 'Sri Lanka Tea Country train',
    author: 'Dilini Jayasinghe',
    publishedDate: 'January 2026',
    paragraphs: [
      'Few rail journeys compress so much beauty into six unhurried hours. Leaving Kandy’s valley station, the Main Line winds upward across nineteenth-century iron viaducts, carving tunnels through mossy cliffs before opening across emerald amphitheatres of Ceylon tea.',
      'Between Nanu Oya and Haputale, the train reaches nearly 1,900 metres above sea level. Mist drifts through open carriage doorways carrying the crisp scent of eucalyptus, pine, and damp red earth while estate workers move steadily along sculpted green contours.',
      'Step off in Ella to trade rolling carriage rhythm for quiet ridge trails. Stroll out to Nine Arches Bridge before 08:30 AM, taste single-estate high-grown orange pekoe at a hillside factory, and linger on a veranda watching clouds spill over Ella Gap.',
    ],
    tips: [
      'Sit on the right side from Kandy to Nanu Oya, then switch views on the left approaching Haputale.',
      'Second-class reserved windows open fully, offering the clearest breeze and photography angles.',
      'Try freshly steamed hoppers with warm pol sambol from station platform vendors near Hatton.',
    ],
    relatedDestinationIds: ['nine-arches', 'horton-plains', 'mandaram-nuwara'],
  },
];

export const INITIAL_COMMUNITY_PHOTOS: CommunityPhoto[] = [
  { id: 'c1', image: IMAGES.destNineArches, alt: 'Traveller photo at Nine Arches', location: 'Ella, Badulla', author: '@kasun.frames', caption: 'Morning mist lifting right before the 07:30 blue train.' },
  { id: 'c2', image: IMAGES.destYalaLeopard, alt: 'Leopard sighting in Yala', location: 'Yala National Park', author: '@amaya.wild', caption: 'Quiet granite outcrop just after dawn inside Block 1.' },
  { id: 'c3', image: IMAGES.provTrincoEast, alt: 'Trincomalee morning boats', location: 'Trincomalee Bay', author: '@rohan.roams', caption: 'Mirror-calm water before the east coast sun cleared the horizon.' },
  { id: 'c4', image: IMAGES.gemMandaramNuwara, alt: 'Mandaram Nuwara mist', location: 'Mandaram Nuwara', author: '@shani.trails', caption: 'The quiet valley below Pidurutalagala waking up.' },
  { id: 'c5', image: IMAGES.destDiyaluma, alt: 'Diyaluma Falls', location: 'Koslanda, Badulla', author: '@thilina.photo', caption: 'Endless drop into the green canyon below the upper pools.' },
];

export function buildItinerary(
  startLocation: string,
  days: number,
  interest: string
): { title: string; stops: RouteStop[]; legs: RouteLeg[] } {
  const start = startLocation.trim() || 'Colombo';

  if (interest === 'Wildlife & Heritage') {
    const baseStops: RouteStop[] = [
      { name: start },
      { name: 'Sigiriya', highlight: true },
      { name: 'Kandy' },
      { name: 'Yala' },
    ];
    const legs: RouteLeg[] =
      days <= 5
        ? [
            { dayLabel: 'Day 1–2', title: 'Sigiriya Rock Fortress & Minneriya', nights: '2 nights', note: 'Sunrise ascent and wild elephant gathering.' },
            { dayLabel: 'Day 3', title: 'Kandy & Sacred Tooth Relic', nights: '1 night', note: 'Evening cultural ceremony by the lake.' },
            { dayLabel: 'Day 4–5', title: 'Yala Dawn Safari & Return', nights: '2 nights', note: 'Leopard tracking across coastal lagoons.' },
          ]
        : [
            { dayLabel: `Day 1–${days >= 14 ? 4 : 2}`, title: 'Sigiriya & Ancient Polonnaruwa', nights: `${days >= 14 ? 4 : 2} nights`, note: 'Cycling among medieval stone ruins and citadel views.' },
            { dayLabel: `Day ${days >= 14 ? 5 : 3}–${days >= 14 ? 8 : 4}`, title: 'Kandy & Knuckles Foothills', nights: `${days >= 14 ? 4 : 2} nights`, note: 'Temple rituals and spice garden walks.' },
            { dayLabel: `Day ${days >= 14 ? 9 : 5}–${days}`, title: 'Yala National Park & Galle Coast', nights: `${days - (days >= 14 ? 8 : 4)} nights`, note: 'Dry-zone safaris ending on sunset ramparts.' },
          ];
    return { title: 'Ancient Kingdoms & Wild Safaris', stops: baseStops, legs };
  }

  if (interest === 'Hidden Waterfalls') {
    const baseStops: RouteStop[] = [
      { name: start },
      { name: 'Galboda' },
      { name: 'Riverston', highlight: true },
      { name: 'Diyaluma' },
    ];
    const legs: RouteLeg[] =
      days <= 5
        ? [
            { dayLabel: 'Day 1–2', title: 'Galboda Falls & Nawalapitiya', nights: '2 nights', note: 'Rail-to-trail rainforest cascade walk.' },
            { dayLabel: 'Day 3', title: 'Mandaram Nuwara Valley', nights: '1 night', note: 'Cool mountain mist and terraced paddies.' },
            { dayLabel: 'Day 4–5', title: 'Diyaluma Upper Pools', nights: '2 nights', note: 'Infinity rock pools above Koslanda cliffs.' },
          ]
        : [
            { dayLabel: `Day 1–${days >= 14 ? 4 : 2}`, title: 'Galboda & Kitulgala Forests', nights: `${days >= 14 ? 4 : 2} nights`, note: 'Hidden jungle pools and suspension bridges.' },
            { dayLabel: `Day ${days >= 14 ? 5 : 3}–${days >= 14 ? 8 : 4}`, title: 'Riverston & Knuckles Range', nights: `${days >= 14 ? 4 : 2} nights`, note: 'Cloud passes and Bambarakiri Ella.' },
            { dayLabel: `Day ${days >= 14 ? 9 : 5}–${days}`, title: 'Ella & Diyaluma Falls', nights: `${days - (days >= 14 ? 8 : 4)} nights`, note: 'Cliffside canyon trails and dawn vistas.' },
          ];
    return { title: 'Misty Cascades & Cloud Trails', stops: baseStops, legs };
  }

  // Default: Tea Country & Coast
  const stops: RouteStop[] = [
    { name: start },
    { name: 'Kandy' },
    { name: 'Ella', highlight: true },
    { name: 'Mirissa' },
  ];
  const legs: RouteLeg[] =
    days <= 5
      ? [
          { dayLabel: 'Day 1', title: 'Kandy & Temple of the Tooth', nights: '1 night', note: 'Lakeside heritage and botanical gardens.' },
          { dayLabel: 'Day 2–3', title: 'Scenic Train to Ella', nights: '2 nights', note: 'Nine Arches Bridge & Little Adam’s Peak.' },
          { dayLabel: 'Day 4–5', title: 'Mirissa & Galle Dutch Fort', nights: '2 nights', note: 'Coconut Tree Hill and lighthouse sunsets.' },
        ]
      : days === 7
        ? [
            { dayLabel: 'Day 1–2', title: 'Kandy & Temple of the Tooth', nights: '2 nights', note: 'Cultural capital and royal palace complex.' },
            { dayLabel: 'Day 3–4', title: 'Scenic Train to Ella', nights: '2 nights', note: 'Blue highland train and tea estate trails.' },
            { dayLabel: 'Day 5–7', title: 'Mirissa & Galle Dutch Fort', nights: '3 nights', note: 'Palm-lined coves and coral ramparts.' },
          ]
        : [
            { dayLabel: `Day 1–${days >= 14 ? 3 : 2}`, title: 'Kandy & Nuwara Eliya Estates', nights: `${days >= 14 ? 3 : 2} nights`, note: 'Highland tea tasting and Horton Plains.' },
            { dayLabel: `Day ${days >= 14 ? 4 : 3}–${days >= 14 ? 8 : 6}`, title: 'Ella, Nine Arches & Diyaluma', nights: `${days >= 14 ? 5 : 4} nights`, note: 'Rail viaducts, cloud hikes, and waterfalls.' },
            { dayLabel: `Day ${days >= 14 ? 9 : 7}–${days}`, title: 'Mirissa, Yala & Galle Fort', nights: `${days - (days >= 14 ? 8 : 6)} nights`, note: 'Coastal sunsets and southern wildlife.' },
          ];

  return { title: 'Highlands to Southern Coast', stops, legs };
}
