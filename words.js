// One entry per local calendar day. Asterisks mark italics in the origin.
const words = [
  {
    word: "Apricity",
    pronunciation: "uh-PRISS-ih-tee",
    part: "noun",
    definition: "The warmth of the sun in winter.",
    example: "She closed her eyes and enjoyed the apricity streaming through the kitchen window.",
    origin: "From the Latin *apricus*, meaning exposed to the sun. First recorded in English in the 17th century."
  },
  {
    word: "Discerning",
    pronunciation: "dih-SUR-ning",
    part: "adjective",
    definition: "Quick to notice subtle differences and judge their worth.",
    example: "His most discerning customer could tell which hillside the tea came from.",
    origin: "The Latin *discernere* meant to separate or distinguish. Its root *cernere* could mean to sift."
  },
  {
    word: "Petrichor",
    pronunciation: "PET-rih-kor",
    part: "noun",
    definition: "The earthy scent of rain falling on dry ground.",
    example: "A breath of petrichor reached the porch before the first drops hit the steps.",
    origin: "Coined in 1964 from Greek *petra*, rock, and *ichor*, the fluid said to flow in the veins of the gods."
  },
  {
    word: "Equanimity",
    pronunciation: "ee-kwuh-NIM-ih-tee",
    part: "noun",
    definition: "A steady calm in the face of trouble.",
    example: "He greeted the third flight delay with remarkable equanimity and opened another book.",
    origin: "From Latin *aequus*, even, and *animus*, mind or spirit. The image is of a mind kept level."
  },
  {
    word: "Mellifluous",
    pronunciation: "meh-LIF-loo-us",
    part: "adjective",
    definition: "Sweet and smooth to the ear.",
    example: "In her mellifluous voice, even the shipping forecast sounded like a lullaby.",
    origin: "Late Latin *mellifluus* meant flowing with honey, from *mel*, honey, and *fluere*, to flow."
  },
  {
    word: "Kerfuffle",
    pronunciation: "ker-FUH-fuhl",
    part: "noun",
    definition: "A lively fuss, often over a small disagreement.",
    example: "The seating chart caused quite a kerfuffle when both aunts claimed the same chair.",
    origin: "From the Scots *curfuffle*, a word for throwing things into disorder or getting flustered."
  },
  {
    word: "Laconic",
    pronunciation: "luh-KAH-nik",
    part: "adjective",
    definition: "Expressing a thought in very few words.",
    example: "The sailor’s laconic account of the Atlantic crossing was just one word, ‘Wet.’",
    origin: "Named for Laconia, the region of ancient Greece where the Spartans were known for their brief replies."
  },
  {
    word: "Ephemeral",
    pronunciation: "ih-FEM-er-uhl",
    part: "adjective",
    definition: "Lasting only a short time.",
    example: "The tide gave the children an hour to admire their ephemeral city of sand.",
    origin: "The Greek *ephēmeros* meant lasting a day. Early English uses included fevers that passed in a day."
  },
  {
    word: "Serendipity",
    pronunciation: "seh-ruhn-DIP-ih-tee",
    part: "noun",
    definition: "The happy chance of finding something good by accident.",
    example: "By pure serendipity, the used cookbook I bought held a recipe in my aunt’s handwriting.",
    origin: "Horace Walpole coined the word in 1754 after reading a tale about the three princes of Serendip."
  },
  {
    word: "Tacit",
    pronunciation: "TASS-it",
    part: "adjective",
    definition: "Understood without being said aloud.",
    example: "We had a tacit agreement that whoever woke first would make the coffee.",
    origin: "From Latin *tacitus*, silent, a form of *tacēre*, to keep quiet."
  },
  {
    word: "Liminal",
    pronunciation: "LIM-ih-nuhl",
    part: "adjective",
    definition: "On the threshold between two states or stages.",
    example: "I love that liminal hour when the streetlights are still on and the birds begin to sing.",
    origin: "From Latin *limen*, the threshold of a doorway. The word turns a physical boundary into a metaphor."
  },
  {
    word: "Susurrus",
    pronunciation: "soo-SUR-uhs",
    part: "noun",
    definition: "A soft, continuous whispering or rustling sound.",
    example: "Through the open tent flap came the susurrus of wind in the dune grass.",
    origin: "Latin *susurrus* meant a murmur or whisper. Its repeated s sounds echo the noise itself."
  },
  {
    word: "Pragmatic",
    pronunciation: "prag-MAT-ik",
    part: "adjective",
    definition: "Guided by what will work in practice.",
    example: "Her pragmatic solution to the muddy shortcut was to pave it.",
    origin: "From Greek *pragma*, a deed or affair. The related verb *prassein* meant to do or carry out."
  },
  {
    word: "Palimpsest",
    pronunciation: "PAL-imp-sest",
    part: "noun",
    definition: "A reused writing surface that still shows traces of earlier text.",
    example: "Under a special lamp, a lost poem appeared beneath the prayers on the palimpsest.",
    origin: "From Greek *palimpsēstos*, scraped again. Scribes scraped old ink from costly parchment to reuse it."
  },
  {
    word: "Affable",
    pronunciation: "AF-uh-buhl",
    part: "adjective",
    definition: "Warm, friendly, and easy to talk to.",
    example: "The affable innkeeper knew our life stories by the time he handed us the key.",
    origin: "From Latin *affabilis*, approachable in conversation, related to *affari*, to speak to someone."
  },
  {
    word: "Luminous",
    pronunciation: "LOO-muh-nuhs",
    part: "adjective",
    definition: "Giving off light or seeming to glow.",
    example: "At dusk the white irises looked almost luminous against the hedge.",
    origin: "From Latin *luminosus*, full of light. Its root *lumen* is also the name of a unit of light output."
  },
  {
    word: "Quixotic",
    pronunciation: "kwik-SAH-tik",
    part: "adjective",
    definition: "So idealistic that practical obstacles go unheeded.",
    example: "His quixotic plan to silence the city for a minute began with a letter to the mayor.",
    origin: "Named for Don Quixote, the hero of Cervantes’s novel who mistakes windmills for giants."
  },
  {
    word: "Candid",
    pronunciation: "KAN-did",
    part: "adjective",
    definition: "Speaking openly, even when the truth is awkward.",
    example: "When I asked for a candid opinion of the soup, she silently handed me the salt.",
    origin: "Latin *candidus* meant dazzling white. The image of brightness came to suggest honesty."
  },
  {
    word: "Ineffable",
    pronunciation: "in-EF-uh-buhl",
    part: "adjective",
    definition: "Too profound or extraordinary to put into words.",
    example: "There was an ineffable joy in hearing his father’s laugh on the old tape.",
    origin: "From Latin *ineffabilis*, formed from *in-*, meaning not, and *effari*, to speak out."
  },
  {
    word: "Cacophony",
    pronunciation: "kuh-KAH-fuh-nee",
    part: "noun",
    definition: "A harsh jumble of competing sounds.",
    example: "A single tap of the baton brought the cacophony of tuning instruments to a halt.",
    origin: "From Greek *kakos*, bad, and *phōnē*, sound or voice. The same root gives us *symphony*."
  },
  {
    word: "Sagacious",
    pronunciation: "suh-GAY-shuhs",
    part: "adjective",
    definition: "Showing keen insight and sound judgment.",
    example: "Her most sagacious advice was to visit the apartment again at rush hour.",
    origin: "Latin *sagax* could describe a dog with a keen nose or a person quick to perceive things."
  },
  {
    word: "Verdant",
    pronunciation: "VUR-duhnt",
    part: "adjective",
    definition: "Green with abundant plant life.",
    example: "A month of rain turned the dusty ravine into a verdant ribbon.",
    origin: "From a French word for growing green, ultimately from Latin *viridis*, green."
  },
  {
    word: "Defenestration",
    pronunciation: "dee-fen-uh-STRAY-shuhn",
    part: "noun",
    definition: "The act of throwing someone or something out a window.",
    example: "After the third paper jam, the printer was in real danger of defenestration.",
    origin: "From Latin *de-*, down from, and *fenestra*, window. In 1618, rebels in Prague threw officials from a castle window."
  },
  {
    word: "Assiduous",
    pronunciation: "uh-SIJ-oo-uhs",
    part: "adjective",
    definition: "Working with steady care and close attention.",
    example: "Thanks to her assiduous notes, we know when every tree in the orchard first bore fruit.",
    origin: "From Latin *assiduus*, constantly present, related to *assidere*, to sit beside."
  },
  {
    word: "Penumbra",
    pronunciation: "pih-NUM-bruh",
    part: "noun",
    definition: "The band of partial shade around a deeper shadow.",
    example: "As the moon entered Earth’s penumbra, its familiar face dimmed almost imperceptibly.",
    origin: "The astronomer Johannes Kepler combined Latin *paene*, almost, and *umbra*, shadow."
  },
  {
    word: "Magnanimous",
    pronunciation: "mag-NAN-uh-muhs",
    part: "adjective",
    definition: "Generous in spirit, especially toward a rival.",
    example: "The champion was magnanimous in victory, praising her rival’s fearless play.",
    origin: "Latin *magnanimus* meant great of soul, from *magnus*, great, and *animus*, spirit."
  },
  {
    word: "Gossamer",
    pronunciation: "GAH-suh-mer",
    part: "noun",
    definition: "A veil of fine spider silk drifting on the breeze.",
    example: "Strands of gossamer caught the light between the fence posts.",
    origin: "Probably from the Middle English words for goose and summer. The connection remains a mystery."
  },
  {
    word: "Juxtapose",
    pronunciation: "juk-stuh-POHZ",
    part: "verb",
    definition: "To set things side by side so their differences stand out.",
    example: "The curators chose to juxtapose a royal portrait with the tailor’s bill.",
    origin: "The first part comes from Latin *juxta*, beside. French *poser* supplies the idea of placing."
  },
  {
    word: "Respite",
    pronunciation: "RESS-pit",
    part: "noun",
    definition: "A brief spell of relief from a difficulty or demand.",
    example: "The cool hush of the library offered a welcome respite from the August heat.",
    origin: "From Old French *respit*, a delay, ultimately from Latin *respectus*, a looking back or consideration."
  },
  {
    word: "Perspicacious",
    pronunciation: "pur-spih-KAY-shuhs",
    part: "adjective",
    definition: "Quick to see what others might overlook.",
    example: "A perspicacious reader spotted the murderer’s alibi on the very first page.",
    origin: "From Latin *perspicere*, to see through or examine closely. It shares a root with *perspective*."
  }
];
