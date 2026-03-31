export const LEVELS_ORDER = ["A1", "A2", "B1", "B2", "C1", "C2"];

export const LESSONS = {
  A1: [
    { id:"a1_l1", icon:"👋", title:"Hallo! Greetings & Intro", desc:"German mein hello kaise bolte hain", tag:"easy", xp:15,
      sections:[
        { heading:"Basic Greetings", vocab:[
          {de:"Hallo / Guten Tag",hi:"Hello / Good Day"},{de:"Guten Morgen",hi:"Good Morning (Subah)"},
          {de:"Guten Abend / Gute Nacht",hi:"Good Evening / Good Night"},
          {de:"Auf Wiedersehen / Tschüss!",hi:"Goodbye (Formal / Informal)"},
        ]},
        { heading:"Introduction", vocab:[
          {de:"Ich heiße [Name].",hi:"Mera naam [Name] hai."},
          {de:"Wie heißen Sie? / Wie heißt du?",hi:"Aapka naam kya hai? (F) / Tera naam? (I)"},
          {de:"Ich komme aus Indien.",hi:"Main India se hoon."},
          {de:"Wie geht es Ihnen? — Mir geht es gut!",hi:"Kaise hain? — Theek hoon!"},
        ]},
      ],
      tip:"💡 'Sie' (capital) = formal 'aap', 'du' = informal 'tu'. Naye logon se hamesha Sie use karo!",
      examples:["Hallo! Ich heiße Rahul. Wie heißen Sie?","Guten Morgen! Mir geht es gut, danke!"],
      practice:"Meister Klaus ko apna naam aur city batao German mein!"
    },
    { id:"a1_l2", icon:"🔢", title:"Zahlen 1-100 — Numbers", desc:"1 se 100 tak ginana seekho", tag:"easy", xp:15,
      sections:[
        { heading:"1 to 20", vocab:[
          {de:"eins, zwei, drei, vier, fünf",hi:"1,2,3,4,5"},
          {de:"sechs, sieben, acht, neun, zehn",hi:"6,7,8,9,10"},
          {de:"elf, zwölf, dreizehn...neunzehn",hi:"11,12,13...19"},
          {de:"zwanzig",hi:"20"},
        ]},
        { heading:"Tens", vocab:[
          {de:"dreißig / vierzig / fünfzig",hi:"30 / 40 / 50"},
          {de:"sechzig / siebzig / achtzig",hi:"60 / 70 / 80"},
          {de:"neunzig / hundert",hi:"90 / 100"},
        ]},
      ],
      tip:"💡 21 = einundzwanzig (1-aur-20). German mein pehle ones phir tens! 45 = fünfundvierzig (5-aur-40).",
      examples:["Ich bin siebenundzwanzig Jahre alt.","Das kostet dreißig Euro."],
      practice:"Apni age German mein batao!"
    },
    { id:"a1_l3", icon:"🏠", title:"Der, Die, Das — Articles", desc:"German ka sabse important grammar!", tag:"medium", xp:20,
      sections:[
        { heading:"3 Articles", vocab:[
          {de:"der",hi:"Masculine (mard jaise) nouns ke liye"},
          {de:"die",hi:"Feminine (aurat jaise) nouns ke liye"},
          {de:"das",hi:"Neuter nouns ke liye"},
          {de:"die (plural)",hi:"SAARE plural nouns ke liye!"},
        ]},
        { heading:"Examples", vocab:[
          {de:"der Mann / der Hund",hi:"the man / the dog"},
          {de:"die Frau / die Katze",hi:"the woman / the cat"},
          {de:"das Kind / das Haus",hi:"the child / the house"},
        ]},
      ],
      tip:"💡 SECRET: Har naya word seedha article ke saath yaad karo — 'das Haus' na ki sirf 'Haus'!",
      examples:["Der Mann ist groß.","Die Frau ist nett.","Das Kind spielt."],
      practice:"5 cheezein apne kamre mein — article ke saath batao!"
    },
    { id:"a1_l4", icon:"🗣️", title:"Basic Sentences", desc:"Pehle German sentences banana", tag:"medium", xp:20,
      sections:[
        { heading:"Verb 'sein' (to be)", vocab:[
          {de:"ich bin / du bist",hi:"main hoon / tu hai"},
          {de:"er/sie/es ist",hi:"woh hai (m/f/n)"},
          {de:"wir sind / ihr seid / sie sind",hi:"hum hain / tum sab ho / woh sab hain"},
        ]},
        { heading:"Basic Sentences", vocab:[
          {de:"Ich bin Student.",hi:"Main student hoon."},
          {de:"Das ist mein Buch.",hi:"Ye meri kitaab hai."},
          {de:"Ich habe einen Hund.",hi:"Mere paas ek kutta hai."},
        ]},
      ],
      tip:"💡 German mein verb HAMESHA second position pe! 'Ich BIN müde' — bin 2nd place pe.",
      examples:["Ich bin 25 Jahre alt und komme aus Delhi.","Mein Vater ist Ingenieur."],
      practice:"Apne baare mein 3 sentences banao!"
    },
    { id:"a1_l5", icon:"🛒", title:"Shopping — Einkaufen", desc:"Dukaan mein German mein baat karna", tag:"medium", xp:20,
      sections:[
        { heading:"Shopping Phrases", vocab:[
          {de:"Was kostet das?",hi:"Ye kitne ka hai?"},{de:"Ich möchte... kaufen.",hi:"Main... khareedna chahta hoon."},
          {de:"Das ist zu teuer / günstig.",hi:"Ye bahut mehenga / sasta hai."},
          {de:"Zahlen, bitte! / Die Quittung, bitte.",hi:"Bill please! / Receipt please."},
        ]},
      ],
      tip:"💡 'Ich möchte' (I would like) = 'ich will' (I want) se zyada polite!",
      examples:["Was kostet dieses T-Shirt bitte?","Ich möchte zwei Kilo Äpfel kaufen."],
      practice:"Ek shopping scene karo Meister ke saath!"
    },
  ],
  A2: [
    { id:"a2_l1", icon:"🍕", title:"Essen & Trinken — Food", desc:"Restaurant mein German bolna", tag:"easy", xp:20,
      sections:[{ heading:"Food & Restaurant", vocab:[
        {de:"das Brot / die Suppe / das Fleisch",hi:"bread / soup / meat"},
        {de:"das Gemüse / der Kaffee / das Wasser",hi:"vegetables / coffee / water"},
        {de:"Ich hätte gerne...",hi:"Mujhe chahiye... (polite ordering)"},
        {de:"Die Speisekarte, bitte. / Zahlen, bitte!",hi:"Menu please / Bill please"},
      ]}],
      tip:"💡 'Ich hätte gerne...' — bahut polite way to order!",
      examples:["Ich hätte gerne eine Suppe und ein Bier.","Was empfehlen Sie heute?"],
      practice:"Restaurant scene — order karo Meister ke saath!"
    },
    { id:"a2_l2", icon:"⏰", title:"Tagesablauf — Daily Routine", desc:"Din ka routine German mein", tag:"medium", xp:20,
      sections:[{ heading:"Daily Activities", vocab:[
        {de:"aufstehen / frühstücken",hi:"uthna / naashta karna"},
        {de:"zur Arbeit gehen / arbeiten",hi:"kaam pe jaana / kaam karna"},
        {de:"zu Mittag essen / nach Hause kommen",hi:"lunch karna / ghar aana"},
        {de:"Um 7 Uhr morgens",hi:"Subah 7 baje"},
      ]}],
      tip:"💡 Time: 'Um + time + Uhr' — Um acht Uhr = 8 baje",
      examples:["Ich stehe um 7 Uhr auf.","Abends schaue ich fern."],
      practice:"Apna kal ka din German mein describe karo!"
    },
    { id:"a2_l3", icon:"📝", title:"Perfekt — Past Tense", desc:"German mein past tense", tag:"hard", xp:30,
      sections:[{ heading:"Perfekt Formula", vocab:[
        {de:"haben/sein + Partizip II",hi:"Formula hai past tense ka"},
        {de:"Ich habe gegessen / gespielt",hi:"Maine khaaya / khela"},
        {de:"Ich bin gegangen / gefahren",hi:"Main gaya / drive kiya"},
        {de:"ge___t (regular) / ge___en (irregular)",hi:"spielen→gespielt / gehen→gegangen"},
      ]}],
      tip:"💡 Movement verbs (jaana/aana) ke saath SEIN. Baaki sab HABEN!",
      examples:["Gestern habe ich einen Film gesehen.","Wir sind nach Berlin gefahren."],
      practice:"Kal kya kiya? 3 sentences mein batao!"
    },
  ],
  B1: [
    { id:"b1_l1", icon:"✈️", title:"Reisen — Travel", desc:"Travel related German", tag:"medium", xp:30,
      sections:[{ heading:"Travel", vocab:[
        {de:"der Flughafen / der Bahnhof",hi:"airport / railway station"},
        {de:"Wie komme ich zu...?",hi:"Main... kaise pahunchu?"},
        {de:"Einmal nach Berlin, bitte.",hi:"Ek ticket Berlin ke liye."},
        {de:"Wann fährt der nächste Zug?",hi:"Agla train kab hai?"},
      ]}],
      tip:"💡 'Der Zug hat Verspätung' = Train late hai (Germany mein rare!)",
      examples:["Wie komme ich zum Hauptbahnhof?","Ich möchte ein Ticket nach München."],
      practice:"Airport pe ho, help maango!"
    },
    { id:"b1_l2", icon:"💭", title:"Meinungen — Opinions", desc:"Apni raay German mein express karo", tag:"medium", xp:25,
      sections:[{ heading:"Opinion Phrases", vocab:[
        {de:"Ich denke / meine, dass...",hi:"Mujhe lagta hai ki..."},
        {de:"Meiner Meinung nach...",hi:"Mere khayal mein..."},
        {de:"Ich stimme zu / nicht zu.",hi:"Main sahamat / asahamat hoon."},
        {de:"Einerseits... andererseits...",hi:"Ek taraf... doosri taraf..."},
      ]}],
      tip:"💡 'dass' ke baad verb ALWAYS end pe! 'Ich denke, dass das gut IST.'",
      examples:["Meiner Meinung nach sollte man täglich üben.","Einerseits ist es gut, andererseits schwierig."],
      practice:"Social media ke baare mein opinion do!"
    },
  ],
  B2: [
    { id:"b2_l1", icon:"📝", title:"Konjunktiv II — Subjunctive", desc:"Wishes, hypotheticals, polite requests", tag:"hard", xp:40,
      sections:[{ heading:"Konjunktiv II", vocab:[
        {de:"würde + Infinitiv",hi:"would — general formula"},
        {de:"Ich würde gerne...",hi:"Main chahta/chahti hoon ki... (polite wish)"},
        {de:"Wenn ich reich wäre...",hi:"Agar main ameer hota..."},
        {de:"Könnten Sie mir helfen?",hi:"Kya aap meri madad kar sakte hain? (very polite!)"},
      ]}],
      tip:"💡 'Könnten Sie...' is 10x more polite than 'Können Sie...'!",
      examples:["Wenn ich Zeit hätte, würde ich mehr reisen.","Könnten Sie mir bitte das Salz reichen?"],
      practice:"3 wishes banao 'Wenn ich... wäre/hätte...' use karke!"
    },
  ],
  C1: [
    { id:"c1_l1", icon:"🗣️", title:"Redewendungen — Idioms", desc:"German idioms aur fixed expressions", tag:"hard", xp:50,
      sections:[{ heading:"Common Idioms", vocab:[
        {de:"Das ist nicht mein Bier.",hi:"Ye mera kaam nahi. (Not my beer = Not my business)"},
        {de:"Tomaten auf den Augen haben",hi:"Obvious cheez nahi dekhna (Tomatoes on eyes)"},
        {de:"Den Nagel auf den Kopf treffen",hi:"Bilkul sahi kehna (Hit nail on head)"},
        {de:"Ich drücke dir die Daumen!",hi:"Best of luck! (I press my thumbs for you!)"},
        {de:"Das ist mir Wurst.",hi:"Mujhe koi farq nahi. (That's sausage to me!)"},
      ]}],
      tip:"💡 German idioms literally translate karo — bahut funny! 'Das ist mir Wurst' = I don't care 😂",
      examples:["Keine Angst! Ich drücke dir die Daumen!","Er hat den Nagel auf den Kopf getroffen."],
      practice:"In idioms ko conversation mein use karo!"
    },
  ],
  C2: [
    { id:"c2_l1", icon:"🏆", title:"Muttersprachliches Niveau", desc:"Native-level German — the final goal!", tag:"hard", xp:60,
      sections:[{ heading:"C2 Skills", vocab:[
        {de:"Spontan und fließend sprechen",hi:"Bina rukke naturally bolna"},
        {de:"Komplexe Texte verstehen",hi:"Hard texts ko bhi samajhna"},
        {de:"Regionale Dialekte kennen",hi:"Bavarian, Swiss German etc."},
        {de:"Kulturelle Nuancen",hi:"German culture ke references samajhna"},
      ]}],
      tip:"💡 C2 tak pahunche? Ye ek HUGE achievement hai! German media aur native speakers se continue karo!",
      examples:["Die Komplexität der deutschen Sprache liegt in ihren kulturellen Tiefenschichten."],
      practice:"Koi bhi complex topic pe freely German mein discuss karo!"
    },
  ],
};

export const TOPICS = {
  A1:[{emoji:"👋",name:"Greetings",xp:10},{emoji:"🔢",name:"Numbers",xp:10},{emoji:"🎨",name:"Colors",xp:10},{emoji:"👨‍👩‍👧",name:"Family",xp:15},{emoji:"📅",name:"Days & Months",xp:15}],
  A2:[{emoji:"🍕",name:"Food & Drinks",xp:15},{emoji:"🏥",name:"Health",xp:15},{emoji:"🚌",name:"Transport",xp:15},{emoji:"⏰",name:"Daily Routine",xp:20},{emoji:"📝",name:"Past Tense",xp:25}],
  B1:[{emoji:"✈️",name:"Travel",xp:25},{emoji:"💼",name:"Work & Jobs",xp:25},{emoji:"💭",name:"Opinions",xp:25},{emoji:"🏥",name:"Health & Body",xp:25},{emoji:"🔮",name:"Future Plans",xp:30}],
  B2:[{emoji:"📰",name:"News & Media",xp:35},{emoji:"🌍",name:"Environment",xp:35},{emoji:"🤝",name:"Relationships",xp:35},{emoji:"📝",name:"Konjunktiv II",xp:40},{emoji:"✍️",name:"Formal Writing",xp:40}],
  C1:[{emoji:"📚",name:"Literature",xp:50},{emoji:"💼",name:"Business German",xp:50},{emoji:"🗣️",name:"Idioms",xp:45},{emoji:"✍️",name:"Academic Writing",xp:55},{emoji:"🎭",name:"Debates",xp:55}],
  C2:[{emoji:"🎭",name:"Native Fluency",xp:60},{emoji:"📜",name:"Complex Grammar",xp:60},{emoji:"🗺️",name:"Dialects",xp:55},{emoji:"📖",name:"Philosophy",xp:65},{emoji:"🎨",name:"Poetry & Culture",xp:65}],
};

export const QUIZ = {
  A1:[
    {q:"German mein 'Good Morning' kya hota hai?",opts:["Guten Tag","Guten Morgen","Gute Nacht","Guten Abend"],ans:1,exp:"Guten Morgen = Good Morning! Subah ke liye."},
    {q:"'Ich ___ Student.' — sahi form?",opts:["bin","bist","ist","sind"],ans:0,exp:"Ich ke saath 'bin' use hota hai!"},
    {q:"'Der' kaunse noun ke liye?",opts:["Feminine","Neuter","Masculine","Plural"],ans:2,exp:"der = masculine! die = feminine, das = neuter"},
    {q:"5 + 7 = ? (German mein)",opts:["dreizehn","zwölf","vierzehn","elf"],ans:1,exp:"5+7=12 = zwölf!"},
    {q:"'Auf Wiedersehen' matlab?",opts:["Hello","Good Morning","Goodbye","Thank you"],ans:2,exp:"Auf Wiedersehen = Goodbye (Formal)"},
    {q:"Red ka German?",opts:["blau","grün","rot","gelb"],ans:2,exp:"rot=red, blau=blue, grün=green, gelb=yellow"},
  ],
  A2:[
    {q:"'Ich habe gegessen' matlab?",opts:["Main kha raha hoon","Maine khaaya","Main khaunga","Main khaata hoon"],ans:1,exp:"habe + gegessen = Perfekt past tense!"},
    {q:"Restaurant mein bill maangna?",opts:["Speisekarte bitte","Zahlen, bitte!","Was kostet?","Ich möchte bestellen"],ans:1,exp:"Zahlen, bitte = Bill please!"},
    {q:"Movement verbs ke saath kaunsa auxiliary?",opts:["haben","sein","werden","wollen"],ans:1,exp:"Sein! Ich BIN gegangen, Ich BIN gefahren"},
    {q:"'aufstehen' ka matlab?",opts:["Sona","Uthna","Khaana","Padhna"],ans:1,exp:"aufstehen = get up / uthna"},
  ],
  B1:[
    {q:"'Meiner Meinung nach' use kab hota hai?",opts:["Sawaal poochna","Opinion dena","Permission maangna","Direction dena"],ans:1,exp:"Meiner Meinung nach = In my opinion"},
    {q:"'Einerseits... andererseits' matlab?",opts:["Pehle...phir","Ek taraf...doosri taraf","Kyunki...isliye","Halaanki...lekin"],ans:1,exp:"One hand...other hand"},
    {q:"Bahnhof matlab?",opts:["Airport","Bus stop","Railway station","Metro"],ans:2,exp:"Bahnhof = Railway station"},
  ],
  B2:[
    {q:"'Könnten Sie mir helfen?' mein kya khaas?",opts:["Simple request","Very polite (Konjunktiv II)","Command","Question"],ans:1,exp:"Könnten = Konjunktiv II = very polite!"},
    {q:"dass-clause mein verb kahan?",opts:["Pehle","Doosri jagah","End mein","Koi rule nahi"],ans:2,exp:"dass ke baad verb ALWAYS end pe!"},
  ],
  C1:[
    {q:"'Das ist mir Wurst' matlab?",opts:["Mujhe sausage chahiye","Mujhe parwah nahi","Ye achha hai","Pata nahi"],ans:1,exp:"German idiom — I don't care at all!"},
    {q:"'Den Nagel auf den Kopf treffen'?",opts:["Chot lagana","Exactly sahi kehna","Galat hona","Bhool jaana"],ans:1,exp:"= Hit the nail on the head = exactly right!"},
  ],
  C2:[
    {q:"'Schadenfreude' matlab?",opts:["Nostalgia","Doosron ki takleef mein khushi","Akela feel karna","World pain"],ans:1,exp:"Schaden=damage, Freude=joy — joy from others' misfortune"},
    {q:"'Weltschmerz' kya hai?",opts:["Global warming","Duniya ke dard ka ahsaas","World peace","News"],ans:1,exp:"Welt=world, Schmerz=pain — world weariness"},
  ],
};
