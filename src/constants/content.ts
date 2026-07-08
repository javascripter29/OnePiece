import type { Arc, Character, Island } from "../types";

export const arcImages: Record<string, string> = {
  "romance-dawn": "Romance_Dawn.webp",
  "orange-town": "Orange_Town.webp",
  "syrup-village": "Syrup_Village.webp",
  baratie: "Baratie.webp",
  "arlong-park": "Arlong_Park.webp",
  loguetown: "Logue_Town.webp",
  "reverse-mountain": "Reverse_Mountain.webp",
  "whisky-peak": "Whisky_Peak.webp",
  "little-garden": "Little_Garden.webp",
  "drum-island": "Drum_Island.webp",
  arabasta: "Alabasta.webp",
  jaya: "Jaya.webp",
  skypiea: "Skypiea.webp",
  "long-ring": "Long_Ring_Long_Land.webp",
  "water-7": "Water7.webp",
  "enies-lobby": "Enies_Lobby.webp",
  "post-enies": "Post-Enies_Lobby.webp",
  "thriller-bark": "Thriller_Bark.webp",
  sabaody: "Sabaody_Archipelago.webp",
  "amazon-lily": "Amazon_Lily.webp",
  "impel-down": "Impel_Down.webp",
  marineford: "Marineford.webp",
  "post-war": "Post-War.webp",
  "return-sabaody": "Return_to_Sabaody.webp",
  "fishman-island": "Fish-Man_Island.webp",
  "punk-hazard": "Punk_Hazard.webp",
  dressrosa: "Dressrosa.webp",
  zou: "Zou.webp",
  "whole-cake": "Whole_Cake.webp",
  levely: "Levely.webp",
  wano: "Wano_Country.webp",
  egghead: "Egghead.webp",
  elbaf: "Elbaph.webp"
};


export const crewImages: Record<string, string> = {
  luffy: "Monkey_D_Luffy.webp",
  zoro: "Roronoa_Zoro.webp",
  nami: "Nami.webp",
  usopp: "Usopp.webp",
  sanji: "Sanji.webp",
  chopper: "Chopper.webp",
  robin: "Nico_Robin.webp",
  franky: "Franky.webp",
  brook: "Brook.webp",
  jinbe: "Jinbe.webp"
};


export const islandImages: Record<string, string> = {
  "Dawn Island": "Dawn_Island.webp",
  "Shells Town": "Shells_Town_Island.webp",
  "Orange Town": "Orange_Town_Island.webp",
  "Syrup Village": "Syrup_Village_Island.webp",
  Baratie: "Barattie_Island.webp",
  "Cocoyasi Village": "Cocoyasi_Village_Island.jpg",
  Loguetown: "Loguetown_Island.webp",
  "Reverse Mountain": "Reverse_Mountain_Island.webp",
  "Whisky Peak": "Whiskey_Peak_Island.webp",
  "Little Garden": "Little_Garden_Island.webp",
  "Drum Island": "Drum_Island_Island.webp",
  Arabasta: "Alabasta_Island.webp",
  Jaya: "Jaya_Island.webp",
  Skypiea: "Skypiea_Island.webp",
  "Long Ring Long Land": "Long_Ring_Long_Land_Island.webp",
  "Water 7": "Water_7_Island.webp",
  "Enies Lobby": "Enies_Lobby_Island.webp",
  "Thriller Bark": "Thriller_Bark_Island.webp",
  "Sabaody Archipelago": "Sabaody_Archipelago_Island.jpg",
  "Fish-Man Island": "Fishman_Island_Island.webp",
  "Punk Hazard": "Punk_Hazard_Island.webp",
  Dressrosa: "Dressrosa_Island.webp",
  Zou: "Zou_Island.webp",
  "Whole Cake Island": "Whole_Cake_Island.webp",
  "Wano Country": "Wano_Country_Island.jpg",
  Onigashima: "Onigashima.webp",
  Egghead: "Egghead_Island.webp",
  Elbaf: "Elbaf_Island.webp"
};


export const arcs: Arc[] = [
  {
    id: "romance-dawn",
    saga: "East Blue",
    title: "Romance Dawn",
    episodes: "Ep. 1-3",
    image: "https://static.wikia.nocookie.net/onepiece/images/c/c1/Romance_Dawn_Logo.png/revision/latest/scale-to-width-down/1200?cb=20211003160454",
    summary: "Luffy leaves home, meets Coby, and begins the pirate age on his own terms.",
    description:
      "The opening arc defines the whole series: freedom, absurd courage, and the refusal to let fear choose your life. Luffy sets sail from the East Blue and the legend starts small, loud, and impossible to ignore."
  },
  {
    id: "orange-town",
    saga: "East Blue",
    title: "Orange Town",
    episodes: "Ep. 4-8",
    image: "https://static.wikia.nocookie.net/onepiece/images/b/bb/Orange_Town_Infobox.png/revision/latest/scale-to-width-down/1200?cb=20130701185900",
    summary: "Buggy turns a quiet town into a circus of cannon fire and pirate ego.",
    description:
      "The crew meets Buggy, one of the series' earliest proofs that One Piece can be clownish and dangerous at the same time. Nami's first alliance with Luffy begins here."
  },
  {
    id: "syrup-village",
    saga: "East Blue",
    title: "Syrup Village",
    episodes: "Ep. 9-18",
    image: "https://static.wikia.nocookie.net/onepiece/images/2/2f/Syrup_Village_Infobox.png/revision/latest?cb=20230211141102",
    summary: "Usopp's lies become courage when Kuro's plan threatens his home.",
    description:
      "A village of stories becomes a battlefield. Usopp joins the crew after proving that bravery is not the absence of fear, but moving anyway."
  },
  {
    id: "baratie",
    saga: "East Blue",
    title: "Baratie",
    episodes: "Ep. 19-30",
    image: "https://static.wikia.nocookie.net/onepiece/images/e/eb/Baratie_Infobox.png/revision/latest?cb=20191105160432",
    summary: "A floating restaurant becomes the place where hunger, pride, and dreams collide.",
    description:
      "Sanji's arc introduces one of One Piece's strongest emotional engines: a dream is sacred because someone believed in it before you did. Mihawk's arrival also widens the world's scale."
  },
  {
    id: "arlong-park",
    saga: "East Blue",
    title: "Arlong Park",
    episodes: "Ep. 31-44",
    image: "https://static.wikia.nocookie.net/onepiece/images/b/b7/Arlong_Park_Infobox.png/revision/latest/scale-to-width-down/1200?cb=20231007004627",
    summary: "Nami asks for help, and the crew becomes a family in motion.",
    description:
      "A defining early arc. Arlong Park turns One Piece from a fun pirate adventure into a story about liberation, chosen family, and a captain who understands exactly when to fight."
  },
  {
    id: "loguetown",
    saga: "East Blue",
    title: "Loguetown",
    episodes: "Ep. 45, 48-53",
    image: "https://static.wikia.nocookie.net/onepiece/images/2/27/Loguetown_Infobox.png/revision/latest/scale-to-width-down/1200?cb=20230607225302",
    summary: "The town of beginning and end sends the crew toward the Grand Line.",
    description:
      "Roger's execution site frames Luffy against the shadow of pirate history. Smoker, Dragon, and the stormy departure make the Grand Line feel like a threshold."
  },
  {
    id: "reverse-mountain",
    saga: "Arabasta",
    title: "Reverse Mountain",
    episodes: "Ep. 62-63",
    image: "https://static.wikia.nocookie.net/onepiece/images/b/bc/Reverse_Mountain_Infobox.png/revision/latest/scale-to-width-down/1200?cb=20240206142250",
    summary: "The Going Merry climbs impossible water and meets Laboon.",
    description:
      "The Grand Line begins with a whale, a promise, and a vertical ocean. It is strange, emotional, and perfectly One Piece."
  },
  {
    id: "whisky-peak",
    saga: "Arabasta",
    title: "Whisky Peak",
    episodes: "Ep. 64-67",
    image: "https://static.wikia.nocookie.net/onepiece/images/6/6c/Whisky_Peak_Infobox.png/revision/latest?cb=20240721131258",
    summary: "A welcoming island hides Baroque Works knives behind its party lights.",
    description:
      "Whisky Peak reveals the conspiracy that will carry the crew toward Arabasta, while Zoro's solo fight turns him into a nightmare for bounty hunters."
  },
  {
    id: "little-garden",
    saga: "Arabasta",
    title: "Little Garden",
    episodes: "Ep. 70-77",
    image: "https://static.wikia.nocookie.net/onepiece/images/9/9d/Little_Garden_Infobox.png/revision/latest/scale-to-width-down/1200?cb=20130824200211",
    summary: "Dinosaurs, giants, honor, and a duel that lasted a century.",
    description:
      "The crew steps onto a prehistoric island and meets Dorry and Brogy, giants whose warrior code echoes far into the Final Saga."
  },
  {
    id: "drum-island",
    saga: "Arabasta",
    title: "Drum Island",
    episodes: "Ep. 78-91",
    image: "https://static.wikia.nocookie.net/onepiece/images/1/15/Drum_Island_Infobox.png/revision/latest/scale-to-width-down/1200?cb=20121118103731",
    summary: "A snow kingdom gives the crew its doctor and one of its softest hearts.",
    description:
      "Chopper's story is tender, tragic, and defiant. Drum Island is about medicine, cruelty, and the kind of dream that can make cherry blossoms bloom in snow."
  },
  {
    id: "arabasta",
    saga: "Arabasta",
    title: "Arabasta",
    episodes: "Ep. 92-130",
    image: "https://static.wikia.nocookie.net/onepiece/images/0/0b/Arabasta_Arc.png/revision/latest/scale-to-width-down/1200?cb=20240206111117",
    summary: "A kingdom at war becomes the crew's first battle against a national tragedy.",
    description:
      "The Straw Hats fight Crocodile and Baroque Works to save Vivi's homeland. Arabasta proves the crew can change the fate of nations."
  },
  {
    id: "jaya",
    saga: "Sky Island",
    title: "Jaya",
    episodes: "Ep. 144-152",
    image: "https://static.wikia.nocookie.net/onepiece/images/b/be/Jaya_After_Knock-Up_Stream.png/revision/latest?cb=20200524095811",
    summary: "Dreams are mocked in Mock Town until Luffy refuses to answer with anything but silence.",
    description:
      "Jaya introduces Blackbeard's strange gravity and sets up Skypiea by asking whether impossible dreams are foolish, or the only dreams worth chasing."
  },
  {
    id: "skypiea",
    saga: "Sky Island",
    title: "Skypiea",
    episodes: "Ep. 153-195",
    image: "https://static.wikia.nocookie.net/onepiece/images/4/44/Skypiea_Infobox.png/revision/latest?cb=20240828012701",
    summary: "The crew reaches the sky and challenges a god with rubber fists.",
    description:
      "A mythic adventure above the clouds. Skypiea blends faith, colonial wounds, ancient history, and one of Luffy's purest acts of liberation."
  },
  {
    id: "long-ring",
    saga: "Water 7",
    title: "Long Ring Long Land",
    episodes: "Ep. 207-219",
    image: "https://static.wikia.nocookie.net/onepiece/images/8/8d/Long_Ring_Long_Land_Infobox.png/revision/latest?cb=20150629200026",
    summary: "The Davy Back Fight turns pirate tradition into a surreal test of crew bonds.",
    description:
      "Often playful, later strangely important, this arc centers on the idea that a crew can be won, stolen, or protected through pirate ritual."
  },
  {
    id: "water-7",
    saga: "Water 7",
    title: "Water 7",
    episodes: "Ep. 229-263",
    image: "https://static.wikia.nocookie.net/onepiece/images/9/93/Water_7_Infobox.png/revision/latest/scale-to-width-down/1200?cb=20160819212754",
    summary: "A city of shipwrights breaks the crew open before it can be rebuilt.",
    description:
      "Water 7 is stylish, painful, and precise. It tests trust, grief, leadership, and what it means to keep sailing when the ship itself is dying."
  },
  {
    id: "enies-lobby",
    saga: "Water 7",
    title: "Enies Lobby",
    episodes: "Ep. 264-312",
    image: "https://static.wikia.nocookie.net/onepiece/images/a/ad/Enies_Lobby_Infobox.png/revision/latest/scale-to-width-down/1200?cb=20220506032308",
    summary: "The crew declares war on the world to save Robin.",
    description:
      "A landmark arc. Robin's will to live, the burning flag, Gear Second, and the Going Merry's farewell make Enies Lobby one of One Piece's emotional peaks."
  },
  {
    id: "post-enies",
    saga: "Water 7",
    title: "Post-Enies Lobby",
    episodes: "Ep. 313-325",
    image: "https://static.wikia.nocookie.net/onepiece/images/6/6b/Post-Enies_Lobby_Arc.png/revision/latest/scale-to-width-down/862?cb=20230404180552",
    summary: "New bounties, old family names, and a new ship carry the crew forward.",
    description:
      "The Thousand Sunny enters the story, Garp reveals lineage-shaking truths, and the world starts reacting to the Straw Hats as a major force."
  },
  {
    id: "thriller-bark",
    saga: "Thriller Bark",
    title: "Thriller Bark",
    episodes: "Ep. 337-381",
    image: "https://static.wikia.nocookie.net/onepiece/images/3/37/Thriller_Bark_Infobox.png/revision/latest/scale-to-width-down/1200?cb=20230118010929",
    summary: "A haunted ship, stolen shadows, and nothing happened.",
    description:
      "Gothic comedy becomes brutal resolve. Brook joins through grief and music, while Zoro's sacrifice turns loyalty into one of the series' most iconic silences."
  },
  {
    id: "sabaody",
    saga: "Summit War",
    title: "Sabaody Archipelago",
    episodes: "Ep. 385-405",
    image: "https://static.wikia.nocookie.net/onepiece/images/c/ca/Sabaody_Archipelago_Infobox.png/revision/latest?cb=20151021143218",
    summary: "The crew reaches the doorstep of the New World and is completely shattered.",
    description:
      "Sabaody introduces the Worst Generation, Celestial Dragon cruelty, and Kuma's devastating separation of the crew."
  },
  {
    id: "amazon-lily",
    saga: "Summit War",
    title: "Amazon Lily",
    episodes: "Ep. 408-421",
    image: "https://static.wikia.nocookie.net/onepiece/images/8/88/Amazon_Lily_Infobox.png/revision/latest?cb=20231222074153",
    summary: "Luffy lands on a warrior island and meets Boa Hancock.",
    description:
      "A solo Luffy arc that reframes strength, vulnerability, and political power through the Kuja and their empress."
  },
  {
    id: "impel-down",
    saga: "Summit War",
    title: "Impel Down",
    episodes: "Ep. 422-425, 430-452",
    image: "https://static.wikia.nocookie.net/onepiece/images/e/e3/Impel_Down_Infobox.png/revision/latest/scale-to-width-down/1200?cb=20240228080446",
    summary: "The world's greatest prison becomes a vertical jailbreak.",
    description:
      "Luffy descends through hell to save Ace, gathering old enemies and unlikely allies in one of the series' fastest, strangest rescue missions."
  },
  {
    id: "marineford",
    saga: "Summit War",
    title: "Marineford",
    episodes: "Ep. 457-489",
    image: "https://static.wikia.nocookie.net/onepiece/images/d/db/G-1_Infobox.png/revision/latest/scale-to-width-down/1200?cb=20130207051044",
    summary: "The summit war changes the world and breaks Luffy's heart.",
    description:
      "Marineford is scale, tragedy, and consequence. The age turns, Whitebeard falls, and Luffy learns the cost of being too weak to protect what matters."
  },
  {
    id: "post-war",
    saga: "Summit War",
    title: "Post-War",
    episodes: "Ep. 490-516",
    image: "https://static.wikia.nocookie.net/onepiece/images/4/4c/Post-War_Arc.png/revision/latest/scale-to-width-down/1010?cb=20240804222941",
    summary: "Luffy remembers what remains and sends the crew a message.",
    description:
      "After grief, the story pauses to rebuild Luffy from the inside. The two-year separation becomes an act of survival."
  },
  {
    id: "return-sabaody",
    saga: "Fish-Man Island",
    title: "Return to Sabaody",
    episodes: "Ep. 517-522",
    image: "https://static.wikia.nocookie.net/onepiece/images/c/c6/Return_to_Sabaody_Arc.png/revision/latest?cb=20210116220828",
    summary: "Two years later, the Straw Hats return sharper, louder, and ready.",
    description:
      "The reunion arc is a release of pressure: every member returns changed, and the crew finally points the Sunny toward the New World."
  },
  {
    id: "fishman-island",
    saga: "Fish-Man Island",
    title: "Fish-Man Island",
    episodes: "Ep. 523-574",
    image: "https://static.wikia.nocookie.net/onepiece/images/7/78/Fish-Man_Island_Infobox.png/revision/latest/scale-to-width-down/1200?cb=20241201020830",
    summary: "A kingdom under the sea carries generations of hatred and hope.",
    description:
      "This arc dives into inherited trauma, racism, prophecy, and the question of whether the future can be chosen differently."
  },
  {
    id: "punk-hazard",
    saga: "Dressrosa",
    title: "Punk Hazard",
    episodes: "Ep. 579-625",
    image: "https://static.wikia.nocookie.net/onepiece/images/3/3a/Punk_Hazard_Infobox.png/revision/latest?cb=20150211161528",
    summary: "Fire and ice split an island where science has gone rotten.",
    description:
      "Punk Hazard starts the long road to Kaido. Caesar, Law, Kin'emon, and the children tie the Straw Hats to a much larger war."
  },
  {
    id: "dressrosa",
    saga: "Dressrosa",
    title: "Dressrosa",
    episodes: "Ep. 629-746",
    image: "https://static.wikia.nocookie.net/onepiece/images/0/06/Dressrosa_Infobox.png/revision/latest?cb=20221116144641",
    summary: "A toy kingdom hides a decade of erased people and Doflamingo's strings.",
    description:
      "Dressrosa is a rebellion disguised as a tournament. It creates the Straw Hat Grand Fleet and destroys a Warlord's empire."
  },
  {
    id: "zou",
    saga: "Whole Cake Island",
    title: "Zou",
    episodes: "Ep. 751-779",
    image: "https://static.wikia.nocookie.net/onepiece/images/7/72/Zou_Infobox.png/revision/latest?cb=20160911164033",
    summary: "An island on an elephant reveals loyalty older than kingdoms.",
    description:
      "Zou is compact and vital: Road Poneglyphs, the Kozuki bond, Raizo's reveal, and the route toward Wano all converge."
  },
  {
    id: "whole-cake",
    saga: "Whole Cake Island",
    title: "Whole Cake Island",
    episodes: "Ep. 783-877",
    image: "https://static.wikia.nocookie.net/onepiece/images/6/61/Whole_Cake_Island_Infobox.png/revision/latest?cb=20181021025602",
    summary: "Sanji's past, Big Mom's empire, and a wedding made of traps.",
    description:
      "A rescue arc with musical horror and family trauma. Whole Cake Island tests Sanji's kindness and Luffy's faith in his cook."
  },
  {
    id: "levely",
    saga: "Levely",
    title: "Levely",
    episodes: "Ep. 878-889",
    image: "https://static.wikia.nocookie.net/onepiece/images/a/a7/Cobra_Yells_at_Wapol.png/revision/latest?cb=20230213184839",
    summary: "World leaders gather while forbidden truths move behind the throne.",
    description:
      "A short political arc that widens the endgame: Imu, the Revolutionary Army, old allies, and the World Government's hidden shape."
  },
  {
    id: "wano",
    saga: "Wano Country",
    title: "Wano Country",
    episodes: "Ep. 890-1085",
    image: "https://static.wikia.nocookie.net/onepiece/images/e/e0/Wano_Country_Present.png/revision/latest/scale-to-width-down/1200?cb=20231110020148",
    summary: "Samurai, emperors, drums of liberation, and a country waiting for dawn.",
    description:
      "Wano is monumental: Oden's legacy, Kaido's tyranny, Gear Five, and the liberation of a closed nation all collide in one massive saga."
  },
  {
    id: "egghead",
    saga: "Final Saga",
    title: "Egghead",
    episodes: "Ep. 1086+",
    image: "https://static.wikia.nocookie.net/onepiece/images/0/07/Egghead_Infobox.png/revision/latest?cb=20250428024126",
    summary: "The future island of Vegapunk turns science into a world-shaking broadcast.",
    description:
      "Egghead launches the Final Saga with technology, forbidden history, the Five Elders, and revelations that change the scale of the world."
  },
  {
    id: "elbaf",
    saga: "Final Saga",
    title: "Elbaf",
    episodes: "Manga ongoing",
    image: "https://static.wikia.nocookie.net/onepiece/images/8/84/Yggdrasil_Infobox.png/revision/latest?cb=20260419161638",
    summary: "The land of giants pulls old promises and ancient history into the present.",
    description:
      "Elbaf is the long-awaited giant homeland, carrying ties to Usopp's dream, Dorry and Brogy, Loki, and the deep past of the world."
  }
];


export const crew: Character[] = [
  {
    id: "luffy",
    name: "Monkey D. Luffy",
    role: "Captain",
    image: "https://static.wikia.nocookie.net/onepiece/images/6/6d/Monkey_D._Luffy_Anime_Post_Timeskip_Infobox.png/revision/latest/scale-to-width-down/573?cb=20260611004637",
    line: "Freedom without compromise.",
    description:
      "Luffy is the captain of the Straw Hat Pirates and the force that bends the story around freedom. His dream is simple, impossible, and absolute: become King of the Pirates."
  },
  {
    id: "zoro",
    name: "Roronoa Zoro",
    role: "Swordsman",
    image: "https://static.wikia.nocookie.net/onepiece/images/5/52/Roronoa_Zoro_Anime_Post_Timeskip_Infobox.png/revision/latest/scale-to-width-down/451?cb=20241029161719",
    line: "A promise sharpened into discipline.",
    description:
      "Zoro follows the path of the world's greatest swordsman. He is endurance, loyalty, and pressure made visible, carrying Kuina's promise into every fight."
  },
  {
    id: "nami",
    name: "Nami",
    role: "Navigator",
    image: "https://static.wikia.nocookie.net/onepiece/images/6/68/Nami_Anime_Post_Timeskip_Infobox.png/revision/latest/scale-to-width-down/716?cb=20260315214841",
    line: "Maps the impossible into reach.",
    description:
      "Nami reads weather like language and turns impossible seas into routes. Her dream is to draw a map of the entire world."
  },
  {
    id: "usopp",
    name: "Usopp",
    role: "Sniper",
    image: "https://static.wikia.nocookie.net/onepiece/images/3/35/Usopp_Anime_Post_Timeskip_Infobox.png/revision/latest/scale-to-width-down/645?cb=20221127233827",
    line: "Fear turned into theater, then courage.",
    description:
      "Usopp is the crew's marksman and storyteller. His lies often point toward the brave warrior he is still becoming."
  },
  {
    id: "sanji",
    name: "Sanji",
    role: "Cook",
    image: "https://static.wikia.nocookie.net/onepiece/images/b/b6/Sanji_Anime_Post_Timeskip_Infobox.png/revision/latest/scale-to-width-down/400?cb=20240122012744",
    line: "Grace under pressure, fire underfoot.",
    description:
      "Sanji feeds everyone and fights with his legs to protect his hands. His dream is to find the All Blue, the mythical sea of every fish."
  },
  {
    id: "chopper",
    name: "Tony Tony Chopper",
    role: "Doctor",
    image: "https://static.wikia.nocookie.net/onepiece/images/a/af/Tony_Tony_Chopper_Anime_Post_Timeskip_Infobox.png/revision/latest?cb=20240720150824",
    line: "A monster who chose healing.",
    description:
      "Chopper is the crew doctor, a reindeer transformed by a Devil Fruit and a student of medicine who wants to cure any disease."
  },
  {
    id: "robin",
    name: "Nico Robin",
    role: "Archaeologist",
    image: "https://static.wikia.nocookie.net/onepiece/images/b/bc/Nico_Robin_Anime_Post_Timeskip_Infobox.png/revision/latest?cb=20260610121757",
    line: "History's quiet blade.",
    description:
      "Robin can read Poneglyphs and carries the will of Ohara. Her dream is to uncover the true history hidden by the World Government."
  },
  {
    id: "franky",
    name: "Franky",
    role: "Shipwright",
    image: "https://static.wikia.nocookie.net/onepiece/images/8/8c/Franky_Anime_Post_Timeskip_Infobox.png/revision/latest?cb=20241110020715",
    line: "Build the impossible, then sail it.",
    description:
      "Franky built the Thousand Sunny and turned himself into a cyborg shipwright. His dream is to see his ship reach the end of the world."
  },
  {
    id: "brook",
    name: "Brook",
    role: "Musician",
    image: "https://static.wikia.nocookie.net/onepiece/images/4/41/Brook_Anime_Post_Timeskip_Infobox.png/revision/latest/scale-to-width-down/514?cb=20161016160925",
    line: "A song that survived death.",
    description:
      "Brook is a living skeleton, swordsman, and musician. He sails to reunite with Laboon and keep a promise made by a vanished crew."
  },
  {
    id: "jinbe",
    name: "Jinbe",
    role: "Helmsman",
    image: "https://static.wikia.nocookie.net/onepiece/images/8/81/Jinbe_Anime_Infobox.png/revision/latest/scale-to-width-down/941?cb=20170521201349",
    line: "The sea obeys the steady hand.",
    description:
      "Jinbe is a whale shark fish-man, master of Fish-Man Karate, and the crew's helmsman. His strength is calm, moral, and ocean-deep."
  }
];


export const islands: Island[] = [
  { name: "Dawn Island", image: "https://static.wikia.nocookie.net/onepiece/images/9/90/Dawn_Island_Infobox.png/revision/latest/scale-to-width-down/1200?cb=20250713070701", description: "Luffy's birthplace and the first spark of the pirate dream." },
  { name: "Shells Town", image: "https://static.wikia.nocookie.net/onepiece/images/d/db/Shells_Town_Infobox.png/revision/latest?cb=20160803102349", description: "Where Zoro is freed and the crew gains its first real fighter." },
  { name: "Orange Town", image: "https://static.wikia.nocookie.net/onepiece/images/b/bb/Orange_Town_Infobox.png/revision/latest/scale-to-width-down/1200?cb=20130701185900", description: "Buggy's early stage, full of cannons, ego, and chaos." },
  { name: "Syrup Village", image: "https://static.wikia.nocookie.net/onepiece/images/2/2f/Syrup_Village_Infobox.png/revision/latest?cb=20230211141102", description: "Usopp's home, where stories become courage." },
  { name: "Baratie", image: "https://static.wikia.nocookie.net/onepiece/images/e/eb/Baratie_Infobox.png/revision/latest?cb=20191105160432", description: "The sea restaurant where Sanji's dream joins the voyage." },
  { name: "Cocoyasi Village", image: "https://static.wikia.nocookie.net/onepiece/images/d/d2/Cocoyasi_Village_Infobox.png/revision/latest/scale-to-width-down/1200?cb=20130902205453", description: "Nami's scarred home, freed from Arlong's rule." },
  { name: "Loguetown", image: "https://static.wikia.nocookie.net/onepiece/images/2/27/Loguetown_Infobox.png/revision/latest/scale-to-width-down/1200?cb=20230607225302", description: "Roger's execution site: the beginning and the end." },
  { name: "Reverse Mountain", image: "https://static.wikia.nocookie.net/onepiece/images/b/bc/Reverse_Mountain_Infobox.png/revision/latest/scale-to-width-down/1200?cb=20240206142250", description: "The impossible entrance to the Grand Line." },
  { name: "Whisky Peak", image: "https://static.wikia.nocookie.net/onepiece/images/6/6c/Whisky_Peak_Infobox.png/revision/latest?cb=20240721131258", description: "A welcoming town masking Baroque Works hunters." },
  { name: "Little Garden", image: "https://static.wikia.nocookie.net/onepiece/images/9/9d/Little_Garden_Infobox.png/revision/latest/scale-to-width-down/1200?cb=20130824200211", description: "Dinosaurs, giants, and a century-long duel." },
  { name: "Drum Island", image: "https://static.wikia.nocookie.net/onepiece/images/1/15/Drum_Island_Infobox.png/revision/latest/scale-to-width-down/1200?cb=20121118103731", description: "A winter kingdom where Chopper joins the crew." },
  { name: "Arabasta", image: "https://static.wikia.nocookie.net/onepiece/images/0/0b/Arabasta_Arc.png/revision/latest/scale-to-width-down/1200?cb=20240206111117", description: "A desert kingdom saved from Crocodile's conspiracy." },
  { name: "Jaya", image: "https://static.wikia.nocookie.net/onepiece/images/b/be/Jaya_After_Knock-Up_Stream.png/revision/latest?cb=20200524095811", description: "Mock Town laughs at dreams until the sky answers." },
  { name: "Skypiea", image: "https://static.wikia.nocookie.net/onepiece/images/4/44/Skypiea_Infobox.png/revision/latest?cb=20240828012701", description: "A sky island built from myth, gold, and thunder." },
  { name: "Long Ring Long Land", image: "https://static.wikia.nocookie.net/onepiece/images/8/8d/Long_Ring_Long_Land_Infobox.png/revision/latest?cb=20150629200026", description: "A strange island stretched by the Davy Back mood." },
  { name: "Water 7", image: "https://static.wikia.nocookie.net/onepiece/images/9/93/Water_7_Infobox.png/revision/latest/scale-to-width-down/1200?cb=20160819212754", description: "The shipwright city where the crew nearly breaks." },
  { name: "Enies Lobby", image: "https://static.wikia.nocookie.net/onepiece/images/a/ad/Enies_Lobby_Infobox.png/revision/latest/scale-to-width-down/1200?cb=20220506032308", description: "The judicial island where the crew declares war." },
  { name: "Thriller Bark", image: "https://static.wikia.nocookie.net/onepiece/images/3/37/Thriller_Bark_Infobox.png/revision/latest/scale-to-width-down/1200?cb=20230118010929", description: "A haunted island-ship drifting through fog." },
  { name: "Sabaody Archipelago", image: "https://static.wikia.nocookie.net/onepiece/images/c/ca/Sabaody_Archipelago_Infobox.png/revision/latest?cb=20151021143218", description: "Bubble groves, Supernovas, and the crew's separation." },
  { name: "Fish-Man Island", image: "https://static.wikia.nocookie.net/onepiece/images/7/78/Fish-Man_Island_Infobox.png/revision/latest/scale-to-width-down/1200?cb=20241201020830", description: "An undersea kingdom carrying old wounds and prophecy." },
  { name: "Punk Hazard", image: "https://static.wikia.nocookie.net/onepiece/images/3/3a/Punk_Hazard_Infobox.png/revision/latest?cb=20150211161528", description: "Half fire, half ice, all poisoned science." },
  { name: "Dressrosa", image: "https://static.wikia.nocookie.net/onepiece/images/0/06/Dressrosa_Infobox.png/revision/latest?cb=20221116144641", description: "A toy-bright kingdom trapped under Doflamingo's strings." },
  { name: "Zou", image: "https://static.wikia.nocookie.net/onepiece/images/7/72/Zou_Infobox.png/revision/latest?cb=20160911164033", description: "A living elephant island guarded by the Minks." },
  { name: "Whole Cake Island", image: "https://static.wikia.nocookie.net/onepiece/images/6/61/Whole_Cake_Island_Infobox.png/revision/latest?cb=20181021025602", description: "Big Mom's sweet empire with teeth underneath." },
  { name: "Wano Country", image: "https://static.wikia.nocookie.net/onepiece/images/e/e0/Wano_Country_Present.png/revision/latest/scale-to-width-down/1200?cb=20231110020148", description: "A closed samurai nation waiting for dawn." },
  { name: "Onigashima", image: "https://static.wikia.nocookie.net/onepiece/images/1/17/Onigashima_Infobox.png/revision/latest?cb=20240303150539", description: "Kaido's fortress and the raid that shakes emperors." },
  { name: "Egghead", image: "https://static.wikia.nocookie.net/onepiece/images/0/07/Egghead_Infobox.png/revision/latest?cb=20250428024126", description: "Vegapunk's future island and the Final Saga ignition." },
  { name: "Elbaf", image: "https://static.wikia.nocookie.net/onepiece/images/8/84/Yggdrasil_Infobox.png/revision/latest?cb=20260419161638", description: "The giant homeland tied to ancient promises." }
];

