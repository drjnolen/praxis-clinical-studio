import type { MedicationEntry, PrescriberTemplate } from '../../types/reference';

export const MEDICATIONS: MedicationEntry[] = [
  // ===========================================================================
  // SSRIs (4)
  // ===========================================================================
  {
    id: 'fluoxetine',
    genericName: 'Fluoxetine',
    brandExamples: ['Prozac'],
    medClass: 'SSRI',
    youthFdaContext:
      'FDA-approved for MDD (ages 8+) and OCD (ages 7+); widely used first-line for pediatric/adolescent anxiety disorders (TADS, AACAP).',
    primaryTargets: ['Major Depressive Disorder', 'Pediatric & YA OCD', 'GAD / Social Anxiety / Panic', 'Bulimia Nervosa (adult)'],
    mechanismBrief:
      'Selective serotonin reuptake inhibitor (SERT blockade) with mild 5-HT2C antagonism; active metabolite norfluoxetine has an exceptionally long 7–15 day half-life.',
    onsetTimeline: {
      early: 'Days 1–14: Acute GI upset, mild headache, transient sleep disruption, or behavioral activation/jitteriness peak before mood lifts.',
      therapeutic: 'Weeks 3–8: Sleep/energy stabilization and early anxiety reduction (often logarithmic by Weeks 2–4); depressive symptoms typically respond by Weeks 6–8.',
      fullEffect: 'Weeks 8–12+: Full depressive remission; pediatric/YA OCD routinely requires higher target dosing and 10–12+ weeks alongside ERP.',
    },
    anticipatedImprovements: [
      'Reduced emotional reactivity, morning dread, and vegetative heaviness',
      'Decreased physical hyperarousal and anticipatory worry intensity',
      'Lower baseline distress floor enabling deeper engagement in behavioral activation and ERP',
    ],
    commonSideEffects: [
      'Mild nausea, appetite fluctuation, or transient headaches (Week 1–2)',
      'Behavioral activation, restlessness, or sleep-onset/maintenance insomnia (especially post-titration)',
      'Vivid dreams, emotional blunting, or sexual side effects (young adults)',
    ],
    redFlagsUrgent: [
      'New or worsening suicidal ideation, self-harm urges, or acute agitation (FDA boxed warning; peak vigilance Weeks 1–4 & post-titration)',
      'Emerging hypomania/mania (decreased NEED for sleep with high energy, grandiosity, pressured flight of ideas)',
      'Akathisia ("crawling out of skin" inner restlessness + pacing) or serotonin syndrome (hyperreflexia, fever, diaphoresis, clonus)',
    ],
    therapyInteractionPearls: [
      'Long norfluoxetine half-life cushions occasional missed adolescent doses against withdrawal, yet also means activation takes longer to wash out after a prescriber dose step-down.',
      'Pair with behavioral activation and CBT (TADS demonstrated fastest remission with combined fluoxetine + CBT).',
      'Because CYP2D6 inhibition is strong, flag new OTCs or multi-agent regimens for prescriber awareness.',
    ],
    developmentalNotes: {
      child:
        'Ages 6–11 exhibit higher rates of behavioral disinhibition/silliness and bedtime restlessness; track concrete daily sleep and irritability logs before attributing outbursts to oppositional behavior.',
      adolescent:
        'Ages 12–17 tolerate missed single doses better than short-half-life SSRIs, making it forgiving for inconsistent teen routines—still screen directly for covert activation and Week 1–4 SI.',
      youngAdult:
        'Ages 18–26 should be explicitly screened for dose-dependent emotional blunting ("unable to cry") and sexual dysfunction by Week 6, as these drive silent college discontinuation.',
    },
    prescriberBridgeScript:
      'SITUATION (ROI on file): Brief Week-4 update for [Client] on fluoxetine [dose] started [date]. Baseline PHQ-9A/SCARED shifted from [X] to [Y]. Sleep and appetite are [status], C-SSRS is negative, and [no activation / mild evening restlessness noted after titration on date]. Sharing for your medical review ahead of follow-up.',
  },
  {
    id: 'sertraline',
    genericName: 'Sertraline',
    brandExamples: ['Zoloft'],
    medClass: 'SSRI',
    youthFdaContext:
      'FDA-approved for OCD (ages 6+); gold-standard evidence base for pediatric anxiety disorders (CAMS trial) and widely used in adolescent/YA MDD and PTSD.',
    primaryTargets: ['Pediatric & YA OCD', 'GAD / Separation / Social Anxiety', 'Major Depressive Disorder', 'PTSD & Panic Disorder'],
    mechanismBrief:
      'Potent SERT inhibitor with modest DAT/sigma-1 affinity and ~24–26 hour half-life; favorable drug-interaction profile compared to fluoxetine/fluvoxamine.',
    onsetTimeline: {
      early: 'Days 1–14: Loose stools/GI cramping, mild nausea (often improved when taken with food), and early restlessness/insomnia during titration.',
      therapeutic: 'Weeks 3–8: Early pediatric anxiety relief frequently detectable by Weeks 2–4 (CAMS); progressive reduction in avoidance latency and rumination.',
      fullEffect: 'Weeks 8–12+: Full mood/anxiety consolidation; OCD often requires higher target dosing and 10–12+ weeks paired with structured ERP (POTS).',
    },
    anticipatedImprovements: [
      'Shorter recovery window after panic or separation triggers',
      'Improved school attendance and willingness to attempt mid-hierarchy ERP exposures',
      'Reduced obsessive-compulsive time burden and reassurance-seeking urgency',
    ],
    commonSideEffects: [
      'GI upset, loose stools, or mild nausea (especially early or on an empty stomach)',
      'Insomnia or mild daytime drowsiness (timing sensitivity varies individually)',
      'Behavioral activation in younger children; sweating or sexual side effects in young adults',
    ],
    redFlagsUrgent: [
      'Treatment-emergent suicidal ideation/behavior or severe agitation/akathisia (Weeks 1–4 or post-increase)',
      'Manic/hypomanic switch (decreased need for sleep, grandiosity, reckless disinhibition)',
      'Discontinuation symptoms (vertigo, "brain zaps," nausea, tearfulness) if stopped abruptly for >2–3 days',
    ],
    therapyInteractionPearls: [
      'CAMS established that sertraline + CBT/exposure outperforms either monotherapy (~81% response rate) in pediatric anxiety.',
      'In pediatric OCD (POTS), resist declaring treatment failure at Week 4–5; coordinate CY-BOCS tracking through Week 12 while maintaining ERP.',
      'Document baseline GI/headache complaints prior to Day 1 so anxious somatization is not misread as drug intolerance.',
    ],
    developmentalNotes: {
      child:
        'Ages 6–11 often start at low doses (e.g., 12.5–25mg) with gradual titration; monitor closely for silly disinhibition, bedtime resistance, or sudden afternoon irritability.',
      adolescent:
        'Ages 12–17 can experience rapid discontinuation dizziness/irritability after skipping 2–3 doses over a weekend—frame consistent adherence practically rather than punitively.',
      youngAdult:
        'Ages 18–26 commonly report GI sensitivity early and sexual/blunting effects at higher doses; normalize discussing tolerability so they loop in their prescriber rather than quitting cold turkey.',
    },
    prescriberBridgeScript:
      'SITUATION (ROI on file): Week-6 ERP & symptom update for [Client] on sertraline [dose] since [date]. CY-BOCS/SCARED moved from [baseline] to [current]; exposure engagement has [improved/remained high-distress]. Tolerating well aside from [side effect / none], C-SSRS negative. Wanted to share ahead of your upcoming review.',
  },
  {
    id: 'escitalopram',
    genericName: 'Escitalopram',
    brandExamples: ['Lexapro'],
    medClass: 'SSRI',
    youthFdaContext:
      'FDA-approved for MDD (ages 12+) and GAD (ages 7+); widely favored for high receptor selectivity and minimal CYP450 drug interactions.',
    primaryTargets: ['Major Depressive Disorder (12+)', 'Generalized Anxiety Disorder (7+)', 'Social Anxiety & Panic', 'OCD (off-label)'],
    mechanismBrief:
      'Active S-enantiomer of citalopram with the highest SERT selectivity among SSRIs (~27–32 hour half-life) and low off-target anticholinergic/antihistaminic binding.',
    onsetTimeline: {
      early: 'Days 1–14: Mild fatigue or light nausea, occasional early jitteriness/sleep latency shift during initial week.',
      therapeutic: 'Weeks 3–8: Noticeable softening of pervasive worry, irritability, and depressive rumination.',
      fullEffect: 'Weeks 8–12+: Full affective and functional stabilization across school, peers, and sleep architecture.',
    },
    anticipatedImprovements: [
      'Decreased baseline anxious muscle tension and catastrophic rumination',
      'Improved frustration tolerance and emotional bandwidth for CBT/ACT skills',
      'Steadier energy and academic/work task initiation',
    ],
    commonSideEffects: [
      'Mild somnolence/fatigue or subtle sleep-onset delay',
      'Transient nausea, dry mouth, or headache',
      'Emotional blunting, sexual dysfunction, or mild weight drift over longer maintenance',
    ],
    redFlagsUrgent: [
      'Emerging suicidal ideation, behavioral activation, or acute akathisia (Weeks 1–4 or post-titration)',
      'Manic/hypomanic switch (decreased need for sleep, pressured speech, grandiosity)',
      'Abrupt discontinuation syndrome (vertigo, electric "brain zaps," flu-like nausea within 2–4 days) or cardiac syncope/palpitations (dose-related QTc awareness above standard ceilings)',
    ],
    therapyInteractionPearls: [
      'Because escitalopram is often well-tolerated early, young adults frequently forget they are on it and stop abruptly during breaks—pre-educate clearly on discontinuation vs. relapse.',
      'Track whether persistent fatigue is medication sedation vs. unresolved depressive anergia/circadian sleep debt.',
      'Pairs smoothly with ACT/CBT without impairing extinction learning.',
    ],
    developmentalNotes: {
      child:
        'Ages 7–11 (FDA-approved for GAD) still require vigilance for dose-sensitive behavioral activation; monitor school teacher feedback during Weeks 1–3.',
      adolescent:
        'Ages 12–17 benefit from its straightforward once-daily dosing and low GI burden, improving adherence in image- and routine-sensitive teens.',
      youngAdult:
        'Ages 18–26 should be proactively asked about sexual side effects, alcohol interaction (blunted intoxication cues/blackout vulnerability), and abrupt spring-break/summer cessation.',
    },
    prescriberBridgeScript:
      'SITUATION (ROI on file): Routine Week-6 trajectory update for [Client] on escitalopram [dose] started [date]. PHQ-9A/GAD-7 improved from [baseline] to [current], with gains in [functional domain]. Client notes [e.g., persistent afternoon fatigue / good tolerance]; C-SSRS negative. Deferring any regimen considerations to your medical review.',
  },
  {
    id: 'fluvoxamine',
    genericName: 'Fluvoxamine',
    brandExamples: ['Luvox', 'Luvox CR'],
    medClass: 'SSRI',
    youthFdaContext:
      'FDA-approved for pediatric and adolescent OCD (ages 8+); strong sigma-1 receptor activity often utilized in severe/intrusive OCD.',
    primaryTargets: ['Pediatric & YA OCD', 'Social Anxiety Disorder', 'Intrusive-Thought / Severe Obsessional Presentations'],
    mechanismBrief:
      'Selective SERT inhibitor with potent sigma-1 receptor agonism and shorter immediate-release half-life (~15–16 hours); potent inhibitor of CYP1A2 and CYP2C19.',
    onsetTimeline: {
      early: 'Days 1–14: Somnolence/sedation, GI nausea, or early activation; IR formulation often dosed at night or split due to sedation and shorter half-life.',
      therapeutic: 'Weeks 3–8: Early attenuation of obsessional stickiness and autonomic distress during exposures.',
      fullEffect: 'Weeks 8–12+: Full OCD response typically emerges over 10–12+ weeks at therapeutic OCD dosing paired with ERP.',
    },
    anticipatedImprovements: [
      'Reduced cognitive "stickiness" of taboo/harm/contamination obsessions',
      'Lower baseline anxiety enabling longer response-prevention intervals',
      'Improved sleep onset when nocturnal rumination previously kept youth awake',
    ],
    commonSideEffects: [
      'Daytime sedation/fatigue or vivid dreams',
      'Nausea, dyspepsia, or mild appetite changes',
      'Notable caffeine amplification (CYP1A2 inhibition drastically slows caffeine clearance!)',
    ],
    redFlagsUrgent: [
      'Marked jitteriness, palpitations, or severe insomnia triggered by normal coffee/energy-drink intake (CYP1A2 caffeine toxicity interaction)',
      'Rapid discontinuation syndrome (dizziness, nausea, agitation) within 24–48h of missed IR doses',
      'Emerging suicidality, behavioral activation, or manic switch (FDA boxed warning)',
    ],
    therapyInteractionPearls: [
      'ALWAYS audit caffeine and energy-drink intake in adolescents/young adults on fluvoxamine—CYP1A2 inhibition can multiply caffeine plasma levels several-fold, masquerading as sudden panic or mania.',
      'Reinforce ERP expectancy violation through Weeks 8–12; pharmacotherapy lowers the distress ceiling while ERP rewires avoidance.',
      'Flag any new OTC/herbal or multi-drug additions to the prescriber due to broad CYP1A2/2C19 inhibition.',
    ],
    developmentalNotes: {
      child:
        'Ages 8–11 may experience daytime grogginess or afternoon irritability if dosing timing is off; log morning wakefulness and bedtime latency for the prescriber.',
      adolescent:
        'Ages 12–17 drinking iced coffee, pre-workout, or energy drinks can develop acute pseudo-panic/insomnia via CYP1A2 interaction—educate teens concretely on this mechanism.',
      youngAdult:
        'Ages 18–26 require high consistency with IR dosing to avoid rapid withdrawal dizziness, plus clear awareness of caffeine and nicotine/cannabis interaction shifts.',
    },
    prescriberBridgeScript:
      'SITUATION (ROI on file): Week-8 OCD/ERP update for [Client] on fluvoxamine [dose]. CY-BOCS shifted from [baseline] to [current]; ERP compliance is strong. Notable observation: client experienced [e.g., daytime sedation / severe jitteriness after 1 iced coffee, likely caffeine-related]. C-SSRS negative. Sharing for your medical evaluation.',
  },

  // ===========================================================================
  // SNRIs (2)
  // ===========================================================================
  {
    id: 'duloxetine',
    genericName: 'Duloxetine',
    brandExamples: ['Cymbalta'],
    medClass: 'SNRI',
    youthFdaContext:
      'FDA-approved for pediatric GAD (ages 7–17); also FDA-approved in adults for MDD, GAD, fibromyalgia, and chronic musculoskeletal/neuropathic pain.',
    primaryTargets: ['Pediatric & YA GAD (7+)', 'Major Depressive Disorder', 'Comorbid Anxiety + Functional Somatic/Pain Syndromes'],
    mechanismBrief:
      'Balanced dual serotonin (SERT) and norepinephrine (NET) reuptake inhibitor (~12-hour half-life); modulates descending spinal pain-inhibitory pathways alongside corticolimbic anxiety circuits.',
    onsetTimeline: {
      early: 'Days 1–14: Nausea, dry mouth, decreased appetite, mild dizziness, or sleep disruption.',
      therapeutic: 'Weeks 3–8: Reduction in generalized worry, physical tension, and somatic pain amplification.',
      fullEffect: 'Weeks 8–12+: Full stabilization of generalized anxiety, mood, and functional school/work engagement.',
    },
    anticipatedImprovements: [
      'Decreased physical tension, headaches, and functional GI/pain catastrophizing alongside worry',
      'Improved sustained daytime energy and reduced anxious avoidance',
      'Better tolerance of uncertainty during CBT exposures',
    ],
    commonSideEffects: [
      'Nausea, dry mouth, constipation, or mild appetite reduction',
      'Fatigue or insomnia, mild sweating, or mild blood pressure/heart-rate elevation',
      'Dizziness or rapid discontinuation symptoms if doses are missed',
    ],
    redFlagsUrgent: [
      'Emerging suicidality, agitation, behavioral activation, or hypomanic switch (FDA boxed warning)',
      'Abrupt discontinuation syndrome (intense vertigo, nausea, electric paresthesias within 24–48h of missed doses)',
      'Rare hepatotoxicity warning signs (dark urine, jaundice, right upper quadrant abdominal pain) or significant blood pressure elevation/orthostasis',
    ],
    therapyInteractionPearls: [
      'Often chosen when GAD co-occurs with chronic functional abdominal pain, migraines, or musculoskeletal pain—pair with pain-acceptance (ACT) and interoceptive desensitization.',
      'Track appetite and weight neutrally in children/teens (mild appetite suppression can occur early).',
      'Emphasize never opening/crushing capsules or stopping abruptly without prescriber guidance.',
    ],
    developmentalNotes: {
      child:
        'Ages 7–11 (FDA-approved for GAD) may show early nausea or reduced lunch appetite—coach ED-safe nutrient-dense meals and monitor pediatric weight curves.',
      adolescent:
        'Ages 12–17 benefit from adherence scaffolding (phone reminders/pill organizer) because skipping even 1–2 doses triggers uncomfortable vertigo and irritability.',
      youngAdult:
        'Ages 18–26 should be aware of alcohol-liver considerations (avoid heavy binge drinking) and sexual/sweating side effects; encourage early prescriber dialogue if tolerability lags.',
    },
    prescriberBridgeScript:
      'SITUATION (ROI on file): Week-5 GAD update for [Client] on duloxetine [dose] started [date]. SCARED/GAD-7 shifted from [baseline] to [current] with reduced somatic pain complaints and improved school attendance. Appetite and sleep are [status]; C-SSRS negative. Sharing for your review.',
  },
  {
    id: 'venlafaxine-xr',
    genericName: 'Venlafaxine XR',
    brandExamples: ['Effexor XR'],
    medClass: 'SNRI',
    youthFdaContext:
      'FDA-approved in adults (18+) for MDD, GAD, Social Anxiety, and Panic; off-label in adolescents—typically second/third-line after SSRI failure (TORDIA trial showed comparable efficacy to SSRI switch but higher adverse event/BP/SI profile).',
    primaryTargets: ['Treatment-Resistant Depression (YA / refractory teens)', 'GAD & Panic Disorder', 'Social Anxiety Disorder'],
    mechanismBrief:
      'Dose-dependent SNRI: predominantly serotonergic at lower doses, adding clinically significant norepinephrine reuptake inhibition at higher doses; very short parent/metabolite half-life (~5–11 hours).',
    onsetTimeline: {
      early: 'Days 1–14: Prominent nausea, sweating, jitteriness, insomnia, or blood pressure/pulse shifts.',
      therapeutic: 'Weeks 3–8: Gradual mood lift, energy activation, and anxiety reduction as dose reaches therapeutic range.',
      fullEffect: 'Weeks 8–12+: Full antidepressant and anxiolytic consolidation.',
    },
    anticipatedImprovements: [
      'Improved anergia, psychomotor slowing, and refractory depressive symptoms',
      'Decreased panic frequency and generalized hypervigilance',
      'Increased behavioral activation capacity in previously SSRI-refractory cases',
    ],
    commonSideEffects: [
      'Nausea, sweating, dry mouth, insomnia, or vivid dreams',
      'Dose-dependent diastolic blood pressure and heart-rate increases',
      'Sexual side effects and severe short-half-life discontinuation symptoms even from a single late/missed dose',
    ],
    redFlagsUrgent: [
      'Heightened behavioral activation, irritability, or emerging suicidal ideation/self-harm (higher signal in adolescent TORDIA/meta-analyses; close monitoring mandatory)',
      'Severe acute discontinuation syndrome (intense vertigo, vomiting, crying spells, "brain zaps") within 12–24 hours of a missed dose',
      'Sustained blood pressure spikes (headache, visual changes), mania/hypomania, or overdose toxicity risk (higher lethality in overdose than SSRIs—enforce lethal-means safety)',
    ],
    therapyInteractionPearls: [
      'Because missed doses trigger rapid flu-like/vertigo distress within hours, ALWAYS ask "Did you miss or take a late dose?" before interpreting sudden tearfulness or panic as relapse.',
      'In adolescents or suicidal young adults, explicitly integrate medication-storage/lethal-means safety planning (venlafaxine carries greater cardiac/seizure overdose toxicity than SSRIs).',
      'Pair closely with CBT—in TORDIA, adding CBT to medication switch significantly increased response rates.',
    ],
    developmentalNotes: {
      child:
        'Rarely used in ages 6–11 due to tolerability, activation, and discontinuation burden; if encountered, monitor closely for behavioral disinhibition and coordinate closely with child psychiatry.',
      adolescent:
        'Ages 12–17 require proactive adherence systems and heightened Week 1–4 SI/activation surveillance (TORDIA); involve caregivers in safe medication storage when suicide risk is elevated.',
      youngAdult:
        'Ages 18–26 commonly encounter venlafaxine XR in college/adult clinics; strongly educate against abrupt self-tapering and verify prescriber blood-pressure monitoring at higher doses.',
    },
    prescriberBridgeScript:
      'SITUATION (ROI on file): Clinical monitoring update for [Client] on venlafaxine XR [dose] started [date]. PHQ-9/GAD-7 changed from [baseline] to [current]. Client reports [e.g., notable dizziness/nausea when dosing is >6 hrs late / elevated restlessness]; C-SSRS is [status]. Flagging for your medical review and guidance.',
  },

  // ===========================================================================
  // STIMULANTS (3)
  // ===========================================================================
  {
    id: 'methylphenidate-er',
    genericName: 'Methylphenidate ER',
    brandExamples: ['Concerta', 'Ritalin LA', 'Focalin XR', 'Jornay PM'],
    medClass: 'Stimulant',
    youthFdaContext:
      'FDA-approved for ADHD (ages 6+); recommended first-line pharmacotherapy in children and adolescents (Cortese et al. Lancet Psychiatry network meta-analysis; AAP/AACAP).',
    primaryTargets: ['ADHD (Inattentive, Hyperactive-Impulsive, Combined)', 'Executive Dysfunction & Classroom Task Persistence', 'Impulsive Aggression in ADHD'],
    mechanismBrief:
      'Blocks presynaptic dopamine (DAT) and norepinephrine (NET) reuptake transporters in prefrontal-striatal circuits without directly forcing vesicular release; ER formulations deliver biphasic or OROS ascending plasma profiles over 8–12 hours.',
    onsetTimeline: {
      early: 'Days 1–14: Immediate Day-1 focus and impulse-control effects during active plasma window; midday appetite dip, mild stomachache, or early sleep-onset delay.',
      therapeutic: 'Weeks 3–8: Dose optimization across school/home Vanderbilt ratings; habituation of mild early GI/headache effects.',
      fullEffect: 'Weeks 8–12+: Sustained academic/social functioning when paired with executive coaching, BPT, and school accommodations.',
    },
    anticipatedImprovements: [
      'Sustained classroom attention, reduced careless errors, and improved task initiation',
      'Decreased peer-disrupting impulsivity and emotional reactivity during active coverage window',
      'Improved responsiveness to behavioral parent training and CBT executive-function strategies',
    ],
    commonSideEffects: [
      'Midday appetite suppression and potential weight/height velocity slowing if nutrition is unbuffered',
      'Delayed sleep onset if active tail extends into evening',
      'Late-afternoon rebound irritability (30–90 min during rapid plasma drop) or midday emotional blunting ("zombie effect" if peak dose is too high)',
    ],
    redFlagsUrgent: [
      'Chest pain, exertional syncope/fainting, severe palpitations, or unexplained shortness of breath (urgent cardiac evaluation)',
      'New-onset psychotic symptoms (hallucinations, paranoia), severe manic agitation, or severe depressive/suicidal crashes at wear-off',
      'Significant weight loss / crossing downward across pediatric growth percentiles, or emerging stimulant misuse/diversion',
    ],
    therapyInteractionPearls: [
      'Map EVERY side effect to exact clock time post-ingestion: 1–4 hr emotional flatness = peak-dose signal; 3:30–5:00 PM tearful rage = rebound; bedtime wire = late tail or unmedicated ADHD.',
      'Debunk the tic myth (Bloch et al.): methylphenidate is NOT contraindicated in Tourette/tic disorders—log objective pre/post tic frequency instead.',
      'Protect growth with ED-safe nutrition timing (calorie-dense breakfast pre-dose + nutrient-rich dinner/evening snack) without food coercion.',
    ],
    developmentalNotes: {
      child:
        'Ages 6–11 need caregiver-managed clock logs and low-demand after-school decompression + protein snack right before afternoon plasma trough.',
      adolescent:
        'Ages 12–17 may skip pills due to feeling "less funny/social" or appetite loss before sports; check subjective identity impact and confidentially screen peer sharing.',
      youngAdult:
        'Ages 18–26 need evening coverage planning (preventing late-night dosing insomnia) and explicit caffeine/energy-drink audits.',
    },
    prescriberBridgeScript:
      'SITUATION (ROI on file): Time-anchored ADHD monitoring log for [Client] on methylphenidate ER [dose] taken at [time]. School Vanderbilt improved [baseline -> current] with strong focus through [time] and preserved warmth. Between [time window], [rebound irritability / sleep latency / appetite drop] occurs daily. Sharing timestamps for your dosing/formulation review.',
  },
  {
    id: 'lisdexamfetamine',
    genericName: 'Lisdexamfetamine',
    brandExamples: ['Vyvanse'],
    medClass: 'Stimulant',
    youthFdaContext:
      'FDA-approved for ADHD (ages 6+) and moderate-to-severe Binge Eating Disorder in adults (18+; NOT approved for weight loss).',
    primaryTargets: ['ADHD (Long 10–14 hr Smooth Coverage)', 'Adolescent/YA Academic & Workday Coverage', 'Adult Binge Eating Disorder (18+)'],
    mechanismBrief:
      'Inactive prodrug (L-lysine conjugated to dextroamphetamine) hydrolyzed enzymatically in red blood cells into active dextroamphetamine—yielding smoother onset/offset, longer duration (10–14h), and reduced intranasal/IV abuse liability.',
    onsetTimeline: {
      early: 'Days 1–14: Smooth Day-1 onset (~1.5–2 hrs post-ingestion); pronounced appetite suppression and potential late-night sleep latency shift if taken late morning.',
      therapeutic: 'Weeks 3–8: Consistent full-day cognitive coverage with typically gentler afternoon offset than IR/biphasic agents.',
      fullEffect: 'Weeks 8–12+: Durable executive, academic, and workplace gains paired with structured routines.',
    },
    anticipatedImprovements: [
      'Extended, smooth 10–14 hour focus covering school, sports, and early homework without sharp midday crashes',
      'Reduced afternoon rebound intensity compared to shorter-acting stimulants',
      'Decreased binge-urge impulsivity in appropriately diagnosed adults with BED',
    ],
    commonSideEffects: [
      'Potent daytime appetite suppression and dry mouth',
      'Delayed sleep onset (especially if taken after 8:30–9:00 AM)',
      'Mild anxiety/jitteriness, jaw clenching, elevated heart rate, or afternoon irritability',
    ],
    redFlagsUrgent: [
      'Cardiovascular symptoms: chest pain, exertional fainting, marked tachycardia/palpitations',
      'Emerging restrictive eating / deliberate misuse for weight suppression (CRITICAL ED red flag in teens and young adults!)',
      'New paranoia, hallucinations, severe agitation, or Raynaud-like peripheral vasospasm/cyanosis',
    ],
    therapyInteractionPearls: [
      'CRITICAL ED SAFEGUARD: Because lisdexamfetamine suppresses appetite strongly and carries an adult BED indication, screen adolescents and young adults closely for covert restrictive eating, body-shape fixation, or using the stimulant to skip meals.',
      'Audit exact ingestion time—a college student taking lisdexamfetamine at 11:00 AM will predictably be awake at 2:00 AM.',
      'Monitor comorbid anxiety closely; amphetamines can amplify somatic adrenergic arousal more than methylphenidate in sensitive youth.',
    ],
    developmentalNotes: {
      child:
        'Ages 6–11 require structured pre-dose breakfast and evening nourishment plus pediatric height/weight velocity checks due to prolonged 12+ hr appetite blunting.',
      adolescent:
        'Ages 12–17 who sleep in on weekends and take lisdexamfetamine at noon often trigger Sunday-night insomnia—coach consistent morning routines and ED-safe fueling.',
      youngAdult:
        'Ages 18–26 benefit from its lower misuse/snorting profile compared to IR amphetamines, yet still need screening for caffeine stacking and sleep-debt burnout.',
    },
    prescriberBridgeScript:
      'SITUATION (ROI on file): Coverage & tolerability update for [Client] on lisdexamfetamine [dose] taken around [time]. Executive focus is strong through [time] without sharp afternoon rebound. Notable observations: [e.g., sleep onset delayed past midnight / marked lunch skipping with weight concern]. Sharing for your medical review.',
  },
  {
    id: 'mixed-amphetamine-salts-er',
    genericName: 'Mixed Amphetamine Salts ER',
    brandExamples: ['Adderall XR', 'Mydayis'],
    medClass: 'Stimulant',
    youthFdaContext:
      'FDA-approved for ADHD (ages 6+ for Adderall XR; ages 13+ for Mydayis); first-line in adults (Cortese et al.) and widely prescribed in youth.',
    primaryTargets: ['ADHD (All Subtypes)', 'Adolescent & Young Adult Executive Functioning', 'Refractory Methylphenidate Non-Responders'],
    mechanismBrief:
      '3:1 ratio of dextro- and levo-amphetamine salts that both block DAT/NET reuptake AND reverse presynaptic vesicular transport (VMAT2/TAAR1) to increase synaptic dopamine and norepinephrine release.',
    onsetTimeline: {
      early: 'Days 1–14: Rapid Day-1 focus and behavioral activation within 30–60 min; early appetite reduction, dry mouth, or somatic jitteriness.',
      therapeutic: 'Weeks 3–8: Clear academic/work productivity shifts; fine-tuning around peak anxiety vs. late-day wear-off.',
      fullEffect: 'Weeks 8–12+: Sustained multi-domain ADHD symptom control alongside CBT executive skills.',
    },
    anticipatedImprovements: [
      'Strong task initiation, sustained concentration, and decreased distractibility',
      'Improved completion of multi-step academic and occupational tasks',
      'Reduced impulsive interrupting and hyperactive restlessness',
    ],
    commonSideEffects: [
      'Appetite suppression, weight loss, and dry mouth',
      'Higher rates of somatic anxiety, irritability, or emotional edge compared to methylphenidate in some youth',
      'Insomnia, mild blood pressure/pulse increases, or sharp late-afternoon crash/rebound',
    ],
    redFlagsUrgent: [
      'Chest pain, exertional syncope, severe palpitations, or marked hypertension',
      'Stimulant-induced psychosis (paranoia, tactile/auditory hallucinations), severe manic agitation, or acute depressive crash with SI at wear-off',
      'Escalating dose self-adjustment, running out early, or campus diversion/misuse (higher abuse liability than prodrug/non-stimulants)',
    ],
    therapyInteractionPearls: [
      'In anxious youth/young adults, distinguish amphetamine-amplified somatic jitteriness (1–4h post-dose, often worsened by coffee) from primary GAD.',
      'Watch for "hyperfocus trap": stimulants sharpen focus, NOT prioritization—CBT/executive coaching must target WHAT the client focuses on.',
      'Screen non-judgmentally for young-adult sleep deprivation ("all-nighter" late dosing) and peer pressure to share pills.',
    ],
    developmentalNotes: {
      child:
        'Ages 6–11 show slightly higher rates of irritability, tearfulness, and appetite suppression on amphetamines vs. methylphenidate—log mood edge carefully by clock hour.',
      adolescent:
        'Ages 12–17 require close monitoring for afternoon crash irritability, athletic hydration/cardiac screening awareness, and safe home storage.',
      youngAdult:
        'Ages 18–26 represent the highest-risk demographic for caffeine stacking, irregular dosing, and prescription sharing—address candidly within a collaborative alliance.',
    },
    prescriberBridgeScript:
      'SITUATION (ROI on file): Behavioral & somatic tracking update for [Client] on mixed amphetamine salts ER [dose] taken at [time]. Focus gains are solid from [time-time], with [e.g., heightened mid-morning somatic tension / 4:30 PM tearful irritability]. Caffeine intake has been reduced; sharing full clock log for your clinical review.',
  },

  // ===========================================================================
  // NON-STIMULANT ADHD (2)
  // ===========================================================================
  {
    id: 'guanfacine-er',
    genericName: 'Guanfacine ER',
    brandExamples: ['Intuniv'],
    medClass: 'Non-Stimulant ADHD',
    youthFdaContext:
      'FDA-approved for ADHD (ages 6–17) as monotherapy or stimulant adjunct; widely used off-label for comorbid tics, trauma-related hyperarousal, and emotional impulsivity.',
    primaryTargets: ['ADHD Hyperactivity & Impulsivity', 'Emotional Dysregulation / Explosive Outbursts', 'Comorbid Tics / Tourette & Stimulant Adjunct'],
    mechanismBrief:
      'Selective postsynaptic alpha-2A adrenergic receptor agonist in the dorsolateral prefrontal cortex—strengthening prefrontal network connectivity and dampening sympathetic locus coeruleus hyperarousal.',
    onsetTimeline: {
      early: 'Days 1–14: Prominent daytime somnolence/fatigue, dry mouth, and orthostatic lightheadedness during initiation/titration; mild calming often begins Week 1–2.',
      therapeutic: 'Weeks 3–8: Progressive smoothing of emotional impulsivity, aggression/frustration reactivity, tics, and ADHD hyperactivity.',
      fullEffect: 'Weeks 8–12+: Steady 24-hour regulatory floor without afternoon stimulant rebound.',
    },
    anticipatedImprovements: [
      'Expanded "pause window" between emotional trigger and impulsive outburst',
      'Reduced motor restlessness, tic severity, and bedtime hyperarousal',
      'Smoother late-afternoon transitions when paired adjunctively with a daytime stimulant',
    ],
    commonSideEffects: [
      'Daytime drowsiness/sedation (especially first 1–2 weeks after each dose step)',
      'Mild blood pressure and heart-rate reduction (orthostatic dizziness when standing quickly)',
      'Constipation, dry mouth, or mild headache',
    ],
    redFlagsUrgent: [
      'ABRUPT DISCONTINUATION REBOUND HYPERTENSION: Stopping suddenly (especially >=2–4mg) triggers dangerous sympathetic surge (throbbing headache, tachycardia, flushing, agitation, elevated BP) peaking 24–72h post-cessation—URGENT medical/prescriber contact required!',
      'Fainting (syncope), severe dizziness, or marked bradycardia/lethargy',
      'Never crush, chew, or break ER tablets (destroys extended-release matrix and spikes hypotension/sedation)',
    ],
    therapyInteractionPearls: [
      'CRITICAL SAFETY EDUCATION: Proactively teach families that "non-stimulant" does NOT mean "safe to skip or stop cold turkey"—build refill alarms so they never run out over weekends/vacations.',
      'Its calming effect on prefrontal top-down control creates an ideal window for DBT distress tolerance, PCIT, and collaborative problem solving.',
      'Distinguish transient titration drowsiness (often improves after 1–2 weeks) from depressive withdrawal.',
    ],
    developmentalNotes: {
      child:
        'Ages 6–11 often respond strongly for impulsive aggression and bedtime settling; verify the child can swallow ER tablets whole (never crushed) and remind parents to hydrate during hot sports.',
      adolescent:
        'Ages 12–17 are most likely to skip doses casually or forget refills—explicitly explain rebound hypertension and orthostatic lightheadedness on standing.',
      youngAdult:
        'Ages 18–26 (off-label) occasionally use guanfacine ER for rejection sensitivity, trauma hyperarousal, or stimulant-induced anxiety; monitor fatigue and alcohol potentiation of sedation/hypotension.',
    },
    prescriberBridgeScript:
      'SITUATION (ROI on file): Monitoring update for [Client] on guanfacine ER [dose] started [date]. Caregivers report [e.g., smoother evening frustration tolerance / persistent afternoon drowsiness or dizziness upon standing]. [If missed doses: Client missed X doses and reports headache/racing heart—advised urgent medical/prescriber contact today.] Sharing for your review.',
  },
  {
    id: 'atomoxetine',
    genericName: 'Atomoxetine',
    brandExamples: ['Strattera'],
    medClass: 'Non-Stimulant ADHD',
    youthFdaContext:
      'FDA-approved for ADHD in children (ages 6+), adolescents, and adults; non-controlled option favored with comorbid anxiety, substance-use risk, or stimulant intolerance. (Note: Viloxazine ER / Qelbree shares similar NET-based non-stimulant timelines and boxed warning.)',
    primaryTargets: ['ADHD with Comorbid Anxiety', 'ADHD with Substance-Use / Diversion Risk', '24-Hour Non-Stimulant ADHD Coverage'],
    mechanismBrief:
      'Selective presynaptic norepinephrine reuptake inhibitor (NET) that elevates both norepinephrine and dopamine selectively in the prefrontal cortex—without increasing striatal/nucleus accumbens dopamine (hence zero abuse liability).',
    onsetTimeline: {
      early: 'Days 1–14: GI nausea/stomach upset (better with food), decreased appetite, fatigue, or mild irritability; minimal ADHD improvement yet.',
      therapeutic: 'Weeks 3–8: Gradual, steady emergence of attention, working memory, and reduced anxious fidgeting across full 24-hour cycle.',
      fullEffect: 'Weeks 8–12+: Peak therapeutic gains often require 6–12 weeks at target weight-based dose.',
    },
    anticipatedImprovements: [
      'Smooth 24-hour executive coverage including early mornings and late evenings without rebound',
      'Concurrent modest improvement in comorbid GAD/social anxiety in many youth',
      'Zero controlled-substance diversion or stimulant crash concerns',
    ],
    commonSideEffects: [
      'Nausea, abdominal pain, or decreased appetite (taking with a meal significantly reduces nausea)',
      'Somnolence or mild insomnia, dry mouth, constipation',
      'Mild heart-rate/BP elevation or transient irritability; urinary hesitancy/sexual side effects in young adults',
    ],
    redFlagsUrgent: [
      'FDA BOXED WARNING for suicidal ideation/behavior in children and adolescents (highest vigilance Weeks 1–4 and after dose increases)',
      'Severe liver injury warning signs (rare but serious: jaundice, dark urine, unexplained pruritus, right upper quadrant pain—immediate medical evaluation)',
      'Marked hostility, emotional lability, or emergent hypomania',
    ],
    therapyInteractionPearls: [
      'Expectation management is half the battle: families expecting Day-1 stimulant results frequently quit at Week 2 unless you pre-frame its 4–8+ week steady-state curve.',
      'Unlike stimulants, routine C-SSRS monitoring during initiation/titration is essential due to the FDA suicidality boxed warning.',
      'Pairs smoothly with CBT for comorbid ADHD + anxiety without amplifying peripheral panic symptoms.',
    ],
    developmentalNotes: {
      child:
        'Ages 6–11 often complain of morning stomachaches if taken before breakfast—coach caregivers on meal pairing and track slow, subtle gains via weekly teacher checklists.',
      adolescent:
        'Ages 12–17 appreciate avoiding school-nurse midday dosing and late-day crashes, but need explicit Week 1–4 mood/SI check-ins and patience coaching.',
      youngAdult:
        'Ages 18–26 with co-occurring cannabis/alcohol/stimulant misuse histories benefit from zero diversion risk; screen for sexual/urinary side effects that may silently derail adherence.',
    },
    prescriberBridgeScript:
      'SITUATION (ROI on file): Week-6 non-stimulant check-in for [Client] on atomoxetine [dose] started [date]. Baseline Vanderbilt/ASRS moved from [baseline] to [current], with smoother morning/evening organization. Side effects: [e.g., mild nausea resolving with breakfast / none]; C-SSRS negative. Sharing for your titration review.',
  },

  // ===========================================================================
  // ATYPICAL ANTIPSYCHOTICS (3)
  // ===========================================================================
  {
    id: 'risperidone',
    genericName: 'Risperidone',
    brandExamples: ['Risperdal'],
    medClass: 'Atypical Antipsychotic',
    youthFdaContext:
      'FDA-approved for irritability/aggression in ASD (ages 5+), Bipolar I mania/mixed episodes (ages 10+), and Schizophrenia (ages 13+).',
    primaryTargets: ['Severe Irritability & Self-Injury in ASD', 'Pediatric Bipolar I Mania', 'Early Psychosis / Schizophrenia', 'Refractory Severe Tics / OCD Augmentation (off-label)'],
    mechanismBrief:
      'High-affinity D2 and 5-HT2A receptor antagonist; strong tuberoinfundibular D2 blockade produces the highest hyperprolactinemia risk among commonly used pediatric SGAs.',
    onsetTimeline: {
      early: 'Days 1–14: Rapid calming of acute agitation, aggression, and psychotic distress within days; early sedation, orthostasis, or acute dystonia risk.',
      therapeutic: 'Weeks 3–8: Substantial stabilization of mood/psychosis/ASD irritability; early appetite surge and rapid weight gain often emerge here (Correll et al. SATIETY).',
      fullEffect: 'Weeks 8–12+: Maintenance stabilization; ongoing vigilance required for metabolic syndrome, prolactin elevation, and late-onset movement disorders.',
    },
    anticipatedImprovements: [
      'Marked reduction in severe impulsive aggression, self-injurious behavior, or manic/psychotic disorganization',
      'Restored behavioral safety enabling participation in home, school, and structured therapy',
      'Decreased sensory/affective flooding in high-acuity presentations',
    ],
    commonSideEffects: [
      'Significant appetite increase, rapid weight gain, dyslipidemia, and insulin resistance (youth are disproportionately vulnerable)',
      'Hyperprolactinemia: amenorrhea/irregular periods, galactorrhea, breast tenderness, adolescent gynecomastia',
      'Sedation, daytime fatigue, drooling/hypersalivation, and dose-dependent EPS (stiffness, akathisia)',
    ],
    redFlagsUrgent: [
      'Acute dystonic reaction (sudden painful neck twist/torticollis, upward-locked eyes/oculogyric crisis, tongue spasm) = IMMEDIATE ER/medical emergency',
      'Akathisia (unbearable inner restlessness + pacing -> acute suicide/agitation risk) or Neuroleptic Malignant Syndrome (fever, lead-pipe rigidity, autonomic instability, confusion = 911)',
      'Amenorrhea, galactorrhea, gynecomastia, involuntary lip/tongue movements (tardive dyskinesia), or rapid weight gain triggering compensatory eating-disorder restriction',
    ],
    therapyInteractionPearls: [
      'Apply strict ED-SAFE, weight-neutral framing around rapid SGA weight gain—externalize metabolic effects as biology, never prescribe calorie restriction, and screen for hidden meal-skipping.',
      'Proactively inquire about menstrual regularity and breast changes with adolescents/parents (they rarely know amenorrhea is tied to risperidone prolactin elevation).',
      'Encourage families to keep regular prescriber metabolic labs (fasting glucose/HbA1c, lipids, BMI, AIMS movement checks).',
    ],
    developmentalNotes: {
      child:
        'Ages 5–11 (especially in ASD) experience some of the steepest antipsychotic weight-gain trajectories; partner with parents on structured, non-punitive meal rhythms and physical play.',
      adolescent:
        'Ages 12–17 face intense body-image shame from gynecomastia or weight gain, driving silent discontinuation or restrictive eating—address directly with compassion and prompt prescriber coordination.',
      youngAdult:
        'Ages 18–26 require monitoring for sexual dysfunction (prolactin-mediated), metabolic drift, and early subtle tardive dyskinesia movements.',
    },
    prescriberBridgeScript:
      'SITUATION (ROI on file): Behavioral & tolerability update for [Client] on risperidone [dose]. Target aggression/mood symptoms have improved markedly. Flagging two observations for medical review: [e.g., 3-month amenorrhea / rapid weight gain with emerging lunch skipping / new motor restlessness]. No acute dystonia or SI. Requesting your medical guidance and lab coordination.',
  },
  {
    id: 'aripiprazole',
    genericName: 'Aripiprazole',
    brandExamples: ['Abilify'],
    medClass: 'Atypical Antipsychotic',
    youthFdaContext:
      'FDA-approved for ASD irritability (ages 6+), Tourette Disorder (ages 6+), Bipolar I mania (ages 10+), Schizophrenia (ages 13+), and adult MDD augmentation (18+).',
    primaryTargets: ['ASD Irritability & Tourette Disorder', 'Pediatric Bipolar I & Psychosis', 'Treatment-Resistant MDD Augmentation (YA / off-label teens)'],
    mechanismBrief:
      'Dopamine D2 and 5-HT1A partial agonist with 5-HT2A antagonism ("dopamine system stabilizer") and long half-life (~75 hours); prolactin-sparing and lower metabolic burden than olanzapine/quetiapine, but notably HIGH akathisia risk.',
    onsetTimeline: {
      early: 'Days 1–14: Early behavioral calming or mild activating restlessness; AKATHISIA frequently emerges within Days 3–14 of initiation or dose escalation.',
      therapeutic: 'Weeks 3–8: Clear reduction in irritability, tics, manic symptoms, or SSRI-refractory depressive severity.',
      fullEffect: 'Weeks 8–12+: Steady maintenance; continue monitoring subtle weight drift (youth still gain weight on aripiprazole!) and movement signs.',
    },
    anticipatedImprovements: [
      'Rapid augmentation lift in SSRI-resistant depression (often within 1–3 weeks)',
      'Decreased severe irritability, manic cycling, or motor/vocal tic intensity',
      'Lower prolactin elevation and typically less heavy sedation than risperidone/quetiapine',
    ],
    commonSideEffects: [
      'AKATHISIA (subjective inner motor restlessness, pacing, "crawling out of skin")—very common and frequently misread as worsening anxiety!',
      'Mild-to-moderate weight gain in youth (SATIETY showed clinically meaningful pediatric weight gain despite "weight-neutral" adult reputation)',
      'Nausea, mild insomnia or mild drowsiness, headache',
    ],
    redFlagsUrgent: [
      'Acute AKATHISIA accompanied by distress, agitation, or acute suicidal desperation (urgent same-day prescriber contact + safety planning)',
      'Rare impulse-control urges (compulsive gambling, shopping, hypersexuality, binge eating—FDA warning on D2 partial agonists)',
      'Acute dystonia, tardive dyskinesia (involuntary facial/limb movements), or Neuroleptic Malignant Syndrome (fever + rigidity = emergency)',
    ],
    therapyInteractionPearls: [
      'THE #1 PSYCHOLOGIST RULE ON ARIPIPRAZOLE: If anxiety/agitation "explodes" within 1–3 weeks of starting or increasing Abilify, suspect AKATHISIA first—NEVER treat dopamine-mediated restlessness with interoceptive exposure or "sit still and breathe."',
      'Do not assume aripiprazole is "weight-neutral" in children/teens—use ED-safe framing and verify prescriber metabolic tracking.',
      'In young adults, screen discreetly for sudden uncharacteristic compulsive spending/gambling/binge urges.',
    ],
    developmentalNotes: {
      child:
        'Ages 6–11 often display akathisia as frantic pacing, kicking legs at bedtime, or sudden screaming—ask directly whether their legs feel an unstoppable motor inside.',
      adolescent:
        'Ages 12–17 may call akathisia "horrible panic" and abruptly stop the medication; validating it as a reversible side effect and contacting the prescriber rapidly saves the alliance.',
      youngAdult:
        'Ages 18–26 receiving low-dose aripiprazole for MDD augmentation experience high akathisia sensitivity—track Barnes-style inner restlessness closely across Weeks 1–3.',
    },
    prescriberBridgeScript:
      'SITUATION (Urgent Same-Day Flag; ROI on file): Contacting you regarding [Client], Day [X] after starting/increasing aripiprazole to [dose]. Client presents with intense subjective inner restlessness ("crawling out of skin") and inability to sit still/leg pacing, without typical panic cognitions—raising strong concern for acute akathisia. C-SSRS status: [details + safety plan]. Requesting same-day medical review.',
  },
  {
    id: 'quetiapine',
    genericName: 'Quetiapine',
    brandExamples: ['Seroquel', 'Seroquel XR'],
    medClass: 'Atypical Antipsychotic',
    youthFdaContext:
      'FDA-approved for Bipolar I mania (ages 10+) and Schizophrenia (ages 13+); adult FDA approval for Bipolar depression and MDD augmentation. Frequently misused off-label at low doses for insomnia despite metabolic risks.',
    primaryTargets: ['Bipolar Depression & Bipolar Mania', 'Schizophrenia / Psychosis', 'Severe Treatment-Resistant Mood Augmentation'],
    mechanismBrief:
      'Dose-dependent receptor profile: potent H1 antihistamine sedation at low doses (25–100mg), adding 5-HT2A/alpha-1 and norquetiapine NET inhibition at mid doses (150–300mg), and antipsychotic D2 blockade at higher doses (400–800mg); lowest EPS/akathisia risk among SGAs but HIGH metabolic burden.',
    onsetTimeline: {
      early: 'Days 1–14: Pronounced sedation, morning grogginess, orthostatic dizziness, dry mouth, and rapid evening carbohydrate/appetite cravings.',
      therapeutic: 'Weeks 3–8: Stabilization of bipolar depressive/manic mood episodes and psychotic symptoms.',
      fullEffect: 'Weeks 8–12+: Full mood maintenance paired with strict metabolic monitoring.',
    },
    anticipatedImprovements: [
      'Rapid restoration of sleep continuity during acute manic or agitated depressive episodes',
      'Reduction in bipolar depressive despair and mood cycling',
      'Lower motor EPS/akathisia burden for youth who failed risperidone or aripiprazole due to movement side effects',
    ],
    commonSideEffects: [
      'Heavy sedation, morning cognitive fog/hangover, and orthostatic lightheadedness',
      'HIGH metabolic risk: pronounced evening appetite surge ("sleep-eating"/carb cravings), rapid weight gain, dyslipidemia, insulin resistance',
      'Dry mouth, constipation',
    ],
    redFlagsUrgent: [
      'Rapid metabolic deterioration (steep weight gain, excessive thirst/urination signaling hyperglycemia/new-onset diabetes)',
      'Severe orthostatic syncope/falls upon standing at night, or cardiac QTc risk in overdose/polypharmacy',
      'Rare NMS (fever, rigidity, confusion) or emerging tardive dyskinesia / withdrawal rebound insomnia if stopped abruptly',
    ],
    therapyInteractionPearls: [
      'Address late-night H1-driven hunger surges with zero shame (ED-safe framing)—explain the biological histamine/serotonin mechanism and help structure evening routines while ensuring prescriber metabolic lab monitoring.',
      'If morning grogginess impairs first-period classes or CBT attention, log exact wake-up impairment and ingestion time for the prescriber.',
      'Watch for off-label low-dose insomnia use replacing evidence-based CBT-I; gently offer CBT-I alongside medical care.',
    ],
    developmentalNotes: {
      child:
        'Ages 10–11 (FDA Bipolar I) show rapid pediatric weight/lipid shifts (SATIETY cohort) and heavy morning sedation—coordinate closely with school morning accommodations and pediatric labs.',
      adolescent:
        'Ages 12–17 struggle heavily with 7:30 AM school wake-ups if taken too late at night; track exact pill time vs. morning alertness without altering dosing.',
      youngAdult:
        'Ages 18–26 need clear counseling on severe sedation potentiation with alcohol/cannabis and avoiding abrupt self-cessation (severe rebound insomnia and nausea).',
    },
    prescriberBridgeScript:
      'SITUATION (ROI on file): Mood & tolerability update for [Client] on quetiapine [dose]. Sleep and mood stability have improved [metrics]. Flagging significant morning sedation affecting first-period attendance and intense late-evening hunger/weight distress for your medical and metabolic lab review.',
  },

  // ===========================================================================
  // MOOD STABILIZERS (2)
  // ===========================================================================
  {
    id: 'lithium',
    genericName: 'Lithium',
    brandExamples: ['Lithobid', 'Eskalith'],
    medClass: 'Mood Stabilizer',
    youthFdaContext:
      'FDA-approved for Bipolar I acute mania and maintenance (ages 7+); unique, replicated empirical evidence for direct ANTI-SUICIDE efficacy across mood disorders.',
    primaryTargets: ['Bipolar I Mania & Maintenance (7+)', 'Bipolar Depression / Cycling Prophylaxis', 'High-Risk Suicidal Mood Disorders'],
    mechanismBrief:
      'Monovalent cation modulating intracellular second-messenger cascades (GSK-3beta and inositol monophosphatase inhibition), promoting neuroprotection/BDNF and stabilizing excitatory-inhibitory neurotransmission; renally cleared identically to sodium with a NARROW therapeutic index (0.6–1.2 mEq/L).',
    onsetTimeline: {
      early: 'Days 1–14: Early stabilization of manic agitation (often 5–14 days); increased thirst/urination (polyuria/polydipsia), mild nausea, and mild fine hand tremor.',
      therapeutic: 'Weeks 3–8: Robust mood episode stabilization, reduced affective volatility, and steady serum level calibration via prescriber labs.',
      fullEffect: 'Weeks 8–12+: Durable relapse prevention and long-term anti-suicide protection.',
    },
    anticipatedImprovements: [
      'Sustained protection against manic/hypomanic relapse and severe mood swings',
      'Empirically documented reduction in suicidal behavior and lethal self-harm risk',
      'Preserved cognitive authenticity without heavy antipsychotic sedation for many youth',
    ],
    commonSideEffects: [
      'Fine, symmetric hand tremor (benign steady-state effect; distinct from toxic coarse tremor)',
      'Increased thirst (polydipsia) and frequent urination (polyuria)',
      'Mild acne flare (distressing to teens), mild GI upset, or gradual weight/thyroid (hypothyroid) shifts monitored by labs',
    ],
    redFlagsUrgent: [
      'LITHIUM TOXICITY (MEDICAL EMERGENCY / ED): Coarse shaking tremor, ataxia/unsteady gait, slurred speech, persistent vomiting/diarrhea, severe drowsiness, or confusion',
      'HIGH-RISK TOXICITY TRIGGERS: Dehydration (summer sports, GI stomach bug/vomiting, poor fluid intake), drastic low-salt diets, OR OTC NSAIDs (ibuprofen/Advil, naproxen/Aleve—block renal lithium clearance!)',
      'Signs of hypothyroidism (severe fatigue, cold intolerance, depressive mimic) or severe nephrogenic diabetes insipidus (uncontrollable thirst/nocturia)',
    ],
    therapyInteractionPearls: [
      'TEACH EVERY TEEN & YOUNG ADULT THE TWO TOXICITY RULES: (1) Stay steadily hydrated during sports/heat/illness, and (2) NEVER casually take OTC ibuprofen/naproxen without prescriber/medical clearance (acetaminophen does not impair lithium clearance, though all med advice defers to prescriber).',
      'Always differentiate BENIGN fine tremor from TOXIC coarse tremor + ataxia/GI/slurred speech.',
      'Never dismiss new-onset fatigue/depression on lithium as purely psychological—verify with prescriber whether TSH/thyroid and lithium trough labs are current.',
    ],
    developmentalNotes: {
      child:
        'Ages 7–11 need school bathroom-pass accommodations (polyuria) and teacher/coach hydration protocols during recess and sports.',
      adolescent:
        'Ages 12–17 may secretly stop lithium due to acne flares or hand tremor in sports/art—screen proactively and validate before non-adherence triggers manic rebound.',
      youngAdult:
        'Ages 18–26 face high toxicity risk from college binge drinking (dehydration + vomiting), hangover ibuprofen use, and skipped trough lab draws—build pragmatic harm-reduction and lab routines.',
    },
    prescriberBridgeScript:
      'SITUATION ([Routine / URGENT]; ROI on file): Update for [Client] on lithium [dose]. [Routine: Mood stability strong; client notes bothersome fine tremor/acne affecting adherence—flagging for review.] [Urgent: Following humid athletic practice and OTC ibuprofen use, client presents with coarse tremor, nausea, and unsteady gait—advised immediate ED/medical evaluation for suspected lithium toxicity.]',
  },
  {
    id: 'lamotrigine',
    genericName: 'Lamotrigine',
    brandExamples: ['Lamictal'],
    medClass: 'Mood Stabilizer',
    youthFdaContext:
      'FDA-approved for Bipolar I maintenance in adults (18+; especially effective delaying depressive episodes) and pediatric epilepsy (ages 2+); commonly used off-label in adolescent bipolar depression.',
    primaryTargets: ['Bipolar Depression Prophylaxis & Maintenance', 'Bipolar II Depressive Cycling', 'Mood Stabilization with Minimal Weight/Sedation Burden'],
    mechanismBrief:
      'Voltage-gated sodium channel blocker reducing presynaptic glutamate release in corticolimbic circuits; requires mandatory slow multi-week titration (typically 5–6+ weeks) to minimize severe dermatologic hypersensitivity.',
    onsetTimeline: {
      early: 'Days 1–14: Sub-therapeutic titration phase (minimal mood effect yet); CRITICAL surveillance window for any emerging skin rash or flu-like prodrome.',
      therapeutic: 'Weeks 3–8: Slow titration continues toward target dose; gradual softening of depressive lows often begins Weeks 5–8 (peak SJS rash risk spans Weeks 2–8).',
      fullEffect: 'Weeks 8–12+: Full stabilization of depressive floor with remarkably low sedation and weight-neutral profile.',
    },
    anticipatedImprovements: [
      'Reduced frequency and depth of bipolar depressive episodes ("lifting the floor")',
      'High cognitive clarity with minimal sedation, emotional blunting, or metabolic weight gain',
      'Improved long-term adherence among weight- and cognition-conscious teens and young adults',
    ],
    commonSideEffects: [
      'Mild headache, dizziness, or subtle blurred vision during titration steps',
      'Mild nausea or transient insomnia/vivid dreams',
      'Benign rashes occur (~5–10%)—yet CANNOT be clinically distinguished safely from early SJS by a therapist!',
    ],
    redFlagsUrgent: [
      'ANY NEW UNEXPLAINED RASH (especially Weeks 2–8 of titration or after dose increases) = SAME-DAY PRESCRIBER OR URGENT MEDICAL EVALUATION to rule out Stevens-Johnson Syndrome (SJS/TEN) or DRESS!',
      'Emergency ED indicators with rash: fever, sore throat, swollen lymph nodes, facial swelling, eye burning, or mouth/genital sores',
      'MISSED >3–5 CONSECUTIVE DAYS: Client MUST NOT restart their full target dose independently (restarting full dose sharply spikes SJS risk; prescriber must re-titrate from start)',
    ],
    therapyInteractionPearls: [
      'Enforce the NON-NEGOTIABLE RASH RULE: never dismiss a pink rash as "laundry detergent" or advise waiting until next week’s appointment—escalate same-day.',
      'Pre-educate young adults and teens on the "5-Day Gap Rule": if they forget pills for 5+ days over a trip, they must call their prescriber BEFORE taking another pill rather than jumping back to 100–200mg.',
      'Note that estrogen-containing oral contraceptives significantly lower lamotrigine blood levels (and pill-free placebo weeks raise them)—flag contraceptive changes for prescriber awareness.',
    ],
    developmentalNotes: {
      child:
        'Uncommon for psychiatric indications in ages 6–11 (more common in pediatric neurology); caregivers require written visual rash-action instructions from the prescriber.',
      adolescent:
        'Ages 12–17 require patience during the slow 5–6 week titration (mood won’t shift in Week 2) and clear caregiver involvement in daily skin/adherence tracking.',
      youngAdult:
        'Ages 18–26 appreciate its weight-neutral, non-sedating profile; explicitly review the 5-day missed-dose re-titration rule and estrogen-contraceptive interaction awareness.',
    },
    prescriberBridgeScript:
      'SITUATION (URGENT Same-Day Rash Flag; ROI on file): [Client], currently on Week [X] of lamotrigine titration ([dose]), presented in session today with a new blotchy rash on [location] starting [time], [with/without sore throat or fever]. I paused routine session work, made zero dosing instructions, and instructed [client/caregiver] to obtain immediate same-day evaluation with you or urgent care/ED.',
  },

  // ===========================================================================
  // ANXIOLYTIC & SLEEP AGENTS (3)
  // ===========================================================================
  {
    id: 'hydroxyzine',
    genericName: 'Hydroxyzine',
    brandExamples: ['Vistaril', 'Atarax'],
    medClass: 'Anxiolytic & Sleep',
    youthFdaContext:
      'FDA-approved for symptomatic relief of anxiety and tension in children, adolescents, and adults; widely prescribed non-addictive PRN alternative to benzodiazepines.',
    primaryTargets: ['Acute Situational Anxiety Spikes (PRN)', 'Short-Term Sleep-Onset Support', 'Non-Controlled Bridge During SSRI Onset'],
    mechanismBrief:
      'First-generation histamine H1 receptor inverse agonist with modest 5-HT2A and mild anticholinergic activity; produces rapid peripheral/central calming within 15–60 minutes without GABA-A dependence.',
    onsetTimeline: {
      early: 'Days 1–14: Rapid acute somatic calming and drowsiness within 15–60 minutes of each dose; duration ~4–6 hours.',
      therapeutic: 'Weeks 3–8: Used PRN or short-term rather than as a curative maintenance treatment; tolerance to sedating effect may emerge with heavy daily use.',
      fullEffect: 'Weeks 8–12+: Not a standalone long-term curative agent for anxiety/OCD; typically tapered or faded as SSRI and CBT/ERP take hold.',
    },
    anticipatedImprovements: [
      'Rapid dampening of acute somatic distress and autonomic surging without addiction risk',
      'Short-term sleep-onset assistance during acute crises or early SSRI insomnia',
      'Safer acute bridge than benzodiazepines in youth and young adults with substance-use risk',
    ],
    commonSideEffects: [
      'Daytime sedation, sluggishness, and mild cognitive/reaction-time slowing',
      'Anticholinergic effects: dry mouth, mild constipation, occasional blurred vision',
      'Paradoxical irritability/restlessness (rarely in younger children)',
    ],
    redFlagsUrgent: [
      'Significant oversedation, confusion, or impaired driving/school safety (especially if combined with alcohol or other sedatives)',
      'Cardiac syncope/palpitations in youth with known congenital long-QT syndrome or multiple QTc-prolonging meds',
      'Functional/therapeutic red flag: escalating reflexive PRN dosing before every stressor, converting hydroxyzine into an exposure-blocking safety behavior',
    ],
    therapyInteractionPearls: [
      'Even though hydroxyzine is non-addictive and non-benzodiazepine, taking it reflexively BEFORE or DURING CBT/ERP exposures still functions as a psychological safety signal ("I only survived because of Vistaril") that blunts expectancy violation.',
      'Coordinate transparently with the prescriber (via ROI) so PRN hydroxyzine supports crisis stabilization while planned ERP trials occur unmedicated by rescue agents.',
      'In teens using it nightly for sleep, integrate CBT-I so behavioral sleep drive replaces antihistamine dependence.',
    ],
    developmentalNotes: {
      child:
        'Ages 6–11 may show grogginess or occasional paradoxical agitation; coach parents (SPACE-informed) so offering hydroxyzine does not become an automatic accommodation ritual.',
      adolescent:
        'Ages 12–17 need practical caution around school-day sedation (taking it before morning classes can impair test performance) and driving drowsiness.',
      youngAdult:
        'Ages 18–26 should avoid combining with alcohol/cannabis (additive CNS sedation) and work collaboratively to fade PRN pocket-reliance during panic/agoraphobia exposures.',
    },
    prescriberBridgeScript:
      'SITUATION (ROI on file): ERP coordination note for [Client] using hydroxyzine [dose] PRN alongside [SSRI/therapy]. Client is currently using PRN doses [X] times/week, including right before planned home exposures, which appears to act as a safety signal during fear-extinction practice. Wanted to share this observation so we can align our behavioral ERP plan with your medical guidance.',
  },
  {
    id: 'buspirone',
    genericName: 'Buspirone',
    brandExamples: ['BuSpar'],
    medClass: 'Anxiolytic & Sleep',
    youthFdaContext:
      'FDA-approved for adult GAD (18+); frequently prescribed off-label in adolescents/young adults as a non-sedating, non-habit-forming GAD monotherapy or SSRI adjunct (note pediatric RCTs showed mixed monotherapy efficacy vs. SSRIs).',
    primaryTargets: ['Generalized Anxiety Disorder (Scheduled Daily)', 'SSRI Augmentation for Residual Worry or Sexual Side Effects', 'Anxiety in Youth/YA with Substance-Use Risk'],
    mechanismBrief:
      'Selective serotonin 5-HT1A receptor partial agonist (presynaptic autoreceptor desensitization + postsynaptic modulation); zero GABAergic activity, zero sedation/dependence, and NO immediate PRN panic effect.',
    onsetTimeline: {
      early: 'Days 1–14: Mild transient dizziness, lightheadedness, headache, or nausea (especially 30–60 min after dosing); NO acute anxiolytic relief yet.',
      therapeutic: 'Weeks 3–8: Gradual softening of chronic cognitive worry and anticipatory tension with consistent twice- or three-times-daily scheduled dosing.',
      fullEffect: 'Weeks 8–12+: Full steady-state GAD attenuation (often assessed after 4–8 weeks at adequate total daily dose).',
    },
    anticipatedImprovements: [
      'Subtle, clear-headed reduction in chronic generalized worry without sedation or cognitive blunting',
      'Zero abuse liability, zero withdrawal syndrome, and zero interference with CBT fear-extinction memory',
      'Occasional secondary benefit in mitigating SSRI-induced sexual dysfunction in young adults',
    ],
    commonSideEffects: [
      'Brief lightheadedness, dizziness, or "woozy" sensation 30–60 min post-dose (often minimized by consistent food timing)',
      'Mild headache, nausea, or subtle restlessness',
      'Adherence friction from BID/TID scheduled dosing',
    ],
    redFlagsUrgent: [
      'Serotonin syndrome risk (rare, monitor if combined with multiple serotonergic agents: fever, diaphoresis, hyperreflexia, agitation)',
      'Clinical treatment-failure pitfall: client taking buspirone PRN right before panic/exams and concluding "anxiety meds don’t work for me"',
      'Emerging hypomania/agitation (uncommon but warranting prescriber notice in bipolar-spectrum youth)',
    ],
    therapyInteractionPearls: [
      'ALWAYS verify HOW the client takes buspirone—one of the highest-frequency preventable medication failures is a teen/young adult taking buspirone PRN during panic attacks.',
      'Because buspirone does NOT impair memory consolidation or produce sedating rescue relief, it pairs cleanly with CBT/ERP exposures.',
      'Use behavioral adherence anchors (linking BID doses to brushing teeth/meals) since food alters bioavailability—consistency with or without food matters.',
    ],
    developmentalNotes: {
      child:
        'Limited pediatric efficacy data compared to SSRIs in ages 6–11; if prescribed, emphasize scheduled daily caregiver dosing and monitor dizziness.',
      adolescent:
        'Ages 12–17 struggle most with twice-daily adherence and expecting immediate calm—clarify the 2–4+ week scheduled mechanism early.',
      youngAdult:
        'Ages 18–26 value its non-sedating, alcohol-safer (no severe benzo respiratory synergy), zero-dependence profile; great candidate for consistent CBT-GAD pairing.',
    },
    prescriberBridgeScript:
      'SITUATION (ROI on file): Adherence & symptom check-in for [Client] prescribed buspirone [dose]. In session today I learned client has been taking it only PRN before exams rather than daily as prescribed, contributing to perceived lack of benefit. I provided basic psychoeducation on its scheduled mechanism without altering dosing and encouraged them to confirm their exact schedule with you.',
  },
  {
    id: 'propranolol',
    genericName: 'Propranolol',
    brandExamples: ['Inderal'],
    medClass: 'Anxiolytic & Sleep',
    youthFdaContext:
      'FDA-approved for cardiovascular/migraine/essential tremor indications; widely used off-label in adolescents and young adults for situational performance anxiety (public speaking, auditions, test tremor) and antipsychotic-induced akathisia.',
    primaryTargets: ['Situational Performance Anxiety (Peripheral Somatic Symptoms)', 'Antipsychotic-Induced Akathisia (Prescriber-Managed)', 'Somatic Palpitations / Tremor'],
    mechanismBrief:
      'Lipophilic, non-selective beta-1 and beta-2 adrenergic receptor antagonist—blocks peripheral epinephrine/norepinephrine signaling to rapidly blunt tachycardia, sweating, voice quaver, and hand tremor within 30–60 minutes without directly altering central cognitive worry.',
    onsetTimeline: {
      early: 'Days 1–14: Acute peripheral autonomic blunting within 30–60 min of PRN ingestion (duration ~3–6 hrs); mild fatigue or cool extremities.',
      therapeutic: 'Weeks 3–8: Breaks the somatic feedback loop ("my hand stops shaking -> I stop spiraling about looking nervous") in focal performance settings.',
      fullEffect: 'Weeks 8–12+: Best used selectively for focal performance events or prescriber-directed akathisia rather than daily generalized anxiety treatment.',
    },
    anticipatedImprovements: [
      'Rapid quieting of visible shaking hands, racing heart, and trembling voice during speeches/auditions',
      'Non-sedating, non-addictive option that preserves cognitive sharpness during performances',
      'Rapid relief of antipsychotic-induced akathisia when prescribed by psychiatry',
    ],
    commonSideEffects: [
      'Mild fatigue, lightheadedness, or lowered exercise tolerance',
      'Cold hands/feet or mild dizziness upon standing',
      'Vivid dreams or sleep disturbance if taken late at night',
    ],
    redFlagsUrgent: [
      'ASTHMA / REACTIVE AIRWAY BRONCHOSPASM: Non-selective beta-2 blockade can trigger acute wheezing/asthma attack—CRITICAL contraindication awareness!',
      'Bradycardia, hypotension/syncope, or severe medical hazard in youth/young adults with RESTRICTIVE EATING DISORDERS (already bradycardic/orthostatic!)',
      'Abrupt discontinuation after high-dose DAILY use can trigger rebound tachycardia/hypertension (PRN low-dose use does not, but daily regimens require prescriber taper)',
    ],
    therapyInteractionPearls: [
      'Clarify realistic scope: propranolol quiets a pounding heart and shaky hands, NOT catastrophic thoughts—pair with CBT cognitive flexibility and exposure.',
      'In social anxiety disorder (generalized), monitor that PRN propranolol doesn’t become an indispensable safety crutch preventing clients from learning they can tolerate physiological arousal.',
      'ED & ASTHMA SCREENING PEARL: If a client with asthma history or anorexia/restrictive eating mentions wanting or taking propranolol, flag immediately for medical/prescriber safety review.',
    ],
    developmentalNotes: {
      child:
        'Rarely used for anxiety in ages 6–11; if encountered medically (migraine/cardiac), note potential fatigue or exercise-tolerance shifts.',
      adolescent:
        'Ages 12–17 (e.g., musicians, debaters, athletes) need awareness of reduced peak athletic heart-rate capacity and strict asthma/ED-bradycardia medical screening.',
      youngAdult:
        'Ages 18–26 commonly request propranolol for college presentations/interviews; reinforce medical evaluation prior to use (never borrowing a friend’s pills) and integrate exposure confidence-building.',
    },
    prescriberBridgeScript:
      'SITUATION (ROI on file): Coordination note for [Client] using PRN propranolol [dose] for performance anxiety. Peripheral tremor/palpitations are well-blunted during presentations; client also mentioned [e.g., childhood asthma/inhaler use / lightheadedness on standing / emerging restrictive eating]. Flagging promptly for your medical safety review.',
  },
];

// =============================================================================
// 5 COPY-READY PRESCRIBER COMMUNICATION TEMPLATES (NON-PRESCRIBING SCOPE)
// =============================================================================
export const PRESCRIBER_TEMPLATES: PrescriberTemplate[] = [
  {
    id: 'tpl-activation-escalation',
    title: 'Activation / Side-Effect Escalation (Same-Day SBAR)',
    scenario:
      'Youth or young adult develops acute restlessness, insomnia, irritability, or disinhibition within Days 1–21 of starting or increasing an SSRI/SNRI.',
    whenToUse:
      'Use for same-day phone or urgent portal outreach when behavioral activation, sleep collapse, or early FDA boxed-warning signals emerge.',
    templateText: `URGENT SAME-DAY CLINICAL UPDATE (Signed ROI on file)
Patient: [Client Name] | DOB: [MM/DD/YYYY]
Current Regimen (per family/chart): [Medication, dose, start date & most recent titration date]

SITUATION:
Reaching out same-day regarding acute behavioral/somatic changes emerging [X] days after [starting / increasing] [Medication] to [dose].

BACKGROUND:
Baseline pre-medication scores ([Date]): [e.g., PHQ-9A = X, SCARED = Y, C-SSRS = negative]. Client tolerated [prior dose] for [X weeks] and attends weekly [CBT/ERP/ACT] therapy.

ASSESSMENT (Objective Session Observations):
- Sleep & Energy: [e.g., Sleeping X hrs/night, waking at 2 AM feeling "wired AND exhausted" — preserved need for sleep]
- Motor / Affective Signals: [e.g., Noticeable leg restlessness, rapid fidgeting, snapping irritability, silliness/disinhibition]
- Bipolar Screen Context: [e.g., Denies grandiosity, euphoric mood, or decreased need for sleep; family bipolar history negative/positive]
- Suicide Risk (C-SSRS): [e.g., Denies active SI/plan/intent; OR fleeting passive SI noted — safety plan updated with caregivers tonight]

COLLABORATIVE REQUEST:
I made no dosing recommendations and advised [client/caregivers] to await your direct medical guidance. Could your team connect with the family today regarding medical evaluation/next steps? I can be reached directly at [Phone] between [Hours].`,
  },
  {
    id: 'tpl-week6-efficacy',
    title: 'Baseline-to-Week-6 Efficacy Trajectory Update',
    scenario:
      'Structured 4-to-8-week routine progress summary ahead of a pediatrician or psychiatrist medication follow-up.',
    whenToUse:
      'Send 3–5 days before scheduled med checks so the prescriber has validated symptom deltas and functional outcomes beyond a brief office visit.',
    templateText: `ROUTINE MEDICATION FOLLOW-UP UPDATE (Signed ROI on file)
Patient: [Client Name] | DOB: [MM/DD/YYYY]
Medication & Timeline: [Medication, current dose, started MM/DD/YYYY, Week X at current dose]

SITUATION:
Sharing a concise baseline-to-Week-[X] behavioral and rating-scale update ahead of [Client]’s upcoming medical follow-up on [Date].

BACKGROUND & PSYCHOTHERAPY:
[Client] is engaging in weekly [CBT / ERP / ACT / DBT + parent support] targeting [primary diagnoses/goals].

OBJECTIVE TRAJECTORY (Baseline -> Current):
- Validated Scales: [e.g., SCARED 41 -> 28; PHQ-9A 16 -> 10; CY-BOCS 25 -> 19]
- Functional Gains: [e.g., School attendance improved from 2/5 to 5/5 days; reduced evening reassurance rituals; improved morning routine]
- Residual Targets: [e.g., Persistent anticipatory panic around exams / residual sleep-onset delay of 60 min]
- Observed Tolerability & Safety: [e.g., Mild Week-1 nausea resolved; appetite/sleep stable; emotional blunting denied; C-SSRS negative]

COLLABORATIVE REQUEST:
Sharing these metrics to support your medical decision-making at the upcoming visit. Please let me know if there are specific behavioral targets or side effects you would like me to track over the next 4–6 weeks. Direct line: [Phone].`,
  },
  {
    id: 'tpl-stimulant-rebound',
    title: 'Stimulant Rebound & School-Day Coverage Observation',
    scenario:
      'Differentiating peak-dose blunting, late-afternoon rebound crash, and sleep-onset latency using clock-time behavioral logs.',
    whenToUse:
      'Use after 2–4 weeks of stimulant initiation or dose adjustment when caregivers report afternoon meltdowns, appetite dips, or bedtime delays.',
    templateText: `TIME-ANCHORED ADHD MONITORING UPDATE (Signed ROI on file)
Patient: [Client Name] | DOB: [MM/DD/YYYY]
Current ADHD Regimen: [Medication, dose, typical ingestion time: e.g., 7:15 AM]

SITUATION:
Sharing a 7-day clock-anchored behavioral log from home and school to assist your review of [Client]’s daytime coverage and late-afternoon transitions.

CLOCK-TIME OBSERVATIONS:
- Morning Onset ([e.g., 8:00–11:30 AM]): [e.g., Strong classroom task initiation, teacher Vanderbilt improved from X to Y; warm/engaged affect — no midday "zombie" blunting]
- Midday Appetite & Vitals Context: [e.g., Eats robust breakfast pre-dose; skips ~75% of school lunch; eats hearty dinner/evening snack]
- Late-Afternoon Window ([e.g., 3:45–4:45 PM]): [e.g., Acute 45-min window of tearful irritability/sensory overwhelm exceeding pre-med baseline, followed by spontaneous return to calm baseline by 5:30 PM — pattern consistent with rebound vs. baseline wear-off]
- Bedtime / Sleep Latency: [e.g., Falls asleep by 9:15 PM (unchanged from baseline) / OR delayed 90 min past baseline]
- Comorbid Signals: [e.g., Tics unchanged from baseline; caffeine intake audited and minimized]

BEHAVIORAL SCAFFOLDING IN PLACE:
We have implemented an immediate post-school protein snack, 30-minute low-demand decompression window before homework, and ED-safe evening fueling.

COLLABORATIVE REQUEST:
Sharing these timestamps for your medical assessment of formulation/coverage timing. Happy to collect post-adjustment Vanderbilt/clock logs following your next visit. Direct line: [Phone].`,
  },
  {
    id: 'tpl-akathisia-urgent',
    title: 'Suspected Akathisia / Urgent Medical Rule-Out',
    scenario:
      'Client on an atypical antipsychotic (especially aripiprazole, lurasidone, risperidone) or SSRI develops acute inner restlessness, pacing, or other urgent medical red flags (rash, toxicity, dystonia).',
    whenToUse:
      'Use immediately (same-day phone + written SBAR) whenever akathisia, lamotrigine rash, lithium toxicity cues, or acute EPS are suspected.',
    templateText: `URGENT MEDICAL RULE-OUT / SAME-DAY ESCALATION (Signed ROI on file)
Patient: [Client Name] | DOB: [MM/DD/YYYY]
Medication & Recent Change: [Medication, dose, initiated/increased on MM/DD/YYYY]

SITUATION:
Contacting you urgently regarding acute somatic/motor symptoms observed in session today ([Date/Time]) raising concern for [suspected acute akathisia / new rash during lamotrigine titration / suspected lithium toxicity / acute EPS].

OBJECTIVE OBSERVATIONS:
- Temporal Link: Emerged [X days] following [initiation / titration / dehydration + OTC NSAID exposure].
- Specific Presentation: [e.g., Intense subjective inner restlessness ("wanting to jump out of my skin"), continuous pacing and leg shifting in session, absence of typical cognitive panic triggers — OR detailed description of rash location + fever/sore throat / coarse tremor + ataxia].
- Safety & Risk Status: [e.g., Acute distress elevated passive/active SI on C-SSRS — collaborative safety plan active; OR advised immediate urgent care / ED evaluation].

IMMEDIATE ACTIONS TAKEN (Within Psychology Scope):
- Paused routine psychotherapy/exposure interventions.
- Validated somatic distress and made NO independent dosing or medication-stoppage directives.
- Directed [client/caregiver] to [contact your clinic immediately today / proceed to Urgent Care or ED for same-day medical evaluation].

COLLABORATIVE REQUEST:
Requesting urgent medical review and confirmation of next steps. Please reach me directly at [Phone] or via secure portal.`,
  },
  {
    id: 'tpl-med-exposure-coord',
    title: 'Medication + Exposure / CBT Coordination Note',
    scenario:
      'Aligning PRN anxiolytics (benzodiazepines, hydroxyzine, propranolol) or maintenance OCD/anxiety pharmacotherapy with active ERP / inhibitory-learning exposures.',
    whenToUse:
      'Use when PRN rescue pills are being taken right before exposures or when coordinating timing of intensive ERP/CBT-I with medical care.',
    templateText: `PSYCHOTHERAPY & PHARMACOTHERAPY COORDINATION NOTE (Signed ROI on file)
Patient: [Client Name] | DOB: [MM/DD/YYYY]
Active Regimen: [Maintenance med + PRN med/dose]

SITUATION:
Reaching out to coordinate our upcoming [ERP / CBT for Panic / CBT-I] phase with [Client]’s current medication plan so both arms of treatment reinforce each other seamlessly.

CLINICAL CONTEXT & OBSERVATIONS:
- Current Phase: [Client] has completed psychoeducation/hierarchy building and is transitioning into [in-vivo / interoceptive / response-prevention exposures] targeting [specific fears/rituals].
- Specific Interaction Observed: [Client] reports taking [PRN lorazepam / hydroxyzine / propranolol] prior to [X of Y] exposure tasks (or carrying it as a rescue safety signal). From an inhibitory-learning standpoint, pairing rescue agents with planned exposures can attenuate expectancy violation ("I only survived because of the pill").
- Scope Alignment: I emphasized to [Client] that all medication decisions belong exclusively with you and made zero changes to their prescribed regimen.

COLLABORATIVE REQUEST:
Would you be open to a brief 5-minute call or portal exchange so we can align on a unified, medically safe guidance plan for PRN use around scheduled therapy exposures? I am also happy to share biweekly [CY-BOCS / PDSS / SCARED] ratings to track combined response. Best direct line: [Phone].`,
  },
];
