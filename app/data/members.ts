export type Member = {
  name: string;
  role: string;
  twitch: string;
  youtube?: string;
  instagram?: string;
  tiktok?: string;
  kick?: string;
  twitter?: string;
  discord?: string;
  image: string;
  bio: string;
  country: string;
  games: string;
  content: string;
};

export const members: Member[] = [
  {
    name: "Kopo",
    role: "Perustaja / Striimaaja",
    twitch: "kopostream",
    youtube: "https://www.youtube.com/@KopoVlog",
    instagram: "https://www.instagram.com/kopovirallinen/",
    tiktok: "https://www.tiktok.com/@koposplayer",
    discord: "https://discord.gg/ZXgSS9v6ye",
    image: "/members/kopo.png.png",
    bio: "KOPOSQUADin perustaja. Rakentaa suomalaista striimaaja- ja sisällöntuottajayhteisöä.",
    country: "Suomi",
    games: "CS2, Valorant, Warzone",
    content: "Striimit, vlogit, IRL ja reaktiot",
  },

  {
    name: "Sanzzuuu",
    role: "Striimaaja",
    twitch: "sanzzuuu",

    youtube: "https://www.youtube.com/@SanzzuuuOfficial",
    instagram: "https://www.instagram.com/sanzzuuustream/",
    tiktok: "https://www.tiktok.com/@sanzzuuustream?lang=fi-FI",

    image: "/members/sanzzu.png.png",

    bio: "Olen KOPOSQUADin striimaaja Varsinais-Suomesta. Striimeissä tärkeintä on rento tunnelma, hyvä yhteisö ja se, että kaikilla on mukava viettää aikaa yhdessä.\n\nVaikka änkytys kuuluu arkeeni, se ei hidasta menoa. Liveissä pelataan, jutellaan katsojien kanssa ja välillä päädytään tilanteisiin, joita ei ollut suunniteltu etukäteen.",

    country: "Suomi",

    games: "",
    content: "",
  },

  {
    name: "Kinkki",
    role: "Moderaattori",
    twitch: "kinkki03",

    youtube: "https://www.youtube.com/channel/UCB7NUR6OvIOBILRRPpNl8zA",

    image: "/members/kinkki.png.png",

    bio: "Olen KOPOSQUADin moderaattori ja pitkäaikainen yhteisön jäsen. Huolehdin siitä, että chatissa säilyy hyvä tunnelma ja kaikilla on mukava olla mukana.\n\nVälillä hyppään myös itse kameran eteen striimaamaan. Liveissä pelataan rennolla otteella, jutellaan katsojien kanssa ja pidetään hauskaa yhdessä.",

    country: "Suomi",

    games: "",
    content: "",
  },

  {
    name: "Burdeni",
    role: "Striimaaja",
    twitch: "burdeni",

    twitter: "https://x.com/BurdenCS",

    image: "",

    bio: "Olen KopoSquadin striimaaja. Striimeissä nähdään pääasiassa Counter-Strikea, rentoa yhdessäoloa sekä välillä hieman vettä väkevämpää. Tärkeintä on hyvä tunnelma ja yhteisön kanssa ajan viettäminen.\n\nJos pidät rennosta menosta, huumorista ja FPS-peleistä, tervetuloa mukaan liveihin.",

    country: "Suomi",

    games: "",
    content: "",
  },

  {
    name: "HKBLUE88",
    role: "Striimaaja",
    twitch: "hkblue88",

    instagram: "https://www.instagram.com/aatu.nurmi/",

    image: "",

    bio: "Olen KopoSquadin striimaaja. Kanavallani sisältö voi vaihdella laidasta laitaan, mutta hyvä meininki, huumori ja vauhdikas yhteisö pysyvät aina mukana. Liveissä sattuu ja tapahtuu, eikä kaikkea kannata ottaa liian vakavasti.\n\nJos etsit rentoa, sekalaista ja välillä täysin hallitsematonta striimisisältöä, olet tullut oikeaan paikkaan.",

    country: "Suomi",

    games: "",
    content: "",
  },

  {
    name: "HellBr0",
    role: "Striimaaja",
    twitch: "hellbr0",

    instagram: "https://www.instagram.com/hellbr0/",

    image: "",

    bio: "Olen KopoSquadin striimaaja, 30-vuotias mieshenkilö tai vaihtoehtoisesti taisteluhulilupteri – miten sen nyt haluaa nähdä. Käytän aivan liikaa aikaani pelaamiseen, joten aloin aikoinaan striimata ja sillä tiellä ollaan edelleen.\n\nKanavaa pyörittävät yhdessä veljekset Kur4 ja HooD. Sisältö koostuu pääasiassa IRL-striimeistä, pelaamisesta ja meidän yhteisestä sähläämisestämme. Koskaan ei voi täysin tietää, mitä seuraavaksi tapahtuu.",

    country: "Suomi",

    games: "",
    content: "",
  },

  {
    name: "MakeZi",
    role: "Sisällöntuottaja",
    twitch: "makezilivetw",
    youtube:
      "https://www.youtube.com/channel/UCGm35izpbYaaNcUwEPo2MzA?view_as=subscriber",
    instagram: "https://www.instagram.com/ig_makezi/",
    tiktok: "https://www.tiktok.com/@makezib",
    kick: "https://kick.com/makezilive",

    image: "",

    bio: "Olen KopoSquadin sisällöntuottaja ja suomalainen striimaaja. Tervetuloa mukaan streameihin seuraamaan sisältöä, pelaamista ja hyvää meininkiä. Muistathan ottaa kanavan seurantaan, sillä arvostan jokaista seuraajaa suuresti. Löydät sisältöäni myös YouTubesta nimellä MakeZi.",

    country: "Suomi",

    games: "",
    content: "",
  },

  {
    name: "nandoo",
    role: "Striimaaja",

    twitch: "nandoofv",
    youtube: "",
    instagram: "https://www.instagram.com/nixufv/",
    tiktok: "",
    kick: "",

    image: "/images/team/nandoofy.jpg",

    bio: "Olen KopoSquadin striimaaja. Olen Nea Parviainen, 18-vuotias, mutta minut tunnetaan paremmin nimimerkillä nandoo. Panostan pääsääntöisesti Twitchiin, joten sieltä minut löytää. Livetän pelejä laidasta laitaan, joten tule ihmeessä mukaan seuraamaan lähetyksiä.",

    country: "Suomi",

    games: "Pelejä laidasta laitaan",
    content: "Twitch-livestreamit",
  },

  {
  name: "jenniah",
    role: "Striimaaja",
    twitch: "jenniah",

    instagram: "https://www.instagram.com/jenni.a/",

    image: "",

    bio: "No terve!\n\nOlen kolkytjotain oululainen wannabe-striimaaja ja gamegirl, joka rakastaa dinosauruksia. Olen työskennellyt vuosia baarimestarina, mutta nyt suuntaan kohti uusia haasteita ja opiskelen itseni tieto- ja viestintätekniikan insinööriksi. Kuulemma oon myös ihan kiva. Ja muka hauska... joskus.\n\nStriimeissä minut löytää pääasiassa Just Chatting- ja IRL-kategorioista, joissa parasta ovat aidot kohtaamiset, suorat keskustelut ja spontaanit hetket. Tarkoituksena on tehdä striimaamisesta säännöllinen osa arkea, ja jatkossa haluan panostaa entistä enemmän myös pelistriimeihin sekä monipuolistaa sisältöä niiden ympärille.\n\nTyöurani aikana olen päässyt tekemään myös markkinointia ja sisältöjä sosiaaliseen mediaan eri yrityksissä. Minulla on sanottu olevan hyvä visuaalinen silmä, ja nautin erityisesti uusien projektien ideoinnista, suunnittelusta ja organisoinnista. Uudet yhteistyömahdollisuudet kiinnostavat kovasti, ja olisi mahtavaa päästä rakentamaan uusia juttuja yhdessä!\n\nTervetuloa älisemään mun kanssa striimeihin!",

    country: "Suomi",

    games: "Vaihtelevat pelit",
    content: "Just Chatting, kännistriimit ja pelit",
  },

  {
    name: "Skikkefins",
    role: "Striimaaja",
    twitch: "skikkefins",

    image: "",

    bio: "Olen KOPOSQUADin striimaaja. Morjesta! Olen suomalainen striimaaja ja tykkään pelailla kauhupelejä, ajopelejä sekä erilaisia simulaattoripelejä.\n\nHarrastuksia löytyy paljon, mutta eläimet ovat lähellä sydäntäni. Minulta löytyy kolme kissaa ja yksi koira. Tykkään myös kuunnella musiikkia ja tehdä kaikenlaista tietokoneen äärellä.",

    country: "Suomi",

    games: "Kauhupelit, ajopelit ja simulaattorit",
    content: "Pelistriimit ja rento jutustelu",
  },

  {
    name: "Kenraali",
    role: "Moderaattori",
    twitch: "kenraalimrbean",

    image: "",

    bio: "Olen KOPOSQUADin moderaattori. Minulta löytyy paljon aiempaa kokemusta moderoinnista, joten sääntöjen valvominen ja chatin dynamiikka ovat minulle täysin tuttuja. Olen kylmäpäinen, en provosoidu turhasta nettiväittelystä ja osaan puuttua tilanteisiin nopeasti.\n\nHaluan olla mukana KOPOSQUADissa, koska tiimissä on hyvä yhteishenki ja haluan auttaa pitämään keskustelun asiallisena. Tunnistan trollauksen, spämmäämisen ja muun häiriköinnin nopeasti sekä osaan käyttää jäähyjä ja estoja silloin, kun niitä tarvitaan.\n\nMinusta tiimi saa aktiivisen ja luotettavan moderaattorin, joka valvoo sääntöjä tasapuolisesti ja pitää chatin järjestyksessä.",

    country: "Suomi",

    games: "",
    content: "Moderointi ja yhteisön valvominen",
  },

  {
    name: "PandaPlayer",
    role: "Striimaaja",
    twitch: "pandaplayertwitch",

    youtube:
      "https://www.youtube.com/channel/UCuTNm9_DZAF3faKZNBmEHyw?view_as=subscriber",

    image: "",

    bio: "Olen KOPOSQUADin striimaaja. Olen neljänkymmenen ikävuoden hujakoilla oleva turkulainen mies, joka striimailee töiden ohessa rennosti harrastuksena.\n\nPääasiassa kanavalla nähdään Souls-tyylisiä pelejä sekä kauhupelejä, mutta välillä innostun myös speedrunaamaan erilaisia pelejä. Streamiin saa aina tulla moikkaamaan, juttelemaan ja tutustumaan myös muihin katsojiin.\n\nOlen toiminut sisällöntuottajana jo pidemmän aikaa. Aloitin aikoinaan YouTubessa ja siirryin myöhemmin Twitchiin, jossa olen striimannut jo noin kuuden vuoden ajan. Pienenä sisällöntuottajana olisi hienoa kuulua mukaan KOPOSQUAD-yhteisöön.",

    country: "Suomi",

    games: "Souls-pelit, kauhupelit ja speedrunit",
    content: "Pelistriimit ja YouTube-sisältö",
  },

  {
    name: "RASEOfficial",
    role: "Striimaaja",
    twitch: "raseofficial",

    youtube: "https://www.youtube.com/@RasmusSilvola",
    tiktok: "https://www.tiktok.com/@rasmussilvola",
    kick: "https://www.kick.com/raseofficial",

    image: "",

    bio: "Olen pitkän linjan Twitch-striimaaja lähes kymmenen vuoden kokemuksella. Liityin KOPOSQUADiin verkostoituakseni muiden striimaajien kanssa, löytääkseni uusia yhteistyömahdollisuuksia ja tehdäkseni striimaamisesta entistä yhteisöllisempää.\n\nStriimaan pääsääntöisesti Twitchissä, mutta teen satunnaisesti lähetyksiä myös Kickissä ja TikTokissa. YouTube-kanavaltani löytyy musiikkiin liittyvää sisältöä, vaikka musiikkiprojektit ovat tällä hetkellä tauolla kaluston puutteen vuoksi.\n\nTwitchissä teen monipuolista sisältöä. Pelaan erityisesti erilaisia simulaattoripelejä, mutta mukaan mahtuu myös laajasti muita pelejä eri genreistä. Olen variety-striimaaja eli käytännössä joka paikan höylä. Välillä lähetyksissä saattaa olla mukana alkoholia ja toisinaan myös vierailevia tähtiä.\n\nKiireisen arjen vuoksi minulla ei ole tällä hetkellä tarkkaa striimiaikataulua. Striimaan vaihtelevasti noin 1–4 kertaa kuukaudessa.",

    country: "Suomi",

    games: "Simulaattoripelit ja vaihtelevat pelit",
    content: "Variety-striimit, pelit ja yhteisöllinen sisältö",
  },

{
  name: "Kona_Samppa",
  role: "Moderaattori",
  twitch: "kona_samppa",

  image: "",

  bio: "Olen sosiaalinen, rento ja asiallinen kaveri, joka viihtyy Twitch-yhteisöissä ja nauttii moderaattorin tehtävistä.\n\nHaluan olla mukana pitämässä chatin mukavana, turvallisena ja asiallisena kaikille katsojille. Minulta löytyy kokemusta moderaattorin tehtävistä, olen luotettava, aktiivinen erityisesti iltaisin ja viikonloppuisin sekä aina valmis oppimaan uutta. Pyrin huomioimaan kaikki tasapuolisesti ja tekemään moderaattorin tehtävät huolellisesti ja vastuullisesti.\n\nHaluan olla juuri KOPOSQUADin moderaattori, koska uskon yhteisön tavoitteisiin ja haluan olla mukana rakentamassa siitä entistä parempaa paikkaa niin striimaajille kuin katsojillekin.",

  country: "Suomi",

  games: "Vaihtelevat pelit",
  content: "Twitch-moderaattori",
},

  {
    name: "t0xikki",
    role: "Striimaaja",
    twitch: "t0xikki",

    image: "",

    bio: "Olen 20-vuotias striimaaja Keski-Suomesta. Striimeissä pelailen vähän kaikkea, ja hauskaa pidetään aina, vaikka pelit eivät menisikään aivan suunnitelmien mukaan.\n\nOlen rento ja mukava kaikille, ja kanavalla tärkeintä on hyvä tunnelma sekä yhdessä viihtyminen. Striimaan tällä hetkellä melko satunnaisesti, eikä minulla ole vielä tarkkaa lähetysaikataulua.",

    country: "Suomi",

    games: "Vaihtelevat pelit",
    content: "Pelistriimit ja rento yhdessäolo",
  },
  
    {
    name: "Nikke",
    role: "Striimaaja",
    twitch: "nikke_09",

    image: "",

    bio: "Olen aktiivinen ja sosiaalinen striimaaja, joka tykkää tehdä livejä ja olla vuorovaikutuksessa muiden kanssa. Striimaan aktiivisesti ja nautin sisällön tekemisestä sekä katsojien kanssa kommunikoinnista.\n\nOlen kiinnostunut myös mainostamisesta ja erilaisten tuotteiden sekä asioiden esille tuomisesta kiinnostavalla tavalla. Haluan tuoda KOPOSQUADiin aktiivisuutta, hyvää energiaa ja olla mukana kehittämässä yhteisöä.",

    country: "Suomi",

    games: "Vaihtelevat pelit",
    content: "Aktiiviset striimit ja vuorovaikutus katsojien kanssa",
  },
  {
  name: "OfficialGlacier",
  role: "Sisällöntuottaja",
  twitch: "officialglacier",

  youtube: "https://www.youtube.com/@officialglacierart",
  instagram: "https://www.instagram.com/officialglacier/",
  tiktok: "https://www.tiktok.com/@officialglacier",
  kick: "https://kick.com/officialglacier",

  image: "",

  bio: "Olen itseoppinut taiteilija Tampereelta ja YouTube-videoiden kasvatti. Sisältöni keskittyy piirtämiseen, maalaamiseen, 3D-mallintamiseen, graafiseen suunnitteluun sekä pelaamiseen.\n\nErityisesti nautin erilaisten hahmojen ja olentojen suunnittelusta sekä kauhun, scifin ja fantasian elementtien yhdistelemisestä. Työskentelen mielelläni sekä digitaalisen että perinteisen taiteen parissa, ja työvälineinä käytän esimerkiksi sivellinkyniä, tusseja ja erilaisia lyijykyniä.\n\nAmmatikseni työskentelen taiteen ja median parissa tuntiopettajana. KOPOSQUADissa haluan olla mukana osana yhteisöä, verkostoitua muiden tekijöiden kanssa ja tuoda mukaan omaa taide- ja mediasisältöäni.",

  country: "Suomi",

  games: "Vaihtelevat pelit",
  content: "Piirtäminen, maalaaminen, 3D-mallinnus, graafinen suunnittelu ja pelisisältö",
},
  {
    name: "MaahanTuoja",
    role: "Striimaaja",
    twitch: "maahantuoja_",
    discord: "maahantuoja",

    image: "",

    bio: "Olen reilu parikymppinen harrastelijastriimaaja, jolle videopelit ovat olleet lähellä sydäntä pienestä pitäen. Striimaaminen alkoi alun perin vitsistä, mutta päätin myöhemmin toteuttaa ajatuksen ja aloittaa oman striimiharrastukseni.\n\nLiityin KOPOSQUADiin, koska haluan kasvattaa omaa yhteisöäni, kehittää striimaamistani ja saada uusia ideoita kokeneemmilta sisällöntuottajilta. Haluan myös jakaa omaa tietotaitoani muille ja olla mukana rakentamassa yhteisöä, jossa tekijät voivat oppia toisiltaan.",

    country: "Suomi",
    games: "Videopelit",
    content: "Pelistriimit ja yhteisöllinen sisältö",
  },
  {
    name: "janezkiii90",
    role: "Striimaaja",
    twitch: "janezkiii90",
    discord: "https://discord.gg/W998nrAMQ",

    image: "",

    bio: "Olen Jaana Koukkula, perheellinen striimaaja Pohjois-Karjalasta. Pelaaminen on minulle mieluisa harrastus, ja striimaan Twitchiin erilaisia PlayStation 5 -pelejä.\n\nPelaan pääasiassa yksinpelejä laidasta laitaan, aina kauhupeleistä erilaisiin simulaatiopeleihin. Liityin KOPOSQUADiin tutustuakseni uusiin ihmisiin ja yhteisön toimintaan sekä kehittääkseni omaa striimaamistani. Tavoitteena on kasvattaa omaa katsojayhteisöä, saada uusia seuraajia ja oppia muilta striimaajilta vinkkien ja ideoiden kautta.",

    country: "Suomi",
    games: "Kauhupelit, simulaatiopelit ja muut yksinpelit",
    content: "PlayStation 5 -pelistriimit",
  },
  {
  name: "DJ DSM",
  role: "DJ / Striimaaja",
  twitch: "mrdjdsm",
  discord: "mrsaxeus",
  image: "",
  bio: "Olen Sakari Miettinen, eli DJ DSM, suomalainen DJ ja striimaaja. Aloitin DJ:nä soittamisen kotisohvaltani vuonna 2018, ja sen jälkeen olen soittanut monissa erilaisissa tapahtumissa. Päägenrenäni on psytrance, joka on lähellä sydäntäni, mutta soitan myös technoa, housea ja trancea.\n\nAloitin striimaamisen vuonna 2019 pelaamalla yksin- ja moninpelejä. Nykyään striimaan enimmäkseen DJ-lähetyksiä aina, kun aikatauluni sen sallivat. Välillä lähetyksissä kuullaan myös omaa musiikkituotantoani. Haluan jakaa musiikkiani ja DJ-settejäni katsojille sekä tuoda esiin omaa tyyliäni musiikin kautta.",
  country: "Suomi",
  games: "Yksin- ja moninpelit",
  content: "DJ-lähetykset, psytrance, techno, house, trance ja oma musiikkituotanto",
},
{
  name: "T0mska05",
  role: "Moderaattori",
  twitch: "t0mska05",
  discord: "t0mska20",
  image: "",
  bio: "Olen Tomas Krankkala, vuonna 2005 syntynyt pelaaja Oulaisista. Vapaa-ajallani pelaan videopelejä, katson YouTubea ja animea. Yksi suosikkisisällöntuottajistani on Markiplier.\n\nOlen opiskellut Muhoksella sijaitsevassa ammattiopisto Luovissa. Pelaan erityisesti Minecraftia, ja minulla on kokemusta useiden Minecraft-palvelimien ylläpitotehtävistä. Olen toiminut myös aikaisemmin KOPOSQUADin moderaattorina ja palaan nyt takaisin yhteisön moderaattoritiimiin.",
  country: "Suomi",
  games: "Minecraft ja muut videopelit",
  content: "Moderointi ja yhteisön ylläpito",
},
];
