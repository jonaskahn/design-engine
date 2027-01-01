// The demos that the viewer shows. w and h are the size of the screen in CSS pixels.
window.DEMO_APPS = [
 {
  "id": "web/01-nightjar-sleeper",
  "kind": "web",
  "name": "Nightjar Sleeper",
  "say": "Book a night train by picking your exact berth in the drawn carriage and seeing who shares your door.",
  "wall": "#ffd149",
  "ink": "#101615",
  "fit": "100%",
  "prompt": "Design the booking site of a small sleeper-train company. A traveller picks a night, a route and a berth they can actually see in the carriage, and pays. It must be clear what is shared and what is private.",
  "hint": "",
  "views": [
   {
    "id": "index",
    "label": "Browser",
    "w": 1440,
    "h": 900,
    "frame": "page",
    "fluid": true,
    "tall": false
   }
  ]
 },
 {
  "id": "web/02-hiveward",
  "kind": "web",
  "name": "Hiveward",
  "say": "A morning dashboard that shows a beekeeping cooperative which of its 140 hives need a visit, why, and whether the drive fits the day.",
  "wall": "#c3a8ff",
  "ink": "#101615",
  "fit": "100%",
  "prompt": "Design a web dashboard for a beekeeping cooperative with 140 hives in nine places. The person on duty sees which hives need a visit today and why, from weight, temperature and sound sensors, and plans the drive.",
  "hint": "",
  "views": [
   {
    "id": "index",
    "label": "Browser",
    "w": 1440,
    "h": 900,
    "frame": "page",
    "fluid": true,
    "tall": false
   }
  ]
 },
 {
  "id": "mobile/01-stitchmark",
  "kind": "mobile",
  "name": "Stitchmark",
  "say": "Keeps your place in a knitting pattern and draws the knitting as it should look right now.",
  "wall": "#d43a21",
  "ink": "#ffffff",
  "fit": "78%",
  "prompt": "Design a phone app for hand knitters that keeps their place in a pattern: row counter, the current row in large letters, chart view, notes and yarn used. It is used with busy hands, on a sofa or a train. iPhone and Android phone.",
  "hint": "",
  "views": [
   {
    "id": "ios-phone",
    "label": "iPhone",
    "w": 402,
    "h": 874,
    "frame": "phone",
    "fluid": false,
    "tall": false
   },
   {
    "id": "android-phone",
    "label": "Android phone",
    "w": 412,
    "h": 924,
    "frame": "phone",
    "fluid": false,
    "tall": false
   }
  ]
 },
 {
  "id": "mobile/02-proofbox",
  "kind": "mobile",
  "name": "Proofbox",
  "say": "A bakery's night shift on one shelf: every dough rising towards its rubber band, every oven planned until the doors open.",
  "wall": "#e2688d",
  "ink": "#101615",
  "fit": "78%",
  "prompt": "Design a tablet app that runs the night shift of a small bakery: the doughs in progress, their timers and temperatures, what goes in which oven next, and the orders due at opening. iPad and Android tablet.",
  "hint": "",
  "views": [
   {
    "id": "ios-tablet",
    "label": "iPad",
    "w": 1180,
    "h": 820,
    "frame": "tablet",
    "fluid": false,
    "tall": false
   },
   {
    "id": "android-tablet",
    "label": "Android tablet",
    "w": 1280,
    "h": 800,
    "frame": "tablet",
    "fluid": false,
    "tall": false
   }
  ]
 },
 {
  "id": "desktop/01-loomdraft",
  "kind": "desktop",
  "name": "Loomdraft",
  "say": "Hand weavers draw a draft, see the cloth, and fix floats that would catch.",
  "wall": "#0064d8",
  "ink": "#ffffff",
  "fit": "108%",
  "prompt": "Design a desktop app for hand weavers to draw a weaving draft (threading, tie-up, treadling), see the cloth it makes, pick yarn colours and check for floats that are too long. macOS, Windows and GNOME.",
  "hint": "",
  "views": [
   {
    "id": "macos",
    "label": "macOS",
    "w": 1280,
    "h": 800,
    "frame": "window",
    "fluid": false,
    "tall": false
   },
   {
    "id": "windows",
    "label": "Windows",
    "w": 1280,
    "h": 800,
    "frame": "window",
    "fluid": false,
    "tall": false
   },
   {
    "id": "gtk",
    "label": "GNOME",
    "w": 1280,
    "h": 800,
    "frame": "window",
    "fluid": false,
    "tall": false
   }
  ]
 },
 {
  "id": "desktop/02-splice-room",
  "kind": "desktop",
  "name": "Splice Room",
  "say": "Archivists correct an interview against its tape and cut out what the speaker asked to keep closed.",
  "wall": "#4b2529",
  "ink": "#ffffff",
  "fit": "108%",
  "prompt": "Design a desktop app for an oral history archive: play an interview, correct the transcript line by line, mark speakers and places, and hold back passages the speaker asked to keep closed. macOS, Windows and GNOME.",
  "hint": "",
  "views": [
   {
    "id": "macos",
    "label": "macOS",
    "w": 1280,
    "h": 800,
    "frame": "window",
    "fluid": false,
    "tall": false
   },
   {
    "id": "windows",
    "label": "Windows",
    "w": 1280,
    "h": 800,
    "frame": "window",
    "fluid": false,
    "tall": false
   },
   {
    "id": "gtk",
    "label": "GNOME",
    "w": 1280,
    "h": 800,
    "frame": "window",
    "fluid": false,
    "tall": false
   }
  ]
 },
 {
  "id": "embedded/01-marginalia",
  "kind": "embedded",
  "name": "Marginalia",
  "say": "A side panel that keeps your notes beside the passages they belong to and exports them with sources.",
  "wall": "#b3dbec",
  "ink": "#101615",
  "fit": "88%",
  "prompt": "Design a browser extension side panel for students and researchers: save a passage from any page with a note, see what they saved on this page before, and export with sources. Show it inside a plain made-up browser window next to a made-up article.",
  "hint": "",
  "views": [
   {
    "id": "index",
    "label": "Browser side panel",
    "w": 1280,
    "h": 800,
    "frame": "page",
    "fluid": false,
    "tall": false
   }
  ]
 },
 {
  "id": "embedded/02-courtside",
  "kind": "embedded",
  "name": "Courtside",
  "say": "A badminton club's week as a hall floor: spot the empty box, take your place, settle the shuttlecocks.",
  "wall": "#1a7350",
  "ink": "#ffffff",
  "fit": "88%",
  "prompt": "Design a Telegram mini app for a neighbourhood badminton club: see this week's sessions, take or give up a place, join the waiting list and see who owes what for shuttlecocks.",
  "hint": "",
  "views": [
   {
    "id": "index",
    "label": "Telegram mini app",
    "w": 402,
    "h": 874,
    "frame": "phone",
    "fluid": false,
    "tall": false
   }
  ]
 },
 {
  "id": "tv/01-backroom-sessions",
  "kind": "tv",
  "name": "Backroom Sessions",
  "say": "Concerts recorded in tiny rooms, where every song keeps the light it was played under.",
  "wall": "#f59a23",
  "ink": "#101615",
  "fit": "125%",
  "prompt": "Design an Apple TV app that streams concerts recorded in small music venues. Viewers browse by venue and evening, play a set, jump between songs and save evenings. Remote control only.",
  "hint": "Select the demo first. Then the arrow keys, Enter and Esc are the remote.",
  "views": [
   {
    "id": "tvos",
    "label": "Apple TV",
    "w": 1920,
    "h": 1080,
    "frame": "tv",
    "fluid": false,
    "tall": false
   }
  ]
 },
 {
  "id": "tv/02-stillwater",
  "kind": "tv",
  "name": "Stillwater",
  "say": "Gentle home exercise that shows how far each joint should go today.",
  "wall": "#ffa396",
  "ink": "#101615",
  "fit": "125%",
  "prompt": "Design a Google TV app for gentle home exercise for older people: pick a class by length and what hurts today, follow along, pause and rest. Read from the sofa, used with a simple remote.",
  "hint": "Select the demo first. Then the arrow keys, Enter and Esc are the remote.",
  "views": [
   {
    "id": "googletv",
    "label": "Google TV",
    "w": 1920,
    "h": 1080,
    "frame": "tv",
    "fluid": false,
    "tall": false
   }
  ]
 },
 {
  "id": "games/01-lantern-ferry",
  "kind": "games",
  "name": "Lantern Ferry",
  "say": "Bring two lanterns into line and carry twelve sleeping passengers across the water.",
  "wall": "#f0592b",
  "ink": "#101615",
  "fit": "116%",
  "prompt": "Design the menus and in-play screen of a calm phone game where you steer a night ferry and guide it by lanterns: title, level select, what shows during play, pause, settings with sound, controls and text size. Original art drawn in code.",
  "hint": "Select the demo first, then play with the keyboard, mouse or touch.",
  "views": [
   {
    "id": "index",
    "label": "Phone game",
    "w": 874,
    "h": 402,
    "frame": "flat",
    "fluid": false,
    "tall": false
   }
  ]
 },
 {
  "id": "games/02-saltmarsh-keep",
  "kind": "games",
  "name": "Saltmarsh Keep",
  "say": "Keep five hearths lit by raising your walls before the tide reaches the line.",
  "wall": "#a78fd0",
  "ink": "#101615",
  "fit": "116%",
  "prompt": "Design the interface of a PC and console game about keeping a tide fort alive: what shows during play, the build menu, subtitles, pause and settings, usable with a controller or keyboard. Original art drawn in code.",
  "hint": "Select the demo first, then play with the keyboard, mouse or touch.",
  "views": [
   {
    "id": "index",
    "label": "PC and console",
    "w": 1920,
    "h": 1080,
    "frame": "tv",
    "fluid": false,
    "tall": false
   }
  ]
 },
 {
  "id": "terminal/01-emberwatch",
  "kind": "terminal",
  "name": "emberwatch",
  "say": "Shows how many minutes of work each training run would lose if you stopped it now.",
  "wall": "#1f2528",
  "ink": "#ffffff",
  "fit": "96%",
  "prompt": "Design a full-screen terminal app that watches machine learning training runs on a shared GPU machine: runs, loss curves, GPU memory and heat, logs, and stopping or resuming a run safely.",
  "hint": "Select the demo first, then use the keyboard.",
  "views": [
   {
    "id": "index",
    "label": "Terminal",
    "w": 1280,
    "h": 800,
    "frame": "window",
    "fluid": false,
    "tall": false
   }
  ]
 },
 {
  "id": "terminal/02-ferrypack",
  "kind": "terminal",
  "name": "ferrypack",
  "say": "Moves a database between servers and shows how far every table got.",
  "wall": "#2b6853",
  "ink": "#ffffff",
  "fit": "96%",
  "prompt": "Design the output of a plain command line tool that moves a database from one server to another: check, dry run, copy with progress, verify, and what it prints when something fails halfway. Plain commands, not a full-screen app.",
  "hint": "Select the demo first, then use the keyboard.",
  "views": [
   {
    "id": "index",
    "label": "Terminal",
    "w": 1280,
    "h": 800,
    "frame": "window",
    "fluid": false,
    "tall": false
   }
  ]
 },
 {
  "id": "email/01-spoke-and-pawl",
  "kind": "email",
  "name": "Spoke & Pawl",
  "say": "A repair-ready email that shows your own bike with only the mended parts in yellow, each matched to its price.",
  "wall": "#8cc4f2",
  "ink": "#101615",
  "fit": "84%",
  "prompt": "Design the email a small bicycle repair shop sends when a repair is ready: what was done, what it costs, photos drawn as simple illustrations, when to collect, and what to watch for.",
  "hint": "Scroll the letter to read it all.",
  "views": [
   {
    "id": "index",
    "label": "Email",
    "w": 800,
    "h": 3526,
    "frame": "sheet",
    "fluid": true,
    "tall": true
   }
  ]
 },
 {
  "id": "email/02-lowtide-letter",
  "kind": "email",
  "name": "The Low Tide Letter",
  "say": "Shows which rock ledges each low-tide walk will reach.",
  "wall": "#eba3b7",
  "ink": "#101615",
  "fit": "84%",
  "prompt": "Design the monthly newsletter of a volunteer group that looks after a stretch of rocky shore: what was seen on the rocks, the next low-tide walks with tide times, how to help, and a short field note.",
  "hint": "Scroll the letter to read it all.",
  "views": [
   {
    "id": "index",
    "label": "Email",
    "w": 800,
    "h": 4632,
    "frame": "sheet",
    "fluid": true,
    "tall": true
   }
  ]
 }
];
