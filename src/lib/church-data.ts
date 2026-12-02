export type Branch = {
  slug: string;
  name: string;
  region: string;
  address: string;
  phone: string;
  email: string;
  pastor: string;
  mapQuery: string;
  blurb: string;
  services: { time: string; label: string }[];
};

export const CHURCH = {
  name: "Springs of Life Ministries International",
  short: "Springs of Life",
  tagline: "Gather • Grow • Give • Go",
  theme2026: "It Is The Time For The End Time Harvest",
  verse: {
    text:
      "Let us not give up meeting together, as some are in the habit of doing, but let us encourage one another.",
    ref: "Hebrews 10:25",
  },
  email: "info@springsoflifeministries.org",
  phone: "+268 7800 0000",
  hq: "Mzilikazi, Eswatini",
};

export const BRANCHES: Branch[] = [
  {
    slug: "mzilikazi",
    name: "Mzilikazi",
    region: "Head Office",
    address: "Mzilikazi Community Hall, Mzilikazi",
    phone: "+268 7800 0001",
    email: "mzilikazi@springsoflifeministries.org",
    pastor: "Dr. B.E.T. Ntuli",
    mapQuery: "Mzilikazi, Eswatini",
    blurb:
      "Our headquarters and the home of the main Sunday gathering, where the whole family of branches converges for conventions.",
    services: [
      { time: "9:30 AM", label: "Prayer" },
      { time: "10:00 AM", label: "Bible Study" },
      { time: "10:30 AM", label: "Main Service" },
    ],
  },
  {
    slug: "makhewu",
    name: "Makhewu",
    region: "Northern Region",
    address: "Makhewu Church Grounds, Makhewu",
    phone: "+268 7800 0002",
    email: "makhewu@springsoflifeministries.org",
    pastor: "Branch Leadership Team",
    mapQuery: "Makhewu, Eswatini",
    blurb: "A growing family known for fervent intercession and a vibrant youth ministry.",
    services: [
      { time: "9:30 AM", label: "Prayer" },
      { time: "10:30 AM", label: "Main Service" },
    ],
  },
  {
    slug: "lugongolweni",
    name: "Lugongolweni",
    region: "Lubombo Region",
    address: "Lugongolweni, Lubombo",
    phone: "+268 7800 0003",
    email: "lugongolweni@springsoflifeministries.org",
    pastor: "Branch Leadership Team",
    mapQuery: "Lugongolweni, Eswatini",
    blurb: "A rural congregation carrying the harvest message to surrounding homesteads.",
    services: [
      { time: "9:30 AM", label: "Prayer" },
      { time: "10:30 AM", label: "Main Service" },
    ],
  },
  {
    slug: "lukhetseni",
    name: "Lukhetseni",
    region: "Lubombo Region",
    address: "Lukhetseni, Lubombo",
    phone: "+268 7800 0004",
    email: "lukhetseni@springsoflifeministries.org",
    pastor: "Branch Leadership Team",
    mapQuery: "Lukhetseni, Eswatini",
    blurb: "A close-knit assembly with strong Sunday School and couples' ministry.",
    services: [
      { time: "9:30 AM", label: "Prayer" },
      { time: "10:30 AM", label: "Main Service" },
    ],
  },
  {
    slug: "lavumisa",
    name: "Lavumisa",
    region: "Shiselweni Region",
    address: "Lavumisa Town, Shiselweni",
    phone: "+268 7800 0005",
    email: "lavumisa@springsoflifeministries.org",
    pastor: "Branch Leadership Team",
    mapQuery: "Lavumisa, Eswatini",
    blurb: "A border-town church reaching travellers, traders and families with the gospel.",
    services: [
      { time: "9:30 AM", label: "Prayer" },
      { time: "10:30 AM", label: "Main Service" },
    ],
  },
  {
    slug: "new-village",
    name: "New Village",
    region: "Manzini Region",
    address: "New Village, Manzini",
    phone: "+268 7800 0006",
    email: "newvillage@springsoflifeministries.org",
    pastor: "Branch Leadership Team",
    mapQuery: "New Village, Manzini, Eswatini",
    blurb: "An urban gathering focused on discipleship for young professionals and students.",
    services: [
      { time: "9:30 AM", label: "Prayer" },
      { time: "10:30 AM", label: "Main Service" },
    ],
  },
];

export type ChurchEvent = {
  id: string;
  title: string;
  month: string;
  dates: string;
  category: "Convention" | "Prayer & Fasting" | "Seminar" | "Youth" | "Camp" | "Programme";
  location: string;
  detail: string;
};

export const EVENTS_2026: ChurchEvent[] = [
  { id: "jan-back-to-school", title: "Back To School Service", month: "January", dates: "18 Jan", category: "Programme", location: "All branches", detail: "Dedication and blessing of learners as the school year begins." },
  { id: "jan-prayer-fasting", title: "Prayer & Fasting", month: "January", dates: "16 – 30 Jan", category: "Prayer & Fasting", location: "All branches", detail: "Corporate fast to open the year of the end time harvest." },
  { id: "feb-couples", title: "Couples' Programme", month: "February", dates: "13 – 14 Feb", category: "Programme", location: "Mzilikazi", detail: "Two days of teaching and fellowship for married couples." },
  { id: "feb-regional-seminar", title: "Shiselweni & Manzini Regional Seminar", month: "February", dates: "21 Feb", category: "Seminar", location: "Lavumisa", detail: "Regional gathering for leaders and members." },
  { id: "mar-youth", title: "Youth Programme", month: "March", dates: "4 – 8 Mar", category: "Youth", location: "Mzilikazi", detail: "Five days of worship, teaching and outreach for young people." },
  { id: "mar-lubombo", title: "Lubombo Regional Seminar", month: "March", dates: "14 Mar", category: "Seminar", location: "Lugongolweni", detail: "Regional teaching seminar for the Lubombo branches." },
  { id: "mar-pastors", title: "Pastors Seminar", month: "March", dates: "21 Mar", category: "Seminar", location: "Mzilikazi", detail: "Equipping session for pastors and branch leaders." },
  { id: "mar-prayer", title: "Prayer & Fasting", month: "March", dates: "23 – 27 Mar", category: "Prayer & Fasting", location: "All branches", detail: "Week of seeking God ahead of the Easter Convention." },
  { id: "apr-easter", title: "Easter Convention", month: "April", dates: "1 – 5 Apr", category: "Convention", location: "Mzilikazi", detail: "The flagship convention of the year, gathering all branches." },
  { id: "apr-camp", title: "Camp", month: "April", dates: "13 Apr", category: "Camp", location: "Mzilikazi", detail: "Camp gathering for members and families." },
  { id: "apr-sunday-school", title: "Sunday School Convention (Camp 23)", month: "April", dates: "22 – 26 Apr", category: "Convention", location: "Mzilikazi", detail: "Children's convention with teaching, games and ministry." },
  { id: "may-nkambeni", title: "Nkambeni Prayer", month: "May", dates: "1 – 5 May", category: "Prayer & Fasting", location: "Nkambeni", detail: "Prayer gathering at Nkambeni." },
  { id: "may-pastors", title: "Pastors Seminar", month: "May", dates: "16 May", category: "Seminar", location: "Mzilikazi", detail: "Mid-year equipping for ministers." },
  { id: "may-bomake", title: "BoMake Programme (Camp 29)", month: "May", dates: "27 – 30 May", category: "Programme", location: "Mzilikazi", detail: "Women's ministry programme and camp." },
  { id: "jun-workshop", title: "National Workshop", month: "June", dates: "13 Jun", category: "Seminar", location: "Mzilikazi", detail: "National workshop for all departments." },
  { id: "jul-bomake-branches", title: "BoMake in Branches", month: "July", dates: "1 – 5 Jul", category: "Programme", location: "All branches", detail: "Women's ministry visits every branch." },
  { id: "jul-single-parents", title: "Single Parents Programme", month: "July", dates: "28 Jul – 1 Aug", category: "Programme", location: "Mzilikazi", detail: "Support, teaching and fellowship for single parents." },
  { id: "aug-bomake-forlesburg", title: "BoMake (Forlesburg)", month: "August", dates: "28 – 30 Aug", category: "Programme", location: "Forlesburg", detail: "Women's ministry away programme." },
  { id: "sep-youth", title: "Youth Seminar", month: "September", dates: "2 – 6 Sep", category: "Youth", location: "Mzilikazi", detail: "Teaching seminar for the youth ministry." },
  { id: "oct-womens-revival", title: "Women's Revival", month: "October", dates: "28 Oct – 1 Nov", category: "Convention", location: "Mzilikazi", detail: "Five days of revival services for women." },
  { id: "nov-couples", title: "Couples Convention", month: "November", dates: "27 – 28 Nov", category: "Convention", location: "Mzilikazi", detail: "Annual convention for married couples." },
  { id: "nov-fasting", title: "End of Year Fasting", month: "November", dates: "30 Nov – 4 Dec", category: "Prayer & Fasting", location: "All branches", detail: "Closing the year in prayer and thanksgiving." },
  { id: "dec-teaching", title: "Teaching & Camp (Mzilikazi)", month: "December", dates: "19 Dec", category: "Camp", location: "Mzilikazi", detail: "Morning teaching followed by camp." },
  { id: "dec-bomake-babe", title: "Bishop's Day (Babe & Make)", month: "December", dates: "20 Dec", category: "Programme", location: "Mzilikazi", detail: "A day of honour for the founders." },
  { id: "dec-christmas", title: "Christmas Service", month: "December", dates: "25 Dec", category: "Programme", location: "All branches", detail: "Celebrating the birth of Christ together." },
  { id: "dec-lesotho", title: "Lesotho Convention", month: "December", dates: "29 – 31 Dec", category: "Convention", location: "Lesotho", detail: "Cross-border convention to end the year." },
];

export const EVENT_CATEGORIES = [
  "All",
  "Convention",
  "Prayer & Fasting",
  "Seminar",
  "Youth",
  "Camp",
  "Programme",
] as const;

export type Sermon = {
  id: string;
  title: string;
  speaker: string;
  date: string;
  series: string;
  duration: string;
  scripture: string;
  summary: string;
};

export const SERMONS: Sermon[] = [
  { id: "end-time-harvest", title: "It Is The Time For The End Time Harvest", speaker: "Dr. B.E.T. Ntuli", date: "4 January 2026", series: "End Time Harvest", duration: "52 min", scripture: "Matthew 9:37-38", summary: "The opening message of the year, calling every believer into the fields that are already white for harvest." },
  { id: "structure-of-sanctification", title: "The Structure of Sanctification", speaker: "Dr. B.E.T. Ntuli", date: "14 December 2025", series: "Foundations", duration: "48 min", scripture: "1 Thessalonians 5:23", summary: "How God builds a holy life piece by piece, and the daily disciplines that hold it together." },
  { id: "gather-grow-give-go", title: "Gather, Grow, Give, Go", speaker: "Rev. Mrs. Ntuli", date: "30 November 2025", series: "Foundations", duration: "41 min", scripture: "Acts 2:42-47", summary: "The four rhythms of a healthy church family and how each member finds their place in them." },
  { id: "altar-of-intercession", title: "The Altar of Intercession", speaker: "Pastor S. Dlamini", date: "16 November 2025", series: "Prayer", duration: "45 min", scripture: "Ezekiel 22:30", summary: "Standing in the gap for family, branch and nation." },
  { id: "raising-a-generation", title: "Raising a Generation That Knows God", speaker: "Youth Ministry", date: "2 November 2025", series: "Youth", duration: "38 min", scripture: "Judges 2:10", summary: "A charge to parents and young people on passing faith to the next generation." },
  { id: "abundant-springs", title: "Springs of Living Water", speaker: "Dr. B.E.T. Ntuli", date: "19 October 2025", series: "End Time Harvest", duration: "56 min", scripture: "John 7:38", summary: "Why the ministry carries the name it does, and what it means to overflow." },
];

export const SERMON_SERIES = ["All", "End Time Harvest", "Foundations", "Prayer", "Youth"] as const;

export const MINISTRIES = [
  { name: "Praise & Worship", desc: "Leading the congregation into the presence of God every service and at every convention.", meets: "Rehearsals: Saturdays, 2:00 PM" },
  { name: "Intercession", desc: "The prayer altar of the ministry, standing in the gap for the church, branches and nation.", meets: "Prayer: Wednesdays, 6:00 AM" },
  { name: "Youth Ministry", desc: "Discipling young people through teaching, worship, mentorship and outreach.", meets: "Fridays, 5:00 PM" },
  { name: "Sunday School", desc: "Teaching children the word of God at their level, with an annual convention and camp.", meets: "Sundays, 10:00 AM" },
  { name: "BoMake (Women)", desc: "Women growing together in the word, prayer and practical service across every branch.", meets: "Monthly, first Saturday" },
  { name: "BoBabe (Men)", desc: "Men being equipped to lead their homes, workplaces and communities in the fear of God.", meets: "Monthly, second Saturday" },
  { name: "Couples & Families", desc: "Building strong marriages through seminars, the couples' programme and annual convention.", meets: "Quarterly programmes" },
  { name: "Outreach & Missions", desc: "Taking the end time harvest message beyond the church walls into communities and nations.", meets: "Monthly outreaches" },
];

export const GIVING_FUNDS = [
  { id: "tithes", name: "Tithes", desc: "Returning the first tenth as an act of worship and obedience." },
  { id: "offerings", name: "Sunday Offering", desc: "Supporting the weekly ministry and running of the church." },
  { id: "building", name: "Building Fund", desc: "Constructing and improving sanctuaries across the six branches." },
  { id: "missions", name: "Missions & Outreach", desc: "Funding evangelism, conventions and cross-border missions." },
  { id: "benevolence", name: "Benevolence", desc: "Caring for widows, orphans, single parents and families in need." },
  { id: "youth", name: "Youth & Sunday School", desc: "Camps, materials and programmes for children and young people." },
];
