/** The one plan. Every page takes its price from here. */
export const pricing = {
  monthly: 10,
  currency: "USD",
  price: "$10",
  freeReplies: 400,
} as const;

export const site = {
  name: "Wasend",
  logoPath: "/logo.svg",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3005").replace(/\/$/, ""),
  signupUrl: process.env.NEXT_PUBLIC_SIGNUP_URL ?? "/signup",
  title: "WhatsApp AI Chatbot Builder: No Code, No API | Wasend",
  socialTitle: "Wasend: the no-code WhatsApp AI chatbot builder",
  description:
    `Build a WhatsApp AI agent that answers customers, takes orders and follows up. Link your number with a QR code. ${pricing.freeReplies} AI replies free, then ${pricing.price} a month per agent.`,
  summary:
    `Wasend is a no-code WhatsApp AI chatbot builder for small businesses. You link the WhatsApp or WhatsApp Business number you already use by scanning a QR code, without the WhatsApp Business API, and an AI agent answers customers from your own prices, files and website. It also takes orders, understands voice notes and photos, sends files, follows up with customers who went quiet and hands chats over to a person. The first ${pricing.freeReplies} AI replies are free. After that it costs ${pricing.price} per month per agent, with unlimited AI replies.`,
  /** Other products share the name, and search engines and AI assistants mix them up. */
  notToBeConfusedWith:
    "Wasend answers incoming WhatsApp messages with AI. It is not a bulk message sender or a developer API, and it is not connected to the WaSend app for Shopify, the wasend.dev API or WASender.",
  lastUpdated: "2026-12-27",
  /** When the text of /about last changed or was checked again, including `namesakes`. */
  aboutUpdated: "2026-12-31",
  // What people type into Google, from its autocomplete for the US, India, the UK
  // and Nigeria on 27 December 2026. Autocomplete shows wording, not search volume.
  // "Builder" comes up often there and "maker" never does.
  keywords: [
    "WhatsApp AI chatbot",
    "WhatsApp AI chatbot builder",
    "no code WhatsApp chatbot builder",
    "WhatsApp AI agent for business",
    "AI agent for WhatsApp Business",
    "WhatsApp chatbot without API",
    "WhatsApp chatbot QR code",
    "WhatsApp AI chatbot price",
    "how to make a WhatsApp AI chatbot",
    "WhatsApp AI auto reply",
    "WhatsApp AI receptionist",
    "WhatsApp order bot",
    "WhatsApp bot for groups",
    "WATI alternative",
    "AiSensy alternative",
  ],
} as const;

/** Products people mistake for Wasend, from their own sites. /about and llms.txt list them. */
export const namesakes = [
  { name: "WaSend: WhatsApp Marketing", domain: "wasend.io", text: "A Shopify app for cart recovery, order updates and WhatsApp campaigns" },
  { name: "Wasend API", domain: "wasend.dev", text: "A WhatsApp API for developers, with a site in Portuguese" },
  { name: "WA Send", domain: "wasend.co", text: "Bulk WhatsApp sender software for Windows" },
  { name: "WaSend", domain: "wasend.app", text: "A customer messaging platform built on the WhatsApp Business API" },
  { name: "WasenderApi", domain: "wasenderapi.com", text: "A WhatsApp API for developers" },
] as const;

/** The official pages behind what this site says about Meta's charges and WhatsApp's rules. */
export const sources = {
  metaPricing: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing",
  unofficialApps: "https://faq.whatsapp.com/1217634902127718",
  automatedMessaging: "https://faq.whatsapp.com/5957850900902049",
  metaAgent: "https://faq.whatsapp.com/291930066973116",
  /** When someone last read them. Change it only after reading them again. */
  checked: "27 December 2026",
} as const;

export const nav = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#features", label: "Features" },
  { href: "/#use-cases", label: "Use cases" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#compare", label: "Compare" },
  { href: "/#faq", label: "FAQ" },
  { href: "/tools", label: "Free tools" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
] as const;

/** The header bar has room for six links. The rest stay in the phone menu and the footer. */
export const barNav = nav.filter(({ label }) => label !== "Compare" && label !== "FAQ" && label !== "About");

export const steps = [
  {
    title: "Teach it your business",
    text: "Name your agent, choose its tone and add what it should know: prices, opening hours, common questions, PDFs or your website.",
  },
  {
    title: "Scan the QR code",
    text: "Open WhatsApp on your phone, go to Linked devices and tap Link a device. Scan the code Wasend shows you, or type a pairing code instead.",
  },
  {
    title: "Watch it reply",
    text: "The AI starts answering new messages in each customer’s language. Every chat appears in your dashboard, where you can step in.",
  },
] as const;

export const features = [
  {
    icon: "key",
    title: "A WhatsApp chatbot without the API",
    text: "Link your number the way you link WhatsApp Web. There’s no Meta developer account, API key, business verification or message template to set up.",
  },
  {
    icon: "gift",
    title: `${pricing.freeReplies} AI replies to try it`,
    text: `Test every feature with real customers before you pay, with no credit card. Then it’s ${pricing.price} a month per agent for unlimited AI replies.`,
  },
  {
    icon: "wand",
    title: "No flows to build",
    text: "You don’t draw decision trees or write code. Explain your business in plain words, and the AI works out how to answer each question.",
  },
  {
    icon: "orders",
    title: "An order bot, built in",
    text: "The AI asks for the items and delivery details, reads the order back and saves it when the customer confirms. It can message you on WhatsApp for each new order.",
  },
  {
    icon: "voice",
    title: "Understands voice notes and photos",
    text: "It turns voice notes of up to five minutes into text, and looks at product pictures and payment screenshots before it answers.",
  },
  {
    icon: "book",
    title: "Answers from your information",
    text: "Add PDFs, Word files, price lists, FAQs or your website. When the answer isn’t there, the AI is told to say so instead of guessing.",
  },
  {
    icon: "clock",
    title: "AI auto-reply, day and night",
    text: "Customers hear back within seconds, even at 2 AM. If they send three short messages in a row, the AI waits a moment and answers them together.",
  },
  {
    icon: "phone",
    title: "Keep the number customers know",
    text: "Wasend works with WhatsApp and WhatsApp Business. You don’t need a new SIM, and your chats stay on your phone.",
  },
  {
    icon: "languages",
    title: "Speaks your customer’s language",
    text: "Someone writes in Spanish, Hindi or Arabic and gets an answer in the same language. You can also set one language for every reply.",
  },
  {
    icon: "hand",
    title: "Take over whenever you want",
    text: "Read every chat, reply yourself and pause the AI for that customer. It can also alert you on WhatsApp when someone needs a person.",
  },
  {
    icon: "files",
    title: "Sends your menu, photos and PDFs",
    text: "Upload a file once, and the AI sends the right one when a customer asks for it.",
  },
  {
    icon: "followUp",
    title: "Follows up on quiet chats",
    text: "Write the rule in your own words, such as “check in after a day if they asked the price but didn’t order”.",
  },
  {
    icon: "groups",
    title: "Works as a WhatsApp group bot",
    text: "Choose the groups where the AI is on. It answers when someone tags your number or replies to it, and stays quiet otherwise.",
  },
  {
    icon: "plug",
    title: "Connects to your store or CRM",
    text: "Give the AI access to your own API, and it can look up stock, an order’s status or a booking in the middle of a chat.",
  },
] as const;

/** What the plan includes, listed in the pricing section. */
export const included = [
  "Unlimited AI replies, with no message fees",
  "Your own WhatsApp number, one for each agent",
  "Answers from your files, FAQs and website",
  "Order taking and automatic follow-ups",
  "Voice notes, photos and WhatsApp groups",
  "One inbox for every chat, with human takeover",
  "The AI itself, so there’s no OpenAI key to buy",
] as const;

// What Meta charges and requires is on its pricing page (sources.metaPricing).
export const comparison = [
  { label: "How it connects", api: "Meta’s official API, with a developer account", wasend: "Linked device, by QR code or pairing code" },
  { label: "Official WhatsApp connection", api: "Yes", wasend: "No, Wasend is independent" },
  { label: "Message fees", api: "Meta charges for templates, and for replies after the first 1,000 a month per number", wasend: "None" },
  { label: "Platform fee", api: "Set by each platform", wasend: `${pricing.price} a month per agent` },
  { label: "AI replies", api: "Often limited by plan or credits", wasend: "Unlimited on the paid plan" },
  { label: "Free to try", api: "Varies by platform", wasend: `First ${pricing.freeReplies} AI replies` },
  { label: "Writing to a customer after 24 hours", api: "Needs an approved template", wasend: "No templates" },
  { label: "Time to go live", api: "Depends on Meta’s setup and approvals", wasend: "A few minutes" },
  {
    label: "Best for",
    api: "Approved campaigns, large teams and high volumes",
    wasend: "Small businesses that want AI to answer incoming messages",
  },
] as const;

export const useCases = [
  {
    icon: "store",
    title: "Online stores",
    text: "“Is this in stock in blue?” The AI answers from your product list, sends photos, explains delivery and returns, and takes the order in the chat.",
  },
  {
    icon: "utensils",
    title: "Restaurants, cafés and bakeries",
    text: "It sends the menu, says where you deliver and until when, takes food orders and passes table requests to your staff.",
  },
  {
    icon: "clinic",
    title: "Clinics, salons and spas",
    text: "Think of it as a WhatsApp AI receptionist. It explains services and prices, then collects the day and time a client wants for your front desk to confirm.",
  },
  {
    icon: "building",
    title: "Real estate agents",
    text: "It asks buyers and renters about budget, area and move-in date, and sends photos or floor plans, so you call back already knowing what they need.",
  },
  {
    icon: "sparkles",
    title: "Coaches, creators and course sellers",
    text: "It explains what each course covers, what it costs and how to join, while you get on with teaching.",
  },
  {
    icon: "graduation",
    title: "Schools and training centres",
    text: "During admissions, it answers the same questions about fees, class times and documents for every parent, and sends your brochure.",
  },
  {
    icon: "plane",
    title: "Hotels and travel",
    text: "Guests in any time zone can ask about rooms, check-in and what a package includes, and get an answer in their own language.",
  },
  {
    icon: "briefcase",
    title: "Trades and local services",
    text: "It collects the job, the address and a photo of the problem while you’re busy with another customer, then lets you know.",
  },
] as const;

export const faqs = [
  {
    q: "What is Wasend?",
    a: `Wasend is a no-code WhatsApp AI chatbot builder for small businesses. You scan a QR code to link the WhatsApp number you already use, tell the AI about your business, and it answers customers day and night. It can also take orders, follow up and call you in when a customer needs a person. The first ${pricing.freeReplies} AI replies are free, then it costs ${pricing.price} a month per agent.`,
  },
  {
    q: "How much does a WhatsApp AI chatbot cost per month?",
    a: `Wasend costs ${pricing.price} (USD) per month for each AI agent, with unlimited AI replies and no message fees. Platforms built on the WhatsApp Business API usually have two costs: their own plan, and Meta’s message charges. Since 1 October 2026, Meta charges for replies after the first 1,000 a month per number. If Meta’s own AI agent writes the replies on that platform, Meta says each one typically costs about 4 to 5 US cents.`,
  },
  {
    q: "Is there a free WhatsApp AI chatbot?",
    a: `You can use Wasend free for your first ${pricing.freeReplies} AI replies, with every feature and no credit card. That’s enough to see how it handles real customers. To carry on after that, it’s ${pricing.price} a month per agent.`,
  },
  {
    q: "Can I make a WhatsApp chatbot without the API?",
    a: "Yes. Wasend connects as a linked device, the way WhatsApp Web does, so you don’t need the WhatsApp Business API, a Meta developer account, business verification or message templates. You scan a QR code or type a pairing code. The trade-off is that this isn’t an official WhatsApp connection, so read the answer about account bans before you link your main number.",
  },
  {
    q: "Can WhatsApp ban my number for using a chatbot?",
    a: "It can happen. WhatsApp says it may temporarily or permanently ban accounts that link to unofficial apps, and that bulk or automated messaging breaks its terms. Wasend is an independent app, so that risk applies. Replying only to people who message you first and never sending promotions nobody asked for can lower the risk, but not remove it. If your business can’t be without its number, use the official WhatsApp Business API or try Wasend on a second number.",
  },
  {
    q: "What is the difference between a WhatsApp chatbot and an AI agent?",
    a: "A basic WhatsApp chatbot follows a script: it reacts to keywords or buttons and gets stuck when someone asks in a different way. An AI agent understands ordinary sentences, finds the answer in your information and can do things, such as saving an order, sending a file or checking stock. Wasend is an AI agent that you set up without code.",
  },
  {
    q: "How is Wasend different from the AI agent in WhatsApp Business?",
    a: "Meta Business Agent is Meta’s own AI inside the WhatsApp Business app. WhatsApp says it’s only available to select businesses in limited countries, and doesn’t support every language. Wasend is an independent service that works with both the regular WhatsApp app and WhatsApp Business. It saves orders to a dashboard, follows up by rules you write and can look things up in your own store or CRM.",
  },
  {
    q: "Can I connect ChatGPT to WhatsApp Business?",
    a: "Doing it yourself usually takes an OpenAI API key and either a developer or an automation tool. With Wasend the AI is already included. You scan a QR code, add your business information and it starts replying, with no ChatGPT subscription or API key to pay for.",
  },
  {
    q: "Does it work with my existing WhatsApp number?",
    a: "Yes, with both the regular WhatsApp app and the WhatsApp Business app. You keep your number, your chats and your phone, and can still answer people yourself. Wasend appears in WhatsApp under Linked devices, and you can remove it there at any time.",
  },
  {
    q: "What can I teach the AI about my business?",
    a: "Paste text, add your website address, or upload PDF, Word (.docx), CSV and plain text files. Most businesses start with prices, opening hours, delivery areas and the questions they answer every day. You can change any of it later.",
  },
  {
    q: "What happens when the AI doesn’t know the answer?",
    a: "It’s told to say so instead of making something up. You can also describe when it should call a person: it then messages you on WhatsApp and can stop replying to that customer. And if it finds it’s talking to another bot, it switches itself off in that chat, so the two don’t answer each other forever.",
  },
  {
    q: "Can the chatbot take orders and book appointments on WhatsApp?",
    a: "It takes orders from start to finish: it asks for the items and delivery details, reads the order back, saves it when the customer confirms and can alert you on WhatsApp. For appointments, it collects the day, time and details, and your team confirms. If your booking system has an API, the AI can check it during the chat.",
  },
  {
    q: "Can it understand voice messages and photos?",
    a: "Yes. It turns voice messages of up to five minutes into text and answers in writing. It also looks at photos, such as a product picture or a payment screenshot. You can switch either of these off.",
  },
  {
    q: "Which languages does the AI reply in?",
    a: "It replies in the language the customer writes in, including English, Spanish, Hindi, Arabic, Portuguese, French, Bengali and Indonesian. If you prefer, you can tell it to always answer in one language.",
  },
  {
    q: "Can I add the AI bot to a WhatsApp group?",
    a: "Yes. Your number has to be in the group, and you switch the AI on for the groups you choose. It answers when someone tags your number or replies to one of its messages. It ignores the rest of the conversation.",
  },
  {
    q: "Can I take over a chat from the AI?",
    a: "Yes. Every conversation is in your dashboard, and you can reply from there or from your phone. Pause the AI for one customer and it carries on answering everyone else.",
  },
  {
    q: "Does my phone have to stay online?",
    a: "No. Linked devices keep working while your phone is switched off or offline. WhatsApp disconnects linked devices that stay inactive for too long, so open WhatsApp on your phone at least every couple of weeks.",
  },
  {
    q: "Can I send bulk WhatsApp messages with Wasend?",
    a: "No. Wasend answers people who write to you, and follows up in chats you already have. It isn’t a bulk sender, and it doesn’t send campaigns to contact lists. For approved, high-volume campaigns, use a platform built on the official WhatsApp Business API.",
  },
  {
    q: "Is Wasend an alternative to WATI, AiSensy or Interakt?",
    a: `It is if you mainly want AI to answer incoming messages. WATI, AiSensy and Interakt run on the official WhatsApp Business API, so they suit teams that send approved campaigns and need an official connection. Wasend skips the API: you scan a QR code and pay ${pricing.price} a month per agent for unlimited AI replies, after ${pricing.freeReplies} free ones.`,
  },
  {
    q: "Is Wasend part of WhatsApp or Meta?",
    a: `No. Wasend is independent and is not affiliated with, endorsed by or sponsored by WhatsApp LLC or Meta Platforms, Inc. Our website is ${site.url.replace(/^https?:\/\//, "")}. Other products have similar names, including the WaSend app for Shopify, the wasend.dev API and WASender. Wasend isn’t connected to any of them.`,
  },
] as const;
