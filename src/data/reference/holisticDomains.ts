import type { HolisticDomain } from '../../types/reference';

export const HOLISTIC_DOMAINS: HolisticDomain[] = [
  {
    id: 'sleep-circadian',
    domain: 'Sleep & Circadian Rhythm',
    tagline: 'Stabilize Process C & Process S before diagnosing treatment resistance or ADHD',
    evidenceSummary:
      'Adolescent CBT-I and circadian chronotherapy yield moderate-to-large reductions in insomnia severity, depressive symptoms, and emotional lability (Blake et al., 2017; Gradisar et al., 2011). Chronic weekday sleep restriction (<6.5h) and >2-hour weekend social jetlag directly mimic MDD irritability, emotional dysregulation, and ADHD executive dysfunction.',
    mechanism:
      'Puberty induces a ~2-hour delay in Dim Light Melatonin Onset (DLMO) via the suprachiasmatic nucleus (Process C) paired with slower waking adenosine accumulation (Process S). Morning bright light (melanopsin ipRGCs) shifts the Phase-Response Curve earlier, whereas evening bright screens and weekend noon wake-ins shift DLMO progressively later and fragment REM-dependent emotional memory consolidation.',
    screeningQuestions: [
      '"Walk me through your sleep on a typical Tuesday versus a Saturday—or during summer break when nobody wakes you up. When do you naturally fall asleep and wake up, and how do you feel on that schedule?"',
      '"How long do you usually lie awake in bed before falling asleep—and what are you doing or thinking during that window?"',
      '"What caffeine, energy drinks, pre-workouts, nicotine, or OTC sleep aids/gummies are you taking, and at what exact times?"',
      '"Does anyone ever notice snoring, gasping, restless/kicking legs, or ‘creepy-crawly’ calf sensations at night?"',
    ],
    medicalRuleOuts: [
      'Obstructive Sleep Apnea (OSA) / adenotonsillar hypertrophy — flag snoring, mouth breathing, witnessed pauses, morning headaches, or non-restorative sleep to pediatrician/PCP for sleep medicine evaluation.',
      'Restless Legs Syndrome (RLS) & Periodic Limb Movement Disorder — prompt PCP to evaluate serum ferritin (target often >50 ng/mL in RLS/pediatric sleep disruption, beyond CBC/hemoglobin alone).',
      'Delayed Sleep-Wake Phase Disorder (DSWPD) vs. primary mood disorder — confirm via 2-week sleep diary comparing constrained vs. unconstrained schedules.',
      'Medication-induced insomnia — coordinate with prescriber regarding late-day stimulant rebound, activating SSRIs (e.g., fluoxetine), bupropion timing, or corticosteroids.',
      'Bipolar-spectrum decreased need for sleep — differentiate feeling wired/energized on 3–4 hours of sleep (urgent prescriber/safety evaluation) from exhausted insomnia.',
    ],
    highYieldInterventions: {
      child:
        'Ages 6–11: Protect a consistent, caregiver-led 30-minute dim-light wind-down with devices docked outside the bedroom. For prolonged latency or bedtime anxiety, use gentle bedtime fading (temporarily matching bedtime to natural sleep onset, then advancing 15 min every 3–4 nights), scheduled daytime "worry time," and gradual parental "camping out" withdrawal—never aggressive adult sleep restriction.',
      adolescent:
        'Ages 12–17: De-shame pubertal phase delay first. Anchor wake time before forcing an early bedtime; cap weekend wake drift to ~60–90 min paired with 20–30 min of immediate outdoor morning light (plus optional brief 20-min early-afternoon nap during acute debt). Use gentle sleep compression (≥6.5h TIB floor) and coordinate with pediatrician if chronobiotic low-dose melatonin (typically 0.3–0.5 mg, 3–5h pre-DLMO) is clinically indicated.',
      youngAdult:
        'Ages 18–26: Establish a realistic wake anchor + morning outdoor light within 30 min of waking; taper caffeine cutoff earlier (respecting 5–7h adenosine half-life); clarify alcohol’s second-half REM fragmentation; apply true stimulus control (leave bed for dim low-arousal activity if awake >20 min) and replace midnight doomscrolling with an earlier guilt-free decompression buffer.',
    },
    clinicalSafeguards: [
      'Non-prescribing scope boundary: Never independently initiate or adjust OTC melatonin gummy or prescription sleep-aid doses (OTC pediatric gummies show wide potency variability; Cohen et al., 2023 JAMA)—educate on chronobiotic vs. hypnotic mechanisms and coordinate with the pediatrician/PCP.',
      'Orthosomnia guard: Discourage obsessive wearable sleep-score checking in anxious/perfectionistic clients; rely on 2-week subjective sleep diaries and daytime functioning rather than ring/watch staging metrics.',
      'Developmental safety floor: Avoid aggressive adult Sleep Restriction Therapy (<6.5h TIB) in youth, teen drivers, or bipolar-spectrum clients where acute sleep deprivation risks accidents or manic switching.',
    ],
    keyCitation:
      'Crowley et al. (2018) Journal of Adolescence; Auger et al. (2015) AASM CRSWD Guideline; Blake et al. (2017) Sleep Medicine Reviews; Cohen et al. (2023) JAMA.',
  },
  {
    id: 'nutritional-metabolic',
    domain: 'Nutritional & Metabolic Foundations',
    tagline: 'Rule out biological deficits and fuel brain chemistry using strictly ED-safe, additive framing',
    evidenceSummary:
      'Adjunctive Mediterranean-style dietary support demonstrated clinically meaningful antidepressant efficacy in SMILES (Jacka et al., 2017; NNT ≈ 4.1), HELFIMED (Parletta et al., 2019), and AMMEND in young men (Bayes et al., 2022). Meta-analyses (Liao et al., 2019; WFSBP/CANMAT Marx et al., 2022) support EPA-predominant omega-3 formulations (≥60% EPA) as adjunctive mood support, while subclinical iron, thyroid, B12, and Vitamin D deficits frequently mimic or worsen mood and ADHD.',
    mechanism:
      'Bidirectional microbiota-gut-brain signaling operates through vagal afferents (~80% gut-to-brain), microbial short-chain fatty acids (butyrate) regulating blood-brain barrier and microglial tone, and immune-inflammatory cascades (IL-6, TNF-α, CRP) that divert tryptophan down the kynurenine pathway away from serotonin synthesis. Concurrently, iron is an essential cofactor for tyrosine hydroxylase (dopamine synthesis), and prolonged daytime fasting triggers counter-regulatory cortisol/adrenaline surges that mimic panic and irritability.',
    screeningQuestions: [
      '"Before we talk about energy or eating at all—have you ever had periods where food rules, calorie tracking, body-shape worries, or sensory food limits felt stressful or took up a lot of headspace?"',
      '"On a typical weekday, when do you have your first real meal or snack, and are there long stretches where your brain is running on coffee or fumes?"',
      '"Are there any practical barriers to regular meals right now—like cafeteria noise, tight budget, shift hours, or stimulant appetite suppression?"',
      '"Have you noticed any physical clues like heavy afternoon crashes, cold intolerance, dizziness on standing, chronic stomach pain/bloating, hair shedding, or restless legs?"',
    ],
    medicalRuleOuts: [
      'Iron deficiency without anemia — request PCP consider serum ferritin + iron/TSAT panel (normal CBC/hemoglobin does NOT rule out depleted CNS iron stores; especially vital in menstruating teens, athletes, picky eaters, and ADHD/RLS).',
      'Thyroid dysfunction — flag fatigue, cold intolerance, constipation, weight/growth shifts, or SSRI non-response for PCP TSH (and reflex free T4) testing.',
      'Vitamin B12, Folate & Vitamin D deficiency — especially relevant in vegan/vegetarian youth, restricted/ARFID diets, or northern/indoor lifestyles.',
      'Celiac disease — flag chronic GI bloating/pain, iron deficiency, fatigue, or poor growth for PCP tTG-IgA + total IgA testing BEFORE any trial of removing gluten.',
      'Relative Energy Deficiency in Sport (RED-S) & medical instability — flag amenorrhea/oligomenorrhea, bradycardia, orthostasis, or rapid weight/growth-curve drop for urgent pediatric/PCP medical clearance.',
    ],
    highYieldInterventions: {
      child:
        'Ages 6–11: Coach caregivers in Ellyn Satter’s Division of Responsibility (parents determine what/when/where meals and snacks are served; child decides whether/how much to eat). Remove moral food labels ("junk/clean"), coordinate stimulant-friendly hearty breakfasts/evening snacks with prescribers, and refer severe sensory restriction to an ARFID-informed RD/OT.',
      adolescent:
        'Ages 12–17: Frame food purely as steady brain fuel ("going 6 hours without eating spikes adrenaline and makes 4pm anxiety twice as loud"). Problem-solve real barriers (loud cafeterias, rushed mornings) with one low-friction additive experiment (e.g., portable protein + complex-carb snack) without weight commentary or parental policing.',
      youngAdult:
        'Ages 18–26: Target regular fueling rhythm (3 meals or steady fuel anchors), budget-accessible nutrient-dense additions (frozen berries, eggs, legumes, Greek yogurt, tinned fish, nuts), and caffeine-for-meal substitution. Refer to a weight-inclusive, ED-informed Registered Dietitian when deeper nutritional rehabilitation or medical GI workup is needed.',
    },
    clinicalSafeguards: [
      'Mandatory ED-safe framing: ALWAYS screen for restrictive history, orthorexia, ARFID, and food insecurity first. Use strictly additive, weight-neutral language—NEVER label foods "toxic/inflammatory/bad," never suggest weight loss, and never prescribe elimination diets or macro/calorie tracking apps.',
      'Celiac testing integrity: Explicitly caution clients/parents NOT to eliminate gluten prior to physician-ordered celiac serology, which requires active gluten intake to avoid false negatives.',
      'Non-prescribing scope boundary: Never independently dose iron, high-dose Vitamin D, or therapeutic EPA supplements—iron carries pediatric poisoning risk and supplements interact with bleeding/medical conditions; collaborate with PCP/prescriber.',
    ],
    keyCitation:
      'Jacka et al. (2017) BMC Medicine (SMILES); Liao et al. (2019) Translational Psychiatry; Marx et al. (2022) World Journal of Biological Psychiatry (WFSBP/CANMAT); Golden et al. (2016) Pediatrics (AAP).',
  },
  {
    id: 'movement-exercise',
    domain: 'Movement & Exercise Psychiatry',
    tagline: 'Titrate autonomous, non-punitive movement to repair reward circuitry and mood',
    evidenceSummary:
      'In the landmark BMJ network meta-analysis of 218 RCTs (n = 14,170; Noetel et al., 2024), walking/jogging (g ≈ -0.62), yoga (g ≈ -0.55), and strength training (g ≈ -0.49) produced antidepressant reductions comparable to psychotherapy and SSRIs, with stronger effects at higher intensity—yet autonomy, enjoyability, and low starting friction predict sustained adherence.',
    mechanism:
      'Aerobic and resistance movement upregulate hippocampal BDNF and neuroplasticity, elevate endocannabinoid (anandamide) and monoamine signaling, lower pro-inflammatory cytokines, enhance insulin sensitivity, and directly recalibrate blunted reward-prediction error and behavioral-activation momentum in depression while discharging sympathetic stress arousal in anxiety.',
    screeningQuestions: [
      '"What does your relationship with movement look like right now—and has exercise ever felt like a punishment, a way to earn food, or something that makes you feel guilty if you miss a day?"',
      '"When you’ve moved your body in the past in a way that actually felt good—walking with music, dancing, shooting hoops, stretching—what shifted in your mood 15 minutes afterward?"',
      '"What is the smallest, lowest-friction movement that feels genuinely doable on your worst energy day this week?"',
      '"Are there any physical injuries, dizziness, chest pain, asthma flares, or fatigue patterns that make moving feel unsafe?"',
    ],
    medicalRuleOuts: [
      'Post-viral / ME/CFS post-exertional malaise (PEM) — screen for disproportionate 24–72h crashes after modest exertion; standard graded exercise can worsen PEM and warrants medical evaluation.',
      'POTS / orthostatic intolerance & anemia — flag standing tachycardia, presyncope, or exercise intolerance for PCP evaluation before encouraging upright cardio.',
      'Exercise-induced bronchospasm / uncontrolled asthma — verify medical management so physical dyspnea is not misattributed solely to panic.',
      'Compulsive exercise / RED-S — flag rigid inability to take rest days, exercising while injured/ill, stress fractures, or energy-deficit endocrine signs for medical + ED-informed multidisciplinary care.',
    ],
    highYieldInterventions: {
      child:
        'Ages 6–11: Leverage unstructured outdoor play, proprioceptive heavy work (climbing, scooter boards, wall pushes, animal walks), and rhythmic bilateral games—especially after school before homework—to support sensory-motor regulation and executive focus without competitive shaming.',
      adolescent:
        'Ages 12–17: Divorce movement from PE trauma, varsity perfectionism, and physique metrics. Co-create a tiny "state-shift experiment" (e.g., 10-minute walk outside with headphones or playful shooting hoops) evaluated solely on pre/post mood or energy shift (0–10), explicitly protecting rest days.',
      youngAdult:
        'Ages 18–26: Start with a cue-anchored minimum-viable "floor" dose (5–10 min outdoor morning walk combining daylight + movement) to bypass depressive inertia, then gradually titrate toward personally chosen aerobic, resistance, or socially connected movement (walking buddy, rec yoga, climbing) free of calorie or streak tracking.',
    },
    clinicalSafeguards: [
      'Compulsive-exercise & ED safeguard: Never frame movement around weight, calories, "earning/burning" food, or unbroken streaks; pause intensity escalation immediately if guilt on rest days or body-checking emerges.',
      'Anti-ableist & PEM awareness: Honor chronic illness, mobility differences, sensory sensitivities, and post-exertional malaise—adapt movement to accessible seated, aquatic, or micro-paced forms without wellness shaming.',
      'Avoid meta-analysis rigidity: Higher-intensity exercise has larger average RCT effect sizes, but prescribing intense HIIT to an anhedonic or perfectionistic client causes failure shame and dropout; adherence beats theoretical intensity.',
    ],
    keyCitation:
      'Noetel et al. (2024) BMJ; Schuch et al. (2016) Journal of Psychiatric Research; Kandola et al. (2019) Neuroscience & Biobehavioral Reviews.',
  },
  {
    id: 'autonomic-somatic',
    domain: 'Autonomic & Somatic Regulation',
    tagline: 'Engage vagal braking and interoceptive literacy without triggering panic or dissociation',
    evidenceSummary:
      'Brief cyclic sighing (physiological sigh: double nasal inhale + extended slow exhale) outperformed mindfulness meditation in improving acute mood and reducing resting respiratory rate in an RCT (Balban et al., 2023, Cell Reports Medicine). Resonance-frequency HRV biofeedback (~4.5–6.5 breaths/min) shows moderate-to-large reductions in stress and anxiety across youth and adults (Lehrer et al., 2020).',
    mechanism:
      'Respiratory Sinus Arrhythmia (RSA) links breathing directly to autonomic tone: inhalation transiently withdraws parasympathetic vagal input (HR rises), whereas slow extended exhalation activates ventral vagal braking via the nucleus ambiguus (HR slows). Double-inhale physiological sighs reinflate collapsed alveoli to maximize CO2 offloading and rapidly downshift sympathetic arousal—whereas prolonged breath-holding raises CO2 tension and can trigger panic-linked suffocation alarms.',
    screeningQuestions: [
      '"When stress hits fast, where does your body go first—wired/amped/chest-tight, or foggy/numb/shut-down?"',
      '"Have breathing exercises or eyes-closed meditations ever made you feel MORE panicked, short of breath, floaty, or spaced out?"',
      '"Do you find yourself checking your pulse, smartwatch heart rate, or breathing throughout the day to make sure you’re okay?"',
      '"What physical cues actually help you feel anchored in the room—like cool water, pressing feet into the floor, stretching, or stepping outside?"',
    ],
    medicalRuleOuts: [
      'Cardiac arrhythmias (SVT, inappropriate sinus tachycardia) & hyperthyroidism — flag sudden-onset resting HR spikes (>140–150 bpm), syncope, or exertional chest pain for prompt PCP/cardiology evaluation.',
      'Asthma / vocal cord dysfunction — distinguish reversible bronchospasm or inspiratory stridor from panic-linked air hunger.',
      'Medication-induced akathisia & sympathomimetic arousal — screen for inner motor restlessness (SSRIs, antipsychotics) or excessive stimulants/caffeine masquerading as panic.',
      'Autonomic neuropathy / POTS — flag positional tachycardia and dizziness upon standing for medical evaluation.',
    ],
    highYieldInterventions: {
      child:
        'Ages 6–11: Lead with caregiver co-regulation and playful embodied cues before verbal problem-solving—bubble/pinwheel blowing (natural extended exhale), "smell the hot cocoa, blow it cool," wall pushes, or bilateral marching—keeping somatic exercises under 60–90 seconds.',
      adolescent:
        'Ages 12–17: Teach the physiological sigh (2–3 cycles: double nasal inhale + long slow exhale) as a discreet, science-backed "nervous-system brake" usable in a school hallway or before an exam. For hypervigilant or trauma-exposed teens, keep eyes open and pair with exteroceptive orienting or gentle movement.',
      youngAdult:
        'Ages 18–26: Match state to tool—cyclic sighing or 4-in/6-out exhale-weighted breathing (no breath-holds) for hyperarousal; eyes-open orienting and bilateral walking for freeze/hypoarousal; optional HRV biofeedback pacing for chronic sympathetic tone. In panic disorder, transition from acute grounding to structured interoceptive exposure and drop smartwatch checking.',
    },
    clinicalSafeguards: [
      'Trauma-sensitive somatic consent: Never force eyes-closed immobility or prolonged internal body scans when a client reports feeling "floaty," trapped, or panicky—offer eyes-open posture choice, external anchors, and explicit opt-out cues (Treleaven, 2018).',
      'Panic / CO2 sensitivity guard: Avoid long breath-hold protocols (e.g., 4-7-8) in panic-prone clients where elevated CO2 fires suffocation alarms; distinguish adaptive interoception from compulsive pulse/watch safety-monitoring.',
      'Do not weaponize regulation: Bottom-up somatic tools support window-of-tolerance stabilization—they must never be used to invalidate justified anger, relational distress, or unsafe environments.',
    ],
    keyCitation:
      'Balban et al. (2023) Cell Reports Medicine; Lehrer et al. (2020) Applied Psychophysiology and Biofeedback; Khalsa et al. (2018) Biological Psychiatry: CNNI; Treleaven (2018) Trauma-Sensitive Mindfulness.',
  },
  {
    id: 'digital-ecosystem',
    domain: 'Digital Ecosystem & Dopamine Hygiene',
    tagline: 'Target displacement and algorithmic comparison—not raw hours—via collaborative friction',
    evidenceSummary:
      'Large-scale longitudinal analyses (Orben & Przybylski, 2019; Odgers & Jensen, 2020; APA 2023 Health Advisory on Social Media) show small average effects of total screen duration alone, but substantial clinical harms driven by sleep displacement, appearance-focused algorithmic comparison, cybervictimization, and nocturnal FOMO—alongside real protective belonging for marginalized or neurodivergent youth.',
    mechanism:
      'Variable-ratio reinforcement schedules (infinite scroll, autoplay, push notifications) hijack mesolimbic dopaminergic salience and fracture sustained prefrontal attention, while evening short-wavelength light + emotional arousal delay DLMO and shrink restorative sleep. Crucially, late-night scrolling often functions negatively as "revenge bedtime procrastination"—a solitary escape from daytime perfectionism or chronic allostatic overload.',
    screeningQuestions: [
      '"Instead of counting total hours, let’s map what different apps actually DO for you—which spaces leave you feeling connected or creative, and which feeds leave you drained, anxious, or comparing yourself 15 minutes later?"',
      '"Is your phone or gaming bumping into your sleep window, morning start, meals, or time with people you like?"',
      '"When you end up scrolling at midnight even though you’re exhausted, what is that hour giving you that you didn’t get earlier in the day?"',
      '"At home, have tech rules turned into a surveillance or power struggle—and how do the adults in the house handle their own phones at night?"',
    ],
    medicalRuleOuts: [
      'Untreated ADHD & executive-function deficits — low baseline tonic dopamine drives heavy attraction to high-stimulation variable-ratio feeds; screen and treat underlying ADHD rather than relying solely on tech bans.',
      'Delayed Sleep-Wake Phase Disorder — teens often scroll at 1am BECAUSE they are biologically unable to sleep yet, not solely because screens caused the delay.',
      'Social anxiety, bullying, or neurodivergent peer rejection — heavy online retreat may be a secondary adaptation to painful offline environments that require systemic intervention.',
      'Compulsive gaming/pornography/gambling loops — assess for loss of control, tolerance, deception, and severe functional impairment across domains.',
    ],
    highYieldInterventions: {
      child:
        'Ages 6–11: Rely on warm, predictable environmental defaults rather than constant nagging—devices docked outside bedrooms overnight, visual/auditory transition warnings (5-min/2-min timers), co-viewing/co-playing to build media literacy, and abundant offline sensory/physical play alternatives.',
      adolescent:
        'Ages 12–17: Retire covert spyware and mid-conflict confiscations in favor of transparent, reciprocal family sleep-protective agreements (whole-family nighttime docking with parent modeling + earned autonomy milestones). Surgically curate/prune comparison algorithms (especially appearance/diet feeds) while preserving protective active communities.',
      youngAdult:
        'Ages 18–26: Engineer self-directed environmental friction rather than relying on willpower—analog alarm clock with phone charging across the room, grayscale display after 10pm, removing infinite-scroll apps from the home screen, disabling non-human push alerts, and building a guilt-free 30-minute early-evening decompression ritual.',
    },
    clinicalSafeguards: [
      'Neurodivergent & LGBTQ+ belonging safeguard: Never impose blanket screen caps that sever a youth’s primary affirming peer community (e.g., moderated Discord interest groups) without building safe offline alternatives first.',
      'Avoid surveillance-war iatrogenesis: Covert monitoring apps and sudden punitive confiscations routinely escalate secrecy, burner-phone workarounds, and parent-teen rupture.',
      'Honor structural allostatic load: Recognize that chronically stressed or overscheduled youth use passive scrolling for low-energy recovery—remove friction only after adding realistic daytime/evening rest.',
    ],
    keyCitation:
      'APA (2023) Health Advisory on Social Media Use in Adolescence; Odgers & Jensen (2020) JCPP; Orben & Przybylski (2019) Nature Human Behaviour.',
  },
  {
    id: 'social-mattering',
    domain: 'Social Connection & Mattering',
    tagline: 'Buffer allostatic stress load by rebuilding felt belonging, co-regulation, and mattering',
    evidenceSummary:
      'Meta-analytic evidence (Holt-Lunstad et al., 2015; U.S. Surgeon General 2023 Advisory on Loneliness and Isolation) demonstrates that chronic perceived social isolation elevates morbidity and depression risk on par with major medical risk factors. In youth and young adults, perceived "mattering"—feeling noticed, valued, and genuinely needed by others (Flett et al., 2019)—strongly buffers against depression, loneliness, and suicidal ideation.',
    mechanism:
      'Perceived social isolation operates as an evolutionary biological threat signal: it chronically activates the HPA axis and sympathetic nervous system, flattens diurnal cortisol slopes, upregulates pro-inflammatory gene expression (CTRA: Conserved Transcriptional Response to Adversity; Cole), and biases social perception toward rejection hypervigilance. Safe, reciprocal co-regulation downshifts amygdala threat reactivity and restores ventral vagal social-engagement circuitry.',
    screeningQuestions: [
      '"Outside of grades, sports, or how you’re performing—who in your life actually notices when you’re having an off day and is genuinely glad you exist?"',
      '"Do you ever feel lonely even when you’re surrounded by people at school, in a dorm, or in active group chats?"',
      '"Where do you feel like your presence actually makes a difference or you get to contribute to someone or something?"',
      '"When you’re struggling, what stops you from reaching out—worry about being a burden, past rejection, or just not having the social battery?"',
    ],
    medicalRuleOuts: [
      'Untreated sensory or neurodevelopmental barriers — hearing/vision impairment, autistic social-communication exhaustion/masking, or social pragmatic differences driving chronic offline depletion.',
      'Primary Major Depressive Disorder / social anhedonia — neurobiological blunting of social reward that requires combined behavioral activation and/or prescriber collaboration.',
      'Trauma-linked threat hypervigilance or unsafe home/school environments — bullying, discrimination, or emotional invalidation making "social withdrawal" an adaptive survival response.',
      'Substance-mediated social coping — alcohol or cannabis becoming the sole lubricant for peer interaction in teens and college students.',
    ],
    highYieldInterventions: {
      child:
        'Ages 6–11: Strengthen daily 10–15 minute child-led "special time" with caregivers (undivided warmth without correction or teaching), coach structured low-stakes playdates around shared interests, and give children meaningful age-appropriate family contribution roles to build early mattering.',
      adolescent:
        'Ages 12–17: Differentiate performative popularity from one or two safe, reciprocal anchors ("one trusted adult + one real friend" significantly buffers youth risk). Use micro-contribution roles (mentoring younger kids, animal shelter, club task, creative niche) and teach low-friction bid-making skills while reducing masking fatigue.',
      youngAdult:
        'Ages 18–26: Normalize the post-high-school/college "friendship recession" (loss of built-in proximity). Design repeated, low-pressure "third places" (recurring study table, rec league, volunteering, campus affinity group) paired with vulnerability pacing and behavioral experiments testing "I’m a burden" predictions.',
    },
    clinicalSafeguards: [
      'Neurodivergent social-battery respect: Do not equate neurotypical high-frequency socializing with health; quality, low-masking reciprocal connection (including structured shared-interest or online friendships) beats exhausting forced extroversion.',
      'Anti-toxic-positivity guard: Never push lonely youth to "just join more clubs" without addressing rejection sensitivity, social anxiety, financial/transportation barriers, or hostile school climates.',
      'Safety & suicide screening: Persistent feelings of "not mattering" or "being a burden" directly map onto Joiner’s Interpersonal Theory of Suicide (perceived burdensomeness + thwarted belongingness)—always conduct explicit collaborative safety screening when elevated.',
    ],
    keyCitation:
      'U.S. Surgeon General (2023) Advisory on the Healing Effects of Social Connection; Holt-Lunstad et al. (2015) Perspectives on Psychological Science; Flett et al. (2019) Journal of Psychoeducational Assessment (Mattering); Joiner (2005) Interpersonal Theory of Suicide.',
  },
];
