import { LessonData } from '../types';

export const LESSONS_PART_1: LessonData[] = [
  {
    id: 1,
    title: 'What Exactly Is the Internet?',
    shortTitle: 'The Internet & the Web',
    category: 'Foundations',
    estimatedMinutes: 10,
    description:
      'Discover what physically connects your computer to the world, how websites travel to your screen, and why the internet and the Web are not the same thing.',
    summary:
      'The internet is a massive physical network of connected computers, cables, and routers. The World Wide Web is one popular service that runs over that network, made of linked webpages stored on servers.',
    keyTakeaways: [
      'The internet is the highway (cables, Wi-Fi, servers); the Web is one kind of traffic traveling on it.',
      'Your Internet Service Provider (ISP) connects your home or phone to the wider network.',
      'Websites live on powerful always-on computers called servers.',
      'Hyperlinks are clickable bridges connecting one webpage to another.',
    ],
    primarySimulation: 'how-internet-works',
    sections: [
      {
        id: 'l1-intro',
        title: 'The invisible network behind your screen',
        paragraphs: [
          'Every time you check the weather, read the news, or watch a video, your device reaches out across the globe in less than a second. Because it happens so smoothly, it is easy to imagine the internet as something floating mysteriously in the air.',
          'In reality, the internet is a physical network—millions of computers, phones, routers, fiber-optic cables, and undersea lines all linked together so they can trade information.',
        ],
        illustrationKey: 'undersea',
        whyCare:
          'When you understand that the internet is made of physical connections and everyday computers, problems like slow Wi-Fi or an offline website suddenly make much more sense—and become easier to solve.',
        funFact:
          'The internet and the World Wide Web are not the same thing! Email, online games, and video calls use the internet, even when you never open a webpage.',
      },
      {
        id: 'l1-terms',
        title: 'Internet, Web, servers, and ISPs in plain English',
        paragraphs: [
          'You hear these words all the time, yet they are rarely explained side by side. Here is how they fit together like a neighborhood delivery system:',
        ],
        bullets: [
          {
            label: 'The Internet',
            text: 'The global physical road system made of cables, cell towers, routers, and Wi-Fi.',
          },
          {
            label: 'The World Wide Web',
            text: 'One of the main services running on those roads—collections of webpages you visit using a browser.',
          },
          {
            label: 'Websites & Webpages',
            text: 'A webpage is a single sheet (like a recipe page). A website is the whole book of related pages (like an entire cooking site).',
          },
          {
            label: 'Hyperlinks',
            text: 'Clickable text, buttons, or images that jump you straight from one webpage to another.',
          },
          {
            label: 'Servers',
            text: 'Powerful, always-on computers stored in secure buildings that hold websites and send pages to your screen whenever you ask.',
          },
          {
            label: 'ISP (Internet Service Provider)',
            text: 'The company you pay (such as your cable, fiber, or mobile company) that connects your house or phone to the global internet.',
          },
        ],
        example: {
          title: 'A quick real-world comparison',
          body: 'Think of a library. The roads leading to the library are the internet. The books on the shelves are websites. The librarian who fetches the exact page you ask for is a server. Your ISP is the driveway connecting your home to the main road.',
        },
      },
      {
        id: 'l1-history',
        title: 'How the internet began (briefly!)',
        paragraphs: [
          'The internet started in the late 1960s as a U.S. research project designed to let university and government computers share messages reliably. Over the 1970s and 1980s, scientists agreed on shared rules so different kinds of computers could talk to each other.',
          'Then in 1991, the World Wide Web opened to the public. Suddenly, instead of typing complicated computer commands, everyday people could simply click links and view colorful pages—turning a research tool into the daily companion we use today.',
        ],
        simulationId: 'how-internet-works',
        simulationLabel: 'Try the Interactive Diagram & Matching Game',
      },
    ],
    questions: [
      {
        id: 'l1-q1',
        lessonId: 1,
        type: 'true-false',
        prompt: 'The internet and the World Wide Web are exactly the same thing.',
        options: ['True', 'False'],
        correctIndex: 1,
        explanation:
          'The internet is the global network connecting devices. The World Wide Web is one service (webpages) that travels over that network.',
      },
      {
        id: 'l1-q2',
        lessonId: 1,
        type: 'multiple-choice',
        prompt: 'What is a server?',
        options: [
          'A special cable buried under your lawn',
          'A powerful always-on computer that stores websites and sends them when requested',
          'A type of password you use for email',
          'A wireless printer in your home',
        ],
        correctIndex: 1,
        explanation:
          'Whenever you open a website, a server somewhere in a data center receives your request and sends back the page.',
      },
      {
        id: 'l1-q3',
        lessonId: 1,
        type: 'multiple-choice',
        prompt: 'Which company connects your home to the wider global internet?',
        options: [
          'Your browser',
          'Your Internet Service Provider (ISP)',
          'A hyperlink',
          'Your email inbox',
        ],
        correctIndex: 1,
        explanation:
          'Your ISP is the service provider you pay each month to give your home router or phone access to the internet.',
      },
      {
        id: 'l1-q4',
        lessonId: 1,
        type: 'multiple-choice',
        prompt: 'What best describes a hyperlink?',
        options: [
          'A clickable link that takes you to another webpage or section',
          'A very fast Wi-Fi speed',
          'A backup copy of your photos',
          'An advertisement banner at the top of a screen',
        ],
        correctIndex: 0,
        explanation:
          'Hyperlinks connect the Web together, letting you jump from page to page with a single click or tap.',
      },
      {
        id: 'l1-q5',
        lessonId: 1,
        type: 'multiple-choice',
        prompt: 'Most internet data traveling between continents moves through:',
        options: [
          'Commercial airplanes carrying hard drives',
          'Fiber-optic cables laid along the ocean floor',
          'AM and FM radio towers',
          'Home Wi-Fi routers chained across neighborhoods',
        ],
        correctIndex: 1,
        explanation:
          'Undersea fiber-optic cables carry the vast majority of international internet data as pulses of light.',
      },
    ],
  },
  {
    id: 2,
    title: 'Accounts, Usernames, and Passwords',
    shortTitle: 'Accounts & Passwords',
    category: 'Foundations',
    estimatedMinutes: 16,
    description:
      'Learn why websites ask you to register, whether your Gmail password is used everywhere, how to build strong passphrases, and why two-factor authentication protects you.',
    summary:
      'Online accounts let each website keep your personal preferences and history separate. You can use one email address to register on many sites, while giving each important account its own long, unique password and two-factor authentication.',
    keyTakeaways: [
      'Your Gmail password only belongs to Google—every other website account should have its own separate password.',
      'Signing up creates a brand-new account; signing in opens an account you already made.',
      'Length matters more than clever substitutions—passphrases like Coffee!River7Bicycle# are both memorable and strong.',
      'Two-factor authentication (2FA) adds a second lock using a temporary code you should never share.',
    ],
    primarySimulation: 'password-workshop',
    sections: [
      {
        id: 'l2-accounts',
        title: 'Why every website wants you to create an account',
        paragraphs: [
          'An online account is simply your personal locker on a specific website. Without an account, a store would not know where to ship your order, and a library site could not remember which books you reserved.',
          'People often confuse signing up, signing in, and subscribing. Here is the easy difference:',
        ],
        bullets: [
          {
            label: 'Signing up (Registering)',
            text: 'Creating your account for the very first time—like getting a brand-new library card.',
          },
          {
            label: 'Signing in (Logging in)',
            text: 'Returning to an account you already created using your username and password.',
          },
          {
            label: 'Account vs. Subscription',
            text: 'An account is free identity access (having a locker). A subscription is an ongoing paid plan (like streaming movies each month).',
          },
          {
            label: 'Forgot your login?',
            text: 'Most websites offer a “Forgot password?” link that sends a safe reset link to the email address attached to your account.',
          },
        ],
        whyCare:
          'Knowing the difference between signing up and signing in saves you from accidentally creating duplicate accounts or paying for a subscription when you only needed a free login.',
      },
      {
        id: 'l2-usernames',
        title: 'Email addresses, usernames, and “Continue with Google”',
        paragraphs: [
          'Because every email address in the world is unique, most websites let you use your email address as your username. That is convenient—and it causes one of the biggest points of confusion online.',
          'Having a Gmail account does NOT automatically give you an account on shopping sites, banks, or news websites. You can register at many different websites using the same email address while still keeping completely separate accounts—and separate passwords—on each site.',
        ],
        bullets: [
          {
            label: 'Picking a username',
            text: 'If a site asks for a separate username, the first part of your email address (before @) can be a handy starting point when available. Avoid putting your birth year, street address, or full legal details in a public username.',
          },
          {
            label: 'Continue with Google / Sign in with Apple',
            text: 'This is called Single Sign-On (SSO). Instead of making a brand-new password for that website, you let Google or Apple securely confirm who you are.',
          },
        ],
        example: {
          title: 'Key rule to remember',
          body: 'Using you@gmail.com to join a bookstore website does NOT mean your Gmail password should be typed into that bookstore. Create a separate password for the bookstore—or use a password manager to keep track of them.',
        },
      },
      {
        id: 'l2-passwords',
        title: 'What makes a password truly strong?',
        paragraphs: [
          'Think of password reuse like using the exact same house key for your front door, your car, your office, and your bank vault. If one copy gets stolen in a company data breach, criminals try that same email-and-password combination on dozens of other websites.',
          'Many people try predictable swaps like turning “password” into “P@ssw0rd1”. Modern cracking software guesses those tricks instantly. What actually beats attackers is length and unpredictability—often called a passphrase.',
        ],
        bullets: [
          {
            label: 'Fictional strong example',
            text: 'Coffee!River7Bicycle# — four unrelated elements, long (21 characters), easy for you to picture, extremely hard to guess.',
          },
          {
            label: 'Password managers',
            text: 'Built-in or trusted apps (like Apple Passwords, Google Password Manager, or 1Password) safely store a unique password for every site so you only have to remember one master password.',
          },
        ],
        simulationId: 'password-workshop',
        simulationLabel: 'Open the Password Workshop (Local Practice Only)',
      },
      {
        id: 'l2-2fa',
        title: 'Two-factor authentication (2FA) and practice portal',
        paragraphs: [
          'Even a strong password can occasionally leak. Two-factor authentication (2FA) adds a second check after your password: something you know (your password) plus something you have (a temporary 6-digit code sent by text or created by an authentication app on your phone).',
          'Authentication apps generate changing codes right on your phone without relying on text messages. When setting up 2FA, websites often give you backup codes—print or store those safely in case you lose your phone. And remember: never read a verification code aloud to anyone who calls, texts, or emails asking for it.',
        ],
        funFact:
          'Legitimate banks and tech support agents will never call you and ask for the 6-digit verification code that just popped up on your phone.',
        simulationId: 'account-portal',
        simulationLabel: 'Practice Creating an Account & Logging In (MyLearningPortal)',
      },
    ],
    questions: [
      {
        id: 'l2-q1',
        lessonId: 2,
        type: 'true-false',
        prompt: 'If you register for a shopping site using your Gmail address, you should always use your Gmail password on that shopping site too.',
        options: ['True', 'False'],
        correctIndex: 1,
        explanation:
          'False! Even if you register with the same email address, your shopping site password should be completely different from your email password.',
      },
      {
        id: 'l2-q2',
        lessonId: 2,
        type: 'multiple-choice',
        prompt: 'Which of these fictional passwords is the strongest?',
        options: ['Summer2026!', 'P@ssw0rd123', 'Coffee!River7Bicycle#', 'myname1970'],
        correctIndex: 2,
        explanation:
          'Long, unpredictable passphrases combining unrelated words, numbers, and symbols are far stronger than short words with predictable substitutions.',
      },
      {
        id: 'l2-q3',
        lessonId: 2,
        type: 'multiple-choice',
        prompt: 'What is “Continue with Google” or “Sign in with Apple” an example of?',
        options: [
          'A computer virus',
          'Single sign-on (SSO)',
          'Two-factor authentication backup codes',
          'Clearing your browser cache',
        ],
        correctIndex: 1,
        explanation:
          'Single sign-on lets a trusted provider confirm your identity so you don’t have to create and remember another password.',
      },
      {
        id: 'l2-q4',
        lessonId: 2,
        type: 'multiple-choice',
        prompt: 'When should you share a 6-digit verification code sent to your phone?',
        options: [
          'Whenever someone claiming to be bank support asks politely',
          'Never—only type it into the official website or app yourself when signing in',
          'When replying to an urgent text message',
          'Only on social media',
        ],
        correctIndex: 1,
        explanation:
          'Verification codes prove you are holding your device. Scammers ask for them to break into your account.',
      },
      {
        id: 'l2-q5',
        lessonId: 2,
        type: 'multiple-choice',
        prompt: 'What is the difference between “Sign up” and “Sign in”?',
        options: [
          'They mean the exact same thing',
          'Sign up creates a new account; sign in opens an existing account',
          'Sign up is only for phones; sign in is only for laptops',
          'Sign in deletes your account when finished',
        ],
        correctIndex: 1,
        explanation:
          'You only sign up once per website. Every visit after that, you sign in.',
      },
    ],
  },
  {
    id: 3,
    title: 'Understanding Email',
    shortTitle: 'Understanding Email',
    category: 'Everyday Tools',
    estimatedMinutes: 13,
    description:
      'See how electronic mail travels, what the @ symbol means, the difference between CC and BCC, Reply vs. Reply All, attachments, and spotting suspicious emails.',
    summary:
      'Email works like digital postal mail delivered across internet servers in seconds. Knowing your folders, reply options, and attachment habits helps you communicate clearly and spot phishing attempts early.',
    keyTakeaways: [
      'The @ symbol separates your personal mailbox name from the mail provider’s domain.',
      'An email provider hosts your mailbox (Gmail, Outlook, Yahoo); an email app is what you open to read it.',
      'Use BCC when sending to a large group who do not know each other so everyone’s address stays private.',
      'Reply answers only the sender; Reply All answers everyone on the thread.',
    ],
    primarySimulation: 'email-simulator',
    sections: [
      {
        id: 'l3-anatomy',
        title: 'How email addresses and mail providers work',
        paragraphs: [
          'Every email address has two halves separated by the @ symbol (pronounced “at”). Think of it like a name written above a post office box: patricia@example.com means “deliver this letter to the mailbox named patricia at the email service example.com.”',
          'When you click Send, your email travels from your device to your email provider’s server, gets sorted like mail at a post office, and hops across the internet to the recipient’s mail server—usually arriving in seconds.',
        ],
        bullets: [
          {
            label: 'Email provider vs. Email app',
            text: 'Your provider (Gmail, Outlook, Yahoo, iCloud) stores your mail online. An email app (like Apple Mail on an iPhone or Outlook on a laptop) is simply the window you use to read it.',
          },
          {
            label: 'Common folders',
            text: 'Inbox (incoming mail), Sent (copies you sent), Drafts (unfinished messages saved automatically), Spam/Junk (suspected unwanted or scam mail), and Trash (deleted items held temporarily).',
          },
        ],
        whyCare:
          'If you ever buy a new phone or switch computers, your emails aren’t trapped on the old device—you just sign into your email provider and every message reappears.',
      },
      {
        id: 'l3-controls',
        title: 'CC, BCC, Reply vs. Reply All, and attachments',
        paragraphs: [
          'Small buttons inside an email window can prevent big awkward moments once you know exactly what they do.',
        ],
        bullets: [
          {
            label: 'CC (Carbon Copy)',
            text: 'Keeps someone “in the loop.” Everyone on the email can see who is listed in the CC line.',
          },
          {
            label: 'BCC (Blind Carbon Copy)',
            text: 'Copies people privately—recipients cannot see who else was included in BCC. Great for club newsletters or neighborhood updates.',
          },
          {
            label: 'Reply vs. Reply All',
            text: 'Reply sends your answer only to the person who wrote the message. Reply All sends it to every person on the email thread.',
          },
          {
            label: 'Forward & Attachments',
            text: 'Forward passes a received email along to someone new. An attachment (paperclip icon) sends a separate file like a PDF or photo alongside your note.',
          },
          {
            label: 'Email signature',
            text: 'A short closing (like your name and phone number) added automatically to the bottom of outgoing emails.',
          },
        ],
        funFact:
          'Before emailing files was possible, office workers literally tucked a sheet of carbon paper behind a typed letter to make a “Carbon Copy”—that is where CC comes from!',
      },
      {
        id: 'l3-sim',
        title: 'Watch out for phishing—then practice in the simulator',
        paragraphs: [
          'Phishing is when a scammer sends a fake email pretending to be a bank, delivery service, or utility company to trick you into clicking a bad link or handing over your password. Always check the actual sender address (not just the display name), pause when a message demands urgent action, and never open unexpected attachments.',
        ],
        simulationId: 'email-simulator',
        simulationLabel: 'Open the Fictional Email Simulator',
      },
    ],
    questions: [
      {
        id: 'l3-q1',
        lessonId: 3,
        type: 'multiple-choice',
        prompt: 'You want to email 25 neighbors about a block party without sharing everyone’s email addresses with each other. Which field should you use?',
        options: ['To', 'CC', 'BCC', 'Subject'],
        correctIndex: 2,
        explanation:
          'BCC (Blind Carbon Copy) keeps every recipient’s email address hidden from the other recipients.',
      },
      {
        id: 'l3-q2',
        lessonId: 3,
        type: 'multiple-choice',
        prompt: 'In an email address, what does the @ symbol separate?',
        options: [
          'Your password and your username',
          'Your mailbox name and the email service domain',
          'The sender and the attachment',
          'The subject line and the body text',
        ],
        correctIndex: 1,
        explanation:
          'The part before @ identifies your specific mailbox; the part after @ tells the internet which email provider hosts it.',
      },
      {
        id: 'l3-q3',
        lessonId: 3,
        type: 'multiple-choice',
        prompt: 'What is the difference between Reply and Reply All?',
        options: [
          'Reply attaches a file; Reply All does not',
          'Reply answers only the sender; Reply All answers everyone on the email thread',
          'Reply sends your email to Spam; Reply All puts it in Sent',
          'There is no difference',
        ],
        correctIndex: 1,
        explanation:
          'Always glance at who is included before clicking Reply All, especially on large group announcements.',
      },
      {
        id: 'l3-q4',
        lessonId: 3,
        type: 'true-false',
        prompt: 'If your laptop breaks, all your Gmail or Outlook emails are permanently destroyed.',
        options: ['True', 'False'],
        correctIndex: 1,
        explanation:
          'False! Your emails are stored on your email provider’s servers, so signing in on another device restores your inbox.',
      },
      {
        id: 'l3-q5',
        lessonId: 3,
        type: 'multiple-choice',
        prompt: 'Which is a strong warning sign of a phishing email?',
        options: [
          'A calm reminder about a doctor appointment you actually booked',
          'Urgent threats to close your account paired with a mismatched sender address',
          'A newsletter you intentionally subscribed to yesterday',
          'A polite reply from a friend answering your question',
        ],
        correctIndex: 1,
        explanation:
          'Scammers rely on panic and fake sender addresses to rush people into clicking unsafe links.',
      },
    ],
  },
  {
    id: 4,
    title: 'Text Messages and Digital Messaging',
    shortTitle: 'Texting & Messaging',
    category: 'Everyday Tools',
    estimatedMinutes: 10,
    description:
      'Understand SMS, MMS, iMessage, RCS, WhatsApp, and Facebook Messenger—including why some iPhone bubbles are blue while others are green.',
    summary:
      'Traditional text messages travel over your cellular phone plan, while modern messaging apps like iMessage, WhatsApp, and Messenger use the internet for photos, group chats, and encryption.',
    keyTakeaways: [
      'SMS sends short plain text over cellular networks; MMS adds pictures and short videos.',
      'iMessage (blue bubbles on iPhone) and RCS add richer features like typing indicators and sharper photos.',
      'Apps like WhatsApp and Facebook Messenger work over Wi-Fi or mobile data across different phone brands.',
      'Email is better for formal notes and documents; messaging shines for quick conversations.',
    ],
    primarySimulation: 'messaging-compare',
    sections: [
      {
        id: 'l4-types',
        title: 'Why are there so many ways to send a message?',
        paragraphs: [
          'Decades ago, texting only meant typing a short sentence through your phone company’s cellular tower. Today, smartphones blend traditional texting with internet-based chat apps—often inside the very same Messages screen.',
        ],
        bullets: [
          {
            label: 'SMS (Short Message Service)',
            text: 'Traditional plain-text messages sent through your cellular carrier. Works even without Wi-Fi or mobile data, as long as you have cell signal.',
          },
          {
            label: 'MMS (Multimedia Messaging Service)',
            text: 'The older add-on to SMS that lets you send pictures, audio clips, or simple group messages through your carrier.',
          },
          {
            label: 'iMessage (Blue bubbles)',
            text: 'Apple’s internet-based messaging service between Apple devices (iPhone, iPad, Mac). Supports high-quality photos, read receipts, and encryption.',
          },
          {
            label: 'RCS (Rich Communication Services)',
            text: 'The modern upgraded standard replacing old SMS/MMS—brings typing dots, higher-resolution photos, and better group chats between Android phones and newer iPhones.',
          },
          {
            label: 'Internet messaging apps',
            text: 'Apps like WhatsApp, Facebook Messenger, and Signal work strictly over the internet (Wi-Fi or mobile data), making them popular for international messaging without extra phone charges.',
          },
        ],
        whyCare:
          'Ever wonder why a video looks blurry when sent to a friend with a different phone, or why messaging family overseas is free on Wi-Fi? Knowing which system is being used explains both immediately.',
      },
      {
        id: 'l4-bubbles',
        title: 'Blue bubbles vs. green bubbles—and texting vs. email',
        paragraphs: [
          'On an iPhone, a blue bubble simply means the message traveled over Apple’s internet-based iMessage service to another Apple device. A green bubble means it traveled through standard cellular texting (SMS/MMS) or RCS to a non-Apple device (or when no internet was available).',
          'When deciding between text and email, think about pace and record-keeping: email works best for longer messages, receipts, PDF attachments, and formal records. Texting and chat apps shine for quick check-ins like “Running 5 minutes late!”',
        ],
        simulationId: 'messaging-compare',
        simulationLabel: 'Compare Messaging Types & Try the Scenario Quiz',
      },
    ],
    questions: [
      {
        id: 'l4-q1',
        lessonId: 4,
        type: 'multiple-choice',
        prompt: 'On an iPhone, what does a blue message bubble indicate?',
        options: [
          'The message failed to send',
          'It was sent using Apple’s internet-based iMessage service to another Apple device',
          'The message cost extra international fees',
          'The sender blocked you',
        ],
        correctIndex: 1,
        explanation:
          'Blue bubbles use iMessage over Wi-Fi or mobile data. Green bubbles use carrier SMS/MMS or RCS.',
      },
      {
        id: 'l4-q2',
        lessonId: 4,
        type: 'multiple-choice',
        prompt: 'Which messaging method can send plain text over a basic cellular signal even without Wi-Fi or mobile data?',
        options: ['WhatsApp', 'SMS', 'Facebook Messenger', 'Email in a web browser'],
        correctIndex: 1,
        explanation:
          'SMS travels over your mobile carrier’s cellular signaling network rather than needing an internet connection.',
      },
      {
        id: 'l4-q3',
        lessonId: 4,
        type: 'multiple-choice',
        prompt: 'Why do many families use WhatsApp to message relatives in another country?',
        options: [
          'It prints out physical letters at the post office',
          'It travels over Wi-Fi or mobile data, avoiding expensive international SMS charges',
          'It does not require the other person to have a phone',
          'It works only on desktop computers',
        ],
        correctIndex: 1,
        explanation:
          'Internet messaging apps use your Wi-Fi or existing data plan instead of per-message international carrier fees.',
      },
      {
        id: 'l4-q4',
        lessonId: 4,
        type: 'true-false',
        prompt: 'MMS stands for Multimedia Messaging Service and allows sending photos over older carrier texting.',
        options: ['True', 'False'],
        correctIndex: 0,
        explanation:
          'Correct! MMS extended plain SMS so people could send images and short clips, though newer RCS and internet apps handle media with much better quality.',
      },
      {
        id: 'l4-q5',
        lessonId: 4,
        type: 'multiple-choice',
        prompt: 'When is email usually a better choice than a text message?',
        options: [
          'When asking “Are you outside?”',
          'When sending a formal application, multi-page PDF, or message you need to file neatly for later',
          'When sharing a quick thumbs-up reaction',
          'When both phones are right next to each other',
        ],
        correctIndex: 1,
        explanation:
          'Email provides subject lines, clear formatting, folders, and reliable attachment handling for important records.',
      },
    ],
  },
  {
    id: 5,
    title: 'Websites, URLs, and Domain Names',
    shortTitle: 'Websites, URLs & DNS',
    category: 'Foundations',
    estimatedMinutes: 14,
    description:
      'Decode web addresses piece by piece, learn what .com, .org, .gov, and .edu mean, understand HTTPS and the padlock, and see how DNS translates names into numbers.',
    summary:
      'A URL is the exact street address of a webpage. Reading the domain name carefully—and remembering that HTTPS alone does not guarantee honesty—helps you browse with confidence.',
    keyTakeaways: [
      'A URL has four common parts: protocol (https://), subdomain (www), domain name (example.com), and path (/about).',
      'DNS translates memorable website names into the numerical IP addresses computers use, just like your phone contacts list.',
      'The domain ending hints at a site’s purpose (.gov for U.S. government, .edu for accredited colleges).',
      'HTTPS encrypts your connection, but scammers can use HTTPS too—always read the domain name.',
    ],
    primarySimulation: 'url-detective',
    sections: [
      {
        id: 'l5-anatomy',
        title: 'How to read any web address (URL)',
        paragraphs: [
          'A URL (Uniform Resource Locator) is the complete web address shown in your browser’s top bar. Once you know how to split it into pieces, even intimidating addresses become easy to read.',
        ],
        bullets: [
          {
            label: 'Homepage vs. Webpage vs. Website',
            text: 'A website is the whole building; each webpage is a room; the homepage is the front lobby you land on first.',
          },
          {
            label: 'HTTP vs. HTTPS & the padlock',
            text: 'HTTPS adds encryption so data traveling between your device and the site is scrambled from eavesdroppers. Modern browsers mark it with a padlock or tune icon—but remember: a padlock only proves the connection is private, not that the company is trustworthy.',
          },
          {
            label: 'Common domain endings',
            text: '.com (commercial/general), .org (often nonprofits), .net (networks/general), .gov (verified U.S. government), and .edu (accredited universities and colleges).',
          },
          {
            label: 'Shortened links',
            text: 'Links like bit.ly/abc123 hide the true destination. Only click shortened links when you trust who sent them.',
          },
        ],
        whyCare:
          'Spotting the real domain name inside a long web address is one of the single best defenses against fake bank, delivery, and shopping websites.',
        simulationId: 'url-breakdown-dns',
        simulationLabel: 'Try the Interactive URL Breakdown & DNS Phonebook Demo',
      },
      {
        id: 'l5-detective',
        title: 'Practice reading addresses like a detective',
        paragraphs: [
          'Scammers often slip extra words into a subdomain to fool hasty readers—for example, placing “mybank” before a completely different domain like fake-notice-help.com. Always look just to the left of the main ending (.com, .org, .gov) and the single slash (/) to spot the real owner of a site.',
        ],
        funFact:
          'Just like a website can move to a new building, IP addresses behind big websites change automatically all the time—DNS keeps your address bar working smoothly behind the scenes.',
        simulationId: 'url-detective',
        simulationLabel: 'Launch the URL Detective Challenge',
      },
    ],
    questions: [
      {
        id: 'l5-q1',
        lessonId: 5,
        type: 'multiple-choice',
        prompt: 'In the address https://www.example.com/about, which part is the domain name?',
        options: ['https://', 'www', 'example.com', '/about'],
        correctIndex: 2,
        explanation:
          'example.com is the domain name identifying the website. /about is the specific page path inside that site.',
      },
      {
        id: 'l5-q2',
        lessonId: 5,
        type: 'multiple-choice',
        prompt: 'What job does DNS perform?',
        options: [
          'It translates memorable domain names into numerical IP addresses computers use',
          'It blocks all pop-up advertisements',
          'It speeds up your smartphone battery',
          'It writes your emails automatically',
        ],
        correctIndex: 0,
        explanation:
          'DNS acts like your phone’s contacts list: you remember the name, and DNS finds the matching number behind the scenes.',
      },
      {
        id: 'l5-q3',
        lessonId: 5,
        type: 'true-false',
        prompt: 'If a website address starts with https:// and shows a padlock icon, it is guaranteed to be a trustworthy company.',
        options: ['True', 'False'],
        correctIndex: 1,
        explanation:
          'False! HTTPS encrypts the connection, which protects against eavesdroppers, but fraudulent sites can obtain HTTPS certificates too.',
      },
      {
        id: 'l5-q4',
        lessonId: 5,
        type: 'multiple-choice',
        prompt: 'Which domain ending is reserved specifically for verified U.S. government websites?',
        options: ['.com', '.org', '.gov', '.net'],
        correctIndex: 2,
        explanation:
          '.gov addresses are restricted to official government organizations, making them reliable clues when checking tax or benefit notices.',
      },
      {
        id: 'l5-q5',
        lessonId: 5,
        type: 'multiple-choice',
        prompt: 'Which part of https://login.mybank.security-check-99.com is the actual domain that controls the website?',
        options: ['login', 'mybank', 'security-check-99.com', 'https://'],
        correctIndex: 2,
        explanation:
          'Always read right-to-left before the first single slash. Here, security-check-99.com is the real domain, trying to trick readers by putting “mybank” in front.',
      },
    ],
  },
];
