// ─── TRADITIONS (adjusted for light / watercolor map) ─────────────────────────
const TRADITIONS = {
  hindu:    { label: "Hindu",    color: "#c45c0a", icon: "🛕" },
  buddhist: { label: "Buddhist", color: "#5b21b6", icon: "☸️" },
  muslim:   { label: "Muslim",   color: "#065f46", icon: "🕌" },
  sikh:     { label: "Sikh",     color: "#b44a0a", icon: "⚜️" }
};

// ─── GT ROAD POLYLINE (actual GPS path Delhi → Wagah) ─────────────────────────
const GT_ROAD_LATLNGS = [
  [28.6562, 77.2410],
  [28.8700, 77.1100],
  [29.1190, 77.0300],
  [29.3909, 76.9635],
  [29.7000, 76.9200],
  [29.9695, 76.8783],
  [30.3752, 76.7821],
  [30.5100, 76.6400],
  [30.6332, 76.4011],
  [30.7500, 76.2000],
  [30.9010, 75.8573],
  [31.1200, 75.6800],
  [31.3260, 75.5762],
  [31.4600, 75.3500],
  [31.5500, 75.1200],
  [31.6200, 74.8765],
  [31.6100, 74.7200],
  [31.6045, 74.5720],
];

const DETOUR_ANANDPUR = [
  [30.6332, 76.4011],
  [30.8200, 76.5200],
  [31.2362, 76.5022],
];
const DETOUR_SULTANPUR = [
  [30.9010, 75.8573],
  [31.0500, 75.5000],
  [31.2162, 75.1972],
];
const DETOUR_SANGHOL = [
  [30.7500, 76.2000],
  [30.7715, 76.3980],
];

// ─── CHAPTERS ─────────────────────────────────────────────────────────────────
const CHAPTERS = [
  {
    id: "delhi",
    title: "Delhi — Where All Roads Begin",
    subtitle: "3000 BCE – Present",
    tagline: "Seven cities, one eternal crossroads",
    gtKm: 0,
    latlng: [28.6562, 77.2410],
    zoom: 13,
    color: "#c2410c",
    traditions: ["hindu","buddhist","muslim","sikh"],
    preview: "Every empire that rose in the subcontinent sent its armies up the Grand Trunk Road. Delhi is where the road was born — and where all four of Punjab's great faith traditions converge at a single point.",
    landmarks: [
      {
        id: "purana_qila",
        name: "Purana Qila / Indraprastha",
        tradition: "hindu",
        era: "~1000 BCE",
        latlng: [28.6099, 77.2429],
        icon: "🏛️",
        story: "Here stood Indraprastha, the mythic city of the Pandavas. The Mahabharata places Lord Krishna's counsel to Arjuna in lands surrounding this very capital. The oldest pottery found here — Painted Grey Ware — dates to 1000 BCE, threading the epic into soil and sherd. Every empire that followed built atop this memory.",
        detail: "Humayun rebuilt it as Dinpanah in 1533. Sher Shah Suri razed and rebuilt it again. The layers here are not just architectural — they are civilisational.",
        tangible: "52m mound of civilisational debris; Sher Mandal octagonal library tower; Painted Grey Ware pottery (1000 BCE); Humayun Gate & Talaki Gate (1533)",
        intangible: "Living Mahabharata tradition; founding myth of Indraprastha; concept of the 'eternal city' in Indian urban consciousness"
      },
      {
        id: "qutub",
        name: "Qutb Minar Complex",
        tradition: "muslim",
        era: "1193 CE",
        latlng: [28.5245, 77.1855],
        icon: "🕌",
        story: "Qutb-ud-din Aibak raised this minaret on the ruins of 27 Hindu and Jain temples — the columns of those temples still visible in the Quwwat-ul-Islam mosque's colonnade. This is not erasure but palimpsest: the first mosque in India built from the bones of what came before.",
        detail: "The Iron Pillar in its courtyard, cast in 402 CE under Chandragupta II, has not rusted in 1,600 years. It was brought here from Mathura. The GT Road is full of such journeys.",
        tangible: "72.5m sandstone minaret; 27 Hindu/Jain temple columns reused in mosque colonnade; Gupta Iron Pillar (402 CE, rust-free); Alai Darwaza red sandstone gate",
        intangible: "First Indo-Islamic architectural grammar; political theology of continuity through conquest; the palimpsest city as idea"
      },
      {
        id: "red_fort",
        name: "Red Fort & Chandni Chowk",
        tradition: "muslim",
        era: "1639 CE",
        latlng: [28.6562, 77.2410],
        icon: "🏰",
        story: "Shah Jahan's Red Fort was the terminus where the GT Road began its 2,400 km arc to Kabul. The road was Sher Shah Suri's great gift — but it was the Mughals who made it throb with movement: caravans, armies, pilgrims, poets, merchants.",
        detail: "Chandni Chowk — 'Moonlit Square' — was designed by Shah Jahan's daughter Jahanara Begum. A canal once ran down its centre reflecting moonlight. The canal is gone; the memory lives in the name.",
        tangible: "2.4 km red sandstone ramparts; Diwan-i-Am & Diwan-i-Khas; Nahr-i-Bihisht canal system; Lahori Gate facing the GT Road",
        intangible: "Mughal sovereignty and court culture; Urdu as a living language; GT Road as political infrastructure; concept of imperial hospitality (sarai system)"
      },
      {
        id: "humayun_tomb",
        name: "Humayun's Tomb",
        tradition: "muslim",
        era: "1572 CE",
        latlng: [28.5933, 77.2507],
        icon: "⬜",
        story: "The first garden-tomb in the subcontinent, commissioned by Humayun's widow Haji Begum. Persian architect Mirak Mirza Ghiyas brought the Timurid double-dome here for the first time in India. It became the template for the Taj Mahal. The GT Road carried this aesthetic north.",
        detail: "150 Mughal royals are buried here. In 1857, the last Mughal Emperor Bahadur Shah Zafar took refuge here. The British captured him in these very gardens.",
        tangible: "First double-dome in India; Persian char-bagh garden layout; 150 Mughal graves; Isa Khan Niyazi's tomb in same complex",
        intangible: "Timurid aesthetic transmitted to India; concept of paradise-garden in Islamic afterlife; this building's DNA in the Taj Mahal"
      }
    ]
  },

  {
    id: "panipat",
    title: "Panipat — Three Battles, Three Empires",
    subtitle: "1526 · 1556 · 1761",
    tagline: "Where history pivoted, again and again",
    gtKm: 90,
    latlng: [29.3909, 76.9635],
    zoom: 13,
    color: "#b45309",
    traditions: ["hindu","muslim"],
    preview: "Three times in 235 years, armies massed on this flat plain north of Delhi and decided who would rule India. The GT Road made Panipat the fulcrum of the subcontinent.",
    landmarks: [
      {
        id: "panipat_museum",
        name: "Panipat Museum",
        tradition: "muslim",
        era: "1526–1761 CE",
        latlng: [29.3909, 76.9635],
        icon: "🏛️",
        story: "Panipat's museum brings together artefacts from all three battles. The First Battle (1526) ended Afghan Lodi rule and began the Mughal Empire. The Second (1556) consolidated Mughal power under Akbar. The Third (1761) broke the Maratha Empire and cleared the path for British dominance.",
        detail: "The battlefield is 160 km in circumference according to tradition. Today it is farmland punctuated by monuments. The Kala Amb memorial holds cannons from all three battles.",
        tangible: "Kala Amb memorial with original cannons; Hemu's tomb; Ibrahim Lodi's grave; Panipat Museum collections of armour and weapons",
        intangible: "Geopolitical significance of the GT Road corridor; military innovation (gunpowder tactics, tulughma formation); concept of the decisive battle in South Asian history"
      },
      {
        id: "ibrahim_lodi_tomb",
        name: "Tomb of Ibrahim Lodi",
        tradition: "muslim",
        era: "1526 CE",
        latlng: [29.3870, 76.9580],
        icon: "🕌",
        story: "Ibrahim Lodi died on this field facing Babur's cannons. His tomb still stands in Panipat — the only Afghan Sultan buried in India. Babur used the 'tulughma' flanking tactic with field artillery — the first major use of gunpowder in Indian warfare. The world changed here before noon on April 21, 1526.",
        detail: "Babur's 12,000 men faced Ibrahim's 100,000. The outcome was decided not by numbers but by innovation. The Mughal Empire would rule for 331 more years.",
        tangible: "Lodi-period stone tomb; archaeological battlefield markers; memorial inscriptions in Persian",
        intangible: "End of Afghan Sultanate; Mughal legitimacy doctrine; memory of gunpowder as political rupture; Baburnama as literary record"
      }
    ]
  },

  {
    id: "kurukshetra",
    title: "Kurukshetra — The Eternal Battlefield",
    subtitle: "~3000 BCE",
    tagline: "Where the Gita was revealed between two armies",
    gtKm: 170,
    latlng: [29.9695, 76.8783],
    zoom: 13,
    color: "#92400e",
    traditions: ["hindu","muslim"],
    preview: "The oldest sacred landscape on the GT Road corridor. The Mahabharata war was fought here — 18 days that produced the Bhagavad Gita. Where the ancient road and the ancient epic share the same soil.",
    landmarks: [
      {
        id: "brahma_sarovar",
        name: "Brahma Sarovar",
        tradition: "hindu",
        era: "~3000 BCE",
        latlng: [29.9695, 76.8783],
        icon: "🌊",
        story: "The largest sacred tank in India, believed created by Brahma himself. The Mahabharata war was fought on this plain — 18 days that produced the Bhagavad Gita. Lord Krishna stood between the two armies, paused time, and delivered 700 verses of cosmic philosophy.",
        detail: "At solar eclipses, millions gather to bathe here — a tradition described in the Mahabharata itself. Kurukshetra has been continuously sacred for over 3,000 years.",
        tangible: "1.5 km circumference sacred tank; 450+ temples on its banks; solar eclipse ritual infrastructure; stepped ghats and pavilions",
        intangible: "Bhagavad Gita oral tradition (700 verses); Mahabharata epic landscape; pilgrimage geography; Dharmic concept of kshetra (sacred territory)"
      },
      {
        id: "jyotisar",
        name: "Jyotisar — Birthplace of the Gita",
        tradition: "hindu",
        era: "~3000 BCE",
        latlng: [29.9520, 76.8180],
        icon: "🌳",
        story: "A venerable banyan tree marks the exact spot where Krishna delivered the Bhagavad Gita to Arjuna. A marble chariot with Krishna and Arjuna stands at the water's edge. This is the philosophical origin of the subcontinent's spiritual conversation.",
        detail: "The Sthaneshwar Mahadev temple nearby is where the Pandavas prayed before the war. Harsha's 7th century empire was centred here.",
        tangible: "Ancient sacred banyan tree (living monument); marble chariot installation; Sthaneshwar Mahadev temple; Harsha-era remains at Thanesar",
        intangible: "Gita as living philosophical text (recited daily across the world); concept of dharmic duty (dharma); the banyan as axis mundi"
      },
      {
        id: "sheikh_chilli",
        name: "Sheikh Chilli's Tomb, Thanesar",
        tradition: "muslim",
        era: "17th century",
        latlng: [29.9800, 76.8400],
        icon: "🕌",
        story: "Dara Shikoh — Mughal prince, Sufi mystic — built this tomb for his spiritual teacher. Dara translated the Upanishads into Persian, believing Sufism and Vedanta were paths to the same truth. He was executed by Aurangzeb in 1659. This tomb is all that remains of a possible pluralist Mughal future.",
        detail: "The adjacent museum holds Harappan artefacts found nearby. The Saraswati river — lost but not forgotten — flows underground beneath this plain.",
        tangible: "Mughal-period mausoleum with painted plasterwork; museum with Harappan artefacts; decorated tile work",
        intangible: "Dara Shikoh's Sufi-Vedanta dialogue; 'Majma-ul-Bahrain' (Confluence of Two Seas) — his synthesis text; the 'road not taken' in Mughal religious policy"
      }
    ]
  },

  {
    id: "sirhind_fatehgarh",
    title: "Sirhind · Fatehgarh Sahib",
    subtitle: "The Mughal Highway",
    tagline: "Power, faith, and the price of resistance",
    gtKm: 290,
    latlng: [30.6332, 76.4011],
    zoom: 13,
    color: "#0f766e",
    traditions: ["muslim","sikh"],
    preview: "Sirhind was the most important Mughal city between Delhi and Lahore. Its Sufi dargah still draws a million pilgrims. And here, the youngest sons of Guru Gobind Singh were martyred — an act that changed Sikh history forever.",
    landmarks: [
      {
        id: "aam_khas_bagh",
        name: "Aam Khas Bagh, Sirhind",
        tradition: "muslim",
        era: "1620 CE",
        latlng: [30.6350, 76.4030],
        icon: "🌿",
        story: "Built by Mughal governor Wazir Khan, this pleasure garden and rest house was where emperors paused on the GT Road. Jahangir rested here. The double-storeyed Mughal pavilion still stands — a ghost of the imperial highway's hospitality infrastructure.",
        detail: "Sirhind was the most important city between Delhi and Lahore for the Mughals. Its fall to Banda Singh Bahadur in 1710 was the first major Sikh military victory over Mughal authority.",
        tangible: "Double-storeyed Mughal pavilion; formal char-bagh garden remnants; baoli (stepwell); Aam Khas inscriptions",
        intangible: "Imperial highway hospitality culture (sarai system); Mughal 'safe passage' doctrine; the road as theatre of power"
      },
      {
        id: "rauza_sharif",
        name: "Rauza Sharif — Dargah of Sheikh Ahmad Sirhindi",
        tradition: "muslim",
        era: "1624 CE",
        latlng: [30.6380, 76.3980],
        icon: "🕌",
        story: "Sheikh Ahmad Sirhindi — Mujaddid Alf Sani, 'Renewer of the Second Millennium' — is buried here. His Naqshbandi Sufi order shaped Islamic thought across Central Asia. A million pilgrims visit each year. Faith outlasts empire.",
        detail: "The tension between Sirhindi's orthodox legacy and Dara Shikoh's syncretism represents an ongoing conversation in South Asian Islam that echoes to this day.",
        tangible: "17th-c. dargah complex; Sirhindi's marble tomb; attached madrasa buildings; pilgrims' langar hall",
        intangible: "Naqshbandi order's global reach (Turkey, Central Asia, China); concept of Islamic renewal vs. syncretism; spiritual authority independent of state power"
      },
      {
        id: "fatehgarh_sahib",
        name: "Fatehgarh Sahib — Martyrdom of the Sahibzadas",
        tradition: "sikh",
        era: "December 26, 1704",
        latlng: [30.6476, 76.3912],
        icon: "🙏",
        story: "Here, Wazir Khan ordered the two younger sons of Guru Gobind Singh — Zorawar Singh (age 9) and Fateh Singh (age 7) — to be bricked alive in a wall for refusing to convert. This single act of state violence transformed the Sikh psyche permanently.",
        detail: "Every December, a three-day Jor Mela draws hundreds of thousands. The martyrdom made resistance sacred in Sikh consciousness — it is why the Khalsa never surrendered Sirhind without devastating it.",
        tangible: "Gurdwara Fatehgarh Sahib marking martyrdom site; the thara (raised platform) where the sahibzadas stood; Jor Mela grounds and historical complex",
        intangible: "Concept of shaheedi (sacred martyrdom) in Sikh thought; child martyrdom as ultimate moral refusal; the annual retelling as living oral tradition"
      }
    ]
  },

  {
    id: "anandpur",
    title: "Anandpur Sahib — City of Bliss",
    subtitle: "Detour into the Shivalik Hills",
    tagline: "Where the Khalsa was born on Baisakhi 1699",
    gtKm: 320,
    latlng: [31.2362, 76.5022],
    zoom: 13,
    color: "#1d4ed8",
    traditions: ["sikh","hindu"],
    isDetour: true,
    detourLine: DETOUR_ANANDPUR,
    preview: "Turn north into the Shivalik foothills. Here, on Baisakhi 1699, Guru Gobind Singh created the Khalsa — dissolving caste, creating warriors of faith, and remaking Sikh identity in a single afternoon.",
    landmarks: [
      {
        id: "kesgarh_sahib",
        name: "Takht Sri Kesgarh Sahib",
        tradition: "sikh",
        era: "1699 CE",
        latlng: [31.2362, 76.5022],
        icon: "⚜️",
        story: "On Baisakhi, March 30, 1699, Guru Gobind Singh called 80,000 Sikhs to this hillside. He emerged from a tent with a drawn sword, asking for a head. Five men stepped forward one by one. All five emerged unharmed — the Panj Pyare, the first Khalsa.",
        detail: "The five came from five different castes and corners of India: Lahore, Hastinapur, Dwarka, Bidar, Puri. The Khalsa dissolved caste. The Guru then asked the five to initiate him — the teacher becoming the student.",
        tangible: "18th-c. Takht (throne) complex on hilltop; museum of Khalsa weapons and historical arms; remains of Guru Gobind Singh's hill fort Anandgarh",
        intangible: "Birth of the Khalsa identity (1699); dissolution of caste through amrit ceremony; saint-soldier (sant-sipahi) concept; Baisakhi as founding day"
      },
      {
        id: "virasat_e_khalsa",
        name: "Virasat-e-Khalsa Museum",
        tradition: "sikh",
        era: "2011 CE",
        latlng: [31.2330, 76.4990],
        icon: "🏛️",
        story: "Moshe Safdie's extraordinary museum of Sikh heritage spans two hills connected by a bridge over the Charan Ganga. 45,000 sq ft of galleries tell the 500-year story of the Sikh faith through artefacts, art, and immersive environments.",
        detail: "The museum holds original hukamnamas of the Gurus, rare Guru Granth Sahib manuscripts, armour, weapons, and Pahari school paintings. It is the finest heritage museum in Punjab.",
        tangible: "Moshe Safdie's museum building (two bridge-linked pavilions); original hukamnamas; Guru Granth Sahib manuscripts; Pahari miniature paintings; Khalsa armour",
        intangible: "Sikh narrative of sovereignty and sacrifice; concept of living vs. museum heritage; democratisation of religious memory; architecture as devotional act"
      }
    ]
  },

  {
    id: "sultanpur_lodhi",
    title: "Sultanpur Lodhi — The River Revelation",
    subtitle: "Where Guru Nanak disappeared into water and emerged transformed",
    tagline: "The first Sikh, the first equality",
    gtKm: 350,
    latlng: [31.2162, 75.1972],
    zoom: 13,
    color: "#059669",
    traditions: ["sikh","muslim"],
    isDetour: true,
    detourLine: DETOUR_SULTANPUR,
    preview: "A young man walked into a river and did not come back for three days. When he emerged, he said: 'There is no Hindu, there is no Muslim.' This was the birth of Sikhism.",
    landmarks: [
      {
        id: "ber_sahib",
        name: "Gurdwara Ber Sahib",
        tradition: "sikh",
        era: "1496–1520 CE",
        latlng: [31.2162, 75.1972],
        icon: "🌳",
        story: "Guru Nanak worked here as a granary keeper for the Afghan governor. One morning, aged 27, he went to bathe in the Kali Bein river and did not return for three days. He emerged saying: 'There is no Hindu, there is no Muslim.' He resigned his post, gave away his possessions, and began his Udasis — decades of travel across the subcontinent.",
        detail: "The ancient ber (jujube) tree under which Nanak sat is still here — one of the most sacred trees in Sikhism.",
        tangible: "Living ber (jujube) tree (~500 years old); 16th-c. gurdwara complex; bathing ghat on Kali Bein; medieval granary site (Modi Khana)",
        intangible: "Guru Nanak's spiritual awakening narrative; founding philosophical declaration ('No Hindu, no Muslim'); concept of seva (selfless service) as spiritual practice"
      },
      {
        id: "kali_bein",
        name: "Kali Bein — The Sacred Rivulet",
        tradition: "sikh",
        era: "1496 CE / 2000 CE",
        latlng: [31.2200, 75.1900],
        icon: "🌊",
        story: "The 160 km rivulet where Guru Nanak received his calling had become, by 2000, a sewage drain. Then Baba Seechewal — a Sikh environmental activist — began cleaning it with volunteers. Over seven years, 40,000 people restored the Kali Bein. It flows clear again today.",
        detail: "The restoration became a model for community-led river cleaning across Punjab. The story connects Guru Nanak's 15th century revelation to 21st century environmental activism through an unbroken thread of seva.",
        tangible: "160 km restored rivulet; community-built ghats; wetland bird habitat (100+ species returned); Seechewal's eco-village model",
        intangible: "Seva as ecological practice; continuity from 15th-c. revelation to 21st-c. activism; living proof that sacred geography can be re-sanctified"
      }
    ]
  },

  {
    id: "sanghol",
    title: "Sanghol — The Forgotten Dharma",
    subtitle: "Buddhist Punjab, 3rd century BCE",
    tagline: "Ashoka's missionaries walked this road",
    gtKm: 390,
    latlng: [30.7715, 76.3980],
    zoom: 13,
    color: "#7c3aed",
    traditions: ["buddhist","hindu"],
    isDetour: true,
    detourLine: DETOUR_SANGHOL,
    preview: "Punjab had a Buddhist millennium before Islam arrived. Ashoka's missionaries, Kushan emperors, and monastic universities made this plain into a Dharma highway. Almost all of it is forgotten.",
    landmarks: [
      {
        id: "sanghol_stupa",
        name: "Sanghol Buddhist Stupa & Museum",
        tradition: "buddhist",
        era: "3rd century BCE – 2nd century CE",
        latlng: [30.7715, 76.3980],
        icon: "☸️",
        story: "Excavations at Sanghol revealed a Kushan-era railing with 120 carved panels — one of the finest Buddhist sculptural assemblages in India. Yaksha figures, floral medallions, the Wheel of Dharma. This was a major Buddhist centre on the route from Taxila to Mathura.",
        detail: "Emperor Ashoka's rock edicts speak of missionaries sent along this road. Buddhist monks walked the proto-GT Road carrying the Dharma westward to Afghanistan and eastward to China.",
        tangible: "Excavated stupa foundations; 120-panel carved Kushan railing (now in Chandigarh museum); Kushan-era terracotta figurines; monastery foundations",
        intangible: "GT Road as Buddhist Dharma highway; Kushan synthesis of Central Asian and Indian culture; Punjab's erased Buddhist millennium"
      },
      {
        id: "taxila_route",
        name: "The Taxila Connection",
        tradition: "buddhist",
        era: "500 BCE – 500 CE",
        latlng: [30.7600, 76.3800],
        icon: "☸️",
        story: "Taxila — the great Buddhist university, 40 km from today's Rawalpindi — was connected to the GT Road's precursor. Panini wrote his Sanskrit grammar here. Chandragupta Maurya studied here. The GT Road was once a Buddhist Silk Road branch — stupas every few kilometres, monks in every village.",
        detail: "The Kushans who made Sanghol a religious centre were also patrons of Gandhara art — the first human images of the Buddha came from this cultural sphere.",
        tangible: "Proto-GT Road alignment; Taxila ruins (UNESCO World Heritage, across border); Gandhara sculpture tradition; Ashokan pillar fragments found in Punjab",
        intangible: "Panini's grammar — foundation of Sanskrit linguistics; first human images of the Buddha (Gandhara school); intellectual tradition of Taxila as Asia's first university"
      }
    ]
  },

  {
    id: "ludhiana",
    title: "Ludhiana — The Sutlej Crossing",
    subtitle: "Medieval fortress to industrial capital",
    gtKm: 430,
    latlng: [30.9010, 75.8573],
    zoom: 12,
    color: "#0369a1",
    traditions: ["muslim","sikh"],
    preview: "The Sutlej River was once a political border — on one side, the Sikh Empire; on the other, British India. Ludhiana controlled the crossing that determined who ruled Punjab.",
    landmarks: [
      {
        id: "lodhi_fort",
        name: "Lodhi Fort, Ludhiana",
        tradition: "muslim",
        era: "1481 CE",
        latlng: [30.9010, 75.8573],
        icon: "🏰",
        story: "Founded by Yusuf Khan Lodi, Ludhiana was a garrison town on the GT Road controlling the Sutlej crossing. The fort passed from Lodis to Mughals to Sikh Misls to Ranjit Singh's empire. The British used it as a frontier post against the Sikh Empire before annexation in 1849.",
        detail: "The 'Ludhiana Political Agency' established in 1809 after the Treaty of Amritsar divided Punjab at the Sutlej. The river was once the border between the Sikh Empire and British India.",
        tangible: "Lodhi-period fort remains; Sutlej crossing infrastructure; British Ludhiana Agency buildings (1809); Phillaur fort (Sikh-era, 1800s)",
        intangible: "Sutlej as political boundary; concept of the frontier in Punjabi identity; textile trade culture (Ludhiana as cloth city, still today)"
      }
    ]
  },

  {
    id: "amritsar",
    title: "Amritsar — The Immortal City",
    subtitle: "The Walled City of Multiple Eternities",
    tagline: "Pool of Nectar · City of Gold · Market of the World",
    gtKm: 530,
    latlng: [31.6200, 74.8765],
    zoom: 15,
    color: "#d97706",
    traditions: ["sikh","hindu","muslim"],
    isChapterCity: true,
    preview: "The walled city of Amritsar is Punjab's soul made physical. It was built around a sacred tank, shaped by devotion, scarred by empire, and divided by partition. No city in India contains more history per square metre.",
    walledCityBounds: [
      [31.6330, 74.8680], [31.6330, 74.8850],
      [31.6200, 74.8920], [31.6080, 74.8850],
      [31.6080, 74.8680], [31.6200, 74.8620],
    ],
    landmarks: [
      {
        id: "harmandir_sahib",
        name: "Harmandir Sahib — The Golden Temple",
        tradition: "sikh",
        era: "1589 CE",
        latlng: [31.6200, 74.8765],
        icon: "⭐",
        story: "Guru Arjan Dev laid the foundation stone in 1589 — inviting the Muslim Sufi saint Mian Mir of Lahore to lay it. The temple was built lower than the surrounding land — you descend to reach the divine. Four doors face four directions — open to all four castes and all four corners of the world. Maharaja Ranjit Singh covered it in 250 kg of gold in 1830.",
        detail: "The langar here feeds 100,000 people every day, without charge, without distinction. Attacked by Ahmad Shah Durrani in 1762, rebuilt within the year. Attacked in Operation Blue Star 1984. Rebuilt again. The Golden Temple does not mourn — it endures.",
        tangible: "250 kg gold-leaf facade; 150m × 150m Amrit Sarovar; four-directional doorways; white marble parkarma; Akal Takht; langar for 100,000/day",
        intangible: "Radical equality doctrine (four doors = all faiths welcome); nimrata (humility — descending to reach the divine); Sikh-Sufi founding gesture; langar as social revolution"
      },
      {
        id: "akal_takht",
        name: "Akal Takht — The Eternal Throne",
        tradition: "sikh",
        era: "1606 CE",
        latlng: [31.6202, 74.8758],
        icon: "⚜️",
        story: "Built by Guru Hargobind, the sixth Guru. The Akal Takht is the highest seat of Sikh temporal authority — its edicts bind all Sikhs worldwide. The Guru wore two swords: Miri (temporal power) and Piri (spiritual power). This concept of combined sovereignty was radical in Mughal India.",
        detail: "The Akal Takht was destroyed by Operation Blue Star in 1984 and controversially rebuilt by the Indian government. Many Sikhs regard the original — built by the community — as irreplaceable.",
        tangible: "Five-storeyed Takht structure; hukamnama (edicts) archive; historical weapons and Guru's robes; Nishan Sahib flagpoles",
        intangible: "Miri-Piri doctrine (temporal + spiritual power combined); concept of Panthic decision-making; Sikh self-governance independent of state; sovereignty through community, not dynasty"
      },
      {
        id: "amrit_sarovar",
        name: "Amrit Sarovar — The Pool of Nectar",
        tradition: "sikh",
        era: "1577 CE",
        latlng: [31.6198, 74.8762],
        icon: "🌊",
        story: "Guru Ram Das excavated this sacred tank in 1577. The town that grew around it was called 'Ramdaspur', which became Amritsar. The parkarma around the 150m × 150m sarovar is walked by tens of thousands daily — barefoot on marble that in summer reaches 50°C.",
        detail: "The entire complex is maintained by the SGPC — the world's only democratically elected management of a major world religion's central shrine.",
        tangible: "150m × 150m sacred tank; white marble parkarma; 19th-c. central causeway (palki sahib); underground spring-fed water management system",
        intangible: "Amrit (nectar of immortality) in Sikh theology; daily circumambulation as ritual time-keeping; naming of the city as founding act; SGPC as democratic religious governance"
      },
      {
        id: "jallianwala_bagh",
        name: "Jallianwala Bagh",
        tradition: "sikh",
        era: "April 13, 1919",
        latlng: [31.6213, 74.8806],
        icon: "🕊️",
        story: "On Baisakhi — the same festival day when the Khalsa was born in 1699 — General Dyer ordered soldiers to fire into a crowd of 10,000–20,000 people. 379 officially counted dead. 1,650 rounds fired. No order to stop until ammunition ran low. The bullet holes in the walls are preserved.",
        detail: "The Amritsar Massacre radicalised the independence movement. Tagore returned his knighthood. Udham Singh waited 21 years to shoot Michael O'Dwyer in London in 1940.",
        tangible: "Preserved bullet-holes in all four walls; Martyrs' Well (where people jumped to escape firing); memorial flame; 6.5-acre walled garden",
        intangible: "1919 as turning point in independence movement; Tagore's moral refusal (returned knighthood); Udham Singh's 21-year act of justice; collective Punjabi trauma memory"
      },
      {
        id: "delhi_gate_amritsar",
        name: "Delhi Gate — Entry to the Walled City",
        tradition: "sikh",
        era: "18th century",
        latlng: [31.6163, 74.8823],
        icon: "🚪",
        story: "Of the 12 gates of Amritsar's walled city, Delhi Gate faces the imperial capital. The walled city's morphology is unique: streets radiate outward from the Golden Temple like a mandala. The form of the city IS the form of devotion.",
        detail: "The bungahs (residential towers) of different Sikh misls and princely states around the temple created a unique urban ring — simultaneously sacred space, market, fortress, and inn.",
        tangible: "12 historic city gates; radial street plan; bungah (residential tower) ruins; 18th-c. urban fabric of lanes and katras",
        intangible: "Mandala city form as sacred geography; devotional urban planning; gate names encoding the directions of Sikh sovereignty"
      },
      {
        id: "ramgarhia_bunga",
        name: "Ramgarhia Bunga — Fortress-Tower",
        tradition: "sikh",
        era: "18th century",
        latlng: [31.6196, 74.8775],
        icon: "🏰",
        story: "The Ramgarhia Misl built these twin Mughal-style minarets flanking a gateway within the Golden Temple complex itself. Jassa Singh Ramgarhia sacked Delhi in 1783 and brought back the gates of the Red Fort as trophies. The minarets use Mughal vocabulary in a Sikh sacred space — architectural syncretism made visible.",
        detail: "The Ramgarhia Sikhs (carpenter caste) were one of the most militarily powerful misls of the 18th century, using their architectural skills to build both forts and sacred structures.",
        tangible: "Twin Mughal-style minarets inside temple complex; captured Red Fort gates (historical trophies); fortified residential tower architecture",
        intangible: "Mughal architectural vocabulary absorbed into Sikh sacred space; architectural trophy as political statement; craftsman-warrior identity"
      },
      {
        id: "hall_bazaar_amritsar",
        name: "Hall Bazaar & the Karkhana Quarter",
        tradition: "sikh",
        era: "18th–19th century",
        latlng: [31.6230, 74.8800],
        icon: "🏪",
        story: "Amritsar became the commercial capital of Punjab under the Sikh Empire. The katras (market precincts) specialised in different trades: cloth, gold, spices, weapons. Phulkari embroidery and pashmina shawl trade made Amritsar a luxury hub of the Silk Road's terminal.",
        detail: "The walled city still has the highest density of traditional craftspeople in Punjab — though the trades are shrinking with each generation.",
        tangible: "18th-c. katra (specialised market) urban structure; Phulkari embroidery workshops; gold and silver bazaars; 19th-c. havelis with painted facades",
        intangible: "Phulkari as women's art encoding life events; oral craft knowledge transmission; Amritsar as Silk Road terminal market; city as marketplace of cultures"
      },
      {
        id: "durgiana_temple",
        name: "Durgiana Temple — Hindu Amritsar",
        tradition: "hindu",
        era: "16th century",
        latlng: [31.6248, 74.8835],
        icon: "🛕",
        story: "Built in the style of the Golden Temple — with a tank, a causeway, and a gilded sanctum — the Durgiana Mandir marks the site where Lava and Kusha (sons of Ram and Sita) were born, per the Valmiki Ramayana. Two nearly identical sacred complexes, separated by faith traditions, say everything about Amritsar's character.",
        detail: "The walled city's street names still carry Hindu, Muslim, and Sikh references layered on each other: Gurubazaar, Islamabad, Ram Bagh. The city was always religiously plural.",
        tangible: "Temple tank and causeway mirroring Golden Temple plan; gilded shikhara sanctum; Valmiki Ramayana site marker; silver-worked main gate",
        intangible: "Shared sacred topology across faiths (two temples, two tanks, one city); Lava-Kusha birth myth; Ramayana as living landscape"
      },
      {
        id: "mosque_khairuddin",
        name: "Masjid Khairuddin — Muslim Amritsar",
        tradition: "muslim",
        era: "1876 CE",
        latlng: [31.6225, 74.8792],
        icon: "🕌",
        story: "Amritsar had a thriving Muslim population until 1947. The Masjid Khairuddin in Hall Bazaar, the Masjid Lat Wali near the Golden Temple — all speak of a city that was Sikh in character but pluralist in composition. In 1947, within weeks, its Muslim population had fled or been killed.",
        detail: "The empty mosques of Amritsar are among the most poignant heritage sites in Punjab. Some became storehouses, some were converted, some are now protected monuments. Walking through the Muslim quarter is to walk through an absence.",
        tangible: "19th-c. mosque structure; original mihrab and minaret; carved stonework; Muslim-quarter urban fabric (mosques, dargahs, havelis)",
        intangible: "Muslim Amritsar before 1947 — an erased presence; the 'absent presence' of Partition trauma; empty mosque as heritage of loss and longing"
      },
      {
        id: "peoples_museum",
        name: "People's Museum & Heritage Interpretation Centre",
        tradition: "sikh",
        era: "Proposed",
        latlng: [31.6188, 74.8748],
        icon: "🏛️",
        story: "A proposed interpretive centre for the Walled City of Amritsar that reimagines the city itself as the museum. Each lane, each gate, each well, each haveli becomes an exhibit. The 'People's Museum' foregrounds ordinary lives — the water-carrier, the embroiderer, the trader — alongside kings and battles.",
        detail: "The concept includes mapping of intangible heritage: oral traditions, craft knowledge, festival routes, and community memories that don't appear in any archive. The city's identity crisis — between tourist destination, living neighbourhood, and heritage monument — makes such interpretation urgent.",
        tangible: "Proposed: adaptive reuse of historic building; oral history archive; living craft demonstration spaces; intangible heritage maps of lanes and katras",
        intangible: "Concept of the city as the museum; people's history vs. monument history; intangible heritage mapping as practice; community memory as cultural asset"
      },
      {
        id: "ram_bagh",
        name: "Ram Bagh — Ranjit Singh's Summer Palace",
        tradition: "sikh",
        era: "1831 CE",
        latlng: [31.6320, 74.8770],
        icon: "🌺",
        story: "Maharaja Ranjit Singh's summer palace holds a museum of his empire's artefacts — the armour, the paintings, the maps of a kingdom that stretched from the Khyber Pass to the Sutlej. Ranjit Singh held together Sikhs, Hindus, Muslims, and Europeans through personality, pragmatism, and diplomacy.",
        detail: "Ranjit Singh employed French, Italian, and American generals. His chief minister was Hindu, his foreign minister Muslim, his artillery chief Italian-American. The Sikh Empire was, briefly, one of the most cosmopolitan states in Asia.",
        tangible: "19th-c. Mughal-style garden palace; museum of Sikh Empire objects (armour, maps, paintings, royal regalia); original cannons",
        intangible: "Sikh Empire's cosmopolitan statecraft; concept of secular Sikh sovereignty; Ranjit Singh as exemplar of pluralist rule; 'the Lion of Punjab' as living legend"
      },
      {
        id: "partition_museum",
        name: "Partition Museum, Town Hall",
        tradition: "hindu",
        era: "2017 CE",
        latlng: [31.6254, 74.8825],
        icon: "🕊️",
        story: "The world's first museum dedicated to the 1947 Partition, housed in Amritsar's colonial Town Hall. Oral histories, objects, photographs, letters. 15 million displaced. 200,000–2,000,000 killed. It holds space for grief from all communities: Hindu, Muslim, Sikh.",
        detail: "The GT Road was one of the main channels of the partition migration — in both directions simultaneously. Amritsar was the first city refugees reached on the Indian side.",
        tangible: "1930s colonial Town Hall building; oral history archive (1,000+ survivor testimonies); partition-era objects, letters, photographs; interactive memorial installations",
        intangible: "GT Road as corridor of mass migration; 'muhajir' (refugee) identity across Hindu, Muslim, Sikh; 1947 as wound still open; shared grief as shared heritage"
      }
    ]
  },

  {
    id: "wagah",
    title: "Wagah Border — The Line Across the Road",
    subtitle: "Where the Grand Trunk Road was cut in two",
    tagline: "One road, one culture, one wound",
    gtKm: 560,
    latlng: [31.6045, 74.5720],
    zoom: 14,
    color: "#be123c",
    traditions: ["sikh","muslim","hindu"],
    preview: "The GT Road continues straight into Pakistan. The border was drawn by a man who had never visited India, in 36 days. Lahore is 30 km away. The road remembers no partition.",
    landmarks: [
      {
        id: "wagah_ceremony",
        name: "Beating Retreat Ceremony, Wagah–Attari",
        tradition: "sikh",
        era: "1959 CE – Present",
        latlng: [31.6045, 74.5720],
        icon: "🚩",
        story: "Every evening, soldiers from India's BSF and Pakistan's Rangers perform a synchronised lowering of flags. The GT Road continues on the other side toward Lahore, 30 km away. The road itself remembers no partition.",
        detail: "Before 1947, Amritsar and Lahore were twin cities — 50 km apart, connected by the GT Road and a shared culture. The partition line was drawn by Cyril Radcliffe in 36 days.",
        tangible: "1947 Radcliffe Line border post; flag-lowering ceremonial stands; shared border gate architecture; the unbroken road surface continuing into Pakistan",
        intangible: "GT Road's continuity despite partition; the ceremony as displaced ritual of unity; Lahore 30km away across a political wound; Punjabi language and culture undivided by the border"
      }
    ]
  }
];
