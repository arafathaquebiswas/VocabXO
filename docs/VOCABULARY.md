# The word list

**7,314 words** in version 1.1.0. The goal of 10,000 has not been reached.

| | Words | Where they appear |
|---|--:|---|
| Checked: the Bangla comes from a published open dictionary (X, W, D), or a person checked it (H) | 2,381 | Every mode |
| Not checked: prepared with AI help (A, R) | 4,933 | Practice and the dictionary only, marked “Not checked” |

A wrong answer costs a turn in every mode except practice. So every mode except practice asks only checked words, and its wrong options are checked words too. Unit tests enforce this.

**To confirm a word:** someone fluent in Bangla and English checks it, then its name goes into `data/authored/confirmed.txt`. After the next export its source is H and every mode may ask it. Nobody has confirmed words this way yet.

| Level | Words | | Group | Words |
|---|--:|---|---|--:|
| Beginner | 813 | | Everyday | 5,231 |
| Elementary | 1,190 | | IELTS | 2,363 |
| Intermediate | 2,595 | | Business | 1,792 |
| Advanced | 1,968 | | GMAT | 1,652 |
| Expert | 748 | | BCS | 808 |
| | | | Academic | 727 |
| | | | GRE | 710 |

A word can be in several groups. Levels come from word frequency. The groups are our own selections, not official exam lists.

Every entry has a word, part of speech, Bangla meaning, definition and level. 7,270 have an example sentence, 7,311 a pronunciation, 1,060 usable synonyms and 677 usable antonyms.

## Where the Bangla comes from

| Code | Words | Source |
|---|--:|---|
| A | 4,415 | Written or corrected with AI help where the open sources lack a word or describe it badly. Not checked |
| X | 1,203 | Wiktionary, confirmed by a second source |
| W | 1,023 | Wiktionary |
| R | 518 | Bangla Wiktionary entries read in reverse, then reviewed with AI help. Not checked |
| D | 155 | Wikidata |

## How far it is checked

- **By computer, every entry:** required fields, real Bengali text, no duplicates, blocked words, and every possible question in every mode has exactly one right answer.
- **With AI help, version 1.1.0:** every entry of version 1.0.0 was read once: meaning, definition, synonyms, antonyms and example. 5,396 were changed, 111 unsuitable words were removed, and 427 words left the checked group because their corrected meaning is not in a published dictionary. The corrections are in `data/authored/audit.txt`. This is not a check by a person, and nothing counts as checked because of it.
- **New in 1.1.0:** 1,172 words written with their own definition and example (`data/authored/new1.txt`). Not checked.
- **Example sentences:** a filter and a read-through remove politics, religion, violence and sentences that use a word badly (`data/authored/bad_examples.txt`).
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

## Changing it

`data/authored/*.tsv` holds our own entries, `data/blocklist.txt` the words we leave out. Downloads belong in `data/sources`, which Git ignores.

```sh
python3 tools/vocab_extract.py && python3 tools/vocab_wikidata.py   # only after new downloads
python3 tools/vocab_build.py && python3 tools/vocab_export.py && tools/test.sh
```
