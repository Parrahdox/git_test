/* ============================================================
   Sullivan Independent News — placeholder content
   Headlines and topics adapted from mysullivannews.com as
   demo data. Body copy is placeholder text written for this
   redesign prototype.
   ============================================================ */

const SITE = {
  name: "Sullivan Independent News",
  tagline: "Your hometown weekly — serving Sullivan, Bourbon & surrounding communities",
  url: "https://www.mysullivannews.com",
  address: "411 Scottsdale Dr, Sullivan, MO 63080",
  phone: "573-468-6511",
  email: "general@sullivannews.net",
  social: {
    facebook: "https://www.facebook.com/SullivanIndependent",
    youtube: "https://www.youtube.com/@SullivanIndependentNews"
  }
};

const CATEGORIES = {
  news:      { label: "News",       color: "#1d4e89" },
  sports:    { label: "Sports",     color: "#2e7d32" },
  community: { label: "Community",  color: "#b3541e" },
  school:    { label: "School",     color: "#6a3d9a" },
  church:    { label: "Church",     color: "#8d6e63" },
  obituaries:{ label: "Obituaries", color: "#546e7a" }
};

const ARTICLES = [
  {
    id: "lady-eagles-win-districts",
    category: "sports",
    title: "Lady Eagles Win Districts",
    deck: "Sullivan claims the district championship behind a dominant second-half performance, punching their ticket to sectionals.",
    author: "Sports Desk",
    date: "2026-06-09",
    readMins: 4,
    featured: true,
    tags: ["Sullivan Eagles", "Basketball", "Districts"],
    body: [
      "SULLIVAN — The Lady Eagles brought home the district championship Saturday night, capping a season of steady improvement with their most complete performance of the year in front of a packed home crowd.",
      "After trading baskets through a tense first half, Sullivan pulled away in the third quarter with a 14-2 run keyed by relentless defensive pressure and timely shooting from beyond the arc.",
      "\"These girls have worked for this moment since June,\" the head coach said after the trophy presentation. \"They believed in each other when it mattered most, and the community showed up in a big way tonight.\"",
      "The win advances the Lady Eagles to sectional play next week. Tickets and travel details will be published in next week's print edition and on this site as soon as they are confirmed.",
      "Fans lined Highway 185 to welcome the team bus home, with the fire department providing an escort into town — a tradition that never gets old in Sullivan."
    ]
  },
  {
    id: "fire-district-training-center",
    category: "news",
    title: "Sullivan Fire District Breaks Ground On New Training Center",
    deck: "The long-planned facility will give area firefighters a dedicated space for live-burn drills, technical rescue practice, and regional training events.",
    author: "Staff Report",
    date: "2026-06-10",
    readMins: 5,
    featured: false,
    tags: ["Fire District", "Public Safety", "Development"],
    body: [
      "SULLIVAN — Shovels hit the dirt Tuesday morning as the Sullivan Fire Protection District officially broke ground on its new training center, a project years in the making.",
      "District officials say the facility will include a multi-story training tower, classroom space, and props for vehicle extrication and confined-space rescue drills — capabilities that previously required crews to travel out of the area.",
      "\"Every hour our firefighters spend training here is an hour they're better prepared to protect this community,\" the fire chief told the crowd gathered for the ceremony.",
      "Funding for the project comes from a combination of district reserves, a state grant, and donations from local businesses. Construction is expected to take roughly ten months, weather permitting.",
      "Once complete, the district plans to host regional training events, bringing departments from across Franklin and Crawford counties to Sullivan."
    ]
  },
  {
    id: "chuck-ray-recognized-mrpc",
    category: "news",
    title: "Chuck Ray Recognized By Meramec Regional Planning Commission",
    deck: "The longtime community leader was honored for decades of service to Sullivan and the wider Meramec region.",
    author: "Staff Report",
    date: "2026-06-08",
    readMins: 3,
    featured: false,
    tags: ["Community Leaders", "MRPC"],
    body: [
      "ST. JAMES — The Meramec Regional Planning Commission honored Sullivan's Chuck Ray at its annual dinner last week, recognizing a career of public service that has touched nearly every corner of the community.",
      "Colleagues credited Ray with championing infrastructure improvements, supporting local economic development efforts, and mentoring a generation of civic leaders.",
      "\"Chuck never asked who would get the credit — he just asked what needed to get done,\" one commissioner said during the presentation.",
      "Ray, characteristically, deflected the praise. \"Sullivan is full of people who give their time without anyone noticing,\" he said. \"This award belongs to all of them.\""
    ]
  },
  {
    id: "rooftop-food-drive-returns",
    category: "community",
    title: "Annual Roof Top Food Drive Returns This Weekend",
    deck: "Organizers will once again take to the rooftop until the trailer is full — and they're counting on Sullivan's famous generosity.",
    author: "Community Desk",
    date: "2026-06-07",
    readMins: 3,
    featured: false,
    tags: ["Food Drive", "Charity", "Local Events"],
    body: [
      "SULLIVAN — One of the town's most beloved traditions returns this weekend as volunteers climb to the rooftop for the annual Roof Top Food Drive, refusing to come down until the donation trailer is filled.",
      "All donations benefit the local food pantry, which reports that summer is its leanest season — school meal programs pause, but family grocery bills don't.",
      "Most-needed items include canned proteins, peanut butter, cereal, and shelf-stable milk. Monetary donations are also accepted and stretch furthest, organizers say, thanks to wholesale purchasing.",
      "Last year's drive set a record, filling the trailer in under 30 hours. \"We'd love to break it again,\" an organizer said. \"Sullivan has never let us down.\""
    ]
  },
  {
    id: "sullivan-hosts-district-tourney",
    category: "sports",
    title: "Sullivan Set To Host District Tourney",
    deck: "The Eagles earn hosting duties for this year's district tournament, bringing post-season basketball back to Sullivan.",
    author: "Sports Desk",
    date: "2026-06-05",
    readMins: 4,
    featured: false,
    tags: ["Sullivan Eagles", "Basketball", "Districts"],
    body: [
      "SULLIVAN — Post-season basketball is coming home. Sullivan High School has been selected to host this year's district tournament, school officials confirmed this week.",
      "Hosting duties bring a packed week of games to the high school gymnasium, along with a welcome boost for local restaurants and businesses as visiting fans flood into town.",
      "The athletic department is recruiting volunteers for concessions, ticketing, and hospitality. Those interested can contact the high school office.",
      "Bracket assignments and game times will be published as soon as they are released, both in the print edition and on this website."
    ]
  },
  {
    id: "eagles-fall-potosi-comeback",
    category: "sports",
    title: "Eagles Fall 8-7 In Furious Comeback Bid Against Potosi",
    deck: "Down seven runs in the fourth, Sullivan clawed back to within one before running out of innings.",
    author: "Sports Desk",
    date: "2026-06-04",
    readMins: 3,
    featured: false,
    tags: ["Sullivan Eagles", "Baseball"],
    body: [
      "POTOSI — It nearly became one of the great comebacks in recent memory. Trailing 7-0 in the fourth inning, the Eagles stormed back to within a single run before falling 8-7 at Potosi.",
      "A five-run sixth inning, sparked by back-to-back doubles, brought Sullivan to the brink. The tying run stood at third base when the final out was recorded.",
      "\"I told the boys there's no quit in this team, and they proved it,\" the coach said. \"If we play seven innings like we played the last four, we beat anybody.\"",
      "The Eagles return home Friday for a conference matchup. First pitch is set for 4:30 p.m."
    ]
  },
  {
    id: "lady-eagles-first-win-laquey",
    category: "sports",
    title: "Lady Eagles Net First Win Of Season In 4-1 Road Victory At Laquey",
    deck: "Three second-half goals power Sullivan past Laquey for the program's first win of the spring campaign.",
    author: "Sports Desk",
    date: "2026-06-02",
    readMins: 3,
    featured: false,
    tags: ["Sullivan Eagles", "Soccer"],
    body: [
      "LAQUEY — The Lady Eagles picked up their first win of the season Tuesday, taking down Laquey 4-1 on the road behind a dominant second-half surge.",
      "After a 1-1 deadlock at the break, Sullivan found another gear, scoring three unanswered goals in a 20-minute stretch.",
      "The coaching staff praised the team's midfield play and improved finishing. \"We created chances all season — tonight we buried them,\" the coach said.",
      "Sullivan returns home Thursday looking to build a streak."
    ]
  },
  {
    id: "school-board-special-meeting",
    category: "school",
    title: "Special School Board Meeting Set For High School Auditorium",
    deck: "The Sullivan School District board will take up facilities planning and budget items at a special public session.",
    author: "Staff Report",
    date: "2026-06-06",
    readMins: 3,
    featured: false,
    tags: ["School Board", "Sullivan Schools"],
    body: [
      "SULLIVAN — The Sullivan School District Board of Education will hold a special purpose meeting at 6 p.m. in the High School Auditorium, district officials announced.",
      "Agenda items include long-range facilities planning, summer maintenance projects, and a preliminary look at next year's budget.",
      "The meeting is open to the public, and a comment period is scheduled near the start of the session.",
      "The full agenda is available at the district office and will be posted to the district website 24 hours before the meeting."
    ]
  },
  {
    id: "aldermen-downtown-improvements",
    category: "news",
    title: "Board Of Aldermen Reviews Downtown Improvement Plans",
    deck: "Sidewalk repairs, new lighting, and facade grants headline the city's proposed downtown investment package.",
    author: "Staff Report",
    date: "2026-06-03",
    readMins: 4,
    featured: false,
    tags: ["City Government", "Downtown"],
    body: [
      "SULLIVAN — The Board of Aldermen got its first detailed look Monday at a proposed downtown improvement package that would bring sidewalk repairs, period lighting, and a facade grant program to the city's historic core.",
      "City staff presented cost estimates and a phased timeline, with the first phase targeting the blocks nearest the railroad crossing.",
      "Several business owners spoke in favor of the plan during public comment, citing the success of similar programs in neighboring towns.",
      "The board is expected to vote on first-phase funding at its next regular meeting. Coverage will follow in next week's edition."
    ]
  },
  {
    id: "track-field-borgia-tournament",
    category: "sports",
    title: "Track & Field Squad Competes At Borgia Tournament",
    deck: "Personal bests highlight Sullivan's third meet of the season as the squad builds toward conference.",
    author: "Sports Desk",
    date: "2026-06-01",
    readMins: 3,
    featured: false,
    tags: ["Sullivan Eagles", "Track & Field"],
    body: [
      "WASHINGTON — Sullivan's track and field team traveled to Borgia Tuesday for its third tournament of the season, coming home with a handful of personal bests and growing confidence.",
      "Distance runners led the way, with strong showings in the 1600 and 3200, while the throws group continued its steady climb up the leaderboards.",
      "\"We're peaking at the right time,\" the head coach said. \"The goal has always been conference and districts — everything before that is preparation.\"",
      "Full results will appear in this week's print edition."
    ]
  },
  {
    id: "bourbon-community-notes",
    category: "community",
    title: "Bourbon Community Notes: Summer Events Calendar Fills Up",
    deck: "From the city park concert series to the fire department fish fry, Bourbon's summer calendar is packed.",
    author: "Community Desk",
    date: "2026-05-31",
    readMins: 3,
    featured: false,
    tags: ["Bourbon", "Local Events"],
    body: [
      "BOURBON — Summer is shaping up to be a busy one in Bourbon, with community organizations announcing a full slate of events through August.",
      "The city park concert series kicks off this month with a local bluegrass act, followed by the fire department's annual fish fry — long considered the unofficial start of summer.",
      "The community betterment association is also seeking vendors for the fall festival; applications are available at city hall.",
      "Have a Bourbon-area event to share? Send details to the news desk and we'll add it to the community calendar."
    ]
  },
  {
    id: "vbs-roundup-church-news",
    category: "church",
    title: "Church News: Vacation Bible School Roundup For Area Congregations",
    deck: "A guide to VBS dates, themes, and registration details for churches across the Sullivan and Bourbon area.",
    author: "Community Desk",
    date: "2026-05-30",
    readMins: 3,
    featured: false,
    tags: ["Church News", "VBS"],
    body: [
      "SULLIVAN — Area churches have announced their summer Vacation Bible School schedules, with programs running throughout June and July for children of all ages.",
      "Most programs are free and open to the community, with registration available at each church office or online.",
      "Themes this year range from ocean adventures to frontier camps, with music, crafts, games, and snacks on every schedule.",
      "Churches wishing to add or update a listing can contact the news office by Friday for inclusion in the following week's edition."
    ]
  },
  {
    id: "obituaries-week-of-june-8",
    category: "obituaries",
    title: "Obituaries: Week Of June 8",
    deck: "Remembering the lives of our neighbors. Full obituaries appear in this week's print edition.",
    author: "Staff",
    date: "2026-06-08",
    readMins: 2,
    featured: false,
    tags: ["Obituaries"],
    body: [
      "The Sullivan Independent News publishes obituaries weekly as a service to the families of our community. The following notices were received this week; full obituaries, service details, and memorial information appear in the print edition and e-Edition.",
      "Families wishing to submit an obituary may do so through their funeral home or by contacting our office directly at 573-468-6511.",
      "Submissions received by Monday at noon will appear in that week's edition.",
      "Our deepest sympathies are with all the families who have lost loved ones this week."
    ]
  }
];
