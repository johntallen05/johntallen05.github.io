// The Gaming Hub - game data: 6 genres x top 5
// Critic scores and quotes are from published reviews listed on Metacritic, with links to each full review.
const GENRES = [
 {
  "id": "shooter",
  "name": "Shooters",
  "icon": "fa-crosshairs",
  "blurb": "Fast reflexes, tight gunplay, and matches you replay in your head."
 },
 {
  "id": "openworld",
  "name": "Open World",
  "icon": "fa-earth-americas",
  "blurb": "Huge maps, total freedom, and a horizon you can actually reach."
 },
 {
  "id": "rpg",
  "name": "RPG",
  "icon": "fa-dragon",
  "blurb": "Build a character, make choices, and live with the consequences."
 },
 {
  "id": "mmo",
  "name": "MMO",
  "icon": "fa-users",
  "blurb": "Persistent worlds shared with thousands of other players."
 },
 {
  "id": "story",
  "name": "Story Focused",
  "icon": "fa-book-open",
  "blurb": "Games you play for the characters and the ending."
 },
 {
  "id": "puzzle",
  "name": "Puzzle",
  "icon": "fa-puzzle-piece",
  "blurb": "Brain-bending challenges that make you feel like a genius."
 }
];

const GAMES = [
 {
  "genre": "shooter",
  "rank": 1,
  "title": "Halo: The Master Chief Collection",
  "studio": "343 Industries",
  "year": 2014,
  "yt": "ei0DKYdlTK0",
  "modes": [
   "Single-player",
   "Co-op",
   "Online multiplayer"
  ],
  "metascore": 85,
  "summary": "Six Halo campaigns, from Combat Evolved to Halo 4, remastered in one package with their multiplayer modes.",
  "verdict": "The best value in shooters. Twenty years of Halo history, and every campaign plays in co-op.",
  "tips": [
   "Play the campaigns in release order, starting with Combat Evolved.",
   "Switch between classic and remastered graphics at any time with the View button.",
   "Try the Skulls menu for fun modifiers once you finish a campaign."
  ],
  "reviews": [
   {
    "outlet": "Polygon",
    "score": 95,
    "quote": "Sets a bar that other remasters and collections will have difficulty reaching, much less topping.",
    "url": "http://www.polygon.com/2014/11/7/7076007/halo-the-master-chief-collection-review-xbox-one"
   },
   {
    "outlet": "Hardcore Gamer",
    "score": 100,
    "quote": "This is the definitive first-person shooter experience…",
    "url": "http://www.hardcoregamer.com/2014/11/07/review-halo-the-master-chief-collection/116046/"
   },
   {
    "outlet": "God is a Geek",
    "score": 95,
    "quote": "In terms of pure content, Halo: The Master Chief Collection is simply massive.",
    "url": "http://www.godisageek.com/reviews/halo-the-master-chief-collection-review/"
   }
  ]
 },
 {
  "genre": "shooter",
  "rank": 2,
  "title": "Halo Infinite",
  "studio": "343 Industries",
  "year": 2021,
  "yt": "PyMlV5_HRWk",
  "modes": [
   "Single-player",
   "Co-op",
   "Online multiplayer"
  ],
  "metascore": 87,
  "summary": "Master Chief returns on the open ring of Zeta Halo, with a free-to-play multiplayer side.",
  "verdict": "The grappleshot changes everything, and the multiplayer feels like classic Halo again.",
  "tips": [
   "Unlock grappleshot upgrades early. It makes traversal and combat much easier.",
   "Clear enemy outposts to unlock new weapons and vehicles at forward bases.",
   "Multiplayer is free, so jump in even if you skip the campaign."
  ],
  "reviews": [
   {
    "outlet": "Windows Central",
    "score": 100,
    "quote": "Halo Infinite is a phenomenal game that completely exceeded my expectations.",
    "url": "https://www.windowscentral.com/halo-infinite-campaign-review"
   },
   {
    "outlet": "GamesBeat",
    "score": 100,
    "quote": "Consider me a Halo fan now.",
    "url": "https://wp.me/p8wLEc-bvlE"
   },
   {
    "outlet": "VG247",
    "score": 100,
    "quote": "…a slam dunk of a release; it’s exactly what Halo needs to be now.",
    "url": "https://www.vg247.com/halo-infinite-campaign-review-the-ultimate-solo-halo-experience"
   }
  ]
 },
 {
  "genre": "shooter",
  "rank": 3,
  "title": "Gears 5",
  "studio": "The Coalition",
  "year": 2019,
  "yt": "APqBWniRQbQ",
  "modes": [
   "Single-player",
   "Co-op",
   "Online multiplayer"
  ],
  "metascore": 84,
  "summary": "Kait Diaz digs into her past in a campaign with semi-open hubs, plus Horde and Escape modes.",
  "verdict": "The heaviest-feeling cover shooter around, and the best split-screen campaign on Xbox.",
  "tips": [
   "Master the active reload: tap reload in the white zone for bonus damage.",
   "Upgrade Jack, your robot companion, every chance you get.",
   "Play the campaign split-screen with a friend for the best experience."
  ],
  "reviews": [
   {
    "outlet": "VGC",
    "score": 100,
    "quote": "Though a tad slow to get going, Gears 5 has reinvented itself in ways…",
    "url": "https://www.videogameschronicle.com/reviews/gears-5/"
   },
   {
    "outlet": "Telegraph",
    "score": 100,
    "quote": "…a relentlessly entertaining and often heart-thumpingly thrilling campaign…",
    "url": "https://www.telegraph.co.uk/gaming/features/gears-5-review-thrills-kills-funnies-spectacular-sci-fi-surprise/"
   },
   {
    "outlet": "Game Rant",
    "score": 100,
    "quote": "Gears 5 shows that the series is back with a vengeance…",
    "url": "https://gamerant.com/gears-5-review/"
   }
  ]
 },
 {
  "genre": "shooter",
  "rank": 4,
  "title": "Call of Duty: Black Ops 6",
  "studio": "Treyarch & Raven Software",
  "year": 2024,
  "yt": "on1E0EHLyik",
  "modes": [
   "Single-player",
   "Co-op",
   "Online multiplayer"
  ],
  "metascore": 82,
  "summary": "A 1990s spy thriller campaign, round-based Zombies, and multiplayer built around omnimovement.",
  "verdict": "Omnimovement makes every gunfight feel fresh. The strongest all-around CoD in years.",
  "tips": [
   "Practice omnimovement: you can sprint, slide, and dive in any direction.",
   "Start Zombies on the Terminus or Liberty Falls map with friends.",
   "Build loadouts around one weapon you like, then level it up."
  ],
  "reviews": [
   {
    "outlet": "VG247",
    "score": 100,
    "quote": "…the most confident Call of Duty has been in years…",
    "url": "https://www.vg247.com/call-of-duty-black-ops-6-review"
   },
   {
    "outlet": "NME",
    "score": 100,
    "quote": "Call Of Duty: Black Ops 6 refreshes the franchise with a feature-stuffed blockbuster.",
    "url": "https://www.nme.com/reviews/game-reviews/call-of-duty-black-ops-6-review-multiplayer-campaign-zombies-3808248"
   },
   {
    "outlet": "Daily Star",
    "score": 100,
    "quote": "This is an excellent first-person shooter with best-in-class multiplayer…",
    "url": "https://www.dailystar.co.uk/tech/reviews/call-duty-black-ops-6-33994082"
   }
  ]
 },
 {
  "genre": "shooter",
  "rank": 5,
  "title": "Titanfall 2",
  "studio": "Respawn Entertainment",
  "year": 2016,
  "yt": "VqeMjHmL9eg",
  "modes": [
   "Single-player",
   "Online multiplayer"
  ],
  "metascore": 89,
  "summary": "A pilot and his Titan, BT-7274, fight across a short, inventive campaign full of wall-running.",
  "verdict": "One of the best shooter campaigns ever made. The level 'Effect and Cause' alone is worth it.",
  "tips": [
   "Keep moving: wall-run and slide-hop to stay fast and hard to hit.",
   "Try every Titan loadout. Each one changes how fights play out.",
   "The campaign is about six hours. Play it before multiplayer."
  ],
  "reviews": [
   {
    "outlet": "Giant Bomb",
    "score": 100,
    "quote": "…a bigger, bolder game that takes a few chances…",
    "url": "http://www.giantbomb.com/reviews/titanfall-2-review/1900-756/"
   },
   {
    "outlet": "GameSpew",
    "score": 100,
    "quote": "…the most pure, minute-to-minute fun I’ve had with any game this year.",
    "url": "http://www.gamespew.com/2016/10/titanfall-2-review/"
   },
   {
    "outlet": "Gaming Age",
    "score": 100,
    "quote": "It’s a better, and fuller version of the original game…",
    "url": "http://www.gaming-age.com/2016/11/titanfall-2-review-ps4-xbox-one-pc/"
   }
  ]
 },
 {
  "genre": "openworld",
  "rank": 1,
  "title": "Red Dead Redemption 2",
  "studio": "Rockstar Games",
  "year": 2018,
  "yt": "gmA6MrX81z4",
  "modes": [
   "Single-player",
   "Online multiplayer"
  ],
  "metascore": 97,
  "summary": "Arthur Morgan rides with the Van der Linde gang as the outlaw era comes to an end.",
  "verdict": "The most detailed open world ever built, and one of gaming's best stories.",
  "tips": [
   "Take it slow. The game is built for exploring, not rushing.",
   "Bond with your horse by brushing and feeding it. It gets better stats.",
   "Upgrade your satchel early by hunting and crafting at camp."
  ],
  "reviews": [
   {
    "outlet": "IGN",
    "score": 100,
    "quote": "Red Dead Redemption 2 is a game of rare quality…",
    "url": "https://www.ign.com/articles/2018/10/24/red-dead-redemption-2-review"
   },
   {
    "outlet": "EGM",
    "score": 100,
    "quote": "This is one of the most gorgeous, seamless, rootinest, tootinest games ever made…",
    "url": "http://www.egmnow.com/articles/reviews/red-dead-redemption-2-review/"
   },
   {
    "outlet": "DualShockers",
    "score": 100,
    "quote": "…Rockstar’s deepest, most immersive experience yet.",
    "url": "http://www.dualshockers.com/red-dead-redemption-2-review-ps4-xb1"
   }
  ]
 },
 {
  "genre": "openworld",
  "rank": 2,
  "title": "Grand Theft Auto V",
  "studio": "Rockstar North",
  "year": 2013,
  "yt": "hvoD7ehZPcM",
  "modes": [
   "Single-player",
   "Online multiplayer"
  ],
  "metascore": 97,
  "summary": "Three criminals pull heists across Los Santos, plus the massive GTA Online.",
  "verdict": "A decade later, it's still the open-world sandbox everyone compares to.",
  "tips": [
   "Switch between Michael, Franklin, and Trevor anytime to see what each is up to.",
   "Hold off on investing in the stock market until after the assassination missions.",
   "Finish the story before diving into GTA Online."
  ],
  "reviews": [
   {
    "outlet": "IGN",
    "score": 100,
    "quote": "Grand Theft Auto V is not only a preposterously enjoyable video game…",
    "url": "http://www.ign.com/articles/2013/09/16/grand-theft-auto-v-review"
   },
   {
    "outlet": "Hardcore Gamer",
    "score": 100,
    "quote": "It features arguably the best story of the series…",
    "url": "http://www.hardcoregamer.com/2013/09/16/review-grand-theft-auto-v/55696/"
   },
   {
    "outlet": "Giant Bomb",
    "score": 100,
    "quote": "The writing associated with those main characters and their stories is the best part…",
    "url": "http://www.giantbomb.com/reviews/grand-theft-auto-v-review/1900-598/"
   }
  ]
 },
 {
  "genre": "openworld",
  "rank": 3,
  "title": "Elden Ring",
  "studio": "FromSoftware",
  "year": 2022,
  "yt": "AKXiKBnzpBQ",
  "modes": [
   "Single-player",
   "Co-op",
   "Online multiplayer"
  ],
  "metascore": 96,
  "summary": "A dark fantasy world from FromSoftware and George R. R. Martin, full of brutal bosses and secrets.",
  "verdict": "Hard, mysterious, and endlessly rewarding. Exploring it feels like discovering something real.",
  "tips": [
   "If a boss is too hard, go explore somewhere else and come back stronger.",
   "Use Spirit Ash summons to help you in boss fights.",
   "Rest at Sites of Grace often. They're your checkpoints and level-up spots."
  ],
  "reviews": [
   {
    "outlet": "Destructoid",
    "score": 100,
    "quote": "As an experience, it's one of the most wondrous and open-ended games I've played…",
    "url": "https://www.destructoid.com/reviews/review-elden-ring/"
   },
   {
    "outlet": "GamesBeat",
    "score": 100,
    "quote": "I'm joyfully exploring every inch of the land and delighting in my discoveries…",
    "url": "https://venturebeat.com/2022/02/23/elden-ring-is-a-brilliant-monument-to-fromsoftwares-legacy/"
   },
   {
    "outlet": "Cultured Vultures",
    "score": 100,
    "quote": "…Elden Ring is the ultimate dark fantasy odyssey.",
    "url": "https://culturedvultures.com/elden-ring-ps5-review/"
   }
  ]
 },
 {
  "genre": "openworld",
  "rank": 4,
  "title": "Minecraft",
  "studio": "Mojang Studios",
  "year": 2011,
  "yt": "MmB9b5njVbA",
  "modes": [
   "Single-player",
   "Co-op",
   "Online multiplayer"
  ],
  "metascore": 93,
  "summary": "Build, mine, and survive in an endless world made of blocks, alone or with friends.",
  "verdict": "The best-selling game ever for a reason. It's whatever you want it to be.",
  "tips": [
   "Build a basic shelter and a bed before your first night.",
   "Craft a stone pickaxe early, then look for iron.",
   "Try Creative mode first if you just want to build."
  ],
  "reviews": [
   {
    "outlet": "Eurogamer",
    "score": 100,
    "quote": "Minecraft is a towering achievement in the very possibilities of gaming…",
    "url": "http://www.eurogamer.net/articles/2011-11-18-minecraft-review"
   },
   {
    "outlet": "PC Gamer",
    "score": 96,
    "quote": "Intuitively interesting and contagiously fun, with an unparalleled scope for creativity…",
    "url": "http://www.pcgamer.com/review/minecraft-review/"
   },
   {
    "outlet": "Telegraph",
    "score": 100,
    "quote": "Minecraft is by far one of the most fascinating and progressive games ever made…",
    "url": "http://www.telegraph.co.uk/technology/news/8955374/Minecraft-review.html"
   }
  ]
 },
 {
  "genre": "openworld",
  "rank": 5,
  "title": "Sea of Thieves",
  "studio": "Rare",
  "year": 2018,
  "yt": "r5JIBaasuE8",
  "modes": [
   "Co-op",
   "Online multiplayer"
  ],
  "metascore": 69,
  "summary": "Crew a pirate ship with friends, hunt treasure, and battle other players on a shared sea.",
  "verdict": "The funniest game to play with friends. Every voyage turns into a story.",
  "tips": [
   "Bring a crew. Larger ships are much easier with friends.",
   "Always carry wood planks, cannonballs, and food.",
   "Turn in your treasure often so you don't lose it to other pirates."
  ],
  "reviews": [
   {
    "outlet": "Generación Xbox",
    "score": 90,
    "quote": "Sea of thieves is one of a kind, a very rare game…",
    "url": "https://generacionxbox.com/analisis-sea-of-thieves/"
   },
   {
    "outlet": "Cheat Code Central",
    "score": 82,
    "quote": "…the thrill is in the voyage, not the destination.",
    "url": "http://cheatcc.com/xboxone/rev/seaofthievesreview.html"
   },
   {
    "outlet": "MondoXbox",
    "score": 83,
    "quote": "…a very entertaining and visually stunning experience…",
    "url": "http://www.mondoxbox.com/recensione/2855/sea-of-thieves.html"
   }
  ]
 },
 {
  "genre": "rpg",
  "rank": 1,
  "title": "The Witcher 3: Wild Hunt",
  "studio": "CD Projekt Red",
  "year": 2015,
  "yt": "OlmuIckOX0c",
  "modes": [
   "Single-player"
  ],
  "metascore": 92,
  "summary": "Geralt of Rivia searches for his adopted daughter across a war-torn world full of monsters.",
  "verdict": "The gold standard for RPG storytelling. Even the side quests are better than most games.",
  "tips": [
   "Read the bestiary and use the right oil and sign for each monster.",
   "Do the side quests. Many are as good as the main story.",
   "Play Gwent, the in-game card game. It's surprisingly addictive."
  ],
  "reviews": [
   {
    "outlet": "GameSpot",
    "score": 100,
    "quote": "One of the best role-playing games ever crafted, a titan among giants…",
    "url": "http://www.gamespot.com/reviews/the-witcher-3-wild-hunt-review/1900-6416135/"
   },
   {
    "outlet": "Push Square",
    "score": 100,
    "quote": "Its shockingly cohesive world is as beautiful as it is demanding…",
    "url": "http://www.pushsquare.com/reviews/ps4/witcher_3_wild_hunt"
   },
   {
    "outlet": "Hardcore Gamer",
    "score": 100,
    "quote": "The Witcher 3: Wild Hunt is equal parts daunting, accessible, beautiful and hideous…",
    "url": "http://www.hardcoregamer.com/2015/05/23/review-the-witcher-3-wild-hunt/150140/"
   }
  ]
 },
 {
  "genre": "rpg",
  "rank": 2,
  "title": "Baldur's Gate 3",
  "studio": "Larian Studios",
  "year": 2023,
  "yt": "1T22wNvoNiU",
  "modes": [
   "Single-player",
   "Co-op"
  ],
  "metascore": 96,
  "summary": "A turn-based Dungeons & Dragons adventure where almost any choice you can imagine is possible.",
  "verdict": "The most freedom any RPG has ever given players. A modern classic.",
  "tips": [
   "Save often. Your choices really matter, and some can't be undone.",
   "Use the environment: high ground, explosive barrels, and shoving enemies.",
   "Talk to your companions at camp to unlock their stories."
  ],
  "reviews": [
   {
    "outlet": "GamesRadar+",
    "score": 100,
    "quote": "Baldur's Gate 3 is the most successful and authentic take on D&D…",
    "url": "https://www.gamesradar.com/baldurs-gate-3-review/"
   },
   {
    "outlet": "Destructoid",
    "score": 100,
    "quote": "Larian Studios has made something truly incredible…",
    "url": "https://www.destructoid.com/reviews/review-baldurs-gate-3/"
   },
   {
    "outlet": "Attack of the Fanboy",
    "score": 100,
    "quote": "I absolutely love Baldur’s Gate 3; the more progress I make, the more hooked…",
    "url": "https://attackofthefanboy.com/reviews/baldurs-gate-3-review/"
   }
  ]
 },
 {
  "genre": "rpg",
  "rank": 3,
  "title": "The Elder Scrolls V: Skyrim",
  "studio": "Bethesda Game Studios",
  "year": 2011,
  "yt": "JSRtYpNRoN0",
  "modes": [
   "Single-player"
  ],
  "metascore": 96,
  "summary": "Become the Dragonborn and explore a frozen province however you want.",
  "verdict": "Still endlessly replayable, especially with mods on Xbox.",
  "tips": [
   "Skills level up as you use them, so play the way you enjoy.",
   "Join a faction like the Companions or the Thieves Guild for great questlines.",
   "Try mods on Xbox once you've played the base game."
  ],
  "reviews": [
   {
    "outlet": "Eurogamer",
    "score": 100,
    "quote": "…Bethesda has created a very special game indeed…",
    "url": "http://www.eurogamer.net/articles/2011-11-10-the-elder-scrolls-5-skyrim-review"
   },
   {
    "outlet": "Destructoid",
    "score": 100,
    "quote": "The Elder Scrolls V: Skyrim is every single reason to love a Western role-playing game…",
    "url": "http://www.destructoid.com/review-the-elder-scrolls-v-skyrim-215507.phtml"
   },
   {
    "outlet": "Giant Bomb",
    "score": 100,
    "quote": "No other game I know of operates with this many moving parts…",
    "url": "http://www.giantbomb.com/the-elder-scrolls-v-skyrim/61-33394/reviews/"
   }
  ]
 },
 {
  "genre": "rpg",
  "rank": 4,
  "title": "Mass Effect Legendary Edition",
  "studio": "BioWare",
  "year": 2021,
  "yt": "n8i53TtQ6IQ",
  "modes": [
   "Single-player"
  ],
  "metascore": 87,
  "summary": "The full original trilogy, remastered: Commander Shepard's fight to save the galaxy.",
  "verdict": "Your choices carry across three games. A sci-fi epic everyone should finish.",
  "tips": [
   "Keep the same save across all three games so your choices carry over.",
   "Do your squadmates' loyalty missions in Mass Effect 2. It matters later.",
   "Pick a class you'll enjoy for a long time. You'll play it for three games."
  ],
  "reviews": [
   {
    "outlet": "Game Informer",
    "score": 90,
    "quote": "Seeing your choices carry over across three games is exciting…",
    "url": "https://www.gameinformer.com/review/mass-effect-legendary-edition/mass-effect-legendary-edition-review-a-great-way-to-honor"
   },
   {
    "outlet": "Hardcore Gamer",
    "score": 90,
    "quote": "The original game has been reworked visually and mechanically to be far more playable…",
    "url": "https://hardcoregamer.com/2021/05/17/review-mass-effect-legendary-edition/403608/"
   },
   {
    "outlet": "Attack of the Fanboy",
    "score": 100,
    "quote": "Mass Effect Legendary Edition is a fan's dream come true.",
    "url": "https://attackofthefanboy.com/reviews/mass-effect-legendary-edition-review/"
   }
  ]
 },
 {
  "genre": "rpg",
  "rank": 5,
  "title": "Cyberpunk 2077",
  "studio": "CD Projekt Red",
  "year": 2020,
  "yt": "8X2kIfS6fb8",
  "modes": [
   "Single-player"
  ],
  "metascore": 86,
  "summary": "A mercenary in Night City races to survive with a digital rock star living in their head.",
  "verdict": "After years of updates, it finally lives up to the hype. Night City is stunning.",
  "tips": [
   "Pick a build early: stealth, hacking, guns, or melee.",
   "Upgrade your cyberware at Ripperdocs as soon as you can afford it.",
   "Get the Phantom Liberty expansion if you enjoy the story."
  ],
  "reviews": [
   {
    "outlet": "Windows Central",
    "score": 100,
    "quote": "Cyberpunk 2077 is a celebration of the entire medium…",
    "url": "https://www.windowscentral.com/cyberpunk-2077-review"
   },
   {
    "outlet": "GamesRadar+",
    "score": 100,
    "quote": "What Cyberpunk 2077 lacks in campaign length, it makes up for with breadth and soul…",
    "url": "https://www.gamesradar.com/cyberpunk-2077-review"
   },
   {
    "outlet": "VGC",
    "score": 100,
    "quote": "An immersive and stunningly crafted RPG…",
    "url": "https://www.videogameschronicle.com/reviews/cyberpunk-2077/"
   }
  ]
 },
 {
  "genre": "mmo",
  "rank": 2,
  "title": "Final Fantasy XIV Online",
  "studio": "Square Enix",
  "year": 2013,
  "yt": "2XbxPsWFyU8",
  "modes": [
   "Co-op",
   "Online multiplayer"
  ],
  "metascore": 86,
  "summary": "A massive fantasy MMO known for its story, which grows across many expansions.",
  "verdict": "The best story in any MMO, and finally on Xbox. The free trial is huge.",
  "tips": [
   "Start with the free trial. It includes a huge amount of content.",
   "Pick any class: you can switch jobs later on the same character.",
   "Follow the main story quests (orange markers) to unlock most features."
  ],
  "reviews": [
   {
    "outlet": "Push Square",
    "score": 90,
    "quote": "Final Fantasy XIV Online: A Realm Reborn proves that Square Enix’s series is special…",
    "url": "http://www.pushsquare.com/reviews/ps4/final_fantasy_xiv_online_a_realm_reborn"
   },
   {
    "outlet": "Vandal",
    "score": 95,
    "quote": "Final Fantasy XIV: A Realm Reborn is an outstanding game…",
    "url": "http://www.vandal.net/analisis/ps4/final-fantasy-xiv-a-realm-reborn/21416"
   },
   {
    "outlet": "LaPS4",
    "score": 95,
    "quote": "The best console mmorpg arrives to PS4 as the most successful version.",
    "url": "http://www.laps3.com/analisis/408218-analisis_final_fantasy_xiv_realm_reborn_ps4.html"
   }
  ]
 },
 {
  "genre": "mmo",
  "rank": 3,
  "title": "The Elder Scrolls Online",
  "studio": "ZeniMax Online Studios",
  "year": 2014,
  "yt": "XaI-EOVpDvo",
  "modes": [
   "Co-op",
   "Online multiplayer"
  ],
  "metascore": 71,
  "summary": "Explore all of Tamriel with friends, a thousand years before Skyrim.",
  "verdict": "The best way to play Elder Scrolls with friends. Years of content to explore.",
  "tips": [
   "Every zone scales to your level, so explore in any order.",
   "Join a guild for help, trading, and group content.",
   "Try the free event weekends to test it before buying."
  ],
  "reviews": [
   {
    "outlet": "GamesBeat",
    "score": 90,
    "quote": "…what an Elder Scrolls massively multiplayer online game ought to be.",
    "url": "http://venturebeat.com/2014/04/03/the-elder-scrolls-online-review/view-all/"
   },
   {
    "outlet": "Hooked Gamers",
    "score": 90,
    "quote": "…something fresh in a familiar setting… you are in for a feast.",
    "url": "http://www.hookedgamers.com/pc/the_elder_scrolls_online/review/article-1226.html"
   },
   {
    "outlet": "Cheat Code Central",
    "score": 90,
    "quote": "…it genuinely feels like its single-player predecessors…",
    "url": "http://cheatcc.com/pc/rev/theelderscrollsonlinereview.html"
   }
  ]
 },
 {
  "genre": "mmo",
  "rank": 1,
  "title": "Destiny 2",
  "studio": "Bungie",
  "year": 2017,
  "yt": "hdWkpbPTpmE",
  "modes": [
   "Co-op",
   "Online multiplayer"
  ],
  "metascore": 85,
  "summary": "A sci-fi looter shooter with raids, strikes, and PvP in a constantly updated world.",
  "verdict": "The creator's favorite game. The best gunplay in any MMO, and the raids are unforgettable with the right fireteam.",
  "tips": [
   "Start with the New Light quest line to learn the basics.",
   "Find a clan. Raids and dungeons need a team.",
   "Focus on one subclass you enjoy and build around its abilities."
  ],
  "reviews": [
   {
    "outlet": "GamesRadar+",
    "score": 100,
    "quote": "Evolved beyond what anyone imagined, Destiny 2 realises the FPS-RPG dream…",
    "url": "http://www.gamesradar.com/destiny-2-review/"
   },
   {
    "outlet": "Telegraph",
    "score": 100,
    "quote": "Destiny 2 is more accomplished, more rewarding and more fun than its predecessor…",
    "url": "http://www.telegraph.co.uk/gaming/reviews/destiny-2-review-accomplished-rewarding-fun/"
   },
   {
    "outlet": "Gaming Age",
    "score": 100,
    "quote": "…Destiny 2 takes everything you loved about the original and cranked it up to 11.",
    "url": "http://www.gaming-age.com/2017/09/destiny-2-review-ps4-xbox-one-pc/"
   }
  ]
 },
 {
  "genre": "mmo",
  "rank": 4,
  "title": "Warframe",
  "studio": "Digital Extremes",
  "year": 2013,
  "yt": "hcfQbzCHVvk",
  "modes": [
   "Co-op",
   "Online multiplayer"
  ],
  "metascore": 64,
  "summary": "Space ninjas, fast movement, and a massive free-to-play universe that keeps expanding.",
  "verdict": "Overwhelming at first, incredibly deep once it clicks. Totally free to play.",
  "tips": [
   "Follow the main story quests in order. They unlock key systems.",
   "Don't spend premium currency on cosmetics early. Use it for inventory slots.",
   "Use the community wiki. Warframe doesn't explain much on its own."
  ],
  "reviews": [
   {
    "outlet": "IGN",
    "score": 75,
    "quote": "The core gameplay, including the variety of suits and weapons, is terrific…",
    "url": "http://www.ign.com/articles/2013/12/05/warframe-review-2"
   },
   {
    "outlet": "Game Informer",
    "score": 78,
    "quote": "When a mission is underway, Warframe is at its best.",
    "url": "http://www.gameinformer.com/games/warframe/b/playstation4/archive/2013/11/25/warframe-review-game-informer.aspx"
   },
   {
    "outlet": "PlayStation Universe",
    "score": 80,
    "quote": "Warframe brings a new and addicting experience…",
    "url": "http://www.psu.com/a022025/Warframe-PS4-Review--the-best-F2P-title-on-next-gen-consoles"
   }
  ]
 },
 {
  "genre": "mmo",
  "rank": 5,
  "title": "Black Desert",
  "studio": "Pearl Abyss",
  "year": 2019,
  "yt": "073rDaD0EzM",
  "modes": [
   "Online multiplayer"
  ],
  "metascore": 75,
  "summary": "An action MMO with combo-based combat, lifeskills, and stunning visuals.",
  "verdict": "The best-looking combat in the genre, plus deep fishing, trading, and crafting.",
  "tips": [
   "Spend time in the character creator. It's one of the best ever made.",
   "Learn your class's combos in a safe area before taking on tougher zones.",
   "Try the lifeskills like fishing and gathering for steady income."
  ],
  "reviews": [
   {
    "outlet": "Windows Central",
    "score": 70,
    "quote": "Black Desert is a great MMORPG, but it needs more technical polish on Xbox One.",
    "url": "https://m.windowscentral.com/black-desert-review"
   },
   {
    "outlet": "Xbox Tavern",
    "score": 85,
    "quote": "…a world that is great to explore with friends…",
    "url": "https://www.xboxtavern.com/black-desert-review/"
   },
   {
    "outlet": "MondoXbox",
    "score": 78,
    "quote": "Black Desert manages to surprise us with great features like its deep character editor…",
    "url": "https://www.mondoxbox.com/recensione/3074/black-desert.html"
   }
  ]
 },
 {
  "genre": "story",
  "rank": 1,
  "title": "Alan Wake 2",
  "studio": "Remedy Entertainment",
  "year": 2023,
  "yt": "MEWgOlTIW4Y",
  "modes": [
   "Single-player"
  ],
  "metascore": 89,
  "summary": "A survival horror story told through two characters: a writer trapped in a nightmare and an FBI agent.",
  "verdict": "Bold, creepy, and unlike anything else. A true work of art.",
  "tips": [
   "Conserve ammo and always aim your flashlight at enemies first.",
   "Use the Mind Place and Writer's Room to piece the story together.",
   "Play with headphones and the lights off."
  ],
  "reviews": [
   {
    "outlet": "Push Square",
    "score": 100,
    "quote": "Like a mystery once thought solved, Alan Wake 2 reopens the case…",
    "url": "https://www.pushsquare.com/reviews/ps5/alan-wake-2"
   },
   {
    "outlet": "TheGamer",
    "score": 100,
    "quote": "Remedy has always been seen to push boundaries…",
    "url": "https://www.thegamer.com/alan-wake-2-review/"
   },
   {
    "outlet": "NME",
    "score": 100,
    "quote": "Alan Wake 2 isn’t just the best horror game we’ve seen in years…",
    "url": "https://www.nme.com/reviews/game-reviews/alan-wake-2-review-3526841"
   }
  ]
 },
 {
  "genre": "story",
  "rank": 2,
  "title": "Senua's Saga: Hellblade II",
  "studio": "Ninja Theory",
  "year": 2024,
  "yt": "qJWI4bkD9ZM",
  "modes": [
   "Single-player"
  ],
  "metascore": 81,
  "summary": "Senua travels to Iceland on a brutal journey through myth and psychosis.",
  "verdict": "Arguably the best-looking game ever made. Play it with headphones.",
  "tips": [
   "Play with headphones. The 3D audio is a core part of the experience.",
   "Block and dodge to read enemy attacks. Combat is about timing.",
   "It's about seven hours long, so plan to play it in a few sittings."
  ],
  "reviews": [
   {
    "outlet": "Eurogamer",
    "score": 100,
    "quote": "Hellblade 2 continues Senua's story with grace, confidence, surprising brutality and thundering conviction.",
    "url": "https://www.eurogamer.net/senuas-saga-hellblade-2-review"
   },
   {
    "outlet": "GamesRadar+",
    "score": 100,
    "quote": "Haunting, confrontational, and deeply cathartic all at once…",
    "url": "https://www.gamesradar.com/games/adventure/senuas-saga-hellblade-2-review/"
   },
   {
    "outlet": "Hardcore Gamer",
    "score": 100,
    "quote": "…a deeply engaging and unforgettable experience.",
    "url": "https://hardcoregamer.com/review-senuas-saga-hellblade-2/"
   }
  ]
 },
 {
  "genre": "story",
  "rank": 3,
  "title": "Indiana Jones and the Great Circle",
  "studio": "MachineGames",
  "year": 2024,
  "yt": "sq97d1RkdRM",
  "modes": [
   "Single-player"
  ],
  "metascore": 86,
  "summary": "Indy races around the world to uncover a mystery connected to ancient sites.",
  "verdict": "Feels exactly like playing an Indiana Jones movie. Great puzzles and humor.",
  "tips": [
   "Use your whip for more than fighting: swing, climb, and disarm enemies.",
   "Read the books and notes you find. They help solve puzzles.",
   "Use disguises to sneak through guarded areas."
  ],
  "reviews": [
   {
    "outlet": "GamesRadar+",
    "score": 100,
    "quote": "Indiana Jones and the Great Circle is the best adventure this character has embarked on…",
    "url": "https://www.gamesradar.com/games/adventure/indiana-jones-and-the-great-circle-review/"
   },
   {
    "outlet": "Creative Bloq",
    "score": 100,
    "quote": "This is no lazy homage.",
    "url": "https://www.creativebloq.com/entertainment/gaming/indiana-jones-and-the-great-circle-review-most-cinematic-game-ever-made"
   },
   {
    "outlet": "Games.cz",
    "score": 100,
    "quote": "A grand, immersive, clever, and well-crafted action adventure…",
    "url": "https://games.tiscali.cz/recenze/indiana-jones-and-the-great-circle-recenze-583951"
   }
  ]
 },
 {
  "genre": "story",
  "rank": 4,
  "title": "Star Wars Jedi: Survivor",
  "studio": "Respawn Entertainment",
  "year": 2023,
  "yt": "VRaobDJjiec",
  "modes": [
   "Single-player"
  ],
  "metascore": 85,
  "summary": "Cal Kestis continues his fight against the Empire five years after Fallen Order.",
  "verdict": "The best Star Wars game in years, with great lightsaber combat.",
  "tips": [
   "Try every lightsaber stance. Each one fits a different situation.",
   "Explore off the main path for upgrades and secrets.",
   "Play Fallen Order first if you can. The story picks up right after it."
  ],
  "reviews": [
   {
    "outlet": "VGC",
    "score": 100,
    "quote": "Star Wars Jedi: Survivor is Star Wars at its very best.",
    "url": "https://www.videogameschronicle.com/review/star-wars-jedi-survivor-2/"
   },
   {
    "outlet": "NME",
    "score": 100,
    "quote": "The best action adventure released in 2023 so far…",
    "url": "https://www.nme.com/reviews/game-reviews/star-wars-jedi-survivor-review-3435716"
   },
   {
    "outlet": "CGMagazine",
    "score": 100,
    "quote": "…one of the best Star Wars games to date…",
    "url": "https://www.cgmagonline.com/review/game/star-wars-jedi-survivor-review-ps5/"
   }
  ]
 },
 {
  "genre": "story",
  "rank": 5,
  "title": "A Plague Tale: Requiem",
  "studio": "Asobo Studio",
  "year": 2022,
  "yt": "qIbzwb8vzNI",
  "modes": [
   "Single-player"
  ],
  "metascore": 82,
  "summary": "Amicia and her brother Hugo flee across 14th-century France, chased by rats and soldiers.",
  "verdict": "Heartbreaking and beautiful. One of the most emotional stories on Game Pass.",
  "tips": [
   "Use light to keep the rats away. Fire is your best friend.",
   "Stealth is usually better than fighting.",
   "Upgrade your sling and tools at workbenches whenever you can."
  ],
  "reviews": [
   {
    "outlet": "Twinfinite",
    "score": 100,
    "quote": "…it's everything fans could have hoped for.",
    "url": "https://twinfinite.net/2022/10/a-plague-tale-requiem-review/"
   },
   {
    "outlet": "Attack of the Fanboy",
    "score": 100,
    "quote": "A Plague Tale: Requiem deserves your time in every sense of the word…",
    "url": "https://attackofthefanboy.com/reviews/a-plague-tale-requiem-review/"
   },
   {
    "outlet": "Finger Guns",
    "score": 100,
    "quote": "A masterclass in narrative games design…",
    "url": "https://fingerguns.net/reviews/2022/10/17/a-plague-tale-requiem-review-ps5-the-light-fantastic/"
   }
  ]
 },
 {
  "genre": "puzzle",
  "rank": 1,
  "title": "Portal 2",
  "studio": "Valve",
  "year": 2011,
  "yt": "tax4e4hBBZc",
  "modes": [
   "Single-player",
   "Co-op"
  ],
  "metascore": 95,
  "summary": "Use a portal gun to solve physics puzzles in a crumbling test facility run by the AI GLaDOS.",
  "verdict": "Possibly the most perfect puzzle game ever made, and one of the funniest games period.",
  "tips": [
   "Look for white walls. Portals only stick to those surfaces.",
   "Momentum carries through portals: fall into one to fly out of the other.",
   "Play the separate co-op campaign with a friend after the story."
  ],
  "reviews": [
   {
    "outlet": "Telegraph",
    "score": 100,
    "quote": "It's a work of masterful craft…",
    "url": "http://www.telegraph.co.uk/technology/video-games/8458871/Portal-2-review.html"
   },
   {
    "outlet": "The Guardian",
    "score": 100,
    "quote": "Valve has created a masterpiece in Portal 2.",
    "url": "http://www.guardian.co.uk/technology/gamesblog/2011/apr/19/portal-2-game-review"
   },
   {
    "outlet": "Giant Bomb",
    "score": 100,
    "quote": "…it's so rare to find a game this smart, this funny, and this rich with detail.",
    "url": "http://www.giantbomb.com/portal-2/61-21662/reviews/"
   }
  ]
 },
 {
  "genre": "puzzle",
  "rank": 2,
  "title": "Tetris Effect: Connected",
  "studio": "Monstars & Enhance",
  "year": 2020,
  "yt": "gT2TfOoNlrs",
  "modes": [
   "Single-player",
   "Co-op",
   "Online multiplayer"
  ],
  "metascore": 88,
  "summary": "Classic Tetris wrapped in music and visuals that react to every move, plus co-op and versus modes.",
  "verdict": "The best version of Tetris ever made. Hypnotic, relaxing, and intense all at once.",
  "tips": [
   "Start with Journey mode to experience the music-driven levels.",
   "Hold a piece with the Hold button to save it for the perfect moment.",
   "Try Connected mode to team up with two other players against a boss."
  ],
  "reviews": [
   {
    "outlet": "VGC",
    "score": 100,
    "quote": "…breaks free of its solo constraints to become the definitive Tetris experience.",
    "url": "https://www.videogameschronicle.com/reviews/tetris-effect-connected/"
   },
   {
    "outlet": "TheSixthAxis",
    "score": 100,
    "quote": "…an incredible, visionary piece of work, that you can now experience with others.",
    "url": "https://www.thesixthaxis.com/2020/11/16/tetris-effect-connected-review-xbox-series-x/"
   },
   {
    "outlet": "DualShockers",
    "score": 95,
    "quote": "…mesmerizing, beautiful and addictive…",
    "url": "https://www.dualshockers.com/tetris-effect-connected-review/"
   }
  ]
 },
 {
  "genre": "puzzle",
  "rank": 3,
  "title": "The Talos Principle 2",
  "studio": "Croteam",
  "year": 2023,
  "yt": "9ivatJM-9oA",
  "modes": [
   "Single-player"
  ],
  "metascore": 88,
  "summary": "A robot in a future without humans solves elaborate puzzles while exploring big questions about humanity.",
  "verdict": "Brilliant puzzles and a thoughtful story. A must for anyone who likes to think.",
  "tips": [
   "Stuck? Leave a puzzle and come back later. Fresh eyes help.",
   "Talk to the other robots in the city to get the most from the story.",
   "Collect the optional gold puzzles for the hardest challenges."
  ],
  "reviews": [
   {
    "outlet": "Digital Spy",
    "score": 100,
    "quote": "…another masterpiece in the genre.",
    "url": "https://www.digitalspy.com/tech/a45715699/talos-principle-2-review/"
   },
   {
    "outlet": "Eurogamer Germany",
    "score": 100,
    "quote": "For me, The Talos Principle 2 is more than just a puzzle game.",
    "url": "https://www.eurogamer.de/the-talos-principle-2-im-test-so-gut-gluhen-graue-zellen-selten"
   },
   {
    "outlet": "Adventure Game Hotspot",
    "score": 97,
    "quote": "A rare sequel that fully capitalizes on the potential of where its predecessor left off…",
    "url": "https://adventuregamehotspot.com/2023/11/27/the-talos-principle-2-review/"
   }
  ]
 },
 {
  "genre": "puzzle",
  "rank": 4,
  "title": "The Witness",
  "studio": "Thekla, Inc.",
  "year": 2016,
  "yt": "VcDe0EPUA04",
  "modes": [
   "Single-player"
  ],
  "metascore": 87,
  "summary": "Explore a mysterious island covered in hundreds of line-drawing puzzles that slowly teach you their rules.",
  "verdict": "No tutorials, no hand-holding. Every breakthrough feels like your own discovery.",
  "tips": [
   "Each area teaches its own rule. Solve the easy panels first to learn it.",
   "Keep a notebook nearby. Writing things down really helps.",
   "Look at the environment around you. It often holds the answer."
  ],
  "reviews": [
   {
    "outlet": "IGN",
    "score": 100,
    "quote": "…its themes weave themselves beautifully throughout the gorgeous world and wide variety of puzzles…",
    "url": "http://www.ign.com/articles/2016/01/25/the-witness-review"
   },
   {
    "outlet": "Telegraph",
    "score": 100,
    "quote": "…will genuinely have you punching the air or laughing out loud…",
    "url": "http://www.telegraph.co.uk/gaming/what-to-play/the-witness-review-a-triumph/"
   },
   {
    "outlet": "Giant Bomb",
    "score": 100,
    "quote": "The intricate puzzles and tantalizing secrets of this starkly gorgeous, mystical island…",
    "url": "http://www.giantbomb.com/reviews/the-witness-review/1900-730/"
   }
  ]
 },
 {
  "genre": "puzzle",
  "rank": 5,
  "title": "Unpacking",
  "studio": "Witch Beam",
  "year": 2021,
  "yt": "_BG98e_w6d0",
  "modes": [
   "Single-player"
  ],
  "metascore": 83,
  "summary": "Unpack boxes in each new home and piece together someone's life story from their belongings.",
  "verdict": "A cozy, clever puzzle game that tells a whole story without a single word.",
  "tips": [
   "Pay attention to what moves with her from home to home. It tells the story.",
   "Items glow red if they're in the wrong place when you finish a level.",
   "Take your time. There's no timer, so it's perfect for winding down."
  ],
  "reviews": [
   {
    "outlet": "God is a Geek",
    "score": 95,
    "quote": "Unpacking is a satisfying, gorgeous and unexpectedly emotional dive into moving house…",
    "url": "https://www.godisageek.com/reviews/unpacking-review/"
   },
   {
    "outlet": "Press Start Australia",
    "score": 100,
    "quote": "Unpacking is proof that a pixel tells a thousand words.",
    "url": "https://press-start.com.au/reviews/2021/11/02/unpacking-review-a-pixel-tells-a-thousand-words/"
   },
   {
    "outlet": "WellPlayed",
    "score": 90,
    "quote": "Unpacking is the perfect game to unwind with…",
    "url": "https://www.well-played.com.au/unpacking-review/"
   }
  ]
 }
];
