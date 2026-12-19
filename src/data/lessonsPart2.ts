import { LessonData } from '../types';

export const LESSONS_PART_2: LessonData[] = [
  {
    id: 6,
    title: 'Internet Browsers',
    shortTitle: 'Internet Browsers',
    category: 'Everyday Tools',
    estimatedMinutes: 14,
    description:
      'Finally clear up the difference between Google and Google Chrome, learn what tabs, bookmarks, cookies, cache, and private browsing do, and master time-saving shortcuts.',
    summary:
      'A browser (Chrome, Safari, Edge, Firefox) is the app that displays websites. A search engine (Google, Bing) is a website you visit inside a browser to find pages.',
    keyTakeaways: [
      'Browsers open websites; search engines help you find them—Google and Google Chrome are not the same thing.',
      'Tabs let you keep several websites open cleanly inside one browser window.',
      'Cookies remember helpful info like carts and logins; cache stores temporary page parts to load faster.',
      'Private/Incognito mode hides history from your own device—not from websites or your ISP.',
    ],
    primarySimulation: 'browser-practice',
    sections: [
      {
        id: 'l6-browser-vs-search',
        title: 'Google vs. Google Chrome—solved forever',
        paragraphs: [
          'This is one of the most common questions adults ask, and the answer is wonderfully simple: a browser is the program installed on your device that opens websites. A search engine is a website you visit to search for information.',
          'Think of a browser like your car, and a search engine like a road map. You can open Google Search inside Google Chrome, Apple Safari, Microsoft Edge, or Mozilla Firefox—whichever car you prefer to drive.',
        ],
        bullets: [
          {
            label: 'Google Chrome',
            text: 'Popular browser made by Google; available on Windows, Mac, Android, and iPhone.',
          },
          {
            label: 'Apple Safari',
            text: 'Built right into iPhones, iPads, and Mac computers; designed for smooth battery life.',
          },
          {
            label: 'Microsoft Edge',
            text: 'Built into modern Windows computers, offering reading tools and strong integration with Microsoft 365.',
          },
          {
            label: 'Mozilla Firefox',
            text: 'Independent, nonprofit-backed browser widely respected for privacy options.',
          },
          {
            label: 'Browser extensions',
            text: 'Optional small add-ons you install into a browser—like a spell-checker or password manager helper.',
          },
        ],
        whyCare:
          'When someone says “just open your browser,” you’ll immediately know they mean Chrome, Safari, Edge, or Firefox—not necessarily a search bar.',
      },
      {
        id: 'l6-cookies-cache',
        title: 'Tabs, bookmarks, history, cookies, cache, and incognito',
        paragraphs: [
          'Browsers keep a few quiet helper features working in the background so the web feels convenient:',
        ],
        bullets: [
          {
            label: 'Tabs vs. Windows',
            text: 'Tabs are like labeled file folders lined up side by side inside one binder (window). Keeping tabs open lets you flip between email and a recipe without starting over.',
          },
          {
            label: 'Bookmarks & History',
            text: 'Bookmarks save favorite pages permanently (usually with a star icon). History keeps a dated list of pages you recently visited so you can return to something you saw yesterday.',
          },
          {
            label: 'Cookies',
            text: 'Tiny text notes a site stores in your browser to remember you are signed in or keep items in a shopping cart. Not viruses—though tracking cookies are used for targeted ads.',
          },
          {
            label: 'Cache',
            text: 'A temporary shelf holding logos and images so familiar websites load faster. Clearing cache often fixes a webpage that looks scrambled.',
          },
          {
            label: 'Incognito / Private browsing',
            text: 'Opens a window that does not save history or cookies onto your device once closed. Handy on a shared or library computer—but it does NOT make you anonymous to the websites you visit or your ISP.',
          },
        ],
        funFact:
          'Cookies got their name from an old computing term, “magic cookie,” referring to a small packet of data passed back and forth between programs.',
      },
      {
        id: 'l6-practice',
        title: 'Try the simulated browser and keyboard shortcuts',
        paragraphs: [
          'Use the practice browser below to open tabs, close and reopen a tab, bookmark a site, check History, and explore handy keyboard shortcuts for both Windows and Mac.',
        ],
        simulationId: 'browser-practice',
        simulationLabel: 'Open the Browser Practice Simulator',
      },
    ],
    questions: [
      {
        id: 'l6-q1',
        lessonId: 6,
        type: 'multiple-choice',
        prompt: 'What is the difference between Google Chrome and Google Search?',
        options: [
          'They are the exact same product with two names',
          'Chrome is a browser program; Google Search is a website that finds pages',
          'Chrome is only for email; Google Search is only for shopping',
          'Google Search only works on Windows computers',
        ],
        correctIndex: 1,
        explanation:
          'You use a browser (like Chrome, Safari, or Edge) to visit websites, including search engines like Google.',
      },
      {
        id: 'l6-q2',
        lessonId: 6,
        type: 'multiple-choice',
        prompt: 'Which keyboard shortcut reopens the browser tab you accidentally just closed?',
        options: [
          'Ctrl + T (Cmd + T on Mac)',
          'Ctrl + Shift + T (Cmd + Shift + T on Mac)',
          'Ctrl + F (Cmd + F on Mac)',
          'Ctrl + R (Cmd + R on Mac)',
        ],
        correctIndex: 1,
        explanation:
          'Ctrl + Shift + T on Windows (or Cmd + Shift + T on Mac) brings back recently closed tabs in order.',
      },
      {
        id: 'l6-q3',
        lessonId: 6,
        type: 'true-false',
        prompt: 'Private/Incognito mode makes you completely invisible to websites and your internet service provider.',
        options: ['True', 'False'],
        correctIndex: 1,
        explanation:
          'False! It prevents your own device from saving history and cookies from that session, but websites and your ISP can still see the connection.',
      },
      {
        id: 'l6-q4',
        lessonId: 6,
        type: 'multiple-choice',
        prompt: 'What is the main purpose of browser cookies?',
        options: [
          'To store small bits of information like login status or items in your shopping cart',
          'To permanently delete your files',
          'To speed up Wi-Fi hardware inside your router',
          'To verify your street address automatically',
        ],
        correctIndex: 0,
        explanation:
          'Cookies let websites remember helpful context between clicks, such as keeping you signed in while browsing pages.',
      },
      {
        id: 'l6-q5',
        lessonId: 6,
        type: 'multiple-choice',
        prompt: 'If you want to return to a recipe you read yesterday without remembering the exact site name, where should you look?',
        options: [
          'Your browser’s History',
          'Your computer’s Trash folder',
          'Your Wi-Fi password settings',
          'Your camera roll',
        ],
        correctIndex: 0,
        explanation:
          'Browser History keeps a chronological list of pages you visited recently.',
      },
    ],
  },
  {
    id: 7,
    title: 'Navigating the Internet',
    shortTitle: 'Navigating Websites',
    category: 'Everyday Tools',
    estimatedMinutes: 10,
    description:
      'Build everyday fluency moving backward and forward, refreshing stuck pages, using address vs. search bars, right-clicking for extra options, and retracing yesterday’s sites.',
    summary:
      'Once the basic navigation buttons feel like second nature—Back, Forward, Refresh, Bookmarks, History, and Tabs—you can move around the Web calmly without ever feeling lost.',
    keyTakeaways: [
      'Back and Forward step through the pages visited inside your current tab.',
      'Refresh reloads a webpage to grab the newest copy or fix a hiccup.',
      'The modern address bar doubles as a search bar—type a full URL to go straight there, or keywords to search.',
      'Right-clicking (or long-pressing on phones) opens a helpful hidden menu for saving images or opening links in new tabs.',
    ],
    primarySimulation: 'browser-challenge',
    sections: [
      {
        id: 'l7-controls',
        title: 'Everyday buttons that keep you oriented',
        paragraphs: [
          'No matter which browser you prefer, the core navigation toolbar sits at the top in almost the exact same spot. Mastering these few controls eliminates the anxious feeling of “where did my page go?”',
        ],
        bullets: [
          {
            label: 'Back & Forward arrows',
            text: 'Step backward to the previous page in this tab, or forward again if you went back too far.',
          },
          {
            label: 'Refresh (circular arrow)',
            text: 'Asks the server to resend the current webpage. Great when news updates haven’t shown up or a page looks stuck.',
          },
          {
            label: 'Address bar & Search bar',
            text: 'Most browsers combine these into one wide box at the top. Type a web address like library.org to visit it directly, or type a question like “nearest post office” to search.',
          },
          {
            label: 'Right-clicking',
            text: 'Pressing the right mouse button (or tapping with two fingers on a Mac trackpad) opens extra choices like “Open link in new tab” or “Save image as…”',
          },
          {
            label: 'Downloads vs. Uploads',
            text: 'Downloading brings a file from the internet onto your device. Uploading sends a file from your device up to a website.',
          },
        ],
        whyCare:
          'When you accidentally click a link and lose your place, you never need to start over—simply tap Back, check History, or reopen a closed tab.',
      },
      {
        id: 'l7-challenge',
        title: 'Hands-on Browser Navigation Challenge',
        paragraphs: [
          'Follow the guided checklist below inside our practice browser: visit a site, open a new tab, visit a second site, return to the first, bookmark it, close a tab, and bring it right back!',
        ],
        simulationId: 'browser-challenge',
        simulationLabel: 'Start the Navigation Challenge',
      },
    ],
    questions: [
      {
        id: 'l7-q1',
        lessonId: 7,
        type: 'multiple-choice',
        prompt: 'A live news page has been open for an hour and hasn’t shown new scores. Which button should you click?',
        options: ['Bookmark', 'Refresh', 'Back', 'History'],
        correctIndex: 1,
        explanation:
          'Refresh (the circular arrow) asks your browser to download the latest version of the current webpage.',
      },
      {
        id: 'l7-q2',
        lessonId: 7,
        type: 'multiple-choice',
        prompt: 'What happens when you right-click a link and choose “Open link in new tab”?',
        options: [
          'It deletes the link permanently',
          'It leaves your current page intact while loading the new page beside it',
          'It downloads a computer program',
          'It prints the webpage immediately',
        ],
        correctIndex: 1,
        explanation:
          'Opening links in a new tab is a great way to browse search results without losing your main page.',
      },
      {
        id: 'l7-q3',
        lessonId: 7,
        type: 'multiple-choice',
        prompt: 'Sending a scanned PDF form from your laptop to a government portal is called:',
        options: ['Downloading', 'Uploading', 'Bookmarking', 'Refreshing'],
        correctIndex: 1,
        explanation:
          'Sending a file up from your device to a website is uploading. Saving a file down to your device is downloading.',
      },
      {
        id: 'l7-q4',
        lessonId: 7,
        type: 'true-false',
        prompt: 'Modern browser address bars can usually be used both to visit web addresses and to search keywords.',
        options: ['True', 'False'],
        correctIndex: 0,
        explanation:
          'True! Typing a full domain goes straight to the website, while typing words runs a search.',
      },
      {
        id: 'l7-q5',
        lessonId: 7,
        type: 'multiple-choice',
        prompt: 'What is the easiest way to save a website you plan to visit every week?',
        options: [
          'Memorize the IP address',
          'Add it to your Bookmarks (Favorites)',
          'Leave your computer running forever',
          'Email the link to yourself every morning',
        ],
        correctIndex: 1,
        explanation:
          'Bookmarks let you reopen favorite websites in one click anytime.',
      },
    ],
  },
  {
    id: 8,
    title: 'Smartphones and Mobile Internet',
    shortTitle: 'Smartphones & Mobile',
    category: 'Everyday Tools',
    estimatedMinutes: 12,
    description:
      'Compare Wi-Fi with 4G/5G cellular data, understand hotspots, see how apps differ from websites, and make smart choices about camera, mic, and location permissions.',
    summary:
      'Your smartphone visits the exact same internet as a desktop computer, switching automatically between local Wi-Fi and your mobile carrier’s 4G/5G cellular network.',
    keyTakeaways: [
      'Wi-Fi connects to a local router (usually unlimited); cellular data connects through distant cell towers (often limited by your phone plan).',
      'A mobile hotspot lets your phone share its cellular internet connection with a laptop or tablet.',
      'Apps are dedicated programs installed on your phone; websites open inside a mobile browser.',
      'Always check app permissions—only allow camera, microphone, or location access when the app genuinely needs it.',
    ],
    primarySimulation: 'smartphone-simulator',
    sections: [
      {
        id: 'l8-wifi-vs-cell',
        title: 'Wi-Fi vs. cellular data (4G and 5G)',
        paragraphs: [
          'At home, your phone usually connects to Wi-Fi—your local wireless router. When you walk down the street, your phone seamlessly switches to cellular data (4G or 5G), reaching the internet through your carrier’s cell towers.',
          'Both routes reach the exact same global internet. The difference is cost and range: home Wi-Fi generally has generous or unlimited data inside one building, while mobile data works almost everywhere outdoors but may count against a monthly plan limit.',
        ],
        bullets: [
          {
            label: '4G and 5G',
            text: 'Generations of mobile cellular technology. 5G is the newer, faster generation built to handle video and crowded areas more smoothly.',
          },
          {
            label: 'Mobile Hotspot',
            text: 'A phone setting that turns your smartphone into a tiny temporary Wi-Fi router so your laptop can get online when traveling.',
          },
        ],
        whyCare:
          'Switching to Wi-Fi before downloading large updates or streaming movies helps avoid surprise cellular overage charges and often saves battery.',
      },
      {
        id: 'l8-apps-perms',
        title: 'Apps vs. websites, mobile design, and permissions',
        paragraphs: [
          'Websites rearrange themselves into single narrow columns on phones so text stays easy to read with one thumb—that is why the same store looks different on a phone versus a desktop monitor.',
          'An app is a program downloaded from your phone’s app store (like Apple’s App Store or Google Play). Apps can ask for permissions to use your phone’s hardware:',
        ],
        bullets: [
          {
            label: 'Location permission',
            text: 'Makes sense for maps and weather apps (“While Using the App”). Unnecessary for a simple flashlight or solitaire game.',
          },
          {
            label: 'Camera & Microphone',
            text: 'Needed for video calls or photo editing—review carefully before granting to unfamiliar apps.',
          },
        ],
        simulationId: 'smartphone-simulator',
        simulationLabel: 'Open the Interactive Smartphone Simulator',
      },
    ],
    questions: [
      {
        id: 'l8-q1',
        lessonId: 8,
        type: 'multiple-choice',
        prompt: 'Which connection is usually best to use at home for streaming movies or updating apps?',
        options: ['Wi-Fi', 'Cellular roaming', 'Bluetooth headphones', 'Hotspot tethering to your own phone'],
        correctIndex: 0,
        explanation:
          'Home Wi-Fi typically offers fast, reliable connections without using up your monthly mobile data allowance.',
      },
      {
        id: 'l8-q2',
        lessonId: 8,
        type: 'multiple-choice',
        prompt: 'What does a smartphone’s Mobile Hotspot feature do?',
        options: [
          'Warms up the phone screen in winter',
          'Shares the phone’s cellular internet connection with another device like a laptop',
          'Boosts your home router’s wiring',
          'Deletes unused apps automatically',
        ],
        correctIndex: 1,
        explanation:
          'A hotspot lets a nearby tablet or laptop connect to the internet using your phone’s cellular data plan.',
      },
      {
        id: 'l8-q3',
        lessonId: 8,
        type: 'true-false',
        prompt: 'Smartphones and desktop computers connect to two completely different internets.',
        options: ['True', 'False'],
        correctIndex: 1,
        explanation:
          'False! Both reach the exact same global internet—websites simply rearrange their layout to fit smaller phone screens.',
      },
      {
        id: 'l8-q4',
        lessonId: 8,
        type: 'multiple-choice',
        prompt: 'A free flashlight app asks for permission to access your contacts and precise location at all times. What should you do?',
        options: [
          'Allow everything right away',
          'Deny unnecessary permissions—a flashlight doesn’t need contacts or constant location',
          'Email your password to the developer',
          'Turn off your Wi-Fi forever',
        ],
        correctIndex: 1,
        explanation:
          'Only grant permissions that genuinely match what the app does.',
      },
      {
        id: 'l8-q5',
        lessonId: 8,
        type: 'multiple-choice',
        prompt: 'When you are out walking and Wi-Fi is disconnected, what lets your phone check maps and receive emails?',
        options: ['Cellular data (4G/5G)', 'Screen brightness', 'Airplane mode', 'Phone wallpaper'],
        correctIndex: 0,
        explanation:
          'Cellular data connects your phone to nearby cell towers to stay online away from Wi-Fi.',
      },
    ],
  },
  {
    id: 9,
    title: 'Google Search and Artificial Intelligence',
    shortTitle: 'Search & AI Mode',
    category: 'Safety & Smart Use',
    estimatedMinutes: 14,
    description:
      'Learn how search engines rank results, spot sponsored ads, use smart search tips, and understand generative AI, ChatGPT, and Google AI Mode—plus when to verify AI answers.',
    summary:
      'Traditional search engines point you to existing websites across the web. Generative AI tools write conversational summaries and follow-up explanations—helpful for learning, yet always worth double-checking on important facts.',
    keyTakeaways: [
      'Search results often place paid “Sponsored” ads near the very top before organic listings.',
      'Put quotation marks around an exact phrase to narrow down noisy search results.',
      'Generative AI (such as ChatGPT or Google AI Mode) explains concepts naturally and handles follow-up questions.',
      'AI can occasionally make confident mistakes—always verify medical, legal, financial, or safety facts from trusted primary sources.',
    ],
    primarySimulation: 'search-vs-ai',
    sections: [
      {
        id: 'l9-search',
        title: 'How traditional search works (and smart searching tips)',
        paragraphs: [
          'Google does not personally read every webpage when you click Search. Instead, automated programs constantly visit and catalog pages into a massive index—like the index at the back of an enormous encyclopedia. When you search, it ranks the pages it thinks best match your question.',
        ],
        bullets: [
          {
            label: 'Sponsored results & ads',
            text: 'Look for the small “Sponsored” label near the top of search results. Those businesses paid to appear first—they are not always the best or most objective answer.',
          },
          {
            label: 'Exact phrase searching',
            text: 'Wrapping words in quotation marks—like "slow cooker lentil soup"—tells the search engine to find that exact phrase.',
          },
          {
            label: 'Image search & filters',
            text: 'Switch to Images, News, or Maps tabs right under the search box to find visual results, recent reporting, or local directions.',
          },
          {
            label: 'Evaluating results',
            text: 'Glance at the domain name and publication date before trusting an answer—especially for health, money, or government rules.',
          },
        ],
      },
      {
        id: 'l9-ai',
        title: 'What is AI, ChatGPT, and Google AI Mode?',
        paragraphs: [
          'Artificial Intelligence (AI) covers computer tools trained to spot patterns. Generative AI—like ChatGPT, Gemini, or Google AI Mode—goes further: it writes readable summaries, drafts letters, gives step-by-step explanations, and remembers context when you ask follow-up questions.',
          'The key difference: traditional search gives you a list of links so you can choose which source to read. AI search writes a blended summary right away. That feels faster, yet AI generates words by predicting helpful patterns—meaning it can occasionally mix up a date, price, or detail.',
        ],
        whyCare:
          'Treat AI like a friendly, fast-reading research assistant—great for simplifying confusing topics or brainstorming, but verify critical facts (medicine, taxes, flight times, legal rules) directly with official websites.',
        simulationId: 'search-vs-ai',
        simulationLabel: 'Compare Search vs. AI & Practice Follow-Up Prompts',
      },
    ],
    questions: [
      {
        id: 'l9-q1',
        lessonId: 9,
        type: 'multiple-choice',
        prompt: 'What does a “Sponsored” label next to a search result mean?',
        options: [
          'It is guaranteed to be a government website',
          'A company paid to display that result near the top as an advertisement',
          'It has been fact-checked by a university',
          'It is free of cookies',
        ],
        correctIndex: 1,
        explanation:
          'Sponsored results are paid advertisements, so it is smart to scroll slightly and compare regular results too.',
      },
      {
        id: 'l9-q2',
        lessonId: 9,
        type: 'multiple-choice',
        prompt: 'How do quotation marks help in a search engine (e.g., "reset home router")?',
        options: [
          'They hide your search from your computer',
          'They search for that exact phrase in that exact order',
          'They turn on AI Mode automatically',
          'They print the results page',
        ],
        correctIndex: 1,
        explanation:
          'Exact phrase searching cuts out unrelated pages that only contain one of the words.',
      },
      {
        id: 'l9-q3',
        lessonId: 9,
        type: 'multiple-choice',
        prompt: 'What is the main difference between traditional search and generative AI tools like Google AI Mode or ChatGPT?',
        options: [
          'Traditional search lists links to websites; AI generates a conversational summary and answers follow-ups',
          'AI only works when disconnected from the internet',
          'Traditional search can never show news articles',
          'AI never makes factual mistakes',
        ],
        correctIndex: 0,
        explanation:
          'Search engines point you directly to published websites; AI tools synthesize written explanations for you.',
      },
      {
        id: 'l9-q4',
        lessonId: 9,
        type: 'true-false',
        prompt: 'Because AI summaries sound confident and well-written, you never need to verify medical or financial details they provide.',
        options: ['True', 'False'],
        correctIndex: 1,
        explanation:
          'False! AI can occasionally generate inaccurate details that sound completely convincing—always verify important facts with trusted official sources.',
      },
      {
        id: 'l9-q5',
        lessonId: 9,
        type: 'multiple-choice',
        prompt: 'If an AI explanation feels too technical, what is a great follow-up question?',
        options: [
          'Restart your phone immediately',
          '“Could you explain that again in simpler everyday language with an example?”',
          'Close your browser forever',
          'Type your bank password into the chat',
        ],
        correctIndex: 1,
        explanation:
          'Conversational AI excels at adjusting tone, simplifying jargon, and offering concrete examples when you ask.',
      },
    ],
  },
  {
    id: 10,
    title: 'Understanding the Cloud',
    shortTitle: 'Understanding the Cloud',
    category: 'Everyday Tools',
    estimatedMinutes: 11,
    description:
      'Find out where “the cloud” really lives, compare local storage with Google Drive, iCloud, and OneDrive, and see what happens to your photos if you lose your phone.',
    summary:
      'The cloud is simply secure, climate-controlled server buildings owned by companies like Google, Apple, or Microsoft. Saving files there lets you reach them from any device and protects memories from lost or broken gadgets.',
    keyTakeaways: [
      'Nothing floats in the sky—cloud files live on real hard drives inside secure data centers.',
      'Local storage lives only on one device; cloud storage syncs copies across your phone, tablet, and computer.',
      'Major cloud services include Google Drive, Apple iCloud, and Microsoft OneDrive.',
      'Free plans give you starter space; larger photo libraries often require an optional paid storage tier.',
    ],
    primarySimulation: 'cloud-storage',
    sections: [
      {
        id: 'l10-what-is-cloud',
        title: 'Where is the cloud really?',
        paragraphs: [
          '“The cloud” sounds poetic, which can make it confusing. In plain English, the cloud just means renting storage space or software on powerful computers located in secure data centers—rather than keeping everything strictly on your own laptop or phone.',
          'Popular consumer cloud services include Google Drive (and Google Photos), Apple iCloud, Microsoft OneDrive, and Dropbox. When you save a photo there, your device uploads a copy over the internet.',
        ],
        illustrationKey: 'cloud',
        whyCare:
          'Understanding cloud backups gives enormous peace of mind: if your phone falls in a lake or stops turning on, your backed-up contacts and photos are waiting safely when you sign into your new phone.',
      },
      {
        id: 'l10-local-vs-cloud',
        title: 'Local storage vs. cloud storage—and free vs. paid',
        paragraphs: [
          'Think of local storage like keeping paper photos in a shoebox under your bed: quick to grab at home, but lost if the box is damaged, and nobody can see them unless they are standing in your room.',
          'Cloud storage is like keeping copies inside a fireproof bank vault with branches in every city: you can view them from your laptop, tablet, or new phone simply by signing into your account. Most providers give you a starter amount for free (for example, 5 GB to 15 GB), and offer optional monthly plans if you need more room for years of videos and photos.',
        ],
        funFact:
          'Major cloud data centers keep multiple backup copies of your data in different buildings so a single equipment failure won’t erase your memories.',
        simulationId: 'cloud-storage',
        simulationLabel: 'Try the Interactive Cloud Storage Sync Demo',
      },
    ],
    questions: [
      {
        id: 'l10-q1',
        lessonId: 10,
        type: 'multiple-choice',
        prompt: 'What is “the cloud” physically?',
        options: [
          'Tiny chips floating inside weather balloons',
          'Real servers and hard drives housed inside secure data centers connected to the internet',
          'An invisible compartment inside your Wi-Fi router',
          'A special battery inside your smartphone',
        ],
        correctIndex: 1,
        explanation:
          'Cloud storage uses real physical servers run by companies like Google, Apple, or Microsoft.',
      },
      {
        id: 'l10-q2',
        lessonId: 10,
        type: 'multiple-choice',
        prompt: 'You take a photo on a phone with cloud backup turned on, then lose the phone the next day. What happens to the backed-up photo?',
        options: [
          'It is permanently gone forever',
          'It stays safely stored online so you can view it on another device by signing in',
          'It automatically prints at a local store',
          'It moves to your neighbors’ phones',
        ],
        correctIndex: 1,
        explanation:
          'Online backups protect your memories even when physical hardware is lost, stolen, or broken.',
      },
      {
        id: 'l10-q3',
        lessonId: 10,
        type: 'multiple-choice',
        prompt: 'Which of these is a well-known cloud storage service?',
        options: ['Apple iCloud', 'Google Drive', 'Microsoft OneDrive', 'All of the above'],
        correctIndex: 3,
        explanation:
          'iCloud, Google Drive, and OneDrive are all widely used consumer cloud storage platforms.',
      },
      {
        id: 'l10-q4',
        lessonId: 10,
        type: 'true-false',
        prompt: 'Files kept in local storage are automatically available on every other computer you own, even without uploading them.',
        options: ['True', 'False'],
        correctIndex: 1,
        explanation:
          'False! Local storage lives solely on that single device unless you copy it or sync it through cloud storage.',
      },
      {
        id: 'l10-q5',
        lessonId: 10,
        type: 'multiple-choice',
        prompt: 'Why do cloud services sometimes ask if you want to upgrade to a paid plan?',
        options: [
          'Because you ran out of your free starter storage allowance',
          'Because your Wi-Fi cable expired',
          'To fix a broken screen',
          'Because photos expire after 7 days',
        ],
        correctIndex: 0,
        explanation:
          'Free accounts include limited gigabytes; you can either delete large unwanted files/videos or pay for extra capacity.',
      },
    ],
  },
];
