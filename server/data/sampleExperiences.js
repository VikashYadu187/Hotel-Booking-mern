// Sample content for scripts/seedExperiences.js
// hotelCity: existing hotels registered in this city are linked to the experience
const photo = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=1600`;

export const sampleExperiences = [
  {
    title: "Dubai Skyline Luxury",
    category: "Luxury Stays",
    location: "Dubai, United Arab Emirates",
    hotelCity: "Dubai",
    isFeatured: true,
    shortDescription: "City views, calm pools and evenings above one of the world's most recognisable skylines.",
    description:
      "Dubai does luxury on a grand scale. Wake to a skyline shaped by glass and desert light, spend the afternoon by the water, then watch the city glow after sunset.\n\nThis experience suits travellers who want comfort first, with the city's landmarks, dining and shopping close by.",
    coverImage: photo("1512453979798-5ea266f8880c"),
    gallery: [photo("1582672060674-bc2bd808a8b5"), photo("1518684079-3c830dcef090")],
    highlights: ["Views across the downtown skyline", "Time to visit the Burj Khalifa", "Evening walks by the water", "World-class dining and shopping"],
  },
  {
    title: "Dolomites Mountain Escape",
    category: "Mountain Escapes",
    location: "Dolomites, Italy",
    isFeatured: true,
    shortDescription: "Still lakes, pale peaks and quiet mornings in the Italian Alps.",
    description:
      "The Dolomites reward slow travel. Row across a mirror-still lake before the day begins, follow a forest path to a viewpoint, and finish with a warm meal in a mountain village.\n\nCome in summer for hiking and long days, or in autumn for colour and quieter trails.",
    coverImage: photo("1501785888041-af3ef285b470"),
    gallery: [photo("1476514525535-07fb3b4ae5f1")],
    highlights: ["Lakeside walks and rowing boats", "Marked trails for every level", "Alpine villages and local food", "Clear skies for sunrise photography"],
  },
  {
    title: "Jumeirah Beach Getaway",
    category: "Beach Getaways",
    location: "Jumeirah, Dubai",
    hotelCity: "Dubai",
    isFeatured: true,
    shortDescription: "Soft sand, warm water and an easy pace along Dubai's coastline.",
    description:
      "Jumeirah is where Dubai slows down. Mornings are for swimming, afternoons for shade and a good book, and evenings for dinner with the Gulf in view.\n\nThe beach is close enough to the city to combine both in one trip.",
    coverImage: photo("1518684079-3c830dcef090"),
    gallery: [photo("1512453979798-5ea266f8880c")],
    highlights: ["Long stretches of sandy beach", "Views of the Burj Al Arab", "Warm water for much of the year", "City attractions a short drive away"],
  },
  {
    title: "Santorini Romantic Retreat",
    category: "Romantic Retreats",
    location: "Santorini, Greece",
    isFeatured: true,
    shortDescription: "Whitewashed lanes, deep blue sea and unhurried sunsets for two.",
    description:
      "Few places are as made for two as Santorini. Wander the lanes between whitewashed houses, share a long lunch above the caldera and end the day watching the light fade over the Aegean.\n\nSpring and early autumn bring softer weather and fewer visitors.",
    coverImage: photo("1533105079780-92b9be482077"),
    gallery: [],
    highlights: ["Sunset views over the caldera", "Quiet village lanes to explore", "Local wine and seafood", "Boat trips around the island"],
  },
  {
    title: "Desert Road Adventure",
    category: "Adventure & Nature",
    location: "Arizona and Utah, USA",
    isFeatured: true,
    shortDescription: "Red rock, open roads and some of America's most dramatic landscapes.",
    description:
      "Between Arizona and Utah the road becomes the journey. Drive through red rock country, stop at wide viewpoints and walk among formations shaped over millions of years.\n\nAllow several days, start early to avoid the heat, and leave time for the night sky.",
    coverImage: photo("1509316785289-025f5b846b35"),
    gallery: [photo("1469854523086-cc02fe5d8800")],
    highlights: ["Scenic desert drives", "Red rock viewpoints and short hikes", "Dark skies for stargazing", "Small towns along the way"],
  },
  {
    title: "New York City Lights",
    category: "City Experiences",
    location: "New York, USA",
    hotelCity: "New York",
    isFeatured: true,
    shortDescription: "Broadway nights, skyline views and a new neighbourhood every morning.",
    description:
      "New York is best explored one neighbourhood at a time. Start with coffee downtown, spend the afternoon in a museum or Central Park, then join the crowds under the lights of Times Square.\n\nA central stay keeps the city's landmarks, shows and restaurants within easy reach.",
    coverImage: photo("1485871981521-5b1fd3805eee"),
    gallery: [photo("1496442226666-8d4d0e62e6e9"), photo("1534430480872-3498386e7856")],
    highlights: ["Times Square and Broadway", "Skyline views across Manhattan", "Museums and Central Park", "Food from every part of the world"],
  },
  {
    title: "Marina Bay Discovery",
    category: "City Experiences",
    location: "Marina Bay, Singapore",
    hotelCity: "Singapore",
    shortDescription: "Waterfront walks, bold architecture and a skyline that comes alive at night.",
    description:
      "Marina Bay shows Singapore at its most striking. Walk the waterfront by day, explore nearby gardens and galleries, and return after dark when the skyline reflects across the bay.\n\nThe area is compact and easy to explore on foot or by public transport.",
    coverImage: photo("1525625293386-3f8f99389edd"),
    gallery: [photo("1565967511849-76a60a516170")],
    highlights: ["Waterfront promenade", "The Merlion and city skyline", "Hawker food nearby", "Easy to explore on foot"],
  },
  {
    title: "London for Two",
    category: "Romantic Retreats",
    location: "London, United Kingdom",
    hotelCity: "London",
    shortDescription: "Riverside walks, theatre evenings and golden light over Westminster.",
    description:
      "London makes an easy romantic break. Walk beside the Thames at sunset, choose a play in the West End and spend a slow morning in one of the city's markets or parks.\n\nIt works all year: long summer evenings, autumn parks or winter lights.",
    coverImage: photo("1529655683826-aba9b3e77383"),
    gallery: [photo("1513635269975-59663e0ac1ad")],
    highlights: ["Sunset walks by the Thames", "West End theatre", "Markets, parks and galleries", "Classic landmarks close together"],
  },
];
