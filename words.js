// One entry per local calendar day. Asterisks mark italics in the origin.
const words = [
  {
    word: "Apricity",
    pronunciation: "uh-PRISS-ih-tee",
    part: "noun",
    theme: "winter",
    definition: "The warmth of the sun in winter.",
    example: "She closed her eyes and enjoyed the apricity streaming through the kitchen window.",
    origin: "From the Latin *apricus*, meaning exposed to the sun. First recorded in English in the 17th century."
  },
  {
    word: "Discerning",
    pronunciation: "dih-SUR-ning",
    part: "adjective",
    theme: "mediterranean",
    definition: "Quick to notice subtle differences and judge their worth.",
    example: "His most discerning customer could tell which hillside the tea came from.",
    origin: "The Latin *discernere* meant to separate or distinguish. Its root *cernere* could mean to sift."
  },
  {
    word: "Petrichor",
    pronunciation: "PET-rih-kor",
    part: "noun",
    theme: "woodland",
    definition: "The earthy scent of rain falling on dry ground.",
    example: "A breath of petrichor reached the porch before the first drops hit the steps.",
    origin: "Coined in 1964 from Greek *petra*, rock, and *ichor*, the fluid said to flow in the veins of the gods."
  },
  {
    word: "Equanimity",
    pronunciation: "ee-kwuh-NIM-ih-tee",
    part: "noun",
    theme: "lavender",
    definition: "A steady calm in the face of trouble.",
    example: "He greeted the third flight delay with remarkable equanimity and opened another book.",
    origin: "From Latin *aequus*, even, and *animus*, mind or spirit. The image is of a mind kept level."
  },
  {
    word: "Mellifluous",
    pronunciation: "meh-LIF-loo-us",
    part: "adjective",
    theme: "wildflower",
    definition: "Sweet and smooth to the ear.",
    example: "In her mellifluous voice, even the shipping forecast sounded like a lullaby.",
    origin: "Late Latin *mellifluus* meant flowing with honey, from *mel*, honey, and *fluere*, to flow."
  },
  {
    word: "Kerfuffle",
    pronunciation: "ker-FUH-fuhl",
    part: "noun",
    theme: "woodland",
    definition: "A lively fuss, often over a small disagreement.",
    example: "The seating chart caused quite a kerfuffle when both aunts claimed the same chair.",
    origin: "From the Scots *curfuffle*, a word for throwing things into disorder or getting flustered."
  },
  {
    word: "Laconic",
    pronunciation: "luh-KAH-nik",
    part: "adjective",
    theme: "mediterranean",
    definition: "Expressing a thought in very few words.",
    example: "The sailor’s laconic account of the Atlantic crossing was just one word, ‘Wet.’",
    origin: "Named for Laconia, the region of ancient Greece where the Spartans were known for their brief replies."
  },
  {
    word: "Ephemeral",
    pronunciation: "ih-FEM-er-uhl",
    part: "adjective",
    theme: "cherry-blossom",
    definition: "Lasting only a short time.",
    example: "The tide gave the children an hour to admire their ephemeral city of sand.",
    origin: "The Greek *ephēmeros* meant lasting a day. Early English uses included fevers that passed in a day."
  },
  {
    word: "Serendipity",
    pronunciation: "seh-ruhn-DIP-ih-tee",
    part: "noun",
    theme: "citrus",
    definition: "The happy chance of finding something good by accident.",
    example: "By pure serendipity, the used cookbook I bought held a recipe in my aunt’s handwriting.",
    origin: "Horace Walpole coined the word in 1754 after reading a tale about the three princes of Serendip."
  },
  {
    word: "Tacit",
    pronunciation: "TASS-it",
    part: "adjective",
    theme: "lavender",
    definition: "Understood without being said aloud.",
    example: "We had a tacit agreement that whoever woke first would make the coffee.",
    origin: "From Latin *tacitus*, silent, a form of *tacēre*, to keep quiet."
  },
  {
    word: "Liminal",
    pronunciation: "LIM-ih-nuhl",
    part: "adjective",
    theme: "desert",
    definition: "On the threshold between two states or stages.",
    example: "I love that liminal hour when the streetlights are still on and the birds begin to sing.",
    origin: "From Latin *limen*, the threshold of a doorway. The word turns a physical boundary into a metaphor."
  },
  {
    word: "Susurrus",
    pronunciation: "soo-SUR-uhs",
    part: "noun",
    theme: "coastal",
    definition: "A soft, continuous whispering or rustling sound.",
    example: "Through the open tent flap came the susurrus of wind in the dune grass.",
    origin: "Latin *susurrus* meant a murmur or whisper. Its repeated s sounds echo the noise itself."
  },
  {
    word: "Pragmatic",
    pronunciation: "prag-MAT-ik",
    part: "adjective",
    theme: "lavender",
    definition: "Guided by what will work in practice.",
    example: "Her pragmatic solution to the muddy shortcut was to pave it.",
    origin: "From Greek *pragma*, a deed or affair. The related verb *prassein* meant to do or carry out."
  },
  {
    word: "Palimpsest",
    pronunciation: "PAL-imp-sest",
    part: "noun",
    theme: "autumn",
    definition: "A reused writing surface that still shows traces of earlier text.",
    example: "Under a special lamp, a lost poem appeared beneath the prayers on the palimpsest.",
    origin: "From Greek *palimpsēstos*, scraped again. Scribes scraped old ink from costly parchment to reuse it."
  },
  {
    word: "Affable",
    pronunciation: "AF-uh-buhl",
    part: "adjective",
    theme: "eucalyptus",
    definition: "Warm, friendly, and easy to talk to.",
    example: "The affable innkeeper knew our life stories by the time he handed us the key.",
    origin: "From Latin *affabilis*, approachable in conversation, related to *affari*, to speak to someone."
  },
  {
    word: "Luminous",
    pronunciation: "LOO-muh-nuhs",
    part: "adjective",
    theme: "citrus",
    definition: "Giving off light or seeming to glow.",
    example: "At dusk the white irises looked almost luminous against the hedge.",
    origin: "From Latin *luminosus*, full of light. Its root *lumen* is also the name of a unit of light output."
  },
  {
    word: "Quixotic",
    pronunciation: "kwik-SAH-tik",
    part: "adjective",
    theme: "mediterranean",
    definition: "So idealistic that practical obstacles go unheeded.",
    example: "His quixotic plan to silence the city for a minute began with a letter to the mayor.",
    origin: "Named for Don Quixote, the hero of Cervantes’s novel who mistakes windmills for giants."
  },
  {
    word: "Candid",
    pronunciation: "KAN-did",
    part: "adjective",
    theme: "magnolia",
    definition: "Speaking openly, even when the truth is awkward.",
    example: "When I asked for a candid opinion of the soup, she silently handed me the salt.",
    origin: "Latin *candidus* meant dazzling white. The image of brightness came to suggest honesty."
  },
  {
    word: "Ineffable",
    pronunciation: "in-EF-uh-buhl",
    part: "adjective",
    theme: "eucalyptus",
    definition: "Too profound or extraordinary to put into words.",
    example: "There was an ineffable joy in hearing his father’s laugh on the old tape.",
    origin: "From Latin *ineffabilis*, formed from *in-*, meaning not, and *effari*, to speak out."
  },
  {
    word: "Cacophony",
    pronunciation: "kuh-KAH-fuh-nee",
    part: "noun",
    theme: "desert",
    definition: "A harsh jumble of competing sounds.",
    example: "A single tap of the baton brought the cacophony of tuning instruments to a halt.",
    origin: "From Greek *kakos*, bad, and *phōnē*, sound or voice. The same root gives us *symphony*."
  },
  {
    word: "Sagacious",
    pronunciation: "suh-GAY-shuhs",
    part: "adjective",
    theme: "winter",
    definition: "Showing keen insight and sound judgment.",
    example: "Her most sagacious advice was to visit the apartment again at rush hour.",
    origin: "Latin *sagax* could describe a dog with a keen nose or a person quick to perceive things."
  },
  {
    word: "Verdant",
    pronunciation: "VUR-duhnt",
    part: "adjective",
    theme: "woodland",
    definition: "Green with abundant plant life.",
    example: "A month of rain turned the dusty ravine into a verdant ribbon.",
    origin: "From a French word for growing green, ultimately from Latin *viridis*, green."
  },
  {
    word: "Defenestration",
    pronunciation: "dee-fen-uh-STRAY-shuhn",
    part: "noun",
    theme: "lavender",
    definition: "The act of throwing someone or something out a window.",
    example: "After the third paper jam, the printer was in real danger of defenestration.",
    origin: "From Latin *de-*, down from, and *fenestra*, window. In 1618, rebels in Prague threw officials from a castle window."
  },
  {
    word: "Assiduous",
    pronunciation: "uh-SIJ-oo-uhs",
    part: "adjective",
    theme: "cherry-blossom",
    definition: "Working with steady care and close attention.",
    example: "Thanks to her assiduous notes, we know when every tree in the orchard first bore fruit.",
    origin: "From Latin *assiduus*, constantly present, related to *assidere*, to sit beside."
  },
  {
    word: "Penumbra",
    pronunciation: "pih-NUM-bruh",
    part: "noun",
    theme: "desert",
    definition: "The band of partial shade around a deeper shadow.",
    example: "As the moon entered Earth’s penumbra, its familiar face dimmed almost imperceptibly.",
    origin: "The astronomer Johannes Kepler combined Latin *paene*, almost, and *umbra*, shadow."
  },
  {
    word: "Magnanimous",
    pronunciation: "mag-NAN-uh-muhs",
    part: "adjective",
    theme: "eucalyptus",
    definition: "Generous in spirit, especially toward a rival.",
    example: "The champion was magnanimous in victory, praising her rival’s fearless play.",
    origin: "Latin *magnanimus* meant great of soul, from *magnus*, great, and *animus*, spirit."
  },
  {
    word: "Gossamer",
    pronunciation: "GAH-suh-mer",
    part: "noun",
    theme: "autumn",
    definition: "A veil of fine spider silk drifting on the breeze.",
    example: "Strands of gossamer caught the light between the fence posts.",
    origin: "Probably from the Middle English words for goose and summer. The connection remains a mystery."
  },
  {
    word: "Juxtapose",
    pronunciation: "juk-stuh-POHZ",
    part: "verb",
    theme: "cherry-blossom",
    definition: "To set things side by side so their differences stand out.",
    example: "The curators chose to juxtapose a royal portrait with the tailor’s bill.",
    origin: "The first part comes from Latin *juxta*, beside. French *poser* supplies the idea of placing."
  },
  {
    word: "Respite",
    pronunciation: "RESS-pit",
    part: "noun",
    theme: "lavender",
    definition: "A brief spell of relief from a difficulty or demand.",
    example: "The cool hush of the library offered a welcome respite from the August heat.",
    origin: "From Old French *respit*, a delay, ultimately from Latin *respectus*, a looking back or consideration."
  },
  {
    word: "Perspicacious",
    pronunciation: "pur-spih-KAY-shuhs",
    part: "adjective",
    theme: "winter",
    definition: "Quick to see what others might overlook.",
    example: "A perspicacious reader spotted the murderer’s alibi on the very first page.",
    origin: "From Latin *perspicere*, to see through or examine closely. It shares a root with *perspective*."
  },
  {
    word: "Halcyon",
    pronunciation: "HAL-see-uhn",
    part: "adjective",
    theme: "coastal",
    definition: "Peaceful, happy, and free of care.",
    example: "We spent those halcyon summers barefoot on the pier.",
    origin: "Greek legend held that the *halkyon*, a sea bird, nested during a spell of calm seas."
  },
  {
    word: "Mitigate",
    pronunciation: "MIT-ih-gayt",
    part: "verb",
    theme: "autumn",
    definition: "To make something harmful less severe.",
    example: "A line of willows helped mitigate the worst of the flooding.",
    origin: "From Latin *mitigare*, to soften or tame."
  },
  {
    word: "Brume",
    pronunciation: "BROOM",
    part: "noun",
    theme: "winter",
    definition: "A mist or fog, especially in cold weather.",
    example: "One church spire rose above the morning brume.",
    origin: "From French *brume*, mist, ultimately from Latin *bruma*, winter."
  },
  {
    word: "Fastidious",
    pronunciation: "fa-STID-ee-uhs",
    part: "adjective",
    theme: "autumn",
    definition: "Very particular about how things are done.",
    example: "Our fastidious host polished even the underside of the teapot.",
    origin: "From Latin *fastidium*, a feeling of distaste or aversion."
  },
  {
    word: "Crescendo",
    pronunciation: "kruh-SHEN-doh",
    part: "noun",
    theme: "magnolia",
    definition: "A gradual increase in loudness.",
    example: "The cicadas built to a crescendo as dusk fell.",
    origin: "From Italian *crescendo*, growing, from the verb *crescere*."
  },
  {
    word: "Sinecure",
    pronunciation: "SY-nih-kyoor",
    part: "noun",
    theme: "wildflower",
    definition: "A paid position with little work attached.",
    example: "The supposed sinecure came with a phone that rang all night.",
    origin: "From Latin *sine cura*, without care, once used of a church post without pastoral duties."
  },
  {
    word: "Efflorescence",
    pronunciation: "ef-luh-RESS-uhns",
    part: "noun",
    theme: "cherry-blossom",
    definition: "A period of vigorous flowering or creativity.",
    example: "Two small presses sparked an efflorescence of local poetry.",
    origin: "From Latin *efflorescere*, to burst into bloom."
  },
  {
    word: "Pithy",
    pronunciation: "PITH-ee",
    part: "adjective",
    theme: "eucalyptus",
    definition: "Brief and full of meaning.",
    example: "Her pithy review fit on the back of the ticket.",
    origin: "The soft core of a stem, its *pith*, came to mean the substance of an idea."
  },
  {
    word: "Gloaming",
    pronunciation: "GLOH-ming",
    part: "noun",
    theme: "lavender",
    definition: "The dim light around sunset.",
    example: "In the gloaming, every fence post looked like a waiting figure.",
    origin: "From Old English *glomung*, twilight, preserved especially in Scots."
  },
  {
    word: "Prudent",
    pronunciation: "PROO-duhnt",
    part: "adjective",
    theme: "citrus",
    definition: "Showing care for the consequences of a choice.",
    example: "One look at the clouds made a shorter route seem prudent.",
    origin: "From Latin *prudens*, foreseeing or wise."
  },
  {
    word: "Cornucopia",
    pronunciation: "kor-nuh-KOH-pee-uh",
    part: "noun",
    theme: "autumn",
    definition: "An abundant supply of good things.",
    example: "One pear tree supplied a cornucopia of pies, jams, and ciders.",
    origin: "Latin *cornu copiae* means horn of plenty, a vessel of endless bounty in myth."
  },
  {
    word: "Inchoate",
    pronunciation: "in-KOH-it",
    part: "adjective",
    theme: "magnolia",
    definition: "Only partly formed or developed.",
    example: "At lunch the novel was still an inchoate idea on a napkin.",
    origin: "From Latin *inchoare*, to begin."
  },
  {
    word: "Zephyr",
    pronunciation: "ZEF-er",
    part: "noun",
    theme: "mediterranean",
    definition: "A gentle breeze.",
    example: "A zephyr lifted the curtain just enough to stir the papers.",
    origin: "The ancient Greeks called the west wind *Zephyros*."
  },
  {
    word: "Circumspect",
    pronunciation: "SUR-kuhm-spekt",
    part: "adjective",
    theme: "autumn",
    definition: "Careful to consider risks before acting.",
    example: "After the last leak, she was circumspect about sharing drafts.",
    origin: "From Latin *circumspicere*, to look around."
  },
  {
    word: "Bucolic",
    pronunciation: "byoo-KAH-lik",
    part: "adjective",
    theme: "wildflower",
    definition: "Suggesting the simple pleasures of country life.",
    example: "The bucolic scene came with a tractor that started at five.",
    origin: "From Greek *boukolos*, a cowherd, the subject of many pastoral poems."
  },
  {
    word: "Trepidation",
    pronunciation: "trep-ih-DAY-shuhn",
    part: "noun",
    theme: "winter",
    definition: "Nervous anticipation of something uncertain.",
    example: "With some trepidation I handed my father the car keys again.",
    origin: "From Latin *trepidare*, to tremble or be agitated."
  },
  {
    word: "Banter",
    pronunciation: "BAN-ter",
    part: "noun",
    theme: "citrus",
    definition: "A playful exchange of teasing remarks.",
    example: "Their familiar banter made the long shift feel short.",
    origin: "Its origin is uncertain. Early English uses often involved sharper mockery."
  },
  {
    word: "Diaphanous",
    pronunciation: "dy-AF-uh-nuhs",
    part: "adjective",
    theme: "winter",
    definition: "So fine and delicate that light passes through it.",
    example: "Sunlight caught the diaphanous wings of a dragonfly on a reed.",
    origin: "From Greek *diaphainein*, to show through."
  },
  {
    word: "Anachronism",
    pronunciation: "uh-NAK-ruh-niz-uhm",
    part: "noun",
    theme: "magnolia",
    definition: "Something that belongs to a different time.",
    example: "The zipper on the Roman soldier’s tunic was an anachronism.",
    origin: "Greek *chronos* means time. *Anachronismos* referred to an error in dating."
  },
  {
    word: "Savor",
    pronunciation: "SAY-ver",
    part: "verb",
    theme: "citrus",
    definition: "To take time to enjoy something fully.",
    example: "We lingered to savor the last peach of the season.",
    origin: "From Latin *sapor*, taste or flavor, by way of French."
  },
  {
    word: "Chicanery",
    pronunciation: "shih-KAY-nuh-ree",
    part: "noun",
    theme: "wildflower",
    definition: "Deception through clever tricks or evasions.",
    example: "A little accounting chicanery had made the losses disappear.",
    origin: "From French *chicanerie*, trickery, especially in legal disputes."
  },
  {
    word: "Sylvan",
    pronunciation: "SIL-vuhn",
    part: "adjective",
    theme: "woodland",
    definition: "Of the woods or shaded by trees.",
    example: "We traded the bright highway for a sylvan path beside the mill.",
    origin: "From Latin *silva*, a wood or forest."
  },
  {
    word: "Ameliorate",
    pronunciation: "uh-MEEL-yuh-rayt",
    part: "verb",
    theme: "winter",
    definition: "To improve a difficult situation.",
    example: "A later start might ameliorate the morning rush.",
    origin: "The Latin comparative *melior* means better."
  },
  {
    word: "Enigma",
    pronunciation: "ih-NIG-muh",
    part: "noun",
    theme: "eucalyptus",
    definition: "A person or thing that defies explanation.",
    example: "The locked piano was an enigma until we found the hollow keys.",
    origin: "From Greek *ainigma*, a riddle or a saying with a hidden meaning."
  },
  {
    word: "Sirocco",
    pronunciation: "suh-RAH-koh",
    part: "noun",
    theme: "desert",
    definition: "A hot wind blowing from the Sahara toward the Mediterranean.",
    example: "The sirocco left a fine film of red dust on the balconies.",
    origin: "Italian *scirocco* comes from an Arabic word for an easterly wind."
  },
  {
    word: "Frugal",
    pronunciation: "FROO-guhl",
    part: "adjective",
    theme: "coastal",
    definition: "Careful to avoid waste or needless expense.",
    example: "My frugal aunt saved the paper wrappers to start the stove.",
    origin: "From Latin *frugalis*, thrifty, related to *frux*, fruit or produce."
  },
  {
    word: "Timbre",
    pronunciation: "TAM-ber",
    part: "noun",
    theme: "magnolia",
    definition: "The distinctive tone of a voice or instrument.",
    example: "I knew the warm timbre of her cello before I saw her.",
    origin: "French *timbre* once meant a bell and later the quality of its sound."
  },
  {
    word: "Mirth",
    pronunciation: "MURTH",
    part: "noun",
    theme: "cherry-blossom",
    definition: "Gladness expressed in laughter.",
    example: "An unplanned sneeze in the solemn pause sent us into fits of mirth.",
    origin: "The Old English ancestor of *mirth* was related to the word for merry."
  },
  {
    word: "Ostensible",
    pronunciation: "ah-STEN-suh-buhl",
    part: "adjective",
    theme: "lavender",
    definition: "Stated as true, though perhaps concealing another reason.",
    example: "His ostensible errand was milk, but he came home with a puppy.",
    origin: "From Latin *ostendere*, to show or display."
  },
  {
    word: "Abloom",
    pronunciation: "uh-BLOOM",
    part: "adjective",
    theme: "magnolia",
    definition: "Covered with open flowers.",
    example: "By April the courtyard was abloom with pink and ivory.",
    origin: "Built from *bloom* and the English prefix *a-* indicating a state."
  },
  {
    word: "Reconcile",
    pronunciation: "REK-uhn-syl",
    part: "verb",
    theme: "winter",
    definition: "To bring conflicting things into agreement.",
    example: "She stayed late to reconcile the receipts with the ledger.",
    origin: "From Latin *reconciliare*, to bring together again."
  },
  {
    word: "Sepia",
    pronunciation: "SEE-pee-uh",
    part: "noun",
    theme: "autumn",
    definition: "A warm brown color familiar from old photographs.",
    example: "In sepia the modern street looked a century older.",
    origin: "Greek *sepia* meant cuttlefish, whose ink once supplied the pigment."
  },
  {
    word: "Wistful",
    pronunciation: "WIST-fuhl",
    part: "adjective",
    theme: "desert",
    definition: "Full of quiet longing tinged with sadness.",
    example: "The whistle of a departing train always makes him wistful.",
    origin: "The older word *wistly* meant intently or attentively."
  },
  {
    word: "Paradox",
    pronunciation: "PAIR-uh-dahks",
    part: "noun",
    theme: "eucalyptus",
    definition: "A seeming contradiction that may reveal a truth.",
    example: "The paradox of the archive was that more records made the past less clear.",
    origin: "Greek *paradoxos* meant contrary to expectation."
  },
  {
    word: "Littoral",
    pronunciation: "LIT-er-uhl",
    part: "adjective",
    theme: "coastal",
    definition: "Relating to the shore of a sea or lake.",
    example: "At low tide we explored the littoral pools with a magnifying glass.",
    origin: "From Latin *litus*, shore."
  },
  {
    word: "Astute",
    pronunciation: "uh-STOOT",
    part: "adjective",
    theme: "wildflower",
    definition: "Quick to understand a situation and use it wisely.",
    example: "Her astute question exposed the one cost we had overlooked.",
    origin: "From Latin *astutus*, clever or crafty."
  },
  {
    word: "Garrulous",
    pronunciation: "GAIR-uh-luhs",
    part: "adjective",
    theme: "coastal",
    definition: "Given to talking at length about little things.",
    example: "The garrulous barber finished three stories before my trim.",
    origin: "From Latin *garrire*, to chatter."
  },
  {
    word: "Evanescent",
    pronunciation: "ev-uh-NESS-uhnt",
    part: "adjective",
    theme: "cherry-blossom",
    definition: "Quickly fading from sight or memory.",
    example: "The soap bubble held an evanescent rainbow.",
    origin: "From Latin *evanescere*, to vanish gradually."
  },
  {
    word: "Mendacity",
    pronunciation: "men-DASS-ih-tee",
    part: "noun",
    theme: "citrus",
    definition: "A habit of telling lies.",
    example: "His reputation for mendacity outlived even his most spectacular fib.",
    origin: "From Latin *mendax*, lying or deceitful."
  },
  {
    word: "Panacea",
    pronunciation: "pan-uh-SEE-uh",
    part: "noun",
    theme: "eucalyptus",
    definition: "A supposed remedy for every difficulty.",
    example: "A bigger kitchen proved no panacea for our cooking disputes.",
    origin: "Greek *pan* means all and *akos* means remedy."
  },
  {
    word: "Solace",
    pronunciation: "SAH-lis",
    part: "noun",
    theme: "lavender",
    definition: "Comfort in a time of grief or distress.",
    example: "She found solace in the small rituals of watering the garden.",
    origin: "From Latin *solacium*, comfort or consolation."
  },
  {
    word: "Precarious",
    pronunciation: "prih-KAIR-ee-uhs",
    part: "adjective",
    theme: "cherry-blossom",
    definition: "Uncertain or dangerously unstable.",
    example: "The cat chose a precarious perch atop the record player.",
    origin: "Latin *precarius* described something granted on request and liable to be withdrawn."
  },
  {
    word: "Sibilant",
    pronunciation: "SIB-uh-luhnt",
    part: "adjective",
    theme: "coastal",
    definition: "Making a hissing sound like the letter s.",
    example: "The sibilant rush of the tide filled the cave.",
    origin: "From Latin *sibilare*, to whistle or hiss."
  },
  {
    word: "Convivial",
    pronunciation: "kuhn-VIV-ee-uhl",
    part: "adjective",
    theme: "mediterranean",
    definition: "Cheerful and sociable, especially over food and drink.",
    example: "A cramped table made for a surprisingly convivial dinner.",
    origin: "From Latin *convivium*, a feast, literally a living together."
  },
  {
    word: "Conundrum",
    pronunciation: "kuh-NUN-druhm",
    part: "noun",
    theme: "autumn",
    definition: "A problem that is especially hard to solve.",
    example: "Fitting four basses into one taxi posed a practical conundrum.",
    origin: "The origin is uncertain. An older sense was a riddle answered with a pun."
  },
  {
    word: "Rime",
    pronunciation: "RYM",
    part: "noun",
    theme: "winter",
    definition: "A coating of ice left by freezing mist.",
    example: "A rind of rime made every wire on the fence look white.",
    origin: "Old English *hrim* meant frost. The word is unrelated to *rhyme*."
  },
  {
    word: "Surreptitious",
    pronunciation: "sur-uhp-TISH-uhs",
    part: "adjective",
    theme: "coastal",
    definition: "Done in secret to avoid notice.",
    example: "She took a surreptitious peek at the last page.",
    origin: "From Latin *surripere*, to snatch away secretly."
  },
  {
    word: "Palatable",
    pronunciation: "PAL-uh-tuh-buhl",
    part: "adjective",
    theme: "citrus",
    definition: "Pleasant to taste or easy to accept.",
    example: "A squeeze of lime made the bitter tonic palatable.",
    origin: "The *palate*, or roof of the mouth, came to stand for the sense of taste."
  },
  {
    word: "Labyrinth",
    pronunciation: "LAB-uh-rinth",
    part: "noun",
    theme: "eucalyptus",
    definition: "A confusing network of winding passages.",
    example: "The old courthouse had a labyrinth of stairs behind the bench.",
    origin: "Greek *labyrinthos* named the maze said to house the Minotaur."
  },
  {
    word: "Modicum",
    pronunciation: "MAH-dih-kuhm",
    part: "noun",
    theme: "mediterranean",
    definition: "A small amount of something.",
    example: "With a modicum of luck we could still catch the ferry.",
    origin: "From Latin *modicum*, a little, related to *modus*, measure."
  },
  {
    word: "Aplomb",
    pronunciation: "uh-PLAHM",
    part: "noun",
    theme: "wildflower",
    definition: "Poise under pressure.",
    example: "She caught the falling cake with remarkable aplomb.",
    origin: "French *à plomb* means vertically, like a hanging plumb line."
  },
  {
    word: "Coppice",
    pronunciation: "KAH-pis",
    part: "noun",
    theme: "woodland",
    definition: "A small wood cut periodically to encourage new shoots.",
    example: "The basket maker gathered willow rods in the coppice.",
    origin: "From Old French *copeiz*, a wood cut regularly, related to the verb for cutting."
  },
  {
    word: "Deft",
    pronunciation: "DEFT",
    part: "adjective",
    theme: "autumn",
    definition: "Skillful and quick in movement.",
    example: "A deft flick of his wrist released the knot.",
    origin: "Old English *gedæfte* meant gentle or fitting."
  },
  {
    word: "Eloquent",
    pronunciation: "EL-uh-kwuhnt",
    part: "adjective",
    theme: "coastal",
    definition: "Powerfully expressive in words or gestures.",
    example: "Her empty chair was an eloquent protest.",
    origin: "From Latin *eloqui*, to speak out."
  },
  {
    word: "Balm",
    pronunciation: "BAHM",
    part: "noun",
    theme: "eucalyptus",
    definition: "Something that soothes pain or distress.",
    example: "The familiar scent of home was a balm after the long trip.",
    origin: "Greek *balsamon* named an aromatic resin used in healing."
  },
  {
    word: "Impetus",
    pronunciation: "IM-puh-tuhs",
    part: "noun",
    theme: "mediterranean",
    definition: "A force that sets something in motion.",
    example: "One lost letter gave her the impetus to digitize the archive.",
    origin: "From Latin *impetus*, a rush or attack."
  },
  {
    word: "Translucent",
    pronunciation: "trans-LOO-suhnt",
    part: "adjective",
    theme: "winter",
    definition: "Letting light through while blurring shapes.",
    example: "A translucent screen turned the dancers into silhouettes.",
    origin: "From Latin *translucere*, to shine through."
  },
  {
    word: "Anecdote",
    pronunciation: "AN-ik-doht",
    part: "noun",
    theme: "eucalyptus",
    definition: "A short account of a telling incident.",
    example: "His favorite anecdote began with a bishop in an elevator.",
    origin: "Greek *anekdota* meant things left unpublished."
  },
  {
    word: "Ebullient",
    pronunciation: "ih-BUL-yuhnt",
    part: "adjective",
    theme: "citrus",
    definition: "Overflowing with high spirits.",
    example: "Our ebullient guide greeted each new bird like an old friend.",
    origin: "From Latin *ebullire*, to bubble up or boil over."
  },
  {
    word: "Reticent",
    pronunciation: "RET-ih-suhnt",
    part: "adjective",
    theme: "woodland",
    definition: "Reluctant to reveal thoughts or feelings.",
    example: "Usually reticent, my grandfather talked for hours about the sea.",
    origin: "From Latin *reticere*, to keep silent."
  },
  {
    word: "Mosaic",
    pronunciation: "moh-ZAY-ik",
    part: "noun",
    theme: "mediterranean",
    definition: "A picture assembled from small pieces of colored material.",
    example: "A mosaic of tiny tiles showed fish swimming across the floor.",
    origin: "Italian *mosaico* traces back to a Greek word associated with the Muses."
  },
  {
    word: "Tenable",
    pronunciation: "TEN-uh-buhl",
    part: "adjective",
    theme: "cherry-blossom",
    definition: "Capable of being defended against criticism.",
    example: "With the new dates, her theory was no longer tenable.",
    origin: "From French *tenir*, to hold or maintain."
  },
  {
    word: "Beguile",
    pronunciation: "bih-GYL",
    part: "verb",
    theme: "autumn",
    definition: "To charm and hold someone’s attention.",
    example: "A good storyteller can beguile an entire room.",
    origin: "Built on *guile*, cunning. An earlier sense was to deceive."
  },
  {
    word: "Spindrift",
    pronunciation: "SPIN-drift",
    part: "noun",
    theme: "coastal",
    definition: "Fine spray blown from the tops of waves.",
    example: "Spindrift salted our lips long before we reached the beach.",
    origin: "Scots *spoon-drift* referred to spray driven by the wind."
  },
  {
    word: "Furtive",
    pronunciation: "FUR-tiv",
    part: "adjective",
    theme: "cherry-blossom",
    definition: "Trying to escape notice, as if hiding something.",
    example: "A furtive glance at the clock betrayed his impatience.",
    origin: "From Latin *furtivus*, stolen or secret, related to *fur*, thief."
  },
  {
    word: "Meticulous",
    pronunciation: "muh-TIK-yuh-luhs",
    part: "adjective",
    theme: "wildflower",
    definition: "Taking great care over every detail.",
    example: "Her meticulous map marked every drinking fountain in town.",
    origin: "From Latin *meticulosus*, fearful, from *metus*, fear."
  },
  {
    word: "Auburn",
    pronunciation: "AW-bern",
    part: "adjective",
    theme: "autumn",
    definition: "A rich reddish brown.",
    example: "The evening light brought out the auburn streaks in his beard.",
    origin: "Latin *albus* meant white. The word once described much lighter hair."
  },
  {
    word: "Reverie",
    pronunciation: "REV-uh-ree",
    part: "noun",
    theme: "lavender",
    definition: "A pleasant spell of drifting thought.",
    example: "The kettle’s whistle broke my reverie.",
    origin: "From French *rêverie*, daydreaming, from *rêver*, to dream."
  },
  {
    word: "Debacle",
    pronunciation: "dih-BAH-kuhl",
    part: "noun",
    theme: "cherry-blossom",
    definition: "A sudden and complete failure.",
    example: "The first rehearsal was a debacle involving two missing actors.",
    origin: "French *débâcle* once described river ice breaking up."
  },
  {
    word: "Bespoke",
    pronunciation: "bih-SPOHK",
    part: "adjective",
    theme: "desert",
    definition: "Made to suit one particular customer.",
    example: "His bespoke suit had a pocket just for his harmonica.",
    origin: "The verb *bespeak* once meant to order something in advance."
  },
  {
    word: "Saffron",
    pronunciation: "SAF-ruhn",
    part: "noun",
    theme: "mediterranean",
    definition: "A golden spice made from the stigmas of a crocus.",
    example: "A few threads of saffron turned the rice gold.",
    origin: "From Arabic *za‘faran*, the spice, by way of European trade."
  },
  {
    word: "Alacrity",
    pronunciation: "uh-LAK-rih-tee",
    part: "noun",
    theme: "magnolia",
    definition: "Cheerful readiness to act.",
    example: "He accepted the invitation to dinner with surprising alacrity.",
    origin: "From Latin *alacritas*, liveliness or eagerness."
  },
  {
    word: "Caveat",
    pronunciation: "KAV-ee-aht",
    part: "noun",
    theme: "winter",
    definition: "A warning or condition attached to a statement.",
    example: "The cabin was ours for a song, with one caveat about the roof.",
    origin: "Latin *caveat* means let him beware."
  },
  {
    word: "Nocturne",
    pronunciation: "NAHK-turn",
    part: "noun",
    theme: "lavender",
    definition: "A musical composition evoking the night.",
    example: "The last notes of the nocturne faded into the street noise.",
    origin: "From French *nocturne*, of the night, from Latin *nox*, night."
  },
  {
    word: "Germane",
    pronunciation: "jer-MAYN",
    part: "adjective",
    theme: "wildflower",
    definition: "Directly relevant to the matter at hand.",
    example: "Only one of the fifty letters was germane to the case.",
    origin: "Latin *germanus* meant closely related, as siblings are."
  },
  {
    word: "Vernal",
    pronunciation: "VUR-nuhl",
    part: "adjective",
    theme: "cherry-blossom",
    definition: "Belonging to spring.",
    example: "The first vernal showers woke the frogs in the pond.",
    origin: "From Latin *ver*, spring."
  },
  {
    word: "Fiasco",
    pronunciation: "fee-AS-koh",
    part: "noun",
    theme: "winter",
    definition: "An embarrassing failure.",
    example: "The balloon launch became a fiasco when the ceiling fans started.",
    origin: "Italian *fare fiasco* means to fail and literally to make a bottle."
  },
  {
    word: "Insouciance",
    pronunciation: "in-SOO-see-uhns",
    part: "noun",
    theme: "mediterranean",
    definition: "An easy lack of concern.",
    example: "He strode onto the high wire with the insouciance of a Sunday stroller.",
    origin: "French *souci* means worry. The prefix *in-* takes it away."
  },
  {
    word: "Parched",
    pronunciation: "PARCHT",
    part: "adjective",
    theme: "desert",
    definition: "Extremely dry or thirsty.",
    example: "At noon the parched trail gave off little clouds of dust.",
    origin: "The verb *parch* once described drying or roasting grain with heat."
  },
  {
    word: "Augment",
    pronunciation: "awg-MENT",
    part: "verb",
    theme: "cherry-blossom",
    definition: "To increase the size or strength of something.",
    example: "Two neighborhood choirs will augment the chorus.",
    origin: "From Latin *augere*, to increase."
  },
  {
    word: "Epiphany",
    pronunciation: "ih-PIF-uh-nee",
    part: "noun",
    theme: "mediterranean",
    definition: "A sudden moment of insight.",
    example: "My epiphany came halfway through washing the dishes.",
    origin: "From Greek *epiphaneia*, an appearance or manifestation."
  },
  {
    word: "Motley",
    pronunciation: "MAHT-lee",
    part: "adjective",
    theme: "wildflower",
    definition: "Made up of strikingly different elements.",
    example: "A motley crew of bakers and sailors joined the search.",
    origin: "*Motley* once named a cloth of mixed colors worn by jesters."
  },
  {
    word: "Talisman",
    pronunciation: "TAL-iz-muhn",
    part: "noun",
    theme: "autumn",
    definition: "An object believed to bring luck or protection.",
    example: "The worn subway token was her talisman on opening nights.",
    origin: "From Arabic *tilasm*, a magical charm, ultimately from Greek."
  },
  {
    word: "Brittle",
    pronunciation: "BRIT-uhl",
    part: "adjective",
    theme: "winter",
    definition: "Hard but easily broken.",
    example: "The brittle reeds snapped under the first snow.",
    origin: "Related to an Old English verb meaning to break into pieces."
  },
  {
    word: "Prosaic",
    pronunciation: "proh-ZAY-ik",
    part: "adjective",
    theme: "autumn",
    definition: "Ordinary and lacking imagination.",
    example: "The mysterious ticking had a prosaic source, a kitchen timer.",
    origin: "From Latin *prosa*, ordinary speech, as distinct from verse."
  },
  {
    word: "Sonorous",
    pronunciation: "SAH-ner-uhs",
    part: "adjective",
    theme: "cherry-blossom",
    definition: "Deep, full, and rich in sound.",
    example: "The sonorous bell carried across the entire valley.",
    origin: "From Latin *sonorus*, resonant, from *sonus*, sound."
  },
  {
    word: "Inundate",
    pronunciation: "IN-uhn-dayt",
    part: "verb",
    theme: "coastal",
    definition: "To overwhelm with a great quantity.",
    example: "One radio mention was enough to inundate the shop with orders.",
    origin: "From Latin *inundare*, to flood, from *unda*, wave."
  },
  {
    word: "Deliberate",
    pronunciation: "dih-LIB-uh-rayt",
    part: "verb",
    theme: "citrus",
    definition: "To think carefully before deciding.",
    example: "The judges needed an hour to deliberate over two pies.",
    origin: "Latin *deliberare* meant to weigh a question carefully."
  },
  {
    word: "Raconteur",
    pronunciation: "rak-ahn-TUR",
    part: "noun",
    theme: "wildflower",
    definition: "A person skilled at telling stories.",
    example: "Our resident raconteur could make a trip to the dentist riveting.",
    origin: "From French *raconter*, to tell or relate."
  },
  {
    word: "Florid",
    pronunciation: "FLOR-id",
    part: "adjective",
    theme: "magnolia",
    definition: "Elaborately decorated or excessively ornate.",
    example: "The florid invitation took a paragraph to say when to arrive.",
    origin: "From Latin *floridus*, in bloom, from *flos*, flower."
  },
  {
    word: "Dispel",
    pronunciation: "dih-SPEL",
    part: "verb",
    theme: "cherry-blossom",
    definition: "To make a doubt or fear disappear.",
    example: "A photograph helped dispel the rumors of a monster.",
    origin: "From Latin *dispellere*, to drive apart."
  },
  {
    word: "Quiescent",
    pronunciation: "kwy-ESS-uhnt",
    part: "adjective",
    theme: "mediterranean",
    definition: "Temporarily quiet or inactive.",
    example: "The volcano beneath our picnic blanket was mercifully quiescent.",
    origin: "From Latin *quiescere*, to come to rest."
  },
  {
    word: "Aromatic",
    pronunciation: "air-uh-MAT-ik",
    part: "adjective",
    theme: "eucalyptus",
    definition: "Having a distinct, pleasant fragrance.",
    example: "The aromatic leaves scented my hands all afternoon.",
    origin: "Greek *aroma* meant a fragrant spice or herb."
  },
  {
    word: "Incredulous",
    pronunciation: "in-KREJ-uh-luhs",
    part: "adjective",
    theme: "woodland",
    definition: "Unwilling or unable to believe something.",
    example: "The mechanic gave my improvised repair an incredulous look.",
    origin: "From Latin *incredulus*, disbelieving, from *credere*, to believe."
  },
  {
    word: "Cachet",
    pronunciation: "ka-SHAY",
    part: "noun",
    theme: "mediterranean",
    definition: "A special prestige that wins admiration.",
    example: "A tiny gold seal gave the new prize instant cachet.",
    origin: "From French *cachet*, a seal stamped on a document."
  },
  {
    word: "Russet",
    pronunciation: "RUSS-it",
    part: "adjective",
    theme: "autumn",
    definition: "Reddish brown in color.",
    example: "A russet fox slipped through the last row of pumpkins.",
    origin: "Old French *rousset* meant reddish, from *rous*, red."
  },
  {
    word: "Atrophy",
    pronunciation: "AT-ruh-fee",
    part: "verb",
    theme: "coastal",
    definition: "To weaken or waste away through disuse.",
    example: "Without regular conversation my Italian began to atrophy.",
    origin: "From Greek *atrophia*, lack of nourishment."
  },
  {
    word: "Maverick",
    pronunciation: "MAV-er-ik",
    part: "noun",
    theme: "autumn",
    definition: "An independent person who resists convention.",
    example: "The orchestra’s maverick played the cello standing up.",
    origin: "Named for Samuel Maverick, a Texas rancher known for unbranded cattle."
  },
  {
    word: "Filigree",
    pronunciation: "FIL-ih-gree",
    part: "noun",
    theme: "magnolia",
    definition: "Delicate ornamental work made of fine wire.",
    example: "A silver filigree of leaves encircled the mirror.",
    origin: "From Latin *filum*, thread, and *granum*, grain."
  },
  {
    word: "Lucid",
    pronunciation: "LOO-sid",
    part: "adjective",
    theme: "citrus",
    definition: "Clear and easy to understand.",
    example: "Her lucid directions got us through the city without a map.",
    origin: "From Latin *lucidus*, bright or shining."
  },
  {
    word: "Canopy",
    pronunciation: "KAN-uh-pee",
    part: "noun",
    theme: "woodland",
    definition: "The upper layer of branches and leaves in a forest.",
    example: "Sunlight fell through the canopy in shifting coins of gold.",
    origin: "Greek *konopeion* was a bed hung with mosquito curtains."
  },
  {
    word: "Vicarious",
    pronunciation: "vy-KAIR-ee-uhs",
    part: "adjective",
    theme: "winter",
    definition: "Experienced through another person’s adventures.",
    example: "We took vicarious pleasure in her letters from Peru.",
    origin: "From Latin *vicarius*, acting in another’s place."
  },
  {
    word: "Fathom",
    pronunciation: "FATH-uhm",
    part: "verb",
    theme: "coastal",
    definition: "To grasp the meaning of something elusive.",
    example: "I could never fathom why she kept every broken watch.",
    origin: "A *fathom* was the span of outstretched arms, used to measure depth."
  },
  {
    word: "Inimitable",
    pronunciation: "ih-NIM-ih-tuh-buhl",
    part: "adjective",
    theme: "woodland",
    definition: "So distinctive that no one can copy it.",
    example: "The note ended with his inimitable looping signature.",
    origin: "From Latin *inimitabilis*, impossible to imitate."
  },
  {
    word: "Lilt",
    pronunciation: "LILT",
    part: "noun",
    theme: "magnolia",
    definition: "A light, rising and falling rhythm.",
    example: "I heard the lilt of my grandmother’s voice in my daughter’s laugh.",
    origin: "Early Scots uses of *lilt* included singing a lively tune."
  },
  {
    word: "Nascent",
    pronunciation: "NAY-suhnt",
    part: "adjective",
    theme: "cherry-blossom",
    definition: "Just beginning to take shape.",
    example: "The nascent theater company rehearsed in a garage.",
    origin: "From Latin *nasci*, to be born."
  },
  {
    word: "Jettison",
    pronunciation: "JET-ih-suhn",
    part: "verb",
    theme: "coastal",
    definition: "To discard something to lighten a burden.",
    example: "We had to jettison two chapters to save the ending.",
    origin: "An old maritime term for throwing cargo overboard, from Latin *jactare*, to throw."
  },
  {
    word: "Soporific",
    pronunciation: "sah-puh-RIF-ik",
    part: "adjective",
    theme: "lavender",
    definition: "Likely to bring on sleep.",
    example: "The steady hum of the train had a soporific effect.",
    origin: "Latin *sopor* means deep sleep and *facere* means to make."
  },
  {
    word: "Intransigent",
    pronunciation: "in-TRAN-sih-juhnt",
    part: "adjective",
    theme: "eucalyptus",
    definition: "Unwilling to compromise.",
    example: "Both sides remained intransigent even after the coffee ran out.",
    origin: "From Spanish *intransigente*, refusing to come to terms."
  },
  {
    word: "Frisson",
    pronunciation: "free-SOHN",
    part: "noun",
    theme: "winter",
    definition: "A sudden shiver of delight or fear.",
    example: "A frisson ran through the audience as the lights dimmed.",
    origin: "From French *frisson*, a shiver or chill."
  },
  {
    word: "Empirical",
    pronunciation: "em-PEER-ih-kuhl",
    part: "adjective",
    theme: "cherry-blossom",
    definition: "Based on observation or experiment.",
    example: "A season of counting bees gave us empirical evidence of their return.",
    origin: "From Greek *empeiria*, experience."
  },
  {
    word: "Ramble",
    pronunciation: "RAM-buhl",
    part: "verb",
    theme: "wildflower",
    definition: "To walk without a fixed route.",
    example: "On Sundays we ramble through the fields until hunger turns us home.",
    origin: "An early English sense was to wander about with little purpose."
  },
  {
    word: "Oblique",
    pronunciation: "oh-BLEEK",
    part: "adjective",
    theme: "magnolia",
    definition: "Indirect or deliberately hard to pin down.",
    example: "His oblique reference to a birthday fooled nobody.",
    origin: "From Latin *obliquus*, slanting or sideways."
  },
  {
    word: "Ambrosia",
    pronunciation: "am-BROH-zhuh",
    part: "noun",
    theme: "mediterranean",
    definition: "Food or drink of exceptional delight.",
    example: "After a day on the trail, canned peaches tasted like ambrosia.",
    origin: "Greek *ambrosia* was the food of the immortals."
  },
  {
    word: "Gumption",
    pronunciation: "GUMP-shuhn",
    part: "noun",
    theme: "eucalyptus",
    definition: "The initiative and nerve to get something done.",
    example: "She had the gumption to ask the conductor for a lesson.",
    origin: "The Scots word *gumption* originally suggested common sense."
  },
  {
    word: "Incandescent",
    pronunciation: "in-kuhn-DESS-uhnt",
    part: "adjective",
    theme: "desert",
    definition: "Glowing with intense heat.",
    example: "The glassblower twirled a bead of incandescent glass.",
    origin: "From Latin *incandescere*, to grow white hot."
  },
  {
    word: "Transient",
    pronunciation: "TRAN-zee-uhnt",
    part: "adjective",
    theme: "woodland",
    definition: "Present for only a short time.",
    example: "A transient patch of blue opened between the storms.",
    origin: "From Latin *transire*, to pass across."
  },
  {
    word: "Rapport",
    pronunciation: "ra-PORE",
    part: "noun",
    theme: "winter",
    definition: "An easy sense of mutual understanding.",
    example: "They struck up a rapport over a shared dislike of olives.",
    origin: "French *rapport* means a connection or relation."
  },
  {
    word: "Deciduous",
    pronunciation: "dih-SIJ-oo-uhs",
    part: "adjective",
    theme: "autumn",
    definition: "Shedding leaves at a particular season.",
    example: "The deciduous hedge offered little privacy by November.",
    origin: "From Latin *decidere*, to fall off."
  },
  {
    word: "Finesse",
    pronunciation: "fih-NESS",
    part: "noun",
    theme: "cherry-blossom",
    definition: "Delicate skill in handling a tricky task.",
    example: "Untangling the necklace required finesse and two sewing needles.",
    origin: "From French *finesse*, delicacy or subtlety."
  },
  {
    word: "Bombast",
    pronunciation: "BAHM-bast",
    part: "noun",
    theme: "wildflower",
    definition: "Grand language with little substance.",
    example: "Beneath all the bombast lay a simple request for money.",
    origin: "*Bombast* once meant cotton padding used to puff out clothes."
  },
  {
    word: "Dappled",
    pronunciation: "DAP-uhld",
    part: "adjective",
    theme: "woodland",
    definition: "Marked by patches of light or color.",
    example: "We stopped for lunch in the dappled shade of an oak.",
    origin: "A *dapple* is a spot of color, once especially familiar on horses."
  },
  {
    word: "Catalyst",
    pronunciation: "KAT-uh-list",
    part: "noun",
    theme: "desert",
    definition: "Something that sets a change in motion.",
    example: "The loss of the last bakery became a catalyst for a food cooperative.",
    origin: "From Greek *katalysis*, a loosening. The figurative sense came from chemistry."
  },
  {
    word: "Brevity",
    pronunciation: "BREV-ih-tee",
    part: "noun",
    theme: "magnolia",
    definition: "The quality of being short in time or words.",
    example: "The brevity of the speech delighted the hungry guests.",
    origin: "From Latin *brevis*, short."
  },
  {
    word: "Nebulous",
    pronunciation: "NEB-yuh-luhs",
    part: "adjective",
    theme: "desert",
    definition: "Vague or hazy in outline.",
    example: "Our nebulous travel plans included a train and little else.",
    origin: "From Latin *nebula*, mist or cloud."
  },
  {
    word: "Redolent",
    pronunciation: "RED-uh-luhnt",
    part: "adjective",
    theme: "lavender",
    definition: "Strongly suggestive of something, often through scent.",
    example: "The linen cupboard was redolent of cedar and lavender.",
    origin: "From Latin *redolere*, to give off a scent."
  },
  {
    word: "Hindsight",
    pronunciation: "HYND-syt",
    part: "noun",
    theme: "mediterranean",
    definition: "Understanding gained after an event.",
    example: "In hindsight, an outdoor wedding in November was a gamble.",
    origin: "English joins *hind*, behind, to *sight*, a way of looking back."
  },
  {
    word: "Maelstrom",
    pronunciation: "MAYL-struhm",
    part: "noun",
    theme: "coastal",
    definition: "A powerful whirlpool or a state of violent turmoil.",
    example: "The quiet lobby became a maelstrom of luggage and shouting.",
    origin: "From Dutch words for grinding and stream, once used of a Norwegian current."
  },
  {
    word: "Eccentric",
    pronunciation: "ik-SEN-trik",
    part: "adjective",
    theme: "winter",
    definition: "Strikingly unconventional in habits or taste.",
    example: "Her eccentric uncle kept a separate diary for each of his cats.",
    origin: "Greek *ekkentros* meant away from the center."
  },
  {
    word: "Austere",
    pronunciation: "aw-STEER",
    part: "adjective",
    theme: "desert",
    definition: "Severely plain and unadorned.",
    example: "A single red bowl brightened the austere room.",
    origin: "From Greek *austeros*, harsh or bitter to the taste."
  },
  {
    word: "Compunction",
    pronunciation: "kuhm-PUNK-shuhn",
    part: "noun",
    theme: "woodland",
    definition: "An uneasy feeling about doing something wrong.",
    example: "He felt a pang of compunction as he took the last biscuit.",
    origin: "From Latin *compungere*, to prick sharply, like a jab of conscience."
  },
  {
    word: "Iridescent",
    pronunciation: "ir-ih-DESS-uhnt",
    part: "adjective",
    theme: "wildflower",
    definition: "Showing colors that shift with the viewing angle.",
    example: "An iridescent beetle flashed green and bronze on the windowsill.",
    origin: "Named for *Iris*, the Greek rainbow goddess."
  },
  {
    word: "Droll",
    pronunciation: "DROHL",
    part: "adjective",
    theme: "eucalyptus",
    definition: "Amusing in a curious or understated way.",
    example: "Her droll account of jury duty had us laughing all evening.",
    origin: "From French *drôle*, funny or odd."
  },
  {
    word: "Acumen",
    pronunciation: "uh-KYOO-muhn",
    part: "noun",
    theme: "coastal",
    definition: "Sharp judgment in a particular field.",
    example: "His business acumen showed in the location of his umbrella stand.",
    origin: "From Latin *acumen*, a sharp point, later applied to the mind."
  },
  {
    word: "Prolific",
    pronunciation: "pruh-LIF-ik",
    part: "adjective",
    theme: "citrus",
    definition: "Producing a great deal of something.",
    example: "One prolific lemon tree supplied the entire block.",
    origin: "Latin *proles* means offspring, a clue to the word’s early sense of fertility."
  },
  {
    word: "Artifice",
    pronunciation: "AR-tuh-fis",
    part: "noun",
    theme: "lavender",
    definition: "A clever device used to create a false impression.",
    example: "A mirror behind the shelf was the only artifice the magician needed.",
    origin: "From Latin *artificium*, skill in a craft."
  },
  {
    word: "Quell",
    pronunciation: "KWEL",
    part: "verb",
    theme: "desert",
    definition: "To quiet something turbulent or unruly.",
    example: "It took a lullaby to quell the uproar in the back seat.",
    origin: "Old English *cwellan* had the much harsher sense of killing."
  },
  {
    word: "Bower",
    pronunciation: "BOW-er",
    part: "noun",
    theme: "magnolia",
    definition: "A sheltered spot formed by leafy branches.",
    example: "An arch of climbing roses made a bower over the bench.",
    origin: "Old English *bur* meant a dwelling or private chamber."
  },
  {
    word: "Aberration",
    pronunciation: "ab-uh-RAY-shuhn",
    part: "noun",
    theme: "coastal",
    definition: "A departure from the usual pattern.",
    example: "One cold June was an aberration in a decade of heat.",
    origin: "From Latin *aberrare*, to wander away."
  },
  {
    word: "Vignette",
    pronunciation: "vin-YET",
    part: "noun",
    theme: "mediterranean",
    definition: "A brief scene that captures a telling detail.",
    example: "The memoir opens with a vignette of two brothers sharing a coat.",
    origin: "French *vignette* meant a little vine, once a decoration in printed books."
  },
  {
    word: "Burgeon",
    pronunciation: "BUR-juhn",
    part: "verb",
    theme: "cherry-blossom",
    definition: "To grow or develop rapidly.",
    example: "We watched a handful of night classes burgeon into a college.",
    origin: "From French *bourgeonner*, to put out buds."
  },
  {
    word: "Bric-a-brac",
    pronunciation: "BRIK-uh-brak",
    part: "noun",
    theme: "mediterranean",
    definition: "Small decorative objects collected for display.",
    example: "Amid the bric-a-brac sat a tiny china copy of our house.",
    origin: "Borrowed from French *bric-à-brac*, a jumble of miscellaneous objects."
  },
  {
    word: "Skeptical",
    pronunciation: "SKEP-tih-kuhl",
    part: "adjective",
    theme: "wildflower",
    definition: "Inclined to question a claim before accepting it.",
    example: "A skeptical editor asked to see the original photograph.",
    origin: "From Greek *skeptikos*, given to inquiry."
  },
  {
    word: "Lagoon",
    pronunciation: "luh-GOON",
    part: "noun",
    theme: "coastal",
    definition: "Shallow water sheltered from the sea by a reef or barrier.",
    example: "At dawn the lagoon reflected a single pink cloud.",
    origin: "From Italian *laguna*, a pool or pond, from Latin *lacus*, lake."
  },
  {
    word: "Plucky",
    pronunciation: "PLUK-ee",
    part: "adjective",
    theme: "mediterranean",
    definition: "Showing courage against the odds.",
    example: "The plucky understudy stepped in halfway through the opera.",
    origin: "*Pluck* once named the organs of an animal, including the heart."
  },
  {
    word: "Apathy",
    pronunciation: "AP-uh-thee",
    part: "noun",
    theme: "cherry-blossom",
    definition: "A lack of interest or concern.",
    example: "Voter apathy nearly cost the town its library.",
    origin: "From Greek *apatheia*, freedom from strong emotion."
  },
  {
    word: "Xeric",
    pronunciation: "ZEER-ik",
    part: "adjective",
    theme: "desert",
    definition: "Characterized by very little moisture.",
    example: "In this xeric garden, even the flowers have thorns.",
    origin: "From Greek *xeros*, dry."
  },
  {
    word: "Felicity",
    pronunciation: "fuh-LISS-ih-tee",
    part: "noun",
    theme: "citrus",
    definition: "A particularly apt or graceful turn of expression.",
    example: "The felicity of her phrasing made the toast unforgettable.",
    origin: "From Latin *felicitas*, good fortune or happiness."
  },
  {
    word: "Precedent",
    pronunciation: "PRESS-ih-duhnt",
    part: "noun",
    theme: "wildflower",
    definition: "An earlier case that guides a later decision.",
    example: "Letting the dog on the couch set a lasting precedent.",
    origin: "From Latin *praecedere*, to go before."
  },
  {
    word: "Balsamic",
    pronunciation: "bawl-SAM-ik",
    part: "adjective",
    theme: "eucalyptus",
    definition: "Having a sweet, resinous fragrance.",
    example: "A balsamic scent rose from the sunlit pines.",
    origin: "From *balsam*, an aromatic tree resin prized in ancient medicine."
  },
  {
    word: "Intricate",
    pronunciation: "IN-trih-kit",
    part: "adjective",
    theme: "mediterranean",
    definition: "Made of many closely connected details.",
    example: "The intricate clockwork fit inside a walnut shell.",
    origin: "From Latin *intricare*, to entangle."
  },
  {
    word: "Wane",
    pronunciation: "WAYN",
    part: "verb",
    theme: "woodland",
    definition: "To diminish in strength or extent.",
    example: "Even his enthusiasm began to wane by the sixth encore.",
    origin: "Old English *wanian* meant to lessen or grow smaller."
  },
  {
    word: "Capricious",
    pronunciation: "kuh-PRISH-uhs",
    part: "adjective",
    theme: "citrus",
    definition: "Prone to sudden, unpredictable changes.",
    example: "The capricious wind sent the kite diving toward the picnic.",
    origin: "From Italian *capriccio*, a sudden whim."
  },
  {
    word: "Hearth",
    pronunciation: "HARTH",
    part: "noun",
    theme: "winter",
    definition: "The floor or area around a fireplace.",
    example: "Wet mittens steamed on the hearth.",
    origin: "Old English *heorth* named the place where a fire burned."
  },
  {
    word: "Innocuous",
    pronunciation: "ih-NAHK-yoo-uhs",
    part: "adjective",
    theme: "wildflower",
    definition: "Unlikely to cause harm or offense.",
    example: "An innocuous question about parking set off an hour of debate.",
    origin: "From Latin *innocuus*, harmless, related to *nocere*, to hurt."
  },
  {
    word: "Opulent",
    pronunciation: "AHP-yuh-luhnt",
    part: "adjective",
    theme: "magnolia",
    definition: "Richly luxurious or lavish.",
    example: "One opulent velvet curtain divided the studio in two.",
    origin: "From Latin *opulentus*, wealthy, from *opes*, resources."
  },
  {
    word: "Cajole",
    pronunciation: "kuh-JOHL",
    part: "verb",
    theme: "wildflower",
    definition: "To persuade with flattery or gentle coaxing.",
    example: "We tried to cajole the shy pianist into one more song.",
    origin: "From French *cajoler*, to coax or flatter."
  },
  {
    word: "Epitome",
    pronunciation: "ih-PIT-uh-mee",
    part: "noun",
    theme: "lavender",
    definition: "A perfect example of a quality or type.",
    example: "In white gloves and tails he was the epitome of elegance.",
    origin: "Greek *epitome* meant an abridgment, something cut short."
  },
  {
    word: "Thicket",
    pronunciation: "THIK-it",
    part: "noun",
    theme: "woodland",
    definition: "A dense patch of shrubs or young trees.",
    example: "A tiny path threaded the blackberry thicket.",
    origin: "Old English *thiccet* was a place of thick growth."
  },
  {
    word: "Impartial",
    pronunciation: "im-PAR-shuhl",
    part: "adjective",
    theme: "desert",
    definition: "Fair to all sides in a dispute.",
    example: "The twins agreed that only the dog could be an impartial judge.",
    origin: "The prefix *im-* negates *partial*, favoring one side."
  },
  {
    word: "Replete",
    pronunciation: "rih-PLEET",
    part: "adjective",
    theme: "magnolia",
    definition: "Filled or richly supplied with something.",
    example: "The diary was replete with sketches of imaginary birds.",
    origin: "From Latin *replere*, to fill up."
  },
  {
    word: "Tart",
    pronunciation: "TART",
    part: "adjective",
    theme: "citrus",
    definition: "Sharply sour in taste.",
    example: "A tart grapefruit cut through the richness of the butter.",
    origin: "An old English adjective for sharpness, also applied to cutting remarks."
  },
  {
    word: "Ambivalent",
    pronunciation: "am-BIV-uh-luhnt",
    part: "adjective",
    theme: "coastal",
    definition: "Pulled in opposite directions by mixed feelings.",
    example: "I felt ambivalent about selling the noisy old piano.",
    origin: "Coined in German from Latin elements meaning both and strength."
  },
  {
    word: "Harbinger",
    pronunciation: "HAR-bin-jer",
    part: "noun",
    theme: "cherry-blossom",
    definition: "An early sign of something to come.",
    example: "The first purple crocus was a welcome harbinger of spring.",
    origin: "A harbinger once rode ahead to arrange lodgings for travelers."
  },
  {
    word: "Axiom",
    pronunciation: "AK-see-uhm",
    part: "noun",
    theme: "eucalyptus",
    definition: "A principle accepted as a starting point for reasoning.",
    example: "Our workshop ran on the axiom that every tool needs a home.",
    origin: "From Greek *axioma*, something considered worthy of acceptance."
  },
  {
    word: "Bedlam",
    pronunciation: "BED-luhm",
    part: "noun",
    theme: "mediterranean",
    definition: "A scene of noisy confusion.",
    example: "It was bedlam backstage when the rabbits got loose.",
    origin: "A shortened form of *Bethlehem*, in the name of London’s Bethlem hospital."
  },
  {
    word: "Placid",
    pronunciation: "PLASS-id",
    part: "adjective",
    theme: "lavender",
    definition: "Calm and undisturbed.",
    example: "The placid lake held a perfect copy of the mountain.",
    origin: "From Latin *placidus*, peaceful or gentle."
  },
  {
    word: "Vindicate",
    pronunciation: "VIN-dih-kayt",
    part: "verb",
    theme: "citrus",
    definition: "To clear someone of blame or prove them right.",
    example: "It took a second camera angle to vindicate the referee.",
    origin: "From Latin *vindicare*, to lay claim to or defend."
  },
  {
    word: "Sundry",
    pronunciation: "SUN-dree",
    part: "adjective",
    theme: "magnolia",
    definition: "Of various kinds.",
    example: "The drawer held foreign coins, buttons, and sundry small treasures.",
    origin: "Old English *syndrig* meant separate or distinct."
  },
  {
    word: "Sonnet",
    pronunciation: "SAH-nit",
    part: "noun",
    theme: "mediterranean",
    definition: "A poem of fourteen lines in a patterned form.",
    example: "She devoted an entire sonnet to a stubborn jar lid.",
    origin: "From Italian *sonetto*, a little sound or song."
  },
  {
    word: "Quaint",
    pronunciation: "KWAYNT",
    part: "adjective",
    theme: "autumn",
    definition: "Charming in an old-fashioned or unusual way.",
    example: "The hotel kept the quaint custom of ringing a dinner bell.",
    origin: "Old French *cointe* could mean clever or elegant."
  },
  {
    word: "Elicit",
    pronunciation: "ih-LISS-it",
    part: "verb",
    theme: "desert",
    definition: "To draw out a response or information.",
    example: "One childhood photograph could elicit an afternoon of stories.",
    origin: "From Latin *elicere*, to draw out or entice."
  },
  {
    word: "Umber",
    pronunciation: "UM-ber",
    part: "noun",
    theme: "autumn",
    definition: "An earthy brown pigment or color.",
    example: "The painter mixed burnt umber into the shadows of the barn.",
    origin: "The pigment’s name is often linked to Umbria in Italy."
  },
  {
    word: "Indelible",
    pronunciation: "in-DEL-uh-buhl",
    part: "adjective",
    theme: "citrus",
    definition: "Impossible to erase or forget.",
    example: "The smell of the print shop left an indelible impression.",
    origin: "From Latin *indelebilis*, unable to be wiped away."
  },
  {
    word: "Muster",
    pronunciation: "MUSS-ter",
    part: "verb",
    theme: "wildflower",
    definition: "To gather up strength, courage, or support.",
    example: "I could barely muster the nerve to knock twice.",
    origin: "An old military *muster* was a gathering for inspection."
  },
  {
    word: "Meander",
    pronunciation: "mee-AN-der",
    part: "verb",
    theme: "desert",
    definition: "To follow a winding course.",
    example: "We let the conversation meander from astronomy to apple pie.",
    origin: "Named for the famously winding Maeander River in Asia Minor."
  },
  {
    word: "Epigram",
    pronunciation: "EP-ih-gram",
    part: "noun",
    theme: "magnolia",
    definition: "A short, pointed, often witty saying.",
    example: "He could turn a week of political turmoil into one sharp epigram.",
    origin: "From Greek *epigramma*, an inscription."
  },
  {
    word: "Bountiful",
    pronunciation: "BOWN-tih-fuhl",
    part: "adjective",
    theme: "autumn",
    definition: "Generous in supply or yield.",
    example: "A bountiful harvest left us inventing new uses for squash.",
    origin: "Old French *bonté* meant goodness, later associated with generosity."
  },
  {
    word: "Nimble",
    pronunciation: "NIM-buhl",
    part: "adjective",
    theme: "cherry-blossom",
    definition: "Quick and agile in movement or thought.",
    example: "Her nimble fingers untied the knot in seconds.",
    origin: "Related to Old English *niman*, to take or grasp."
  },
  {
    word: "Myriad",
    pronunciation: "MEER-ee-uhd",
    part: "noun",
    theme: "wildflower",
    definition: "A vast number of things.",
    example: "A myriad of tiny flowers covered the abandoned lot.",
    origin: "Greek *myrias* named a precise number, ten thousand."
  },
  {
    word: "Obstinate",
    pronunciation: "AHB-stuh-nit",
    part: "adjective",
    theme: "desert",
    definition: "Refusing to change course despite persuasion.",
    example: "The obstinate mule had chosen a fine spot for a picnic.",
    origin: "From Latin *obstinatus*, firmly resolved."
  },
  {
    word: "Fjord",
    pronunciation: "FYORD",
    part: "noun",
    theme: "coastal",
    definition: "A long, narrow sea inlet carved by a glacier.",
    example: "A ribbon of mist lay along the fjord.",
    origin: "From Old Norse *fjörðr*, an inlet of the sea."
  },
  {
    word: "Exuberant",
    pronunciation: "ig-ZOO-ber-uhnt",
    part: "adjective",
    theme: "citrus",
    definition: "Full of lively energy and enthusiasm.",
    example: "An exuberant puppy greeted us with both paws in the air.",
    origin: "From Latin *exuberare*, to be abundantly fruitful."
  },
  {
    word: "Disparate",
    pronunciation: "DISS-per-it",
    part: "adjective",
    theme: "cherry-blossom",
    definition: "So different as to resist easy comparison.",
    example: "The exhibit united such disparate objects as a compass and a wedding veil.",
    origin: "From Latin *dispar*, unlike or unequal."
  },
  {
    word: "Reverberate",
    pronunciation: "rih-VUR-buh-rayt",
    part: "verb",
    theme: "woodland",
    definition: "To echo repeatedly through a space.",
    example: "We heard the final chord reverberate beneath the dome.",
    origin: "From Latin *reverberare*, to beat back."
  },
  {
    word: "Sage",
    pronunciation: "SAYJ",
    part: "adjective",
    theme: "eucalyptus",
    definition: "Showing wisdom gained through experience.",
    example: "Her sage advice was to sleep on the offer.",
    origin: "Old French *sage* traces back to Latin *sapere*, to be wise."
  },
  {
    word: "Idiosyncrasy",
    pronunciation: "id-ee-oh-SING-kruh-see",
    part: "noun",
    theme: "cherry-blossom",
    definition: "A habit or trait peculiar to one person.",
    example: "His most endearing idiosyncrasy was naming every umbrella.",
    origin: "Greek *idios* means one’s own and *synkrasis* means a blending."
  },
  {
    word: "Fallow",
    pronunciation: "FAL-oh",
    part: "adjective",
    theme: "wildflower",
    definition: "Left unplanted for a season to rest the soil.",
    example: "Poppies took over the fallow field behind the house.",
    origin: "Old English *fealh* referred to plowed land."
  },
  {
    word: "Allude",
    pronunciation: "uh-LOOD",
    part: "verb",
    theme: "lavender",
    definition: "To refer to something indirectly.",
    example: "The brothers still allude to the incident as the year of the canoe.",
    origin: "From Latin *alludere*, to play with or make playful reference to."
  },
  {
    word: "Camaraderie",
    pronunciation: "kah-muh-RAH-duh-ree",
    part: "noun",
    theme: "eucalyptus",
    definition: "The warm trust of people who share experiences.",
    example: "A week of night shifts bred a quiet camaraderie among us.",
    origin: "French *camarade* came from a Spanish word for someone sharing a room."
  },
  {
    word: "Solstice",
    pronunciation: "SAHL-stis",
    part: "noun",
    theme: "winter",
    definition: "Either of the two times of year when daylight reaches an extreme.",
    example: "We lit candles at four on the winter solstice.",
    origin: "Latin *sol* means sun and *sistere* means to make stand still."
  },
  {
    word: "Mercurial",
    pronunciation: "mer-KYOOR-ee-uhl",
    part: "adjective",
    theme: "cherry-blossom",
    definition: "Changing mood quickly and unpredictably.",
    example: "Her mercurial temper made every rehearsal an adventure.",
    origin: "Named for Mercury, the swift messenger of the Roman gods."
  },
  {
    word: "Fledgling",
    pronunciation: "FLEJ-ling",
    part: "noun",
    theme: "woodland",
    definition: "A beginner just learning to work independently.",
    example: "As a fledgling reporter I was assigned the county fair.",
    origin: "A fledgling is a young bird growing the feathers it needs for flight."
  },
  {
    word: "Articulate",
    pronunciation: "ar-TIK-yuh-layt",
    part: "verb",
    theme: "magnolia",
    definition: "To put a thought or feeling clearly into words.",
    example: "The child could articulate precisely what the painting lacked.",
    origin: "From Latin *articulare*, to divide into distinct parts or sounds."
  },
  {
    word: "Languid",
    pronunciation: "LANG-gwid",
    part: "adjective",
    theme: "lavender",
    definition: "Moving slowly with little effort or energy.",
    example: "A languid wave of the fan was her only reply.",
    origin: "From Latin *languere*, to feel faint or weary."
  },
  {
    word: "Equivocal",
    pronunciation: "ih-KWIV-uh-kuhl",
    part: "adjective",
    theme: "citrus",
    definition: "Open to more than one interpretation.",
    example: "An equivocal nod left us unsure whether to stay.",
    origin: "Latin *aequus* means equal and *vox* means voice or word."
  },
  {
    word: "Potpourri",
    pronunciation: "poh-poo-REE",
    part: "noun",
    theme: "lavender",
    definition: "A fragrant mixture of dried petals, herbs, and spices.",
    example: "She tucked a sachet of potpourri among the towels.",
    origin: "French *pot pourri* first named a stew of assorted ingredients."
  },
  {
    word: "Pedantic",
    pronunciation: "puh-DAN-tik",
    part: "adjective",
    theme: "autumn",
    definition: "Overly concerned with minor rules or details.",
    example: "He risked sounding pedantic by correcting the menu in pencil.",
    origin: "From *pedant*, once a schoolmaster, through Italian *pedante*."
  },
  {
    word: "Piquant",
    pronunciation: "PEE-kuhnt",
    part: "adjective",
    theme: "citrus",
    definition: "Having a pleasantly sharp flavor.",
    example: "Pickled onions gave the sandwich a piquant bite.",
    origin: "French *piquer* means to prick or sting."
  },
  {
    word: "Fortitude",
    pronunciation: "FOR-tih-tood",
    part: "noun",
    theme: "woodland",
    definition: "Courage that endures through hardship.",
    example: "It took fortitude to reopen the shop after the second flood.",
    origin: "From Latin *fortitudo*, strength, from *fortis*, strong."
  },
  {
    word: "Crescent",
    pronunciation: "KRESS-uhnt",
    part: "noun",
    theme: "coastal",
    definition: "A curved shape tapering to a point at each end.",
    example: "A crescent of pale sand framed the little bay.",
    origin: "From Latin *crescere*, to grow, once describing the waxing moon."
  },
  {
    word: "Inertia",
    pronunciation: "ih-NUR-shuh",
    part: "noun",
    theme: "lavender",
    definition: "A tendency to resist a change in motion or routine.",
    example: "Sheer inertia kept the club meeting in the same drafty hall.",
    origin: "From Latin *inertia*, idleness or inactivity."
  },
  {
    word: "Audacious",
    pronunciation: "aw-DAY-shuhs",
    part: "adjective",
    theme: "eucalyptus",
    definition: "Bold enough to take startling risks.",
    example: "Their audacious plan was to float the house downriver.",
    origin: "From Latin *audere*, to dare."
  },
  {
    word: "Cairn",
    pronunciation: "KAIRN",
    part: "noun",
    theme: "desert",
    definition: "A pile of stones marking a place or path.",
    example: "Beyond the cairn the trail vanished into fog.",
    origin: "From Scottish Gaelic *càrn*, a heap of stones."
  },
  {
    word: "Avid",
    pronunciation: "AV-id",
    part: "adjective",
    theme: "mediterranean",
    definition: "Eager and intensely interested.",
    example: "An avid collector of maps, he owned three atlases of imaginary places.",
    origin: "From Latin *avidus*, eager or greedy."
  },
  {
    word: "Gratis",
    pronunciation: "GRAT-is",
    part: "adverb",
    theme: "coastal",
    definition: "Without charge.",
    example: "The stationer wrapped each parcel gratis.",
    origin: "Latin *gratis* meant out of kindness or as a favor."
  },
  {
    word: "Bough",
    pronunciation: "BOW",
    part: "noun",
    theme: "woodland",
    definition: "A large branch of a tree.",
    example: "A single low bough held three generations of swings.",
    origin: "Old English *bog* could mean a shoulder or a branch."
  },
  {
    word: "Vehement",
    pronunciation: "VEE-uh-muhnt",
    part: "adjective",
    theme: "mediterranean",
    definition: "Expressing strong feeling with great force.",
    example: "The most vehement objection came from the quietest member.",
    origin: "From Latin *vehemens*, forceful or impetuous."
  },
  {
    word: "Saturated",
    pronunciation: "SACH-uh-ray-tid",
    part: "adjective",
    theme: "desert",
    definition: "Soaked to the point of holding no more liquid.",
    example: "The saturated ground gave a wet sigh with each step.",
    origin: "From Latin *satur*, full or satisfied."
  },
  {
    word: "Resplendent",
    pronunciation: "rih-SPLEN-duhnt",
    part: "adjective",
    theme: "cherry-blossom",
    definition: "Dazzling in appearance or color.",
    example: "The orchard looked resplendent in the first light of May.",
    origin: "From Latin *resplendere*, to shine brightly."
  },
  {
    word: "Nemesis",
    pronunciation: "NEM-uh-sis",
    part: "noun",
    theme: "coastal",
    definition: "A rival or problem that repeatedly defeats someone.",
    example: "For all his training, the revolving door remained the dog’s nemesis.",
    origin: "Nemesis was the Greek goddess of retribution."
  },
  {
    word: "Poignant",
    pronunciation: "POYN-yuhnt",
    part: "adjective",
    theme: "autumn",
    definition: "Stirring a sharp sense of sadness or tenderness.",
    example: "The two names carved in the tree were a poignant reminder of home.",
    origin: "Old French *poignant* meant pricking or piercing."
  },
  {
    word: "Egalitarian",
    pronunciation: "ih-gal-ih-TAIR-ee-uhn",
    part: "adjective",
    theme: "eucalyptus",
    definition: "Favoring equal rights and opportunities for all.",
    example: "In an egalitarian gesture, the director took a turn washing dishes.",
    origin: "From French *égal*, equal."
  },
  {
    word: "Zenith",
    pronunciation: "ZEE-nith",
    part: "noun",
    theme: "desert",
    definition: "The point in the sky directly overhead.",
    example: "A lone hawk circled near the zenith.",
    origin: "From an Arabic expression for the direction above one’s head."
  },
  {
    word: "Diligent",
    pronunciation: "DIL-ih-juhnt",
    part: "adjective",
    theme: "eucalyptus",
    definition: "Showing sustained care and effort.",
    example: "A diligent volunteer labeled every face in the class photo.",
    origin: "From Latin *diligere*, to value or cherish."
  },
  {
    word: "Murmuration",
    pronunciation: "mur-muh-RAY-shuhn",
    part: "noun",
    theme: "autumn",
    definition: "A flock of starlings wheeling together in flight.",
    example: "The murmuration folded and unfolded like a length of silk.",
    origin: "Related to Latin *murmurare*, to make a low continuous sound."
  },
  {
    word: "Ennui",
    pronunciation: "ahn-WEE",
    part: "noun",
    theme: "mediterranean",
    definition: "A weary lack of interest or excitement.",
    example: "By the fifth rainy afternoon, ennui had us sorting buttons.",
    origin: "A French cousin of *annoy*, ultimately from a Latin expression of dislike."
  },
  {
    word: "Fractious",
    pronunciation: "FRAK-shuhs",
    part: "adjective",
    theme: "desert",
    definition: "Irritable and hard to manage.",
    example: "A late lunch made the usually patient committee fractious.",
    origin: "Related to *fraction*, from Latin *frangere*, to break."
  },
  {
    word: "Amphora",
    pronunciation: "AM-fer-uh",
    part: "noun",
    theme: "mediterranean",
    definition: "An ancient jar with two handles and a narrow neck.",
    example: "Divers found an intact amphora in the wreck.",
    origin: "Greek *amphoreus* evokes a vessel carried on both sides."
  },
  {
    word: "Elusive",
    pronunciation: "ih-LOO-siv",
    part: "adjective",
    theme: "lavender",
    definition: "Hard to catch, find, or pin down.",
    example: "The elusive melody returned as soon as I put the violin away.",
    origin: "From Latin *eludere*, to evade or mock."
  },
  {
    word: "Salubrious",
    pronunciation: "suh-LOO-bree-uhs",
    part: "adjective",
    theme: "eucalyptus",
    definition: "Favorable to health and well-being.",
    example: "The town once advertised its salubrious mountain air.",
    origin: "From Latin *salubris*, healthful, related to *salus*, health."
  },
  {
    word: "Travail",
    pronunciation: "truh-VAYL",
    part: "noun",
    theme: "magnolia",
    definition: "A period of exhausting effort or distress.",
    example: "After months of travail, the boat finally floated.",
    origin: "Old French *travail* meant painful labor and also gave us *travel*."
  },
  {
    word: "Accolade",
    pronunciation: "AK-uh-layd",
    part: "noun",
    theme: "desert",
    definition: "An award or expression of high praise.",
    example: "The highest accolade came when the chef asked for seconds.",
    origin: "French *accolade* meant an embrace around the neck, once part of knighting."
  },
  {
    word: "Lichen",
    pronunciation: "LY-kuhn",
    part: "noun",
    theme: "woodland",
    definition: "A partnership of a fungus with algae or cyanobacteria.",
    example: "Pale green lichen traced a map across the granite.",
    origin: "From Greek *leichen*, a growth on trees or rocks."
  },
  {
    word: "Amicable",
    pronunciation: "AM-ih-kuh-buhl",
    part: "adjective",
    theme: "citrus",
    definition: "Friendly and free of hostility.",
    example: "They reached an amicable agreement about the shared driveway.",
    origin: "From Latin *amicus*, friend."
  },
  {
    word: "Coda",
    pronunciation: "KOH-duh",
    part: "noun",
    theme: "woodland",
    definition: "A closing passage that rounds off a larger work.",
    example: "A single quiet chord ended the exuberant coda.",
    origin: "Italian *coda* means tail."
  },
  {
    word: "Boreal",
    pronunciation: "BOR-ee-uhl",
    part: "adjective",
    theme: "winter",
    definition: "Relating to the far north.",
    example: "In the boreal forest, spruce trees reach almost to the lake.",
    origin: "From *Boreas*, the Greek god of the north wind."
  },
  {
    word: "Facetious",
    pronunciation: "fuh-SEE-shuhs",
    part: "adjective",
    theme: "desert",
    definition: "Joking about a subject that calls for seriousness.",
    example: "My facetious suggestion of a drawbridge made it into the minutes.",
    origin: "From Latin *facetus*, witty or amusing."
  },
  {
    word: "Incisive",
    pronunciation: "in-SY-siv",
    part: "adjective",
    theme: "magnolia",
    definition: "Cutting straight to the heart of a matter.",
    example: "One incisive question changed the direction of the trial.",
    origin: "From Latin *incidere*, to cut into."
  },
  {
    word: "Rivulet",
    pronunciation: "RIV-yuh-lit",
    part: "noun",
    theme: "desert",
    definition: "A very small stream of liquid.",
    example: "A rivulet of honey curled down the jar.",
    origin: "From Latin *rivulus*, a little brook, with the English ending *-et*."
  },
  {
    word: "Linchpin",
    pronunciation: "LINCH-pin",
    part: "noun",
    theme: "eucalyptus",
    definition: "The essential part that holds everything together.",
    example: "Our school secretary was the linchpin of the entire operation.",
    origin: "Old English *lynis* meant the pin that kept a wheel on its axle."
  },
  {
    word: "Effervescent",
    pronunciation: "ef-er-VESS-uhnt",
    part: "adjective",
    theme: "citrus",
    definition: "Bubbling with energy and good humor.",
    example: "Even at dawn our host was effervescent.",
    origin: "From Latin *effervescere*, to boil up or foam."
  },
  {
    word: "Nostalgia",
    pronunciation: "nah-STAL-juh",
    part: "noun",
    theme: "autumn",
    definition: "A tender longing for a time gone by.",
    example: "One whiff of chalk dust filled me with nostalgia.",
    origin: "Coined from Greek *nostos*, homecoming, and *algos*, pain, to describe homesickness."
  },
  {
    word: "Inadvertent",
    pronunciation: "in-uhd-VUR-tuhnt",
    part: "adjective",
    theme: "wildflower",
    definition: "Done accidentally or without attention.",
    example: "An inadvertent brush of the elbow started the recording.",
    origin: "From Latin *advertere*, to turn toward or pay attention, with a negative prefix."
  },
  {
    word: "Atoll",
    pronunciation: "AT-awl",
    part: "noun",
    theme: "coastal",
    definition: "A ring of coral reef enclosing a lagoon.",
    example: "The atoll looked like a turquoise bracelet from the air.",
    origin: "From Dhivehi *atolu*, a word from the Maldives."
  },
  {
    word: "Abridge",
    pronunciation: "uh-BRIJ",
    part: "verb",
    theme: "woodland",
    definition: "To shorten a text while preserving its substance.",
    example: "The editor had to abridge a lifetime of letters for one volume.",
    origin: "Old French *abregier* comes from Latin *brevis*, short."
  },
  {
    word: "Lackadaisical",
    pronunciation: "lak-uh-DAY-zih-kuhl",
    part: "adjective",
    theme: "coastal",
    definition: "Showing little enthusiasm or care.",
    example: "His lackadaisical approach to weeding suited the butterflies.",
    origin: "From *lackaday*, an old exclamation of regret."
  },
  {
    word: "Retrospect",
    pronunciation: "RET-ruh-spekt",
    part: "noun",
    theme: "lavender",
    definition: "A look back at past events.",
    example: "In retrospect, the wrong turn was the best part of our trip.",
    origin: "Latin *retro* means backward and *specere* means to look."
  },
  {
    word: "Topiary",
    pronunciation: "TOH-pee-air-ee",
    part: "noun",
    theme: "magnolia",
    definition: "The art of clipping shrubs into ornamental shapes.",
    example: "His first attempt at topiary left the hedge resembling a whale.",
    origin: "Latin *topiarius* meant an ornamental gardener."
  },
  {
    word: "Gregarious",
    pronunciation: "grih-GAIR-ee-uhs",
    part: "adjective",
    theme: "lavender",
    definition: "Fond of company and drawn to groups.",
    example: "Our gregarious neighbor knew everyone on the block by Friday.",
    origin: "From Latin *grex*, a flock or herd."
  },
  {
    word: "Oasis",
    pronunciation: "oh-AY-sis",
    part: "noun",
    theme: "desert",
    definition: "A fertile spot in a dry region where water is available.",
    example: "Date palms marked the oasis long before we saw the spring.",
    origin: "The word reached English through Greek from an Egyptian name for such a place."
  },
  {
    word: "Nuance",
    pronunciation: "NOO-ahns",
    part: "noun",
    theme: "magnolia",
    definition: "A subtle difference in meaning, feeling, or color.",
    example: "The translation lost one small nuance of affection.",
    origin: "French *nuance* meant a shade of color."
  },
  {
    word: "Rebuff",
    pronunciation: "rih-BUF",
    part: "verb",
    theme: "lavender",
    definition: "To reject a friendly gesture or proposal abruptly.",
    example: "I watched the cat rebuff yet another invitation to play.",
    origin: "From Italian *ribuffo*, a sharp reprimand."
  },
  {
    word: "Perennial",
    pronunciation: "puh-REN-ee-uhl",
    part: "adjective",
    theme: "wildflower",
    definition: "Returning year after year.",
    example: "The perennial debate over pie crust began at Thanksgiving.",
    origin: "Latin *per* means through and *annus* means year."
  },
  {
    word: "Pensive",
    pronunciation: "PEN-siv",
    part: "adjective",
    theme: "lavender",
    definition: "Deep in thought, often with a hint of sadness.",
    example: "The old song put her in a pensive mood.",
    origin: "From French *penser*, to think, ultimately from Latin for weighing."
  },
  {
    word: "Fallacy",
    pronunciation: "FAL-uh-see",
    part: "noun",
    theme: "woodland",
    definition: "An error in reasoning that can sound convincing.",
    example: "The debate exposed the fallacy that popularity proves quality.",
    origin: "From Latin *fallere*, to deceive."
  },
  {
    word: "Mirage",
    pronunciation: "mih-RAHZH",
    part: "noun",
    theme: "desert",
    definition: "An optical illusion caused by light bending through layers of air.",
    example: "The pool ahead proved to be a mirage on the hot highway.",
    origin: "From French *mirer*, to look at or admire."
  },
  {
    word: "Wry",
    pronunciation: "RY",
    part: "adjective",
    theme: "woodland",
    definition: "Expressing dry amusement at something disappointing.",
    example: "She gave a wry smile as the new umbrella turned inside out.",
    origin: "An older sense was physically twisted, like a crooked smile."
  },
  {
    word: "Immaculate",
    pronunciation: "ih-MAK-yuh-lit",
    part: "adjective",
    theme: "magnolia",
    definition: "Perfectly clean or free from blemishes.",
    example: "An immaculate white tablecloth awaited the first bowl of spaghetti.",
    origin: "Latin *macula* means spot or stain. The prefix negates it."
  },
  {
    word: "Euphony",
    pronunciation: "YOO-fuh-nee",
    part: "noun",
    theme: "citrus",
    definition: "A pleasing blend of sounds.",
    example: "The poet chose the names for their euphony.",
    origin: "Greek *eu* means well and *phone* means sound."
  },
  {
    word: "Sardonic",
    pronunciation: "sar-DAH-nik",
    part: "adjective",
    theme: "winter",
    definition: "Mocking in a grim or bitter way.",
    example: "His sardonic laugh told us what he thought of the apology.",
    origin: "Greek *sardonios* was used of bitter or scornful laughter."
  },
  {
    word: "Evocative",
    pronunciation: "ih-VAH-kuh-tiv",
    part: "adjective",
    theme: "autumn",
    definition: "Bringing a vivid image or memory to mind.",
    example: "The scent of woodsmoke is especially evocative for me.",
    origin: "From Latin *evocare*, to call forth."
  },
  {
    word: "Quorum",
    pronunciation: "KWOR-uhm",
    part: "noun",
    theme: "winter",
    definition: "The minimum attendance needed for official business.",
    example: "With one member stuck in traffic, we lacked a quorum.",
    origin: "Latin for *of whom*, from wording that specified which justices had to attend."
  },
  {
    word: "Flotsam",
    pronunciation: "FLOT-suhm",
    part: "noun",
    theme: "coastal",
    definition: "Wreckage floating on the water.",
    example: "A brightly painted door bobbed among the flotsam.",
    origin: "From an Anglo-French word for floating, related to *float*."
  },
  {
    word: "Inquisitive",
    pronunciation: "in-KWIZ-ih-tiv",
    part: "adjective",
    theme: "autumn",
    definition: "Eager to learn by asking questions.",
    example: "An inquisitive child wanted to know who taught the first teacher.",
    origin: "From Latin *inquirere*, to seek or investigate."
  },
  {
    word: "Raucous",
    pronunciation: "RAW-kuhs",
    part: "adjective",
    theme: "magnolia",
    definition: "Loud and harsh in sound.",
    example: "A raucous flock of crows announced the cat’s arrival.",
    origin: "From Latin *raucus*, hoarse."
  },
  {
    word: "Bracken",
    pronunciation: "BRAK-uhn",
    part: "noun",
    theme: "woodland",
    definition: "A large fern that often grows in dense patches.",
    example: "A startled rabbit disappeared into the bracken.",
    origin: "From an Old Norse word for fern."
  },
  {
    word: "Discretion",
    pronunciation: "dih-SKRESH-uhn",
    part: "noun",
    theme: "coastal",
    definition: "Good judgment about what to say or reveal.",
    example: "The town barber was a model of discretion.",
    origin: "From Latin *discernere*, to separate or distinguish."
  },
  {
    word: "Elysian",
    pronunciation: "ih-LIZH-uhn",
    part: "adjective",
    theme: "mediterranean",
    definition: "Blissful in a way that suggests paradise.",
    example: "For one Elysian afternoon the orchard was entirely ours.",
    origin: "In Greek myth, Elysium was a resting place for the blessed."
  },
  {
    word: "Dwindle",
    pronunciation: "DWIN-duhl",
    part: "verb",
    theme: "citrus",
    definition: "To become gradually smaller or fewer.",
    example: "We watched our supply of candles dwindle with each blackout.",
    origin: "Built from the older verb *dwine*, to waste away."
  },
  {
    word: "Patina",
    pronunciation: "puh-TEE-nuh",
    part: "noun",
    theme: "eucalyptus",
    definition: "A thin surface layer acquired with age or use.",
    example: "The bronze bells had developed a soft green patina.",
    origin: "From Italian *patina*, a surface film, ultimately from Latin for a shallow dish."
  },
  {
    word: "Haphazard",
    pronunciation: "hap-HAZ-erd",
    part: "adjective",
    theme: "desert",
    definition: "Lacking any clear plan or order.",
    example: "The haphazard arrangement made every shelf a surprise.",
    origin: "Both *hap* and *hazard* once carried the idea of chance."
  },
  {
    word: "Panache",
    pronunciation: "puh-NASH",
    part: "noun",
    theme: "woodland",
    definition: "A confident and stylish flair.",
    example: "He wore a paper crown with astonishing panache.",
    origin: "French *panache* named a showy plume of feathers on a helmet."
  },
  {
    word: "Chrysalis",
    pronunciation: "KRIS-uh-lis",
    part: "noun",
    theme: "wildflower",
    definition: "The pupal stage of a butterfly.",
    example: "A pale green chrysalis hung beneath the porch rail.",
    origin: "Greek *chrysos* means gold, recalling the metallic spots on some pupae."
  },
  {
    word: "Debunk",
    pronunciation: "dee-BUNK",
    part: "verb",
    theme: "lavender",
    definition: "To expose a claim as false or exaggerated.",
    example: "One old timetable helped debunk the legend of the midnight train.",
    origin: "The *bunk* in this word is short for *bunkum*, meaning nonsense."
  },
  {
    word: "Gustatory",
    pronunciation: "GUSS-tuh-tor-ee",
    part: "adjective",
    theme: "citrus",
    definition: "Relating to the sense of taste.",
    example: "Our tour of the market was a gustatory adventure.",
    origin: "From Latin *gustare*, to taste."
  },
  {
    word: "Capitulate",
    pronunciation: "kuh-PICH-uh-layt",
    part: "verb",
    theme: "eucalyptus",
    definition: "To give in after resisting.",
    example: "After three rounds of bargaining, the seller began to capitulate.",
    origin: "From Latin *capitulum*, a heading, once used for articles of an agreement."
  },
  {
    word: "Dissonance",
    pronunciation: "DISS-uh-nuhns",
    part: "noun",
    theme: "lavender",
    definition: "A clash of sounds or ideas that creates tension.",
    example: "The dissonance between his words and his actions troubled me.",
    origin: "From Latin *dissonare*, to sound apart or disagree."
  },
  {
    word: "Estuary",
    pronunciation: "ESS-choo-air-ee",
    part: "noun",
    theme: "coastal",
    definition: "A tidal inlet where river water mixes with the sea.",
    example: "Thousands of birds rested in the estuary on their journey south.",
    origin: "From Latin *aestuarium*, a tidal channel, from *aestus*, tide."
  },
  {
    word: "Glean",
    pronunciation: "GLEEN",
    part: "verb",
    theme: "autumn",
    definition: "To gather small pieces of useful information.",
    example: "What could we glean from the faded postmark?",
    origin: "Old French *glener* meant to gather grain left behind after harvest."
  },
  {
    word: "Paucity",
    pronunciation: "PAW-sih-tee",
    part: "noun",
    theme: "wildflower",
    definition: "A shortage or regrettably small amount.",
    example: "A paucity of records made the house difficult to date.",
    origin: "From Latin *paucus*, few or little."
  },
  {
    word: "Elixir",
    pronunciation: "ih-LIK-ser",
    part: "noun",
    theme: "eucalyptus",
    definition: "A liquid believed to restore health or vigor.",
    example: "My grandmother swore by an elixir of honey and ginger.",
    origin: "Arabic *al-iksir* named a substance sought by alchemists."
  },
  {
    word: "Ramshackle",
    pronunciation: "RAM-shak-uhl",
    part: "adjective",
    theme: "wildflower",
    definition: "In a state of near collapse from neglect.",
    example: "The ramshackle shed sheltered a beautifully restored car.",
    origin: "An alteration of *ranshackled*, an old form related to *ransack*."
  },
  {
    word: "Cadence",
    pronunciation: "KAY-duhns",
    part: "noun",
    theme: "autumn",
    definition: "The pattern of rise and fall in a voice or sound.",
    example: "I recognized my mother by the cadence of her footsteps.",
    origin: "From Latin *cadere*, to fall, an image drawn from the falling close of a phrase."
  },
  {
    word: "Oblivion",
    pronunciation: "uh-BLIV-ee-uhn",
    part: "noun",
    theme: "magnolia",
    definition: "The state of being entirely forgotten.",
    example: "A box of tapes rescued the singer’s early work from oblivion.",
    origin: "From Latin *oblivio*, forgetfulness."
  },
  {
    word: "Hoarfrost",
    pronunciation: "HOR-frawst",
    part: "noun",
    theme: "winter",
    definition: "Feathery ice crystals deposited from water vapor.",
    example: "Hoarfrost edged each blade of grass with silver.",
    origin: "Old English *har* meant gray or white with age, like a frost-covered field."
  },
  {
    word: "Culminate",
    pronunciation: "KUL-muh-nayt",
    part: "verb",
    theme: "lavender",
    definition: "To reach a climax or final result.",
    example: "The week of festivities will culminate in a lantern parade.",
    origin: "From Latin *culmen*, a summit or highest point."
  },
  {
    word: "Paragon",
    pronunciation: "PAIR-uh-gahn",
    part: "noun",
    theme: "magnolia",
    definition: "An outstanding model of a particular quality.",
    example: "My normally impulsive brother became a paragon of restraint.",
    origin: "Italian *paragone* meant a touchstone used to test precious metals."
  },
  {
    word: "Whimsy",
    pronunciation: "WIM-zee",
    part: "noun",
    theme: "coastal",
    definition: "A playful touch of the unexpected.",
    example: "A brass mouse on the banister added a note of whimsy.",
    origin: "Probably related to *whim-wham*, an old word for a fanciful trinket."
  },
  {
    word: "Trellis",
    pronunciation: "TREL-is",
    part: "noun",
    theme: "mediterranean",
    definition: "A lattice that supports climbing plants.",
    example: "The jasmine had woven itself through the trellis.",
    origin: "Old French *trelis* named a woven fabric or grating."
  },
  {
    word: "Exonerate",
    pronunciation: "ig-ZAHN-uh-rayt",
    part: "verb",
    theme: "winter",
    definition: "To clear someone of responsibility for wrongdoing.",
    example: "The date on the photograph was enough to exonerate the gardener.",
    origin: "From Latin *exonerare*, to relieve of a burden, from *onus*, load."
  },
  {
    word: "Impromptu",
    pronunciation: "im-PRAHMP-too",
    part: "adjective",
    theme: "mediterranean",
    definition: "Done on the spot without preparation.",
    example: "A canceled flight led to an impromptu concert at the gate.",
    origin: "The Latin phrase *in promptu* means at hand or in readiness."
  },
  {
    word: "Bramble",
    pronunciation: "BRAM-buhl",
    part: "noun",
    theme: "woodland",
    definition: "A prickly shrub such as a blackberry.",
    example: "A bramble caught my sleeve as I reached for the ripest fruit.",
    origin: "Old English *bræmel* named a thorny bush."
  },
  {
    word: "Reverence",
    pronunciation: "REV-er-uhns",
    part: "noun",
    theme: "eucalyptus",
    definition: "Deep respect touched with awe.",
    example: "She handled the old instruments with reverence.",
    origin: "From Latin *revereri*, to stand in awe of."
  },
  {
    word: "Glissando",
    pronunciation: "glih-SAHN-doh",
    part: "noun",
    theme: "cherry-blossom",
    definition: "A continuous slide from one musical pitch to another.",
    example: "A long glissando on the harp introduced the dream scene.",
    origin: "Italian musicians adapted French *glisser*, to slide."
  },
  {
    word: "Salient",
    pronunciation: "SAY-lee-uhnt",
    part: "adjective",
    theme: "woodland",
    definition: "Especially noticeable or important.",
    example: "The most salient detail was the absence of footprints.",
    origin: "From Latin *salire*, to leap, as if a detail jumped out."
  },
  {
    word: "Suffuse",
    pronunciation: "suh-FYOOZ",
    part: "verb",
    theme: "cherry-blossom",
    definition: "To spread through something like light or color.",
    example: "We watched a rosy glow suffuse the eastern sky.",
    origin: "From Latin *suffundere*, to pour beneath or spread over."
  },
  {
    word: "Brouhaha",
    pronunciation: "BROO-hah-hah",
    part: "noun",
    theme: "mediterranean",
    definition: "A noisy fuss or public uproar.",
    example: "The brouhaha over the statue ended when the pigeons moved in.",
    origin: "Borrowed from French *brouhaha*, a confused noise."
  },
  {
    word: "Tactile",
    pronunciation: "TAK-tuhl",
    part: "adjective",
    theme: "woodland",
    definition: "Relating to the sense of touch.",
    example: "The raised lines gave the map a tactile dimension.",
    origin: "From Latin *tangere*, to touch."
  },
  {
    word: "Abyss",
    pronunciation: "uh-BISS",
    part: "noun",
    theme: "desert",
    definition: "A deep and seemingly bottomless gulf.",
    example: "From the railing the gorge looked like a dark abyss.",
    origin: "From Greek *abyssos*, bottomless."
  },
  {
    word: "Edify",
    pronunciation: "ED-uh-fy",
    part: "verb",
    theme: "eucalyptus",
    definition: "To improve someone’s understanding or character.",
    example: "The museum hoped to edify visitors while making them laugh.",
    origin: "From Latin *aedificare*, to build, later applied to building up the mind."
  },
  {
    word: "Pristine",
    pronunciation: "PRISS-teen",
    part: "adjective",
    theme: "winter",
    definition: "Unspoiled and in original condition.",
    example: "One pristine copy survived in an unopened crate.",
    origin: "From Latin *pristinus*, former or original."
  },
  {
    word: "Quandary",
    pronunciation: "KWAHN-duh-ree",
    part: "noun",
    theme: "autumn",
    definition: "A state of uncertainty about what to do.",
    example: "Two invitations for the same evening left me in a quandary.",
    origin: "The word appears in English by the 16th century. Its source remains uncertain."
  },
  {
    word: "Dormant",
    pronunciation: "DOR-muhnt",
    part: "adjective",
    theme: "winter",
    definition: "Temporarily inactive but capable of growth.",
    example: "The seeds lay dormant until the first heavy rain.",
    origin: "French *dormant* means sleeping, from *dormir*, to sleep."
  },
  {
    word: "Elegy",
    pronunciation: "EL-uh-jee",
    part: "noun",
    theme: "autumn",
    definition: "A poem of mourning or remembrance.",
    example: "Her elegy for the old orchard named every apple variety.",
    origin: "Greek *elegeia* referred to a form of verse written in couplets."
  },
  {
    word: "Scrutinize",
    pronunciation: "SKROO-tuh-nyz",
    part: "verb",
    theme: "eucalyptus",
    definition: "To examine something closely for details.",
    example: "We had to scrutinize the photo to find the hidden owl.",
    origin: "From Latin *scrutari*, to search thoroughly."
  },
  {
    word: "Buccaneer",
    pronunciation: "buk-uh-NEER",
    part: "noun",
    theme: "coastal",
    definition: "A pirate active in the Caribbean in the 17th century.",
    example: "The buccaneer in the portrait looked oddly like my uncle.",
    origin: "French *boucanier* first referred to a hunter who smoked meat on a wooden frame."
  },
  {
    word: "Exquisite",
    pronunciation: "EK-skwih-zit",
    part: "adjective",
    theme: "magnolia",
    definition: "Beautifully delicate or finely made.",
    example: "The miniature garden had an exquisite gate of twisted wire.",
    origin: "From Latin *exquisitus*, carefully sought out or chosen."
  },
  {
    word: "Foible",
    pronunciation: "FOY-buhl",
    part: "noun",
    theme: "wildflower",
    definition: "A minor and often amusing weakness.",
    example: "His one foible was an inability to pass a bookstore.",
    origin: "Old French *foible* meant weak. In fencing it names the weaker part of a blade."
  },
  {
    word: "Rejuvenate",
    pronunciation: "rih-JOO-vuh-nayt",
    part: "verb",
    theme: "citrus",
    definition: "To restore energy or freshness.",
    example: "An hour among the orange trees never failed to rejuvenate her.",
    origin: "From Latin *juvenis*, young."
  },
  {
    word: "Arboreal",
    pronunciation: "ar-BOR-ee-uhl",
    part: "adjective",
    theme: "woodland",
    definition: "Living in or closely associated with trees.",
    example: "The arboreal lizard rarely descended to the forest floor.",
    origin: "From Latin *arbor*, tree."
  },
  {
    word: "Expedite",
    pronunciation: "EK-spuh-dyt",
    part: "verb",
    theme: "magnolia",
    definition: "To help a process move more quickly.",
    example: "A sketch of the missing part helped expedite the repair.",
    origin: "Latin *expedire* originally suggested freeing the feet from a snare."
  },
  {
    word: "Dirge",
    pronunciation: "DURJ",
    part: "noun",
    theme: "coastal",
    definition: "A solemn song of mourning.",
    example: "A lone trumpet sounded a dirge across the square.",
    origin: "From *dirige*, the opening Latin word of a prayer for the dead."
  },
  {
    word: "Boisterous",
    pronunciation: "BOY-ster-uhs",
    part: "adjective",
    theme: "magnolia",
    definition: "Noisily cheerful and full of energy.",
    example: "A boisterous game of charades spilled into the hallway.",
    origin: "Early uses described rough or violent behavior."
  },
  {
    word: "Olfactory",
    pronunciation: "ahl-FAK-tuh-ree",
    part: "adjective",
    theme: "lavender",
    definition: "Relating to the sense of smell.",
    example: "The bakery offered an olfactory map of the neighborhood.",
    origin: "From Latin *olfacere*, to smell something."
  },
  {
    word: "Incognito",
    pronunciation: "in-kahg-NEE-toh",
    part: "adverb",
    theme: "wildflower",
    definition: "With one’s identity concealed.",
    example: "The novelist traveled incognito under her childhood nickname.",
    origin: "From Italian *incognito*, unknown, from Latin *incognitus*."
  },
  {
    word: "Epigraph",
    pronunciation: "EP-ih-graf",
    part: "noun",
    theme: "citrus",
    definition: "A short quotation that opens a written work.",
    example: "She chose a line from a family letter as the novel’s epigraph.",
    origin: "Greek *epi* means upon and *graphein* means to write."
  },
  {
    word: "Cascade",
    pronunciation: "kas-KAYD",
    part: "noun",
    theme: "lavender",
    definition: "A succession of things falling or following in quick order.",
    example: "A loose button set off a cascade of tiny beads.",
    origin: "From Italian *cascata*, a waterfall, from *cascare*, to fall."
  },
  {
    word: "Bastion",
    pronunciation: "BAS-chuhn",
    part: "noun",
    theme: "woodland",
    definition: "A place where an idea or tradition is strongly defended.",
    example: "The café was the last bastion of live jazz on our street.",
    origin: "Italian *bastione* named a projecting part of a fortification."
  },
  {
    word: "Ruddy",
    pronunciation: "RUD-ee",
    part: "adjective",
    theme: "winter",
    definition: "Having a healthy reddish glow.",
    example: "Their cheeks were ruddy from skating across the lake.",
    origin: "Old English *rudig* meant reddish, from a word for red color."
  },
  {
    word: "Incentive",
    pronunciation: "in-SEN-tiv",
    part: "noun",
    theme: "citrus",
    definition: "Something that encourages a person to act.",
    example: "Fresh bread was sufficient incentive to get up early.",
    origin: "Latin *incentivus* meant setting the tune or stirring to action."
  },
  {
    word: "Serene",
    pronunciation: "suh-REEN",
    part: "adjective",
    theme: "coastal",
    definition: "Calm and free from disturbance.",
    example: "At sunrise the normally busy harbor was serene.",
    origin: "From Latin *serenus*, clear or fair, first used of the sky."
  },
  {
    word: "Dichotomy",
    pronunciation: "dy-KAH-tuh-mee",
    part: "noun",
    theme: "magnolia",
    definition: "A division into two sharply contrasting groups.",
    example: "The garden challenges the old dichotomy between beauty and utility.",
    origin: "Greek *dikha* means in two and *temnein* means to cut."
  },
  {
    word: "Plumage",
    pronunciation: "PLOO-mij",
    part: "noun",
    theme: "wildflower",
    definition: "The feathers of a bird taken together.",
    example: "The finch traded its winter plumage for a brilliant yellow coat.",
    origin: "From French *plume*, feather."
  },
  {
    word: "Inscrutable",
    pronunciation: "in-SKROO-tuh-buhl",
    part: "adjective",
    theme: "desert",
    definition: "Difficult to interpret or understand.",
    example: "The judge’s expression remained inscrutable throughout the tasting.",
    origin: "From Latin *inscrutabilis*, beyond the reach of investigation."
  },
  {
    word: "Detour",
    pronunciation: "DEE-toor",
    part: "noun",
    theme: "cherry-blossom",
    definition: "A longer route taken around an obstacle.",
    example: "A detour around the bridge led us to a roadside pottery sale.",
    origin: "French *détour* means a turning aside."
  },
  {
    word: "Diffident",
    pronunciation: "DIF-uh-duhnt",
    part: "adjective",
    theme: "winter",
    definition: "Hesitant through lack of confidence.",
    example: "A diffident voice from the back offered the best idea of the day.",
    origin: "From Latin *diffidere*, to distrust or lack confidence."
  },
  {
    word: "Arboretum",
    pronunciation: "ar-buh-REE-tuhm",
    part: "noun",
    theme: "eucalyptus",
    definition: "A garden devoted to growing and studying trees.",
    example: "The arboretum displayed seven species of gum tree along one path.",
    origin: "From Latin *arbor*, tree, with an ending denoting a place where plants grow."
  },
  {
    word: "Metaphor",
    pronunciation: "MET-uh-for",
    part: "noun",
    theme: "cherry-blossom",
    definition: "A figure of speech that describes one thing as another.",
    example: "The poet used a half-built bridge as a metaphor for trust.",
    origin: "Greek *metaphora* means a transfer, carrying meaning from one thing to another."
  },
  {
    word: "Tenacious",
    pronunciation: "tuh-NAY-shuhs",
    part: "adjective",
    theme: "mediterranean",
    definition: "Holding firmly to a goal despite difficulty.",
    example: "The tenacious historian followed a single clue for twelve years.",
    origin: "From Latin *tenere*, to hold."
  },
  {
    word: "Alabaster",
    pronunciation: "AL-uh-bas-ter",
    part: "noun",
    theme: "magnolia",
    definition: "A fine, pale stone often carved into ornaments.",
    example: "Light filtered through the thin walls of the alabaster bowl.",
    origin: "Greek *alabastros* could name a small vessel for perfume."
  },
  {
    word: "Immutable",
    pronunciation: "ih-MYOO-tuh-buhl",
    part: "adjective",
    theme: "winter",
    definition: "Unable to be changed.",
    example: "As children we assumed the rules of baseball were immutable.",
    origin: "Latin *mutare* means to change. The prefix reverses the meaning."
  },
  {
    word: "Resonance",
    pronunciation: "REZ-uh-nuhns",
    part: "noun",
    theme: "wildflower",
    definition: "A power to stir strong feelings or associations.",
    example: "The story of the long voyage had special resonance for our family.",
    origin: "From Latin *resonare*, to sound again or echo."
  },
  {
    word: "Zest",
    pronunciation: "ZEST",
    part: "noun",
    theme: "citrus",
    definition: "Keen enjoyment or enthusiasm.",
    example: "At ninety she still had a zest for learning new dances.",
    origin: "French *zeste* meant citrus peel, a source of bright flavor."
  },
  {
    word: "Cogent",
    pronunciation: "KOH-juhnt",
    part: "adjective",
    theme: "lavender",
    definition: "Persuasive because the reasoning is clear and strong.",
    example: "She made a cogent case for keeping the night bus.",
    origin: "From Latin *cogere*, to drive together or compel."
  },
  {
    word: "Hinterland",
    pronunciation: "HIN-ter-land",
    part: "noun",
    theme: "cherry-blossom",
    definition: "The inland region beyond a coast or major town.",
    example: "A narrow railway linked the harbor to its rugged hinterland.",
    origin: "German *hinter* means behind and *Land* means land."
  },
  {
    word: "Sanguine",
    pronunciation: "SANG-gwin",
    part: "adjective",
    theme: "citrus",
    definition: "Confident that things will turn out well.",
    example: "Despite the rain, the groundskeeper remained sanguine about the game.",
    origin: "Latin *sanguis* means blood, once linked to a cheerful temperament."
  },
  {
    word: "Winnow",
    pronunciation: "WIN-oh",
    part: "verb",
    theme: "autumn",
    definition: "To narrow a selection by removing less suitable items.",
    example: "We had to winnow eighty recipes down to twelve.",
    origin: "The original process used wind to separate grain from chaff."
  },
  {
    word: "Ubiquitous",
    pronunciation: "yoo-BIK-wih-tuhs",
    part: "adjective",
    theme: "desert",
    definition: "Seemingly present everywhere.",
    example: "The once ubiquitous pay phone has become a curiosity.",
    origin: "From Latin *ubique*, everywhere."
  },
  {
    word: "Flourish",
    pronunciation: "FLUR-ish",
    part: "verb",
    theme: "cherry-blossom",
    definition: "To grow or thrive in favorable conditions.",
    example: "Even the most delicate seedlings flourish on that windowsill.",
    origin: "Old French *florir* meant to flower."
  },
  {
    word: "Euphemism",
    pronunciation: "YOO-fuh-miz-uhm",
    part: "noun",
    theme: "autumn",
    definition: "A mild expression used in place of a harsher one.",
    example: "The listing used ‘cozy’ as a euphemism for ‘tiny.’.",
    origin: "Greek *euphemia* meant the use of favorable words."
  },
  {
    word: "Tenuous",
    pronunciation: "TEN-yoo-uhs",
    part: "adjective",
    theme: "citrus",
    definition: "Too slight or weak to inspire confidence.",
    example: "The only link between the stories was a tenuous family connection.",
    origin: "From Latin *tenuis*, thin or slender."
  },
  {
    word: "Peregrination",
    pronunciation: "pair-uh-gruh-NAY-shuhn",
    part: "noun",
    theme: "desert",
    definition: "A long journey through many places.",
    example: "Our summer peregrination took us through nine mountain passes.",
    origin: "From Latin *peregrinari*, to travel abroad."
  },
  {
    word: "Incipient",
    pronunciation: "in-SIP-ee-uhnt",
    part: "adjective",
    theme: "winter",
    definition: "Just beginning to appear or develop.",
    example: "A hairline crack warned us of an incipient leak.",
    origin: "From Latin *incipere*, to begin."
  },
  {
    word: "Jubilant",
    pronunciation: "JOO-buh-luhnt",
    part: "adjective",
    theme: "wildflower",
    definition: "Full of joy at a success or celebration.",
    example: "A jubilant crowd greeted the last runner at the finish line.",
    origin: "From Latin *jubilare*, to raise a shout of joy."
  }
];
