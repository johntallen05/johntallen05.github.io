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
  "id": "mmo",
  "name": "MMO",
  "icon": "fa-users",
  "blurb": "Persistent worlds shared with thousands of other players."
 },
 {
  "id": "fighting",
  "name": "Fighting",
  "icon": "fa-hand-fist",
  "blurb": "One-on-one battles where timing and skill decide everything."
 },
 {
  "id": "story",
  "name": "Story Focused",
  "icon": "fa-book-open",
  "blurb": "Games you play for the characters and the ending."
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
 }
];

const GAMES = [
 {
  "genre": "shooter",
  "rank": 1,
  "title": "Fortnite",
  "studio": "Epic Games",
  "year": 2017,
  "yt": "NcQnHvvnehY",
  "modes": [
   "Co-op",
   "Online multiplayer"
  ],
  "metascore": 78,
  "platforms": "Xbox, PlayStation, Switch, PC, mobile",
  "summary": "A free-to-play battle royale where 100 players drop onto an island, loot gear, and build their way to a Victory Royale.",
  "verdict": "Constantly reinventing itself every season. Easy to start, hard to master, and always free.",
  "tips": [
   "Land away from the bus path while you learn, so you can loot in peace.",
   "Practice building and editing in Creative mode. It wins fights.",
   "Play Zero Build mode if you want pure shooting without building."
  ],
  "reviews": [
   {
    "outlet": "IGN",
    "score": 96,
    "quote": "Mastering Fortnite Battle Royale’s many systems is worth every second of investment.",
    "url": "https://www.ign.com/articles/2018/03/27/fortnite-battle-royale-review",
    "direct": true
   },
   {
    "outlet": "GamesRadar+",
    "score": 80,
    "quote": "…it's continued to adapt and fight for its spot at the top…",
    "url": "https://www.gamesradar.com/fortnite-review/",
    "direct": true
   },
   {
    "outlet": "COGconnected",
    "score": 85,
    "quote": "…I can’t recommend Fortnite enough.",
    "url": "https://cogconnected.com/review/fortnite-review/",
    "direct": true
   }
  ],
  "mc": "https://www.metacritic.com/game/fortnite/critic-reviews/"
 },
 {
  "genre": "shooter",
  "rank": 2,
  "title": "Apex Legends",
  "studio": "Respawn Entertainment",
  "year": 2019,
  "yt": "innmNewjkuk",
  "modes": [
   "Co-op",
   "Online multiplayer"
  ],
  "metascore": 89,
  "platforms": "Xbox, PlayStation, Switch, PC",
  "summary": "A free-to-play battle royale for squads of three, with hero abilities and Titanfall-style movement.",
  "verdict": "The best-feeling battle royale. The ping system alone changed the genre.",
  "tips": [
   "Use the ping system constantly to mark enemies, loot, and places to go.",
   "Pick a Legend whose abilities fit your style, and learn their ultimate.",
   "Slide down hills and climb walls to move faster than other squads."
  ],
  "reviews": [
   {
    "outlet": "IGN",
    "score": 90,
    "quote": "Apex Legends is squad-based battle royale done right…",
    "url": "https://www.ign.com/articles/2019/02/12/apex-legends-review",
    "direct": true
   },
   {
    "outlet": "GamesRadar+",
    "score": 100,
    "quote": "…one of the best free-to-play games ever.",
    "url": "https://www.gamesradar.com/apex-legends-review/",
    "direct": true
   },
   {
    "outlet": "GameSpot",
    "score": 90,
    "quote": "…gets at all the best parts of battle royale…",
    "url": "https://www.gamespot.com/reviews/apex-legends-review-battle-royale-the-way-it-shoul/1900-6417083/",
    "direct": true
   }
  ],
  "mc": "https://www.metacritic.com/game/apex-legends/critic-reviews/"
 },
 {
  "genre": "shooter",
  "rank": 3,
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
    "url": "https://www.vg247.com/call-of-duty-black-ops-6-review",
    "direct": true
   },
   {
    "outlet": "NME",
    "score": 100,
    "quote": "Call Of Duty: Black Ops 6 refreshes the franchise with a feature-stuffed blockbuster.",
    "url": "https://www.nme.com/reviews/game-reviews/call-of-duty-black-ops-6-review-multiplayer-campaign-zombies-3808248",
    "direct": true
   },
   {
    "outlet": "Daily Star",
    "score": 100,
    "quote": "This is an excellent first-person shooter with best-in-class multiplayer…",
    "url": "https://www.dailystar.co.uk/tech/reviews/call-duty-black-ops-6-33994082",
    "direct": true
   }
  ],
  "platforms": "Xbox, PlayStation, PC",
  "mc": "https://www.metacritic.com/game/call-of-duty-black-ops-6/critic-reviews/"
 },
 {
  "genre": "shooter",
  "rank": 4,
  "title": "Tom Clancy's Rainbow Six Siege",
  "studio": "Ubisoft Montreal",
  "year": 2015,
  "yt": "BI9fgQY0d5I",
  "modes": [
   "Co-op",
   "Online multiplayer"
  ],
  "metascore": 73,
  "platforms": "Xbox, PlayStation, PC",
  "summary": "Tactical 5v5 attack-and-defend rounds with destructible walls and dozens of unique operators.",
  "verdict": "Steep learning curve, huge payoff. Nothing else rewards teamwork and planning like it.",
  "tips": [
   "Start with Arcade and the training playlists before ranked.",
   "Use your drone every attack round to find the defenders first.",
   "Learn a few maps really well instead of all of them at once."
  ],
  "reviews": [
   {
    "outlet": "GameSpot",
    "score": 80,
    "quote": "…when Siege works, there's nothing else like it.",
    "url": "https://www.gamespot.com/reviews/rainbow-six-siege-review/1900-6416324/",
    "direct": true
   },
   {
    "outlet": "Push Square",
    "score": 80,
    "quote": "…the impressive destructibility and intense close-quarters battles…",
    "url": "https://www.pushsquare.com/reviews/ps4/tom_clancys_rainbow_six_siege",
    "direct": true
   },
   {
    "outlet": "Cheat Code Central",
    "score": 86,
    "quote": "…the game truly shines when you’re working with a coherent team…",
    "url": "https://www.metacritic.com/game/tom-clancys-rainbow-six-siege/critic-reviews/",
    "direct": false
   }
  ],
  "mc": "https://www.metacritic.com/game/tom-clancys-rainbow-six-siege/critic-reviews/"
 },
 {
  "genre": "shooter",
  "rank": 5,
  "title": "Overwatch 2",
  "studio": "Blizzard Entertainment",
  "year": 2022,
  "yt": "GKXS_YA9s7E",
  "modes": [
   "Co-op",
   "Online multiplayer"
  ],
  "metascore": 79,
  "platforms": "Xbox, PlayStation, Switch, PC",
  "summary": "A free-to-play 5v5 hero shooter where teams fight over objectives with heroes who each have unique abilities.",
  "verdict": "Colorful, chaotic, and very team-dependent. Great when your squad is on the same page.",
  "tips": [
   "Try heroes from all three roles: Tank, Damage, and Support.",
   "Watch the kill cam to learn how you got taken out.",
   "Stick with your team. Fighting alone usually means losing."
  ],
  "reviews": [
   {
    "outlet": "God is a Geek",
    "score": 95,
    "quote": "Overwatch 2 plays brilliantly.",
    "url": "https://www.godisageek.com/reviews/overwatch-2-review/",
    "direct": true
   },
   {
    "outlet": "Game Informer",
    "score": 90,
    "quote": "…through various clever tweaks, it’s a well-rounded evolution of the experience…",
    "url": "https://www.metacritic.com/game/overwatch/critic-reviews/",
    "direct": false
   },
   {
    "outlet": "Windows Central",
    "score": 90,
    "quote": "…the foundational changes Blizzard's hero shooter needed in order to return to its former glory.",
    "url": "https://www.windowscentral.com/gaming/overwatch-2",
    "direct": true
   }
  ],
  "mc": "https://www.metacritic.com/game/overwatch/critic-reviews/"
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
    "url": "https://www.gamesradar.com/destiny-2-review/",
    "direct": true
   },
   {
    "outlet": "Telegraph",
    "score": 100,
    "quote": "Destiny 2 is more accomplished, more rewarding and more fun than its predecessor…",
    "url": "https://www.telegraph.co.uk/gaming/reviews/destiny-2-review-accomplished-rewarding-fun/",
    "direct": true
   },
   {
    "outlet": "Gaming Age",
    "score": 100,
    "quote": "…Destiny 2 takes everything you loved about the original and cranked it up to 11.",
    "url": "https://www.metacritic.com/game/destiny-2/critic-reviews/",
    "direct": false
   }
  ],
  "platforms": "Xbox, PlayStation, PC",
  "mc": "https://www.metacritic.com/game/destiny-2/critic-reviews/"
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
    "url": "https://www.pushsquare.com/reviews/ps4/final_fantasy_xiv_online_a_realm_reborn",
    "direct": true
   },
   {
    "outlet": "Vandal",
    "score": 95,
    "quote": "Final Fantasy XIV: A Realm Reborn is an outstanding game…",
    "url": "https://www.metacritic.com/game/final-fantasy-xiv-online-a-realm-reborn/critic-reviews/",
    "direct": false
   },
   {
    "outlet": "LaPS4",
    "score": 95,
    "quote": "The best console mmorpg arrives to PS4 as the most successful version.",
    "url": "https://www.metacritic.com/game/final-fantasy-xiv-online-a-realm-reborn/critic-reviews/",
    "direct": false
   }
  ],
  "platforms": "Xbox, PlayStation, PC",
  "mc": "https://www.metacritic.com/game/final-fantasy-xiv-online-a-realm-reborn/critic-reviews/"
 },
 {
  "genre": "mmo",
  "rank": 3,
  "title": "Old School RuneScape",
  "studio": "Jagex",
  "year": 2013,
  "yt": "smkA5veKRe4",
  "modes": [
   "Co-op",
   "Online multiplayer"
  ],
  "metascore": 87,
  "platforms": "PC, mobile",
  "summary": "The classic 2007 version of RuneScape, kept alive and updated by player votes, with 23 skills to train.",
  "verdict": "Simple graphics, endless depth. Few games are this rewarding to grind.",
  "tips": [
   "Do quests early. They unlock areas and give big skill boosts.",
   "Train a few skills at a time instead of all 23 at once.",
   "Use the official wiki constantly. Even veterans do."
  ],
  "reviews": [
   {
    "outlet": "TouchArcade",
    "score": 100,
    "quote": "Old School RuneScape is like a whole king-sized Las Vegas buffet.",
    "url": "https://toucharcade.com/2018/10/30/old-school-runescape-review-this-is-the-real-deal/",
    "direct": true
   },
   {
    "outlet": "Pocket Gamer UK",
    "score": 90,
    "quote": "One of the best MMOs comes to mobile…",
    "url": "https://www.pocketgamer.com/articles/079202/old-school-runescape-mobile-review/",
    "direct": true
   },
   {
    "outlet": "Metro GameCentral",
    "score": 80,
    "quote": "…a game that is still in a class of its own.",
    "url": "https://metro.co.uk/2018/11/07/best-new-mobile-games-on-ios-and-android-november-2018-round-up-8112262/",
    "direct": true
   }
  ],
  "mc": "https://www.metacritic.com/game/old-school-runescape/critic-reviews/"
 },
 {
  "genre": "mmo",
  "rank": 4,
  "title": "World of Warcraft",
  "studio": "Blizzard Entertainment",
  "year": 2004,
  "yt": "o03STclgxSc",
  "modes": [
   "Co-op",
   "Online multiplayer"
  ],
  "metascore": 93,
  "platforms": "PC",
  "summary": "The legendary fantasy MMO set in Azeroth, still growing with new expansions two decades later.",
  "verdict": "The MMO that defined the genre, and still one of the best.",
  "tips": [
   "Pick a server with friends, or join a guild early for help.",
   "Use Dungeon Finder to group up and learn your class's role.",
   "Try a class from each role before choosing your main."
  ],
  "reviews": [
   {
    "outlet": "GameSpy",
    "score": 100,
    "quote": "It takes the essence of the MMO experience…",
    "url": "https://www.metacritic.com/game/world-of-warcraft/critic-reviews/",
    "direct": false
   },
   {
    "outlet": "G4 TV",
    "score": 100,
    "quote": "This is the best example of what a massively multiplayer online game can offer…",
    "url": "https://www.metacritic.com/game/world-of-warcraft/critic-reviews/",
    "direct": false
   },
   {
    "outlet": "Detroit Free Press",
    "score": 100,
    "quote": "Addictive from the moment you begin…",
    "url": "https://www.metacritic.com/game/world-of-warcraft/critic-reviews/",
    "direct": false
   }
  ],
  "mc": "https://www.metacritic.com/game/world-of-warcraft/critic-reviews/"
 },
 {
  "genre": "mmo",
  "rank": 5,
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
    "url": "https://www.metacritic.com/game/the-elder-scrolls-online/critic-reviews/",
    "direct": false
   },
   {
    "outlet": "Hooked Gamers",
    "score": 90,
    "quote": "…something fresh in a familiar setting… you are in for a feast.",
    "url": "https://www.metacritic.com/game/the-elder-scrolls-online/critic-reviews/",
    "direct": false
   },
   {
    "outlet": "Cheat Code Central",
    "score": 90,
    "quote": "…it genuinely feels like its single-player predecessors…",
    "url": "https://www.metacritic.com/game/the-elder-scrolls-online/critic-reviews/",
    "direct": false
   }
  ],
  "platforms": "Xbox, PlayStation, PC",
  "mc": "https://www.metacritic.com/game/the-elder-scrolls-online/critic-reviews/"
 },
 {
  "genre": "fighting",
  "rank": 1,
  "title": "Super Smash Bros. Ultimate",
  "studio": "Bandai Namco & Sora Ltd.",
  "year": 2018,
  "yt": "EXnbMp1yr1k",
  "modes": [
   "Single-player",
   "Co-op",
   "Online multiplayer"
  ],
  "metascore": 93,
  "platforms": "Nintendo Switch",
  "summary": "Every fighter in Smash history in one game: knock opponents off the stage in chaotic battles for up to eight players.",
  "verdict": "The ultimate party fighter. Everyone is here, and it has never played better.",
  "tips": [
   "Start with Mario or Kirby. They're easy to learn.",
   "Recover with your up special when you get knocked off the stage.",
   "Turn items off in practice to learn your character's moves."
  ],
  "reviews": [
   {
    "outlet": "God is a Geek",
    "score": 100,
    "quote": "Smash Bros. is back and has never been better.",
    "url": "https://www.godisageek.com/reviews/super-smash-bros-ultimate-review/",
    "direct": true
   },
   {
    "outlet": "Twinfinite",
    "score": 100,
    "quote": "Every aspect of the game feels fine-tuned and thought out…",
    "url": "https://twinfinite.net/2018/12/super-smash-bros-ultimate-review",
    "direct": true
   },
   {
    "outlet": "Nintendo Life",
    "score": 100,
    "quote": "…every single fighter from the series is present (even Pichu)…",
    "url": "https://www.nintendolife.com/reviews/nintendo-switch/super_smash_bros_ultimate",
    "direct": true
   }
  ],
  "mc": "https://www.metacritic.com/game/super-smash-bros-ultimate/critic-reviews/"
 },
 {
  "genre": "fighting",
  "rank": 2,
  "title": "Tekken 8",
  "studio": "Bandai Namco",
  "year": 2024,
  "yt": "_MM4clV2qjE",
  "modes": [
   "Single-player",
   "Online multiplayer"
  ],
  "metascore": 90,
  "platforms": "Xbox, PlayStation, PC",
  "summary": "The King of Iron Fist Tournament returns with a new Heat system that rewards aggressive play.",
  "verdict": "The best Tekken yet. Aggressive, flashy, and packed with content.",
  "tips": [
   "Use Arcade Quest to learn the basics in a fun story mode.",
   "Learn one character's key moves before trying others.",
   "Use the Heat system to turn defense into offense."
  ],
  "reviews": [
   {
    "outlet": "GamesRadar+",
    "score": 100,
    "quote": "The best Tekken to date…",
    "url": "https://www.gamesradar.com/tekken-8-review/",
    "direct": true
   },
   {
    "outlet": "VGC",
    "score": 100,
    "quote": "Tekken 8 is a sensational sequel.",
    "url": "https://www.videogameschronicle.com/review/tekken-8/",
    "direct": true
   },
   {
    "outlet": "Shacknews",
    "score": 100,
    "quote": "…this is a ridiculously fun game to learn.",
    "url": "https://www.shacknews.com/article/138396/tekken-8-review-score",
    "direct": true
   }
  ],
  "mc": "https://www.metacritic.com/game/tekken-8/critic-reviews/"
 },
 {
  "genre": "fighting",
  "rank": 3,
  "title": "Street Fighter 6",
  "studio": "Capcom",
  "year": 2023,
  "yt": "4EnsDg6DCTE",
  "modes": [
   "Single-player",
   "Online multiplayer"
  ],
  "metascore": 92,
  "platforms": "Xbox, PlayStation, PC",
  "summary": "The legendary fighting series returns with an open-world story mode and modern controls for new players.",
  "verdict": "The best fighting game package ever made, for beginners and pros alike.",
  "tips": [
   "Try Modern controls if you're new. Special moves are one button.",
   "Play World Tour mode to learn the game through a story.",
   "Use the Drive Gauge carefully. Running out leaves you vulnerable."
  ],
  "reviews": [
   {
    "outlet": "God is a Geek",
    "score": 100,
    "quote": "Street Fighter 6 is without question the best fighting game package I have ever played…",
    "url": "https://www.godisageek.com/reviews/street-fighter-6-review/",
    "direct": true
   },
   {
    "outlet": "Twinfinite",
    "score": 100,
    "quote": "Street Fighter 6 is about as close as the series has been to ideal…",
    "url": "https://twinfinite.net/reviews/street-fighter-6-review/",
    "direct": true
   },
   {
    "outlet": "VGC",
    "score": 100,
    "quote": "…Capcom is putting its best foot forward.",
    "url": "https://www.videogameschronicle.com/review/street-fighter-6/",
    "direct": true
   }
  ],
  "mc": "https://www.metacritic.com/game/street-fighter-6/critic-reviews/"
 },
 {
  "genre": "fighting",
  "rank": 4,
  "title": "Mortal Kombat 11",
  "studio": "NetherRealm Studios",
  "year": 2019,
  "yt": "UoTams2yc0s",
  "modes": [
   "Single-player",
   "Online multiplayer"
  ],
  "metascore": 82,
  "platforms": "Xbox, PlayStation, Switch, PC",
  "summary": "Brutal one-on-one fights, a time-bending cinematic story, and the series' famous Fatalities.",
  "verdict": "The best story mode in any fighting game, and the bloodiest fun.",
  "tips": [
   "Play the story mode first. It's one of the best in the genre.",
   "Learn your character's Fatal Blow for comebacks.",
   "Use the excellent tutorials. They teach real fighting game skills."
  ],
  "reviews": [
   {
    "outlet": "New York Daily News",
    "score": 100,
    "quote": "One of the best fighting games we’ve seen in years.",
    "url": "https://www.nydailynews.com/entertainment/ny-mortal-kombat-11-20190430-4k7z6cnyynehtp7kw36ga5mgem-story.html",
    "direct": true
   },
   {
    "outlet": "CGMagazine",
    "score": 95,
    "quote": "…a stunning example of how much value and content developers can pack…",
    "url": "https://www.cgmagonline.com/reviews/mortal-kombat-11-ps4-review/",
    "direct": true
   },
   {
    "outlet": "PlayStation Universe",
    "score": 95,
    "quote": "…the best the series has ever looked, sounded and most importantly, played.",
    "url": "https://www.psu.com/reviews/mortal-kombat-11-review/",
    "direct": true
   }
  ],
  "mc": "https://www.metacritic.com/game/mortal-kombat-11/critic-reviews/"
 },
 {
  "genre": "fighting",
  "rank": 5,
  "title": "Dragon Ball FighterZ",
  "studio": "Arc System Works",
  "year": 2018,
  "yt": "BnyUyug0li8",
  "modes": [
   "Single-player",
   "Online multiplayer"
  ],
  "metascore": 87,
  "platforms": "Xbox, PlayStation, Switch, PC",
  "summary": "A fast 3v3 tag-team fighter that looks exactly like the Dragon Ball anime.",
  "verdict": "The best Dragon Ball game ever made, and a great fighter for any fan.",
  "tips": [
   "Use auto-combos (mash light attack) while you learn.",
   "Build a team of three you enjoy. You can tag between them.",
   "Super Dash toward opponents to close the distance fast."
  ],
  "reviews": [
   {
    "outlet": "Game Informer",
    "score": 93,
    "quote": "Dragon Ball FighterZ seamlessly blends accessibility and complexity…",
    "url": "https://www.metacritic.com/game/dragon-ball-fighterz/critic-reviews/",
    "direct": false
   },
   {
    "outlet": "Push Square",
    "score": 90,
    "quote": "…Dragon Ball FighterZ is a masterful video game adaptation.",
    "url": "https://www.pushsquare.com/reviews/ps4/dragon_ball_fighterz",
    "direct": true
   },
   {
    "outlet": "EGM",
    "score": 90,
    "quote": "…a modern approach through the means of fast-paced action.",
    "url": "https://www.metacritic.com/game/dragon-ball-fighterz/critic-reviews/",
    "direct": false
   }
  ],
  "mc": "https://www.metacritic.com/game/dragon-ball-fighterz/critic-reviews/"
 },
 {
  "genre": "story",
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
    "url": "https://www.ign.com/articles/2018/10/24/red-dead-redemption-2-review",
    "direct": true
   },
   {
    "outlet": "EGM",
    "score": 100,
    "quote": "This is one of the most gorgeous, seamless, rootinest, tootinest games ever made…",
    "url": "https://www.metacritic.com/game/red-dead-redemption-2/critic-reviews/",
    "direct": false
   },
   {
    "outlet": "DualShockers",
    "score": 100,
    "quote": "…Rockstar’s deepest, most immersive experience yet.",
    "url": "https://www.metacritic.com/game/red-dead-redemption-2/critic-reviews/",
    "direct": false
   }
  ],
  "platforms": "Xbox, PlayStation, PC",
  "mc": "https://www.metacritic.com/game/red-dead-redemption-2/critic-reviews/"
 },
 {
  "genre": "story",
  "rank": 2,
  "title": "The Last of Us",
  "studio": "Naughty Dog",
  "year": 2013,
  "yt": "W01L70IGBgE",
  "modes": [
   "Single-player",
   "Online multiplayer"
  ],
  "metascore": 95,
  "platforms": "PlayStation, PC",
  "summary": "Joel and Ellie travel across a ruined America in one of gaming's most celebrated stories.",
  "verdict": "A masterpiece of storytelling. The ending stays with you for years.",
  "tips": [
   "Craft shivs and medkits whenever you can. Supplies are scarce.",
   "Use Listen Mode to track enemies through walls.",
   "Sneak past fights when you can. Ammo is precious."
  ],
  "reviews": [
   {
    "outlet": "IGN",
    "score": 100,
    "quote": "Its unrivaled presentation in particular sets the bar even higher…",
    "url": "https://www.ign.com/articles/2013/06/05/the-last-of-us-review",
    "direct": true
   },
   {
    "outlet": "Destructoid",
    "score": 100,
    "quote": "…Naughty Dog's new best creation is complete…",
    "url": "https://www.metacritic.com/game/the-last-of-us/critic-reviews/",
    "direct": false
   },
   {
    "outlet": "Giant Bomb",
    "score": 100,
    "quote": "The Last of Us is not simply Uncharted with zombies…",
    "url": "https://www.metacritic.com/game/the-last-of-us/critic-reviews/",
    "direct": false
   }
  ],
  "mc": "https://www.metacritic.com/game/the-last-of-us/critic-reviews/"
 },
 {
  "genre": "story",
  "rank": 3,
  "title": "God of War",
  "studio": "Santa Monica Studio",
  "year": 2018,
  "yt": "K0u_kAWLJOA",
  "modes": [
   "Single-player"
  ],
  "metascore": 94,
  "platforms": "PlayStation, PC",
  "summary": "Kratos and his son Atreus journey through the realms of Norse mythology in a story about fatherhood.",
  "verdict": "A total reinvention of the series, and one of the best games ever made.",
  "tips": [
   "Recall your axe after throwing it. It hits enemies on the way back.",
   "Upgrade your armor at Brok and Sindri's shops.",
   "Explore the Lake of Nine between missions for big rewards."
  ],
  "reviews": [
   {
    "outlet": "IGN",
    "score": 100,
    "quote": "I expected great action from God of War, and it delivers that handily.",
    "url": "https://www.ign.com/articles/2018/04/12/god-of-war-review",
    "direct": true
   },
   {
    "outlet": "Push Square",
    "score": 100,
    "quote": "God of War is a special game.",
    "url": "https://www.pushsquare.com/reviews/ps4/god_of_war",
    "direct": true
   },
   {
    "outlet": "God is a Geek",
    "score": 100,
    "quote": "One of the best games on PS4… A masterpiece.",
    "url": "https://www.godisageek.com/reviews/god-of-war-review/",
    "direct": true
   }
  ],
  "mc": "https://www.metacritic.com/game/god-of-war/critic-reviews/"
 },
 {
  "genre": "story",
  "rank": 4,
  "title": "Detroit: Become Human",
  "studio": "Quantic Dream",
  "year": 2018,
  "yt": "8a-EObAhYrg",
  "modes": [
   "Single-player"
  ],
  "metascore": 78,
  "platforms": "PlayStation, PC",
  "summary": "Three androids in near-future Detroit make choices that branch the story in dramatically different ways.",
  "verdict": "Your choices really matter. Play it twice and see a completely different story.",
  "tips": [
   "Don't reload after a bad choice. Living with it is the point.",
   "Check the flowchart after each chapter to see other paths.",
   "Investigate every scene fully before making a decision."
  ],
  "reviews": [
   {
    "outlet": "Post Arcade (National Post)",
    "score": 95,
    "quote": "…perhaps his most fully formed and satisfying story yet…",
    "url": "https://www.metacritic.com/game/detroit-become-human/critic-reviews/",
    "direct": false
   },
   {
    "outlet": "PlaySense",
    "score": 95,
    "quote": "…it all comes together in one fantastic package.",
    "url": "https://www.metacritic.com/game/detroit-become-human/critic-reviews/",
    "direct": false
   },
   {
    "outlet": "Areajugones",
    "score": 95,
    "quote": "Quantic Dream surpasses everything it has done before with Detroit: Become Human.",
    "url": "https://www.metacritic.com/game/detroit-become-human/critic-reviews/",
    "direct": false
   }
  ],
  "mc": "https://www.metacritic.com/game/detroit-become-human/critic-reviews/"
 },
 {
  "genre": "story",
  "rank": 5,
  "title": "Uncharted 4: A Thief's End",
  "studio": "Naughty Dog",
  "year": 2016,
  "yt": "hh5HV4iic1Y",
  "modes": [
   "Single-player",
   "Online multiplayer"
  ],
  "metascore": 93,
  "platforms": "PlayStation, PC",
  "summary": "Treasure hunter Nathan Drake comes out of retirement for one last adventure with his long-lost brother.",
  "verdict": "A perfect ending to the series, with jaw-dropping action set pieces.",
  "tips": [
   "Use the grappling hook to swing across gaps and into fights.",
   "Look for hidden treasures. They're marked by a little sparkle.",
   "Use stealth in tall grass to thin out enemies first."
  ],
  "reviews": [
   {
    "outlet": "GameSpot",
    "score": 100,
    "quote": "…Uncharted 4 is something to aspire to.",
    "url": "https://www.gamespot.com/reviews/uncharted-4-a-thiefs-end-review/1900-6416423/",
    "direct": true
   },
   {
    "outlet": "Push Square",
    "score": 100,
    "quote": "A fitting end for one of PlayStation's most famous franchises…",
    "url": "https://www.pushsquare.com/reviews/ps4/uncharted_4_a_thiefs_end",
    "direct": true
   },
   {
    "outlet": "God is a Geek",
    "score": 100,
    "quote": "…a new high bar has been set in Uncharted 4.",
    "url": "https://www.godisageek.com/reviews/uncharted-4-a-thiefs-end-review/",
    "direct": true
   }
  ],
  "mc": "https://www.metacritic.com/game/uncharted-4-a-thiefs-end/critic-reviews/"
 },
 {
  "genre": "openworld",
  "rank": 1,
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
    "url": "https://www.metacritic.com/game/elden-ring/critic-reviews/",
    "direct": false
   },
   {
    "outlet": "GamesBeat",
    "score": 100,
    "quote": "I'm joyfully exploring every inch of the land and delighting in my discoveries…",
    "url": "https://venturebeat.com/2022/02/23/elden-ring-is-a-brilliant-monument-to-fromsoftwares-legacy/",
    "direct": true
   },
   {
    "outlet": "Cultured Vultures",
    "score": 100,
    "quote": "…Elden Ring is the ultimate dark fantasy odyssey.",
    "url": "https://culturedvultures.com/elden-ring-ps5-review/",
    "direct": true
   }
  ],
  "platforms": "Xbox, PlayStation, PC",
  "mc": "https://www.metacritic.com/game/elden-ring/critic-reviews/"
 },
 {
  "genre": "openworld",
  "rank": 2,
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
    "url": "https://www.eurogamer.net/articles/2011-11-18-minecraft-review",
    "direct": true
   },
   {
    "outlet": "PC Gamer",
    "score": 96,
    "quote": "Intuitively interesting and contagiously fun, with an unparalleled scope for creativity…",
    "url": "https://www.pcgamer.com/review/minecraft-review/",
    "direct": true
   },
   {
    "outlet": "Telegraph",
    "score": 100,
    "quote": "Minecraft is by far one of the most fascinating and progressive games ever made…",
    "url": "https://www.metacritic.com/game/minecraft/critic-reviews/",
    "direct": false
   }
  ],
  "platforms": "Xbox, PlayStation, Switch, PC, mobile",
  "mc": "https://www.metacritic.com/game/minecraft/critic-reviews/"
 },
 {
  "genre": "openworld",
  "rank": 3,
  "title": "Terraria",
  "studio": "Re-Logic",
  "year": 2011,
  "yt": "w7uOhFTrrq0",
  "modes": [
   "Single-player",
   "Co-op",
   "Online multiplayer"
  ],
  "metascore": 81,
  "platforms": "Xbox, PlayStation, Switch, PC, mobile",
  "summary": "A 2D sandbox adventure: dig, build, craft, and fight bosses in a world full of secrets.",
  "verdict": "Hundreds of hours of digging, building, and boss fights. Even better with friends.",
  "tips": [
   "Build a house early. It attracts NPCs who sell useful items.",
   "Talk to the Guide when you don't know what to craft next.",
   "Don't fight bosses until you have good armor and a strong weapon."
  ],
  "reviews": [
   {
    "outlet": "IGN",
    "score": 90,
    "quote": "…an absurdly expansive crafting system, a broad scope of monsters to battle…",
    "url": "https://www.ign.com/articles/2013/04/04/terraria-360ps3-review",
    "direct": true
   },
   {
    "outlet": "Eurogamer",
    "score": 90,
    "quote": "…the basic rhythm of this astonishing piece of work remains the same.",
    "url": "https://www.eurogamer.net/articles/2013-03-27-terraria-review",
    "direct": true
   },
   {
    "outlet": "Hardcore Gamer",
    "score": 90,
    "quote": "Terraria was utterly fantastic on PC, and has made a near-perfect jump to console.",
    "url": "https://www.hardcoregamer.com/2013/04/09/review-terraria-xbox-360/",
    "direct": true
   }
  ],
  "mc": "https://www.metacritic.com/game/terraria/critic-reviews/"
 },
 {
  "genre": "openworld",
  "rank": 4,
  "title": "Grand Theft Auto IV",
  "studio": "Rockstar North",
  "year": 2008,
  "yt": "M80K51DosFo",
  "modes": [
   "Single-player",
   "Online multiplayer"
  ],
  "metascore": 98,
  "platforms": "Xbox, PlayStation, PC",
  "summary": "Niko Bellic arrives in Liberty City chasing the American Dream and finds a life of crime instead.",
  "verdict": "One of the highest-rated games ever, with Rockstar's most grounded story.",
  "tips": [
   "Answer your friends' calls. Hanging out unlocks useful bonuses.",
   "Use cover in gunfights. It's much harder than later GTA games.",
   "Take a cab with waypoints to skip long drives."
  ],
  "reviews": [
   {
    "outlet": "IGN",
    "score": 100,
    "quote": "…Grand Theft Auto IV is one of the best games we've ever seen…",
    "url": "https://www.metacritic.com/game/grand-theft-auto-iv/critic-reviews/",
    "direct": false
   },
   {
    "outlet": "Eurogamer",
    "score": 100,
    "quote": "…everything you do in Liberty City would be good enough to drive its own game…",
    "url": "https://www.metacritic.com/game/grand-theft-auto-iv/critic-reviews/",
    "direct": false
   },
   {
    "outlet": "Game Informer",
    "score": 100,
    "quote": "I now know how film critics felt after screening \"The Godfather.\"",
    "url": "https://www.metacritic.com/game/grand-theft-auto-iv/critic-reviews/",
    "direct": false
   }
  ],
  "mc": "https://www.metacritic.com/game/grand-theft-auto-iv/critic-reviews/"
 },
 {
  "genre": "openworld",
  "rank": 5,
  "title": "The Legend of Zelda: Tears of the Kingdom",
  "studio": "Nintendo",
  "year": 2023,
  "yt": "uHGShqcAHlQ",
  "modes": [
   "Single-player"
  ],
  "metascore": 96,
  "platforms": "Nintendo Switch",
  "summary": "Link explores Hyrule's skies, land, and depths, building machines with powers that let you create almost anything.",
  "verdict": "Endless creativity. Build a car, a plane, or a tank. The game lets you.",
  "tips": [
   "Experiment with Ultrahand. Almost anything can be stuck together.",
   "Find Lightroots in the Depths to light up the map.",
   "Use Recall on falling rocks to ride them back up to the sky."
  ],
  "reviews": [
   {
    "outlet": "GameSpot",
    "score": 100,
    "quote": "Zelda: Tears of the Kingdom is a canvas for your own creativity…",
    "url": "https://www.gamespot.com/reviews/the-legend-of-zelda-tears-of-the-kingdom-review/1900-6418063/",
    "direct": true
   },
   {
    "outlet": "Destructoid",
    "score": 100,
    "quote": "…had the ability to create my own path.",
    "url": "https://www.metacritic.com/game/the-legend-of-zelda-tears-of-the-kingdom/critic-reviews/",
    "direct": false
   },
   {
    "outlet": "CGMagazine",
    "score": 100,
    "quote": "…easily the greatest open world game ever made…",
    "url": "https://www.cgmagonline.com/review/game/legend-of-zelda-tears-of-the-kingdom/",
    "direct": true
   }
  ],
  "mc": "https://www.metacritic.com/game/the-legend-of-zelda-tears-of-the-kingdom/critic-reviews/"
 },
 {
  "genre": "rpg",
  "rank": 1,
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
    "url": "https://www.eurogamer.net/articles/2011-11-10-the-elder-scrolls-5-skyrim-review",
    "direct": true
   },
   {
    "outlet": "Destructoid",
    "score": 100,
    "quote": "The Elder Scrolls V: Skyrim is every single reason to love a Western role-playing game…",
    "url": "https://www.metacritic.com/game/the-elder-scrolls-v-skyrim/critic-reviews/",
    "direct": false
   },
   {
    "outlet": "Giant Bomb",
    "score": 100,
    "quote": "No other game I know of operates with this many moving parts…",
    "url": "https://www.metacritic.com/game/the-elder-scrolls-v-skyrim/critic-reviews/",
    "direct": false
   }
  ],
  "platforms": "Xbox, PlayStation, Switch, PC",
  "mc": "https://www.metacritic.com/game/the-elder-scrolls-v-skyrim/critic-reviews/"
 },
 {
  "genre": "rpg",
  "rank": 2,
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
    "url": "https://www.gamespot.com/reviews/the-witcher-3-wild-hunt-review/1900-6416135/",
    "direct": true
   },
   {
    "outlet": "Push Square",
    "score": 100,
    "quote": "Its shockingly cohesive world is as beautiful as it is demanding…",
    "url": "https://www.pushsquare.com/reviews/ps4/witcher_3_wild_hunt",
    "direct": true
   },
   {
    "outlet": "Hardcore Gamer",
    "score": 100,
    "quote": "The Witcher 3: Wild Hunt is equal parts daunting, accessible, beautiful and hideous…",
    "url": "https://www.hardcoregamer.com/2015/05/23/review-the-witcher-3-wild-hunt/150140/",
    "direct": true
   }
  ],
  "platforms": "Xbox, PlayStation, Switch, PC",
  "mc": "https://www.metacritic.com/game/the-witcher-3-wild-hunt/critic-reviews/"
 },
 {
  "genre": "rpg",
  "rank": 3,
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
    "url": "https://www.gamesradar.com/baldurs-gate-3-review/",
    "direct": true
   },
   {
    "outlet": "Destructoid",
    "score": 100,
    "quote": "Larian Studios has made something truly incredible…",
    "url": "https://www.metacritic.com/game/baldurs-gate-3/critic-reviews/",
    "direct": false
   },
   {
    "outlet": "Attack of the Fanboy",
    "score": 100,
    "quote": "I absolutely love Baldur’s Gate 3; the more progress I make, the more hooked…",
    "url": "https://attackofthefanboy.com/reviews/baldurs-gate-3-review/",
    "direct": true
   }
  ],
  "platforms": "Xbox, PlayStation, PC",
  "mc": "https://www.metacritic.com/game/baldurs-gate-3/critic-reviews/"
 },
 {
  "genre": "rpg",
  "rank": 4,
  "title": "Fallout 4",
  "studio": "Bethesda Game Studios",
  "year": 2015,
  "yt": "X5aJfebzkrM",
  "modes": [
   "Single-player"
  ],
  "metascore": 87,
  "platforms": "Xbox, PlayStation, PC",
  "summary": "Emerge from a vault into post-nuclear Boston to find your missing son.",
  "verdict": "Exploring the wasteland and building settlements is addictive.",
  "tips": [
   "Put points into Charisma early if you want better companions and deals.",
   "Pick up junk. It breaks down into materials for crafting.",
   "Use V.A.T.S. to slow time and aim at enemies' weak spots."
  ],
  "reviews": [
   {
    "outlet": "IGN",
    "score": 95,
    "quote": "…an adventure I’ll definitely replay and revisit.",
    "url": "https://www.ign.com/articles/2015/11/09/fallout-4-review",
    "direct": true
   },
   {
    "outlet": "GamesRadar+",
    "score": 100,
    "quote": "A huge game that's anything you want it to be.",
    "url": "https://www.gamesradar.com/fallout-4-review/",
    "direct": true
   },
   {
    "outlet": "Telegraph",
    "score": 100,
    "quote": "…it will simultaneously meet your expectations and exceed them in others.",
    "url": "https://www.telegraph.co.uk/gaming/what-to-play/fallout-4-review/",
    "direct": true
   }
  ],
  "mc": "https://www.metacritic.com/game/fallout-4/critic-reviews/"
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
    "url": "https://www.windowscentral.com/cyberpunk-2077-review",
    "direct": true
   },
   {
    "outlet": "GamesRadar+",
    "score": 100,
    "quote": "What Cyberpunk 2077 lacks in campaign length, it makes up for with breadth and soul…",
    "url": "https://www.gamesradar.com/cyberpunk-2077-review",
    "direct": true
   },
   {
    "outlet": "VGC",
    "score": 100,
    "quote": "An immersive and stunningly crafted RPG…",
    "url": "https://www.videogameschronicle.com/reviews/cyberpunk-2077/",
    "direct": true
   }
  ],
  "platforms": "Xbox, PlayStation, PC",
  "mc": "https://www.metacritic.com/game/cyberpunk-2077/critic-reviews/"
 }
];
