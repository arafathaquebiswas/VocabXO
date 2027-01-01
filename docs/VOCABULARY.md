# The word list

**6,253 words** in version 1.0.0. The goal of 10,000 has not been reached.

| | Words | Where they appear |
|---|--:|---|
| Checked: the Bangla comes from a published open dictionary (X, W, D), or a person checked it (H) | 2,909 | Every mode |
| Not checked: prepared with AI help (A, R) | 3,344 | Practice and the dictionary only, marked “Not checked” |

A wrong answer costs a turn in every mode except practice. So every mode except practice asks only checked words, and its wrong options are checked words too. Unit tests enforce this.

**To confirm a word:** someone fluent in Bangla and English checks it, then opens an issue that names it. In the next version its source is H and every mode may ask it. Nobody has confirmed words this way yet.

| Level | Words | | Group | Words |
|---|--:|---|---|--:|
| Beginner | 813 | | Everyday | 4,729 |
| Elementary | 1,165 | | IELTS | 1,635 |
| Intermediate | 2,002 | | Business | 1,111 |
| Advanced | 1,464 | | GMAT | 1,019 |
| Expert | 809 | | BCS | 742 |
| | | | Academic | 462 |
| | | | GRE | 582 |

A word can be in several groups. Levels come from word frequency. The groups are our own selections, not official exam lists.

Every entry has a word, part of speech, Bangla meaning, definition and level. 6,152 have an example sentence, 6,250 a pronunciation, 2,098 usable synonyms and 702 usable antonyms.

## Where the Bangla comes from

| Code | Words | Source |
|---|--:|---|
| A | 2,821 | Written with AI help for common words that the open sources lack or describe badly. Not checked |
| X | 1,370 | Wiktionary, confirmed by a second source |
| W | 1,311 | Wiktionary |
| R | 523 | Bangla Wiktionary entries read in reverse, then reviewed with AI help. Not checked |
| D | 228 | Wikidata |

## How far it is checked

- **By computer, every entry:** required fields, real Bengali text, no duplicates, blocked words, and every possible question in every mode has exactly one right answer.
- **With AI help:** the meanings and definitions of the Beginner and Elementary levels and the authored words were read through. Hundreds were corrected.
- **Example sentences:** a filter and a read-through remove politics, religion, violence and sentences that use a word badly.
- **Not done:** nobody fluent has checked the whole list. “Checked” above means that the meaning was published by a dictionary, not that we proved it right. Open dictionaries sometimes give rare or dated Bangla, above all in the Intermediate to Expert levels. Please do not describe the list as fully verified.

## Sources and licences

| Source | Used for | Licence |
|---|---|---|
| [Wiktionary](https://www.wiktionary.org/) through [kaikki.org](https://kaikki.org/) | Bangla, definitions, pronunciation | CC BY-SA 4.0 |
| [Open English WordNet 2025](https://en-word.net/) | Definitions, synonyms, antonyms, examples | CC BY 4.0 |
| [Wikidata](https://www.wikidata.org/) lexemes | Bangla | CC0 |
| [Tatoeba](https://tatoeba.org/) | Example sentences, authors in `licenses/tatoeba-sentences.csv` | CC BY 2.0 |
| CMU Pronouncing Dictionary | Pronunciation | BSD style |
| FrequencyWords by Hermit Dave | Levels | CC BY-SA 4.0 |
| [NGSL, NAWL, BSL and TSL](https://www.newgeneralservicelist.com/) by Browne, Culligan and Phillips | Groups | CC BY-SA 4.0 |

The combined list is CC BY-SA 4.0.

## Corrections

Please [open an issue](https://github.com/arafathaquebiswas/VocabXO/issues) with the word and the correct meaning. The whole list is in `data/vocabxo-words.json`.
