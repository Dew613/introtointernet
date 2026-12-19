import { LessonData } from '../types';

export const LESSONS_PART_3: LessonData[] = [
  {
    id: 11,
    title: 'Internet Safety and Privacy',
    shortTitle: 'Safety & Privacy',
    category: 'Safety & Smart Use',
    estimatedMinutes: 15,
    description:
      'Spot phishing messages, protect against identity theft, browse wisely on public Wi-Fi, understand VPNs, adjust privacy settings, and shrink your digital footprint.',
    summary:
      'Most online scams rely on urgency and imitation rather than Hollywood-style hacking. Slowing down, checking sender addresses, using strong unique passwords + 2FA, and being cautious on public Wi-Fi prevent the vast majority of problems.',
    keyTakeaways: [
      'Phishing messages try to create panic so you click fast before checking the sender or web address.',
      'Never share verification codes, passwords, or gift card numbers in response to unexpected calls or messages.',
      'On public Wi-Fi (airports, cafes), avoid sensitive banking—or use cellular data or a reputable VPN.',
      'Everything you post publicly leaves a lasting digital footprint.',
    ],
    primarySimulation: 'spot-the-scam',
    sections: [
      {
        id: 'l11-scams',
        title: 'How online scams actually work',
        paragraphs: [
          'You don’t need to be a cybersecurity expert to stay safe online. Scammers count on catching busy people off guard using fake emergencies—a locked bank account, an overdue toll, a mystery package fee, or a warning pop-up claiming your computer is infected.',
        ],
        illustrationKey: 'safe',
        bullets: [
          {
            label: 'Phishing & suspicious links',
            text: 'Hover your mouse over links (without clicking) on a computer to peek at the real domain. On a phone, stop and go directly to the official app or type the bank’s web address yourself.',
          },
          {
            label: 'Identity theft',
            text: 'When criminals gather enough personal information (Social Security numbers, birthdays, passwords) to open accounts or spend money pretending to be you.',
          },
          {
            label: 'Fake tech-support pop-ups',
            text: 'A loud webpage flashing “VIRUS DETECTED! Call immediately!” is just a scary webpage—never call the number shown. Simply close the browser tab or window.',
          },
        ],
        whyCare:
          'One simple habit—pausing for 10 seconds before clicking an urgent link—protects your savings, identity, and peace of mind.',
      },
      {
        id: 'l11-privacy',
        title: 'Public Wi-Fi, VPNs, privacy settings, and your digital footprint',
        paragraphs: [
          'Safety also means controlling how much of your life becomes public. Checking your privacy settings on social media and browsers takes just a few minutes and keeps personal details out of strangers’ hands.',
        ],
        bullets: [
          {
            label: 'Public Wi-Fi & VPNs',
            text: 'Free cafe or hotel Wi-Fi is convenient for reading news, yet less private than home. For banking while out, switch to cellular data or use a trusted VPN (Virtual Private Network), which wraps your traffic in an encrypted tunnel.',
          },
          {
            label: 'Personal information',
            text: 'Be cautious about posting full birthdates, home addresses, vacation dates while away, or photos of boarding passes and ID cards.',
          },
          {
            label: 'Digital footprint',
            text: 'The trail of posts, comments, photos, and accounts you leave online over time—worth reviewing occasionally like a tidy front porch.',
          },
        ],
        simulationId: 'spot-the-scam',
        simulationLabel: 'Launch the Spot the Scam Challenge',
      },
    ],
    questions: [
      {
        id: 'l11-q1',
        lessonId: 11,
        type: 'multiple-choice',
        prompt: 'You receive a sudden text saying your package is held and asking for $1.99 at “usps-parcel-help-pay.com.” What should you do?',
        options: [
          'Click fast and enter your debit card',
          'Ignore/delete it and, if expecting a real package, check directly on the official carrier website',
          'Forward it to all your contacts',
          'Reply with your home address',
        ],
        correctIndex: 1,
        explanation:
          'Tiny unexpected delivery fees paired with unofficial domain names are one of the most common modern text scams.',
      },
      {
        id: 'l11-q2',
        lessonId: 11,
        type: 'multiple-choice',
        prompt: 'A webpage suddenly flashes “CRITICAL VIRUS! Call this number now!” What is the safest response?',
        options: [
          'Call the number and grant remote access to your laptop',
          'Close the browser tab (or restart the browser) without calling the number',
          'Buy gift cards to unlock your device',
          'Type in your email password to scan',
        ],
        correctIndex: 1,
        explanation:
          'Real antivirus tools never shout phone numbers through random web pop-ups. Closing the tab clears it safely.',
      },
      {
        id: 'l11-q3',
        lessonId: 11,
        type: 'multiple-choice',
        prompt: 'What does a VPN primarily do on public Wi-Fi?',
        options: [
          'Turns a slow laptop into a brand-new computer',
          'Adds an encrypted private tunnel for your internet connection',
          'Blocks all emails from arriving',
          'Eliminates the need for passwords',
        ],
        correctIndex: 1,
        explanation:
          'A VPN protects your browsing data from eavesdroppers on shared networks like cafes and airports.',
      },
      {
        id: 'l11-q4',
        lessonId: 11,
        type: 'true-false',
        prompt: 'Posting your home address and exact vacation dates publicly while you are away is a safe digital habit.',
        options: ['True', 'False'],
        correctIndex: 1,
        explanation:
          'False! Sharing travel dates publicly advertises when a home may be empty. Share vacation photos after returning or strictly with trusted friends.',
      },
      {
        id: 'l11-q5',
        lessonId: 11,
        type: 'multiple-choice',
        prompt: 'Which combination gives your important accounts the strongest everyday protection?',
        options: [
          'One easy password reused everywhere',
          'Unique long passwords/passphrases plus two-factor authentication (2FA)',
          'Turning off your router every night',
          'Sharing passwords only via text message',
        ],
        correctIndex: 1,
        explanation:
          'Unique passwords prevent domino-effect breaches, and 2FA blocks thieves even if a password leaks.',
      },
    ],
  },
  {
    id: 12,
    title: 'Social Media and Online Communities',
    shortTitle: 'Social Media',
    category: 'Safety & Smart Use',
    estimatedMinutes: 11,
    description:
      'Navigate Facebook, Instagram, TikTok, YouTube, and Reddit confidently—understanding followers, hashtags, algorithms, public vs. private profiles, and spotting misinformation.',
    summary:
      'Social media platforms connect people around interests and updates, guided by algorithms built to keep you scrolling. Knowing how posts are ranked and what stays public lets you enjoy the good parts while staying grounded.',
    keyTakeaways: [
      'Friends are usually mutual connections; followers subscribe to see public updates one way.',
      'Algorithms notice what you pause on, like, or comment on—then serve more similar content.',
      'Sponsored posts are ads dressed up to look like ordinary updates.',
      'Always double-check surprising claims before clicking Share—misinformation spreads fastest when people react emotionally.',
    ],
    primarySimulation: 'social-media-check',
    sections: [
      {
        id: 'l12-platforms',
        title: 'Popular platforms and everyday terms',
        paragraphs: [
          'Different online communities serve different styles of sharing. Facebook connects local groups and family updates; Instagram centers on photos and short clips; TikTok focuses on short vertical videos; YouTube is the largest library of how-to and entertainment videos; and Reddit organizes topic-based discussion forums.',
        ],
        bullets: [
          {
            label: 'Friends vs. Followers',
            text: 'Friends usually accept each other both ways (like Facebook). Followers simply tune in to see a creator’s or neighbor’s posts without requiring mutual approval.',
          },
          {
            label: 'Likes, Comments, Shares & DMs',
            text: 'Likes show appreciation, Comments add public replies, Shares pass a post to your audience, and DMs (Direct Messages) are private one-on-one chats.',
          },
          {
            label: 'Hashtags (#)',
            text: 'Clickable topic labels like #GardeningTips that gather posts on the same theme together.',
          },
          {
            label: 'Public vs. Private profiles',
            text: 'A public profile can be read by anyone on the internet (and often indexed in search engines). A private profile restricts posts to people you approve.',
          },
        ],
        whyCare:
          'Understanding that a “comment” on a public post can be read by strangers—while a “DM” is private—protects your privacy and digital reputation.',
      },
      {
        id: 'l12-algorithms',
        title: 'How algorithms shape your feed (and misinformation)',
        paragraphs: [
          'An algorithm is the automated sorting system deciding which posts show up at the top of your feed. Its main goal is keeping your attention—so if you linger on shocking news, adorable puppies, or heated arguments, it will show you much more of the exact same thing.',
          'Because shocking claims earn clicks fast, misleading rumors and misinformation often spread quickly. Before sharing an alarming post, pause and check whether a reputable news organization or official source confirms it.',
        ],
        simulationId: 'social-media-check',
        simulationLabel: 'Inspect Fictional Social Media Posts',
      },
    ],
    questions: [
      {
        id: 'l12-q1',
        lessonId: 12,
        type: 'multiple-choice',
        prompt: 'What does a social media “algorithm” decide?',
        options: [
          'Your home internet bill',
          'Which posts and videos appear first in your feed based on what you engage with',
          'How much storage is on your phone',
          'Your email address',
        ],
        correctIndex: 1,
        explanation:
          'Algorithms personalize your feed by tracking what you watch, pause on, like, or comment on.',
      },
      {
        id: 'l12-q2',
        lessonId: 12,
        type: 'multiple-choice',
        prompt: 'On social media, what is a DM?',
        options: [
          'A Direct Message—a private chat sent to a specific person or small group',
          'A public photo album',
          'A computer repair code',
          'A hashtag category',
        ],
        correctIndex: 0,
        explanation:
          'DMs stay out of the public comment section, though you should still stay cautious when strangers send DMs with links or requests.',
      },
      {
        id: 'l12-q3',
        lessonId: 12,
        type: 'true-false',
        prompt: 'If a health claim or news headline on social media has thousands of shares, it is definitely verified and true.',
        options: ['True', 'False'],
        correctIndex: 1,
        explanation:
          'False! Dramatic rumors often get shared widely before being checked. Always verify surprising claims with trusted independent sources.',
      },
      {
        id: 'l12-q4',
        lessonId: 12,
        type: 'multiple-choice',
        prompt: 'What is the safest way to keep family photos visible only to people you know?',
        options: [
          'Set your profile or posts to Private / Friends Only',
          'Add more hashtags',
          'Comment your password underneath',
          'Leave your profile fully public',
        ],
        correctIndex: 0,
        explanation:
          'Private or Friends Only visibility limits who can see your posts.',
      },
      {
        id: 'l12-q5',
        lessonId: 12,
        type: 'multiple-choice',
        prompt: 'What does a hashtag like #BeginnerGardening do?',
        options: [
          'Deletes old posts automatically',
          'Groups related posts together so people interested in that topic can find them',
          'Encrypts the post like a password',
          'Blocks advertisements',
        ],
        correctIndex: 1,
        explanation:
          'Hashtags act like index tags connecting posts across a platform by topic.',
      },
    ],
  },
  {
    id: 13,
    title: 'Files, Downloads, and Uploads',
    shortTitle: 'Files & Downloads',
    category: 'Everyday Tools',
    estimatedMinutes: 12,
    description:
      'Finally know where downloaded files go, recognize common extensions (.pdf, .jpg, .png, .docx, .mp4, .zip), and practice downloading, finding, and attaching a file.',
    summary:
      'Every photo, document, and video is a file stored inside a folder. File extensions tell your computer which app opens them, and nearly every downloaded item lands in your Downloads folder.',
    keyTakeaways: [
      'When you download something, look first in your Downloads folder (or Ctrl+J / Cmd+Option+L in your browser).',
      'File extensions tell you the file type: PDF (printable document), JPG/PNG (images), DOCX (editable document), MP4 (video).',
      'A ZIP file is a tidy compressed bundle holding several files together.',
      'Attaching a file to an email uploads a copy straight from the folder you choose.',
    ],
    primarySimulation: 'file-manager',
    sections: [
      {
        id: 'l13-extensions',
        title: 'Files, folders, and decoding those 3-letter endings',
        paragraphs: [
          'Think of your computer like a filing cabinet. Folders (like Documents, Pictures, and Downloads) are the labeled drawers. Files are the individual sheets inside. The short ending after the dot—called the file extension—tells your device what kind of item it is.',
        ],
        bullets: [
          {
            label: '.JPG and .PNG',
            text: 'Image and photo files. JPG is standard for photographs; PNG is great for crisp graphics and screenshots.',
          },
          {
            label: '.PDF',
            text: 'Portable Document Format. Looks identical on every phone, Mac, or PC—perfect for bank statements, forms, and printable recipes.',
          },
          {
            label: '.DOCX',
            text: 'Editable text documents (Microsoft Word, also openable in Google Docs or Pages).',
          },
          {
            label: '.MP4',
            text: 'The most common everyday video file format.',
          },
          {
            label: '.ZIP',
            text: 'A compressed “suitcase” bundling multiple files or photos into one smaller download. Open/extract it to access the files inside.',
          },
        ],
        whyCare:
          'Never wonder “where did that ticket or tax form go after I clicked Download?”—knowing your folders and file types puts you right back in charge.',
      },
      {
        id: 'l13-practice',
        title: 'Practice with the Simulated File Manager',
        paragraphs: [
          'Complete our short 5-step exercise: download a fictional PDF, open the Downloads folder to find it, preview it, identify its file extension, and attach it to a simulated email.',
        ],
        simulationId: 'file-manager',
        simulationLabel: 'Launch the Interactive File Manager',
      },
    ],
    questions: [
      {
        id: 'l13-q1',
        lessonId: 13,
        type: 'multiple-choice',
        prompt: 'You just clicked “Download Statement” in your browser. Which folder should you check first?',
        options: ['Downloads', 'Recycle Bin / Trash', 'System Fonts', 'Browser Bookmarks'],
        correctIndex: 0,
        explanation:
          'Almost every browser saves new downloads into your Downloads folder by default.',
      },
      {
        id: 'l13-q2',
        lessonId: 13,
        type: 'multiple-choice',
        prompt: 'Which file extension is designed to look the same on every phone and computer, ideal for forms and statements?',
        options: ['.MP4', '.PDF', '.JPG', '.ZIP'],
        correctIndex: 1,
        explanation:
          'PDF keeps layout, fonts, and page breaks consistent across every device.',
      },
      {
        id: 'l13-q3',
        lessonId: 13,
        type: 'multiple-choice',
        prompt: 'What is a .ZIP file?',
        options: [
          'A music album format',
          'A compressed bundle packaging several files into one smaller download',
          'A warning that a file is corrupted',
          'A website address shortcut',
        ],
        correctIndex: 1,
        explanation:
          'Think of a ZIP file like packing clothes into a single suitcase so they are easier to send or download together.',
      },
      {
        id: 'l13-q4',
        lessonId: 13,
        type: 'true-false',
        prompt: 'Files ending in .JPG and .PNG are video movies with sound.',
        options: ['True', 'False'],
        correctIndex: 1,
        explanation:
          'False! JPG and PNG are still image formats. MP4 is the standard video format.',
      },
      {
        id: 'l13-q5',
        lessonId: 13,
        type: 'multiple-choice',
        prompt: 'When you add a photo from your Pictures folder onto an email you are sending, you are creating an:',
        options: ['Email signature', 'Attachment', 'Incognito tab', 'Extension'],
        correctIndex: 1,
        explanation:
          'An attachment bundles your chosen file right along with the email message.',
      },
    ],
  },
  {
    id: 14,
    title: 'Online Shopping and Payments',
    shortTitle: 'Shopping & Payments',
    category: 'Safety & Smart Use',
    estimatedMinutes: 12,
    description:
      'Shop online comfortably by understanding carts, checkout, payment gateways, credit vs. debit cards, PayPal, Apple Pay, Google Wallet, subscriptions, and shopping scams.',
    summary:
      'Safe online shopping comes down to using reputable stores, checking your cart carefully for surprise subscriptions, and using protected payment methods like credit cards or trusted digital wallets.',
    keyTakeaways: [
      'A shopping cart holds items while you browse; nothing is charged until you complete final checkout.',
      'Credit cards generally offer stronger dispute/fraud protection than debit cards pulled straight from checking.',
      'Digital wallets (Apple Pay, Google Wallet, PayPal) let you pay without handing your raw card number to every small store.',
      'Always save confirmation emails and read carefully for checkboxes that enroll you in recurring automatic billing.',
    ],
    primarySimulation: 'online-checkout',
    sections: [
      {
        id: 'l14-payments',
        title: 'How online checkout and payment methods work',
        paragraphs: [
          'When you click “Place Order,” the store sends your payment details through a specialized payment gateway—an encrypted processor that checks with your bank or card company and confirms approval without forcing the shop to store your card number itself.',
        ],
        bullets: [
          {
            label: 'Credit Card vs. Debit Card',
            text: 'If a fraudulent charge happens on a credit card, the money hasn’t left your bank account yet while it is investigated. Debit cards pull straight from checking, making fraud harder to cushion.',
          },
          {
            label: 'PayPal, Apple Pay & Google Wallet',
            text: 'Digital wallets keep your payment details encrypted inside one trusted service, sending stores a temporary token instead of your real card number.',
          },
          {
            label: 'Subscriptions & automatic billing',
            text: 'Watch for small fine print like “Free trial—renews monthly at $14.99.” Always read the final total before clicking Confirm, and keep the confirmation email so you know how to cancel later.',
          },
          {
            label: 'Spotting shopping scams',
            text: 'Be wary of brand-new websites offering designer items for 90% off, requesting payment by gift card or wire transfer, or displaying no real return policy or customer contact info.',
          },
        ],
        whyCare:
          'Recognizing checkout tricks and picking safer payment methods lets you shop online with total calm—and protect your money if an order never arrives.',
      },
      {
        id: 'l14-sim',
        title: 'Practice a Safe Fictional Checkout',
        paragraphs: [
          'Browse a pretend neighborhood bookshop below, add items to your cart, check your order summary, and complete a completely fictional checkout—never enter real card numbers anywhere in this course.',
        ],
        simulationId: 'online-checkout',
        simulationLabel: 'Open the Fictional Online Checkout',
      },
    ],
    questions: [
      {
        id: 'l14-q1',
        lessonId: 14,
        type: 'multiple-choice',
        prompt: 'Why do many consumer safety guides recommend using a credit card or trusted digital wallet instead of a debit card online?',
        options: [
          'Credit cards always give 50% off every store',
          'They generally offer stronger fraud protection without draining your checking account directly',
          'Debit cards cannot work over HTTPS',
          'Digital wallets skip shipping addresses forever',
        ],
        correctIndex: 1,
        explanation:
          'If a store is compromised or an item never arrives, disputing a credit card or protected wallet payment keeps your checking balance safer.',
      },
      {
        id: 'l14-q2',
        lessonId: 14,
        type: 'multiple-choice',
        prompt: 'Which payment request on an online store is a huge red flag for a scam?',
        options: [
          'Visa or Mastercard',
          'Apple Pay or PayPal',
          'Asking you to buy gift cards or wire cash to pay for merchandise',
          'Sending an emailed order confirmation receipt',
        ],
        correctIndex: 2,
        explanation:
          'Gift cards and wire transfers act like handing cash to a stranger—once sent, they are nearly impossible to recover.',
      },
      {
        id: 'l14-q3',
        lessonId: 14,
        type: 'true-false',
        prompt: 'Adding an item to an online shopping cart immediately charges your credit card.',
        options: ['True', 'False'],
        correctIndex: 1,
        explanation:
          'False! The cart simply holds items while you shop. You are only charged after entering payment details and confirming checkout.',
      },
      {
        id: 'l14-q4',
        lessonId: 14,
        type: 'multiple-choice',
        prompt: 'Why should you save your order confirmation email?',
        options: [
          'It includes your receipt, order number, and tracking details in case you need a return or refund',
          'Your computer won’t open without it',
          'It increases your Wi-Fi speed',
          'It replaces your email password',
        ],
        correctIndex: 0,
        explanation:
          'Confirmation emails are your digital receipt and often show how to track shipping or manage a subscription.',
      },
      {
        id: 'l14-q5',
        lessonId: 14,
        type: 'multiple-choice',
        prompt: 'What should you watch closely for before signing up for a “$1 Trial” or “Free Month”?',
        options: [
          'The font color on the logo',
          'Automatic billing terms and the recurring renewal price after the trial ends',
          'Whether your browser has dark mode enabled',
          'Your screen brightness',
        ],
        correctIndex: 1,
        explanation:
          'Many trials convert automatically into paid monthly or annual subscriptions unless canceled in time.',
      },
    ],
  },
  {
    id: 15,
    title: 'Troubleshooting Common Internet Problems',
    shortTitle: 'Troubleshooting',
    category: 'Safety & Smart Use',
    estimatedMinutes: 12,
    description:
      'Use a calm, step-by-step troubleshooting mindset to handle slow internet, Wi-Fi connected with no internet, offline websites, browser errors, and lost downloads.',
    summary:
      'Most everyday internet hiccups are easy to fix once you isolate whether the problem is one webpage, your browser, your single device, or your home router.',
    keyTakeaways: [
      'Always test a second website or second device to see where the problem lives.',
      '“Connected to Wi-Fi, no internet” usually means your device sees the router, but the router lost connection to your ISP.',
      'Restarting your device—or unplugging your router for 30 seconds—fixes a surprising share of everyday glitches.',
      'Clearing cache or trying a different browser solves many stubborn single-site errors.',
    ],
    primarySimulation: 'troubleshooting-challenge',
    sections: [
      {
        id: 'l15-checklist',
        title: 'The calm 4-step troubleshooting ladder',
        paragraphs: [
          'When something stops working online, resist clicking randomly in frustration. Tech professionals rely on one calm habit: start with the simplest check first and narrow down what is affected.',
        ],
        bullets: [
          {
            label: '1. One website or everything?',
            text: 'If your bank site won’t open, try another site like weather.gov. If the second site loads fine, your internet works—that first website is simply having trouble.',
          },
          {
            label: '2. Refresh or switch browser',
            text: 'If a single site displays a weird layout or error, refresh it, try clearing cache, or open it in a second browser.',
          },
          {
            label: '3. One device or every device?',
            text: 'If your laptop has no internet, check your phone on the same Wi-Fi. If the phone works, restart the laptop. If nothing works on Wi-Fi, look at the router.',
          },
          {
            label: '4. Restart your router (30-second reset)',
            text: 'Unplug the power cord from your router/modem, wait 30 full seconds, and plug it back in. Give it 2–3 minutes for lights to stabilize.',
          },
        ],
        whyCare:
          'You don’t need to memorize repair manuals—these four simple steps solve the vast majority of household internet headaches without waiting on hold for support.',
        funFact:
          '“Have you tried turning it off and on again?” is a classic tech joke because it genuinely works—restarting clears tiny temporary memory jams.',
      },
      {
        id: 'l15-challenge',
        title: 'Put Your Detective Skills to Work',
        paragraphs: [
          'Walk through 5 realistic everyday scenarios—from a stuck website to “Wi-Fi connected but nothing loads”—and pick the smartest first step.',
        ],
        simulationId: 'troubleshooting-challenge',
        simulationLabel: 'Start the Troubleshooting Challenge',
      },
    ],
    questions: [
      {
        id: 'l15-q1',
        lessonId: 15,
        type: 'multiple-choice',
        prompt: 'One specific recipe website refuses to load, so you test two other sites and both load instantly. What is the most likely cause?',
        options: [
          'Your Wi-Fi router is permanently broken',
          'That one recipe website is temporarily having an issue or outage',
          'Your ISP canceled your service',
          'Your phone screen needs replacing',
        ],
        correctIndex: 1,
        explanation:
          'Testing a second website quickly proves your internet connection is healthy—the issue is likely on the first website’s server.',
      },
      {
        id: 'l15-q2',
        lessonId: 15,
        type: 'multiple-choice',
        prompt: 'What does “Connected to Wi-Fi, but no internet” usually mean?',
        options: [
          'Your device reaches your home router fine, but the router isn’t reaching the wider internet (ISP)',
          'Your browser bookmarks were erased',
          'Your monitor brightness is too low',
          'You typed too many passwords',
        ],
        correctIndex: 0,
        explanation:
          'Restarting the modem/router (unplug 30 seconds) or checking your ISP outage map is the best next step.',
      },
      {
        id: 'l15-q3',
        lessonId: 15,
        type: 'multiple-choice',
        prompt: 'Your home Wi-Fi feels sluggish on every device all day. What is the smartest first thing to try?',
        options: [
          'Buy a brand-new laptop immediately',
          'Unplug your router/modem for 30 seconds and plug it back in',
          'Delete all your photos',
          'Factory reset your smartphone',
        ],
        correctIndex: 1,
        explanation:
          'A calm 30-second router restart clears temporary memory jams and refreshes the connection to your ISP.',
      },
      {
        id: 'l15-q4',
        lessonId: 15,
        type: 'true-false',
        prompt: 'If a single website looks oddly scrambled or shows an old version, clearing your browser cache can often fix it.',
        options: ['True', 'False'],
        correctIndex: 0,
        explanation:
          'True! Clearing cache tells your browser to toss old saved layout pieces and download fresh copies from the server.',
      },
      {
        id: 'l15-q5',
        lessonId: 15,
        type: 'multiple-choice',
        prompt: 'You downloaded a PDF form from an email but can’t see it on your desktop screen. Where should you look next?',
        options: [
          'Your Downloads folder (or browser Downloads list)',
          'Your TV remote settings',
          'Your router’s blinking lights',
          'Your text messages',
        ],
        correctIndex: 0,
        explanation:
          'Downloads usually land quietly inside the Downloads folder instead of appearing directly on your desktop.',
      },
    ],
  },
];
