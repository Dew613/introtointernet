import { GlossaryEntry, InternetFact } from '../types';

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    term: 'Account',
    definition:
      'Your personal space on a website or app, usually protected by a username (often your email) and a password, so the site knows it is you.',
    example: 'Your online library account remembers which books you checked out and when they are due.',
    iconName: 'UserCheck',
  },
  {
    term: 'AI',
    definition:
      'Short for Artificial Intelligence. Software designed to recognize patterns, answer questions, summarize information, or generate text and images.',
    example: 'Asking an AI tool to explain a medical bill in plain English or draft a polite email.',
    iconName: 'Lightbulb',
  },
  {
    term: 'App',
    definition:
      'Short for application. A program installed on your smartphone, tablet, or computer to perform a specific job.',
    example: 'A weather app, a banking app, or a messaging app on your phone home screen.',
    iconName: 'Smartphone',
  },
  {
    term: 'Attachment',
    definition:
      'A file—such as a photo, PDF, or document—included with an email message so the recipient can open or save it.',
    example: 'Sending a scanned receipt or a family photo along with an email.',
    iconName: 'Paperclip',
  },
  {
    term: 'Browser',
    definition:
      'The program on your device that opens and displays websites. It acts like a window into the World Wide Web.',
    example: 'Google Chrome, Apple Safari, Microsoft Edge, and Mozilla Firefox.',
    iconName: 'Compass',
  },
  {
    term: 'Cache',
    definition:
      'A temporary storage folder where your browser saves pieces of websites (like logos and images) so they load faster the next time you visit.',
    example: 'If a website looks broken or outdated, clearing the cache forces your browser to fetch a fresh copy.',
    iconName: 'Layers',
  },
  {
    term: 'Cloud',
    definition:
      'A friendly name for secure data centers run by companies that store your files and run apps over the internet instead of only on your device.',
    example: 'Photos backed up to Google Photos, Apple iCloud, or Microsoft OneDrive remain safe even if you lose your phone.',
    iconName: 'Cloud',
  },
  {
    term: 'Cookie',
    definition:
      'A tiny piece of text a website saves in your browser to remember preferences, items in a shopping cart, or whether you are signed in.',
    example: 'When you add shoes to an online cart, leave, and come back tomorrow to find them still there.',
    iconName: 'Cookie',
  },
  {
    term: 'DNS',
    definition:
      'Domain Name System. The internet’s phonebook that translates human-friendly website names into the numerical IP addresses computers use.',
    example: 'When you type a website name, DNS looks up which server actually hosts that site.',
    iconName: 'BookOpen',
  },
  {
    term: 'Domain',
    definition:
      'The memorable main name of a website—like example.com or library.org—that you type after https://.',
    example: 'In https://www.weather.gov/forecast, the domain name is weather.gov.',
    iconName: 'Globe',
  },
  {
    term: 'Download',
    definition:
      'Copying a file from the internet onto your own computer or phone so you can keep or open it locally.',
    example: 'Saving a bank statement PDF from your bank’s website into your Downloads folder.',
    iconName: 'Download',
  },
  {
    term: 'Email',
    definition:
      'Electronic mail. Digital letters sent from one email address to another across the internet, usually arriving in seconds.',
    example: 'Receiving an appointment reminder or order confirmation in your Inbox.',
    iconName: 'Mail',
  },
  {
    term: 'Firewall',
    definition:
      'A digital security barrier that checks incoming and outgoing network traffic to block unwanted or harmful connections.',
    example: 'Your home router has a built-in firewall helping shield your devices from strangers on the internet.',
    iconName: 'Shield',
  },
  {
    term: 'HTTPS',
    definition:
      'Hypertext Transfer Protocol Secure. The encrypted version of web communication that protects data sent between your browser and a website.',
    example: 'Look for https:// and a padlock before entering personal details—though remember scammers can use HTTPS too.',
    iconName: 'Lock',
  },
  {
    term: 'IP Address',
    definition:
      'A unique numerical label assigned to a device or server on a network so internet messages know where to travel.',
    example: 'Just like every house needs a street address for mail delivery, servers need IP addresses for data.',
    iconName: 'MapPin',
  },
  {
    term: 'ISP',
    definition:
      'Internet Service Provider. The company you pay to connect your home or phone to the global internet.',
    example: 'Cable, fiber, or wireless phone companies that bring internet service into your home.',
    iconName: 'Wifi',
  },
  {
    term: 'Malware',
    definition:
      'Short for malicious software. Harmful programs designed to spy on devices, steal data, display unwanted ads, or lock files.',
    example: 'A disguised program hidden inside an unexpected email attachment.',
    iconName: 'AlertTriangle',
  },
  {
    term: 'Password',
    definition:
      'A secret string of characters used to confirm your identity when signing into an online account.',
    example: 'Using a unique, long password for your bank that you do not reuse anywhere else.',
    iconName: 'KeyRound',
  },
  {
    term: 'Passphrase',
    definition:
      'A strong password made from several random words strung together, making it easier for humans to remember and hard for computers to guess.',
    example: 'Coffee!River7Bicycle# is much stronger and easier to recall than P@ss123.',
    iconName: 'Key',
  },
  {
    term: 'Phishing',
    definition:
      'A scam where criminals pretend to be a trusted company, bank, or person via email or text to trick you into sharing passwords or money.',
    example: 'An urgent email claiming your package is held and asking you to click a strange link.',
    iconName: 'ShieldAlert',
  },
  {
    term: 'Router',
    definition:
      'The small box in your home that shares your internet connection with all your devices—usually wirelessly via Wi-Fi.',
    example: 'Restarting your router by unplugging it for 30 seconds often fixes home Wi-Fi slowdowns.',
    iconName: 'Router',
  },
  {
    term: 'Search Engine',
    definition:
      'A website that indexes billions of pages across the web and helps you find relevant ones when you type words or questions.',
    example: 'Google, Bing, and DuckDuckGo are search engines you open inside a browser.',
    iconName: 'Search',
  },
  {
    term: 'Server',
    definition:
      'A powerful, always-on computer housed in a data center that stores websites, emails, or files and sends them to you on request.',
    example: 'When you tap a recipe link, a server sends that webpage to your phone screen.',
    iconName: 'Server',
  },
  {
    term: 'SMS',
    definition:
      'Short Message Service. Traditional plain-text messages sent through your mobile carrier’s cellular network rather than the internet.',
    example: 'A simple text message without photos, often shown in green bubbles on an iPhone.',
    iconName: 'MessageSquare',
  },
  {
    term: 'URL',
    definition:
      'Uniform Resource Locator. The full web address that tells your browser the exact location of a specific page or file.',
    example: 'https://www.example.com/about is a complete URL.',
    iconName: 'Link2',
  },
  {
    term: 'Upload',
    definition:
      'Sending a file from your own phone or computer up to a website, email, or cloud service.',
    example: 'Attaching a photo to a message or submitting a completed form online.',
    iconName: 'Upload',
  },
  {
    term: 'VPN',
    definition:
      'Virtual Private Network. A tool that wraps your internet connection in an extra encrypted tunnel—especially helpful on public Wi-Fi.',
    example: 'Using a VPN at a coffee shop or airport to add privacy while browsing.',
    iconName: 'ShieldCheck',
  },
  {
    term: 'Website',
    definition:
      'A collection of related webpages connected under one domain name, like the chapters inside a book.',
    example: 'A local library’s website contains pages for hours, events, and book search.',
    iconName: 'FileText',
  },
  {
    term: 'Wi-Fi',
    definition:
      'A short-range wireless technology that connects your phone, laptop, or TV to your home or building’s internet router without cables.',
    example: 'Choosing your home network name so your tablet stops using cellular data.',
    iconName: 'Wifi',
  },
];

export const INTERNET_FACTS: InternetFact[] = [
  {
    id: 1,
    title: 'The Internet and the Web are not the same thing',
    body: 'The internet is the global physical network of cables, routers, and servers connecting computers. The World Wide Web is one service that runs on top of it—alongside email, messaging, and video calls.',
    category: 'Foundations',
    relatedLessonId: 1,
  },
  {
    id: 2,
    title: 'Most global internet traffic travels under the ocean',
    body: 'Rather than bouncing off satellites, the vast majority of intercontinental internet data zooms as pulses of light through armored fiber-optic cables resting on the ocean floor.',
    category: 'Infrastructure',
    relatedLessonId: 1,
  },
  {
    id: 3,
    title: 'Email is older than the World Wide Web',
    body: 'Early electronic messages were sent across research networks in the early 1970s—almost two decades before the first website ever went live in 1991.',
    category: 'History',
    relatedLessonId: 3,
  },
  {
    id: 4,
    title: 'DNS works like a giant phonebook',
    body: 'Computers find each other using numerical IP addresses, not words. DNS translates the memorable website names you type into the numbers machines actually need.',
    category: 'Web Addresses',
    relatedLessonId: 5,
  },
  {
    id: 5,
    title: 'The padlock icon does not guarantee trustworthiness',
    body: 'HTTPS and the padlock symbol mean your connection to a site is encrypted—scammers can get that padlock too. Always check the actual domain name before entering personal details.',
    category: 'Safety',
    relatedLessonId: 5,
  },
  {
    id: 6,
    title: 'Google Chrome and Google Search are different tools',
    body: 'Chrome is a browser (the car you drive), while Google Search is a website that helps you find pages (the map). You can use Google Search in Safari, Edge, or Firefox too.',
    category: 'Browsers',
    relatedLessonId: 6,
  },
  {
    id: 7,
    title: 'The “cloud” is really someone else’s computer building',
    body: 'When photos save to “the cloud,” they aren’t floating in the sky. They are stored on real, air-conditioned servers in secure data centers around the world.',
    category: 'Cloud',
    relatedLessonId: 10,
  },
  {
    id: 8,
    title: 'Length beats clever symbols in passwords',
    body: 'A long passphrase made of four random words is dramatically harder for automated software to guess than a short password with a single exclamation mark and “1” at the end.',
    category: 'Security',
    relatedLessonId: 2,
  },
  {
    id: 9,
    title: 'Cookies aren’t inherently harmful programs',
    body: 'Browser cookies are tiny text notes—not viruses. They remember helpful things like your shopping cart or preferred language, though advertisers can use tracking cookies across sites.',
    category: 'Browsers',
    relatedLessonId: 6,
  },
  {
    id: 10,
    title: 'The Wayback Machine preserves old websites',
    body: 'A nonprofit called the Internet Archive saves snapshots of billions of webpages over time, letting you peek at how favorite websites looked 10 or 20 years ago.',
    category: 'History',
    relatedLessonId: 5,
  },
  {
    id: 11,
    title: 'Smartphones and desktops share one internet',
    body: 'Whether you tap a screen on cellular 5G or click a mouse over home Wi-Fi, your device connects to the exact same global internet and visits the same websites.',
    category: 'Mobile',
    relatedLessonId: 8,
  },
  {
    id: 12,
    title: 'Ctrl + Shift + T (or Cmd + Shift + T) is a lifesaver',
    body: 'Accidentally closed an important browser tab? Pressing those three keys together immediately reopens the last tab you closed.',
    category: 'Shortcuts',
    relatedLessonId: 6,
  },
  {
    id: 13,
    title: 'The first @ symbol in email was picked for being uncommon',
    body: 'In 1971, engineer Ray Tomlinson chose the @ symbol to separate a person’s name from their computer name because it rarely appeared in everyday names.',
    category: 'History',
    relatedLessonId: 3,
  },
  {
    id: 14,
    title: 'AI tools predict helpful words—they don’t “know” facts',
    body: 'Modern generative AI can explain ideas clearly, yet it can occasionally sound completely confident while getting a detail wrong. Always double-check important facts.',
    category: 'AI & Search',
    relatedLessonId: 9,
  },
  {
    id: 15,
    title: 'Private/Incognito mode does not make you invisible',
    body: 'Incognito mode stops your own device from saving browsing history and cookies from that session, but your internet provider and the websites you visit can still see your activity.',
    category: 'Privacy',
    relatedLessonId: 6,
  },
  {
    id: 16,
    title: 'Restarting your router really does fix many issues',
    body: 'Routers are tiny dedicated computers. Turning one off for 30 seconds clears out small temporary memory glitches and lets it establish a fresh connection.',
    category: 'Troubleshooting',
    relatedLessonId: 15,
  },
];

export const QUICK_QUESTIONS = [
  {
    question: 'Are Google (the search engine) and Google Chrome (the browser) the same thing?',
    options: [
      'Yes, they are just two names for the same program.',
      'No—Chrome is the browser you open, and Google is a website that searches the web.',
      'Only on smartphones, not on laptops.',
    ],
    correctIndex: 1,
    explanation:
      'Think of your browser (like Chrome, Safari, or Edge) as the television, and a search engine (like Google) as one channel you watch on it.',
  },
  {
    question: 'What does the padlock symbol next to a web address prove?',
    options: [
      'The website is 100% honest and run by a reputable company.',
      'Your connection to the site is encrypted, though you should still verify the domain name.',
      'The website will never show advertisements.',
    ],
    correctIndex: 1,
    explanation:
      'HTTPS encrypts data in transit so eavesdroppers cannot read it. However, scammers can use HTTPS too—always inspect the web address itself.',
  },
  {
    question: 'When you lose a phone that has cloud backup turned on, what usually happens to your backed-up photos?',
    options: [
      'They vanish permanently with the phone.',
      'They remain stored safely online and can be viewed on another device when you sign in.',
      'They are mailed to you on a paper postcard.',
    ],
    correctIndex: 1,
    explanation:
      'Cloud storage keeps a copy of your photos on secure remote servers, so signing into your account on a new device brings them right back.',
  },
];
