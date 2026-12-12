/* ================================================================
   WORD STUDIES MANIFEST
   To add a study: copy one object to the TOP of the array (newest
   first). Give it a unique id ("ws-slug"), set lang to "hebrew" or
   "greek" (this sets the reading direction of the display word),
   and the page builds the index entry and the card automatically.
   ================================================================ */
const STUDIES = [
  {
    id:       "ws-eternal-life",
    word:     "ζωὴ αἰώνιος",
    lang:     "greek",
    translit: "zōē aiōnios",
    title:    "Eternal Life",
    url:      "/word-studies/eternal-life.html",
    date:     "2026-12-13",
    scripture: ["1 John 3:14-17", "Daniel 12:2", "John 5:24", "John 10:11", "1 John 2:25", "1 John 2:16", "1 John 5:12-13"],
    themes:   ["eternal life", "zoe", "aionios", "psyche", "bios", "olam", "the age to come", "resurrection", "has not will have", "John", "1 John", "Daniel"],
    summary:  "John's gospel and letters say that life can be had now, by those who believe in the Son. It does last for ever, but that is because of whose life it is. Greek has three words for life, and John uses all three in four verses of his first letter: zoe, life itself; psyche, the life a person can lay down; bios, livelihood. Aionios is built on aion, an age, and behind it stands the Hebrew olam. The Hebrew phrase for eternal life appears once, at Daniel 12:2, of the resurrection at the end of the age, and the Greek Old Testament has zoe aionios only there. John changes the tense: whoever believes has eternal life and has passed from death to life (John 5:24). In 1 John every use of eternal is of life; it is promised (2:25) and already had (5:12-13)."
  },
  {
    id:       "ws-taam",
    word:     "טַעַם",
    lang:     "hebrew",
    translit: "ta'am",
    title:    "Ta'am",
    url:      "/word-studies/taam.html",
    date:     "2026-12-11",
    scripture: ["Psalm 34:8", "Psalm 119:66", "1 Samuel 21:13", "1 Samuel 25:33", "Jonah 3:7", "Ezra 6:14", "Proverbs 31:18", "1 Peter 2:3", "Hebrews 6:4-5"],
    themes:   ["ta'am", "taste", "discernment", "good sense", "decree", "taste and see", "David at Gath", "Abigail", "Barzillai", "teth", "geuomai", "goodness"],
    summary:  "Ta'am is a kitchen word: the taste of manna, of honey on Jonathan's staff, of food old Barzillai can no longer taste. It is also good sense: the ear tests words as the palate tastes food; Abigail's discretion; a gold ring in a pig's snout; the capable woman who tastes that her trading is good (ta'amah ki tov), the same pair as Psalm 34:8. At Gath David changed his ta'am and pretended to be mad, and out of that day came taste and see. It is a king's judgement given as an order: Nineveh's decree that none should taste, the decrees of God and of Persia in Ezra, Belshazzar commanding when he tasted the wine. Psalm 119:66 asks, teach me good taste (tuv ta'am), in the teth stanza; Psalm 34's teth line is taste and see. In Greek, geuomai: you have tasted that the Lord is good; he tasted death for everyone."
  },
  {
    id:       "ws-yaqar",
    word:     "יָקָר",
    lang:     "hebrew",
    translit: "yaqar",
    title:    "Yaqar",
    url:      "/word-studies/yaqar.html",
    date:     "2026-11-02",
    scripture: ["Psalm 36:7", "Psalm 116:15", "Isaiah 43:4", "1 Samuel 3:1", "Proverbs 3:15"],
    themes:   ["yaqar", "precious", "costly", "rare", "value", "who appraises", "hesed", "death of the saints", "Bomana", "Peter Gill"],
    summary:  "Yaqar is a word from the stone yard: Solomon's costly foundation stones, Isaiah's precious cornerstone, the Queen of Sheba's stones, wisdom worth more than jewels. It also means rare, as the word of the LORD was in Samuel's day. The Psalms use it of a ransom no one can afford, a man in his pomp, splendour that goes up like smoke; twice of God's hesed and God's thoughts. Across the Hebrew Bible a person nearly always holds the glass. Twice God does: precious in my eyes, to the exiles in Isaiah 43, and precious in the sight of the LORD is the death of his saints. Peter Gill flew P2-UIF in Papua New Guinea and was killed in 1992; Psalm 116:15 is on his headstone at Bomana."
  },
  {
    id:       "ws-nikao",
    word:     "νικάω",
    lang:     "greek",
    translit: "nikaō",
    title:    "Nikaō",
    url:      "/word-studies/nikao.html",
    date:     "2026-10-04",
    scripture: ["Revelation 12:11", "John 16:33", "1 John 5:4", "Revelation 5:5-6", "Romans 8:37", "1 Corinthians 15:54-57"],
    themes:   ["nikao", "overcoming", "victory", "the Lamb", "martyrdom", "faithfulness", "Revelation", "John"],
    summary:  "In ordinary Greek nikaō is the word for winning — a battle, a race, a case in court. In the New Testament it belongs to John: twenty-four of its twenty-eight uses. Jesus has overcome the world on the night before the cross, and the Lion who has conquered turns out to be a Lamb standing as though it had been slain. In Revelation the beast conquers the saints by killing them, and they conquer the beast by staying faithful while they are killed — the same verb both ways. Paul says in all these things, not out of them, we are more than conquerors."
  },
  {
    id:       "ws-zakar",
    word:     "זָכַר",
    lang:     "hebrew",
    translit: "zakar",
    title:    "Zakar",
    url:      "/word-studies/zakar.html",
    date:     "2026-09-10",
    scripture: ["Psalm 98:3", "Genesis 8:1", "Exodus 2:24", "Psalm 25:6-7", "Jeremiah 31:34"],
    themes:   ["zakar", "hesed", "berit", "remembering", "covenant", "forgiveness", "conduct"],
    summary:  "English remembering happens in the head and is complete without anything attached. Zakar carries on into conduct — the doing is how you can tell the remembering happened. What God remembers is covenant, more than anything else; twice it is what we are made of; once, in Psalm 98:3, it is his own hesed. And the verb runs backwards too: I will remember their sin no more is not a claim about knowledge but a decision about conduct."
  },
  {
    id:       "ws-tzedaqah",
    word:     "צְדָקָה",
    lang:     "hebrew",
    translit: "tzedaqah",
    title:    "Tzedaqah / Dikaiosynē",
    url:      "/word-studies/tzedaqah.html",
    date:     "2026-08-25",
    scripture: ["Isaiah 45:21", "Isaiah 46:13", "Amos 5:24", "Matthew 3:15", "Romans 3:26"],
    themes:   ["tzedaqah", "tzaddiq", "righteousness", "mishpat", "hesed", "emunah", "translation"],
    summary:  "Tzedaqah is not a moral quality but rightness within a bond — remove the relationship and the word has nothing to describe. Which is why in Isaiah righteousness saves rather than condemns, and why it becomes the ordinary word for almsgiving. On what was lost crossing into Greek, where dikaiosynē was already one of the four cardinal virtues, and why the English has drifted into a score."
  },
  {
    id:       "ws-rasha",
    word:     "רָשָׁע",
    lang:     "hebrew",
    translit: "rasha'",
    title:    "Is \"Wicked\" a Verdict or a Character?",
    url:      "/word-studies/is-wicked-a-verdict-or-a-character.html",
    date:     "2026-08-03",
    scripture: ["Deuteronomy 25:1", "1 Kings 8:32", "Exodus 23:7", "Psalm 58:1"],
    themes:   ["rasha", "tzaddiq", "wicked", "justice", "verdict"],
    summary:  "The Hebrew behind \"wicked\" starts in a courtroom, not in a character. Rasha' is half of a forensic pair with tzaddiq — not two kinds of people but two outcomes of a case, and English kept the character sense while losing the courtroom that produced it."
  },
  {
    id:       "ws-idle",
    word:     "ἀργός",
    lang:     "greek",
    translit: "argos",
    title:    "What Is an Idle Word?",
    url:      "/word-studies/idle.html",
    date:     "2026-07-11",
    scripture: ["Matthew 12:36", "Matthew 20:3", "1 Timothy 5:13", "2 Peter 1:8"],
    themes:   ["idle words", "speech", "judgment", "fruitfulness"],
    summary:  "Not merely careless — workless. Argos is a-ergon, without work: a field unsown, a word that carries nothing, does nothing, employs nothing."
  },
  {
    id:       "ws-paga",
    word:     "פָּגַע",
    lang:     "hebrew",
    translit: "paga",
    title:    "Is Jesus an Intercessor?",
    url:      "/word-studies/jesus-intercessor.html",
    date:     "2026-07-10",
    scripture: ["Isaiah 59:16", "Isaiah 53:12", "1 Samuel 22:18", "Romans 8:34"],
    themes:   ["intercession", "the Servant", "suffering", "prayer"],
    summary:  "Before it ever means to intercede, it means to fall upon — to strike, to meet with force. The word for intercession has a body in it."
  }
  /* ── add new studies above this line ── */
];
