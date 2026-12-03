# pulsefit-studio-website-design — source inventory

Source commit: `72a2eeb954379e27df2dcaf7ca78467f2a56e273`. Original runtime is retained in Git history, not in the delivered archive.


### Routes and UI

- `pulsefit-studio-website-design/index.html`: /%3E%3C/svg%3E, /src/main.tsx

- `pulsefit-studio-website-design/src/App.tsx`

### Data, persistence and services

- `pulsefit-studio-website-design/src/components/BookingForm.tsx`: Prefill, BookingForm; 

- `pulsefit-studio-website-design/src/lib/dom.ts`: scrollToId; 

- `pulsefit-studio-website-design/src/lib/schedule.ts`: formatTime, todayDay, nextOccurrence, Upcoming, getNextSession, slotFromMinutes, relativeDayLabel; 

### Assets, content and environment

- src/assets: `src/assets/img/class-hiit.jpg`, `src/assets/img/class-strength.jpg`, `src/assets/img/class-yoga.jpg`, `src/assets/img/coach-darnell.jpg`, `src/assets/img/coach-lena.jpg`, `src/assets/img/coach-maya.jpg`, `src/assets/img/hero.jpg`, `src/assets/img/story-elena.jpg`, `src/assets/img/story-marcus.jpg`, `src/assets/img/story-priya.jpg`

- src/data: `src/data/content.ts`

- Environment references: none. Target identity is injected `VITE_APP_ID`, deployment base is `VITE_BASE`; original server/database environment is not carried over.

- Copy, dictionaries, direction and page titles are retained from the listed source UI/content modules.


See `PARITY.md` for the target mapping and gaps.


## Source record shapes
- `src/components/BookingForm.tsx`: `Prefill`: `classId: ClassId | null`, `day: Day | null`, `time: number | null`, `sessionId: string | null`, `planId: string | null`, `ts: number`; `FormState`: `name: string`, `email: string`, `phone: string`, `classId: ClassChoice`, `day: Day | ""`, `slot: TimeSlot | ""`, `level: Level`, `goals: string`, `reminders: boolean`
- `src/components/ErrorBoundary.tsx`: `Props`: `children: ReactNode`; `State`: `hasError: boolean`
- `src/components/Hero.tsx`: `HeroProps`: `onBook: () => void`, `onSchedule: () => void`, `onBookSession: (session: Session) => void`
- `src/components/Schedule.tsx`: `ScheduleProps`: `coach: CoachFilter`, `onCoachChange: (coach: CoachFilter) => void`, `onBook: (session: Session) => void`; `SessionItemProps`: `session: Session`, `isToday: boolean`, `onBook: () => void`
- `src/components/ui/Diagonal.tsx`: `DiagonalProps`: `from: string`, `to: string`, `flip: boolean`, `accent: string`, `className: string`
- `src/components/ui/Marquee.tsx`: `MarqueeProps`: `tone: "neon" | "lime"`, `items: string[]`, `className: string`
- `src/components/ui/Reveal.tsx`: `RevealProps`: `children: ReactNode`, `className: string`, `delay: number`
- `src/components/ui/SectionHeading.tsx`: `SectionHeadingProps`: `eyebrow: string`, `title: ReactNode`, `description: string`, `align: "left" | "center"`, `className: string`
- `src/data/content.ts`: `ClassType`: `id: ClassId`, `name: string`, `short: string`, `tagline: string`, `level: number`, `duration: number`, `kcal: number`, `coachId: CoachId`, `description: string`, `tags: string[]`, `image: string`, `dot: string`, `accent: string`, `popular: boolean`; `Coach`: `id: CoachId`, `name: string`, `first: string`, `role: string`, `years: number`, `certs: string[]`, `quote: string`, `favMove: string`, `image: string`, `dot: string`; `Session`: `id: string`, `day: Day`, `time: number`, `classId: ClassId`, `coachId: CoachId`, `capacity: number`, `booked: number`; `Plan`: `id: string`, `name: string`, `price: number`, `period: string`, `blurb: string`, `perClass: string`, `features: string[]`, `cta: string`, `badge: string`, `highlight: boolean`; `Story`: `id: string`, `name: string`, `age: number`, `program: string`, `months: number`, `quote: string`, `stats: { value: string`, `image: string`
- `src/lib/schedule.ts`: `Upcoming`: `session: Session`, `at: Date`
