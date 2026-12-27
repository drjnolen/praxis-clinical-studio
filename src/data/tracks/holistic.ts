import type { ClinicalTrack } from '../../types/curriculum';

export const holisticTrack: ClinicalTrack = {
  id: 'holistic',
  title: 'Holistic Health & Lifestyle Psychiatry',
  shortTitle: 'Holistic Health',
  subtitle: 'Sleep, circadian biology, gut-brain, movement & nervous system',
  category: 'Biopsychosocial',
  accent: 'moss',
  iconName: 'Leaf',
  description:
    'Master biopsychosocial formulation and lifestyle-psychiatry execution for children, adolescents, and young adults. Learn to differentiate circadian, iron/metabolic, and autonomic mimics from primary psychopathology, communicate crisply with pediatricians and PCPs on medical rule-outs, and deploy sleep, nutrition, movement, somatic, and digital interventions without triggering eating-disorder pathology, somatic hypervigilance, or toxic wellness shame.',
  expertOutcome:
    'Systematically clear physiological bottlenecks that mimic treatment resistance, adapt chronobiology, CBT-I, interoceptive regulation, and digital ecology plans across developmental bands, and protect youth with ED-safe, trauma-informed, and scope-accurate clinical boundaries.',
  lessons: [
    // =========================================================================
    // UNIT 1: Adolescent Sleep & Circadian Phase Neurobiology
    // =========================================================================
    {
      id: 'holistic-1',
      trackId: 'holistic',
      unitNumber: 1,
      title: 'Adolescent Sleep & Circadian Phase Neurobiology',
      subtitle: 'Pubertal DLMO shift, social jetlag, DSWPD differential & teen CBT-I',
      estimatedMinutes: 14,
      xpReward: 120,
      ageBands: ['child', 'adolescent', 'young_adult'],
      masteryLevel: 'Foundational Depth',
      exercises: [
        {
          id: 'holistic-1-concept',
          type: 'concept',
          title: 'Two-Process Sleep Architecture & Pubertal Circadian Delay',
          eyebrow: 'Circadian Neurobiology',
          coreMechanism:
            'Adolescent sleep timing shifts by roughly 2 hours at puberty due to dual neurobiological changes in Borbély’s Two-Process Model: (1) Process C (suprachiasmatic nucleus circadian pacemaker) delays Dim Light Melatonin Onset (DLMO) toward 10:30pm–11:30pm+, and (2) Process S (homeostatic adenosine accumulation across waking) builds more slowly, allowing teens to stay awake longer without sleep pressure. Trying to force a biologically delayed adolescent into bed at 9:30pm places them squarely in the circadian "wake maintenance zone," generating conditioned bedtime arousal rather than restorative sleep.',
          clinicalBullets: [
            'Social jetlag: Sleeping 1:30am–6:30am on weekdays and crashing until noon on weekends shifts DLMO even later, creating a Monday morning biological "middle-of-the-night" cortisol and core-body-temperature nadir.',
            'Chronobiotic vs. hypnotic melatonin: Low-dose melatonin (0.3–0.5 mg) taken 3–5 hours before habitual DLMO acts on the Phase-Response Curve (PRC) to advance circadian phase; high-dose melatonin (5–10 mg) at bedtime is a weak hypnotic that risks spilling into the morning phase-delay zone and causing daytime grogginess. (Non-prescribing psychologists educate on timing mechanisms and coordinate with the pediatrician/prescriber—never independently dose.)',
            'Morning light is the primary zeitgeber: 20–30 minutes of outdoor morning daylight (or prescriber-cleared 10,000-lux bright light) immediately upon target wake activates melanopsin-expressing ipRGCs, acutely suppressing residual melatonin and shifting the circadian phase earlier.',
            'Teen-adapted CBT-I prioritizes gradual sleep compression (never dropping below ~6.5 hours TIB in adolescents) and wake-time anchoring over aggressive adult sleep restriction, which can destabilize mood and driving safety.',
          ],
          developmental: {
            child:
              'Ages 6–11: Pre-pubertal circadian phase is naturally earlier (8–9pm biological sleep onset). Prioritize predictable caregiver-led wind-down cues, bedroom dimming 60 min pre-bed, and fading parental presence gradually rather than aggressive sleep restriction.',
            adolescent:
              'Ages 12–17: Explicitly de-shame biological phase delay ("Your brain’s night-shift clock literally shifted two hours later at puberty—this isn’t laziness"). Collaborate on weekend wake-drift caps (within 60–90 min) plus immediate morning light before asking for earlier bedtimes.',
            young_adult:
              'Ages 18–26: Circadian phase typically peaks in lateness around ages 19–21 before gradually advancing. Target irregular college/shift schedules, late-afternoon caffeine (adenosine receptor half-life 5–7h), and alcohol-induced REM fragmentation.',
          },
          evidenceCitation:
            'Carskadon (2011) Pediatric Clinics; Crowley et al. (2018) Journal of Adolescence; Auger et al. (2015) AASM Clinical Practice Guideline for CRSWDs; Blake et al. (2017) Sleep Medicine Reviews (adolescent CBT-I).',
          clinicalPearl:
            'Always anchor wake time + bright morning light first; forcing an early bedtime before shifting circadian phase builds conditioned insomnia in the wake-maintenance zone.',
        },
        {
          id: 'holistic-1-diff',
          type: 'differential',
          ageBand: 'adolescent',
          vignetteTitle: 'First-Period Failure, Irritability & Weekend Normalization',
          presentation:
            'Ethan, 15, is referred for suspected major depression and "oppositional school refusal." He sleeps through three alarms, misses or fails first-period Algebra, snaps angrily at his mother every morning, and cannot concentrate until 11:30am. However, during winter break and on weekends when he sleeps undisturbed from 2:15am to 10:15am, his sleep is consolidated (no awakenings), his mood is bright, he jokes with friends, and he finishes complex coding projects effortlessly.',
          keySignals: [
            'Normal sleep quality, architecture, and ~8-hour duration when permitted to sleep on his endogenous schedule',
            'Full affective, hedonic, and executive normalization during school breaks when circadian alignment is restored',
            'Severe morning sleep inertia and first-period impairment resolving cleanly by midday',
            'Absence of pervasive anhedonia or anticipatory panic about afternoon classes',
          ],
          prompt:
            'Which primary diagnostic formulation best accounts for Ethan’s presentation and guides initial treatment sequencing?',
          options: [
            {
              id: 'a',
              label: 'Atypical Major Depressive Episode with hypersomnia and mood reactivity',
              sublabel: 'Primary mood disorder formulation',
              isCorrect: false,
              rationale:
                'Plausible distractor because atypical MDD features mood reactivity and heavy sleepiness. However, Ethan’s total sleep duration on break is a developmentally normal ~8 hours (not true hypersomnia), and his pervasive mood/energy normalize completely whenever circadian alignment is permitted.',
            },
            {
              id: 'b',
              label: 'Delayed Sleep-Wake Phase Disorder (DSWPD) with secondary sleep-deprivation affective/cognitive mimic',
              sublabel: 'Chronobiological primary driver',
              isCorrect: true,
              rationale:
                'Correct. Normal, restorative sleep and euthymia when sleeping on his preferred 2:15am–10:15am window is the pathognomonic signature of DSWPD. Chronic weekday sleep restriction (<5 hrs) directly mimics MDD irritability and ADHD executive deficits; circadian realignment must come first before diagnosing primary depression or ADHD.',
            },
            {
              id: 'c',
              label: 'Unrecognized Inattentive ADHD unmasked by 10th-grade executive demands',
              sublabel: 'Neurodevelopmental primary driver',
              isCorrect: false,
              rationale:
                'Sleep restriction profoundly impairs prefrontal executive control and sustained attention, creating a classic ADHD phenocopy. While ADHD and DSWPD frequently co-occur (~70%+ circadian delay prevalence in ADHD youth), you cannot validly diagnose primary ADHD until sleep duration and circadian phase are stabilized.',
            },
            {
              id: 'd',
              label: 'Anxiety-driven school refusal reinforced by maternal accommodation',
              sublabel: 'Behavioral avoidance formulation',
              isCorrect: false,
              rationale:
                'Although missing first period looks like school avoidance, Ethan engages well in afternoon classes without somatic panic or anticipatory dread. Treating biological sleep inertia with exposure/contingency pressure alone will escalate family hostility and fail.',
            },
          ],
          takeaway:
            'Always compare weekday versus vacation/unconstrained sleep logs: complete symptom resolution on an unconstrained delayed schedule points decisively to DSWPD rather than primary MDD or school avoidance.',
          reviewPrompt:
            'What single clinical finding most cleanly distinguishes adolescent DSWPD from primary Major Depressive Disorder?',
          reviewAnswer:
            'Consolidated, normal-duration sleep and full mood/executive normalization when permitted to sleep on the teen’s unconstrained delayed schedule (e.g., school breaks).',
        },
        {
          id: 'holistic-1-dialogue',
          type: 'dialogue',
          ageBand: 'adolescent',
          clientLabel: 'Maya, 16 — Honors student with 5-hour weekday sleep debt',
          sessionContext:
            'Maya sleeps 1:30am–6:30am on school nights and sleeps until 12:30pm Saturday and Sunday. Her parents demanded you tell her to wake up at 7:00am on weekends. She enters session visibly guarded.',
          clientQuote:
            '"Saturday is literally the only day all week I don’t feel like a zombie. If you tell my parents to wake me up at 7am on weekends, I’m not coming back here."',
          prompt:
            'Choose the response that preserves therapeutic alliance while intervening accurately on social jetlag.',
          options: [
            {
              id: 'a',
              label:
                '"Standard CBT-I requires a strict 7-day consistent wake time—if we make exceptions on weekends, your circadian rhythm can’t entrain, so we really need to hold the 6:30am boundary together."',
              sublabel: 'Rigid manualized CBT-I adherence',
              isCorrect: false,
              rationale:
                'Clinically accurate in adult textbook CBT-I, but developmentally iatrogenic here: rigid 6:30am weekend mandates in an acutely sleep-deprived teen trigger instant dropout, power struggles, and covert noncompliance.',
            },
            {
              id: 'b',
              label:
                '"Honestly, teens need recovery sleep, so let’s tell your parents to back off and let you sleep until 12:30pm on weekends while we focus on your school stress."',
              sublabel: 'Over-validation / perpetuating social jetlag',
              isCorrect: false,
              rationale:
                'Feels alliance-friendly short-term, but a 6-hour weekend wake shift shifts DLMO 1–2 hours later every Sunday night, guaranteeing chronic Monday/Tuesday biological jetlag and worsening depression.',
            },
            {
              id: 'c',
              label:
                '"I’m not going to team up with your parents to yank you out of bed at 7am—when you’re running a 15-hour sleep debt by Friday, your brain is begging for recovery. The catch is that sleeping until 12:30pm tricks your body clock into thinking you flew to Hawaii, which makes Monday morning brutal. What if we run a two-week experiment: keep Saturday wake time within about 90 minutes of weekdays—maybe 8:30am with bright light—and build in a protected 25-minute afternoon recharge nap so you actually feel human on Monday?"',
              sublabel: 'Autonomy-preserving circadian pragmatism',
              isCorrect: true,
              rationale:
                'Correct. De-escalates reactance immediately, validates real homeostatic sleep debt, explains social jetlag without lecturing, and uses evidence-based adolescent compromise (capping weekend wake drift ≤90 min + strategic early-afternoon short nap) to prevent further phase delay.',
            },
            {
              id: 'd',
              label:
                '"Notice the all-or-nothing thought there—you’re predicting that waking up earlier on Saturday will ruin your entire weekend, when really you’ve never tested it."',
              sublabel: 'Premature cognitive reframing',
              isCorrect: false,
              rationale:
                'Misapplies cognitive restructuring to a real physiological sleep-debt complaint. Reframing genuine neurobiological exhaustion as a "cognitive distortion" invalidates Maya and ruptures trust.',
            },
          ],
          takeaway:
            'In adolescent circadian work, sustainable partial anchoring (≤90-min weekend wake drift + morning light + brief early-afternoon nap if needed) outperforms rigid 7-day rules that drive treatment dropout.',
          reviewPrompt:
            'How do you manage weekend catch-up sleep in a severely sleep-deprived teen without causing dropout or worsening social jetlag?',
          reviewAnswer:
            'Validate sleep debt, cap weekend wake drift to ~60–90 min paired with immediate morning light, and allow a brief (20–30 min) early-afternoon nap rather than a 5-hour morning sleep-in.',
        },
        {
          id: 'holistic-1-match',
          type: 'match',
          ageBand: 'young_adult',
          title: 'Circadian & CBT-I Mechanisms Mapped to Clinical Bottlenecks',
          instruction:
            'Match each common clinical presentation to the precise chronobiological mechanism or evidence-based intervention.',
          pairs: [
            {
              id: 'p1',
              cue: 'Taking 10 mg OTC melatonin at 12:30am after failing to fall asleep',
              target:
                'High-dose sedative misuse risking morning phase-delay spillover; discuss low-dose chronobiotic timing (0.3–0.5 mg, 3–5h pre-DLMO) with prescriber',
            },
            {
              id: 'p2',
              cue: 'Lying awake in bed 2+ hours nightly scrolling and worrying to "at least rest"',
              target:
                'Conditioned bed-wakefulness pairing; apply stimulus control (leave bed for dim, low-arousal activity until sleepy)',
            },
            {
              id: 'p3',
              cue: 'Sleeping 4.5 hrs Mon–Thu and 11 hrs Sat–Sun with severe Monday brain fog',
              target:
                'Social jetlag shifting circadian nadir past Monday wake time; anchor wake time + 20–30 min immediate morning daylight',
            },
            {
              id: 'p4',
              cue: 'Applying aggressive adult Sleep Restriction Therapy (<5.5h TIB) to an exhausted teen',
              target:
                'Risk of mood destabilization and driving accidents; substitute gradual sleep compression (maintaining ≥6.5h TIB)',
            },
          ],
          rationale:
            'Precision in sleep intervention depends on distinguishing Process C phase misalignment (light + chronobiotic timing) from conditioned arousal (stimulus control) and developmentally unsafe homeostatic deprivation.',
          reviewPrompt:
            'Why does taking high-dose (5–10 mg) melatonin after midnight often backfire in Delayed Sleep-Wake Phase Disorder?',
          reviewAnswer:
            'It misses the evening phase-advance window (3–5h pre-DLMO) and elevated morning levels can spill into the phase-delay zone while causing daytime sedation.',
        },
        {
          id: 'holistic-1-sequence',
          type: 'sequence',
          ageBand: 'adolescent',
          title: 'Sequencing Phase-Advance Chronotherapy + Teen CBT-I',
          scenario:
            'Noah, 17, is habitually falling asleep at 2:30am and struggling to wake at 7:00am for school. You are designing a collaborative 4-week circadian advance plan alongside his pediatrician.',
          instruction:
            'Order the clinical steps from first assessment step to final consolidation.',
          orderedSteps: [
            {
              id: 's1',
              text: 'Collect a 2-week weekday-and-weekend sleep diary to map habitual sleep onset, sleep midpoint, and approximate DLMO.',
              hint: 'You cannot set PRC light or chronobiotic timing without knowing current endogenous phase.',
            },
            {
              id: 's2',
              text: 'Establish a realistic, consistent morning wake anchor near Noah’s current feasible rhythm rather than demanding an immediate 10pm bedtime.',
              hint: 'Anchor the wake edge before pulling bedtime earlier.',
            },
            {
              id: 's3',
              text: 'Pair waking immediately with 20–30 minutes of outdoor bright light (or prescriber-cleared 10,000-lux light box) to hit the PRC phase-advance zone.',
              hint: 'Morning melanopsin/ipRGC activation resets the SCN pacemaker.',
            },
            {
              id: 's4',
              text: 'Advance wake time gradually (~15–30 min every few days) while coordinating with the pediatrician on evening dim light and timed low-dose chronobiotic melatonin.',
              hint: 'Gradual shifts prevent hitting the wrong side of the phase-response curve.',
            },
            {
              id: 's5',
              text: 'Layer in stimulus control and a screen-free wind-down buffer once phase alignment brings genuine biological sleepiness to the target bedtime.',
              hint: 'Behavioral insomnia tools work once Process C no longer blocks sleep onset.',
            },
          ],
          rationale:
            'Attempting cognitive wind-down or strict bedtime rules before mapping phase and anchoring morning light pits behavioral strategies against an active SCN alerting signal. Sequencing diary → wake anchor → morning light → gradual advance/prescriber chronobiotic coordination → stimulus control maximizes adherence and neurobiological leverage.',
          reviewPrompt:
            'In what order should you deploy morning light, sleep diary mapping, and bedtime stimulus control for DSWPD?',
          reviewAnswer:
            '1) 2-week sleep diary to estimate phase, 2) consistent wake anchor + immediate morning light, 3) gradual phase advance (+ prescriber-coordinated chronobiotic support), 4) evening stimulus control once sleepiness aligns.',
        },
        {
          id: 'holistic-1-spotter',
          type: 'spotter',
          ageBand: 'child',
          title: 'Spot the Scope & Developmental Sleep Error',
          context:
            'Parent consultation for Leo, age 9, who has 75-minute bedtime latency, nighttime worry, and wakes tired for 3rd grade.',
          instruction:
            'Identify the single segment containing a serious clinical and scope-of-practice error.',
          segments: [
            {
              id: 'seg1',
              speaker: 'Therapist',
              text: '"It makes complete sense that bedtime feels like a battleground right now—when Leo’s mind is racing at 8:30pm, lying in the dark amplifies every worry."',
              isError: false,
              explanation:
                'Strong empathetic validation normalizing bedtime cognitive hyperarousal in school-aged children.',
            },
            {
              id: 'seg2',
              speaker: 'Parent',
              text: '"We’ve been giving him a 5 mg melatonin gummy around 9:30pm when he’s still wide awake, and I end up lying in his bed until 10:30pm just so he finally falls asleep."',
              isError: false,
              explanation:
                'Key clinical data revealing both mistimed high-dose OTC melatonin and parental sleep-onset association.',
            },
            {
              id: 'seg3',
              speaker: 'Therapist',
              text: '"Let’s fix both tonight: cut his melatonin down to 0.5 mg at 5:30pm, and put him on strict sleep restriction—keep him awake until 11pm and wake him at 5:30am so sleep pressure knocks him out fast."',
              isError: true,
              explanation:
                'Double clinical error: (1) A non-prescribing psychologist must NEVER independently prescribe or alter OTC/supplement dosing regimens—especially given documented wide potency variability in pediatric OTC melatonin gummies (Cohen et al., 2023 JAMA)—without pediatrician collaboration; and (2) severe adult-style sleep restriction (6.5h TIB) is developmentally contraindicated in a 9-year-old and provokes severe behavioral dysregulation.',
            },
            {
              id: 'seg4',
              speaker: 'Note',
              text: 'Chart plan: Coordinate via ROI with Leo’s pediatrician to review sleep-onset latency, screen for pediatric OSA/restless legs, and clarify any melatonin use while beginning bedtime fading and gradual parental withdrawal.',
              isError: false,
              explanation:
                'Appropriate scope-respecting multidisciplinary plan paired with evidence-based pediatric behavioral sleep strategies.',
            },
          ],
          correction:
            'Instead of modifying dosing or imposing severe sleep restriction, flag the 5 mg late-night gummy for the pediatrician (noting OTC gummy dose-variability concerns) and use developmentally safe behavioral tools: gentle bedtime fading (temporarily matching bedtime to natural sleep onset, then shifting 15 min earlier every few nights), scheduled daytime "worry time," and gradual parental "camping out" fading.',
          reviewPrompt:
            'Why are severe sleep restriction and psychologist-directed melatonin dosing both contraindicated in a 9-year-old with insomnia?',
          reviewAnswer:
            'Severe sleep restriction destabilizes pediatric mood/behavior (use gentle bedtime fading instead), and OTC melatonin gummies carry wide label-vs-actual dose variability requiring pediatrician oversight.',
        },
      ],
    },

    // =========================================================================
    // UNIT 2: Gut-Brain Axis, Nutritional Psychiatry & Medical Rule-Outs
    // =========================================================================
    {
      id: 'holistic-2',
      trackId: 'holistic',
      unitNumber: 2,
      title: 'Gut-Brain Axis, Nutritional Psychiatry & Medical Rule-Outs',
      subtitle: 'Microbiome-immune signaling, PCP lab triggers & ED-safe clinical framing',
      estimatedMinutes: 15,
      xpReward: 130,
      ageBands: ['child', 'adolescent', 'young_adult'],
      masteryLevel: 'Core Execution',
      exercises: [
        {
          id: 'holistic-2-concept',
          type: 'concept',
          title: 'Gut-Brain Signaling, Nutritional Evidence & ED-Safe Safeguards',
          eyebrow: 'Nutritional Psychiatry & Medical Mimics',
          coreMechanism:
            'The microbiota-gut-brain axis communicates bidirectionally via vagal afferents (~80% of vagal fibers transmit signals from gut to brain), microbial metabolites (short-chain fatty acids like butyrate supporting blood-brain barrier and microglial homeostasis), and systemic immune pathways where chronic low-grade inflammation (IL-6, TNF-α, CRP) shunts tryptophan down the kynurenine pathway away from serotonin synthesis. Adjunctive nutritional interventions improve depressive symptoms in RCTs—yet in youth and young adults, careless food messaging carries high iatrogenic risk for eating disorders and orthorexia.',
          clinicalBullets: [
            'RCT evidence base: The SMILES trial (Jacka et al., 2017) showed a modified Mediterranean dietary intervention yielded 32.3% remission vs. 8.0% in social-support controls (NNT ≈ 4.1); replicated in HELFIMED (Parletta et al., 2019) and AMMEND in young men (Bayes et al., 2022).',
            'Omega-3 nuance: Meta-analyses (Liao et al., 2019; WFSBP/CANMAT Marx et al., 2022) show antidepressant efficacy specifically for EPA-predominant formulations (≥60% EPA, typically ~1–2 g/day EPA) rather than DHA-predominant blends—always discussed collaboratively with the prescriber/PCP.',
            'High-yield PCP medical rule-outs: Serum ferritin (not hemoglobin alone—iron is an essential cofactor for tyrosine hydroxylase in dopamine synthesis), TSH/free T4, Vitamin D, Vitamin B12/folate, and celiac serology (tTG-IgA + total IgA) when GI distress, fatigue, or treatment non-response appear.',
            'NON-NEGOTIABLE ED-SAFE GUARDRAIL: Screen for restrictive history, shape/weight preoccupation, and food insecurity BEFORE discussing nutrition. Frame exclusively as additive, weight-neutral "brain fueling"—never label foods "clean/toxic/inflammatory/bad," never suggest elimination diets without medical/GI indication, and avoid calorie/macro tracking apps.',
          ],
          developmental: {
            child:
              'Ages 6–11: Work through caregivers using Satter’s Division of Responsibility (parents decide what/when/where food is offered; child decides whether and how much to eat). Avoid food policing or labeling snacks as "good/bad"; flag picky eating + fatigue/restless legs to the pediatrician for ferritin screening.',
            adolescent:
              'Ages 12–17: High-risk window for body dissatisfaction and social-media orthorexia. Anchor conversations strictly on steady daytime energy ("skipping lunch crashes blood sugar and mimics anxiety at 4pm") and autonomy, never weight, BMI, or "clean eating."',
            young_adult:
              'Ages 18–26: Assess budget, food insecurity, dining-hall/cooking friction, and occult restrictive patterns masked as "biohacking" or "anti-inflammatory protocols." Emphasize regular meals and low-friction additions (e.g., frozen berries, tinned fish, nuts, Greek yogurt) alongside PCP lab checks.',
          },
          evidenceCitation:
            'Jacka et al. (2017) BMC Medicine (SMILES); Liao et al. (2019) Translational Psychiatry; Marx et al. (2022) World Journal of Biological Psychiatry (WFSBP/CANMAT); Golden et al. (2016) Pediatrics (AAP ED Prevention).',
          clinicalPearl:
            'In youth and young adults, regular, adequate, weight-neutral fueling beats any perfectionistic "anti-inflammatory diet"—and checking ferritin beyond hemoglobin catches one of the most missed biological mimics of fatigue and ADHD.',
        },
        {
          id: 'holistic-2-diff',
          type: 'differential',
          ageBand: 'child',
          vignetteTitle: 'Normal Hemoglobin, Restless Legs & "Stimulant Non-Response"',
          presentation:
            'Priya, 10, diagnosed with ADHD-Combined Type, has had a blunted response to methylphenidate alongside worsening afternoon emotional meltdowns, daytime exhaustion, and bedtime distress where she kicks the sheets and says "it feels like fizzy bugs are crawling inside my calves." She avoids red meat and legumes. Her mother mentions: "The pediatrician ran a CBC last month and her hemoglobin was 12.1, so they said her iron is totally fine."',
          keySignals: [
            'Classic pediatric Restless Legs Syndrome (RLS) sensations ("fizzy bugs in calves" worse at rest/evening)',
            'Normal hemoglobin (12.1 g/dL) rules out overt anemia but does NOT exclude depleted iron stores (low ferritin)',
            'Minimal dietary heme-iron intake paired with blunted dopaminergic stimulant response and fatigue',
            'Iron is a rate-limiting cofactor for tyrosine hydroxylase (dopamine synthesis) in the striatum',
          ],
          prompt:
            'What is the most clinically incisive action for you as Priya’s psychologist?',
          options: [
            {
              id: 'a',
              label:
                'Accept that iron is cleared since hemoglobin is normal, and focus treatment on PMR and cognitive restructuring for bedtime somatic anxiety',
              sublabel: 'Premature psychologizing of a medical mimic',
              isCorrect: false,
              rationale:
                'Classic clinical blind spot. Hemoglobin drops only in late-stage iron depletion; CNS dopamine and RLS pathways suffer much earlier when serum ferritin is low. Treating RLS as somatic anxiety fails to relieve physical distress.',
            },
            {
              id: 'b',
              label:
                'Advise parents to start an over-the-counter pediatric liquid iron supplement nightly and reassess ADHD symptoms in 6 weeks',
              sublabel: 'Non-prescribing scope overstep & safety hazard',
              isCorrect: false,
              rationale:
                'Never direct iron supplementation without confirmed lab deficiency and physician oversight: excess iron carries serious pediatric toxicity risk (accidental iron overdose is a leading cause of pediatric poisoning) and masks GI absorption disorders.',
            },
            {
              id: 'c',
              label:
                'Inform parents that methylphenidate has failed and recommend they ask the prescriber to switch to guanfacine for evening agitation',
              sublabel: 'Premature med-switch recommendation',
              isCorrect: false,
              rationale:
                'Bypassing an unaddressed physiological bottleneck (iron/RLS-driven sleep disruption) leads to unnecessary polypharmacy or premature abandonment of a potentially effective first-line medication.',
            },
            {
              id: 'd',
              label:
                'Obtain ROI and send a targeted consultation note to Priya’s pediatrician flagging pediatric RLS symptoms and requesting serum ferritin/iron studies (noting normal Hgb does not rule out low ferritin)',
              sublabel: 'Medical rule-out & scope-appropriate PCP collaboration',
              isCorrect: true,
              rationale:
                'Correct. Iron deficiency without anemia (especially ferritin <30–50 ng/mL in youth with ADHD/RLS) is a well-documented physiological contributor to restless legs, sleep fragmentation, fatigue, and attenuated stimulant efficacy (Konofal et al., 2004/2008; Cortese et al., 2012). Flagging specific behavioral markers for the pediatrician is high-value, scope-appropriate care.',
            },
          ],
          takeaway:
            'A normal CBC/hemoglobin never excludes iron deficiency without anemia; when youth present with fatigue, ADHD-like executive strain, or restless legs at night, collaboratively prompt the PCP to consider serum ferritin.',
          reviewPrompt:
            'Why does a normal hemoglobin (CBC) fail to rule out iron-related fatigue, RLS, or ADHD symptom amplification?',
          reviewAnswer:
            'Hemoglobin falls only in late-stage anemia; low serum ferritin depletes CNS iron needed for tyrosine hydroxylase (dopamine synthesis) and triggers RLS long before hemoglobin drops.',
        },
        {
          id: 'holistic-2-dialogue',
          type: 'dialogue',
          ageBand: 'young_adult',
          clientLabel: 'Sofia, 21 — Senior with GAD and history of subclinical orthorexia at age 17',
          sessionContext:
            'Sofia has moderate GAD and recently fell down a wellness-podcast rabbit hole. Her intake noted a 1-year period of rigid calorie/clean-food rules in high school that resolved without hospitalization.',
          clientQuote:
            '"I listened to this neuroscientist’s podcast saying gluten, sugar, and seed oils inflame the brain and cause anxiety. If I just cut all of those out strictly starting Monday, maybe I can fix my brain naturally without needing therapy or meds."',
          prompt:
            'Choose the response that respects nutritional science while protecting Sofia from reactivating restrictive/orthorexic pathology.',
          options: [
            {
              id: 'a',
              label:
                '"There is real research on gut-brain inflammation—let’s test a 30-day strict gluten-free, sugar-free elimination trial and track your GAD-7 weekly to see if it helps."',
              sublabel: 'Iatrogenic orthorexia trigger',
              isCorrect: false,
              rationale:
                'High-risk error. Unindicated elimination diets in a client with a history of restriction frequently precipitate full-blown anorexia nervosa or orthorexia, and removing gluten prior to celiac testing invalidates serology.',
            },
            {
              id: 'b',
              label:
                '"I hear how exhausting anxiety feels and how much you want something concrete you can control in your own body. The tricky part is that while steady nourishment genuinely supports mood, rigid elimination rules often backfire—especially with your high-school history—by spiking cortisol, obsession, and blood-sugar crashes that actually amplify anxiety. Before cutting anything out, can we check in on whether that older perfectionistic rule-making part is grabbing the wheel right now?"',
              sublabel: 'ED-safe validation + functional assessment of restriction',
              isCorrect: true,
              rationale:
                'Correct. Validates agency without dismissing brain-nutrition links, clearly explains the physiological and psychological mechanism by which rigid restriction worsens anxiety, and gently surfaces her prior restrictive/orthorexic vulnerability.',
            },
            {
              id: 'c',
              label:
                '"Those wellness podcasts are total pseudoscience—food has nothing to do with clinical anxiety, so let’s stay focused on cognitive exposure."',
              sublabel: 'Dismissive invalidation & scientific overcorrection',
              isCorrect: false,
              rationale:
                'Dismisses legitimate nutritional psychiatry evidence (making the clinician seem uninformed to a savvy young adult) and fails to explore the emotional pull of bodily control beneath her statement.',
            },
            {
              id: 'd',
              label:
                '"Let’s not cut anything out yet—instead, log every meal and snack in a nutrition-tracking app for two weeks so we can review your micronutrients objectively."',
              sublabel: 'Covert tracking trigger',
              isCorrect: false,
              rationale:
                'Food- and macro-tracking apps are strongly associated with eating disorder symptom escalation in vulnerable young adults (Simpson & Mazzeo, 2017) and transform nourishment into compulsive surveillance.',
            },
          ],
          takeaway:
            'In clients with any restrictive history, "anti-inflammatory" or "clean eating" protocols often function as socially sanctioned orthorexia; always pivot from exclusion rules to adequate, predictable, weight-neutral fueling.',
          reviewPrompt:
            'Why are strict "anti-inflammatory elimination diets" and food-tracking apps high-risk in anxious young adults?',
          reviewAnswer:
            'They frequently reactivate restrictive/orthorexic loops, elevate cortisol and food-related threat monitoring, and risk triggering full eating disorders under the guise of wellness.',
        },
        {
          id: 'holistic-2-match',
          type: 'match',
          ageBand: 'young_adult',
          title: 'Matching Somatic Red Flags to Focused PCP Medical Rule-Outs',
          instruction:
            'Pair each clinical presentation with the specific lab/medical rule-out to highlight in a collaborative PCP consultation note.',
          pairs: [
            {
              id: 'm1',
              cue: 'Cold intolerance, constipation, bradycardia/fatigue, weight gain, and SSRI non-response',
              target: 'Thyroid panel (TSH, reflex free T4) to rule out hypothyroidism',
            },
            {
              id: 'm2',
              cue: 'Long-term strict vegan student with exhaustion, brain fog, and mild distal tingling',
              target: 'Vitamin B12 (and methylmalonic acid / folate) to rule out B12 deficiency',
            },
            {
              id: 'm3',
              cue: 'Chronic post-meal bloating, iron deficiency, fatigue, and unexplained irritability',
              target: 'Celiac serology (tTG-IgA + total IgA) BEFORE any trial of removing gluten',
            },
            {
              id: 'm4',
              cue: 'Menstruating 17-year-old with heavy fatigue, hair shedding, restless legs, and normal Hgb',
              target: 'Serum ferritin and iron panel (TSAT) to assess iron deficiency without anemia',
            },
          ],
          rationale:
            'Psychologists do not order labs, yet knowing which somatic clusters map to specific medical rule-outs enables crisp, respected PCP communication—and prevents critical mistakes like eliminating gluten before celiac serology.',
          reviewPrompt:
            'Why must a clinician caution a client against removing gluten before their PCP runs celiac serology?',
          reviewAnswer:
            'Celiac antibody tests (tTG-IgA) require active dietary gluten exposure to detect the autoimmune response; removing gluten first causes false-negative results.',
        },
        {
          id: 'holistic-2-sequence',
          type: 'sequence',
          ageBand: 'adolescent',
          title: 'Conducting an ED-Safe Nutritional & Medical Rule-Out Inquiry',
          scenario:
            'You are completing an intake with 16-year-old Jasmine, who reports severe afternoon mood crashes, anxiety, and concentration drops at school.',
          instruction:
            'Arrange the clinical steps in the safest, highest-yield order.',
          orderedSteps: [
            {
              id: 'seq1',
              text: 'Screen gently for eating-disorder history, weight/shape preoccupation, sensory food avoidance (ARFID), and household food insecurity before exploring intake.',
              hint: 'Safety and structural context must precede any dietary conversation.',
            },
            {
              id: 'seq2',
              text: 'Explore daytime fueling regularity (e.g., skipping breakfast/lunch, erratic blood-sugar dips, caffeine replacing meals) using neutral, weight-agnostic curiosity.',
              hint: 'Under-fueling and glycemic swings are often the biggest immediate mood driver in teens.',
            },
            {
              id: 'seq3',
              text: 'Review systemic red flags (fatigue, menstrual irregularity, GI pain, cold intolerance, restless legs) and request ROI for a focused medical rule-out note to her pediatrician.',
              hint: 'Clear biological bottlenecks collaboratively with primary care.',
            },
            {
              id: 'seq4',
              text: 'Co-design one low-friction, additive nourishment experiment (e.g., adding a portable protein + complex-carb afternoon snack) without labeling foods "good" or "bad."',
              hint: 'Additive, autonomy-preserving micro-changes avoid restriction and shame.',
            },
          ],
          rationale:
            'Skipping ED and food-insecurity screening risks causing direct harm or socioeconomic alienation. Checking fueling regularity and systemic rule-outs first ensures any behavioral step is safe, feasible, and physiologically targeted.',
          reviewPrompt:
            'What must ALWAYS precede nutritional psychoeducation with an adolescent or young adult?',
          reviewAnswer:
            'Screening for eating-disorder history/weight preoccupation, ARFID/sensory barriers, and food insecurity—followed by strictly weight-neutral, additive framing.',
        },
        {
          id: 'holistic-2-spotter',
          type: 'spotter',
          ageBand: 'adolescent',
          title: 'Spot the Iatrogenic Food-Moralizing Error',
          context:
            'Family session with 14-year-old Jordan (irritability, low mood, recent peer weight teasing) and his mother.',
          instruction:
            'Identify the single segment where the clinician introduces an eating-disorder-unsafe, shaming intervention.',
          segments: [
            {
              id: 's1',
              speaker: 'Therapist',
              text: '"Brains use about 20% of the body’s energy, so when anyone goes six hours without eating, stress hormones rise and mood gets way more brittle."',
              isError: false,
              explanation:
                'Accurate, weight-neutral physiological psychoeducation that normalizes fueling needs.',
            },
            {
              id: 's2',
              speaker: 'Parent',
              text: '"He skips school lunch because the cafeteria is loud, then comes home starving at 3:30pm and grabs chips and soda before snapping at everyone."',
              isError: false,
              explanation:
                'Reveals sensory/environmental barriers to lunch and genuine post-school caloric depletion.',
            },
            {
              id: 's3',
              speaker: 'Therapist',
              text: '"Chips and sugary drinks are inflammatory junk that hijack teen neurotransmitters—let’s put a chart on the fridge tracking ‘clean brain foods’ versus ‘mood-wrecking foods’ so Mom can check in on his choices each evening."',
              isError: true,
              explanation:
                'Major ED-unsafe error. Moralizing food ("inflammatory junk," "clean vs. mood-wrecking") and instituting parental food-policing charts—especially in a teen exposed to weight teasing—triggers shame, secretive eating, family conflict, and disordered eating.',
            },
            {
              id: 's4',
              speaker: 'Client',
              text: '"Forget it. I’m just not going to eat after school then."',
              isError: false,
              explanation:
                'Immediate clinical indicator of shame-driven restrictive backlash triggered by the therapist’s error.',
            },
          ],
          correction:
            'Address the root bottleneck (sensory overwhelm in the cafeteria → problem-solve a quieter lunch spot or portable lunch he enjoys) and use additive, non-moralizing framing ("Chips give fast energy, and pairing them with something steady like cheese, peanut butter, or a smoothie helps your brain stay calm until dinner—what sounds actually good to keep stocked?").',
          reviewPrompt:
            'Why are "clean vs. inflammatory food" charts and parental food-monitoring counterproductive in adolescent mood treatment?',
          reviewAnswer:
            'Moralizing food and policing teen intake directly fuel shame, secrecy, restriction/binge cycles, and eating-disorder vulnerability; use additive, weight-neutral fueling focused on access and autonomy.',
        },
      ],
    },

    // =========================================================================
    // UNIT 3: Movement, Autonomic Regulation & Somatic Foundations
    // =========================================================================
    {
      id: 'holistic-3',
      trackId: 'holistic',
      unitNumber: 3,
      title: 'Movement, Autonomic Regulation & Somatic Foundations',
      subtitle: 'Exercise psychiatry, vagal braking, physiological sigh & interoceptive safety',
      estimatedMinutes: 15,
      xpReward: 130,
      ageBands: ['child', 'adolescent', 'young_adult'],
      masteryLevel: 'Developmental Nuance',
      exercises: [
        {
          id: 'holistic-3-concept',
          type: 'concept',
          title: 'Exercise Effect Sizes, Vagal Braking & Interoceptive Discrimination',
          eyebrow: 'Movement & Autonomic Physiology',
          coreMechanism:
            'Movement acts as a multi-system neurobiological intervention—upregulating BDNF, modulating endocannabinoid (anandamide) and monoamine tone, dampening systemic cytokines, and repairing blunted reward-prediction error in depression. In parallel, bottom-up autonomic tools harness Respiratory Sinus Arrhythmia (RSA): inhalation withdraws vagal tone (heart rate rises), while slow extended exhalation engages parasympathetic vagal braking via the nucleus ambiguus. Crucially, clinicians must distinguish adaptive interoceptive awareness (curious bodily literacy) from panic- or trauma-driven somatic hypervigilance.',
          clinicalBullets: [
            'Noetel et al. (2024, BMJ) network meta-analysis (218 RCTs, n = 14,170): Walking/jogging (Hedges’ g ≈ -0.62), yoga (g ≈ -0.55), and strength training (g ≈ -0.49) produced large, clinically meaningful reductions in depression comparable to CBT and SSRIs, with stronger effects at higher intensity—yet autonomy and low entry friction determine real-world uptake.',
            'Physiological sigh (Balban et al., 2023, Cell Reports Medicine): Two sequential nasal inhales (reinflating collapsed alveoli to maximize CO2 offloading) followed by one long slow oral exhale produced faster acute mood improvement and lower respiratory rate than mindfulness meditation.',
            'Interoception vs. hypervigilance: In panic disorder or trauma, rigid eyes-closed breath-holding (e.g., 4-7-8) can spike CO2 sensitivity/suffocation alarms or trigger dissociation. Offer eyes-open, choice-based exteroceptive orienting and gentle rhythmic movement first.',
            'Compulsive-exercise safeguard: Always screen for exercise used for weight/shape control, guilt on rest days, or Relative Energy Deficiency in Sport (RED-S) before encouraging higher-intensity training.',
          ],
          developmental: {
            child:
              'Ages 6–11: Embed movement and extended exhales into play—animal walks, wall pushes (proprioceptive heavy work), pinwheel/bubble blowing ("smell the warm cookies, cool them down slowly")—before expecting verbal emotion regulation.',
            adolescent:
              'Ages 12–17: Decouple movement from athletic perfectionism, PE humiliation, or body modification. Frame as a "nervous-system state shift" (e.g., 10-minute walk with headphones or shooting hoops) measured by pre/post mood shift, never calories or pace.',
            young_adult:
              'Ages 18–26: Leverage autonomy, social connection (walking groups, rec climbing, intramural play), and HRV-informed pacing. In high-achieving/ED-vulnerable students, explicitly protect rest days and non-tracked joyful movement.',
          },
          evidenceCitation:
            'Noetel et al. (2024) BMJ; Balban et al. (2023) Cell Reports Medicine; Lehrer & Gevirtz (2014) Frontiers in Psychology (HRV biofeedback); Khalsa et al. (2018) Biological Psychiatry: CNNI; Treleaven (2018) Trauma-Sensitive Mindfulness.',
          clinicalPearl:
            'The highest-intensity workout in a meta-analysis has zero effect size if a depleted client never starts—or if it fuels compulsive self-punishment; titrate movement for sustainability and state shift, and keep somatic work eyes-open and choice-based when panic or trauma is present.',
        },
        {
          id: 'holistic-3-diff',
          type: 'differential',
          ageBand: 'young_adult',
          vignetteTitle: 'Air Hunger, Smartwatch Checking & Breathwork Backfire',
          presentation:
            'Marcus, 20, has panic disorder with agoraphobia and mild childhood asthma (well-controlled, normal spirometry). When you guide him through eyes-closed 4-7-8 breathing to lower anxiety, he abruptly grips the chair arms, gasps "I can’t get enough air—my heart is pounding even louder when I close my eyes," and furiously taps his Apple Watch ECG and pulse-oximeter (SpO2 reads 99%, HR 104 bpm).',
          keySignals: [
            '7-second breath-hold elevates CO2 tension, triggering hypersensitive suffocation-alarm circuitry in panic disorder',
            'Eyes-closed inward attention amplifies heartbeat perception into catastrophic interoceptive hypervigilance',
            'SpO2 99% with no wheezing or stridor rules out acute hypoxic asthma exacerbation in the moment',
            'Compulsive Apple Watch checking acts as a panic-maintaining safety behavior',
          ],
          prompt:
            'What is the most accurate real-time clinical formulation and immediate pivot?',
          options: [
            {
              id: 'a',
              label:
                'Panic-driven somatic hypervigilance triggered by breath-holding and inward scanning; immediately pivot to eyes-open exteroceptive orienting/gentle standing movement, drop breath-holds, and later target smartwatch checking and air-hunger fear via structured interoceptive exposure',
              sublabel: 'Interoceptive discrimination + panic formulation',
              isCorrect: true,
              rationale:
                'Correct. Recognizes the exact neurobiological misfire: CO2 sensitivity during 7-sec breath-holds + inward hyper-focus + safety checking. Shifting to eyes-open external grounding stabilizes him immediately, while later interoceptive exposure (Craske) builds inhibitory learning around benign respiratory sensations.',
            },
            {
              id: 'b',
              label:
                'True asthma bronchospasm provoked by deep inhalation; permanently exclude all breathing and somatic interventions from Marcus’s treatment plan',
              sublabel: 'Over-medicalizing & over-avoidance',
              isCorrect: false,
              rationale:
                'While clinicians should always verify rescue-inhaler access in asthmatic clients, SpO2 99% without wheezing paired with classic panic checking signals panic-driven air hunger. Permanently avoiding all somatic cues reinforces agoraphobic fear of bodily sensation.',
            },
            {
              id: 'c',
              label:
                'Insufficient vagal braking; instruct Marcus to keep his eyes closed and extend the breath-hold to 8 seconds until his heart rate drops below 80 on his watch',
              sublabel: 'Escalating CO2 panic + reinforcing safety monitoring',
              isCorrect: false,
              rationale:
                'Doubly iatrogenic: longer breath-holds amplify CO2-driven panic alarms, and using the smartwatch to chase a target heart rate reinforces compulsive physiological control.',
            },
            {
              id: 'd',
              label:
                'Unprocessed somatic trauma requiring a 15-minute eyes-closed body scan to stay with the chest sensation until catharsis occurs',
              sublabel: 'Flooding beyond window of tolerance',
              isCorrect: false,
              rationale:
                'Forcing prolonged inward scanning during acute panic escalation without collaborative exposure rationale floods the client and damages alliance.',
            },
          ],
          takeaway:
            'In panic-prone clients, breath-holding protocols (like 4-7-8) and smartwatch HR checking often backfire into somatic hypervigilance; use breath-hold-free pacing or eyes-open grounding acutely, and address bodily fear directly via structured interoceptive exposure.',
          reviewPrompt:
            'Why does 4-7-8 breathing frequently backfire in clients with panic disorder?',
          reviewAnswer:
            'The prolonged 7-second breath-hold elevates CO2 and activates panic-linked suffocation-alarm sensitivity, while eyes-closed inward monitoring fuels catastrophic somatic hypervigilance.',
        },
        {
          id: 'holistic-3-dialogue',
          type: 'dialogue',
          ageBand: 'adolescent',
          clientLabel: 'Devon, 15 — Depressed teen with history of punitive workouts',
          sessionContext:
            'Devon dropped JV soccer four months ago as anhedonia deepened. Intake also revealed episodes of exercising until nauseous when feeling "disgusting" about his body.',
          clientQuote:
            '"Everyone tells me to just hit the gym and I won’t be depressed. Last time I tried that I worked out for two hours until I threw up and still hated myself."',
          prompt:
            'Select the therapist response that leverages movement psychiatry safely without reactivating compulsive or self-punishing exercise.',
          options: [
            {
              id: 'a',
              label:
                '"Actually, the latest 2024 BMJ meta-analysis shows vigorous exercise has the biggest antidepressant effect—so maybe the issue was just lacking a structured 45-minute HIIT program 4 days a week."',
              sublabel: 'Blindly applying population meta-analysis data',
              isCorrect: false,
              rationale:
                'Misapplies group-level dose-response findings to an individual with punitive/compulsive exercise vulnerability. Prescribing high-intensity regimens here directly triggers shame, injury, or disordered exercise.',
            },
            {
              id: 'b',
              label:
                '"Let’s take exercise completely off the table forever so we don’t risk triggering that perfectionism."',
              sublabel: 'Over-avoidance of a core behavioral lever',
              isCorrect: false,
              rationale:
                'All-or-nothing avoidance deprives Devon of a major antidepressant and social-reconnection pathway instead of helping him build a healthy, non-compulsive relationship with his body.',
            },
            {
              id: 'c',
              label:
                '"No wonder you never want to hear the word ‘gym’ again—turning exercise into self-punishment floods your body with stress hormones and leaves you feeling worse, not better. If we ever touch movement in here, it has zero to do with calories, body shape, or proving grit. What would a purely non-punishing, 7-minute nervous-system reset look like—like walking the dog with your playlist—just to test if your energy shifts even 10%?"',
              sublabel: 'Compulsive-exercise safeguard + behavioral activation micro-dose',
              isCorrect: true,
              rationale:
                'Correct. Explicitly dismantles punitive/body-modification exercise framing, validates his aversive experience, screens implicitly for compulsive patterns, and re-anchors movement as a tiny, autonomous, mood-focused experiment.',
            },
            {
              id: 'd',
              label:
                '"Let’s keep it moderate—aim for 10,000 steps a day on your phone tracker and log your streak so we can celebrate your consistency next week."',
              sublabel: 'Gamified metric trap',
              isCorrect: false,
              rationale:
                'Numeric step targets and unbroken streak tracking readily morph into rigid, guilt-driven compulsive exercise in perfectionistic youth.',
            },
          ],
          takeaway:
            'When a youth’s history links exercise with self-punishment or body hatred, divorce movement completely from metrics, streaks, and aesthetics—start with brief, autonomous, mood-rated movement experiments.',
          reviewPrompt:
            'How should a clinician adapt movement interventions for a teen with a history of punitive or compulsive workouts?',
          reviewAnswer:
            'Eliminate calorie/step/streak tracking and body-shape framing, explicitly protect rest days, and start with brief, autonomous movement rated strictly by subjective energy or mood shift.',
        },
        {
          id: 'holistic-3-match',
          type: 'match',
          ageBand: 'child',
          title: 'Matching Autonomic States to Developmental Somatic Tools',
          instruction:
            'Pair each nervous-system presentation with the best-matched bottom-up somatic regulation tool.',
          pairs: [
            {
              id: 's1',
              cue: '8-year-old in acute sympathetic fight-or-flight meltdown (yelling, pacing)',
              target:
                'Co-regulated rhythmic heavy work (wall pushes) + playful extended exhale ("blow the hot soup cool") before talking',
            },
            {
              id: 's2',
              cue: '16-year-old hit by an acute pre-presentation sympathetic panic spike',
              target:
                '2–3 cycles of physiological sigh (double nasal inhale + slow extended oral exhale) for rapid vagal braking',
            },
            {
              id: 's3',
              cue: '22-year-old dropping into trauma-linked hypoarousal, numbness, and fogginess',
              target:
                'Eyes-open sensory orienting to the room + gentle bilateral standing/walking rather than still meditation',
            },
            {
              id: 's4',
              cue: '19-year-old with severe depressive inertia unable to start a workout routine',
              target:
                'Minimum-viable 5-minute outdoor morning walk paired with behavioral activation (zero performance metrics)',
            },
          ],
          rationale:
            'Somatic interventions are state-dependent, not one-size-fits-all: hyperarousal benefits from rapid vagal braking and rhythmic discharge, hypoarousal requires gentle mobilizing/orienting cues, and severe inertia requires tiny activation friction.',
          reviewPrompt:
            'Why is still, eyes-closed meditation often poorly matched to trauma-linked hypoarousal/freeze?',
          reviewAnswer:
            'Immobility and inward focus can deepen dorsal shutdown or dissociation; eyes-open external orienting and gentle rhythmic movement safely restore arousal into the window of tolerance.',
        },
        {
          id: 'holistic-3-sequence',
          type: 'sequence',
          ageBand: 'young_adult',
          title: 'Titrating Movement Psychiatry in Severe Depressive Inertia',
          scenario:
            'Aisha, 21, has moderate-to-severe MDD (PHQ-9 = 17), sits in her dorm most of the day, and feels ashamed that she quit her university intramural track team.',
          instruction:
            'Order the clinical steps to build sustainable movement activation.',
          orderedSteps: [
            {
              id: 'mseq1',
              text: 'Screen for medical fatigue mimics, energy-availability deficits (RED-S), and compulsive/compensatory exercise beliefs before introducing movement.',
              hint: 'Clear physiological and ED-safety prerequisites first.',
            },
            {
              id: 'mseq2',
              text: 'Co-design an autonomy-driven "floor" dose (e.g., 5–10 minutes of walking outside right after brushing teeth) anchored to an existing daily cue.',
              hint: 'Shrink activation friction below the threshold of depressive inertia.',
            },
            {
              id: 'mseq3',
              text: 'Evaluate impact via subjective state shift (pre- vs. 15-minute post-movement mood/energy 0–10 rating) rather than pace, calories, or streak counts.',
              hint: 'Highlight immediate experiential reinforcement to repair reward-prediction error.',
            },
            {
              id: 'mseq4',
              text: 'Gradually titrate duration, enjoyable intensity, or social connection (e.g., walking with a friend or group yoga) only after the baseline habit feels stable.',
              hint: 'Scale dose-response benefits only on top of reliable adherence.',
            },
          ],
          rationale:
            'Depressed young adults frequently experience anhedonic forecasting ("I’ll feel just as awful after moving"). Starting with a tiny cue-anchored dose and measuring pre/post subjective state shift provides direct experiential evidence that rebuilds behavioral momentum.',
          reviewPrompt:
            'What outcome metric should clients track during early movement activation for depression—and why?',
          reviewAnswer:
            'Pre- vs. 15-minute post-movement subjective mood/energy ratings (not weight, pace, or calories), which directly counter anhedonic forecasting and avoid compulsive-tracking traps.',
        },
        {
          id: 'holistic-3-spotter',
          type: 'spotter',
          ageBand: 'adolescent',
          title: 'Spot the Trauma-Uninformed Interoceptive Error',
          context:
            'Individual session with 17-year-old Elena, who has complex relational trauma, chronic hypervigilance, and occasional derealization.',
          instruction:
            'Identify the segment that breaches trauma-sensitive somatic practice.',
          segments: [
            {
              id: 't1',
              speaker: 'Therapist',
              text: '"Sometimes our nervous system stays on high alert even when we’re physically safe in the room. Want to test a brief grounding option together and see how it lands?"',
              isError: false,
              explanation:
                'Collaborative, consent-based introduction that frames somatic work as an experiment.',
            },
            {
              id: 't2',
              speaker: 'Client',
              text: '"Okay, maybe—though honestly, whenever I sit super still and close my eyes I start feeling floaty and freaked out."',
              isError: false,
              explanation:
                'Crucial client safety cue signaling that eyes-closed immobility triggers dissociative/threat escalation.',
            },
            {
              id: 't3',
              speaker: 'Therapist',
              text: '"That floaty feeling is just your nervous system resisting relaxation. Go ahead and close your eyes, place both hands on your stomach, and stay completely still through a 10-minute body scan until your body learns to settle."',
              isError: true,
              explanation:
                'Serious trauma-uninformed error. Overriding an explicit dissociative warning by insisting on eyes-closed immobility and prolonged inward scanning pushes Elena out of her window of tolerance into derealization or tonic freeze (Treleaven, 2018).',
            },
            {
              id: 't4',
              speaker: 'Note',
              text: 'Client becomes mute, gaze fixes on the carpet, and she reports afterward she "lost track of the last five minutes."',
              isError: false,
              explanation:
                'Clear dissociative freeze response precipitated by ignoring client somatic boundaries.',
            },
          ],
          correction:
            'Honor Elena’s cue immediately: keep eyes open, offer choice over posture (sitting, standing, holding a cool mug), anchor attention externally (naming 3 textures or colors in the room, feeling feet pressing into the floor), and keep any somatic check-in brief (30–60 seconds) with an explicit opt-out signal.',
          reviewPrompt:
            'How should you modify mindfulness or somatic grounding when a trauma-exposed teen reports feeling "floaty" with eyes closed?',
          reviewAnswer:
            'Keep eyes open, anchor to external/exteroceptive cues or gentle movement rather than still internal body scans, offer explicit choice, and titrate duration to 30–60 seconds.',
        },
      ],
    },

    // =========================================================================
    // UNIT 4: Digital Ecology, Stress Physiology & Integrated Formulation
    // =========================================================================
    {
      id: 'holistic-4',
      trackId: 'holistic',
      unitNumber: 4,
      title: 'Digital Ecology, Stress Physiology & Integrated Formulation',
      subtitle: 'Functional digital assessment, family tech alliances, allostatic load & micro-habits',
      estimatedMinutes: 16,
      xpReward: 140,
      ageBands: ['child', 'adolescent', 'young_adult'],
      masteryLevel: 'Expert Synthesis',
      exercises: [
        {
          id: 'holistic-4-concept',
          type: 'concept',
          title: 'Beyond Screen-Time Hours: Digital Function, Allostatic Load & Micro-Habits',
          eyebrow: 'Integrated Biopsychosocial Synthesis',
          coreMechanism:
            'Contemporary developmental science (Odgers & Jensen, 2020; Orben & Przybylski, 2019; APA 2023 Health Advisory) demonstrates that total daily "screen hours" is a crude, clinically weak predictor of youth psychopathology. Harm is driven by specific functional mechanisms: (1) displacement of sleep, morning light, and movement, (2) algorithmic upward appearance/social comparison, (3) nocturnal FOMO/cybervictimization, and (4) variable-ratio attention fragmentation—whereas active, reciprocal digital communities can provide critical belonging for neurodivergent, LGBTQ+, or rural youth. Meanwhile, chronic allostatic load (McEwen) flattens diurnal cortisol slopes and depletes prefrontal bandwidth, meaning overwhelmed youth fail multi-domain "wellness overhauls" not from lack of willpower, but from biological overload.',
          clinicalBullets: [
            'Functional digital triage: Assess WHAT the youth is doing (active creation/connection vs. passive appearance-algorithm scrolling), WHEN (displacing the last 60 min pre-sleep or overnight), and HOW they feel 15 minutes afterward.',
            'Collaborative tech agreements beat coercive surveillance: Secret spyware and abrupt phone confiscation frequently escalate covert workarounds and rupture parent-teen trust; co-designed, family-wide sleep-protective boundaries (including parent modeling) yield durable adherence.',
            'Revenge bedtime procrastination: Late-night doomscrolling often functions as the youth’s only unmonitored, guilt-free decompression window after high-pressure days—removing the phone without building a daytime/early-evening recovery buffer fails.',
            'Allostatic micro-habit architecture: Under high stress, target ONE high-leverage upstream physiological lever (most commonly wake-anchor/sleep protection or daytime fueling) via environmental friction rather than willpower.',
          ],
          developmental: {
            child:
              'Ages 6–11: Focus on predictable environmental defaults (no devices in bedrooms overnight, co-viewing/co-playing, concrete transition timers) and protecting unstructured physical play and face-to-face co-regulation.',
            adolescent:
              'Ages 12–17: Pair transparent collaborative family agreements with media-literacy curiosity about algorithmic feeds (e.g., how autoplay and appearance feeds monetize insecurity) while protecting genuine peer connection.',
            young_adult:
              'Ages 18–26: Build self-directed environmental friction (grayscale mode, phone charging across the room, deleting highest-friction apps from home screen, analog alarm clock) paired with intentional offline social/recovery anchors.',
          },
          evidenceCitation:
            'APA (2023) Health Advisory on Social Media Use in Adolescence; Odgers & Jensen (2020) JCPP; Orben & Przybylski (2019) Nature Human Behaviour; McEwen (2017) Chronic Stress (allostatic load); Wood & Rünger (2016) Annual Review of Psychology (habit psychology).',
          clinicalPearl:
            'Never prescribe a 6-part lifestyle overhaul to a youth carrying high allostatic load—audit function over raw screen hours, protect genuine digital community, and install ONE low-friction upstream physiological anchor at a time.',
        },
        {
          id: 'holistic-4-diff',
          type: 'differential',
          ageBand: 'adolescent',
          vignetteTitle: '3.5 Hours of Screens: Protective Community vs. Algorithmic Comparison',
          presentation:
            'Sam, 14, autistic with co-occurring GAD, spends 3.5 hours daily across digital art, a small moderated Discord server of neurodivergent teen artists, and 45 minutes of pre-dinner TikTok. Parents read a viral article urging a strict 30-minute daily screen cap and want you to enforce it. Functional assessment reveals: Sam sleeps 9 solid hours nightly (phone charges in the hallway at 9:30pm), swims 4x/week, maintains B+/A- grades, and feels deeply understood on Discord—yet consistently emerges from TikTok anxious, tearful, and comparing his art and appearance.',
          keySignals: [
            'Zero displacement of sleep (9 hrs, hallway charging), movement (swim 4x/wk), or academic functioning',
            'Discord and digital art serve as Sam’s primary source of reciprocal peer belonging and neurodivergent affirmation',
            'Clear functional split: passive algorithmic TikTok feed reliably triggers upward comparison and acute anxiety',
            'Blanket duration cap risks severing Sam’s main social protective factor',
          ],
          prompt:
            'Which clinical formulation and family recommendation best reflects nuanced, evidence-based digital assessment?',
          options: [
            {
              id: 'a',
              label:
                'Support the parents’ 30-minute daily screen cap because 3.5 hours exceeds general screen-time guidelines and feeds social avoidance',
              sublabel: 'Duration-only reductionism',
              isCorrect: false,
              rationale:
                'Treating all pixels identically destroys a neurodivergent teen’s primary friendship network and creative regulation outlet, frequently spiking isolation, depressive symptoms, and family warfare.',
            },
            {
              id: 'b',
              label:
                'Differentiate protective digital use (Discord community & art creation) from the specific high-friction trigger (passive TikTok comparison); advise parents against a blanket 30-minute cap and collaborate with Sam on pruning/limiting the comparison feed',
              sublabel: 'Function-based digital formulation',
              isCorrect: true,
              rationale:
                'Correct. Applies APA (2023) and Odgers & Jensen (2020) precision: total duration is benign when sleep, movement, and grades are intact, and neurodivergent youth gain vital protective belonging in niche online communities. Target the specific maladaptive mechanism (algorithmic upward comparison) without torching protective connection.',
            },
            {
              id: 'c',
              label:
                'Reassure parents that screens are completely harmless for Sam since his sleep and swim routine are intact, and make no digital adjustments',
              sublabel: 'Under-targeting an active comparison trigger',
              isCorrect: false,
              rationale:
                'Misses clear functional assessment data showing that 45 minutes of pre-dinner TikTok reliably produces acute comparison anxiety and distress.',
            },
            {
              id: 'd',
              label:
                'Diagnose Problematic Internet Use based on daily hours and refer Sam to an inpatient/intensive digital detox program',
              sublabel: 'Pathologizing non-impaired usage',
              isCorrect: false,
              rationale:
                'Diagnostic criteria for behavioral digital impairment require loss of control and functional interference across sleep, school, or relationships—none of which are present in Sam’s overall profile.',
            },
          ],
          takeaway:
            'Assess digital ecology by function and displacement, never raw hours alone: protect sleep and active belonging while surgically targeting passive comparison and nocturnal disruption.',
          reviewPrompt:
            'What three functional questions should replace "How many hours of screen time?" during youth assessment?',
          reviewAnswer:
            '1) What is it displacing (sleep, light, movement, offline connection)? 2) Active connection/creation vs. passive algorithmic comparison? 3) How does the youth feel 15 minutes after stopping?',
        },
        {
          id: 'holistic-4-dialogue',
          type: 'dialogue',
          ageBand: 'adolescent',
          clientLabel: 'Lucas, 15 & Father — Escalating phone surveillance battle',
          sessionContext:
            'Lucas’s grades slipped amid 2:30am gaming/scrolling. Dad installed covert monitoring software and began confiscating Lucas’s phone mid-text at 9pm. Lucas bought a hidden secondhand phone and now stays up until 3am in secret.',
          clientQuote:
            '"He treats me like a criminal. Taking my phone doesn’t make me sleep—it just makes me hate him and figure out a workaround."',
          prompt:
            'Choose the joint-session intervention that breaks the coercive tech escalation cycle while protecting Lucas’s sleep.',
          options: [
            {
              id: 'a',
              label:
                '"Dad, since Lucas worked around the phone limit, you’ll need to shut off the home Wi-Fi router at 9pm and do nightly bedroom checks until he proves he can be trusted."',
              sublabel: 'Escalating coercive control',
              isCorrect: false,
              rationale:
                'Doubles down on an already-failed surveillance arms race, permanently alienates Lucas from therapy, and reinforces covert secrecy rather than internalized self-regulation.',
            },
            {
              id: 'b',
              label:
                '"Dad, Lucas is 15 and needs full ownership of his choices—let’s remove all nighttime phone limits completely so he learns from natural consequences."',
              sublabel: 'Abandoning developmental scaffolding',
              isCorrect: false,
              rationale:
                'Adolescent prefrontal inhibitory networks are still maturing against billion-dollar variable-ratio engagement algorithms; leaving a sleep-deprived 15-year-old with zero scaffolding invalidates Dad’s legitimate concern and worsens circadian drift.',
            },
            {
              id: 'c',
              label:
                '"Lucas, let me walk you through the neuroscience of intermittent dopamine reinforcement so you can see why your phone is hijacking your nucleus accumbens at night."',
              sublabel: 'Didactic lecturing during hot family conflict',
              isCorrect: false,
              rationale:
                'Psychoeducational lecturing during an active power struggle lands as patronizing, ignores the relational rupture in the room, and triggers adolescent reactance.',
            },
            {
              id: 'd',
              label:
                '"I see two people trapped in a lose-lose loop: Dad, you’re terrified watching Lucas run on empty and fall behind; Lucas, feeling policed makes autonomy feel more urgent than sleep, so you hide a phone. Neither of you actually wants 3am exhaustion or a war at home. What if we retire the covert surveillance and build a transparent, two-week sleep-protection contract together—where the whole house docks phones at a realistic buffer time, Dad models it too, and Lucas earns back autonomy milestones as sleep stabilizes?"',
              sublabel: 'Systemic de-escalation + reciprocal family tech agreement',
              isCorrect: true,
              rationale:
                'Correct. Validates both underlying motives without siding destructively, names the coercive-workaround cycle neutrally, leverages reciprocal parent modeling (a strong predictor of teen adherence), and pairs sleep protection with earned autonomy.',
            },
          ],
          takeaway:
            'Coercive tech policing triggers teen workarounds and alliance rupture; effective family tech plans pair transparent sleep-protective boundaries with parent modeling and earned autonomy.',
          reviewPrompt:
            'Why do reciprocal, transparent family tech agreements outperform covert spyware and abrupt phone confiscation in adolescence?',
          reviewAnswer:
            'Covert surveillance triggers reactance and hidden workarounds, whereas transparent agreements with parent modeling and earned autonomy protect sleep while building self-regulation and family trust.',
        },
        {
          id: 'holistic-4-match',
          type: 'match',
          ageBand: 'young_adult',
          title: 'Matching Allostatic & Digital Patterns to High-Leverage Levers',
          instruction:
            'Connect each real-world stress/digital pattern to the highest-yield, lowest-friction clinical intervention.',
          pairs: [
            {
              id: 'd1',
              cue: '20-year-old relying on a 4pm 300mg energy drink to push through brain fog, then wired at 2am',
              target:
                'Gradually advance caffeine cutoff earlier (respecting 5–7h adenosine half-life) and add a brief afternoon walk/snack bridge',
            },
            {
              id: 'd2',
              cue: 'Burned-out grad student paralyzed by a 7-item morning wellness checklist',
              target:
                'Strip down to ONE 2-minute environmental-friction micro-habit (charger across room + curtains open) to avoid wellness shame',
            },
            {
              id: 'd3',
              cue: 'Perfectionistic teen doomscrolling 11:30pm–1:30am as "revenge bedtime procrastination"',
              target:
                'Build a protected, guilt-free 30-minute early-evening decompression buffer BEFORE bed so scrolling stops carrying the whole relief load',
            },
            {
              id: 'd4',
              cue: 'Young adult trapped in nocturnal appearance/fitness-algorithm spirals',
              target:
                'Curate/prune algorithmic feeds, disable autoplay/push alerts, and shift toward active 1:1 messaging over passive browsing',
            },
          ],
          rationale:
            'Durable behavior change under high allostatic load comes from removing upstream pharmacological/environmental friction and honoring the hidden function of habits (such as daytime decompression deficits).',
          reviewPrompt:
            'What clinical function frequently drives "revenge bedtime procrastination" in high-pressure teens and young adults?',
          reviewAnswer:
            'Late-night scrolling serves as the client’s only unmonitored, guilt-free autonomy and decompression window; lasting change requires adding a protected recovery buffer earlier in the evening.',
        },
        {
          id: 'holistic-4-sequence',
          type: 'sequence',
          ageBand: 'young_adult',
          title: 'Integrating Lifestyle Psychiatry Without Triggering Overwhelm',
          scenario:
            'You are formulating a comprehensive biopsychosocial care plan for a depleted 23-year-old client presenting with persistent anxiety, fatigue, erratic sleep, and heavy late-night scrolling.',
          instruction:
            'Sequence the integrated formulation and execution steps from intake to therapeutic consolidation.',
          orderedSteps: [
            {
              id: 'iseq1',
              text: 'Complete a non-judgmental biopsychosocial audit spanning sleep/circadian timing, fueling/caffeine/substances, movement, autonomic stress, digital function, and social mattering.',
              hint: 'Map the whole physiological terrain before picking targets.',
            },
            {
              id: 'iseq2',
              text: 'Identify red-flag biological mimics (e.g., ferritin, thyroid, B12, sleep-disordered breathing) and send a focused medical rule-out bridge note to the PCP with ROI.',
              hint: 'Clear upstream biological blockers early.',
            },
            {
              id: 'iseq3',
              text: 'Screen clinical safeguards (eating-disorder vulnerability, trauma-linked interoceptive triggers, neurodivergent needs, socioeconomic bandwidth) that shape safe framing.',
              hint: 'Ensure no lifestyle target inadvertently activates pathology or shame.',
            },
            {
              id: 'iseq4',
              text: 'Co-select ONE high-leverage upstream bottleneck (typically circadian wake-anchor or daytime fueling) implemented via low-friction environmental design.',
              hint: 'Under high allostatic load, one sustainable anchor outperforms five failed resolutions.',
            },
            {
              id: 'iseq5',
              text: 'Reassess affective and executive baselines after 2–3 weeks so deeper psychotherapy (ACT, CBT, IFS, DBT) lands on a more regulated nervous system.',
              hint: 'Lifestyle stabilization amplifies—never replaces—core psychological work.',
            },
          ],
          rationale:
            'Integrated lifestyle psychiatry is sequenced, safeguarded, and synergistic: clearing physiological noise and respecting allostatic bandwidth creates the neurobiological footing required for enduring psychotherapeutic change.',
          reviewPrompt:
            'Why should clinicians typically select ONE upstream physiological anchor rather than targeting sleep, diet, exercise, and screens simultaneously?',
          reviewAnswer:
            'Chronic allostatic load depletes executive bandwidth; multi-domain overhauls produce non-adherence and "wellness failure shame," whereas one high-leverage upstream anchor (like sleep or fueling) creates positive cascade effects.',
        },
        {
          id: 'holistic-4-spotter',
          type: 'spotter',
          ageBand: 'young_adult',
          title: 'Spot the "Toxic Wellness Reductionism" Error',
          context:
            'Session 3 with 22-year-old Mateo, working 25 hours/week across two part-time jobs while finishing college, presenting with moderate MDD and severe allostatic load.',
          instruction:
            'Identify the single segment where lifestyle psychiatry slips into shaming, socioeconomically tone-deaf wellness perfectionism.',
          segments: [
            {
              id: 'w1',
              speaker: 'Client',
              text: '"Honestly, midterms destroyed me this week. I missed my morning walks and grabbed drive-thru dinner twice after my late shift because I had zero energy left."',
              isError: false,
              explanation:
                'Honest disclosure of real-world allostatic and socioeconomic bandwidth limits.',
            },
            {
              id: 'w2',
              speaker: 'Therapist',
              text: '"Working late shifts during midterms is genuinely brutal—no human nervous system sails through that untouched."',
              isError: false,
              explanation:
                'Accurate, shame-reducing validation of structural stress load.',
            },
            {
              id: 'w3',
              speaker: 'Therapist',
              text: '"At the same time, depression is basically a lifestyle mismatch—if you really prioritize getting better, you need to commit 100% this week to 7am wakeups, whole-food meal prep, 45 minutes of cardio, and zero screens after 8pm, or therapy won’t move the needle."',
              isError: true,
              explanation:
                'Classic toxic wellness reductionism. Blaming depression solely on individual lifestyle choices ignores structural allostatic load, shames a hardworking student for survival adaptations (eating drive-thru so he stays fed), and prescribes an unachievable perfectionistic regimen that reliably drives therapy dropout.',
            },
            {
              id: 'w4',
              speaker: 'Note',
              text: 'Mateo looks down, apologizes repeatedly for "not trying hard enough," and cancels the following week’s appointment via portal.',
              isError: false,
              explanation:
                'Predictable alliance rupture and treatment attrition caused by wellness-guilt messaging.',
            },
          ],
          correction:
            'Celebrate that Mateo kept himself fed during a grueling week, honor real-world shift constraints, and co-design a realistic "midterm survival floor" (e.g., 5 minutes of morning sunlight on his walk to class + keeping portable snacks in his backpack) while holding space for the emotional weight of carrying two jobs and school.',
          reviewPrompt:
            'What is "toxic wellness guilt" in lifestyle psychiatry, and how do master clinicians prevent it?',
          reviewAnswer:
            'Framing depression/anxiety as a personal lifestyle failure or prescribing perfectionistic routines to depleted clients; prevent it by honoring structural/allostatic constraints and co-designing tiny, realistic "survival floor" habits.',
        },
      ],
    },
  ],

  // ===========================================================================
  // CASE SIMULATION: CHLOE, 19 — "TREATMENT-RESISTANT DEPRESSION"
  // ===========================================================================
  caseSimulation: {
    id: 'case-holistic-1',
    trackId: 'holistic',
    title: 'When "Treatment-Resistant Depression" Is a Biological Pileup',
    clientProfile: 'Chloe, 19 — College sophomore (biochemistry major), two prior inadequate SSRI trials',
    ageBand: 'young_adult',
    setting: 'University-affiliated outpatient behavioral health clinic collaborating with Student Health PCP & psychiatry',
    presentingProblem:
      'Referred for "treatment-resistant depression" (PHQ-9 = 18) with crushing morning exhaustion, brain fog, irritability, and slipping GPA. Sleeps 3:30am–11:30am (missing morning labs), drinks a 200 mg caffeine energy drink at 5:00pm to study, scrolls TikTok/Instagram until 3am, has a history of mild restrictive eating at age 16, and brings an incidental Student Health lab showing ferritin 13 ng/mL with hemoglobin 12.2 g/dL (marked "normal").',
    modalitiesIntegrated: [
      'Circadian Chronobiology & CBT-I',
      'Medical Rule-Out PCP Collaboration',
      'ED-Safe Nutritional Framing',
      'Digital Hygiene & Core Perfectionism Work',
    ],
    difficulty: 'Master Clinician',
    xpReward: 150,
    stages: [
      {
        id: 'chloe-stage-1',
        stageLabel: 'Session 1 — Untangling "Treatment Resistance" & The Incidental Ferritin Lab',
        narrative:
          'Chloe slumps into your office holding an iced coffee at 3:00pm. She tells you: "Two SSRIs didn’t touch this, so I guess my brain is just broken." Reviewing her intake and Student Health portal screenshot, you notice four colliding physiological signals: a 3:30am–11:30am circadian drift, a 200 mg energy drink at 5:00pm, sparse daytime eating (coffee + bagel at 1pm, takeout at 10pm) atop an age-16 restrictive eating history, and a ferritin of 13 ng/mL despite a "normal" hemoglobin of 12.2 g/dL (TSH 1.8).',
        clinicalData: [
          'PHQ-9: 18 (heavy loading on fatigue, sleep disruption, concentration, self-blame); GAD-7: 11',
          'Sleep pattern: 3:30am–11:30am on non-lab days; 3:30am–7:30am on Tue/Thu lab days (4-hr social jetlag)',
          'Student Health Labs: Hgb 12.2 g/dL ("normal"), Serum Ferritin 13 ng/mL (depleted stores), TSH 1.8 mIU/L',
          'Eating history: 6 months of strict calorie restriction at age 16; currently under-fueling until afternoon',
        ],
        decisionPrompt:
          'How do you formulate these opening findings and coordinate care within your non-prescribing scope?',
        options: [
          {
            id: 'c1-part',
            approachTag: 'Psychotherapy-Only Focus',
            therapistAction:
              'Note that Student Health already cleared her bloodwork since hemoglobin is normal, validate her hopelessness, and begin standard cognitive restructuring around her belief that her brain is broken.',
            quality: 'partial',
            allianceDelta: 0,
            skillDelta: 1,
            clientResponse:
              'Chloe nods politely and completes a thought record, but yawns twice and says, "Logically I get it, I just physically feel like I’m wading through wet cement every morning."',
            supervisorNote:
              'Solid cognitive rapport, yet missing ferritin 13 ng/mL (iron deficiency without anemia) and severe circadian misalignment leaves Chloe trying to do cognitive therapy on an iron-depleted, jetlagged brain.',
          },
          {
            id: 'c1-opt',
            approachTag: 'Biopsychosocial Triage & PCP Bridge',
            therapistAction:
              'De-shame her "broken brain" narrative by mapping how depleted iron stores (ferritin 13 ng/mL despite normal hemoglobin), a 3:30am circadian phase drift, 5pm caffeine, and daytime under-fueling stack up to mimic and amplify treatment-resistant depression. Request an ROI to send a crisp consultation note to her Student Health PCP/prescriber flagging the ferritin of 13 for medical iron-repletion evaluation (without dosing iron yourself), and ask which single small behavioral anchor feels least overwhelming to start.',
            quality: 'optimal',
            allianceDelta: 2,
            skillDelta: 2,
            clientResponse:
              'Chloe sits up slightly, visibly relieved. "Wait—Student Health told me my blood count was fine, so I thought I was just lazy or hopelessly depressed. Nobody ever connected my sleep clock or ferritin to why the meds barely worked. Yeah, please message my PCP."',
            supervisorNote:
              'Masterful opening formulation: you protected scope boundaries (flagging ferritin for PCP evaluation rather than dosing supplements), reframed "treatment resistance" with precision biology, and immediately built alliance by lifting self-blame.',
          },
          {
            id: 'c1-pit',
            approachTag: 'Scope Overstep & Wellness Overhaul',
            therapistAction:
              'Tell Chloe to buy 65 mg ferrous sulfate tonight, quit energy drinks cold turkey tomorrow, get into bed at 10:30pm sharp, and download a food-tracking app to make sure she eats enough iron and protein.',
            quality: 'pitfall',
            allianceDelta: -2,
            skillDelta: 0,
            clientResponse:
              'Chloe tenses immediately. "Tracking food really messed with my head in high school, and if I get in bed at 10:30pm I’ll just stare at the ceiling panicking about organic chemistry."',
            supervisorNote:
              'Triple error: independently directing iron dosing exceeds psychologist scope, forcing a 10:30pm bedtime against a 3:30am phase puts her in the wake-maintenance zone, and food-tracking apps directly endanger her age-16 restrictive history.',
          },
        ],
      },
      {
        id: 'chloe-stage-2',
        stageLabel: 'Session 3 — The 5pm Energy Drink & Midnight TikTok Trap',
        narrative:
          'Following your crisp consultation note, Chloe’s Student Health PCP thanked you for flagging the ferritin of 13 and initiated medical iron repletion. Chloe feels a flicker of hope—yet she still cannot fall asleep before 3:00am. When you explore her evenings, she pushes back: "If I cut the 5pm energy drink I literally pass out over my lab report, and honestly, scrolling TikTok at midnight is the only time all day nobody expects me to perform."',
        clinicalData: [
          'Caffeine: 200 mg energy drink at 5:00pm (~100 mg still blocking adenosine receptors at 11pm–midnight)',
          'Sleep diary: Mean sleep onset 3:10am; wakes 11:00am Mon/Wed/Fri, 7:30am Tue/Thu',
          'Digital function: Midnight TikTok serves as solitary "revenge bedtime procrastination" decompression after high-pressure studying',
        ],
        decisionPrompt:
          'How do you intervene on her circadian drift, late caffeine, and nocturnal scrolling without provoking reactance?',
        options: [
          {
            id: 'c2-part',
            approachTag: 'Strict Sleep Hygiene Prescription',
            therapistAction:
              'Explain that screens emit blue light and caffeine ruins sleep, and assign a firm rule: zero caffeine after noon starting tomorrow, phone locked outside her room at 10:00pm, and lights out by 10:30pm.',
            quality: 'partial',
            allianceDelta: -1,
            skillDelta: 1,
            clientResponse:
              'Chloe grimaces. "I’ll try, I guess," then admits next session she lasted one day before getting a brutal caffeine headache and hiding under her covers with her laptop until 3am.',
            supervisorNote:
              'Factually true sleep hygiene delivered in a rigid, top-down way ignores both caffeine withdrawal dynamics and the biological impossibility of jumping 5 hours earlier overnight.',
          },
          {
            id: 'c2-pit',
            approachTag: 'High-Dose OTC Melatonin Shortcut',
            therapistAction:
              'Suggest she buy 10 mg melatonin gummies at the campus pharmacy and take one at 11:00pm so she can override the 5pm energy drink and force herself asleep earlier.',
            quality: 'pitfall',
            allianceDelta: -1,
            skillDelta: 0,
            clientResponse:
              'Chloe tries it, lies awake wired from caffeine until 2am anyway, and wakes up feeling drugged and hungover through her 8am lab.',
            supervisorNote:
              'Scope overstep plus chronobiological error: melatonin is not a sedative that overrides adenosine blockade, and high-dose 10 mg late-night use causes morning grogginess and risks phase-delay spillover.',
          },
          {
            id: 'c2-opt',
            approachTag: 'Chronobiological Sequencing + Function-Based Digital Design',
            therapistAction:
              'Validate the real protective function of midnight scrolling (guilt-free decompression) while showing how a 5pm 200 mg caffeine hit chemically blocks sleep pressure past midnight. Co-design a gradual caffeine-cutoff shift (moving earlier by 60–90 min/week, bridging 5pm fatigue with a snack + 10-minute walk), pair a gradually advancing wake anchor with immediate outdoor morning light, and schedule a guilt-free 30-minute evening decompression buffer BEFORE bed so scrolling stops carrying her whole stress-relief load.',
            quality: 'optimal',
            allianceDelta: 2,
            skillDelta: 2,
            clientResponse:
              '"Oh—‘revenge bedtime procrastination’ is literally me. If I actually let myself stop studying guilt-free at 10:30pm and move my caffeine to 2pm instead of quitting cold turkey, I think I can actually try that."',
            supervisorNote:
              'Textbook integration of chronobiology and behavioral function: gradual pharmacological tapering prevents withdrawal rebellion, morning light drives the PRC advance, and honoring the decompression need prevents phone-ban failure.',
          },
        ],
      },
      {
        id: 'chloe-stage-3',
        stageLabel: 'Session 6 — "Clean Eating" & 75-Hard Temptation',
        narrative:
          'Six weeks in, iron repletion is underway, caffeine cutoff is now 1:30pm, and Chloe’s wake time has gradually advanced to 9:00am with outdoor morning walks. Her PHQ-9 has dropped from 18 to 13 and morning fog is lifting. Energized, she announces: "Now that I’m finally awake, I want to crush the rest of this depression. I saw a strict anti-inflammatory zero-sugar/zero-carb diet and the ‘75-Hard’ two-workouts-a-day challenge on TikTok—should I start Monday?"',
        clinicalData: [
          'PHQ-9: 13 (down 5 points); sleep onset now ~1:00am with steadily improving consolidation',
          'Daytime eating: Still frequently skipping breakfast and under-eating until 1pm',
          'Red-flag safeguard: History of adolescent calorie restriction (age 16) + perfectionistic drive resurfacing as energy returns',
        ],
        decisionPrompt:
          'How do you harness nutritional and movement psychiatry while safeguarding Chloe from an eating-disorder relapse?',
        options: [
          {
            id: 'c3-opt',
            approachTag: 'ED-Safe Additive Fueling & Autonomous Movement',
            therapistAction:
              'Celebrate her returning energy and agency while transparently flagging how rigid elimination protocols and "75-Hard" perfectionism mirror her age-16 restrictive loop and elevate cortisol/obsession. Pivot to strictly additive, weight-neutral nourishment (adding a consistent morning meal so her brain stops running on fumes until 1pm) and non-tracked, joyful movement (e.g., 20-minute outdoor walks with a friend or campus yoga) evaluated solely by pre/post mood shift—never calories, weight, or unbroken streaks.',
            quality: 'optimal',
            allianceDelta: 2,
            skillDelta: 2,
            clientResponse:
              'Chloe pauses, then exhales. "Whoa... you’re right. The second I heard ‘zero carbs, two workouts, no excuses,’ it felt weirdly familiar—like 10th grade all over again. Adding breakfast and walking with my roommate feels way saner."',
            supervisorNote:
              'High-level clinical vigilance: returning energy in recovery is a sneaky relapse window for perfectionistic restriction. You preserved the true antidepressant benefits of nutrition and movement while disarming the orthorexic/compulsive trap.',
          },
          {
            id: 'c3-part',
            approachTag: 'Blanket Ban on All Food/Movement Discussion',
            therapistAction:
              'Tell Chloe that because of her high-school restriction history, she must avoid making any changes to eating or exercise right now and rely solely on her SSRI and talk therapy.',
            quality: 'partial',
            allianceDelta: 0,
            skillDelta: 1,
            clientResponse:
              'Chloe looks slightly deflated ("Okay, I guess I’ll just leave my eating alone") and continues skipping breakfast until 1pm, leaving afternoon energy dips unaddressed.',
            supervisorNote:
              'Understandably cautious, yet over-corrective: avoiding weight-neutral, additive fueling leaves her daytime under-eating—itself an ED risk factor and mood destabilizer—untouched.',
          },
          {
            id: 'c3-pit',
            approachTag: 'Endorsing Strict Elimination & High-Intensity Tracking',
            therapistAction:
              'Cite the SMILES and Noetel et al. (2024) trials to validate her plan, encouraging a strict 30-day zero-sugar/gluten-free trial and daily tracked high-intensity workouts to maximize antidepressant effect size.',
            quality: 'pitfall',
            allianceDelta: -2,
            skillDelta: 0,
            clientResponse:
              'Within two weeks Chloe is obsessively reading labels, panicking after eating dining-hall pasta, skipping dinner with friends, and showing renewed weight loss and severe anxiety.',
            supervisorNote:
              'Severe iatrogenic misfire: misapplying nutritional and exercise RCTs as rigid elimination/compulsive regimens directly precipitates eating-disorder relapse in vulnerable young adults.',
          },
        ],
      },
      {
        id: 'chloe-stage-4',
        stageLabel: 'Session 10 — Finals Week Stress & Core Psychological Integration',
        narrative:
          'By Session 10, Chloe’s circadian window has stabilized around 12:15am–8:15am, ferritin recheck reached 42 ng/mL, PHQ-9 dropped from 18 to 7, and she hasn’t missed a morning biochemistry lab in three weeks. Finals week is five days away, and she arrives anxious: "I can actually think clearly now—which made me realize how terrified I am that one B+ means I’m a failure who won’t get into med school. Part of me wants to pull an all-nighter with energy drinks and skip lunch to grind."',
        clinicalData: [
          'PHQ-9: 7 (down from 18); GAD-7: 8; sleep efficiency 88%; ferritin recheck 42 ng/mL',
          'Cognitive bandwidth fully restored—exposing underlying perfectionism and contingent self-worth previously masked by biological exhaustion',
          'Acute relapse trigger: Finals-week urge to sacrifice sleep and fueling for illusory productivity',
        ],
        decisionPrompt:
          'How do you integrate Chloe’s physiological gains with deeper psychotherapeutic work and finals-week relapse prevention?',
        options: [
          {
            id: 'c4-pit',
            approachTag: 'All-or-Nothing Relapse Fearmongering',
            therapistAction:
              'Warn Chloe sternly that even one late study night during finals will erase 10 weeks of circadian progress and plunge her straight back into major depression, insisting on zero flexibility.',
            quality: 'pitfall',
            allianceDelta: -2,
            skillDelta: 0,
            clientResponse:
              'Chloe’s anxiety spikes: "Great, now I’m terrified of both failing organic chemistry AND staying up 30 minutes past midnight—I can’t win."',
            supervisorNote:
              'Weaponizing sleep/lifestyle science feeds orthosomnia and perfectionistic dread. Resilient health habits flex slightly under acute finals stress and return smoothly to baseline without catastrophe.',
          },
          {
            id: 'c4-opt',
            approachTag: 'Biopsychosocial Relapse Floor + Core Perfectionism Work',
            therapistAction:
              'Reflect back how clearing the biological fog (iron, circadian alignment, fueling) gave her the clarity to see the perfectionistic fear underneath—which is what tempts her toward all-nighters and restriction. Co-create a realistic "finals survival floor" (protecting her wake anchor within 60 min, midday fueling, and 2-minute physiological sigh resets between study blocks) while pivoting primary therapy sessions to ACT/CBT work decoupling her worth and identity from GPA.',
            quality: 'optimal',
            allianceDelta: 2,
            skillDelta: 2,
            clientResponse:
              '"That actually makes everything click. Fixing my sleep and iron stopped the drowning—and now I can actually work on why a B+ feels like a death sentence without wrecking my body during finals."',
            supervisorNote:
              'Master-clinician synthesis: lifestyle psychiatry clears the physiological noise so core psychotherapy can stick, and a realistic "survival floor" prevents perfectionistic all-or-nothing collapse under peak stress.',
          },
          {
            id: 'c4-part',
            approachTag: 'Lifestyle-Checklist Maintenance Only',
            therapistAction:
              'Keep the entire session focused on fine-tuning her sleep log, light-box minutes, and meal schedule for finals without exploring her perfectionistic fear of getting a B+.',
            quality: 'partial',
            allianceDelta: 0,
            skillDelta: 1,
            clientResponse:
              'Chloe leaves with a tidy finals schedule, yet still feels tight-chested and alone with the deeper dread that her entire value hinges on pre-med perfection.',
            supervisorNote:
              'Treating lifestyle psychiatry as the entire therapy misses the developmental opportunity now that Chloe’s prefrontal cortex is finally online for deeper identity and perfectionism work.',
          },
        ],
      },
    ],
    expertSynthesis: {
      formulation:
        'Chloe’s "treatment-resistant depression" was sustained by a compounding biopsychosocial pileup: iron deficiency without anemia (ferritin 13 ng/mL with normal Hgb), a 3:30am young-adult circadian phase delay worsened by 4-hour social jetlag, late-day 200 mg caffeine adenosine blockade, daytime under-fueling, and perfectionistic pressure driving both midnight "revenge bedtime procrastination" and vulnerability to restrictive wellness trends.',
      keyMechanisms: [
        'Iron deficiency without anemia (low ferritin despite normal CBC/hemoglobin) impairs CNS dopamine synthesis and energy metabolism, blunting SSRI and psychotherapy response.',
        'Sequencing biological clearance (PCP ferritin workup + gradual caffeine shift + wake anchor/morning light) restores prefrontal bandwidth needed for core psychological work.',
        'Addressing the hidden function of late-night scrolling (guilt-free decompression) succeeds where punitive phone bans fail.',
        'Weight-neutral, additive fueling and non-tracked movement harness nutritional and exercise psychiatry without reactivating restrictive/orthorexic loops.',
      ],
      pitfallsAvoided: [
        'Accepting "normal hemoglobin" as ruling out iron deficiency—or stepping outside psychologist scope to dose iron or high-dose OTC melatonin.',
        'Forcing an abrupt 10:30pm bedtime against a 3:30am circadian phase (triggering wake-maintenance-zone insomnia).',
        'Endorsing rigid "anti-inflammatory" elimination diets, food-tracking apps, or "75-Hard" regimens in a young adult with a teen restriction history.',
        'Treating lifestyle stabilization as a substitute for deeper perfectionism/identity therapy—or inducing orthosomnia via rigid relapse warnings.',
      ],
      developmentalTakeaway:
        'Young adulthood (18–26) simultaneously removes family guardrails around sleep, meals, and screens while amplifying identity and academic stakes; expert clinicians pair scope-clean medical collaboration with autonomy-preserving micro-habits and rigorous ED safeguards.',
    },
  },
};
