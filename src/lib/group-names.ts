export const groupKinds = [
  {
    value: "friends",
    label: "Friends",
    names: ["The Usual Suspects", "Plan B Committee", "No Plans, Just Vibes", "Table for All", "Still Typing…", "Seen at 2 AM", "Voice Note Club", "The Late Repliers", "Snack Alliance", "Chaos Coordinators", "Bad Ideas Only", "The Inner Circle", "Weekend Warriors", "Lost Without Maps", "Coffee Before Talking", "Partners in Crumbs", "The Group Chat Upstairs", "Forever Five Minutes Away", "Friends With Fries", "Unfinished Business", "The Overthinkers", "One Brain Cell", "Off the Record", "The Good Company"],
    withWord: ["Team {}", "The {} Crew", "{} and Friends", "{} After Dark", "The Real {}", "{} Social Club"],
  },
  {
    value: "family",
    label: "Family",
    names: ["Home Team", "The Family Table", "Roots and Branches", "Under One Roof", "Sunday Lunch", "Mum Says Hi", "Who Ate the Leftovers?", "The Loud Side", "Generations", "Family Matters", "Kitchen Cabinet", "Same Nose, Different Pose", "Our Little Village", "All Relative", "Pass the Salt", "The Fam Jam", "Grandma’s Favourites", "Blood and Biscuits", "Missed Calls From Mum", "The Household", "Heart of Home", "Family Newsroom", "Love, Always", "The Reunion"],
    withWord: ["The {} Family", "{} HQ", "Everyone {}", "The {} Clan", "House of {}", "{} Unlimited"],
  },
  {
    value: "cousins",
    label: "Cousins",
    names: ["Cousins Without Borders", "The Kids’ Table", "First Friends", "Cousin Connection", "Same Grandparents, Different Drama", "Cousins in Crime", "Grandma’s Army", "The Next Generation", "Built-in Best Friends", "Cousin Republic", "Holiday Trouble", "The Cousin Code", "Wedding Dance Squad", "Summer at Grandma’s", "Related and Regretting It", "Cousins United", "The Family Rebels", "Childhood Witnesses", "Cousin Council", "Branch Office"],
    withWord: ["{} Cousins", "Cousins of {}", "The {} Cousin Club", "The {} Kids"],
  },
  {
    value: "girls",
    label: "Girls and sisters",
    names: ["Queens Only", "Sister Signal", "The Glow Up Group", "Girls Who Lunch", "Heels and Deals", "Lipstick Lounge", "Sisters by Heart", "Main Characters", "The Powder Room", "Brunch Bunch", "Ladies First", "Wonder Women", "Pretty Busy", "Tea Time", "Same Shoe Size", "Chai and Chatter", "The Golden Girls", "Soul Sisters", "Hold My Earrings", "She Said What?", "Bold and Blunt", "Moonlight Girls"],
    withWord: ["{} Girls", "Queens of {}", "The {} Sisterhood", "{} Ladies Club"],
  },
  {
    value: "work",
    label: "Work",
    names: ["Quick Question", "This Could Be a Chat", "Reply All", "The Deadline Dodgers", "Coffee Machine News", "Out of Office", "Desk Mates", "The Night Shift", "Action Items", "Monday Survivors", "Team Loading…", "Per My Last Message", "Lunch at One", "The Task Force", "Shift Swap", "Friday Feeling", "Project Room", "Daily Briefing", "On the Same Page", "The Think Tank", "Clocked Out", "Break Room"],
    withWord: ["{} Team", "{} Updates", "{} Shift Plan", "{} Project Room", "Inside {}", "{} After Work"],
  },
  {
    value: "school",
    label: "School and college",
    names: ["Last Bench Legends", "Homework Hotline", "Attendance: 75%", "Study Now, Panic Later", "Group Project Survivors", "Class Notes Exchange", "The Backbenchers", "Exam Emergency", "Library Whispers", "Canteen Regulars", "Assignment Due When?", "Hostel Diaries", "Graduates in Progress", "Semester Survivors", "Notes and Naps", "Section A Forever", "Lab Partners", "The Study Room", "Reunion Pending", "Bunk Mates"],
    withWord: ["{} Batch", "Class of {}", "{} Study Group", "{} Alumni", "{} Notes", "{} Parents"],
  },
  {
    value: "business",
    label: "Customers and business",
    names: ["First to Know", "New Arrivals", "Members Only Offers", "The Regulars", "Early Access", "Daily Deals", "Order Updates", "Insider List", "Fresh This Week", "VIP Customers", "Shop Talk", "Behind the Counter", "Weekly Specials", "Product News", "Customer Corner", "Pre-Order Club", "Wholesale Buyers", "Thank You Club"],
    withWord: ["{} Insiders", "{} VIPs", "{} Offers", "{} Customers", "{} Community", "{} New Arrivals", "Friends of {}"],
  },
  {
    value: "sport",
    label: "Sports and games",
    names: ["Extra Time", "Full Toss", "Injury Time", "One More Game", "Weekend League", "Net Practice", "Game On", "The Substitutes", "Bench Strength", "Offside Again", "Respawn Point", "Lag Is Real", "GG Everyone", "Early Morning Runners", "Rest Day Rebels", "The Away End", "Match Day", "Final Over", "Player Two Ready", "Sunday Kick-off"],
    withWord: ["{} FC", "{} Strikers", "{} Match Day", "{} Runners", "{} Gaming", "Team {} XI"],
  },
  {
    value: "places",
    label: "Trips and neighbours",
    names: ["Passport Ready", "Are We There Yet?", "Window Seat", "Lost Luggage", "Out of Office Mode", "Bags Packed", "The Group Trip That Happened", "Beach Please", "Road Trip Radio", "Next Stop", "Our Street", "Good Neighbours", "The Building Bulletin", "Parking Updates", "Borrow a Ladder", "Floor by Floor", "Local Lookout", "Weekend Getaway"],
    withWord: ["{} Bound", "{} 2027", "Neighbours of {}", "{} Residents", "Road to {}", "{} Travellers"],
  },
] as const;

export type GroupKind = (typeof groupKinds)[number]["value"];

/** WhatsApp's limit: faq.whatsapp.com/3242937609289432 */
export const GROUP_NAME_LIMIT = 100;

export function groupNames(kind: GroupKind, word: string) {
  const { names, withWord } = groupKinds.find(({ value }) => value === kind)!;
  const own = word.trim();
  // Replaced with a function, so a word such as "$1" stays as it is.
  return own ? [...withWord.map((pattern) => pattern.replace("{}", () => own)), ...names] : [...names];
}
