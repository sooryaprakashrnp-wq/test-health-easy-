# Masterclass Component Order (By Page Usage)

Top-to-bottom order matching `app/page.tsx`:

1. **`MasterclassHero.tsx`** (`01-hero/`)
   - `HeroNavbar.tsx` — Sticky navbar + language toggle + register CTA
   - `MobileNavDrawer.tsx` — Lazy-loaded mobile slide-out drawer
   - `HeroLeaves.tsx` — Corner decorative SVG accents
   - `HeroContent.tsx` — Live badge, headline, subtitle, CTA, trust row
   - `DoctorPortraitCard.tsx` — Rings, highlighted portrait frame, doctor card
   - `HeroInfoBar.tsx` — Compact date/time bar + scroll indicator
2. **`WhyJoinSection.tsx`** — 4 bold icon-free cards (`data/sectionsData.ts`)
3. **`WhatMakesDifferentSection.tsx`** — 6 differentiator cards (`data/sectionsData.ts`)
4. **`DiabetesQuizSection.tsx`** (`02-quiz/`) — 5-question interactive quiz
   - `quizData.ts`, `QuizIntro.tsx`, `QuizQuestionCard.tsx`, `QuizResult.tsx`
5. **`SouthIndianFoodSection.tsx`** — 5 South Indian food education cards (`data/sectionsData.ts`)
6. **`OutcomesSection.tsx`** — 4 webinar takeaways
7. **`SyllabusSection.tsx`** — 5 practical steps
8. **`BonusAssetsSection.tsx`** — Included reference guides
9. **`ExpertTeamSection.tsx`** (`03-experts/`) — Infinite horizontal marquee
   - `ExpertMarqueeCard.tsx`
10. **`TestimonialsSection.tsx`** — Video stories (`preload="none"` + captions)
11. **`BeforeYouJoinSection.tsx`** — 5 Q&As before joining
12. **`FinalCtaSection.tsx`** — Closing registration band
13. **`MasterclassFooter.tsx`** — Footer & medical disclaimer
14. **`FloatingCountdownBar.tsx`** — Fixed bottom live countdown bar (`hooks/useCountdown.ts`)
15. **`MasterclassModal.tsx`** — Lazy-loaded registration modal

## Shared Helpers
- `shared/SectionHeader.tsx` & `shared/TextCard.tsx`
- `data/sectionsData.ts`
- `hooks/useCountdown.ts`
