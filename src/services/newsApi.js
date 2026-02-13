// Fake API service using mock data

const mockNews = [
  // TECHNOLOGY
  {
    title: "AI is transforming the future of technology",
    urlToImage: "https://via.placeholder.com/400x200",
    source: { name: "Tech Today" },
    category: "technology",
  },
  {
    title: "Top programming trends to learn in 2026",
    urlToImage: "https://via.placeholder.com/400x200",
    source: { name: "Dev World" },
    category: "technology",
  },
  {
    title: "India becomes global hub for startups",
    urlToImage: "https://via.placeholder.com/400x200",
    source: { name: "Startup Times" },
    category: "technology",
  },
  {
    title: "New smartphone launches this month",
    urlToImage: "https://via.placeholder.com/400x200",
    source: { name: "Gadget News" },
    category: "technology",
  },

  // BUSINESS
  {
    title: "Indian stock market hits new high",
    urlToImage: "https://via.placeholder.com/400x200",
    source: { name: "Business News" },
    category: "business",
  },
  {
    title: "Rupee strengthens against dollar",
    urlToImage: "https://via.placeholder.com/400x200",
    source: { name: "Economic Times" },
    category: "business",
  },
  {
    title: "Top companies to watch this quarter",
    urlToImage: "https://via.placeholder.com/400x200",
    source: { name: "Market Watch" },
    category: "business",
  },
  {
    title: "Startup funding in India sees growth",
    urlToImage: "https://via.placeholder.com/400x200",
    source: { name: "Venture Beat" },
    category: "business",
  },

  // SPORTS
  {
    title: "India wins thrilling cricket match",
    urlToImage: "https://via.placeholder.com/400x200",
    source: { name: "Sports Live" },
    category: "sports",
  },
  {
    title: "Top football transfers this season",
    urlToImage: "https://via.placeholder.com/400x200",
    source: { name: "Football Daily" },
    category: "sports",
  },
  {
    title: "Olympics 2026: What to expect",
    urlToImage: "https://via.placeholder.com/400x200",
    source: { name: "Olympic News" },
    category: "sports",
  },
  {
    title: "Fitness tips from professional athletes",
    urlToImage: "https://via.placeholder.com/400x200",
    source: { name: "Fit India" },
    category: "sports",
  },

  // HEALTH
  {
    title: "New health guidelines released by WHO",
    urlToImage: "https://via.placeholder.com/400x200",
    source: { name: "Health Desk" },
    category: "health",
  },
  {
    title: "Daily habits to improve mental health",
    urlToImage: "https://via.placeholder.com/400x200",
    source: { name: "Mind Care" },
    category: "health",
  },
  {
    title: "Benefits of yoga and meditation",
    urlToImage: "https://via.placeholder.com/400x200",
    source: { name: "Wellness World" },
    category: "health",
  },
  {
    title: "Doctors recommend balanced diet",
    urlToImage: "https://via.placeholder.com/400x200",
    source: { name: "Medical Times" },
    category: "health",
  },

  // ENTERTAINMENT
  {
    title: "Top movies to watch this weekend",
    urlToImage: "https://via.placeholder.com/400x200",
    source: { name: "Entertainment Hub" },
    category: "entertainment",
  },
  {
    title: "Upcoming web series on OTT platforms",
    urlToImage: "https://via.placeholder.com/400x200",
    source: { name: "OTT Buzz" },
    category: "entertainment",
  },
  {
    title: "Celebrity interviews trending online",
    urlToImage: "https://via.placeholder.com/400x200",
    source: { name: "Star Talk" },
    category: "entertainment",
  },
  {
    title: "Music albums releasing this week",
    urlToImage: "https://via.placeholder.com/400x200",
    source: { name: "Music Mania" },
    category: "entertainment",
  },
];

export const getNews = async (category = "general") => {
  // Simulate API delay
  await new Promise((res) => setTimeout(res, 800));

  if (category === "general") {
    return mockNews;
  }

  return mockNews.filter((news) => news.category === category);
};
