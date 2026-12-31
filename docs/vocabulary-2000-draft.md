# Vocabulary expansion — draft only

## What this branch changes
- Baseline main at `8755074d13d9e19b70ac39e60ec0c42719698895`: 1,005 distinct headwords/phrases, 57 topics. Existing cards, IDs, images, audio, city routes and progress remain unchanged.
- Reuses the prepared 995-entry multilingual staging dataset. 53 existing topics receive additions, including 559 words in topics which originally had at most nine cards. Total 2,000 distinct normalized English words/phrases in 57 topics.
- Every new entry contains Vietnamese, Korean and Japanese meanings and examples in English, Vietnamese, Korean and Japanese. The examples and translations are editorial drafts, not native-speaker certified.
- The existing `curriculum/english-2000` branch at `42c37f02c67e2caacb7be44abf27e2c5e4a32afc` also proposes 995 English heads, with a six-level curriculum and group examples. It has no integrated expansion JSON or per-word multilingual translations. There are 169 overlapping new English heads with this branch. Rather than merge an older branch or silently union the lists (which would exceed 2,000), this draft uses the prepared multilingual topic-based set; the curriculum branch is preserved for editorial reconciliation (especially functional words and grammar). The curriculum's staged weekly sequence is not implemented here.
- Map Free Play and Growth read the same generated expansion and existing catalog, with shared per-child progress, stable existing word IDs, and 425 topic lessons. New cards display text until an illustration is reviewed and use existing English browser speech synthesis rather than attempting missing recordings. Browser speech availability varies by device. In English spelling games, an example with the answer blanked provides the cue; in translation languages, the meaning is the cue. Discover shows localized examples.
- The pre-existing `/cards`, SEO `/words` pages and mobile catalog stay at 1,005 media-ready entries. Their data, claims and print cards are not silently expanded to advertise unfinished media. The merged 2,000-word catalogue is under `staging/word-topics-2000/`; the draft Map alone consumes the additional 995.

## Generate and verify
From repository root:
```sh
node scripts/word-topics.mjs --stage-expansion
node scripts/validate-word-expansion.mjs
node scripts/page-langs.mjs
node scripts/test-vocabulary.cjs
node scripts/test-game-rules.cjs
node scripts/test-game-localization.cjs
pnpm build
```
The default generator command without the flag still reproduces the existing media-ready catalog. The stage command generates the combined JSON plus the classic Map JS bundle. Never edit generated files by hand. Run the Map language generator after changing scripts.

## Media backlog / release gate
Source of truth: `content/word-topics-expansion.json`; media work queue: `content/word-expansion-media.json`.
- 995 target image paths, of which four are name-only candidates for reuse (nautilus, secretary bird, stomach, muscle); 991 need sourcing/illustration. Review candidates visually and verify rights before use.
- 995 English headword recordings required in 53 topic JSON packs (base64 MP3), plus 995 optional example recordings; 995 IPA fields remain pending. No fake images or empty recordings.
- Complete human review of the multilingual dataset and reconcile with the alternate curriculum proposal. Some advanced words are intended for older children.
- Before release: validate all real image/audio files and playback; update the pending-card resolver to use reviewed media; sync /cards, /words, mobile catalog, metadata and IPA; exercise actual devices and all locales. Review accessibility and whether text-only exercises meet Tingle's pedagogy.
- Do not merge this draft or deploy it to production before the release gate. No production credentials or services were modified.
