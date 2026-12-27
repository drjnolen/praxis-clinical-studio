import type { ClinicalTrack } from '../../types/curriculum';

export const psychopharmTrack: ClinicalTrack = {
  id: 'psychopharm',
  title: 'Clinical Psychopharmacology',
  shortTitle: 'Psychopharm',
  subtitle: 'Non-prescriber monitoring, timelines, side effects & red flags',
  category: 'Biopsychosocial',
  accent: 'ocean',
  iconName: 'Activity',
  description:
    'Master the non-prescribing psychologist’s indispensable role in pediatric, adolescent, and young adult pharmacotherapy: decoding asymmetric onset curves, catching behavioral activation and akathisia before they derail treatment, identifying urgent medical red flags, protecting exposure learning, and delivering crisp SBAR updates without crossing scope-of-practice lines.',
  expertOutcome:
    'Systematically monitor psychotropic trajectories across developmental bands, differentiate iatrogenic syndromes from psychiatric worsening, and co-manage high-acuity cases seamlessly with pediatricians and psychiatrists.',
  lessons: [
    // =========================================================================
    // UNIT 1: SSRIs & SNRIs in Youth and Young Adults
    // =========================================================================
    {
      id: 'psychopharm-1',
      trackId: 'psychopharm',
      unitNumber: 1,
      title: 'SSRIs & SNRIs in Youth and Young Adults',
      subtitle: 'Onset curves, activation vs. bipolar switch, boxed warning & discontinuation',
      estimatedMinutes: 14,
      xpReward: 120,
      ageBands: ['child', 'adolescent', 'young_adult'],
      masteryLevel: 'Foundational Depth',
      exercises: [
        {
          id: 'pp-1-ex1',
          type: 'concept',
          title: 'The Asymmetric SSRI/SNRI Onset Curve & Neuroadaptive Lag',
          eyebrow: 'Pharmacodynamics & Monitoring Windows',
          coreMechanism:
            'Although SSRIs/SNRIs occupy >80% of serotonin transporters (SERT) within hours, clinical remission lags weeks behind because sustained synaptic serotonin must first desensitize somatodendritic 5-HT1A autoreceptors and trigger downstream neurotrophic plasticity (CREB/BDNF/TrkB signaling). Side effects—driven by acute peripheral gut 5-HT3/5-HT4 and CNS 5-HT2C stimulation—therefore peak weeks BEFORE mood or obsessional relief.',
          clinicalBullets: [
            'Week 1 (Tolerance Window): GI upset, nausea, headaches, transient sleep disruption, and mild jitteriness peak early while mood remains unchanged; framing this ahead of time prevents premature Week-1 dropout.',
            'Weeks 2–4 (Early Vegetative & Anxiety Shift): Per Strawn et al.’s logarithmic response modeling in pediatric anxiety (CAMS/meta-analyses), roughly half of eventual anxiety symptom reduction often appears by Weeks 2–4, alongside improved sleep continuity and physical tension.',
            'Weeks 6–12 (Core Mood & OCD Window): Depressive cognition and anhedonia typically require 6–8+ weeks at a therapeutic dose; pediatric OCD (POTS, AACAP) routinely requires higher target dosing and 10–12+ weeks paired with ERP.',
            'SNRI Nuances: Duloxetine holds FDA approval for pediatric GAD (ages 7+); venlafaxine carries higher rates of behavioral activation, diastolic BP elevation, treatment-emergent suicidality in adolescents (TORDIA), and severe short-half-life discontinuation symptoms.',
          ],
          developmental: {
            child:
              'Ages 6–11 show higher plasma-concentration variability and markedly higher rates of behavioral activation/disinhibition than adults. Anchor parents to concrete daily trackers (bedtime latency, silliness/restlessness, morning stomachaches) rather than asking the child "Are you less anxious yet?"',
            adolescent:
              'Ages 12–17 frequently misread Week-1 somatic side effects or Week-3 plateau as "the pill isn’t working" and quietly stop taking it. Pre-frame the exact timeline ("Side effects show up in week 1; your brain’s wiring shifts take 4 to 8 weeks") and normalize tracking objective functional markers.',
            young_adult:
              'Ages 18–26 often navigate college sleep disruption, alcohol interactions, sexual side effects, and emotional blunting that they will not spontaneously volunteer unless asked directly. Explicitly screen for sexual dysfunction and affective flattening by Week 6.',
          },
          evidenceCitation:
            'Walkup et al. (2008, CAMS); Strawn et al. (2015, 2023, J Am Acad Child Adolesc Psychiatry); March et al. (2004, TADS; 2004, POTS); Walter et al. (2020, AACAP Anxiety CPG).',
          clinicalPearl:
            'In pediatric anxiety, improvement follows a logarithmic curve (earliest measurable gains often by Weeks 2–4), whereas pediatric OCD demands higher doses and 10–12 weeks—never let a family declare an SSRI a "failure" at Week 3.',
        },
        {
          id: 'pp-1-ex2',
          type: 'differential',
          ageBand: 'adolescent',
          vignetteTitle: 'Day 12 Restlessness After Sertraline Titration',
          presentation:
            'Maya, 15, with moderate GAD and social anxiety, increased sertraline from 25mg to 50mg 5 days ago (Day 12 overall). She arrives fidgeting constantly, talking slightly faster, reporting "my thoughts feel buzzy and I couldn’t fall asleep until 1:30 AM—I’m exhausted today." Her mother reports Maya was unusually giggly and impulsive in class yesterday and snapped at her brother at dinner. No family history of bipolar disorder; Maya denies feeling "on top of the world," grandiosity, or hypersexuality, and is distressed by her lack of sleep.',
          keySignals: [
            'Symptom onset tightly coupled to Day 5 post-titration (25mg -> 50mg)',
            'Distressed insomnia with daytime exhaustion (preserved NEED for sleep)',
            'Motoric restlessness, silliness/disinhibition, and irritability without grandiosity or flight of ideas',
            'Absence of bipolar I/II family loading or sustained euphoric/expansive mood',
          ],
          prompt:
            'Which clinical formulation and psychologist action is MOST accurate?',
          options: [
            {
              id: 'a',
              label: 'Emerging Bipolar I Manic Switch — urge immediate emergency mood-stabilizer evaluation',
              isCorrect: false,
              rationale:
                'Over-diagnosing SSRI activation as bipolar mania can permanently saddle an anxious teen with an inaccurate diagnosis and unnecessary antipsychotics. Crucially, Maya is exhausted from insomnia (intact need for sleep) and lacks grandiosity, pressured flight of ideas, or euphoric expansion.',
            },
            {
              id: 'b',
              label: 'SSRI-Induced Behavioral Activation — screen for suicidality, document timing, and send a prompt update to the prescriber',
              isCorrect: true,
              rationale:
                'Behavioral activation (hyperarousal, disinhibition, restlessness, insomnia, irritability) peaks in the first 2–3 weeks or right after a dose increase, especially in anxious youth (Reinblatt et al.). Because activation increases impulsivity and distress, screen acute suicidality and relay a crisp time-anchored SBAR update so the prescriber can assess whether to slow titration or reduce dose.',
            },
            {
              id: 'c',
              label: 'Expected Week-2 Therapeutic Energy Surge — normalize it and wait for her routine 4-week follow-up',
              isCorrect: false,
              rationale:
                'Treating acute behavioral disinhibition, insomnia, and "buzzy" restlessness as a benign therapeutic sign risks escalating agitation, school disciplinary fallout, or impulsive self-harm. Activation warrants timely prescriber communication rather than passive waiting.',
            },
            {
              id: 'd',
              label: 'Behavioral Activation — advise her mother to drop sertraline back to 25mg tonight until the prescriber calls',
              isCorrect: false,
              rationale:
                'While the differential formulation is right, instructing a parent to alter dosing crosses the non-prescribing psychologist’s legal and ethical scope of practice. Facilitate direct prescriber contact so the prescriber issues the dosing directive.',
            },
          ],
          takeaway:
            'Differentiate SSRI behavioral activation (dose-linked, distressed exhaustion from insomnia, motoric/affective disinhibition) from bipolar switch (decreased NEED for sleep, grandiosity, sustained syndromal elevation, strong family loading)—and always screen C-SSRS when activation appears.',
          reviewPrompt:
            'What key sleep distinction separates SSRI-induced behavioral activation from a bipolar manic/hypomanic switch?',
          reviewAnswer:
            'Activation produces distressed insomnia with daytime exhaustion (intact need for sleep); mania/hypomania produces a markedly decreased NEED for sleep (feeling energized after 3–4 hours).',
        },
        {
          id: 'pp-1-ex3',
          type: 'match',
          ageBand: 'young_adult',
          title: 'SSRI/SNRI Clinical Signals & Psychotherapeutic Implications',
          instruction:
            'Match each medication-related presentation observed in therapy to its most accurate clinical interpretation and non-prescriber response.',
          pairs: [
            {
              id: 'p1',
              cue: 'Young adult on fluoxetine 40mg says, "My panic is gone, but I couldn’t cry at my grandfather’s funeral—I feel wrapped in bubble wrap."',
              target: 'Dose-dependent SSRI emotional blunting; differentiate from residual depressive anhedonia and share functional impact with prescriber.',
            },
            {
              id: 'p2',
              cue: 'College sophomore missed 2 doses of venlafaxine XR over finals and reports vertigo, nausea, and "electric zaps" when moving her eyes.',
              target: 'Short-half-life SNRI discontinuation syndrome (not acute relapse); coach adherence bridge and prompt immediate prescriber/pharmacy contact.',
            },
            {
              id: 'p3',
              cue: '9-year-old on sertraline 25mg for OCD still completes 90 minutes of evening rituals at Week 5 despite engaged ERP.',
              target: 'Expected OCD latency & dose-response gap; reinforce ERP continuity and share CY-BOCS data since pediatric OCD often needs higher dosing and 10–12+ weeks.',
            },
            {
              id: 'p4',
              cue: '11-year-old started on escitalopram 10mg 8 days ago becomes loud, silly, unable to sit still, and irritable every evening.',
              target: 'Dose-related pediatric behavioral activation; log exact onset relative to dosing, screen safety, and notify prescriber for titration review.',
            },
          ],
          rationale:
            'Accurate attribution keeps psychologists from misreading drug-induced emotional blunting as psychotherapy resistance, mislabeling discontinuation vertigo as depressive relapse, or abandoning evidence-based ERP prematurely during OCD’s 10–12 week pharmacologic lag.',
          reviewPrompt:
            'Why does emotional blunting require explicit differentiation from depressive anhedonia in young adults on SSRIs?',
          reviewAnswer:
            'Anhedonia reflects flattened positive affect with persistent negative distress, whereas SSRI emotional blunting dampens BOTH negative and positive affect ("unable to cry") and is often dose-dependent rather than a sign of worsening depression.',
        },
        {
          id: 'pp-1-ex4',
          type: 'dialogue',
          ageBand: 'adolescent',
          clientLabel: 'Parent of Noah, 13 — Moderate MDD & School Avoidance',
          sessionContext:
            'Noah’s pediatrician prescribed fluoxetine 10mg yesterday. His mother brings the pharmacy printout into your therapy session visibly shaken.',
          clientQuote:
            '"I stayed up until 2 AM reading the FDA black box warning. It literally says antidepressants increase suicidal thoughts in kids! I feel sick—should I just throw the bottle away and only do therapy?"',
          prompt:
            'Select the response that provides empirically accurate psychoeducation, maintains scope boundaries, and strengthens collaborative safety.',
          options: [
            {
              id: 'a',
              label: '"That warning is widely considered outdated and overblown—untreated depression carries a much higher suicide risk, so you really need to give him the pill as prescribed."',
              isCorrect: false,
              rationale:
                'Dismissing parental fear invalidates a real protective instinct and overstates certainty. Pushing medication compliance aggressively also breaches collaborative scope and undermines alliance.',
            },
            {
              id: 'b',
              label: '"If reading the warning makes your gut say no, trust your instincts—let’s hold off on the fluoxetine for two months and see what CBT alone can do."',
              isCorrect: false,
              rationale:
                'Advising a parent to unilaterally withhold a prescribed medication without prescriber dialogue oversteps scope and can leave moderate-to-severe depression under-treated (TADS showed combination therapy yielded fastest remission).',
            },
            {
              id: 'c',
              label: '"It makes total sense that seeing that box terrified you. In the FDA trials, about 4% of youth on medication vs. 2% on placebo reported emerging suicidal thoughts or behaviors, with zero completed suicides—most likely tied to early restlessness or insomnia before mood lifts. That’s why we pair medication with structured weekly safety check-ins early on. Let’s write down your questions so you and the pediatrician can decide together, and I’ll stay closely in the loop."',
              isCorrect: true,
              rationale:
                'This validates the parent, cites accurate pooled RCT risk-benefit data (Bridge et al., ~2% absolute risk difference, zero deaths in trials), explains the plausible clinical mechanism (early activation/akathisia/sleep disruption), outlines concrete psychologist monitoring, and respects shared medical decision-making with the prescriber.',
            },
            {
              id: 'd',
              label: '"The risk mostly happens when doses start too high. You could ask the pharmacist for liquid fluoxetine and start at 2.5mg instead of 10mg to stay safe."',
              isCorrect: false,
              rationale:
                'Recommending a specific alternative starting dose (2.5mg) and formulation is practicing medicine outside a psychologist’s scope, even when framed as a suggestion to the pharmacist.',
            },
          ],
          takeaway:
            'Translate the FDA boxed warning with calm epidemiological precision (Bridge et al., ~4% vs ~2% suicidal ideation/events, zero trial deaths, favorable NNT vs NNH), link it directly to early activation monitoring, and route final dosing decisions back to the prescriber.',
          reviewPrompt:
            'What were the approximate rates of treatment-emergent suicidal ideation/behavior in the FDA pediatric antidepressant meta-analysis, and what clinical monitoring cadence follows?',
          reviewAnswer:
            'Roughly 4% on active medication vs. 2% on placebo (0 completed suicides across trials; Bridge et al. later found an even smaller ~0.7% risk difference), warranting close weekly-to-biweekly monitoring for activation, insomnia, and SI during the first 4 weeks and after dose changes.',
        },
        {
          id: 'pp-1-ex5',
          type: 'sequence',
          ageBand: 'child',
          title: 'Structured Psychologist Monitoring Cadence During SSRI Initiation',
          scenario:
            'A 10-year-old with severe separation anxiety and panic is starting sertraline with her child psychiatrist while continuing weekly CBT/exposure with you.',
          instruction:
            'Order the 5 monitoring actions across the first 10–12 weeks of SSRI initiation.',
          orderedSteps: [
            {
              id: 'st1',
              text: 'Capture pre-medication baseline scores (SCARED/RCADS, C-SSRS, baseline sleep latency, and baseline somatic complaints) before Day 1.',
              hint: 'Without a baseline, pre-existing headaches or insomnia look like new drug side effects.',
            },
            {
              id: 'st2',
              text: 'Psychoeducate caregivers and child on the asymmetric onset curve (early GI/jitteriness vs. delayed anxiety shift) and co-create a clear safety & activation watch plan.',
              hint: 'Inoculates against Week-1 dropout and silent panic.',
            },
            {
              id: 'st3',
              text: 'Conduct structured high-frequency checks during Weeks 1–4 targeting sleep onset, behavioral disinhibition, akathisia, and emerging suicidal thoughts.',
              hint: 'Peak risk window for behavioral activation and FDA boxed warning events.',
            },
            {
              id: 'st4',
              text: 'Evaluate early vegetative and functional shifts (avoidance latency, school drop-off distress, somatic load) at Weeks 4–6 and transmit a concise SBAR update to the prescriber.',
              hint: 'Supports evidence-based titration decisions.',
            },
            {
              id: 'st5',
              text: 'Reassess full symptom trajectory at Weeks 8–12 alongside exposure mastery gains to inform prescriber optimization or maintenance planning.',
              hint: 'Captures full neuroadaptive response window.',
            },
          ],
          rationale:
            'Anchor-to-baseline tracking prevents misattributing pre-existing anxiety somatization to medication intolerance, focuses vigilance during the Weeks 1–4 activation window, and equips the prescriber with objective functional data at Weeks 4–6 and 8–12.',
          reviewPrompt:
            'Why must a psychologist document baseline somatic symptoms (headaches, stomachaches, insomnia) BEFORE a child’s first SSRI dose?',
          reviewAnswer:
            'Anxious youth commonly exhibit baseline GI distress, headaches, and sleep latency; without pre-medication baselines, both parents and clinicians misattribute pre-existing anxiety symptoms to acute SSRI intolerance.',
        },
        {
          id: 'pp-1-ex6',
          type: 'spotter',
          ageBand: 'young_adult',
          title: 'Spot the Attribution & Scope Error in Abrupt SSRI Cessation',
          context:
            'Devon, 21, stopped escitalopram 20mg abruptly 4 days ago during spring break because he "felt completely cured." He presents today with dizziness when turning his head, waves of nausea, electric-shock sensations ("brain zaps"), and sudden tearfulness.',
          instruction:
            'Identify the single segment containing a critical clinical and scope-of-practice error.',
          segments: [
            {
              id: 's1',
              speaker: 'Client',
              text: '"I stopped taking my Lexapro four days ago because I felt great, and now my head feels like it’s zapping every time I blink, I’m dizzy, and I started crying out of nowhere this morning."',
              isError: false,
              explanation:
                'Classic presentation of acute SSRI discontinuation syndrome (FINISH mnemonic: Flu-like symptoms, Insomnia, Nausea, Imbalance, Sensory disturbances/paresthesias, Hyperarousal) emerging 24–72+ hours after abrupt cessation.',
            },
            {
              id: 's2',
              speaker: 'Therapist',
              text: '"Thank you for telling me right away—stopping cold turkey can really hit your nervous system hard, and I want to make sure we sort out what’s happening safely."',
              isError: false,
              explanation:
                'Non-shaming validation keeps the young adult engaged and open about adherence.',
            },
            {
              id: 's3',
              speaker: 'Therapist',
              text: '"That sudden crying and dizziness means your depression is relapsing immediately because you stopped. You should restart your full 20mg dose tonight so the relapse doesn’t spiral further."',
              isError: true,
              explanation:
                'Double error: (1) Clinical misattribution—rapid onset (<1 week) with vertigo, nausea, and sensory "brain zaps" is hallmark SSRI discontinuation syndrome (Horowitz & Taylor), NOT depressive relapse (which unfolds gradually over weeks without electric paresthesias); mislabeling it convinces the client they are "fragile and broken." (2) Scope error—instructing a client to restart a specific dose (20mg) independently violates non-prescribing boundaries.',
            },
            {
              id: 's4',
              speaker: 'Therapist',
              text: '"Let’s also look at what made you want to test life off medication so we can bring your goals directly into a collaborative taper conversation with your prescriber."',
              isError: false,
              explanation:
                'Exploring autonomy and future shared decision-making supports long-term alliance and safer hyperbolic tapering if/when medically appropriate.',
            },
          ],
          correction:
            'Distinguish discontinuation syndrome from relapse clearly ("Vertigo, nausea, and electric zaps starting 3–4 days after stopping are classic physical withdrawal signals from abrupt receptor adjustment—not proof your depression came roaring back"), avoid issuing a restart dose directive, and facilitate same-day outreach to Devon’s prescriber or campus health physician.',
          reviewPrompt:
            'What clinical features rapidly distinguish SSRI/SNRI discontinuation syndrome from true depressive relapse?',
          reviewAnswer:
            'Discontinuation emerges rapidly (days 1–7 post-cessation/reduction) with prominent somatic/sensory symptoms (vertigo, electric "brain zaps," flu-like nausea, rapid-onset lability) and resolves rapidly upon medical re-stabilization, whereas relapse emerges gradually over weeks without sensory paresthesias.',
        },
      ],
    },

    // =========================================================================
    // UNIT 2: ADHD Stimulants & Non-Stimulants
    // =========================================================================
    {
      id: 'psychopharm-2',
      trackId: 'psychopharm',
      unitNumber: 2,
      title: 'ADHD Stimulants & Non-Stimulants',
      subtitle: 'Kinetics, rebound vs. wearing-off, growth/sleep, tics & alpha-2 safety',
      estimatedMinutes: 15,
      xpReward: 130,
      ageBands: ['child', 'adolescent', 'young_adult'],
      masteryLevel: 'Core Execution',
      exercises: [
        {
          id: 'pp-2-ex1',
          type: 'concept',
          title: 'Stimulant Kinetics, Alpha-2 Agonists & Non-Stimulant Timelines',
          eyebrow: 'Mechanism, Duration & Real-World Observation',
          coreMechanism:
            'Methylphenidate blocks presynaptic dopamine and norepinephrine reuptake transporters (DAT/NET), amplifying phasic task-salient signaling in prefrontal-striatal circuits; amphetamines block reuptake AND promote presynaptic vesicular catecholamine release via VMAT2/TAAR1 reversal. Because stimulant pharmacodynamics track plasma kinetics tightly, behavioral effects appear on Day 1—whereas non-stimulants (alpha-2A agonists enhancing prefrontal dendritic spine connectivity; atomoxetine/viloxazine blocking NET) require weeks of steady-state adaptation.',
          clinicalBullets: [
            'Clock-Time Mapping Is Everything: Peak-dose overstimulation/emotional blunting ("zombie effect") occurs 1–4 hours post-dose; plasma-drop rebound (acute dysphoric/irritable overshoot lasting 30–90 min) hits late afternoon as serum levels drop steeply; simple wearing-off mirrors baseline ADHD re-emergence.',
            'Growth, Appetite & Sleep Architecture: Appetite suppression peaks midday; proactive ED-safe nutrient timing (calorie-dense breakfast before med onset + nutrient-rich dinner/evening snack) protects height/weight velocity (MTA follow-up; Faraone) without turning meals into battles. Late-evening stimulant tails delay sleep onset—always distinguish med-induced insomnia from unmedicated ADHD bedtime chaos.',
            'Debunking the Tic Contraindication Myth: Meta-analyses (Bloch et al., 2009; Cohen et al., 2015) and AACAP guidelines establish that stimulants do NOT worsen tics at the group level and are NOT contraindicated in Tourette/tic disorders; monitor individual tic frequency objectively rather than perpetuating outdated bans.',
            'Non-Stimulant Timelines & Critical Safety: Guanfacine ER and clonidine ER show benefits in 1–2+ weeks (sedation/orthostasis early) and carry a critical REBOUND HYPERTENSION risk if stopped abruptly; atomoxetine and viloxazine take 2–6+ weeks for full effect and carry an FDA suicidality boxed warning requiring routine monitoring.',
          ],
          developmental: {
            child:
              'Ages 6–11 cannot reliably narrate pharmacokinetics. Have caregivers log exact clock times of pill intake, appetite drop, school-pickup mood crashes, and sleep latency across 7 days; pair behavioral parent training (BPT) with afternoon decompression routines.',
            adolescent:
              'Ages 12–17 often skip midday/afternoon doses due to social stigma, appetite loss around sports, or feeling "less funny." Assess subjective identity impact ("Do you still feel like yourself on it?") and screen confidentially for peer pressure to share/divert stimulants.',
            young_adult:
              'Ages 18–26 face evening academic demands (extending coverage windows into late-night insomnia), high caffeine/energy-drink stacking (triggering palpitations and pseudo-panic), and higher misuse/diversion risk—especially with immediate-release amphetamines.',
          },
          evidenceCitation:
            'Cortese et al. (2018, Lancet Psychiatry network meta-analysis); Bloch et al. (2009, J Am Acad Child Adolesc Psychiatry); Wolraich et al. (2019, AAP ADHD CPG); Swanson et al. (2017, MTA long-term growth follow-up).',
          clinicalPearl:
            'A behavioral symptom without a clock timestamp relative to stimulant administration is clinically uninterpretable—peak overstimulation (1–4h), rebound crash (rapid plasma drop), and unmedicated baseline return demand completely different interventions.',
        },
        {
          id: 'pp-2-ex2',
          type: 'differential',
          ageBand: 'child',
          vignetteTitle: 'The 4:00 PM After-School Explosion',
          presentation:
            'Eli, 9, started OROS methylphenidate 27mg (taken at 7:15 AM) three weeks ago. His teacher’s Vanderbilt ratings dropped dramatically: Eli is calm, socially engaged, and finishes classwork through 2:45 PM with zero midday flat affect. However, between 3:45 PM and 4:45 PM—just after getting home—he becomes tearful, hypersensitive to noise, and explodes into rage over minor requests, far more emotionally volatile than his pre-medication baseline. By 5:30 PM he eats a big dinner and plays calmly with Legos.',
          keySignals: [
            'Optimal daytime functioning with preserved warmth/affect through 2:45 PM (rules out peak-dose blunting)',
            'Acute, time-locked dysphoric/irritable overshoot (3:45–4:45 PM) exceeding pre-medication baseline',
            'Spontaneous return to calm baseline by 5:30 PM after plasma trough stabilizes and hunger is addressed',
          ],
          prompt:
            'What best explains Eli’s 4:00 PM meltdowns, and what is your optimal psychologist intervention?',
          options: [
            {
              id: 'a',
              label: 'Stimulant Peak-Dose Overstimulation — advise parents that the 27mg dose is clearly too high',
              isCorrect: false,
              rationale:
                'Peak-dose overstimulation/irritability occurs during maximal serum concentration (mid-morning to early afternoon), not 8.5–9.5 hours post-dose when Eli is doing great in class.',
            },
            {
              id: 'b',
              label: 'Late-Afternoon Stimulant Rebound (Amplified by Midday Caloric Deficit) — coach low-demand transition + immediate protein snack and send a time-stamped log to the prescriber',
              isCorrect: true,
              rationale:
                'The sharp 3:45–4:45 PM emotional overshoot exceeding pre-med baseline—followed by spontaneous stabilization—is textbook stimulant rebound compounded by post-school executive fatigue and midday appetite suppression. Behavioral buffering (immediate snack, 30-min low-demand decompression before homework) plus a clock-time log lets the prescriber decide whether delivery-curve or coverage adjustments are warranted.',
            },
            {
              id: 'c',
              label: 'Comorbid Oppositional Defiant Disorder Unmasked at Home — launch strict timeout contingencies immediately upon school arrival',
              isCorrect: false,
              rationale:
                'Applying punitive behavioral demands right during a neurochemical plasma drop and hypoglycemic crash escalates meltdowns rather than building compliance. Time-locked afternoon dysphoria with peaceful evenings argues strongly against primary ODD.',
            },
            {
              id: 'd',
              label: 'Simple Wearing-Off to Baseline ADHD — tell parents this is inevitable and recommend they ask the doctor for a 3:00 PM IR booster',
              isCorrect: false,
              rationale:
                'Two flaws: (1) Eli’s 4:00 PM tearful rage is notably MORE dysregulated than his pre-med baseline (rebound, not mere return to baseline); (2) recommending a specific medication addition ("3:00 PM IR booster") crosses non-prescribing scope.',
            },
          ],
          takeaway:
            'Distinguish stimulant rebound (acute, time-locked dysphoric/irritable overshoot during rapid serum decline) from peak-dose anxiety/blunting and simple wear-off; buffer the window behaviorally (food + decompression) and transmit exact timestamps to the prescriber.',
          reviewPrompt:
            'How do you clinically differentiate stimulant rebound from simple wearing-off in a school-age child?',
          reviewAnswer:
            'Simple wearing-off restores the child’s pre-medication baseline ADHD symptoms, whereas rebound produces a transient (30–90 min) dysphoric, tearful, or irritable overshoot that is noticeably more dysregulated than baseline before settling.',
        },
        {
          id: 'pp-2-ex3',
          type: 'dialogue',
          ageBand: 'child',
          clientLabel: 'Parents of Sam, 10 — ADHD Combined Type & Chronic Motor Tic Disorder',
          sessionContext:
            'Sam has moderate ADHD impairing academics and peer relationships plus mild shoulder-shrugging motor tics. His developmental pediatrician recommended considering a methylphenidate trial.',
          clientQuote:
            '"We read online that stimulants permanently worsen tics into full-blown Tourette’s and stunt kids’ adult height. Shouldn’t we refuse stimulants completely?"',
          prompt:
            'Choose the response that aligns with contemporary empirical evidence, ED-safe nutrition framing, and non-prescribing collaboration.',
          options: [
            {
              id: 'a',
              label: '"Actually, stimulants are still contraindicated in kids with motor tics—I’d encourage you to tell the pediatrician you want guanfacine ER instead."',
              isCorrect: false,
              rationale:
                'Factually outdated (meta-analyses debunk absolute tic contraindication for methylphenidate) AND crosses scope by steering the family toward a specific alternate prescription.',
            },
            {
              id: 'b',
              label: '"Modern clinical trials and meta-analyses actually show that methylphenidate does not cause Tourette’s and doesn’t worsen tics for most kids—though a minority can see temporary tic fluctuations, which we can track systematically week by week. For growth, appetite suppression is real midday, so we pair medical height/weight tracking with proactive, pressure-free nutrient timing—big breakfast before the pill and hearty evening meals—so you and the pediatrician have clear data for whichever option you choose."',
              isCorrect: true,
              rationale:
                'Accurately conveys contemporary evidence (Bloch et al.; AACAP), respects individual variability with structured tic tracking (YGTSS/parent log), addresses height/weight velocity transparently with ED-safe nutrition timing (avoiding food coercion), and preserves prescriber decision-making.',
            },
            {
              id: 'c',
              label: '"Neither of those is anything to worry about—tics come and go randomly anyway, and kids always catch up in height by adulthood so you don’t need to track food."',
              isCorrect: false,
              rationale:
                'Over-reassures and ignores real data: while tics wax and wane naturally, individual youth occasionally experience tic increases on stimulants, and MTA long-term follow-up showed modest persistent adult height attenuation (~1–2+ cm) with sustained unmonitored stimulant exposure, making proactive nutrition and pediatric growth-curve tracking essential.',
            },
            {
              id: 'd',
              label: '"Growth stunting is mainly avoided by taking weekend and summer drug holidays, so if you start it, just skip Saturdays and Sundays."',
              isCorrect: false,
              rationale:
                'Instructing families to institute weekend medication holidays is an unauthorized dosing directive (scope violation) and ignores weekend social/safety impairment.',
            },
          ],
          takeaway:
            'Methylphenidate is not contraindicated in tic disorders (Bloch et al.), and height/weight velocity is best protected via pediatric growth-curve monitoring plus pressure-free, ED-safe meal timing (pre-dose breakfast + evening caloric density).',
          reviewPrompt:
            'What does contemporary meta-analytic evidence conclude regarding methylphenidate in youth with comorbid tic disorders?',
          reviewAnswer:
            'At the group level, methylphenidate does not cause or significantly worsen tics and is NOT contraindicated in Tourette/chronic tic disorders, though individual tic monitoring before and after initiation remains best practice.',
        },
        {
          id: 'pp-2-ex4',
          type: 'spotter',
          ageBand: 'adolescent',
          title: 'Spot the High-Risk Non-Stimulant Safety Omission',
          context:
            'Jordan, 15, takes guanfacine ER 3mg nightly for ADHD and emotional impulsivity. His father mentions at the end of Friday’s session that Jordan ran out of pills Wednesday night and the pharmacy needs a renewal.',
          instruction:
            'Identify the single segment containing a dangerous psychopharmacological error.',
          segments: [
            {
              id: 's1',
              speaker: 'Parent',
              text: '"Jordan actually ran out of his Intuniv two nights ago and has been complaining of a throbbing headache and racing heart this morning before school."',
              isError: false,
              explanation:
                'Throbbing headache and tachycardia 36–48 hours after stopping guanfacine ER 3mg are classic warning signs of emerging sympathetic rebound / rebound hypertension.',
            },
            {
              id: 's2',
              speaker: 'Parent',
              text: '"Since it’s just a non-stimulant and not a controlled drug, we figured we’d just wait until his psychiatrist appointment in 10 days to get a new prescription."',
              isError: false,
              explanation:
                'A very common parental misconception that "non-stimulant = harmless to stop abruptly."',
            },
            {
              id: 's3',
              speaker: 'Therapist',
              text: '"That makes sense—non-stimulants don’t have the crash or withdrawal profile of stimulants, so waiting 10 days is fine as long as we expect his impulsivity to creep back up in the meantime."',
              isError: true,
              explanation:
                'CRITICAL MEDICAL RED FLAG MISSED: Abrupt discontinuation of alpha-2 adrenergic agonists (guanfacine ER, clonidine ER) causes sympathetic catecholamine surge and REBOUND HYPERTENSION (headache, tachycardia, agitation, dangerously elevated BP), especially at moderate-to-high doses like 3mg. Never reassure a family that waiting days after abrupt cessation is safe.',
            },
            {
              id: 's4',
              speaker: 'Therapist',
              text: '"Let’s also troubleshoot a refill reminder system on your calendar so running out doesn’t interrupt his routine again."',
              isError: false,
              explanation:
                'Behavioral adherence scaffolding is appropriate once acute medical safety is addressed.',
            },
          ],
          correction:
            'Flag immediately that alpha-2 agonists (guanfacine ER/clonidine ER) must NEVER be stopped abruptly due to rebound hypertension—especially with active headache and racing heart. Urge same-day contact with the prescriber, covering pediatrician, or urgent medical evaluation for a blood pressure check and emergency bridge guidance.',
          reviewPrompt:
            'What acute medical risk occurs if guanfacine ER or clonidine ER is discontinued abruptly, and what symptoms signal it?',
          reviewAnswer:
            'Sympathetic surge / rebound hypertension (often peaking 24–72 hours post-cessation), signaled by headache, tachycardia, flushing, agitation, and elevated blood pressure—requiring urgent medical/prescriber escalation.',
        },
        {
          id: 'pp-2-ex5',
          type: 'match',
          ageBand: 'young_adult',
          title: 'Matching ADHD Agents to Clinical Monitoring Priorities',
          instruction:
            'Match each ADHD medication to its defining clinical timeline and non-prescriber monitoring priority.',
          pairs: [
            {
              id: 'm1',
              cue: 'Lisdexamfetamine (prodrug amphetamine)',
              target: 'Smooth 10–14 hr coverage with lower immediate-peak abuse profile; monitor late-night sleep latency, caffeine stacking, and midday appetite.',
            },
            {
              id: 'm2',
              cue: 'Guanfacine ER (selective alpha-2A agonist)',
              target: '1–2+ week onset; monitor early sedation/orthostatic dizziness and strictly prevent abrupt discontinuation (rebound hypertension).',
            },
            {
              id: 'm3',
              cue: 'Atomoxetine / Viloxazine (selective NET modulators)',
              target: '2–6+ week gradual steady-state onset with 24-hour coverage and zero rebound; screen GI nausea, irritability, and FDA boxed suicidality risk.',
            },
            {
              id: 'm4',
              cue: 'Methylphenidate ER (biphasic / OROS)',
              target: 'Day-1 onset; map exact clock times to distinguish midday peak blunting ("zombie effect") from late-afternoon rebound.',
            },
          ],
          rationale:
            'Each ADHD class carries distinct onset kinetics and vulnerability windows—knowing whether an agent works on Day 1 (stimulants) vs. Week 4–6 (atomoxetine/viloxazine) and carries alpha-2 rebound BP risk makes your session observations immediately actionable for prescribers.',
          reviewPrompt:
            'Why do atomoxetine and viloxazine require different psychotherapy expectation-setting and safety monitoring than stimulants?',
          reviewAnswer:
            'They take 2–6+ weeks to reach full therapeutic effect (preventing early dropout if framed ahead), provide smooth 24-hour coverage without afternoon rebound, and carry an FDA boxed warning for pediatric/young-adult suicidality.',
        },
        {
          id: 'pp-2-ex6',
          type: 'sequence',
          ageBand: 'adolescent',
          title: 'Building a High-Yield Stimulant Monitoring Loop for Prescribers',
          scenario:
            'A 14-year-old starting mixed amphetamine salts ER has comorbid generalized anxiety and variable sleep.',
          instruction:
            'Order the 4 steps to maximize pharmacotherapy-psychotherapy coordination across the first month.',
          orderedSteps: [
            {
              id: 's1',
              text: 'Collect pre-medication baseline ADHD ratings (home + school), baseline anxiety severity, sleep onset latency, and baseline meal patterns.',
              hint: 'Establishes whether anxiety or insomnia preceded the stimulant.',
            },
            {
              id: 's2',
              text: 'Track target behaviors and somatic/affective shifts by exact clock time relative to morning ingestion (onset, 2–4 hr peak, late-afternoon drop, bedtime).',
              hint: 'Separates peak overstimulation from afternoon rebound.',
            },
            {
              id: 's3',
              text: 'Implement non-pharmacological scaffolding: ED-safe breakfast/evening nutrition timing, afternoon decompression routine, caffeine audit, and CBT executive skills.',
              hint: 'Prevents misattributing sleep debt, hunger, or energy drinks to medication failure.',
            },
            {
              id: 's4',
              text: 'Send a concise, clock-anchored SBAR update to the prescriber summarizing academic gains alongside exact timing of any anxiety, appetite, or sleep shifts.',
              hint: 'Equips the prescriber to fine-tune dose or formulation safely.',
            },
          ],
          rationale:
            'Prescribers rarely see youth across an entire school day; a psychologist’s time-anchored functional log paired with behavioral scaffolding dramatically improves dosing accuracy and minimizes unnecessary medication switching.',
          reviewPrompt:
            'Why should psychologists audit caffeine and energy-drink intake in adolescents and young adults on stimulants?',
          reviewAnswer:
            'Stacking high-dose caffeine on stimulants synergistically precipitates palpitations, jitteriness, panic-like somatic spirals, and severe sleep-onset insomnia that are frequently misattributed to stimulant intolerance or worsening anxiety.',
        },
      ],
    },

    // =========================================================================
    // UNIT 3: Mood Stabilizers, Atypicals & Urgent Red Flags
    // =========================================================================
    {
      id: 'psychopharm-3',
      trackId: 'psychopharm',
      unitNumber: 3,
      title: 'Mood Stabilizers, Atypicals & Urgent Red Flags',
      subtitle: 'Akathisia traps, EPS/TD, metabolic/prolactin shifts, lamotrigine rash & lithium toxicity',
      estimatedMinutes: 15,
      xpReward: 140,
      ageBands: ['child', 'adolescent', 'young_adult'],
      masteryLevel: 'Developmental Nuance',
      exercises: [
        {
          id: 'pp-3-ex1',
          type: 'concept',
          title: 'High-Acuity Red Flags: Akathisia, Metabolic Shifts, SJS & Lithium Toxicity',
          eyebrow: 'Life-Safety Observation for Non-Prescribers',
          coreMechanism:
            'Second-generation antipsychotics (SGAs: risperidone, aripiprazole, quetiapine, lurasidone) modulate D2 and 5-HT2A receptors across mesolimbic, nigrostriatal, and tuberoinfundibular pathways—producing movement syndromes and metabolic/endocrine cascades to which youth are disproportionately vulnerable. Mood stabilizers (lithium, lamotrigine) have narrow safety margins where subtle somatic cues precede medical emergencies.',
          clinicalBullets: [
            'Akathisia — The Master Clinician’s #1 Misdiagnosis Trap: Especially common with aripiprazole, lurasidone, and risperidone (and occasionally SSRIs). Presents as unbearable inner somatic restlessness ("crawling out of my skin") + pacing/leg jiggling. Routinely misread by therapists as "worsening anxiety or agitation"—yet carries sharply elevated acute suicide risk.',
            'EPS & Tardive Dyskinesia: Watch for acute dystonia (painful neck twist/torticollis, upward eye deviation/oculogyric crisis = ER emergency), drug-induced parkinsonism (masked facies, shuffling, cogwheel stiffness), and late-onset involuntary lip-smacking/tongue/limb movements (TD).',
            'Pediatric Metabolic & Prolactin Vulnerability (Correll et al. SATIETY): Youth gain weight and develop dyslipidemia/insulin resistance significantly faster than adults on SGAs (olanzapine > quetiapine/risperidone > aripiprazole/lurasidone). Risperidone strongly elevates prolactin—watch for amenorrhea, galactorrhea, and adolescent gynecomastia.',
            'Two Non-Negotiable Emergency Rules: (1) LAMOTRIGINE: Any new unexplained rash during titration (especially Weeks 2–8, or with fever/sore throat/mucosal lesions) requires SAME-DAY medical/prescriber evaluation to rule out Stevens-Johnson Syndrome (SJS/TEN) or DRESS. (2) LITHIUM: Fine hand tremor is common/benign; COARSE tremor, ataxia, slurred speech, vomiting/diarrhea, or confusion = suspected LITHIUM TOXICITY (often triggered by heat/sports dehydration or OTC ibuprofen/naproxen!).',
          ],
          developmental: {
            child:
              'Ages 6–11 prescribed risperidone or aripiprazole (e.g., ASD irritability, severe mood dysregulation) often express akathisia as frantic pacing, bedtime kicking, or sudden aggression. Ask concretely: "Do your legs feel like they have a motor inside that won’t turn off?"',
            adolescent:
              'Ages 12–17 rarely volunteer SGA-induced amenorrhea, breast tenderness/gynecomastia, or weight-shame-driven restriction unless invited with weight-neutral, non-shaming normalization. On lithium, explicitly review sports hydration and OTC NSAID (Advil/Aleve) hazards.',
            young_adult:
              'Ages 18–26 on lamotrigine or lithium face unique adherence disruptions (stopping lamotrigine for >5 days requires prescriber re-titration from scratch to avoid SJS; binge drinking, vomiting, or NSAIDs on lithium rapidly precipitate toxicity).',
          },
          evidenceCitation:
            'Correll et al. (2009, JAMA SATIETY cohort); Findling et al. (AACAP Pediatric Bipolar & Antipsychotic Monitoring Parameters); Barnes (1989, Akathisia Rating Scale); NICE CG185 / NG134.',
          clinicalPearl:
            'Whenever a client recently started or increased aripiprazole, lurasidone, or risperidone and suddenly presents with "unbearable panic" and pacing, think AKATHISIA first—do NOT run interoceptive exposure on a dopamine-blockade emergency.',
        },
        {
          id: 'pp-3-ex2',
          type: 'differential',
          ageBand: 'young_adult',
          vignetteTitle: '"My Anxiety Exploded—I Want to Jump Out of My Skin"',
          presentation:
            'Chloe, 20, with treatment-resistant MDD, had aripiprazole 5mg added to her SSRI 9 days ago. She walks into your office unable to sit still, repeatedly standing up to pace, shifting weight from foot to foot, and wringing her hands. She says, "My panic is the worst it’s ever been—my insides feel electrified, I can’t stop moving my legs, and honestly if I have to feel like this for one more day I don’t know if I can stay safe." She denies catastrophic panic cognitions ("I’m not worried about dying or failing—it’s just this horrible physical buzz in my legs and chest").',
          keySignals: [
            '9 days post-initiation of aripiprazole (high-akathisia D2 partial agonist)',
            'Intense subjective inner restlessness ("electrified," "jump out of my skin") + objective motor restlessness (pacing, shifting weight)',
            'Absence of typical panic cognitions alongside acute suicidal desperation driven by somatic torment',
          ],
          prompt:
            'What is the highest-priority clinical formulation and immediate psychologist response?',
          options: [
            {
              id: 'a',
              label: 'Worsening Panic Disorder — guide her through 10 minutes of diaphragmatic breathing and interoceptive exposure to tolerate the somatic buzz',
              isCorrect: false,
              rationale:
                'Classic iatrogenic trap: trying to force a client with acute neuroleptic-induced akathisia to "sit still and accept the sensation" intensifies agony, ruptures alliance, and ignores an urgent, medically reversible cause of acute suicidal risk.',
            },
            {
              id: 'b',
              label: 'Aripiprazole-Induced Acute Akathisia — pause routine CBT, conduct immediate suicide risk assessment/safety planning, and initiate same-day prescriber escalation',
              isCorrect: true,
              rationale:
                'Temporal onset (Day 9 post-aripiprazole), intolerable inner somatic drive to move, objective leg restlessness/pacing, and lack of cognitive panic cues are classic akathisia. Because akathisia acutely elevates suicide risk, validate that this is likely a treatable medication side effect (providing huge psychological relief), complete C-SSRS safety planning, and contact the prescriber same-day.',
            },
            {
              id: 'c',
              label: 'Aripiprazole-Triggered Mixed Hypomania — track her mood for 7 days before emailing her psychiatrist',
              isCorrect: false,
              rationale:
                'Waiting 7 days when a client expresses acute suicidal desperation ("don’t know if I can stay safe") and classic motoric akathisia is dangerously delayed.',
            },
            {
              id: 'd',
              label: 'Acute Akathisia — tell her to take 50mg of Benadryl tonight and stop the aripiprazole immediately',
              isCorrect: false,
              rationale:
                'Correct recognition, wrong scope: recommending OTC pharmacologic treatments or instructing abrupt cessation independently crosses medical scope (and anticholinergics like diphenhydramine are actually less effective for akathisia than prescriber-guided beta-blockers/mirtazapine/dose adjustments).',
            },
          ],
          takeaway:
            'Akathisia masquerades as severe anxiety/agitation and acutely drives suicidality; naming it as a likely reversible medication effect immediately lowers hopelessness while you complete safety planning and escalate to the prescriber same-day.',
          reviewPrompt:
            'What two features (subjective + objective) define akathisia, and why is missing it clinically dangerous?',
          reviewAnswer:
            'Subjective intolerable inner restlessness ("jumping out of one’s skin") + objective motor restlessness (pacing, leg jiggling, inability to sit); missing it leads therapists to misapply anxiety skills while leaving an acute, reversible driver of suicidal impulses unaddressed.',
        },
        {
          id: 'pp-3-ex3',
          type: 'spotter',
          ageBand: 'adolescent',
          title: 'Spot the Fatal Delay in Lamotrigine Rash Triage',
          context:
            'Sienna, 16, started lamotrigine 25mg 18 days ago for bipolar II depression and just stepped up to 50mg 4 days ago. Mid-session she scratches her collarbone and mentions a new rash.',
          instruction:
            'Identify the single segment representing a life-threatening clinical judgment error.',
          segments: [
            {
              id: 's1',
              speaker: 'Client',
              text: '"Hey, weird question—I woke up with this pink blotchy rash on my chest and neck, and my throat feels scratchy like I’m catching a cold. Could it just be the new detergent my mom bought?"',
              isError: false,
              explanation:
                'A new rash on the upper trunk/neck accompanied by flu-like prodrome (sore throat) during Weeks 2–8 of lamotrigine titration is a critical SJS/TEN / DRESS red flag.',
            },
            {
              id: 's2',
              speaker: 'Therapist',
              text: '"I’m glad you pointed that out right away—whenever someone is starting lamotrigine, we always pay close attention to skin changes."',
              isError: false,
              explanation:
                'Appropriately flags clinical relevance without inducing panic.',
            },
            {
              id: 's3',
              speaker: 'Therapist',
              text: '"Since it’s not blistering yet and you’re feeling mostly calm, let’s put a note in your phone to try hydrocortisone cream and definitely show your psychiatrist at your Tuesday visit in five days."',
              isError: true,
              explanation:
                'CRITICAL EMERGENCY RULE VIOLATION: Early Stevens-Johnson Syndrome (SJS) / TEN often begins as a benign-looking pink maculopapular rash with flu-like prodrome (sore throat, malaise, fever) BEFORE blistering or mucosal sloughing occurs. Waiting 5 days can be fatal. Any new unexplained rash during lamotrigine titration warrants SAME-DAY prescriber or urgent medical evaluation.',
            },
            {
              id: 's4',
              speaker: 'Therapist',
              text: '"Let’s bring your mom in for the last few minutes so we can loop her in clearly and make sure you get proper medical eyes on it right away."',
              isError: false,
              explanation:
                'Caregiver involvement for a minor with an urgent medical red flag is essential.',
            },
          ],
          correction:
            'Apply the non-negotiable lamotrigine rash rule: do NOT reassure as detergent dermatitis and NEVER wait 5 days. Calmly explain to Sienna and her parent that any new rash during lamotrigine titration—especially with a sore throat—requires same-day evaluation by her prescriber, pediatrician, or urgent care/ED (especially if fever, eye/mouth soreness, or spreading develops).',
          reviewPrompt:
            'What is the non-negotiable clinical rule when a client on lamotrigine develops any new unexplained rash during titration?',
          reviewAnswer:
            'Treat as an urgent same-day medical/prescriber evaluation to rule out SJS/TEN or DRESS—never "watch and wait" for blistering, especially if accompanied by fever, sore throat, or mucosal symptoms.',
        },
        {
          id: 'pp-3-ex4',
          type: 'dialogue',
          ageBand: 'adolescent',
          clientLabel: 'Elena, 14 — Severe Mood Dysregulation on Risperidone 1.5mg',
          sessionContext:
            'Elena started risperidone 4 months ago; her explosive outbursts improved dramatically, but today she arrives tearful and wearing an oversized hoodie despite warm weather.',
          clientQuote:
            '"I’ve gained 14 pounds since starting risperidone and I haven’t had my period in three months. I hate my body so much—I’ve started skipping lunch at school and hiding snacks so I stop blowing up."',
          prompt:
            'Choose the response that delivers ED-safe framing, catches the endocrine red flag, and bridges effectively to the prescriber.',
          options: [
            {
              id: 'a',
              label: '"Risperidone increases appetite, so skipping lunch backfires—let’s start a daily calorie-counting app together so you can lose the 14 pounds in a healthier, controlled way."',
              isCorrect: false,
              rationale:
                'Iatrogenic eating-disorder trigger: prescribing calorie tracking and weight-loss goals to a distressed 14-year-old already engaging in meal-skipping accelerates restrictive eating pathology—and completely misses the 3-month amenorrhea.',
            },
            {
              id: 'b',
              label: '"Thank you for trusting me with how painful this has been. First, rapid weight shifts on risperidone are a known biological effect of how this medicine alters metabolism—NOT a failure of your willpower—and skipping lunch actually puts your body and mood in real danger. Second, missing your period for three months is an important medical signal that risperidone may be raising a hormone called prolactin. With your permission, let’s update your mom and prescriber promptly so they can check metabolic and prolactin labs and review all your medical options while we protect regular, nourishing meals."',
              isCorrect: true,
              rationale:
                'Masterful integration: de-shames and externalizes SGA metabolic weight gain (ED-safe framing), interrupts emerging lunch restriction immediately, identifies 3-month amenorrhea as a classic marker of risperidone-induced hyperprolactinemia (and rules out pregnancy medically via prescriber), and initiates collaborative medical review without crossing prescribing scope.',
            },
            {
              id: 'c',
              label: '"Weight gain and irregular periods are really normal at age 14 during puberty—the most important thing is that your mood outbursts are finally stable, so try not to stress about it."',
              isCorrect: false,
              rationale:
                'Invalidates body distress, overlooks emerging restrictive eating behaviors, and misses both pediatric metabolic syndrome risk (Correll et al.) and hyperprolactinemia-induced amenorrhea (which can impair adolescent bone mineral density).',
            },
            {
              id: 'd',
              label: '"Risperidone is notorious for weight and prolactin—tell your psychiatrist to switch you to lurasidone or aripiprazole right away."',
              isCorrect: false,
              rationale:
                'Directing a specific antipsychotic switch crosses non-prescribing scope and risks triangulating the adolescent against her psychiatrist.',
            },
          ],
          takeaway:
            'Protect youth on SGAs with weight-neutral, ED-safe framing (externalizing metabolic shifts, interrupting compensatory restriction) while proactively flagging endocrine red flags like amenorrhea/galactorrhea (risperidone hyperprolactinemia) to the prescriber.',
          reviewPrompt:
            'Which second-generation antipsychotic carries the highest risk of hyperprolactinemia in youth, and what clinical signs should psychologists watch for?',
          reviewAnswer:
            'Risperidone (and paliperidone); watch for amenorrhea/oligomenorrhea, galactorrhea, breast tenderness, and adolescent gynecomastia—prompting prescriber lab review.',
        },
        {
          id: 'pp-3-ex5',
          type: 'match',
          ageBand: 'young_adult',
          title: 'Urgent Medical Triage: Routine Side Effect vs. Emergency Escalation',
          instruction:
            'Match each clinical presentation to the accurate pharmacologic mechanism and required level of escalation.',
          pairs: [
            {
              id: 'u1',
              cue: '19-year-old on lithium 900mg notices a mild, fine symmetric hand tremor while holding a coffee cup; steady dose, normal hydration.',
              target: 'Benign steady-state lithium side effect; assess functional distress and log for routine prescriber follow-up.',
            },
            {
              id: 'u2',
              cue: '20-year-old on lithium played 3 hours of humid summer tennis, took 800mg ibuprofen for knee pain, and now has coarse shaking, vomiting, and slurred speech.',
              target: 'Suspected acute LITHIUM TOXICITY (dehydration + NSAID-impaired renal clearance); urgent ED medical evaluation.',
            },
            {
              id: 'u3',
              cue: '15-year-old started risperidone 48 hours ago and suddenly develops painful involuntary neck twisting (torticollis) and upward-locked gaze.',
              target: 'Acute dystonic reaction (nigrostriatal EPS); urgent emergency/ER medical care for rapid reversal.',
            },
            {
              id: 'u4',
              cue: '17-year-old on Week 4 of lamotrigine develops a spreading red rash across her torso with low-grade fever and mouth tenderness.',
              target: 'Suspected Stevens-Johnson Syndrome (SJS/TEN); immediate emergency/same-day medical assessment.',
            },
          ],
          rationale:
            'Recognizing the bright line between benign fine lithium tremor and toxic coarse tremor/ataxia—and knowing that summer dehydration + OTC NSAIDs precipitate lithium toxicity—can literally save a young adult’s life.',
          reviewPrompt:
            'Why are OTC NSAIDs (ibuprofen, naproxen) and dehydration uniquely hazardous for adolescents and young adults taking lithium?',
          reviewAnswer:
            'Both dehydration (sodium depletion) and NSAIDs reduce renal lithium clearance, causing serum lithium levels to spike abruptly into the toxic range (coarse tremor, ataxia, vomiting, slurred speech, confusion).',
        },
        {
          id: 'pp-3-ex6',
          type: 'sequence',
          ageBand: 'adolescent',
          title: 'Psychologist Triage Protocol for Suspected Acute Medication Toxicity',
          scenario:
            'During an afternoon session, an adolescent on lithium or lamotrigine displays acute neurological or dermatological red-flag symptoms.',
          instruction:
            'Order the 4 clinical steps to ensure rapid medical safety within your scope of practice.',
          orderedSteps: [
            {
              id: 't1',
              text: 'Pause the psychotherapy agenda immediately and gather objective somatic/behavioral observations, onset timing, recent dose changes, hydration status, and OTC medication exposure.',
              hint: 'Precision data accelerates medical triage.',
            },
            {
              id: 't2',
              text: 'Screen immediate medical and psychiatric acuity (neurologic/ataxia signs, mucosal/fever rash signs, airway/dystonia, or akathisia-driven acute suicidality) to decide ED vs. same-day prescriber escalation.',
              hint: 'Determines emergency transport vs. urgent same-day clinic evaluation.',
            },
            {
              id: 't3',
              text: 'Deliver calm, clear, scope-appropriate guidance to youth and caregivers—facilitating direct medical/prescriber contact without independently prescribing or instructing dose changes.',
              hint: 'Prevents both panic and unauthorized medical directives.',
            },
            {
              id: 't4',
              text: 'Send a concise SBAR clinical update to the prescriber/medical team (per ROI or imminent safety exception) and document observations, escalations, and confirmed medical handoff.',
              hint: 'Closes the interdisciplinary safety loop.',
            },
          ],
          rationale:
            'Structured escalation ensures life-threatening adverse drug events receive rapid medical eyes while keeping the psychologist’s documentation and scope airtight.',
          reviewPrompt:
            'When a minor presents in session with suspected lithium toxicity or acute dystonia, what is the psychologist’s primary clinical role?',
          reviewAnswer:
            'Gather precise objective observations and triggers, facilitate immediate caregiver/medical escalation (ED or urgent prescriber evaluation), avoid giving independent dosing orders, and transmit a concise SBAR handoff.',
        },
      ],
    },

    // =========================================================================
    // UNIT 4: Anxiolytics, Sleep Agents & Prescriber Collaboration
    // =========================================================================
    {
      id: 'psychopharm-4',
      trackId: 'psychopharm',
      unitNumber: 4,
      title: 'Anxiolytics, Sleep Agents & Prescriber Collaboration',
      subtitle: 'PRN exposure interference, non-benzo anxiolytics, sleep agents & crisp SBAR handoffs',
      estimatedMinutes: 15,
      xpReward: 150,
      ageBands: ['child', 'adolescent', 'young_adult'],
      masteryLevel: 'Expert Synthesis',
      exercises: [
        {
          id: 'pp-4-ex1',
          type: 'concept',
          title: 'Adjunctive Anxiolytics, Sleep Agents & Inhibitory Learning Protection',
          eyebrow: 'Pharmacology Meets Exposure Science & Interprofessional Craft',
          coreMechanism:
            'Effective exposure therapy relies on inhibitory learning and expectancy violation (Craske et al.): the client’s nervous system must encode "I felt peak panic AND survived without catastrophe." Fast-acting PRN rescue medications (especially benzodiazepines, and functionally even PRN hydroxyzine when used as a safety signal) interfere via two pathways—pharmacologic impairment of fear-extinction memory consolidation/state-dependent learning, and cognitive safety-signal misattribution ("I only survived because of the pill").',
          clinicalBullets: [
            'Benzodiazepines (Lorazepam, Clonazepam, Alprazolam): Rarely first-line in youth (AACAP); carry risks of paradoxical behavioral disinhibition in children/teens, cognitive sedation, dependence/misuse in young adults, and direct extinction/exposure interference (Otto et al., Craske et al.).',
            'Non-Benzo Anxiolytics: HYDROXYZINE (H1 antagonist) offers non-addictive acute somatic calming (sedation/anticholinergic dry mouth) but still functions as a psychological safety behavior during ERP if taken reflexively. BUSPIRONE (5-HT1A partial agonist) requires SCHEDULED daily dosing for 2–4+ weeks—zero PRN effect. PROPRANOLOL (non-selective beta-blocker) dampens peripheral tremor/palpitations in performance anxiety without altering central worry; contraindicated in asthma/bradycardia.',
            'Sleep Agents & CBT-I Synergy: MELATONIN is primarily a chronobiotic (often most effective at low doses 0.5–3mg timed 1–3h pre-bed for delayed sleep phase alongside morning bright light, rather than 10mg at midnight). TRAZODONE (5-HT2A/H1/alpha-1 antagonist) is frequently used off-label for insomnia; monitor morning hangover, orthostatic dizziness, and counsel awareness of rare priapism emergency.',
            'Gold-Standard SBAR Collaboration: Busy pediatricians and psychiatrists value 60-second, data-anchored updates (Situation, Background with validated scales, Objective Assessment, Collaborative Request) that NEVER prescribe doses or triangulate families.',
          ],
          developmental: {
            child:
              'Ages 6–11 rarely receive benzodiazepines outside acute procedural/crisis care; when PRN hydroxyzine is prescribed, coach caregivers so it does not become an automatic accommodation ritual replacing graduated exposure.',
            adolescent:
              'Ages 12–17 frequently struggle with circadian phase delay (biological shift + late-night screens). High-dose melatonin taken right at bedtime causes vivid dreams and morning grogginess; coordinate chronobiotic timing with CBT-I and prescriber review.',
            young_adult:
              'Ages 18–26 commonly arrive from primary care or urgent care with PRN alprazolam/lorazepam for panic. Never shame the client or criticize their PCP—teach the inhibitory-learning safety-signal model and co-create a prescriber-aligned exposure plan.',
          },
          evidenceCitation:
            'Craske et al. (2014, 2022, Behaviour Research and Therapy); Otto et al. (2016, Exposure-Based CBT & Pharmacotherapy); Walter et al. (2020, AACAP Anxiety CPG); Gradisar et al. (adolescent delayed sleep phase / melatonin chronobiology).',
          clinicalPearl:
            'Never unilaterally tell a client to stop a prescribed PRN benzodiazepine—instead, illuminate the safety-signal mechanism ("the pill steals credit from your own nervous system") and partner with their prescriber on an exposure-aligned plan.',
        },
        {
          id: 'pp-4-ex2',
          type: 'dialogue',
          ageBand: 'young_adult',
          clientLabel: 'Tessa, 22 — Panic Disorder with Agoraphobia',
          sessionContext:
            'Tessa is preparing for her first in-vivo grocery store exposure in CBT. Before leaving your office, she pats her jacket pocket and mentions a PRN prescription from her primary care doctor.',
          clientQuote:
            '"Don’t worry, I brought my Ativan in my pocket just in case—my doctor told me to take one whenever I feel a panic attack starting so it doesn’t get out of control."',
          prompt:
            'Select the therapist response that protects inhibitory learning, respects scope boundaries, and avoids prescriber triangulation.',
          options: [
            {
              id: 'a',
              label: '"You cannot bring Ativan into an exposure—hand it to me or leave it in your car right now, because benzodiazepines completely ruin CBT."',
              isCorrect: false,
              rationale:
                'Coercive and crosses scope by unilaterally overriding a physician’s prescription without collaborative psychoeducation or prescriber coordination; frequently provokes dropout or secret hiding of pills.',
            },
            {
              id: 'b',
              label: '"Honestly, primary care doctors shouldn’t be handing out Ativan for panic—it’s addictive and outdated. Let’s just skip it today."',
              isCorrect: false,
              rationale:
                'Triangulates the client against her medical provider, damages interdisciplinary trust, and issues an independent directive to skip prescribed medication.',
            },
            {
              id: 'c',
              label: '"I’m really glad you told me—it makes complete sense you’re following your doctor’s guidance to stay safe. In exposure therapy, we’ve learned something fascinating: when a rescue pill is taken—or even relied on as a pocket talisman—the brain tends to give the pill all the credit (\'I only survived because of Ativan\') instead of learning that your own body can ride out panic safely. I never change what your doctor prescribes; how would you feel about us reaching out to your PCP together with a release so all three of us can align on an exposure-friendly plan?"',
              isCorrect: true,
              rationale:
                'Gold-standard execution: validates adherence, teaches inhibitory learning / safety-signal attribution without jargon or shame, upholds strict non-prescribing scope, and initiates triadic collaboration with the PCP.',
            },
            {
              id: 'd',
              label: '"Having a backup plan is great—go ahead and take half a tablet before we walk into the store if your anxiety hits a 7 out of 10."',
              isCorrect: false,
              rationale:
                'Both crosses scope (giving a specific "half a tablet" dosing instruction) and directly sabotages fear extinction via state-dependent learning and safety-signal reinforcement.',
            },
          ],
          takeaway:
            'Handle PRN rescue medications in ERP with zero triangulation: teach the credit-stealing safety-signal mechanism collaboratively and bring the prescriber into a unified exposure plan via ROI.',
          reviewPrompt:
            'Through what two mechanisms do PRN benzodiazepines undermine exposure therapy outcomes?',
          reviewAnswer:
            '(1) Pharmacologic interference with extinction memory consolidation / state-dependent learning, and (2) cognitive safety-signal attribution ("I only survived because I took the pill"), preventing expectancy violation.',
        },
        {
          id: 'pp-4-ex3',
          type: 'differential',
          ageBand: 'adolescent',
          vignetteTitle: '"My Buspirone Does Nothing for Tests & Melatonin Gives Me Nightmares"',
          presentation:
            'Marcus, 17, with GAD and delayed sleep phase (falling asleep at 2:00 AM, exhausted for 7:30 AM school), tells you: "Both of my meds are trash. My psychiatrist gave me buspirone, so I took one right before my AP Calculus exam yesterday and my heart still pounded the whole hour. And I took a 10mg melatonin gummy at 1:00 AM when I still couldn’t sleep, and it gave me crazy nightmares and made me a zombie until noon."',
          keySignals: [
            'Using buspirone on an as-needed (PRN) basis right before an acute stressor',
            'Taking a high supraphysiologic melatonin dose (10mg) AFTER biological midnight rather than as an earlier chronobiotic cue',
            'Preserved insight and clear misapplication of both agents’ actual mechanisms',
          ],
          prompt:
            'Which clinical conceptualization and psychologist next step is MOST accurate?',
          options: [
            {
              id: 'a',
              label: 'Treatment-Refractory GAD & Paradoxical Melatonin Reaction — update the prescriber that both agents have failed',
              isCorrect: false,
              rationale:
                'Neither agent was actually given a valid therapeutic trial—reporting "medication failure" to the prescriber without clarifying how Marcus is actually taking them leads to unnecessary polypharmacy.',
            },
            {
              id: 'b',
              label: 'Mechanism-Timing Mismatch on Both Agents — provide clear psychoeducation on how buspirone (scheduled daily 2–4 wk onset) and melatonin (chronobiotic timing/dose) actually work, check his exact prescription instructions, and send a clarifying update to his prescriber',
              isCorrect: true,
              rationale:
                'Buspirone (5-HT1A partial agonist) has ZERO immediate PRN panic-blunting effect and must be taken daily on a schedule for 2–4+ weeks; similarly, 10mg melatonin at 1:00 AM triggers vivid dreams and morning grogginess without advancing circadian phase. Clarifying mechanism/adherence (without altering doses yourself) and looping back to the prescriber solves both problems.',
            },
            {
              id: 'c',
              label: 'Adolescent Non-Adherence — instruct him to drop melatonin to 1mg at 9:00 PM and take buspirone twice daily starting tonight',
              isCorrect: false,
              rationale:
                'Even though lower earlier melatonin and scheduled buspirone align with pharmacologic principles, issuing direct dosing directives independently oversteps psychologist scope; verify his prescribed regimen and coordinate with his prescriber.',
            },
            {
              id: 'd',
              label: 'Performance Anxiety Requiring Beta-Blockade — tell Marcus to ask his doctor for propranolol for AP exams instead',
              isCorrect: false,
              rationale:
                'Prematurely suggesting a specific alternative prescription bypasses correcting his misunderstanding of his existing regimen and crosses scope (plus propranolol requires medical screening for asthma/bradycardia).',
            },
          ],
          takeaway:
            'Before calling any anxiolytic or sleep agent "ineffective," audit HOW and WHEN the teen is taking it—PRN misuse of buspirone and midnight megadosing of melatonin are two of the most common preventable treatment failures in adolescent care.',
          reviewPrompt:
            'Why does taking buspirone 30 minutes before an anxiety-provoking event fail clinically?',
          reviewAnswer:
            'Buspirone is a non-sedating 5-HT1A partial agonist with no acute GABAergic/PRN effect; it requires consistent scheduled daily dosing for 2–4+ weeks to reduce generalized anxiety.',
        },
        {
          id: 'pp-4-ex4',
          type: 'match',
          ageBand: 'young_adult',
          title: 'Adjunctive Anxiolytics & Sleep Agents: Clinical Pearls',
          instruction:
            'Match each adjunctive agent to the single highest-yield clinical pearl for a practicing psychologist.',
          pairs: [
            {
              id: 'a1',
              cue: 'Propranolol (PRN for public speaking / performance)',
              target: 'Blunts peripheral tremor, sweating, and tachycardia—not cognitive worry; requires medical rule-out of asthma, bradycardia, or low BP.',
            },
            {
              id: 'a2',
              cue: 'Hydroxyzine (PRN for acute anxiety spikes)',
              target: 'Non-habit-forming H1 antihistamine; watch for daytime sedation and prevent reflexive use as a safety behavior during ERP.',
            },
            {
              id: 'a3',
              cue: 'Trazodone (off-label for insomnia)',
              target: 'Sedating 5-HT2A/H1/alpha-1 antagonist; monitor morning grogginess, orthostatic dizziness, and rare priapism emergency awareness.',
            },
            {
              id: 'a4',
              cue: 'Melatonin (delayed sleep phase in youth)',
              target: 'Acts primarily as a circadian timing cue (chronobiotic) best paired with CBT-I and morning light; megadoses at midnight worsen grogginess/vivid dreams.',
            },
          ],
          rationale:
            'Each adjunctive agent has a sharp clinical boundary: understanding what it DOES and DOES NOT treat empowers psychologists to pair pharmacology with CBT-I and exposure cleanly.',
          reviewPrompt:
            'What medical contraindication must always be kept in mind when a client mentions wanting or using propranolol for performance anxiety?',
          reviewAnswer:
            'Asthma/reactive airway disease (non-selective beta-2 blockade can trigger bronchospasm), as well as bradycardia, hypotension/orthostasis, and eating-disorder-related bradycardia.',
        },
        {
          id: 'pp-4-ex5',
          type: 'sequence',
          ageBand: 'child',
          title: 'Structuring a 60-Second SBAR Clinical Update to a Prescriber',
          scenario:
            'You are sending a brief clinical update to a busy pediatrician regarding an 11-year-old who started sertraline 4 weeks ago for OCD and anxiety.',
          instruction:
            'Arrange the 4 components of an SBAR interdisciplinary communication in optimal order.',
          orderedSteps: [
            {
              id: 'sb1',
              text: 'Situation: One crisp sentence stating client name/DOB, signed ROI on file, current medication/dose, and urgency level (routine 4-week update vs. same-day flag).',
              hint: 'Tells the prescriber in 5 seconds why you are contacting them and how urgently.',
            },
            {
              id: 'sb2',
              text: 'Background: Baseline validated scores (e.g., SCARED, CY-BOCS), start/titration dates, and current therapy modality (weekly ERP + parent SPACE).',
              hint: 'Anchors change against objective pre-medication benchmarks.',
            },
            {
              id: 'sb3',
              text: 'Assessment (Behavioral Observations): Quantified symptom changes, sleep/appetite/side-effect observations, and explicit C-SSRS safety status—free of dosing orders.',
              hint: 'Concrete data the prescriber cannot observe in a 15-minute medical check.',
            },
            {
              id: 'sb4',
              text: 'Request / Collaboration: Respectful ask for prescriber medical review/impressions, shared targets to monitor over the next 4 weeks, and best direct callback window.',
              hint: 'Invites true two-way collaboration while respecting medical authority.',
            },
          ],
          rationale:
            'Pediatricians and psychiatrists read SBAR notes in under 30 seconds; leading with urgency, verified ROI, baseline-to-current scores, and non-prescriptive observations builds trusted referral partnerships.',
          reviewPrompt:
            'What makes a psychologist’s SBAR update immediately useful—and non-irritating—to a busy pediatrician or child psychiatrist?',
          reviewAnswer:
            'Brevity (<1 page), explicit urgency tag + ROI confirmation, objective baseline-to-current rating scales and time-stamped observations, and collaborative framing that defers all prescribing decisions to the physician.',
        },
        {
          id: 'pp-4-ex6',
          type: 'spotter',
          ageBand: 'child',
          title: 'Spot the Scope Creep in a Prescriber Consultation Note',
          context:
            'You are reviewing a supervisee’s draft portal message to a child psychiatrist regarding Lucas, 11, who takes sertraline 50mg daily and hydroxyzine 10mg PRN for OCD.',
          instruction:
            'Identify the single segment in the draft note that violates non-prescribing scope and damages interprofessional collaboration.',
          segments: [
            {
              id: 'n1',
              speaker: 'Note',
              text: 'SITUATION (Routine 6-Week Update; signed ROI on file): Sharing a brief ERP & symptom trajectory update for Lucas M. (DOB 04/12/2015), currently taking sertraline 50mg daily and hydroxyzine 10mg PRN.',
              isError: false,
              explanation:
                'Crisp, respectful opener specifying urgency, ROI, and active regimen.',
            },
            {
              id: 'n2',
              speaker: 'Note',
              text: 'OBSERVATIONS: CY-BOCS decreased modestly from 26 at baseline to 23 at Week 6. Sleep latency and appetite are stable, C-SSRS is negative, and Lucas is tolerating sertraline without activation. However, parents report giving hydroxyzine prior to 4 of 5 home exposure practices.',
              isError: false,
              explanation:
                'High-value quantified data (CY-BOCS delta, side effects, safety screen, and specific behavioral observation of PRN hydroxyzine paired with exposures).',
            },
            {
              id: 'n3',
              speaker: 'Note',
              text: 'RECOMMENDATION: Please discontinue the hydroxyzine immediately since it ruins exposure learning, and increase his sertraline to 100mg at his next refill because 50mg is clearly subtherapeutic for pediatric OCD.',
              isError: true,
              explanation:
                'SCOPE CREEP & INTERPROFESSIONAL RUPTURE: Issuing prescriptive directives ("discontinue hydroxyzine," "increase sertraline to 100mg") crosses the legal/ethical boundary of a non-prescribing psychologist and alienates medical colleagues.',
            },
            {
              id: 'n4',
              speaker: 'Note',
              text: 'COLLABORATION: Happy to coordinate our next 4 weeks of ERP homework around whatever medical plan you recommend—please let me know any specific behavioral targets you’d like me to track.',
              isError: false,
              explanation:
                'Exemplary collaborative closing inviting shared clinical tracking.',
            },
          ],
          correction:
            'Replace the prescriptive directive with an objective collaborative request: "Given the modest CY-BOCS shift at Week 6 and frequent pre-exposure PRN hydroxyzine use potentially functioning as a safety signal, I wanted to flag these observations for your medical review ahead of his follow-up so we can align his ERP plan with your clinical guidance."',
          reviewPrompt:
            'How should a psychologist reframe a concern that a youth’s OCD dose may be subtherapeutic when emailing the prescriber?',
          reviewAnswer:
            'Present objective baseline-to-current severity scores (e.g., CY-BOCS), duration at current dose, tolerability, and ERP adherence—and invite the prescriber’s medical evaluation rather than specifying a target dose.',
        },
      ],
    },
  ],

  // ===========================================================================
  // 4-STAGE BRANCHING CASE SIMULATION
  // ===========================================================================
  caseSimulation: {
    id: 'case-psychopharm-1',
    trackId: 'psychopharm',
    title: 'The Week-3 Surge: Activation, Mania, or Panic?',
    clientProfile: 'Leo, 14 — 9th-grade student with MDD & GAD',
    ageBand: 'adolescent',
    setting: 'Outpatient private practice (collaborating with community pediatrician; signed ROI on file)',
    presentingProblem:
      'Started fluoxetine 10mg 3 weeks ago; increased to 20mg 6 days ago. Arrives at 4:30 PM Thursday with acute restlessness, 2:00 AM insomnia, snapping irritability, and frightened parents asking whether they should stop the pill tonight.',
    modalitiesIntegrated: [
      'Clinical Psychopharmacology Monitoring',
      'Suicide Risk Assessment (C-SSRS)',
      'Behavioral Activation / Distress Tolerance',
      'SBAR Prescriber Collaboration',
    ],
    difficulty: 'Master Clinician',
    xpReward: 200,
    stages: [
      {
        id: 'cs-pp-stage-1',
        stageLabel: 'Stage 1 — Urgent Differential in the Room',
        narrative:
          'Leo walks in bouncing both heels rapidly against the floor, eyes bloodshot. His mother hands you her phone showing text messages where Leo snapped at his sister last night. Leo interrupts her: "Stop talking about me like I’m broken! I woke up at 2 AM wired, my legs feel crawly, I’m exhausted, and I hate everyone right now." His father leans forward: "This all blew up since we bumped his Prozac to 20mg last Friday. Is he turning bipolar?"',
        clinicalData: [
          'Fluoxetine timeline: 10mg Days 1–15 (tolerated well) -> 20mg Days 16–21 (6 days ago)',
          'Baseline PHQ-9A: 15 (passive SI denied); Baseline SCARED: 38',
          'Current sleep: 4 hrs last 2 nights; waking at 2:00 AM feeling "wired AND dead tired"',
          'Family psychiatric history: Mother with GAD; no known bipolar I/II history',
        ],
        decisionPrompt:
          'What is your highest-priority clinical assessment step in the next 10 minutes?',
        options: [
          {
            id: 's1-opt1',
            approachTag: 'Premature CBT Coaching',
            therapistAction:
              'Normalize the irritability as normal teenage sleep deprivation and teach Leo a 10-minute progressive muscle relaxation exercise before addressing the medication.',
            quality: 'pitfall',
            allianceDelta: -1,
            skillDelta: 0,
            clientResponse:
              'Leo shifts aggressively in his chair: "I literally just told you my legs feel crawly—trying to relax makes it ten times worse!" His parents look visibly alarmed that you haven’t addressed their safety question.',
            supervisorNote:
              'Launching relaxation skills onto acute SSRI-induced behavioral activation/akathisia without differential screening or C-SSRS assessment misses a critical FDA boxed-warning safety window.',
          },
          {
            id: 's1-opt2',
            approachTag: 'Targeted Differential + C-SSRS Screen',
            therapistAction:
              'Calmly slow the room down, validate Leo’s intense somatic distress, and conduct a focused differential (activation/akathisia vs. bipolar switch: checking need for sleep vs. exhaustion, grandiosity, pressured flight of ideas, subjective motor restlessness) PLUS a direct, private C-SSRS check for emerging suicidal thoughts/impulses.',
            quality: 'optimal',
            allianceDelta: 2,
            skillDelta: 2,
            clientResponse:
              'Leo visibly exhales when you ask specifically about the "crawly" leg urge. Privately, he denies grandiosity, racing brilliant ideas, or feeling energized—he feels "miserable and exhausted." On C-SSRS, he admits one fleeting passive thought at 3 AM ("I just wanted my brain to turn off") with zero plan, intent, or urges to act.',
            supervisorNote:
              'Textbook master-clinician execution: you distinguished dose-linked SSRI behavioral activation + mild akathisia (intact need for sleep, exhausted distress, Day 6 post-titration) from mania while capturing crucial passive ideation tied to 2 AM hyperarousal.',
          },
          {
            id: 's1-opt3',
            approachTag: 'Focused Bipolar Screening Only',
            therapistAction:
              'Run through DSM-5 manic criteria with Leo and his parents together to reassure them it isn’t bipolar disorder, skipping private suicidality screening so you don’t alarm him.',
            quality: 'partial',
            allianceDelta: 1,
            skillDelta: 1,
            clientResponse:
              'The parents feel slightly calmer hearing Leo lacks grandiosity, but Leo stays guarded with his parents watching and never discloses his 3 AM "wish my brain would turn off" thought.',
            supervisorNote:
              'Good differential instinct, but acute SSRI activation/akathisia and insomnia are primary drivers of Week 1–4 suicidal ideation—never skip a direct, developmentally respectful private C-SSRS screen.',
          },
        ],
      },
      {
        id: 'cs-pp-stage-2',
        stageLabel: 'Stage 2 — The 4:45 PM "Should We Stop Tonight?" Scope Dilemma',
        narrative:
          'You invite Leo’s parents back in (with Leo’s agreement to share his safety plan and distress accurately). It is now 4:45 PM on Thursday. Leo’s father looks directly at you: "Our pediatrician’s office closes at 5:00. Just give us a straight answer—do we skip tomorrow morning’s 20mg pill or cut it back to 10mg tonight?"',
        clinicalData: [
          'C-SSRS: Fleeting passive SI at 3 AM, no intent/plan/behavior; willing to co-create overnight safety plan',
          'Medication kinetics: Fluoxetine (active metabolite norfluoxetine) half-life ~7–15 days',
          'Signed ROI with pediatrician on file; 15 minutes before clinic closing',
        ],
        decisionPrompt:
          'How do you respond to the parents’ urgent demand for a dosing decision?',
        options: [
          {
            id: 's2-opt1',
            approachTag: 'Scope-Aligned Live Bridge + Kinetics Context',
            therapistAction:
              'Hold a clear, calm non-prescribing boundary without abandoning them: explain that dosing adjustments must come from his pediatrician, offer to call the pediatrician’s urgent nurse line RIGHT NOW together before 5:00 PM (with after-hours on-call backup), share reassuring context that fluoxetine’s long half-life means they are not facing abrupt withdrawal while awaiting medical guidance, and finalize tonight’s sleep/safety plan.',
            quality: 'optimal',
            allianceDelta: 2,
            skillDelta: 2,
            clientResponse:
              'Both parents visibly relax as you pick up the clinic line with them in the room. Leo says, "Thanks for actually calling instead of telling us to wait until next month." You reach the triage nurse and leave an urgent callback flag before 5:00 PM.',
            supervisorNote:
              'This is the gold standard: you protect scope-of-practice boundaries firmly, leverage accurate pharmacokinetic context (long norfluoxetine half-life) to reduce parental panic, and take active real-time care coordination action.',
          },
          {
            id: 's2-opt2',
            approachTag: 'Well-Meaning Scope Overstep',
            therapistAction:
              'Tell them, "Since fluoxetine stays in the body for weeks anyway, go ahead and drop him back to 10mg tomorrow morning and message the pediatrician Monday."',
            quality: 'pitfall',
            allianceDelta: 0,
            skillDelta: 0,
            clientResponse:
              'The parents follow your instruction, but when the pediatrician learns Monday that a psychologist independently altered a prescription amid passive SI without calling the on-call line, trust between providers fractures and liability spikes.',
            supervisorNote:
              'Never issue independent dosing reductions—even when clinically intuitive. Facilitating immediate prescriber/on-call contact protects both client safety and interprofessional integrity.',
          },
          {
            id: 's2-opt3',
            approachTag: 'Rigid Boundary Without Bridge',
            therapistAction:
              'State, "As a psychologist I cannot comment on medications at all; you’ll need to figure that out with your pediatrician on your own," and pivot back to cognitive restructuring.',
            quality: 'partial',
            allianceDelta: -2,
            skillDelta: 0,
            clientResponse:
              'Leo’s mother tears up in frustration ("Why are we paying for coordinated care if nobody talks to each other?") and the family leaves feeling abandoned at 5:00 PM.',
            supervisorNote:
              'Holding a scope boundary never means becoming unhelpful or siloed. Active care coordination (live call/portal SBAR + overnight safety plan) is core doctoral psychology practice.',
          },
        ],
      },
      {
        id: 'cs-pp-stage-3',
        stageLabel: 'Stage 3 — The 90-Second SBAR Prescriber Call',
        narrative:
          'At 5:05 PM, the pediatrician’s covering physician calls you back directly: "Hi Doctor, I have about 90 seconds before I leave the clinic—tell me what you’re seeing with Leo."',
        clinicalData: [
          'ROI verified on chart',
          'Exact titration link: 10mg x 2 wks (tolerated) -> 20mg 6 days ago',
          'Symptoms: 2 AM insomnia (4h sleep, exhausted), crawly lower-limb restlessness, snapping irritability',
          'Differential & Safety: No grandiosity/decreased sleep need; C-SSRS passive SI at 3 AM, no plan/intent; safety plan active with parents',
        ],
        decisionPrompt:
          'Which verbal SBAR handoff best serves Leo and the physician in 90 seconds?',
        options: [
          {
            id: 's3-opt1',
            approachTag: 'Vague Alarmist Summary',
            therapistAction:
              '"Leo is having a really rough reaction to the Prozac—he’s super agitated, didn’t sleep, snapped at his family, and had a suicidal thought at 3 AM. His parents are freaking out and think he might be bipolar, so I think he needs to come off 20mg right away."',
            quality: 'pitfall',
            allianceDelta: -1,
            skillDelta: 0,
            clientResponse:
              'The physician tenses up: "Wait—is he actively suicidal needing the ER right now, or is this restlessness? And let’s hold off on deciding doses until I have actual clinical specifics."',
            supervisorNote:
              'Unstructured, emotionally charged summaries omit critical risk stratification (passive vs. active SI), fail to differentiate activation from mania, and include an inappropriate dosing directive.',
          },
          {
            id: 's3-opt2',
            approachTag: 'Lengthy Narrative Without Clear Ask',
            therapistAction:
              'Recite Leo’s developmental history, school stressors, family dynamics, and baseline PHQ-9A item-by-item before mentioning the 20mg increase at the very end.',
            quality: 'partial',
            allianceDelta: 0,
            skillDelta: 1,
            clientResponse:
              'The physician interrupts politely at 60 seconds: "I’m sorry to jump in—can you give me the bottom line on safety and what changed since Friday?"',
            supervisorNote:
              'Medical colleagues rely on inverted-pyramid SBAR communication: lead with the urgent clinical signal, titration date, objective observations, and C-SSRS risk tier in the first 20 seconds.',
          },
          {
            id: 's3-opt3',
            approachTag: 'Crisp SBAR Clinical Handoff',
            therapistAction:
              'Deliver structured SBAR: "Same-day behavioral activation flag on Leo (ROI on file), 6 days after increasing fluoxetine 10mg to 20mg (tolerated 10mg well for 2 weeks). Since Day 3 on 20mg: 2 AM insomnia with daytime exhaustion, subjective crawly leg restlessness, and irritability—no grandiosity or decreased need for sleep. Private C-SSRS showed one fleeting passive thought at 3 AM, zero plan/intent, robust parent-backed safety plan in place. Could you connect with his parents tonight regarding medical guidance for tomorrow’s dose?"',
            quality: 'optimal',
            allianceDelta: 2,
            skillDelta: 2,
            clientResponse:
              'The physician responds immediately: "That is extraordinarily helpful—thank you. Clearly sounds like titration-linked activation rather than mania or an ER crisis. I’ll call his dad right now and see Leo in clinic tomorrow afternoon."',
            supervisorNote:
              'Flawless interprofessional communication: crisp, time-anchored, safety-stratified, differential-informed, and 100% respectful of medical decision-making.',
          },
        ],
      },
      {
        id: 'cs-pp-stage-4',
        stageLabel: 'Stage 4 — Repairing Alliance After Dose Adjustment',
        narrative:
          'The pediatrician evaluated Leo the next day, stepped his fluoxetine back to 10mg, and within 10 days Leo’s 2 AM insomnia and crawly restlessness completely resolved. At Week 5, Leo’s PHQ-9A has already dropped from 15 to 11 and he attended all 5 days of school. Yet in session he crosses his arms and says: "That week on 20mg made me feel totally crazy. I’m done trusting meds—and honestly I’m scared my brain is just broken."',
        clinicalData: [
          'Current dose: Fluoxetine 10mg (Week 5 total); sleep back to 8 hrs/night, zero restlessness',
          'PHQ-9A: 15 (baseline) -> 11 (Week 5); school attendance 5/5 days',
          'C-SSRS: Fully negative for 2 consecutive weeks',
        ],
        decisionPrompt:
          'How do you respond to protect Leo’s autonomy, repair medication/treatment trust, and consolidate therapeutic gains?',
        options: [
          {
            id: 's4-opt1',
            approachTag: 'Validate, De-Pathologize & Anchor Objective Gains',
            therapistAction:
              'Validate how genuinely miserable and frightening that somatic week felt, explicitly separate a speed-of-titration biological side effect from "going crazy or having a broken brain," reflect back his concrete Week-5 progress (8-hour sleep, 5/5 school days, PHQ-9A drop) as collaborative agency—where speaking up promptly got his care adjusted—and explore what questions he wants to bring directly to his pediatrician.',
            quality: 'optimal',
            allianceDelta: 2,
            skillDelta: 2,
            clientResponse:
              'Leo uncrosses his arms: "Okay, yeah—it actually does make sense that the jump to 20 was just too fast for my body, not me losing my mind. And honestly, mornings at school HAVE felt less heavy this week."',
            supervisorNote:
              'By separating pharmacodynamic titration sensitivity from identity ("broken brain"), highlighting how his own self-advocacy drove a rapid medical fix, and grounding in objective Week-5 data, you protect adolescent autonomy and long-term treatment engagement.',
          },
          {
            id: 's4-opt2',
            approachTag: 'Defensive Medical Persuasion',
            therapistAction:
              'Remind Leo that his PHQ-9A dropped four points so he needs to stay positive about fluoxetine and trust that his doctor knows best.',
            quality: 'pitfall',
            allianceDelta: -2,
            skillDelta: 0,
            clientResponse:
              'Leo shuts down: "Nobody listens to how awful that actually felt—you just care about my school attendance score."',
            supervisorNote:
              'Dismissing an aversive somatic drug experience in favor of rating-scale persuasion triggers adolescent reactance and silent non-adherence.',
          },
          {
            id: 's4-opt3',
            approachTag: 'Pure Empathic Validation Without Reframing',
            therapistAction:
              'Validate that medication side effects can be scary and tell him it’s completely okay if he decides to stop taking fluoxetine after his next visit.',
            quality: 'partial',
            allianceDelta: 1,
            skillDelta: 0,
            clientResponse:
              'Leo feels heard momentarily, but leaves still believing his Week-3 activation meant he "went crazy" and primed to abandon an already-working 10mg dose.',
            supervisorNote:
              'Empathy alone misses a crucial psychoeducational repair: helping the teen distinguish a reversible titration-rate side effect from psychopathology or medication incompatibility.',
          },
        ],
      },
    ],
    expertSynthesis: {
      formulation:
        'Leo experienced classic SSRI-induced behavioral activation with mild akathisia triggered by a rapid Week-2 dose escalation (fluoxetine 10mg -> 20mg), distinct from a bipolar switch (preserved need for sleep with exhaustion, absence of grandiosity/euphoria, tight temporal coupling to titration) and accompanied by transient hyperarousal-linked passive suicidal ideation.',
      keyMechanisms: [
        'Acute serotonin receptor hyperstimulation during titration outpaces delayed neurotrophic mood adaptation, provoking motor restlessness, insomnia, and irritability.',
        'Fluoxetine’s active metabolite (norfluoxetine) carries a 7–15 day elimination half-life, meaning abrupt single-dose withdrawal is not an immediate risk while dose changes still belong strictly to the prescriber.',
        'Structured SBAR communication with verified ROI, exact titration dates, differential findings, and C-SSRS stratification enables rapid same-day medical resolution.',
      ],
      pitfallsAvoided: [
        'Misdiagnosing SSRI behavioral activation as emerging bipolar I mania or forcing relaxation skills onto acute akathisia.',
        'Skipping private C-SSRS risk screening during the peak FDA boxed-warning activation window.',
        'Crossing scope of practice by advising parents to drop the dose independently—or conversely refusing to bridge care at 4:45 PM.',
      ],
      developmentalTakeaway:
        'Adolescents readily internalize aversive pharmacologic side effects as proof that their brain is "broken" or "going crazy." Naming activation accurately, involving the teen in real-time medical advocacy, and anchoring to objective Week 4–6 functional gains turns a crisis into durable treatment empowerment.',
    },
  },
};
