/* ============================= DATA ============================= */
const T = {
  en: {
    welcomeSub: "Choose the language you're most comfortable with. You can describe what you see in your own words, any time.",
    langName: {hi:"हिन्दी", en:"English", hinglish:"Hinglish"},
    langSub: {hi:"शुद्ध हिन्दी में", en:"Plain English", hinglish:"Hindi + English mix"},
    introEyebrow: "ORIENTATION",
    introTitle: "How this works",
    introBody: "You'll see all 10 official inkblot plates, one at a time. Drag the blot to rotate it — turn it any way you like before answering. Pick from the options, or type your own answer in the box below — the text box is always there for you. At the end, you'll get a short reflection based on everything you saw.",
    introStart: "Begin the session",
    cardEyebrow: n => `CARD ${n} OF 10`,
    cardPrompt: "What could this be? Rotate it however you like.",
    hint: "Drag anywhere on the blot to rotate it",
    rotateLabel: "Rotate",
    reset: "Reset",
    optionsPrompt: "Pick the closest match, if one fits:",
    orWrite: "Or write it in your own words",
    otherPlaceholder: "Describe what you see, in your own words…",
    useAnswer: "Use this answer →",
    reportEyebrow: "CASE FILE",
    reportTitle: "Your Inkblot Report",
    reportMeta1: "10 cards reviewed",
    reportMeta2: n => `Session · ${n}`,
    themesLabel: "What you saw most",
    quotesLabel: "In your own words",
    narrativeLabel: "A few reflections",
    disclaimer: "This is a lighthearted, self-reflection exercise — not a clinical diagnosis. A real Rorschach assessment is administered and scored by a trained psychologist using a formal system. Treat these reflections as playful pattern-noticing, not a medical or psychological result. Plate images are the original 1921 Rorschach plates, public domain.",
    restart: "Start a new session",
    downloadPdf: "Download as PDF",
    downloadDoc: "Download as Word (.doc)",
    loading: "Reading through your session…",
    apiNote: "Generated with Claude, based only on what you saw and wrote.",
    apiError: "Couldn't reach Claude just now — showing a local summary instead.",
    tCard:"Card", tResponse:"Response", tLocation:"Location", tDeterminant:"Determinant", tContent:"Content", tPopular:"Popular", tNote:"Note", tOrientation:"Orientation",
    spectrumLabel: "Your reading style", spectrumYou: "You",
    spectrumCaption: "Where your answers landed, from reading shapes very literally to reading them very symbolically — just a fun pattern, not a measurement of anything serious.",
    spectrumSegs: ["Very Literal","Grounded","Balanced","Imaginative","Highly Symbolic"],
  },
  hi: {
    welcomeSub: "जिस भाषा में आप सहज हों, वह चुनिए। आप जब चाहें अपने शब्दों में बता सकते हैं कि आपको क्या दिख रहा है।",
    langName: {hi:"हिन्दी", en:"English", hinglish:"Hinglish"},
    langSub: {hi:"शुद्ध हिन्दी में", en:"सीधी अंग्रेज़ी में", hinglish:"हिन्दी + अंग्रेज़ी मिक्स"},
    introEyebrow: "जानकारी",
    introTitle: "यह कैसे काम करता है",
    introBody: "आपको सभी 10 असली इंकब्लॉट प्लेट एक-एक करके दिखाई जाएँगी। धब्बे को घुमाने के लिए उसे खींचिए — जवाब देने से पहले जैसे चाहें घुमा लीजिए। दिए गए विकल्पों में से चुनिए, या नीचे दिए बॉक्स में अपने शब्दों में लिखिए — यह बॉक्स हमेशा मौजूद रहेगा। अंत में आपको एक संक्षिप्त रिपोर्ट मिलेगी।",
    introStart: "सेशन शुरू करें",
    cardEyebrow: n => `कार्ड ${n} / 10`,
    cardPrompt: "आपको इसमें क्या दिख रहा है? इसे जैसे चाहें घुमाइए।",
    hint: "धब्बे को घुमाने के लिए उस पर उंगली/माउस से खींचिए",
    rotateLabel: "घुमाएँ",
    reset: "रीसेट",
    optionsPrompt: "अगर कोई विकल्प सही लगे तो चुनिए:",
    orWrite: "या अपने शब्दों में लिखिए",
    otherPlaceholder: "अपने शब्दों में लिखिए कि आपको क्या दिख रहा है…",
    useAnswer: "यह जवाब इस्तेमाल करें →",
    reportEyebrow: "केस फ़ाइल",
    reportTitle: "आपकी इंकब्लॉट रिपोर्ट",
    reportMeta1: "10 कार्ड पूरे हुए",
    reportMeta2: n => `सेशन · ${n}`,
    themesLabel: "आपको सबसे ज़्यादा क्या दिखा",
    quotesLabel: "आपके अपने शब्दों में",
    narrativeLabel: "कुछ विचार",
    disclaimer: "यह एक हल्का-फुल्का, आत्म-चिंतन वाला अभ्यास है — यह कोई क्लिनिकल निदान नहीं है। असली रोर्शाक टेस्ट एक प्रशिक्षित मनोवैज्ञानिक द्वारा एक औपचारिक प्रणाली से लिया और जांचा जाता है। इन विचारों को केवल मनोरंजक अवलोकन समझें। यहाँ दी गई तस्वीरें असली 1921 की रोर्शाक प्लेट हैं, जो अब पब्लिक डोमेन में हैं।",
    restart: "नया सेशन शुरू करें",
    downloadPdf: "PDF के रूप में डाउनलोड करें",
    downloadDoc: "Word (.doc) के रूप में डाउनलोड करें",
    loading: "आपके सेशन को पढ़ा जा रहा है…",
    apiNote: "यह Claude द्वारा तैयार किया गया है, केवल आपके देखे और लिखे के आधार पर।",
    apiError: "अभी Claude तक नहीं पहुँच पाए — इसके बजाय एक लोकल सारांश दिखाया जा रहा है।",
    tCard:"कार्ड", tResponse:"जवाब", tLocation:"लोकेशन", tDeterminant:"डिटरमिनेंट", tContent:"कंटेंट", tPopular:"पॉपुलर", tNote:"नोट", tOrientation:"दिशा",
    spectrumLabel: "आपकी सोचने की शैली", spectrumYou: "आप",
    spectrumCaption: "आपके जवाब आकारों को कितना सीधा या कितना प्रतीकात्मक रूप से पढ़ने की ओर झुके — यह बस एक मज़ेदार पैटर्न है, कोई गंभीर मापदंड नहीं।",
    spectrumSegs: ["बहुत शब्दशः","ज़मीन से जुड़े","संतुलित","कल्पनाशील","अत्यंत प्रतीकात्मक"],
  },
  hinglish: {
    welcomeSub: "Jis language me aap comfortable ho, wo choose kariye. Aap jab chaho apne words me bata sakte ho ki aapko kya dikh raha hai.",
    langName: {hi:"हिन्दी", en:"English", hinglish:"Hinglish"},
    langSub: {hi:"Pure Hindi me", en:"Plain English me", hinglish:"Hindi + English mix"},
    introEyebrow: "JAANKARI",
    introTitle: "Yeh kaise kaam karta hai",
    introBody: "Aapko saare 10 official inkblot plates ek-ek karke dikhaye jayenge. Blot ko rotate karne ke liye usse drag kijiye — answer dene se pehle jaise chaho ghuma lijiye. Diye gaye options me se choose kijiye, ya neeche wale box me apne words me likhiye — yeh box hamesha available rahega. Last me aapko ek short report milegi.",
    introStart: "Session shuru kariye",
    cardEyebrow: n => `CARD ${n} / 10`,
    cardPrompt: "Isme aapko kya dikh raha hai? Jaise chaho ghumaiye.",
    hint: "Blot ko rotate karne ke liye usspe drag kijiye",
    rotateLabel: "Rotate",
    reset: "Reset",
    optionsPrompt: "Agar koi option sahi lage to choose kijiye:",
    orWrite: "Ya apne words me likhiye",
    otherPlaceholder: "Apne words me likhiye ki aapko kya dikh raha hai…",
    useAnswer: "Yeh answer use karein →",
    reportEyebrow: "CASE FILE",
    reportTitle: "Aapki Inkblot Report",
    reportMeta1: "10 cards complete",
    reportMeta2: n => `Session · ${n}`,
    themesLabel: "Aapko sabse zyada kya dikha",
    quotesLabel: "Aapke apne shabdon mein",
    narrativeLabel: "Kuch reflections",
    disclaimer: "Yeh ek halka-phulka, self-reflection exercise hai — koi clinical diagnosis nahi hai. Ek real Rorschach test trained psychologist dwara formal system se administer aur score kiya jaata hai. In reflections ko sirf playful pattern-noticing samjhiye. Yahan di gayi images asli 1921 ki Rorschach plates hain, jo ab public domain me hain.",
    restart: "Naya session shuru karein",
    downloadPdf: "PDF ke roop me download karein",
    downloadDoc: "Word (.doc) ke roop me download karein",
    loading: "Aapke session ko padha ja raha hai…",
    apiNote: "Yeh Claude ne banaya hai, sirf aapke dekhe aur likhe ke basis par.",
    apiError: "Abhi Claude tak nahi pahunch paye — iski jagah ek local summary dikhayi ja rahi hai.",
    tCard:"Card", tResponse:"Response", tLocation:"Location", tDeterminant:"Determinant", tContent:"Content", tPopular:"Popular", tNote:"Note", tOrientation:"Orientation",
    spectrumLabel: "Aapki reading style", spectrumYou: "Aap",
    spectrumCaption: "Aapke answers shapes ko kitna literally ya kitna symbolically padhne ki taraf leaned — yeh bas ek fun pattern hai, koi serious measurement nahi.",
    spectrumSegs: ["Bahut Literal","Grounded","Balanced","Imaginative","Highly Symbolic"],
  }
};

/* Card orientation symbol, based on how far the card was rotated from upright.
   ^ = upright, > = turned so top points right, v = upside-down, < = turned so top points left */
function orientationSymbol(rotationDeg){
  const r = ((Math.round(rotationDeg/90)*90) % 360 + 360) % 360;
  return { 0:'^', 90:'>', 180:'v', 270:'<' }[r];
}

/* Playful, non-clinical "literal <-> symbolic" position based on which themes
   showed up more: concrete/pattern-naming vs. mood/motion/tension readings.
   Purely descriptive — not a measurement of anything serious. */
function computeSpectrum(themeCounts){
  const concrete = (themeCounts.object||0) + (themeCounts.pattern||0);
  const abstract  = (themeCounts.emotion||0) + (themeCounts.movement||0) + (themeCounts.conflict||0);
  let pct = 50 + (abstract - concrete) * 11;
  pct = Math.max(6, Math.min(94, pct));
  const segIndex = Math.min(4, Math.floor(pct/20));
  return { pct, segIndex };
}

const THEME_META = {
  animal:   { en:"Animals & creatures",     hi:"जानवर व जीव",          hinglish:"Animals & creatures" },
  human:    { en:"People & faces",          hi:"इंसान व चेहरे",        hinglish:"Log & chehre" },
  nature:   { en:"Nature & landscape",      hi:"प्रकृति व दृश्य",       hinglish:"Nature & landscape" },
  object:   { en:"Objects & tools",         hi:"वस्तुएँ व औज़ार",       hinglish:"Objects & cheezein" },
  emotion:  { en:"Mood & atmosphere",       hi:"भाव व माहौल",          hinglish:"Mood & feel" },
  conflict: { en:"Tension & conflict",      hi:"तनाव व टकराव",         hinglish:"Tension & conflict" },
  movement: { en:"Motion & energy",         hi:"गति व ऊर्जा",          hinglish:"Movement & energy" },
  pattern:  { en:"Symmetry & structure",    hi:"समरूपता व संरचना",     hinglish:"Symmetry & structure" }
};

function fp(name){ return `https://commons.wikimedia.org/wiki/Special:FilePath/${name}`; }

// 10 official plates, public domain (Hermann Rorschach, 1921)
const CARDS = [
  { img: fp("Rorschach_blot_01.jpg"),
    options:[
      {theme:"human",   en:"A smashed body", hi:"कुचला हुआ शरीर", hinglish:"Kuchla hua body"},
      {theme:"animal",  en:"A bat or a butterfly", hi:"चमगादड़ या तितली", hinglish:"Ek bat ya butterfly"},
      {theme:"human",   en:"Legs", hi:"टांगें", hinglish:"Taangein"},
      {theme:"animal",  en:"An alligator's head", hi:"मगरमच्छ का सिर", hinglish:"Magarmach ka sir"},
      {theme:"object",  en:"An X-ray picture", hi:"एक्स-रे तस्वीर", hinglish:"X-ray jaisi picture"},
      {theme:"nature",  en:"Black clouds", hi:"काले बादल", hinglish:"Kaale clouds"},
      {theme:"pattern", en:"Something squashed", hi:"कुछ कुचला हुआ", hinglish:"Kuch squashed sa"},
      {theme:"pattern", en:"Nothing at all", hi:"कुछ भी नहीं", hinglish:"Kuch bhi nahi"},
      {theme:"human",   en:"A policeman", hi:"एक पुलिसवाला", hinglish:"Ek policeman"},
      {theme:"object",  en:"A pair of pliers", hi:"एक प्लायर (सरौता)", hinglish:"Ek pliers/sarauta"}
    ]
  },
  { img: fp("Rorschach_blot_02.jpg"),
    options:[
      {theme:"human",   en:"Little faces on the sides", hi:"किनारों पर छोटे चेहरे", hinglish:"Kinaron pe chhote chehre"},
      {theme:"human",   en:"Two clowns", hi:"दो जोकर", hinglish:"Do clowns"},
      {theme:"object",  en:"A white top", hi:"एक सफ़ेद ऊपरी हिस्सा", hinglish:"Ek white upper part"},
      {theme:"pattern", en:"Nothing at all", hi:"कुछ भी नहीं", hinglish:"Kuch bhi nahi"},
      {theme:"pattern", en:"Red and black ink", hi:"लाल और काली स्याही", hinglish:"Red aur black ink"},
      {theme:"animal",  en:"A bug someone stepped on", hi:"कुचला हुआ कीड़ा", hinglish:"Kisi ne kuchla hua bug"},
      {theme:"animal",  en:"Two elephants", hi:"दो हाथी", hinglish:"Do elephants"},
      {theme:"animal",  en:"Two Scottie dogs", hi:"दो स्कॉटी कुत्ते", hinglish:"Do Scottie dogs"},
      {theme:"movement",en:"A bursting bomb", hi:"फटता हुआ बम", hinglish:"Fatta hua bomb"},
      {theme:"human",   en:"A bloody spinal column", hi:"खून से लथपथ रीढ़ की हड्डी", hinglish:"Khoon wali spinal column"}
    ]
  },
  { img: fp("Rorschach_blot_03.jpg"),
    options:[
      {theme:"emotion", en:"Spots of blood and paint", hi:"खून और रंग के धब्बे", hinglish:"Khoon aur paint ke spots"},
      {theme:"pattern", en:"Just colored spots", hi:"बस रंगीन धब्बे", hinglish:"Bas colored spots"},
      {theme:"object",  en:"Meat in a butcher shop", hi:"कसाई की दुकान का गोश्त", hinglish:"Kasai ki dukaan ka meat"},
      {theme:"animal",  en:"A colored butterfly", hi:"एक रंगीन तितली", hinglish:"Ek colored butterfly"},
      {theme:"animal",  en:"Monkeys hanging by their tails", hi:"पूंछ से लटके बंदर", hinglish:"Poonch se latke monkeys"},
      {theme:"animal",  en:"Two birds", hi:"दो पक्षी", hinglish:"Do birds"},
      {theme:"pattern", en:"Nothing at all", hi:"कुछ भी नहीं", hinglish:"Kuch bhi nahi"},
      {theme:"object",  en:"A red bow-tie", hi:"एक लाल बो-टाई", hinglish:"Ek red bow-tie"},
      {theme:"human",   en:"Part of my body", hi:"मेरे शरीर का हिस्सा", hinglish:"Mere body ka part"},
      {theme:"human",   en:"Two men", hi:"दो आदमी", hinglish:"Do aadmi"}
    ]
  },
  { img: fp("Rorschach_blot_04.jpg"),
    options:[
      {theme:"object",  en:"An X-ray picture", hi:"एक्स-रे तस्वीर", hinglish:"X-ray jaisi picture"},
      {theme:"animal",  en:"A big gorilla", hi:"एक बड़ा गोरिल्ला", hinglish:"Ek bada gorilla"},
      {theme:"pattern", en:"A nasty, dirty mess", hi:"गंदी, बिगड़ी हुई चीज़", hinglish:"Ek gandi, dirty mess"},
      {theme:"nature",  en:"A burnt mass", hi:"जला हुआ ढेर", hinglish:"Jala hua mass"},
      {theme:"animal",  en:"The head of an animal", hi:"किसी जानवर का सिर", hinglish:"Kisi animal ka sir"},
      {theme:"object",  en:"An animal skin", hi:"जानवर की खाल", hinglish:"Animal ki khaal"},
      {theme:"pattern", en:"Nothing at all", hi:"कुछ भी नहीं", hinglish:"Kuch bhi nahi"},
      {theme:"object",  en:"A pair of boots", hi:"एक जोड़ी बूट", hinglish:"Ek pair boots"},
      {theme:"human",   en:"A man in a fur coat", hi:"रोएँदार कोट पहने आदमी", hinglish:"Fur coat pehne hua aadmi"},
      {theme:"human",   en:"Lungs and a chest", hi:"फेफड़े और छाती", hinglish:"Lungs aur chest"}
    ]
  },
  { img: fp("Rorschach_blot_05.jpg"),
    options:[
      {theme:"human",   en:"Two people", hi:"दो लोग", hinglish:"Do log"},
      {theme:"animal",  en:"The pincers of a crab", hi:"केकड़े के डंक/पंजे", hinglish:"Crab ke pincers"},
      {theme:"object",  en:"A military emblem", hi:"सैनिक चिन्ह", hinglish:"Military emblem"},
      {theme:"object",  en:"An X-ray picture", hi:"एक्स-रे तस्वीर", hinglish:"X-ray jaisi picture"},
      {theme:"nature",  en:"Crumbling cliffs", hi:"ढहती हुई चट्टानें", hinglish:"Girti hui cliffs"},
      {theme:"pattern", en:"A dirty mess", hi:"गंदी सी चीज़", hinglish:"Ek dirty mess"},
      {theme:"human",   en:"Part of my body", hi:"मेरे शरीर का हिस्सा", hinglish:"Mere body ka part"},
      {theme:"human",   en:"A pelvis", hi:"कमर की हड्डी (पेल्विस)", hinglish:"Pelvis (kamar ki haddi)"},
      {theme:"pattern", en:"Nothing at all", hi:"कुछ भी नहीं", hinglish:"Kuch bhi nahi"},
      {theme:"animal",  en:"A bat", hi:"एक चमगादड़", hinglish:"Ek bat"}
    ]
  },
  { img: fp("Rorschach_blot_06.jpg"),
    options:[
      {theme:"pattern", en:"Nothing at all", hi:"कुछ भी नहीं", hinglish:"Kuch bhi nahi"},
      {theme:"nature",  en:"A leaf", hi:"एक पत्ता", hinglish:"Ek leaf"},
      {theme:"pattern", en:"A splattered mess", hi:"छिटका हुआ रंग", hinglish:"Splattered mess"},
      {theme:"animal",  en:"A dragonfly or butterfly", hi:"ड्रैगनफ्लाई या तितली", hinglish:"Dragonfly ya butterfly"},
      {theme:"object",  en:"Two kings' crowns", hi:"दो राजाओं के ताज", hinglish:"Do raja ke crown"},
      {theme:"animal",  en:"The head of a snake", hi:"सांप का सिर", hinglish:"Saanp ka sir"},
      {theme:"pattern", en:"An oil spill", hi:"तेल का रिसाव", hinglish:"Oil spill"},
      {theme:"human",   en:"Sex organs", hi:"गुप्तांग", hinglish:"Sex organs"},
      {theme:"animal",  en:"A cat's whiskers", hi:"बिल्ली की मूंछें", hinglish:"Cat ki whiskers"},
      {theme:"object",  en:"A fur rug", hi:"रोएँदार गलीचा", hinglish:"Fur wala rug"}
    ]
  },
  { img: fp("Rorschach_blot_07.jpg"),
    options:[
      {theme:"human",   en:"Two women talking", hi:"बातें करती दो महिलाएँ", hinglish:"Baatein karti do women"},
      {theme:"animal",  en:"A frog someone stepped on", hi:"कुचला हुआ मेंढक", hinglish:"Kuchla hua frog"},
      {theme:"human",   en:"Faces with big noses", hi:"बड़ी नाक वाले चेहरे", hinglish:"Badi naak wale faces"},
      {theme:"pattern", en:"Nothing at all", hi:"कुछ भी नहीं", hinglish:"Kuch bhi nahi"},
      {theme:"nature",  en:"Dirty snow or slush", hi:"गंदी बर्फ या कीचड़", hinglish:"Dirty snow ya slush"},
      {theme:"human",   en:"Parts of my body", hi:"मेरे शरीर के हिस्से", hinglish:"Mere body ke parts"},
      {theme:"nature",  en:"A burning mass and smoke", hi:"जलता हुआ ढेर और धुआं", hinglish:"Jalta hua mass aur smoke"},
      {theme:"object",  en:"Statues", hi:"मूर्तियाँ", hinglish:"Statues"},
      {theme:"movement",en:"Dogs or children playing", hi:"खेलते कुत्ते या बच्चे", hinglish:"Khelte dogs ya bachche"},
      {theme:"object",  en:"A chandelier or lamp", hi:"झूमर या लैंप", hinglish:"Chandelier ya lamp"}
    ]
  },
  { img: fp("Rorschach_blot_08.jpg"),
    options:[
      {theme:"nature",  en:"Clouds in strange colors", hi:"अजीब रंगों वाले बादल", hinglish:"Ajeeb colors wale clouds"},
      {theme:"object",  en:"An emblem or coat of arms", hi:"चिन्ह या कोट ऑफ आर्म्स", hinglish:"Emblem ya coat of arms"},
      {theme:"object",  en:"Two blue cushions", hi:"दो नीले कुशन", hinglish:"Do blue cushions"},
      {theme:"animal",  en:"Frogs or lizards", hi:"मेंढक या छिपकली", hinglish:"Frogs ya lizards"},
      {theme:"animal",  en:"A butterfly", hi:"एक तितली", hinglish:"Ek butterfly"},
      {theme:"animal",  en:"A crab", hi:"एक केकड़ा", hinglish:"Ek crab"},
      {theme:"pattern", en:"Nothing at all", hi:"कुछ भी नहीं", hinglish:"Kuch bhi nahi"},
      {theme:"human",   en:"The inside of a mouth", hi:"मुँह के अंदर का हिस्सा", hinglish:"Mouth ke andar ka part"},
      {theme:"object",  en:"A picture taken before an operation", hi:"ऑपरेशन से पहले की तस्वीर", hinglish:"Operation se pehle ki picture"},
      {theme:"human",   en:"Shoulders, lungs, and a stomach", hi:"कंधे, फेफड़े और पेट", hinglish:"Shoulders, lungs aur stomach"}
    ]
  },
  { img: fp("Rorschach_blot_09.jpg"),
    options:[
      {theme:"nature",  en:"A forest burning", hi:"जलता हुआ जंगल", hinglish:"Jalta hua forest"},
      {theme:"pattern", en:"Nothing at all", hi:"कुछ भी नहीं", hinglish:"Kuch bhi nahi"},
      {theme:"object",  en:"A candle", hi:"एक मोमबत्ती", hinglish:"Ek candle"},
      {theme:"animal",  en:"Deer or elk with antlers", hi:"सींग वाले हिरण", hinglish:"Antlers wale deer/elk"},
      {theme:"human",   en:"Two witches", hi:"दो चुड़ैलें", hinglish:"Do witches"},
      {theme:"human",   en:"Intestines and stomach", hi:"आंतें और पेट", hinglish:"Intestines aur stomach"},
      {theme:"pattern", en:"Spilled paint", hi:"बिखरा हुआ रंग", hinglish:"Spilled paint"},
      {theme:"nature",  en:"Flowers or sea plants", hi:"फूल या समुद्री पौधे", hinglish:"Flowers ya sea plants"},
      {theme:"human",   en:"Bloody hands", hi:"खून से सने हाथ", hinglish:"Khoon se sane haath"},
      {theme:"animal",  en:"Seahorses or lobsters", hi:"सीहॉर्स या लॉबस्टर", hinglish:"Seahorses ya lobsters"}
    ]
  },
  { img: fp("Rorschach_blot_10.jpg"),
    options:[
      {theme:"human",   en:"Two people", hi:"दो लोग", hinglish:"Do log"},
      {theme:"pattern", en:"Nothing at all", hi:"कुछ भी नहीं", hinglish:"Kuch bhi nahi"},
      {theme:"nature",  en:"Spring or fall", hi:"बहार या पतझड़", hinglish:"Spring ya patjhad"},
      {theme:"animal",  en:"Insects or spiders", hi:"कीड़े या मकड़ियाँ", hinglish:"Insects ya spiders"},
      {theme:"movement",en:"Dogs playing", hi:"खेलते कुत्ते", hinglish:"Khelte dogs"},
      {theme:"nature",  en:"A garden with flowers", hi:"फूलों वाला बगीचा", hinglish:"Phoolon wala garden"},
      {theme:"object",  en:"A child's painting", hi:"बच्चे की पेंटिंग", hinglish:"Bachche ki painting"},
      {theme:"pattern", en:"Colored ink", hi:"रंगीन स्याही", hinglish:"Colored ink"},
      {theme:"human",   en:"Teeth and jaws", hi:"दांत और जबड़े", hinglish:"Teeth aur jaws"},
      {theme:"human",   en:"Bones or a skeleton", hi:"हड्डियाँ या कंकाल", hinglish:"Bones ya skeleton"}
    ]
  }
];

/* ============================= STATE ============================= */
let lang = null;
let cardIndex = 0;
let rotation = 0;
const responses = [];

const stage = document.getElementById('stage');
function t(key, ...args){
  const v = T[lang][key];
  return typeof v === 'function' ? v(...args) : v;
}

/* ============================= RENDER: WELCOME ============================= */
function renderWelcome(){
  lang = 'hinglish';
  stage.innerHTML = `
    <div class="card fade-in">
      <div class="eyebrow">SESSION SETUP</div>
      <h1 class="display">Rorschach Inkblot Test</h1>
      <p class="sub">Hindi, English, ya Hinglish — jisme aap comfortable ho, wahi chuniye. आप जिस भाषा में सहज हों, वही चुनिए।</p>
      <div class="lang-grid">
        ${['hi','en','hinglish'].map(l => `
          <button class="lang-btn" data-lang="${l}">
            <div class="name">${T[l].langName[l]}</div>
            <div class="sub">${T[l].langSub[l]}</div>
          </button>
        `).join('')}
      </div>
    </div>
  `;
  stage.querySelectorAll('.lang-btn').forEach(b=>{
    b.addEventListener('click', ()=>{ lang = b.dataset.lang; renderIntro(); });
  });
}

/* ============================= RENDER: INTRO ============================= */
function renderIntro(){
  stage.innerHTML = `
    <div class="card fade-in">
      <div class="eyebrow">${t('introEyebrow')}</div>
      <h1 class="display">${t('introTitle')}</h1>
      <p class="sub">${t('introBody')}</p>
      <div class="btn-row">
        <button class="btn primary" id="startBtn">${t('introStart')} →</button>
      </div>
    </div>
  `;
  document.getElementById('startBtn').addEventListener('click', ()=>{
    cardIndex = 0; responses.length = 0; renderCard();
  });
}

/* ============================= RENDER: CARD ============================= */
function renderCard(){
  rotation = 0;
  const n = cardIndex + 1;
  const card = CARDS[cardIndex];
  const pct = Math.round((cardIndex/10)*100);

  stage.innerHTML = `
    <div class="card fade-in">
      <div class="counter">
        <span>${t('cardEyebrow', n)}</span>
        <span>${pct}%</span>
      </div>
      <div class="progress-track"><div class="progress-fill" id="progFill" style="width:${pct}%"></div></div>

      <p class="prompt" style="margin-top:20px;">${t('cardPrompt')}</p>

      <div class="blot-wrap" id="blotWrap">
        <img src="${card.img}" alt="Rorschach plate ${n}" draggable="false">
      </div>
      <div class="blot-hint">${t('hint')}</div>

      <div class="rotate-row">
        <span class="rotate-label">${t('rotateLabel')}</span>
        <input type="range" id="rotSlider" min="0" max="359" value="0">
        <button class="reset-btn" id="resetRot">${t('reset')}</button>
      </div>

      <p class="prompt">${t('optionsPrompt')}</p>
      <div class="options" id="optionsList">
        ${card.options.map((opt,i)=>`
          <button class="btn opt-btn" data-idx="${i}"><span>${opt[lang]}</span></button>
        `).join('')}
      </div>

      <div class="divider">${t('orWrite')}</div>
      <textarea id="otherText" placeholder="${t('otherPlaceholder')}"></textarea>
      <div class="btn-row">
        <button class="btn primary" id="otherSubmit">${t('useAnswer')}</button>
      </div>
    </div>
  `;

  const imgEl = stage.querySelector('.blot-wrap img');
  const wrap = document.getElementById('blotWrap');
  const slider = document.getElementById('rotSlider');
  let dragging = false;

  function applyRotation(){
    imgEl.style.transform = `rotate(${rotation}deg)`;
    slider.value = ((rotation % 360)+360)%360;
  }
  function angleFromCenter(clientX, clientY){
    const r = wrap.getBoundingClientRect();
    const cx = r.left + r.width/2, cy = r.top + r.height/2;
    return Math.atan2(clientY-cy, clientX-cx) * 180/Math.PI;
  }
  let startAngle=0, startRot=0;
  wrap.addEventListener('pointerdown', e=>{
    dragging = true; wrap.setPointerCapture(e.pointerId);
    startAngle = angleFromCenter(e.clientX, e.clientY); startRot = rotation;
  });
  wrap.addEventListener('pointermove', e=>{
    if(!dragging) return;
    const a = angleFromCenter(e.clientX, e.clientY);
    rotation = startRot + (a - startAngle);
    applyRotation();
  });
  ['pointerup','pointercancel','pointerleave'].forEach(ev=>{
    wrap.addEventListener(ev, ()=>{ dragging=false; });
  });
  slider.addEventListener('input', ()=>{ rotation = parseInt(slider.value,10); applyRotation(); });
  document.getElementById('resetRot').addEventListener('click', ()=>{ rotation = 0; applyRotation(); });

  stage.querySelectorAll('.opt-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const idx = parseInt(btn.dataset.idx,10);
      stage.querySelectorAll('.opt-btn').forEach(b=>b.classList.remove('selected'));
      btn.classList.add('selected');
      commitAndAdvance(card.options[idx].theme, card.options[idx][lang]);
    });
  });

  document.getElementById('otherSubmit').addEventListener('click', ()=>{
    const val = document.getElementById('otherText').value.trim();
    if(!val) return;
    commitAndAdvance(null, val);
  });
}

async function imgUrlToBase64(url){
  const res = await fetch(url);
  const blob = await res.blob();
  const dataUrl = await new Promise((resolve,reject)=>{
    const reader = new FileReader();
    reader.onloadend = ()=>resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
  return { mediaType: blob.type || 'image/jpeg', base64: dataUrl.split(',')[1] };
}

async function commitAndAdvance(theme, text){
  const thisCardIdx = cardIndex;
  const entry = { card: cardIndex+1, theme, text, rotation: Math.round(((rotation%360)+360)%360), imageBase64:null, imageMediaType:null };

  const isLast = cardIndex === CARDS.length - 1;
  // for free-text answers, grab the plate image so Claude can look at it too
  if(theme === null){
    try{
      const { mediaType, base64 } = await imgUrlToBase64(CARDS[thisCardIdx].img);
      entry.imageMediaType = mediaType;
      entry.imageBase64 = base64;
    }catch(e){ /* if the image fetch fails, we still keep the typed text */ }
  }
  responses.push(entry);

  if(!isLast){ cardIndex++; renderCard(); }
  else { renderLoading(); const report = await callClaudeForReport(); renderReport(report); }
}

/* ============================= RENDER: LOADING ============================= */
function renderLoading(){
  stage.innerHTML = `
    <div class="card fade-in">
      <div class="loading-wrap">
        <span class="loading-dot"></span><span class="loading-dot"></span><span class="loading-dot"></span>
        <div class="loading-text">${t('loading')}</div>
      </div>
    </div>
  `;
}

/* ============================= CLAUDE API CALL ============================= */
const REPORT_SYSTEM_PROMPT = `You are helping produce a lighthearted, entertainment-only "inkblot session report" styled like a classic ink-blot scoring sheet (columns: Location, Determinant, Content, Popular).
This is NOT a real psychological assessment. Follow these rules strictly:
- Never mention intelligence, IQ, mental illness, depression, trauma, or give any diagnosis or clinical claim.
- Location/Determinant/Content/Popular values are a PLAYFUL STYLISTIC DEVICE ONLY (short codes like W/D/Dd, F/M/FM/C/FC/FK, A/H/Ad/Hd/Nat/Obj/Art, Yes/No). Pick whichever short code loosely fits the flavor of the answer. Do not treat these as valid scientific scoring.
- "note" per row: one short warm/playful sentence (max ~16 words) reflecting on that specific answer, in the requested language.
- "narrative": 3 to 5 short paragraphs (in the requested language) of warm, playful, general reflections about patterns across all 10 answers (themes noticed, how much they rotated the cards, own-words vs picked options, etc). Keep it kind and general — never a personal diagnosis.
- Respond with ONLY valid JSON, no markdown fences, matching exactly:
{"rows":[{"card":1,"location":"...","determinant":"...","content":"...","popular":"...","note":"..."}, ... 10 items ...],"narrative":["...","..."]}`;

async function callClaudeForReport(){
  try{
    const langNote = {hi:"Hindi (Devanagari script)", en:"English", hinglish:"Hinglish (Roman script, Hindi+English mix)"}[lang];
    let promptText = `Write everything in: ${langNote}.\n\nHere are the 10 answers from an inkblot session, in order:\n\n`;
    let imgCounter = 0;
    const contentBlocks = [];

    responses.forEach(r=>{
      if(r.theme){
        promptText += `Card ${r.card}: picked from options — "${r.text}" (category hint: ${r.theme}). Rotated ${r.rotation}°.\n`;
      } else if(r.imageBase64){
        imgCounter++;
        promptText += `Card ${r.card}: wrote their own answer — "${r.text}". Rotated ${r.rotation}°. (See attached image ${imgCounter} for this card's plate.)\n`;
      } else {
        promptText += `Card ${r.card}: wrote their own answer — "${r.text}". Rotated ${r.rotation}°.\n`;
      }
    });
    promptText += `\nReturn only the JSON object described in your instructions, covering all 10 cards in order.`;

    contentBlocks.push({type:"text", text: promptText});
    responses.forEach(r=>{
      if(r.imageBase64){
        contentBlocks.push({type:"image", source:{type:"base64", media_type: r.imageMediaType || "image/jpeg", data: r.imageBase64}});
      }
    });

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 1800,
        system: REPORT_SYSTEM_PROMPT,
        messages: [{role:"user", content: contentBlocks}]
      })
    });
    const data = await response.json();
    const text = (data.content||[]).map(b=>b.text||"").join("\n");
    const clean = text.replace(/```json|```/g,"").trim();
    const parsed = JSON.parse(clean);
    if(!parsed.rows || !parsed.narrative) throw new Error("bad shape");
    return { source:"api", rows: parsed.rows, narrative: parsed.narrative };
  }catch(e){
    return { source:"local" };
  }
}

function tagFromTheme(theme){
  const MAP = {
    animal:  {location:"W", determinant:"FM", content:"A",  popular:"—"},
    human:   {location:"W", determinant:"M",  content:"H",  popular:"—"},
    nature:  {location:"W", determinant:"F",  content:"Nat",popular:"—"},
    object:  {location:"D", determinant:"F",  content:"Obj",popular:"—"},
    emotion: {location:"D", determinant:"C",  content:"—",  popular:"—"},
    conflict:{location:"D", determinant:"CF", content:"—",  popular:"—"},
    movement:{location:"W", determinant:"FM", content:"—",  popular:"—"},
    pattern: {location:"W", determinant:"F",  content:"—",  popular:"—"}
  };
  return MAP[theme] || {location:"—", determinant:"—", content:"—", popular:"—"};
}

function buildLocalNarrative(themeCounts){
  const sorted = Object.entries(themeCounts).sort((a,b)=>b[1]-a[1]).filter(([,c])=>c>0);
  const NARR = {
    animal:{ en:"You reached for living creatures more than once — a way of reading motion and instinct into ambiguous shapes.",
      hi:"आपने एक से अधिक बार जीव-जंतुओं को देखा — यह अस्पष्ट आकारों में गति और सहज प्रवृत्ति खोजने का एक तरीका है।",
      hinglish:"Aapne ek se zyada baar animals/creatures dekhe — yeh ambiguous shapes me motion aur instinct dhoondhne ka ek tareeka hai." },
    human:{ en:"People and faces showed up often in what you saw — a pull toward relationship, expression, and social detail.",
      hi:"आपको बार-बार इंसान और चेहरे दिखे — यह रिश्तों, भावों और सामाजिक बारीकियों की ओर झुकाव दिखाता है।",
      hinglish:"Aapko baar-baar log aur chehre dikhe — yeh relationships, expression aur social detail ki taraf ek pull dikhata hai." },
    nature:{ en:"Landscapes and natural forms kept coming up — often a sign of reading these shapes calmly, at a distance.",
      hi:"बार-बार प्रकृति और परिदृश्य दिखे — यह अक्सर इन आकारों को शांत भाव से, दूरी बनाकर देखने का संकेत होता है।",
      hinglish:"Baar-baar nature aur landscape dikha — yeh often shapes ko calmly, thodi distance se dekhne ka sign hota hai." },
    object:{ en:"You noticed everyday objects more than once — a practical, grounded way of making sense of an unfamiliar shape.",
      hi:"आपने एक से अधिक बार रोज़मर्रा की चीज़ें देखीं — यह किसी अनजान आकार को समझने का एक व्यावहारिक तरीका है।",
      hinglish:"Aapne ek se zyada baar everyday objects dekhe — yeh ek unfamiliar shape ko samajhne ka practical, grounded tareeka hai." },
    emotion:{ en:"More than once you named a mood rather than a thing — you're comfortable sitting with a feeling before it resolves into an object.",
      hi:"एक से अधिक बार आपने किसी वस्तु की बजाय एक भाव को नाम दिया — आप किसी भावना के साथ बिना उसे तुरंत परिभाषित किए रहने में सहज हैं।",
      hinglish:"Ek se zyada baar aapne ek object ki jagah ek mood ko naam diya — aap ek feeling ke saath bina usse turant define kiye comfortable rehte ho." },
    conflict:{ en:"Tension and opposition appeared more than once — you're drawn to reading push-and-pull into ambiguous forms.",
      hi:"एक से अधिक बार आपने तनाव और टकराव देखा — आप अस्पष्ट आकारों में खिंचाव और संघर्ष पढ़ने की ओर झुके हैं।",
      hinglish:"Ek se zyada baar tension aur conflict dikha — aap ambiguous shapes me push-and-pull padhne ki taraf drawn ho." },
    movement:{ en:"You kept seeing things mid-motion — a sign you read energy into stillness.",
      hi:"आपको बार-बार चीज़ें गति में दिखीं — यह दिखाता है कि आप ठहराव में भी ऊर्जा देखते हैं।",
      hinglish:"Aapko baar-baar cheezein motion me dikhi — yeh dikhata hai ki aap stillness me bhi energy dekhte ho." },
    pattern:{ en:"More than once you simply named the symmetry itself — a straightforward, structural way of looking at things.",
      hi:"एक से अधिक बार आपने सीधे समरूपता को ही नाम दिया — यह चीज़ों को देखने का एक सीधा, संरचनात्मक तरीका है।",
      hinglish:"Ek se zyada baar aapne seedhe symmetry ko hi naam diya — yeh cheezon ko dekhne ka ek straightforward, structural tareeka hai." }
  };
  const out = [];
  if(sorted[0] && sorted[0][1] >= 2) out.push(NARR[sorted[0][0]][lang]);
  if(sorted[1] && sorted[1][1] >= 2) out.push(NARR[sorted[1][0]][lang]);

  const ownWords = responses.filter(r=>r.theme===null).length;
  if(ownWords >= 3){
    out.push({
      en:"You wrote your own answer often rather than picking from the list — you'd rather describe something precisely than settle for the closest option.",
      hi:"आपने अक्सर सूची में से चुनने के बजाय अपना जवाब खुद लिखा — आप किसी चीज़ को सटीक रूप से बताना पसंद करते हैं।",
      hinglish:"Aapne aksar list me se choose karne ki bajaye apna answer khud likha — aap kisi cheez ko precisely describe karna prefer karte ho."
    }[lang]);
  }
  const bigRotations = responses.filter(r=>r.rotation>45 && r.rotation<315).length;
  if(bigRotations >= 3){
    out.push({
      en:"You rotated most of the blots well past their default angle — you like turning a problem over before deciding what it is.",
      hi:"आपने ज़्यादातर धब्बों को उनके डिफ़ॉल्ट कोण से काफी घुमाया — आप किसी चीज़ को समझने से पहले उसे अच्छी तरह पलट कर देखना पसंद करते हैं।",
      hinglish:"Aapne zyadatar blots ko default angle se kaafi rotate kiya — aap kisi cheez ko decide karne se pehle usse achhi tarah palat ke dekhna pasand karte ho."
    }[lang]);
  }
  if(out.length === 0){
    out.push({
      en:"Your answers were spread evenly across categories — no single lens dominated how you read these shapes.",
      hi:"आपके जवाब सभी श्रेणियों में समान रूप से फैले हुए थे — किसी एक नज़रिए का दबदबा नहीं रहा।",
      hinglish:"Aapke answers sab categories me evenly spread the — koi ek lens dominate nahi kar raha tha."
    }[lang]);
  }
  return out;
}

function renderReport(apiResult){
  const themeCounts = {};
  Object.keys(THEME_META).forEach(k=>themeCounts[k]=0);
  responses.forEach(r=>{ if(r.theme) themeCounts[r.theme]++; });

  const usedApi = apiResult && apiResult.source === 'api';

  // build table rows: prefer API rows, fall back to local tag mapping
  const rows = responses.map(r=>{
    const orientation = orientationSymbol(r.rotation);
    if(usedApi){
      const found = apiResult.rows.find(x=>x.card === r.card) || {};
      return {
        card:r.card, response:r.text, orientation,
        location: found.location || '—', determinant: found.determinant || '—',
        content: found.content || '—', popular: found.popular || '—',
        note: found.note || ''
      };
    }
    const tag = tagFromTheme(r.theme);
    return { card:r.card, response:r.text, orientation, ...tag, note:'' };
  });

  const tableHtml = `
    <div class="rtable-wrap">
    <table class="rtable">
      <thead><tr>
        <th>${t('tCard')}</th><th>${t('tOrientation')}</th><th>${t('tResponse')}</th><th>${t('tLocation')}</th>
        <th>${t('tDeterminant')}</th><th>${t('tContent')}</th><th>${t('tPopular')}</th><th>${t('tNote')}</th>
      </tr></thead>
      <tbody>
        ${rows.map(r=>`<tr>
          <td>${r.card}</td><td style="text-align:center;font-weight:600;">${r.orientation}</td><td>${r.response}</td><td>${r.location}</td>
          <td>${r.determinant}</td><td>${r.content}</td><td>${r.popular}</td>
          <td class="note">${r.note}</td>
        </tr>`).join('')}
      </tbody>
    </table>
    </div>
  `;

  const narrative = usedApi ? apiResult.narrative : buildLocalNarrative(themeCounts);
  const sessionId = 'RS-' + Math.random().toString(36).slice(2,7).toUpperCase();

  const spectrum = computeSpectrum(themeCounts);
  const segColors = ['#8a8578','#7d7060','#6f5a4d','#8a4a3f','#7a1f2b']; // grey -> gold-brown -> crimson, matches report palette
  const segLabels = t('spectrumSegs');
  const spectrumHtml = `
    <div class="spectrum-block">
      <div class="spectrum-wrap">
        <div class="spectrum-arrow" style="left:${spectrum.pct}%;">
          <div class="spectrum-arrow-label">${t('spectrumYou')}</div>
          <div class="spectrum-arrow-glyph">▼</div>
        </div>
        <div class="spectrum-track">
          ${segLabels.map((lbl,i)=>`<div class="spectrum-seg${i===spectrum.segIndex?' active':''}" style="background:${segColors[i]};">${lbl}</div>`).join('')}
        </div>
      </div>
      <p class="spectrum-caption">${t('spectrumCaption')}</p>
    </div>
  `;

  stage.innerHTML = `
    <div class="report fade-in">
      <div class="meta"><span>${t('reportEyebrow')}</span><span>${t('reportMeta2', sessionId)}</span></div>
      <h1 class="display">${t('reportTitle')}</h1>
      <p class="sub" style="color:#6b6558;">${t('reportMeta1')}</p>

      <div class="section-label">${t('spectrumLabel')}</div>
      ${spectrumHtml}

      <div class="section-label">${t('tCard')} × ${t('tResponse')}</div>
      ${tableHtml}

      <div class="section-label">${t('narrativeLabel')}</div>
      <div class="narrative">${narrative.map(p=>`<p>${p}</p>`).join('')}</div>

      <div class="disclaimer">${usedApi ? t('apiNote') + ' ' : (t('apiError') + ' ')}${t('disclaimer')}</div>

      <div class="btn-row">
        <button class="btn primary" id="restartBtn">${t('restart')}</button>
        <button class="btn ghost" id="downloadPdfBtn">${t('downloadPdf')}</button>
        <button class="btn ghost" id="downloadDocBtn">${t('downloadDoc')}</button>
      </div>
    </div>
  `;

  document.getElementById('restartBtn').addEventListener('click', renderWelcome);

  document.getElementById('downloadPdfBtn').addEventListener('click', ()=>{
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({unit:'pt', format:'a4'});
    const marginX = 40; let y = 46; const maxW = 515;

    doc.setFont('helvetica','bold'); doc.setFontSize(16);
    doc.text(t('reportTitle'), marginX, y); y += 20;
    doc.setFont('helvetica','normal'); doc.setFontSize(9.5);
    doc.setTextColor(90,90,90);
    doc.text(t('reportMeta2', sessionId) + '   ·   ' + t('reportMeta1'), marginX, y);
    doc.setTextColor(0,0,0);
    y += 18;

    // Playful "reading style" spectrum gauge — literal <-> symbolic, not a clinical scale
    doc.setFont('helvetica','bold'); doc.setFontSize(11);
    doc.text(t('spectrumLabel'), marginX, y); y += 14;

    const gaugeW = maxW, gaugeH = 30, segW = gaugeW/5;
    const segRGB = [[138,133,120],[125,112,96],[111,90,77],[138,74,63],[122,31,43]];
    const segLbls = t('spectrumSegs');
    const spectrum = computeSpectrum(themeCounts);

    doc.setFontSize(7.5);
    segLbls.forEach((lbl,i)=>{
      doc.setFillColor(segRGB[i][0], segRGB[i][1], segRGB[i][2]);
      doc.rect(marginX + i*segW, y, segW, gaugeH, 'F');
      doc.setTextColor(244,239,228);
      const lines = doc.splitTextToSize(lbl, segW-8);
      const textY = y + gaugeH/2 - ((lines.length-1)*8)/2 + 3;
      lines.forEach((ln,li)=> doc.text(ln, marginX + i*segW + segW/2, textY + li*8, {align:'center'}) );
    });
    doc.setTextColor(0,0,0);

    const arrowX = marginX + (spectrum.pct/100)*gaugeW;
    doc.setFont('helvetica','bold'); doc.setFontSize(8);
    doc.setTextColor(122,31,43);
    doc.text(t('spectrumYou'), arrowX, y - 12, {align:'center'});
    doc.text('▼', arrowX, y - 2, {align:'center'});
    doc.setTextColor(0,0,0);
    y += gaugeH + 10;

    doc.setFont('helvetica','italic'); doc.setFontSize(8);
    doc.setTextColor(107,101,88);
    const specCapWrapped = doc.splitTextToSize(t('spectrumCaption'), maxW);
    specCapWrapped.forEach(ln=>{ doc.text(ln, marginX, y); y += 10; });
    doc.setTextColor(0,0,0);
    y += 12;

    // Card-by-card grid table, in the style of a formal inkblot scoring sheet
    doc.autoTable({
      startY: y,
      margin: { left: marginX, right: marginX },
      head: [[ t('tCard'), t('tOrientation'), t('tResponse'), t('tLocation'), t('tDeterminant'), t('tContent'), t('tPopular'), t('tNote') ]],
      body: rows.map(r=>[ r.card, r.orientation, r.response, r.location, r.determinant, r.content, r.popular, r.note || '—' ]),
      theme: 'grid',
      styles: { font:'helvetica', fontSize:8.5, cellPadding:5, valign:'top', lineColor:[60,60,60], lineWidth:0.6, textColor:[20,20,20] },
      headStyles: { fillColor:[235,235,235], textColor:[20,20,20], fontStyle:'bold', halign:'left' },
      columnStyles: {
        0:{ cellWidth:24, halign:'center' },
        1:{ cellWidth:26, halign:'center', fontStyle:'bold' },
        2:{ cellWidth:150 },
        3:{ cellWidth:44, halign:'center' },
        4:{ cellWidth:50, halign:'center' },
        5:{ cellWidth:44, halign:'center' },
        6:{ cellWidth:44, halign:'center' },
        7:{ cellWidth:'auto' }
      }
    });
    y = doc.lastAutoTable.finalY + 22;

    doc.setFont('helvetica','bold'); doc.setFontSize(11);
    if(y > 740){ doc.addPage(); y = 50; }
    doc.text(t('narrativeLabel'), marginX, y); y += 16;
    doc.setFont('helvetica','normal'); doc.setFontSize(9.5);
    narrative.forEach(p=>{
      const wrapped = doc.splitTextToSize(p, maxW);
      wrapped.forEach(ln=>{
        if(y > 760){ doc.addPage(); y = 50; }
        doc.text(ln, marginX, y); y += 13;
      });
      y += 6;
    });

    y += 10;
    if(y > 740){ doc.addPage(); y = 50; }
    doc.setFont('helvetica','italic'); doc.setFontSize(8.5);
    doc.setTextColor(90,90,90);
    const discWrapped = doc.splitTextToSize(t('disclaimer'), maxW);
    discWrapped.forEach(ln=>{
      if(y > 780){ doc.addPage(); y = 50; }
      doc.text(ln, marginX, y); y += 11;
    });

    doc.save('inkblot-report.pdf');
  });

  document.getElementById('downloadDocBtn').addEventListener('click', ()=>{
    const rowsHtml = rows.map(r=>`
      <tr>
        <td>${r.card}</td><td style="text-align:center;font-weight:bold;">${r.orientation}</td><td>${r.response}</td><td>${r.location}</td>
        <td>${r.determinant}</td><td>${r.content}</td><td>${r.popular}</td><td>${r.note}</td>
      </tr>`).join('');
    const spectrum = computeSpectrum(themeCounts);
    const specSegRGB = ['#8a8578','#7d7060','#6f5a4d','#8a4a3f','#7a1f2b'];
    const specSegs = t('spectrumSegs');
    const spectrumDocHtml = `
      <h2>${t('spectrumLabel')}</h2>
      <p><b>${t('spectrumYou')}:</b> ${specSegs[spectrum.segIndex]}</p>
      <table cellspacing="0" cellpadding="8" style="border-collapse:collapse;width:100%;table-layout:fixed;">
        <tr>
          ${specSegs.map((lbl,i)=>`<td style="background:${specSegRGB[i]};color:#f4efe4;text-align:center;font-size:11px;font-weight:bold;${i===spectrum.segIndex?'border:2px solid #000;':''}">${lbl}</td>`).join('')}
        </tr>
      </table>
      <p style="font-size:11px;color:#666;font-style:italic;">${t('spectrumCaption')}</p>
    `;
    const docHtml = `
      <html><head><meta charset="utf-8"><title>${t('reportTitle')}</title></head>
      <body style="font-family:Calibri,Arial,sans-serif;">
        <h1>${t('reportTitle')}</h1>
        <p style="color:#666;">${t('reportMeta2', sessionId)}</p>
        ${spectrumDocHtml}
        <table border="1" cellspacing="0" cellpadding="6" style="border-collapse:collapse;width:100%;font-size:12px;">
          <tr style="background:#eee;font-weight:bold;">
            <td>${t('tCard')}</td><td>${t('tOrientation')}</td><td>${t('tResponse')}</td><td>${t('tLocation')}</td>
            <td>${t('tDeterminant')}</td><td>${t('tContent')}</td><td>${t('tPopular')}</td><td>${t('tNote')}</td>
          </tr>
          ${rowsHtml}
        </table>
        <h2>${t('narrativeLabel')}</h2>
        ${narrative.map(p=>`<p>${p}</p>`).join('')}
        <p style="font-size:11px;color:#666;font-style:italic;">${usedApi ? t('apiNote') + ' ' : ''}${t('disclaimer')}</p>
      </body></html>
    `;
    const blob = new Blob(['\ufeff', docHtml], {type:'application/msword'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'inkblot-report.doc';
    a.click();
  });
}

renderWelcome();
