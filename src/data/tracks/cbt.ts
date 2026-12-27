import type { ClinicalTrack } from '../../types/curriculum';

export const cbtTrack: ClinicalTrack = {
  id: 'cbt',
  title: 'Contemporary CBT & Exposure Science',
  shortTitle: 'Modern CBT & ERP',
  subtitle: 'Inhibitory learning, pediatric ERP, BA & transdiagnostic UP',
  category: 'Core Modality',
  accent: 'terracotta',
  iconName: 'Flame',
  description:
    'Move far beyond manualized thought-record worksheets and habituation-era exposure ladders. Master Craske’s inhibitory learning architecture, precision pediatric and young-adult ERP for taboo obsessions and covert mental rituals, process-focused behavioral experiments, youth Behavioral Activation, and transdiagnostic UP-C/UP-A and TF-CBT pacing.',
  expertOutcome:
    'Design expectancy-violating exposures without safety-behavior contamination, dismantle covert OCD rituals and caregiver reassurance loops, run non-invalidating cognitive experiments and outside-in adolescent BA, and integrate UP-C/UP-A and TF-CBT without avoidance drift.',
  lessons: [
    // =========================================================================
    // UNIT 1: INHIBITORY LEARNING MODEL (BEYOND HABITUATION)
    // =========================================================================
    {
      id: 'cbt-1',
      trackId: 'cbt',
      unitNumber: 1,
      title: 'Inhibitory Learning Model (Beyond Habituation)',
      subtitle: 'Expectancy violation, deepened extinction, variability & covert safety behaviors',
      estimatedMinutes: 12,
      xpReward: 120,
      ageBands: ['child', 'adolescent', 'young_adult'],
      masteryLevel: 'Foundational Depth',
      exercises: [
        {
          id: 'cbt-1-ex1',
          type: 'concept',
          title: 'Why Within-Session SUDs Drop Does Not Predict Retention',
          eyebrow: 'Exposure Mechanism',
          coreMechanism:
            'Under Foa & Kozak’s classic Emotional Processing Theory (EPT), clinicians waited for within-session Subjective Units of Distress (SUDs) to drop by 50% as proof of "habituation." Contemporary translational neuroscience (Craske et al., 2008, 2014, 2022) demonstrates that fear extinction does NOT erase the original threat association (CS–US). Instead, exposure builds a competing inhibitory memory (CS–noUS) mediated by the ventromedial prefrontal cortex (vmPFC) and hippocampus that suppresses amygdala output. Critically, within-session fear reduction is neither necessary nor predictive of long-term retention; what drives durable inhibitory learning is maximal prediction error (expectancy violation)—the mismatch between the client’s feared outcome and what actually unfolds—consolidated across varied contexts so the new CS–noUS memory wins retrieval competition under stress.',
          clinicalBullets: [
            'Target falsifiable expectancies ("If my heart hits 140 bpm in the back row for 10 minutes, I will pass out") rather than chasing a low SUDs number before ending a trial.',
            'Expectancy violation is proportional to surprise (Rescorla-Wagner prediction error): keep the client focused on the feared CS–US contingency instead of distracting or reassuring them beforehand.',
            'Eliminate subtle safety behaviors and conditioned inhibitors (water bottles, exits, parental gaze, mid-exposure calming breaths) that allow the brain to misattribute safety ("I only survived because I breathed").',
            'Plan for return of fear (spontaneous recovery, context renewal, reinstatement) from Day 1 via stimulus/context variability, deepened extinction, and spaced retrieval cues.',
          ],
          developmental: {
            child:
              'Frame exposures as "Worry-Detector Science Experiments": "Your alarm brain predicts 100% that something awful happens if you stay in the dark hallway for 2 minutes without holding Dad’s hand. We don’t need your tummy butterflies to vanish—we’re just collecting scientist proof about what your alarm got wrong."',
            adolescent:
              'Use predictive-coding / algorithm language to preserve autonomy: "Anxiety isn’t broken—it’s running an overfitted threat prediction. Feeling freaked out while you stay in the room doesn’t mean the exposure failed; staying scared and still surviving is literally the strongest data patch you can feed your nervous system."',
            young_adult:
              'Explicitly distinguish distress tolerance from symptom eradication: "We’re not trying to make your nervous system quiet on command—chasing calm actually keeps the threat loop alive. We’re engineering high-contrast prediction errors so your brain encodes a stronger safety memory that holds up outside this office."',
          },
          evidenceCitation:
            'Craske, M. G., Treanor, M., Conway, C. C., Zbozinek, T., & Vervliet, B. (2014). Maximizing exposure therapy: An inhibitory learning approach. Behaviour Research and Therapy, 58, 10–23; Craske et al. (2022), World Psychiatry.',
          clinicalPearl:
            'Within-session SUDs habituation does not predict long-term extinction retention; maximize CS–noUS prediction error, strip covert safety signals, and vary contexts so the inhibitory memory wins retrieval later.',
        },
        {
          id: 'cbt-1-ex2',
          type: 'dialogue',
          ageBand: 'young_adult',
          clientLabel: 'Maya, 21 — College senior with panic disorder & agoraphobia',
          sessionContext:
            'Maya drank espresso, did 60 seconds of hyperventilation, and is sitting in the middle of a crowded student union away from exits. Her pre-trial prediction was: "If my heart races and I feel dizzy for 10 minutes without sitting by the door, I will faint in front of everyone (85% confident)." At minute 12, her SUDs is still 7/10.',
          clientQuote:
            '"My heart is still pounding at a 7 and the room looks weird. Should we stay here until my anxiety drops to a 2 so the exposure actually works—or should I do my 4-7-8 box breathing right now so I don’t pass out?"',
          prompt:
            'Choose the response that maximizes inhibitory learning rather than slipping into habituation chasing or safety-behavior rescue.',
          options: [
            {
              id: 'a',
              label: 'Wait for SUDs to habituate below 3/10 before leaving',
              sublabel: '"Let’s stay put until your body settles to a 2 so we don’t sensitize your fear."',
              isCorrect: false,
              rationale:
                'Reflects outdated habituation theory. Staying strictly to force a SUDs drop teaches Maya that high anxiety itself is dangerous and must be eliminated before leaving, while failing to guarantee better follow-up retention (Craske et al., 2014).',
            },
            {
              id: 'b',
              label: 'Coach 4-7-8 breathing to bring arousal down safely',
              sublabel: '"Use your box breathing right now to steady your autonomic system while staying in your seat."',
              isCorrect: false,
              rationale:
                'Classic covert safety-behavior contamination. If Maya deploys calming breathing while predicting she will faint, her brain attributes non-fainting to the breathing ("protection from extinction"), weakening CS–noUS inhibitory learning.',
            },
            {
              id: 'c',
              label: 'Anchor on expectancy violation & affect labeling without chasing calm',
              sublabel: '"Notice your brain predicted 85% you’d faint within 10 minutes—we’re at minute 12, you’re upright, and you didn’t use breathing to save yourself. Name what’s here: pounding heart, dread—and let’s check what your prediction score is now."',
              isCorrect: true,
              rationale:
                'Directly consolidates inhibitory learning: highlights the falsified catastrophe (prediction error), blocks safety-behavior attribution, recruits neutral affect labeling (right vlPFC engagement), and reinforces that sustained 7/10 distress does not invalidate learning.',
            },
            {
              id: 'd',
              label: 'Deliver physiological reassurance about fainting mechanics',
              sublabel: '"Remember, panic raises blood pressure whereas fainting requires a drop—so it’s biologically impossible for you to pass out right now."',
              isCorrect: false,
              rationale:
                'Cognitive reassurance delivered mid-exposure blunts prediction error and shifts learning from experiential mismatch ("I stayed dizzy and survived") to clinician-supplied certainty, which is unavailable when Maya panics alone.',
            },
          ],
          takeaway:
            'End exposure trials when the feared expectancy window has been violated—not when SUDs hits an arbitrary floor—and actively block mid-trial arousal-control strategies that steal credit from CS–noUS learning.',
          reviewPrompt:
            'During an exposure, a client’s SUDs stays at 7/10 past their feared timeframe and they ask to do calming breaths or wait until it drops to 2/10. What is the optimal inhibitory learning move?',
          reviewAnswer:
            'Do not chase SUDs drop or introduce calming breaths (safety behavior). Highlight the violated expectancy, use neutral affect labeling, and consolidate what their body proved while still anxious.',
        },
        {
          id: 'cbt-1-ex3',
          type: 'match',
          ageBand: 'adolescent',
          title: 'Mapping Inhibitory Learning Augmentations to Clinical Execution',
          instruction:
            'Pair each inhibitory learning mechanism from Craske et al. with its precise, non-habituation clinical execution in adolescent exposure therapy.',
          pairs: [
            {
              id: 'p1',
              cue: 'Deepened Extinction',
              target:
                'Extinguish two threat cues separately (e.g., rapid heart rate via stair-sprinting AND eating alone in the cafeteria), then combine both simultaneously in one trial to amplify prediction error.',
            },
            {
              id: 'p2',
              cue: 'Stimulus & Context Variability',
              target:
                'Randomize exposure difficulty, locations, time of day, and accompanying cues rather than progressing rigidly from SUDs 20 to 100 in identical clinic sessions.',
            },
            {
              id: 'p3',
              cue: 'Affect Labeling (Linguistic Processing)',
              target:
                'Prompt brief, matter-of-fact verbal naming of internal states ("tight throat, feeling panicky and embarrassed") during peak arousal without attempting cognitive reappraisal.',
            },
            {
              id: 'p4',
              cue: 'Removal of Conditioned Safety Signals',
              target:
                'Systematically fade the therapist’s proximity, hidden phone texting, mints, and exit-row seating so non-occurrence of catastrophe is credited solely to the cue itself.',
            },
          ],
          rationale:
            'Each strategy strengthens either encoding (deepened extinction, safety-signal removal) or retrieval across real-world shifts (variability, affect labeling). Notably, affect labeling outperforms cognitive reappraisal during high autonomic arousal because it recruits right ventrolateral prefrontal inhibition without turning into argumentative safety-checking.',
          reviewPrompt:
            'How does deepened extinction strengthen inhibitory learning compared to standard single-cue exposure?',
          reviewAnswer:
            'Combining two separately extinguished threat cues creates a compounded threat expectancy; when no catastrophe occurs, the larger prediction error produces deeper, more durable CS–noUS inhibition.',
        },
        {
          id: 'cbt-1-ex4',
          type: 'spotter',
          ageBand: 'child',
          title: 'Spotting Covert Safety-Behavior Contamination in Pediatric Exposure',
          context:
            'Leo, 10, with severe emetophobia (fear of vomiting in school), is completing a cafeteria-smell exposure in clinic with his mother observing.',
          instruction:
            'Inspect this 4-segment exposure excerpt and tap the single segment where a well-meaning clinician inadvertently sabotages inhibitory learning.',
          segments: [
            {
              id: 's1',
              speaker: 'Therapist',
              text: '"Before we open the lunchbox with the lukewarm soup smell and look at the picture of a kid holding their stomach, what is your brain predicting will happen in the next 5 minutes, and how sure is it from 0 to 10?"',
              isError: false,
              explanation:
                'Strong pre-exposure setup: elicits an explicit, time-bound catastrophic expectancy and baseline belief rating without prematurely arguing with the child.',
            },
            {
              id: 's2',
              speaker: 'Client',
              text: '"My throat feels tight and gaggy. I’m 9 out of 10 sure I’m going to throw up right on your rug if I keep sniffing this!"',
              isError: false,
              explanation:
                'Clear, testable CS–US expectancy articulated during cue activation, setting up a high-value prediction error.',
            },
            {
              id: 's3',
              speaker: 'Therapist',
              text: '"Whoa, let’s pause and do five slow dragon belly breaths and sip your cold ginger ale right now so your nausea settles and you don’t throw up."',
              isError: true,
              explanation:
                'Clinical error: introducing diaphragmatic breathing and ginger ale contingent on nausea converts coping tools into active safety behaviors ("protection from extinction"). Leo’s brain encodes "I only didn’t vomit because I sipped ginger ale and breathed," leaving the core CS–US threat belief intact.',
            },
            {
              id: 's4',
              speaker: 'Parent',
              text: '"(From observation chair, following coaching) I can see your brain alarm is yelling really loud right now, Leo—and I know you can stay with your scientist test."',
              isError: false,
              explanation:
                'Excellent non-accommodating supportive parent statement: validates discomfort while communicating confidence in the child’s capacity to tolerate uncertainty without rescuing.',
            },
          ],
          correction:
            'Keep Leo in contact with the soup smell and tight throat sensation for the full 5-minute test window without ginger ale or calming breaths: "Notice that tight-throat feeling—let’s stay right here and find out whether your 9/10 vomit prediction comes true without any rescue tricks."',
          reviewPrompt:
            'Why does coaching diaphragmatic breathing *during* an emetophobia exposure often backfire?',
          reviewAnswer:
            'It functions as a safety behavior (protection from extinction), teaching the brain that catastrophe was prevented only by the breathing rather than disconfirming the threat expectancy.',
        },
        {
          id: 'cbt-1-ex5',
          type: 'sequence',
          ageBand: 'adolescent',
          title: 'Executing an Expectancy-Violation Exposure Trial',
          scenario:
            'Tessa, 16, has severe social anxiety and avoids ordering in public because she believes stumbling over her words will provoke public laughter and humiliation.',
          instruction:
            'Order the 5 micro-process steps for running an inhibitory-learning social anxiety exposure with Tessa.',
          orderedSteps: [
            {
              id: 'st1',
              text: 'Operationalize a falsifiable, time-bound threat expectancy and baseline conviction rating (e.g., "If I pause awkwardly and drop coins at the register, the barista will roll their eyes and 2+ people will laugh—85%").',
              hint: 'Start with a crisp, testable prediction before entering the cue.',
            },
            {
              id: 'st2',
              text: 'Audit and strip overt and covert safety behaviors (pre-rehearsing the script, keeping AirPods in, wearing a hood, avoiding eye contact, clutching an exit path).',
              hint: 'Block protection from extinction before the trial begins.',
            },
            {
              id: 'st3',
              text: 'Execute the exposure past the predicted timeframe while prompting brief affect labeling ("face hot, feeling awkward") and withholding clinician reassurance, regardless of SUDs level.',
              hint: 'Prioritize full expectancy contact over within-session calm.',
            },
            {
              id: 'st4',
              text: 'Conduct immediate post-trial retrieval consolidation: compare predicted vs. actual outcomes, re-rate conviction, and explicitly ask what surprised her brain—and if mild awkwardness occurred, whether it was survivable.',
              hint: 'Explicitly consolidate the CS–noUS mismatch into declarative memory.',
            },
            {
              id: 'st5',
              text: 'Program cross-context replication and deepened extinction (different cafes, noisier peers, combining awkward pause + asking for a napkin) to immunize against context renewal.',
              hint: 'Generalize retrieval beyond a single setting.',
            },
          ],
          rationale:
            'Post-exposure consolidation (Step 4) is frequently skipped by busy clinicians, yet explicit retrieval of the prediction mismatch ("What did you expect? What happened? What does that teach your alarm?") dramatically strengthens long-term memory consolidation (Craske et al., 2014).',
          reviewPrompt:
            'What critical consolidation step must immediately follow an expectancy-violation exposure trial?',
          reviewAnswer:
            'Explicitly compare the pre-trial catastrophic prediction against actual outcomes, check for covert safety attributions, re-rate conviction, and articulate the new learning rule.',
        },
        {
          id: 'cbt-1-ex6',
          type: 'differential',
          ageBand: 'young_adult',
          vignetteTitle: 'Post-Treatment Panic Relapse on a Rainy Highway',
          presentation:
            'Liam, 23, completed 10 sessions of driving exposure for panic disorder. Every trial took place on sunny Tuesday afternoons along the same 3-mile highway loop with his therapist in the passenger seat; his SUDs dropped reliably from 80 to 15. Two weeks post-termination, Liam drove solo at dusk in heavy rain on an unfamiliar interstate, experienced an abrupt 9/10 panic surge, and pulled onto the shoulder convinced his treatment had "completely worn off."',
          keySignals: [
            '100% of training trials occurred in identical daytime/weather/route context',
            'Therapist remained physically present in the car across all 10 trials',
            'Progress was indexed exclusively by within-session SUDs habituation (80 → 15)',
            'No new trauma occurred; symptoms spiked immediately upon context shift and solo driving',
          ],
          prompt:
            'What is the most accurate learning-theory formulation of Liam’s relapse?',
          options: [
            {
              id: 'a',
              label: 'Incomplete habituation requiring longer single-loop exposures',
              sublabel: 'His SUDs needed to reach 0/10 on the original loop before ending therapy.',
              isCorrect: false,
              rationale:
                'Lower terminal SUDs in a single safe context does not prevent return of fear in novel contexts; repeating the exact same sunny loop with the therapist would only entrench context-bound extinction.',
            },
            {
              id: 'b',
              label: 'Context renewal compounded by removal of the therapist as a conditioned safety signal',
              sublabel: 'The CS–noUS memory failed to retrieve outside the clinic/therapist context.',
              isCorrect: true,
              rationale:
                'Textbook ABA/ABC context renewal (Bouton, 2002) plus conditioned inhibition from the therapist’s constant presence. Because inhibitory memories are context-gated while excitatory fear memories generalize freely, solo rainy night driving retrieved the intact original CS–US memory.',
            },
            {
              id: 'c',
              label: 'Spontaneous emergence of unrecognized PTSD requiring trauma reprocessing',
              sublabel: 'The acute dusk-rain spike points to an unexamined traumatic driving memory.',
              isCorrect: false,
              rationale:
                'Nothing in the vignette indicates a Criterion A event or intrusion/avoidance trauma cluster; misdiagnosing predictable context renewal as occult trauma diverts treatment away from context-varied solo exposure.',
            },
            {
              id: 'd',
              label: 'Treatment-refractory panic requiring immediate pharmacological escalation',
              sublabel: 'Relapse after 10 sessions proves CBT alone is insufficient for his neurobiology.',
              isCorrect: false,
              rationale:
                'Liam showed rapid acquisition during sessions—the deficit was in generalization architecture (no solo fading, no weather/time/route variability), not biological non-response to exposure.',
            },
          ],
          takeaway:
            'Excitatory fear generalizes automatically across contexts, whereas inhibitory safety learning is tightly context-dependent. Always fade therapist presence early and train across varied environments, times, and physiological states.',
          reviewPrompt:
            'Why do clients who look "cured" in clinic exposures frequently relapse in novel real-world settings?',
          reviewAnswer:
            'Context renewal and conditioned safety signals: the original CS–US memory generalizes automatically, while the new CS–noUS inhibitory memory fails to retrieve without the clinic/therapist cues.',
        },
      ],
    },

    // =========================================================================
    // UNIT 2: PEDIATRIC & YA ERP FOR COMPLEX OCD
    // =========================================================================
    {
      id: 'cbt-2',
      trackId: 'cbt',
      unitNumber: 2,
      title: 'Pediatric & YA ERP for Complex OCD',
      subtitle: 'Taboo intrusive thoughts, covert mental rituals, caregiver accommodation & imaginal scripts',
      estimatedMinutes: 14,
      xpReward: 140,
      ageBands: ['child', 'adolescent', 'young_adult'],
      masteryLevel: 'Core Execution',
      exercises: [
        {
          id: 'cbt-2-ex1',
          type: 'concept',
          title: 'Dismantling Taboo Obsessions, Covert Mental Compulsions & Accommodation',
          eyebrow: 'Pediatric & YA ERP Architecture',
          coreMechanism:
            'The Pediatric OCD Treatment Study trials (POTS I, March et al., 2004; POTS II, Franklin et al., 2011) establish Exposure and Response Prevention (ERP)—alone or combined with an SSRI in severe presentations—as first-line intervention for youth OCD. In taboo/unacceptable-thought OCD (harm, sexual/POCD, scrupulosity, relationship OCD), the engine of pathology is not the intrusive thought itself—which occurs in >90% of healthy humans (Rachman & de Silva; Abramowitz et al.)—but catastrophic misappraisal via Thought-Action Fusion (TAF: moral TAF "thinking it is as evil as doing it" and likelihood TAF "thinking it makes it happen") and covert compulsions (mental review, neutralizing images, prayer-repeating, somatic/groinal checking, and soliciting reassurance). Attempting to debate the content of an obsession ("Prove you aren’t a monster") enters OCD’s epistemological trap and functions as reassurance.',
          clinicalBullets: [
            'Target the *process* of certainty-seeking rather than the *content* of the intrusion: shift from "Is this thought true?" to "Can I allow this unwanted thought to sit here without doing a mental or behavioral ritual?"',
            'Audit invisible mental rituals relentlessly—silent replaying, "canceling" bad thoughts with good ones, checking whether a body sensation felt pleasurable/anxious, and covert self-reassurance are full compulsions requiring Response Prevention.',
            'Treat family accommodation (answering "just one" reassurance question, proxy-checking, altering household routines) as an active maintaining variable; pair child ERP with supportive parent boundary-setting (Lebowitz’s SPACE principles).',
            'Use imaginal exposure scripts for core fears that cannot or should not be enacted in vivo (e.g., accidentally harming a sibling, damnation, living forever with unverified guilt).',
          ],
          developmental: {
            child:
              'Externalize OCD cleanly ("The Trickster / Worry Bully") so shame drops: "Everyone’s brain makes weird pop-up spam thoughts—even scary or gross ones. The Trickster tries to make you hit the ‘delete’ button by counting or asking Mom. Bossing back means leaving the spam pop-up open without touching it."',
            adolescent:
              'De-stigmatize taboo/sexual/violent intrusions directly to break secrecy: "Intrusive thoughts usually hijack whatever you care about *most*—that’s why they feel horrifying. We’re not going to put your character on trial or argue with the thought; we’re going to starve the mental checking that keeps it pinned to your screen."',
            young_adult:
              'Differentiate ego-dystonic intrusion from values/identity: "OCD demands 100% epistemological certainty about unprovable questions of morality, sexuality, or future harm. ERP builds behavioral freedom inside uncertainty—letting the mental noise run without reviewing your memory, checking your feelings, or polling partners."',
          },
          evidenceCitation:
            'Pediatric OCD Treatment Study (POTS) Team (2004), JAMA; Franklin et al. (2011), JAMA (POTS II); Abramowitz, J. S., Deacon, B. J., & Whiteside, S. P. H. (2019). Exposure Therapy for Anxiety (2nd ed.); AACAP Practice Parameter for OCD.',
          clinicalPearl:
            'Never debate the content of a taboo obsession or offer truth-reassurance; dismantle covert mental rituals and family accommodation while building behavioral tolerance of unprovable uncertainty.',
        },
        {
          id: 'cbt-2-ex2',
          type: 'dialogue',
          ageBand: 'adolescent',
          clientLabel: 'Noah, 16 — High-conscientiousness teen with taboo intrusive thoughts',
          sessionContext:
            'After 4 sessions of rapport-building, Noah finally whispers that he gets sudden disturbing sexual/harm flashes when his 5-year-old cousin sits near him. He has zero history of inappropriate behavior, avoids family dinners, cries nightly, and spends hours mentally checking his groinal sensations for arousal.',
          clientQuote:
            '"I’ve never told anyone this because I thought you’d call the police. Please just tell me honestly as a psychologist—does getting that flash in my head mean I’m actually a predator or that I could snap?"',
          prompt:
            'Select the clinically optimal response that preserves safety assessment integrity while initiating an ERP uncertainty stance without reassurance.',
          options: [
            {
              id: 'a',
              label: 'Provide warm, decisive truth-reassurance to relieve his shame',
              sublabel: '"Noah, you are 100% NOT a predator—predators enjoy those thoughts, and the fact that you’re crying proves you would never hurt your cousin."',
              isCorrect: false,
              rationale:
                'One of the most common skilled-clinician misfires! While compassionate, "proving" he is safe via distress-markers feeds OCD’s reassurance loop. Within hours, OCD will counter: "What if I only cried to trick the therapist? What if I didn’t feel disgusted *enough*?"',
            },
            {
              id: 'b',
              label: 'Initiate an immediate child-protective safety plan barring contact with his cousin',
              sublabel: '"Thank you for telling me. Until these thoughts stop completely, we need to tell your parents to keep you separated from your cousin."',
              isCorrect: false,
              rationale:
                'Iatrogenic overreaction that conflates ego-dystonic intrusive obsessions (marked by horror, avoidance, and compulsive checking) with predatory intent/grooming. Imposing forced avoidance confirms moral/likelihood TAF and severely worsens OCD.',
            },
            {
              id: 'c',
              label: 'Validate courage, name the OCD mechanism (not content-proof), and pivot to uncertainty + RP',
              sublabel: '"It took huge courage to say that out loud. What you’re describing—horrifying, unwanted pop-up thoughts paired with avoidance and body-checking—is a classic, well-documented presentation of OCD, not a secret wish. Because I’m on your team against OCD, I’m not going to play the reassurance game of trying to prove 100% certainty; instead, we’re going to teach your brain that weird thoughts and random body sensations don’t require checking or hiding."',
              isCorrect: true,
              rationale:
                'Hits the exact gold standard: destigmatizes and accurately formulates ego-dystonic taboo OCD (preventing shame-driven dropout), explicitly declines content-reassurance ("not playing OCD’s certainty game"), and names covert groinal-checking as the behavioral target.',
            },
            {
              id: 'd',
              label: 'Use cognitive restructuring to gather evidence of his moral character',
              sublabel: '"Let’s make a two-column chart listing all the evidence that you’re a caring cousin versus evidence that you’re dangerous."',
              isCorrect: false,
              rationale:
                'Evidence-weighing columns for taboo obsessions quickly turn into structured mental review compulsions. OCD cannot be argued into 100% certainty; teaching the teen to debate thoughts keeps him trapped in the obsession.',
            },
          ],
          takeaway:
            'Distinguish diagnostic psychoeducation ("this pattern of ego-dystonic horror + checking is textbook OCD") from content reassurance ("I guarantee you would never act on it"), and target covert checking immediately.',
          reviewPrompt:
            'Why does telling an adolescent with taboo harm/POCD obsessions "The fact that you’re horrified proves you’d never do it" become an iatrogenic trap?',
          reviewAnswer:
            'It functions as content reassurance that strengthens OCD’s demand for certainty; soon the client monitors whether they feel "horrified enough," turning emotion-checking into a new compulsion.',
        },
        {
          id: 'cbt-2-ex3',
          type: 'spotter',
          ageBand: 'young_adult',
          title: 'Catching a Covert Mental Compulsion Disguised as "Good CBT"',
          context:
            'Priya, 20, is in Session 6 of ERP for scrupulosity/morality OCD. Her overt reassurance texts stopped weeks ago, yet daily obsessive distress remains elevated.',
          instruction:
            'Review this 4-segment ERP check-in and tap the segment containing the subtle clinical error.',
          segments: [
            {
              id: 's1',
              speaker: 'Therapist',
              text: '"Walk me through how your homework went—sending the quick, unedited text to your roommate without asking if she was mad at you."',
              isError: false,
              explanation:
                'Appropriate behavioral check-in tracking overt response prevention (no editing, no reassurance-seeking).',
            },
            {
              id: 's2',
              speaker: 'Client',
              text: '"I hit send without re-reading! Right after, I got that awful spike that I sounded cruel and selfish. So I used CBT in my head—I mentally replayed our last three conversations word-for-word to gather objective evidence that I’m a kind roommate, and after 15 minutes my anxiety dropped to a 2."',
              isError: false,
              explanation:
                'Client candidly reveals a covert mental review / self-reassurance compulsion masquerading as cognitive restructuring.',
            },
            {
              id: 's3',
              speaker: 'Therapist',
              text: '"Awesome work integrating your cognitive restructuring skills! Using logical evidence to talk down the anxiety from an 8 to a 2 while resisting texting her again is huge progress."',
              isError: true,
              explanation:
                'Clinical error: the clinician praised a covert mental compulsion! Mentally replaying conversations for 15 minutes to prove moral goodness and drive SUDs down to 2 is classic mental neutralizing/review—it actively blocked response prevention and reinforced the obsession.',
            },
            {
              id: 's4',
              speaker: 'Note',
              text: 'Client’s Y-BOCS obsession time has remained stuck at 3+ hours/day despite ceasing almost all overt reassurance texts over the past month.',
              isError: false,
              explanation:
                'Diagnostic hallmark of covert mental compulsions: overt rituals vanish while obsessive distress remains unchanged because rituals simply migrated inside the mind.',
            },
          ],
          correction:
            'Gently unmask the hidden compulsion without blaming Priya: "Catch what OCD did there—you stopped the overt text-checking, so OCD dressed up as ‘good CBT’ and pulled you into 15 minutes of mental replay to get relief. Next round, when the ‘maybe I sounded cruel’ spike hits, notice the urge to gather courtroom evidence in your head and drop the gavel: ‘Maybe I sounded off, maybe I didn’t—I’m moving on to my lecture.’"',
          reviewPrompt:
            'What clinical clue suggests a client’s overt ERP compliance is being undermined by covert mental compulsions?',
          reviewAnswer:
            'Overt rituals disappear, yet obsession frequency/distress stays flat—often because the client is performing mental review, neutralizing, or disguised "CBT evidence-gathering" to obtain temporary relief.',
        },
        {
          id: 'cbt-2-ex4',
          type: 'match',
          ageBand: 'child',
          title: 'Targeting Covert OCD Mechanisms & Caregiver Loops',
          instruction:
            'Match each complex OCD maintenance process with its precision ERP / caregiver intervention.',
          pairs: [
            {
              id: 'p1',
              cue: 'Mental Neutralizing ("Canceling" a bad image with a good thought or silent prayer)',
              target:
                'Deliberately allow the unwanted image or phrase to sit unedited on a cue card/mind without replacing, erasing, or "unduing" it.',
            },
            {
              id: 'p2',
              cue: 'Affective / Groinal "Feeling-Checking" (scanning body to verify disgust or absence of arousal)',
              target:
                'Drop deliberate somatic monitoring and treat involuntary physical sensations (groinal response, numbness, heart rate) as ambiguous background noise rather than moral data.',
            },
            {
              id: 'p3',
              cue: 'Caregiver Proxy-Checking & Repeated Verbal Reassurance',
              target:
                'Shift parents via advance collaborative announcement from content-reassurance to warm supportive statements that validate distress while declining to answer OCD’s questions.',
            },
            {
              id: 'p4',
              cue: 'Moral Thought-Action Fusion ("Having the thought makes me evil")',
              target:
                'Run experiential uncertainty/value-action exposures (holding the taboo thought while engaging in valued life) instead of compiling character-defense evidence lists.',
            },
          ],
          rationale:
            'Precision ERP matches the exact functional topography of the compulsion. When compulsions are covert or outsourced to caregivers, behavioral exposures alone fail unless response prevention explicitly encompasses mental neutralizing, internal checking, and family accommodation.',
          reviewPrompt:
            'In pediatric OCD, what replaces parent content-reassurance when reducing family accommodation?',
          reviewAnswer:
            'Advance-announced supportive statements combining empathy/validation with confidence in the child’s coping capacity—without answering the obsession’s content or performing proxy rituals.',
        },
        {
          id: 'cbt-2-ex5',
          type: 'sequence',
          ageBand: 'young_adult',
          title: 'Scripting & Delivering an Imaginal Exposure for a Core Fear',
          scenario:
            'Marcus, 22, has hit-and-run harm OCD and circles blocks or refreshes local news feeds after driving over any bump in the road.',
          instruction:
            'Order the 5 steps for constructing and executing an imaginal exposure targeting his unprovable core fear.',
          orderedSteps: [
            {
              id: 'st1',
              text: 'Pinpoint the unprovable core fear and downstream feared consequence (e.g., hitting a pedestrian without knowing, failing to stop, and living forever with uncertain guilt and arrest).',
              hint: 'Identify the core feared narrative beneath surface triggers.',
            },
            {
              id: 'st2',
              text: 'Co-author a 1–2 minute first-person, present-tense, sensory-rich script that stays explicitly *inside* uncertainty ("Maybe I hit someone, maybe it was a pothole—I never get proof") with zero reassuring ending.',
              hint: 'Avoid reassuring "escape hatches" or cartoonishly absurd exaggeration that breaks emotional contact.',
            },
            {
              id: 'st3',
              text: 'Establish clear response-prevention rules before playback: no mental memory-replaying, no checking news apps, no self-reassurance, and no dissociative zoning out.',
              hint: 'Block covert neutralizing prior to initiating the script.',
            },
            {
              id: 'st4',
              text: 'Have Marcus read or listen to the recorded loop repeatedly in session while tracking willingness and expectancy violation (not chasing zero SUDs) and flagging micro-neutralizing urges.',
              hint: 'Monitor engagement and covert rituals during repeated trials.',
            },
            {
              id: 'st5',
              text: 'Debrief functional learning (ability to carry guilt/uncertainty without checking) and assign daily audio-loop practice across varied contexts (e.g., before driving, at home, before bed).',
              hint: 'Consolidate inhibitory learning and generalize across contexts.',
            },
          ],
          rationale:
            'Effective imaginal scripts (Abramowitz et al., 2019; Grayson) resist both poles of error: they avoid reassuring conclusions ("and then the police confirmed nobody was hurt") AND they avoid over-the-top parody that prevents affective engagement, instead immersing the client in the exact uncertainty OCD demands to resolve.',
          reviewPrompt:
            'What structural error most frequently invalidates an OCD imaginal exposure script?',
          reviewAnswer:
            'Including a reassuring resolution or "escape hatch" at the end—or failing to prevent covert mental review while the client listens to the script.',
        },
        {
          id: 'cbt-2-ex6',
          type: 'differential',
          ageBand: 'child',
          vignetteTitle: 'Intrusive Harm Thoughts Around Household Scissors',
          presentation:
            'Elena, 10, was referred urgently by her pediatrician after confessing to her mother that she gets sudden mental flashes of stabbing the family golden retriever whenever she sees kitchen scissors. She sobs inconsolably while describing the images, refuses to enter the kitchen, whispers "I love you, I’m sorry" 30 times daily, and asks her mother repeatedly if she is "turning evil." She has zero history of animal cruelty, conduct problems, command hallucinations, or fixed beliefs that she must harm the dog.',
          keySignals: [
            'Severe ego-dystonic distress (sobbing, guilt, disgust) directly contradicting her affection for the dog',
            'Protective avoidance (refusing kitchen) + overt/verbal neutralizing ritual ("I’m sorry" x30) + maternal reassurance-seeking',
            'Intact reality testing—recognizes thoughts as unwanted and nonsensical, with no command voices or plan/intent',
            'Zero premonitory somatic tic urge or history of conduct/aggression',
          ],
          prompt:
            'Which clinical formulation and immediate disposition is most empirically and ethically sound?',
          options: [
            {
              id: 'a',
              label: 'Emergency psychiatric evaluation & mandatory removal of all sharp objects from the home',
              sublabel: 'Violent imagery involving a vulnerable target requires inpatient risk clearance first.',
              isCorrect: false,
              rationale:
                'Misreads textbook ego-dystonic harm OCD as homicidal/violent intent. Unnecessary ER referral and removing all scissors traumatizes the child, confirms moral/likelihood TAF ("even the doctor thinks I’m dangerous"), and entrenches severe family accommodation.',
            },
            {
              id: 'b',
              label: 'Pediatric Harm OCD (ego-dystonic intrusive obsessions) — initiate outpatient ERP & parent coaching',
              sublabel: 'Document thorough risk differential, externalize OCD, and build graduated proximity/uncertainty ERP.',
              isCorrect: true,
              rationale:
                'Accurately differentiates intrusive harm obsessions (ego-dystonic, high distress, intact insight, compulsive neutralizing/avoidance, zero intent/history) from genuine violence or psychosis. Thorough documentation protects ethically while avoiding iatrogenic restriction.',
            },
            {
              id: 'c',
              label: 'Early-onset pediatric psychosis with violent intrusive thought broadcasting',
              sublabel: 'Intrusive vivid imagery in a 10-year-old warrants antipsychotic consultation before therapy.',
              isCorrect: false,
              rationale:
                'Elena retains intact reality testing and recognizes the images as her own unwanted mind-spam, not externally inserted thoughts or perceptual hallucinations. Misdiagnosing pediatric OCD as psychosis leads to unnecessary antipsychotic exposure.',
            },
            {
              id: 'd',
              label: 'Tourettic "just-right" sensory urges requiring Habit Reversal Training (HRT) instead of ERP',
              sublabel: 'The repetitive whispering represents a complex vocal tic driven by somatic tension.',
              isCorrect: false,
              rationale:
                'While tic-related OCD exists, Elena’s whispering is functionally driven by a specific feared catastrophic/moral consequence (harming the dog, being evil), not an affect-free premonitory sensory urge. ERP—not HRT—targets fear-based obsessions.',
            },
          ],
          takeaway:
            'Always conduct and document a crisp differential between ego-dystonic harm obsessions and genuine violent intent (intent, plan, ego-syntonicity, pleasure/anger, history, reality testing). Treating harm OCD with emergency restriction is a major iatrogenic pitfall.',
          reviewPrompt:
            'What four clinical markers differentiate ego-dystonic harm OCD from genuine violent intent or command psychosis in youth?',
          reviewAnswer:
            'Ego-dystonic horror/guilt, active protective avoidance + neutralizing rituals, intact reality testing (no command voices or fixed delusion), and absence of intent, plan, or aggressive history.',
        },
      ],
    },

    // =========================================================================
    // UNIT 3: PROCESS-FOCUSED COGNITIVE WORK & YOUTH BEHAVIORAL ACTIVATION
    // =========================================================================
    {
      id: 'cbt-3',
      trackId: 'cbt',
      unitNumber: 3,
      title: 'Process-Focused Cognitive Work & Youth Behavioral Activation',
      subtitle: 'Behavioral experiments, Socratic discovery vs. cognitive gaslighting & Martell/McCauley BA',
      estimatedMinutes: 13,
      xpReward: 130,
      ageBands: ['child', 'adolescent', 'young_adult'],
      masteryLevel: 'Developmental Nuance',
      exercises: [
        {
          id: 'cbt-3-ex1',
          type: 'concept',
          title: 'Beyond Thought-Record Debating: Behavioral Experiments & Outside-In Youth BA',
          eyebrow: 'Process-Focused CBT & BA',
          coreMechanism:
            'Contemporary CBT has moved decisively away from rigid, verbal "cognitive distortion policing" toward experiential behavioral experiments (Bennett-Levy et al., 2004; Beck & Haigh, 2014) and functional Behavioral Activation (Martell, Dimidjian & Herman-Dunn, 2010; McCauley et al., 2016 Adolescent Behavioral Activation Program [A-BAP]). Two clinical realities drive this shift: First, verbally arguing a distressed adolescent out of a thought—especially when the belief touches real systemic bias, peer exclusion, or chronic stress—is frequently experienced as invalidating "cognitive gaslighting." Behavioral experiments instead adopt genuine empiricism: collaboratively testing a specific prediction in action. Second, in adolescent and young-adult depression, anhedonia and psychomotor inertia make "waiting to feel motivated" a trap. BA conceptualizes depression functionally through TRAP (Trigger → Response → Avoidance Pattern) vs. TRAC (Trigger → Response → Alternative Coping), targeting rumination as covert avoidance and prescribing small, values-aligned *outside-in* action before mood shifts.',
          clinicalBullets: [
            'Reserve cognitive work for genuine Socratic guided discovery (curious, non-leading inquiry where the clinician does not already hold a canned "correct" answer) and experiential behavioral experiments.',
            'Never label reality-based appraisals of racism, bullying, neurodivergent friction, or family chaos as "cognitive distortions"—validate the real stressor first, then explore behavioral agency and overgeneralized withdrawal.',
            'In youth BA, treat rumination ("why am I broken?") as an *avoidance behavior* functionally identical to staying in bed—target the context and behavioral pivot rather than debating the content of depressive brooding.',
            'Schedule small, graded mastery + routine + social-connection actions *outside-in* (action precedes motivation) and explicitly inoculate youth against the "anhedonia lag" (pleasure often returns weeks *after* activation begins).',
          ],
          developmental: {
            child:
              'Keep experiments playful and concrete ("Mood Detective" / "Action-Before-Feeling Engine"): "Right now your battery is in low-power mode, so your brain says ‘stay on the couch.’ Let’s test a 5-minute ‘engine starter’—shooting 10 hoops with Dad—and measure your energy before and after like scientists."',
            adolescent:
              'Drop worksheet policing and honor autonomy: "I’m not going to hand you a distortion list and tell you your brain is lying—some of what you’re dealing with genuinely sucks. The question is: when shutting down protects you for an hour, what does it cost you over a week? Let’s design a low-stakes experiment you actually control."',
            young_adult:
              'Anchor BA and experiments in identity and intolerance of uncertainty: "Waiting for motivation to show up before taking action is an inside-out trap when your reward circuitry is blunted. We’ll map your TRAP avoidance loops—including late-night rumination—and run outside-in TRAC behaviors tied to the adult you’re trying to build."',
          },
          evidenceCitation:
            'Bennett-Levy et al. (2004), Oxford Guide to Behavioural Experiments in Cognitive Therapy; Martell, C. R., Dimidjian, S., & Herman-Dunn, R. (2010), Behavioral Activation for Depression; McCauley et al. (2016), J. Clin. Child Adolesc. Psychol. (A-BAP RCT).',
          clinicalPearl:
            'Never police reality-grounded distress as "cognitive distortions" (cognitive gaslighting); pair validating Socratic discovery with experiential behavioral experiments and outside-in BA that treats rumination as covert avoidance.',
        },
        {
          id: 'cbt-3-ex2',
          type: 'dialogue',
          ageBand: 'adolescent',
          clientLabel: 'Devon, 15 — Black transfer sophomore at a predominantly white prep school',
          sessionContext:
            'Devon transferred two months ago, has encountered two genuine racial microaggressions in class, and has started eating lunch alone in the library while dropping out of robotics tryouts. His mood and sleep have deteriorated.',
          clientQuote:
            '"Every time I walk up to a table, people get weirdly stiff and quiet. Nobody actually wants me at this school, so showing up to robotics or trying to make friends is completely pointless."',
          prompt:
            'Select the therapist response that avoids cognitive gaslighting while preserving behavioral agency and genuine Socratic discovery.',
          options: [
            {
              id: 'a',
              label: 'Identify the cognitive distortions directly using a thought record',
              sublabel: '"Notice two classic traps there—mind-reading and fortune-telling. Let’s look for evidence that people actually do like you so we can reframe that thought."',
              isCorrect: false,
              rationale:
                'Textbook "cognitive gaslighting." Labeling appraisals rooted in documented racial microaggressions and social friction as "mind-reading" invalidates Devon’s lived reality, ruptures alliance, and conveys that the problem is solely inside his head.',
            },
            {
              id: 'b',
              label: 'Validate the real environmental strain, then collaboratively separate real friction from total withdrawal',
              sublabel: '"Given the stiff reactions and those two comments in class, it makes complete sense why your guard is up—you’re picking up real awkwardness, not making it up. What I’m curious about is whether *every* space there—like the robotics lab or the Black Student Union—behaves the same way as that lunch table, or if pulling back everywhere is costing you the one place you might actually find your people. Want to test that on your terms?"',
              isCorrect: true,
              rationale:
                'Gold-standard culturally responsive, process-focused CBT: validates real contextual stressors explicitly without pathologizing Devon’s perception, preserves autonomy, and uses collaborative Socratic curiosity to open a targeted behavioral experiment.',
            },
            {
              id: 'c',
              label: 'Agree fully with his conclusion and shift focus exclusively to school transfer logistics',
              sublabel: '"That environment sounds completely hostile—no wonder trying feels pointless. Let’s spend today drafting an argument for your parents to pull you out."',
              isCorrect: false,
              rationale:
                'While advocacy or transfer could eventually be a valid systemic option if hostility persists, immediately colluding in globalized hopelessness ("everywhere is pointless") reinforces total avoidance before gathering data or testing pockets of belonging.',
            },
            {
              id: 'd',
              label: 'Offer cheerleading reassurance about his likability',
              sublabel: '"Devon, you’re super smart and funny—once people get to know you at robotics, they’re going to love you! Just push through the awkwardness."',
              isCorrect: false,
              rationale:
                'Premature cheerleading feels dismissive to an astute 15-year-old and makes an unverified promise the clinician cannot guarantee, undermining collaborative empiricism.',
            },
          ],
          takeaway:
            'Culturally responsive CBT never uses "distortion labeling" to erase real social friction or bias. Validate contextual reality first, then collaborate on targeted behavioral experiments that preserve dignity and agency.',
          reviewPrompt:
            'How do you avoid "cognitive gaslighting" when doing CBT with an adolescent facing real peer exclusion or bias?',
          reviewAnswer:
            'Explicitly validate the reality-based stressor first instead of labeling it a distortion, then use curious Socratic inquiry to test whether global behavioral withdrawal is costing them agency or pockets of genuine connection.',
        },
        {
          id: 'cbt-3-ex3',
          type: 'spotter',
          ageBand: 'adolescent',
          title: 'Spotting the "Mood-First / Pleasure-Only" Trap in Adolescent BA',
          context:
            'Chloe, 16, presents with severe depressive anhedonia, sleeping until 2 PM on weekends and doomscrolling 5 hours after school.',
          instruction:
            'Read this 4-segment BA session transcript and identify the single clinician error.',
          segments: [
            {
              id: 's1',
              speaker: 'Therapist',
              text: '"Looking at your activity log, notice the TRAP pattern: after you get home tired from 6th period, you crawl under the blanket and scroll TikTok for three hours. It numbs the stress for 20 minutes, then your mood drops from a 4 to a 1."',
              isError: false,
              explanation:
                'Sharp, non-shaming functional analysis (TRAP): links the avoidance behavior to its short-term negative reinforcement and long-term depressive cost.',
            },
            {
              id: 's2',
              speaker: 'Client',
              text: '"Yeah, I know scrolling makes me feel like trash afterward, I just literally have zero motivation and nothing sounds fun anymore—not even drawing or seeing Maya."',
              isError: false,
              explanation:
                'Classic adolescent depressive anhedonia and motivation deficit—the exact clinical barrier BA was designed to address.',
            },
            {
              id: 's3',
              speaker: 'Therapist',
              text: '"That’s totally fair—don’t force yourself when you’re drained. Wait until you feel a small spark of motivation this weekend, then pick two fun hobbies you used to love so you get an immediate mood boost."',
              isError: true,
              explanation:
                'Critical BA error: prescribing "inside-out" mood-dependent scheduling ("wait for motivation") and promising immediate pleasure. In moderate-to-severe depression, waiting for motivation guarantees continued avoidance, and expecting immediate fun leads teens to quit BA as "broken" when anhedonia blunts early enjoyment.',
            },
            {
              id: 's4',
              speaker: 'Note',
              text: 'Following session, Chloe reports she waited all weekend for a spark of motivation, never felt one, stayed in bed 14 hours, and concluded "even therapy homework doesn’t work for me."',
              isError: false,
              explanation:
                'Direct iatrogenic consequence of mood-dependent scheduling: deepens hopelessness and reinforces avoidance.',
            },
          ],
          correction:
            'Flip to outside-in TRAC scheduling with anhedonia inoculation: "Because depression unplugs your motivation switch first, waiting to *feel* like it traps you in bed. Instead, let’s schedule one tiny, concrete 10-minute ‘outside-in’ action at 4:00 PM regardless of mood—like walking the dog around one block or texting Maya a single meme—and expect it to feel flat at first while your brain’s reward system warms back up."',
          reviewPrompt:
            'Why must youth Behavioral Activation schedule actions *outside-in* and inoculate against the "anhedonia lag"?',
          reviewAnswer:
            'Waiting for motivation traps depressed youth in avoidance, and hedonic pleasure often lags weeks behind behavior change; without expecting initial flatness, teens abandon activation prematurely.',
        },
        {
          id: 'cbt-3-ex4',
          type: 'match',
          ageBand: 'young_adult',
          title: 'Functional Analysis in Behavioral Activation (TRAP → TRAC)',
          instruction:
            'Match each Behavioral Activation construct from Martell et al. to its concrete clinical presentation or intervention with a depressed 20-year-old sophomore.',
          pairs: [
            {
              id: 'p1',
              cue: 'TRAP (Trigger → Response → Avoidance Pattern)',
              target:
                'Receives a 72% midterm grade → feels dread and shame → ignores professor’s email, skips next two lectures, and naps all afternoon.',
            },
            {
              id: 'p2',
              cue: 'TRAC (Trigger → Response → Alternative Coping)',
              target:
                'Receives 72% midterm → notices dread and urge to hide → follows pre-planned 15-minute script to attend office hours and study 20 minutes in the library.',
            },
            {
              id: 'p3',
              cue: 'Rumination as Covert Avoidance Behavior',
              target:
                'Client lies awake for 2 hours replaying "Why am I failing at adulthood?"—clinician targets the *context and function* (cueing disengagement from problem-solving) rather than debating the brooding content.',
            },
            {
              id: 'p4',
              cue: 'Graded Mastery + Values Alignment',
              target:
                'Breaking an overwhelming "catch up on the whole semester" goal into a single 10-minute email draft tied to the client’s value of finishing their nursing degree.',
            },
          ],
          rationale:
            'Behavioral Activation is radically functional, not merely a "pleasant events checklist." Recognizing rumination as covert avoidance and structuring concrete TRAC micro-behaviors at the exact trigger point interrupts depressive spirals far more reliably than abstract goal-setting.',
          reviewPrompt:
            'How does Behavioral Activation conceptualize depressive rumination differently from classic cognitive therapy?',
          reviewAnswer:
            'BA treats rumination as a covert avoidance behavior maintained by temporary disengagement from painful tasks—intervening on its triggers and behavioral pivot (TRAC) rather than debating its content.',
        },
        {
          id: 'cbt-3-ex5',
          type: 'sequence',
          ageBand: 'young_adult',
          title: 'Designing a Behavioral Experiment for Intolerance of Uncertainty',
          scenario:
            'Jordan, 22, is paralyzed by perfectionistic intolerance of uncertainty and repeatedly misses fellowship application deadlines because he edits drafts for 10+ hours.',
          instruction:
            'Sequence the 5 steps for running a high-yield behavioral experiment with Jordan.',
          orderedSteps: [
            {
              id: 'st1',
              text: 'Isolate one specific, testable belief and rate conviction (0–100%): "If I submit an application after a 45-minute edit instead of 10 hours of polishing, reviewers will view it as sloppy and I’ll spiral into unbearable panic (90%)."',
              hint: 'Convert vague perfectionism into a falsifiable prediction.',
            },
            {
              id: 'st2',
              text: 'Co-design a concrete, time-bounded experiment: edit one cover letter for strictly 45 minutes ("85% good-enough standard"), leave one minor stylistic imperfection unpolished, and click submit.',
              hint: 'Engineer an action that directly tests the core rule.',
            },
            {
              id: 'st3',
              text: 'Identify and block covert safety behaviors that would confound the test (re-reading the sent PDF five times, asking three friends to proofread, emailing an apology for wording).',
              hint: 'Strip hidden perfectionism so the experiment stays clean.',
            },
            {
              id: 'st4',
              text: 'Execute the experiment and log concrete behavioral and emotional data over 72 hours (actual peak distress, duration, functioning, and any external feedback).',
              hint: 'Gather empirical outcomes rather than hypothetical arguments.',
            },
            {
              id: 'st5',
              text: 'Debrief the prediction vs. data, re-rate conviction, articulate a revised working rule ("Incomplete certainty feels spiky for an hour, not catastrophic"), and generalize to the next uncertainty task.',
              hint: 'Consolidate experiential belief updating and plan next-tier generalization.',
            },
          ],
          rationale:
            'Behavioral experiments routinely outperform purely verbal cognitive restructuring for entrenched perfectionism and intolerance of uncertainty (Dugas; Bennett-Levy et al.) because direct behavioral disconfirmation updates implicit implicational schemas rather than just intellectual knowledge.',
          reviewPrompt:
            'Why must clinicians audit covert safety behaviors *before* sending a perfectionistic young adult out to run a behavioral experiment?',
          reviewAnswer:
            'Hidden safety behaviors (re-reading, polling friends, excessive proofing) confound the test so the client attributes survival or acceptance to the perfectionism rather than updating the core belief.',
        },
        {
          id: 'cbt-3-ex6',
          type: 'differential',
          ageBand: 'child',
          vignetteTitle: 'Homework Meltdowns, "Nothing Is Fun," and Sudden Brightening',
          presentation:
            'Sam, 11, cries nightly before homework, tells his parents "I’m stupid and nothing is fun anymore," and began refusing soccer practice after missing two passes last month. However, his sleep and appetite are intact, and when his cousin dropped by unexpectedly this weekend, Sam brightened immediately and built Lego robotics enthusiastically for two hours. Teachers report chronic backpack disorganization, losing worksheets, and freezing whenever assignments involve >2 open-ended steps.',
          keySignals: [
            'Preserved hedonic capacity / reactive mood brightening with spontaneous enjoyable cue (cousin visit)',
            'Intact neurovegetative baseline (sleep, appetite, daytime energy outside demand contexts)',
            'Chronic multi-step initiation freeze, disorganization, and shame-based avoidance ("I’m stupid")',
            'Situation-specific withdrawal (homework, soccer after perceived failure) rather than pervasive anhedonia',
          ],
          prompt:
            'Which clinical formulation best directs targeted CBT/BA treatment planning?',
          options: [
            {
              id: 'a',
              label: 'Severe melancholic major depressive episode requiring pleasant-events scheduling alone',
              sublabel: '"Nothing is fun anymore" and crying spells establish pervasive anhedonia.',
              isCorrect: false,
              rationale:
                'Overlooks Sam’s intact neurovegetative profile and immediate mood reactivity with his cousin. Generic pleasant-events scheduling without addressing task-initiation failure will leave homework meltdowns untouched.',
            },
            {
              id: 'b',
              label: 'Executive-function initiation paralysis with secondary demoralization & competence-avoidance',
              sublabel: 'Evaluate for underlying ADHD/LD while pairing behavioral scaffolding with competence-building BA and failure-tolerance experiments.',
              isCorrect: true,
              rationale:
                'Captures the functional architecture accurately: chronic EF friction triggers shame and avoidance ("I’m stupid"), which then mimics depressive withdrawal. Treatment must integrate EF chunking/scaffolding (and neurodevelopmental screening) alongside BA re-engagement in soccer and mistake-tolerance behavioral experiments.',
            },
            {
              id: 'c',
              label: 'Oppositional Defiant Disorder driven by secondary gain to escape chores and practice',
              sublabel: 'Sudden brightening with his cousin proves his homework distress is manipulative.',
              isCorrect: false,
              rationale:
                'Classic misinterpretation of mood reactivity and interest-based nervous systems in youth. Task-initiation freeze and shame-avoidance are skill/arousal bottlenecks, not calculated defiance.',
            },
            {
              id: 'd',
              label: 'Pediatric bipolar II disorder given rapid mood shift from tearfulness to high-energy play',
              sublabel: 'Switching from crying to two hours of enthusiastic play signals affective lability.',
              isCorrect: false,
              rationale:
                'Context-reactive brightening during pleasurable play is developmentally normative and rules *against* pervasive melancholia; it does not represent episodic hypomania (which requires sustained decreased need for sleep, grandiosity, and non-contextual mood elevation).',
            },
          ],
          takeaway:
            'Before applying a uniform depression protocol to an 11-year-old saying "nothing is fun," test functional mood reactivity and executive-function bottlenecks—secondary demoralization requires scaffolding plus avoidance-targeted BA.',
          reviewPrompt:
            'In a child reporting "nothing is fun" with nightly homework meltdowns, what functional clues point toward EF-driven demoralization rather than primary melancholic depression?',
          reviewAnswer:
            'Intact sleep/appetite, brisk mood brightening during unstructured preferred play, and chronic multi-step task-initiation/organization breakdowns driving competence-avoidance.',
        },
      ],
    },

    // =========================================================================
    // UNIT 4: TF-CBT & UNIFIED PROTOCOL (UP-C / UP-A) INTEGRATION
    // =========================================================================
    {
      id: 'cbt-4',
      trackId: 'cbt',
      unitNumber: 4,
      title: 'TF-CBT & Unified Protocol (UP-C / UP-A) Integration',
      subtitle: 'Transdiagnostic emotional disorders, countering emotional behaviors & precision TF-CBT pacing',
      estimatedMinutes: 14,
      xpReward: 150,
      ageBands: ['child', 'adolescent', 'young_adult'],
      masteryLevel: 'Expert Synthesis',
      exercises: [
        {
          id: 'cbt-4-ex1',
          type: 'concept',
          title: 'Transdiagnostic UP-C/UP-A Architecture & Precision TF-CBT Pacing',
          eyebrow: 'Integrated Protocol Mastery',
          coreMechanism:
            'Real-world youth rarely present with clean single-disorder anxiety or depression; comorbidity across anxiety, depressive withdrawal, and irritability is the norm. Ehrenreich-May’s Unified Protocol for Transdiagnostic Treatment of Emotional Disorders in Children (UP-C) and Adolescents (UP-A) targets the shared core diathesis: high neuroticism + aversive reactivity to intense emotions + Emotion-Driven Behaviors (EDBs) such as avoidance, reassurance, withdrawal, and explosive lash-outs. By integrating emotion awareness, flexible "Detective Thinking," opposite action (countering EDBs), and situational/interoceptive emotion exposures, UP efficiently treats heterogeneous internalizing clusters in one coherent framework. Conversely, when PTSD/trauma sequelae dominate, Cohen, Mannarino & Deblinger’s TF-CBT (PRACTICE: Psychoeducation/Parenting, Relaxation, Affective modulation, Cognitive coping, Trauma narrative & processing, In vivo mastery, Conjoint sessions, Enhancing safety) provides gold-standard trauma resolution. The supreme clinical tightrope in TF-CBT is pacing: avoiding BOTH premature uncontained flooding AND clinician-driven "stabilization drift"—spending 15–20 sessions on coping worksheets while delaying the trauma narrative, which inadvertently validates the youth’s belief that the memory is too dangerous to touch.',
          clinicalBullets: [
            'In UP-C/UP-A, target Emotion-Driven Behaviors (EDBs) functionally across emotions: whether the feeling is fear (avoiding school), sadness (isolating in bed), or anger (slamming doors), train "Opposite Action" plus nonjudgmental emotion awareness.',
            'In TF-CBT, keep the PRAC stabilization phase crisp and purposeful (typically 3–5 sessions unless acute safety/suicidality intervenes) so you launch the Trauma Narrative early enough to prevent avoidance drift.',
            'Always run parallel caregiver sessions throughout TF-CBT—caregivers MUST hear, process, and regulate around the youth’s trauma narrative privately with the therapist *before* the conjoint sharing session.',
            'Conduct cognitive processing of trauma "stuck points" (self-blame, foreshortened future, overgeneralized danger) *after* emotional elaboration of the narrative, not by interrupting disclosure to debate facts.',
          ],
          developmental: {
            child:
              'UP-C uses the playful "CLUES" skills and "Emotion Detective" framing ("We check our body clues, spot Thinking Traps, and try Opposite Action when our brain yells to run or hide"). In TF-CBT, use creative books, comic panels, or puppet chapters starting with an "All About Me" chapter before entering the scary chapter.',
            adolescent:
              'UP-A maps the 3-part emotion cycle (thoughts, body, EDBs) across anxiety, low mood, and irritability without infantilizing labels. In TF-CBT, honor teen autonomy through choice-within-structure ("You pick the format—written chapters, audio notes, or storyboard—and we pace the hardest chapter together so you stay in the driver’s seat").',
            young_adult:
              'Adult Unified Protocol (Barlow et al.) targets aversive meta-emotions ("I can’t stand feeling angry/sad/panicky") through mindful emotion awareness, interoceptive exposure, and countering subtle emotional avoidance. For trauma-dominant young adults, integrate CPT or Prolonged Exposure principles while preventing prolonged stabilization drift.',
          },
          evidenceCitation:
            'Ehrenreich-May, J., Kennedy, S. M., Sherman, J. A., Bilek, E. L., Buzzella, B. A., Bennett, S. M., & Barlow, D. H. (2018). Unified Protocols for Transdiagnostic Treatment of Emotional Disorders in Children and Adolescents (Oxford); Cohen, J. A., Mannarino, A. P., & Deblinger, E. (2017). Treating Trauma and Traumatic Grief in Children and Adolescents (2nd ed.).',
          clinicalPearl:
            'Target shared Emotion-Driven Behaviors transdiagnostically in UP-C/UP-A, and guard fiercely against "stabilization drift" in TF-CBT—prolonged coping-only sessions teach trauma survivors that the memory truly is too dangerous to face.',
        },
        {
          id: 'cbt-4-ex2',
          type: 'dialogue',
          ageBand: 'adolescent',
          clientLabel: 'Sofia, 14 — Session 7 of TF-CBT following witnessed domestic violence',
          sessionContext:
            'Sofia is living safely with her supportive aunt (parallel caregiver sessions complete), has mastered PRAC grounding and affect-modulation skills, and agreed last week to begin her Trauma Narrative today. She walks in visibly tense.',
          clientQuote:
            '"Honestly, I bombed my geometry quiz and my best friend is mad at me. Can we just vent about school drama today instead of starting my story? If I talk about that night, it’s going to ruin my whole week."',
          prompt:
            'Choose the response that prevents therapist-colluded avoidance drift while honoring autonomy and titrated pacing.',
          options: [
            {
              id: 'a',
              label: 'Defer the trauma narrative indefinitely until her school week feels calm',
              sublabel: '"Of course—you have enough on your plate with geometry and your friend. Let’s just process school stress today and wait until life settles down."',
              isCorrect: false,
              rationale:
                'Classic TF-CBT "avoidance drift." Crisis-of-the-week therapy reinforces PTSD avoidance ("the memory really is too dangerous to approach") and leaves intrusive symptoms driving her academic and peer irritability.',
            },
            {
              id: 'b',
              label: 'Insist she jump directly into the most graphic moment of the assault right now',
              sublabel: '"We scheduled this last week, so we have to push straight into the worst part of that night today or your PTSD won’t heal."',
              isCorrect: false,
              rationale:
                'Overly rigid and authoritarian for a 14-year-old. Skipping collaborative scaffolding and forcing immediate peak-trauma immersion risks alliance rupture, shutdown/dissociation, and perceived loss of control.',
            },
            {
              id: 'c',
              label: 'Validate the dread, name avoidance kindly, give brief space for school stress, and launch low-arousal narrative scaffolding',
              sublabel: '"That quiz and fight with your friend genuinely stink—let’s take 10 minutes to troubleshoot that first. AND I want to be straight with you: trauma’s favorite trick right before we start the story is telling your brain ‘this will wreck your whole week.’ We’re not diving into the hardest moment today—we’re just going to build your Table of Contents and ‘About Me’ page for 15 minutes, then close with grounding so you leave steady. Do you want to type it or outline it on the whiteboard?"',
              isCorrect: true,
              rationale:
                'Master-level TF-CBT pacing: validates current stressors without abandoning the protocol, names PTSD avoidance transparently, uses low-arousal entry scaffolding (Table of Contents / About Me), preserves teen agency via choice-within-structure, and plans deliberate session closure.',
            },
            {
              id: 'd',
              label: 'Spend another 4 sessions reviewing relaxation and cognitive coping skills first',
              sublabel: '"The fact that you’re worried it will wreck your week means we need a few more weeks of breathing and coping skills before you’re ready."',
              isCorrect: false,
              rationale:
                'Treats normal anticipatory anxiety about trauma narration as a sign of "un-readiness." Endless PRAC extension—when safety and baseline skills are already established—is the #1 clinician-driven driver of TF-CBT non-completion.',
            },
          ],
          takeaway:
            'Anticipatory dread before starting a trauma narrative is expected—not a contraindication. Hold a warm, predictable boundary using choice-within-structure and low-arousal scaffolding rather than drifting into endless crisis venting.',
          reviewPrompt:
            'How should a clinician respond when a stabilized TF-CBT adolescent tries to fill the planned Trauma Narrative launch session with "crisis of the week" venting?',
          reviewAnswer:
            'Briefly validate/contain the week’s stressor (e.g., 10 min), transparently name anticipatory avoidance, and launch low-arousal narrative scaffolding (Table of Contents / About Me) with choice-within-structure and planned grounding closure.',
        },
        {
          id: 'cbt-4-ex3',
          type: 'match',
          ageBand: 'child',
          title: 'Applying UP-C / UP-A Modules Across Comorbid Presentations',
          instruction:
            'Pair each core Unified Protocol (UP-C / UP-A) transdiagnostic module with its exact clinical application in a child/adolescent presenting with mixed anxiety, irritability, and low mood.',
          pairs: [
            {
              id: 'p1',
              cue: 'Countering Emotion-Driven Behaviors (EDBs) / Opposite Action',
              target:
                'Coach a frustrated, anxious 10-year-old who slams doors and bolts from hard math worksheets to stay seated, relax shoulders, and ask for one clue instead of fleeing.',
            },
            {
              id: 'p2',
              cue: 'Nonjudgmental Present-Focused Emotion Awareness',
              target:
                'Practice watching a wave of shame and hot-face embarrassment rise and crest for 60 seconds like "weather passing through" without labeling the emotion as bad or fixing it.',
            },
            {
              id: 'p3',
              cue: 'Detective Thinking (Cognitive Flexibility)',
              target:
                'Help a youth caught in rigid "worst-case / always-never" appraisals generate two alternative, realistic interpretations before selecting a behavioral move.',
            },
            {
              id: 'p4',
              cue: 'Interoceptive & Situational Emotion Exposure',
              target:
                'Deliberately evoke feared body cues (spinning, straw breathing) and trigger situations (receiving mildly critical feedback) to extinguish aversive reactivity to distress itself.',
            },
          ],
          rationale:
            'UP-C/UP-A achieves transdiagnostic efficiency by treating anger outbursts, depressive withdrawal, and anxious escape as functionally equivalent Emotion-Driven Behaviors—all targeted by awareness, flexibility, opposite action, and emotion exposure.',
          reviewPrompt:
            'What core unifying construct allows UP-C / UP-A to treat anxiety, depression, and irritability within a single protocol?',
          reviewAnswer:
            'Aversive reactivity to intense emotions driving maladaptive Emotion-Driven Behaviors (EDBs)—countered via mindful awareness, cognitive flexibility, opposite action, and emotion exposures.',
        },
        {
          id: 'cbt-4-ex4',
          type: 'spotter',
          ageBand: 'child',
          title: 'Spotting Caregiver-Prep Breakdown in TF-CBT Conjoint Work',
          context:
            'Mateo, 9, survived a severe motor-vehicle crash and carries intense survivor guilt ("It’s my fault Mom broke her arm because I dropped my tablet and she looked back").',
          instruction:
            'Examine this 4-segment TF-CBT progression and tap the single segment containing the critical protocol error.',
          segments: [
            {
              id: 's1',
              speaker: 'Therapist',
              text: '"(Individual session) Mateo, you did brave work writing Chapter 3 about the sound of the glass and feeling scared. Notice the thought you wrote down: ‘It was my fault Mom got hurt.’ Let’s explore who actually was responsible for the drunk driver running the red light."',
              isError: false,
              explanation:
                'Sound TF-CBT sequencing: conducts cognitive processing of the trauma-related self-blame stuck point *after* Mateo has elaborated the narrative chapter.',
            },
            {
              id: 's2',
              speaker: 'Client',
              text: '"I guess dropping my tablet didn’t make the other truck run the red light… I still feel nervous telling Mom what I wrote because I don’t want to make her sad."',
              isError: false,
              explanation:
                'Developmentally classic protective worry—signaling exactly why caregiver emotional regulation must be prepared beforehand.',
            },
            {
              id: 's3',
              speaker: 'Therapist',
              text: '"Since Mateo finished his book today and worked through the guilt, let’s invite Mom straight into the room right now so he can read it to her fresh and get that authentic emotional breakthrough!"',
              isError: true,
              explanation:
                'Major TF-CBT error! Bringing a caregiver "cold" into the conjoint session without separate prior review and emotional processing of the narrative risks caregiver overwhelm, tearful shutdown, or defensive invalidation—which punishes the child’s disclosure and reactivates guilt ("I broke Mom again").',
            },
            {
              id: 's4',
              speaker: 'Parent',
              text: '"(Hearing Chapter 3 unexpectedly in conjoint session, bursting into sobs) Stop reading, baby, please—don’t ever talk about that crash again, it hurts Mommy too much to remember."',
              isError: false,
              explanation:
                'Predictable clinical fallout of skipping parallel caregiver narrative prep: the child’s fear that their trauma story harms their parent is confirmed in real time.',
            },
          ],
          correction:
            'Hold 1–2 separate caregiver-only sessions FIRST: read Mateo’s narrative aloud to Mom privately, normalize and process *her* distress and own guilt, rehearse specific validating praise ("I’m so proud of how brave you are—the crash was 100% the other driver’s fault, never yours"), and only convene the conjoint session once Mom can serve as a regulated emotional anchor.',
          reviewPrompt:
            'Why does TF-CBT strictly require reading and processing the child’s trauma narrative with the caregiver *privately* before the conjoint session?',
          reviewAnswer:
            'To process the caregiver’s own distress/guilt in advance so they can receive the child’s disclosure as a regulated, validating co-regulator rather than inadvertently shutting the child down.',
        },
        {
          id: 'cbt-4-ex5',
          type: 'sequence',
          ageBand: 'adolescent',
          title: 'Pacing the TF-CBT Trauma Narrative Without Retraumatization or Drift',
          scenario:
            'Caleb, 15, developed PTSD with flashbacks, stairwell avoidance, and intense self-blame ("I froze so I’m weak") following a violent peer assault at school.',
          instruction:
            'Order the 5 clinical stages for executing TF-CBT trauma narration and caregiver integration with Caleb.',
          orderedSteps: [
            {
              id: 'st1',
              text: 'Complete brief, purposeful PRAC stabilization (psychoeducation, relaxation, affect modulation, cognitive coping) and parallel caregiver sessions within 3–5 sessions rather than drifting indefinitely.',
              hint: 'Build functional regulation skills without stalling.',
            },
            {
              id: 'st2',
              text: 'Launch the Trauma Narrative with low-arousal scaffolding ("All About Me" chapter + Table of Contents) to establish mastery, predictability, and adolescent agency.',
              hint: 'Enter the narrative frame before hitting the hotspot.',
            },
            {
              id: 'st3',
              text: 'Gradually elaborate sensory details, thoughts, and emotions of the stairwell assault across 3–5 titrated sessions while monitoring window of tolerance and blocking dissociative escape.',
              hint: 'Build coherent emotional contact across repeated readings.',
            },
            {
              id: 'st4',
              text: 'Target trauma-related cognitive stuck points ("I froze so I’m weak," "No hallway is ever safe") via Socratic processing once emotional narrative content is on the page.',
              hint: 'Process distorted trauma appraisals after elaboration rather than interrupting mid-disclosure.',
            },
            {
              id: 'st5',
              text: 'Prepare caregiver separately to hear the narrative with regulated validation, conduct the conjoint sharing session, and pair with in vivo stairwell/hallway mastery exposures.',
              hint: 'Repair attachment communication and generalize safety to avoided real-world cues.',
            },
          ],
          rationale:
            'TF-CBT’s PRACTICE architecture is intentionally phased: brief stabilization prevents flooding, scaffolded narrative elaboration drives inhibitory trauma processing, post-narrative cognitive processing resolves shame/overgeneralization, and caregiver-prepared conjoint + in vivo sessions lock in generalization.',
          reviewPrompt:
            'In TF-CBT, when should cognitive processing of trauma-related self-blame ("stuck points") occur relative to narrative writing?',
          reviewAnswer:
            'After the youth has articulated and elaborated the thoughts/feelings in the trauma narrative—not by interrupting initial disclosure to argue facts, and paired with subsequent caregiver-prepared conjoint sharing.',
        },
        {
          id: 'cbt-4-ex6',
          type: 'differential',
          ageBand: 'young_adult',
          vignetteTitle: 'Protocol Selection for Heterogeneous Internalizing Comorbidity',
          presentation:
            'Hannah, 19, a college freshman, presents with panic attacks before seminars, pervasive worry about academic failure, depressive withdrawal (skipping dining hall meals with friends), and abrupt tearful/angry outbursts at her roommate whenever she feels criticized. Structured clinical interview confirms GAD, Panic Disorder, and moderate Major Depressive Episode; she denies any Criterion A trauma history and shows zero obsessions, compulsions, or body-image/eating-disorder pathology.',
          keySignals: [
            'Three co-occurring internalizing syndromes (Panic, GAD, MDE) plus high affective irritability',
            'Shared functional core: intense aversive reactivity to uncomfortable emotions ("I can’t stand feeling overwhelmed") driving escape, withdrawal, and snapping',
            'Explicitly rules out Criterion A PTSD and OCD rituals',
            'High risk of dropout or fragmented care if treated via three sequential single-disorder manuals',
          ],
          prompt:
            'Which evidence-based CBT protocol selection is most parsimonious and mechanism-matched?',
          options: [
            {
              id: 'a',
              label: 'Sequential single-disorder manuals (12 sessions Panic CBT → 12 sessions GAD CBT → 12 sessions BA)',
              sublabel: 'Address each DSM diagnosis separately in descending order of severity.',
              isCorrect: false,
              rationale:
                'Inefficient and fragmented for a college student on a semester timeline; ignores the shared transdiagnostic maintenance mechanism driving all three symptom clusters simultaneously.',
            },
            {
              id: 'b',
              label: 'Unified Protocol (UP / UP-A transition framing) targeting shared emotion reactivity and EDBs',
              sublabel: 'Integrate mindful emotion awareness, cognitive flexibility, opposite action, and interoceptive/situational emotion exposures in one coherent 12–16 session arc.',
              isCorrect: true,
              rationale:
                'Optimal protocol selection (Barlow et al., 2017 JAMA Psychiatry non-inferiority RCT; Ehrenreich-May et al., 2018). When heterogeneous anxiety, mood, and irritability share aversive emotion reactivity and avoidance EDBs—without OCD or PTSD taking priority—UP achieves equivalent efficacy to single-disorder protocols with lower attrition and broader comorbid reach.',
            },
            {
              id: 'c',
              label: 'Trauma-Focused CBT / Cognitive Processing Therapy to uncover hidden relational trauma',
              sublabel: 'Intense irritability and panic after starting college likely reflect repressed developmental trauma.',
              isCorrect: false,
              rationale:
                'Speculative and contraindicated without Criterion A trauma or PTSD symptom cluster; searching for unconfirmed trauma delays active, evidence-based emotion exposure and behavioral activation.',
            },
            {
              id: 'd',
              label: 'Full-protocol OCD Exposure & Response Prevention (ERP) for intrusive perfectionism',
              sublabel: 'Worry about academic failure and roommate tension represent scrupulosity obsessions.',
              isCorrect: false,
              rationale:
                'Conflates generalized worry and rejection sensitivity with OCD. Without ego-dystonic obsessions and neutralizing compulsions, a specialized OCD ERP protocol misses her depressive withdrawal and affective dysregulation.',
            },
          ],
          takeaway:
            'Match protocol specificity to functional architecture: choose Unified Protocol for comorbid anxiety/mood/irritability driven by shared emotion avoidance, while reserving disorder-specific ERP for OCD and TF-CBT/CPT/PE when PTSD drives the clinical picture.',
          reviewPrompt:
            'When is the Unified Protocol (UP / UP-C / UP-A) preferable to disorder-specific CBT manuals, and when do disorder-specific protocols take precedence?',
          reviewAnswer:
            'Choose UP for comorbid anxiety, depression, and irritability sharing aversive emotion reactivity/EDBs; prioritize disorder-specific ERP for OCD and TF-CBT/CPT/PE when trauma/PTSD is the primary driver.',
        },
      ],
    },
  ],

  // ===========================================================================
  // 4-STAGE BRANCHING CASE SIMULATION: OWEN, 11 (COMPLEX PEDIATRIC HARM OCD)
  // ===========================================================================
  caseSimulation: {
    id: 'case-cbt-1',
    trackId: 'cbt',
    title: 'The Poison Bully: Pediatric Harm OCD, Covert Counting & Maternal Reassurance',
    clientProfile: 'Owen, 11 (5th grade) — Brought by exhausted mother, Rachel',
    ageBand: 'child',
    setting: 'Outpatient pediatric anxiety & OCD specialty clinic',
    presentingProblem:
      'Tormented by sudden intrusive images of accidentally poisoning his 6-year-old sister (Lily), hiding kitchen knives behind appliances, performing covert mental counting rituals in sets of 4, and demanding 40+ daily verbal reassurances from his mother.',
    modalitiesIntegrated: [
      'Inhibitory Learning Exposure',
      'Pediatric ERP (POTS Architecture)',
      'Covert Ritual Dismantling',
      'SPACE-Informed Accommodation Reduction',
    ],
    difficulty: 'Master Clinician',
    xpReward: 250,
    stages: [
      {
        id: 'case-cbt-1-s1',
        stageLabel: 'Session 1 — Intrusive Harm Obsessions & Caregiver Panic',
        narrative:
          'Before Owen enters the office, his mother Rachel pulls you aside in the hallway, pale and shaking: "Yesterday I found every kitchen knife hidden behind the fridge. He asked me 47 times whether bleach jumped from the laundry shelf into Lily’s apple juice. He’s sobbing every night saying he might accidentally poison her. Should we be at the ER right now? Should I put padlocks on the cleaning cabinet and keep him away from Lily?" When you meet Owen individually, he curls into the chair crying: "I love Lily—why does my brain show me pictures of her getting poisoned? Does that mean I’m secretly evil?"',
        clinicalData: [
          'CY-BOCS Total: 29/40 (Severe; Obsessions 15, Compulsions 14)',
          'Family Accommodation Scale (FAS-PR): 38/48 (Extreme reassurance & environmental modification)',
          'Risk differential: Zero history of aggression/cruelty, zero intent/plan, intact reality testing, severe ego-dystonic guilt and protective avoidance',
        ],
        decisionPrompt:
          'How do you frame the diagnostic differential, address Rachel’s panic about locking up knives/chemicals, and orient Owen in Session 1?',
        options: [
          {
            id: 's1-opt2',
            approachTag: 'Warm Truth-Reassurance',
            therapistAction:
              'Reassure both Rachel and Owen warmly: "No ER needed! Owen clearly adores Lily—kids who cry over these thoughts are actually the safest kids on earth and would 100% never hurt their sister. Let’s spend a few weeks exploring sibling stress and helping him feel calmer."',
            quality: 'partial',
            allianceDelta: 1,
            skillDelta: 0,
            clientResponse:
              'Owen smiles briefly and relaxes in the office—but on the car ride home asks Rachel 14 times: "Are you *sure* the doctor meant 100%? What if I wasn’t crying hard enough to count as safe?"',
            supervisorNote:
              'Avoids the catastrophic ER/lock-up error and feels kind in the moment, yet delivers textbook content reassurance. By grounding Owen’s safety in "how much he cries," you inadvertently hand OCD a brand-new meta-doubt and delay active ERP.',
          },
          {
            id: 's1-opt3',
            approachTag: 'Defensive Risk Over-Restriction',
            therapistAction:
              'Prioritize liability protection by implementing a strict home safety plan: instruct Rachel to lock all knives and household cleaners in a keyed safe, supervise all interactions between Owen and Lily, and consider emergency psychiatric evaluation if thoughts persist.',
            quality: 'pitfall',
            allianceDelta: -2,
            skillDelta: 0,
            clientResponse:
              'Owen’s eyes widen in terror: "Even the doctor thinks I’m going to snap and kill Lily." That night he refuses to leave his bedroom, begs Rachel to send him away to protect his sister, and his mental counting spirals to 3 hours straight.',
            supervisorNote:
              'Severe iatrogenic misfire. Conflating ego-dystonic harm obsessions with homicidal intent validates moral and likelihood Thought-Action Fusion ("I really am a monster") and transforms the entire household into an accommodation bunker.',
          },
          {
            id: 's1-opt1',
            approachTag: 'Precision Differential & Externalization',
            therapistAction:
              'Complete and document a clear ego-dystonicity risk differential; explain directly to Rachel and Owen that horrifying unwanted "spam" thoughts paired with protective avoidance and guilt are classic pediatric harm OCD ("Faulty Smoke Alarm / Poison Bully")—NOT dangerous intent—and advise *against* locking up knives or separating Owen from Lily because extreme safety precautions teach his brain he truly is dangerous.',
            quality: 'optimal',
            allianceDelta: 2,
            skillDelta: 2,
            clientResponse:
              'Owen stops sobbing and looks up with visible shock and relief: "Wait—other kids’ brains send gross scary pop-ups too? So hiding the knives is actually making the Poison Bully louder?" Rachel exhales deeply, tearing up with relief that her son is not dangerous and that there is a concrete map forward.',
            supervisorNote:
              'Masterful Session 1 execution: cleanly differentiates ego-dystonic harm OCD from genuine violence risk (while documenting thoroughly), relieves paralyzing shame without delivering content-reassurance, and blocks iatrogenic accommodation before it hardens.',
          },
        ],
      },
      {
        id: 'case-cbt-1-s2',
        stageLabel: 'Session 3 — First In-Vivo Trial & Covert Counting Ambush',
        narrative:
          'Owen has externalized OCD as "The Poison Bully" and built a curiosity mindset. Today you run an expectancy-violation exposure in the clinic kitchenette (using sealed dish soap sitting on the counter 2 feet away while Owen pours apple juice into a cup he will hand to Rachel—transferring next to Lily at home). Owen’s pre-trial prediction: "If I pour juice with soap on the counter without checking the rim, soap fumes will poison the juice (85% sure)." Halfway through pouring, Owen’s shoulders freeze; you notice his right thumb silently tapping his fingers in groups of 4 while his lips whisper "safe-safe-safe-safe." He looks at you wide-eyed: "My worry is stuck at an 8—should I stop and do my calm belly breaths until it drops to a 2?"',
        clinicalData: [
          'Pre-trial expectancy: 85% probability of contamination/poisoning without checking',
          'Observed covert/micro-ritual: silent finger-tapping in 4s + whispered neutralizing ("safe")',
          'Current SUDs: 8/10 at minute 3 of exposure',
        ],
        decisionPrompt:
          'How do you respond in real time to the covert 4-count ritual, the 8/10 SUDs, and Owen’s request to use belly breathing?',
        options: [
          {
            id: 's2-opt1',
            approachTag: 'Inhibitory Learning & Covert RP',
            therapistAction:
              'Playfully spot the hidden ritual without shaming ("Whoa, scientist catch—Poison Bully snuck a secret 4-tap shield onto your thumb!"), ask Owen to open both hands flat so the shield is dropped, decline calming breaths ("If we breathe to calm down, your brain gives breathing the credit instead of learning you survived"), prompt brief affect labeling ("tight tummy, 8/10 spooked"), and complete pouring/handing over the cup while testing his 85% prediction even at 8/10 SUDs.',
            quality: 'optimal',
            allianceDelta: 2,
            skillDelta: 2,
            clientResponse:
              'Owen grins nervously, spreads his fingers wide ("Caught you, Bully!"), names his "shaky hands and 8/10 alarm," and pours the juice without tapping. Five minutes after Rachel drinks it happily, Owen stares in disbelief: "My alarm was yelling 85% and literally nothing happened—even while I felt scared!" His conviction drops to 35%.',
            supervisorNote:
              'Textbook inhibitory learning execution: dismantles a subtle covert neutralizing ritual warmly, blocks breathing from becoming a safety behavior (protection from extinction), decouples success from SUDs drop, and consolidates massive prediction error.',
          },
          {
            id: 's2-opt2',
            approachTag: 'Habituation & Calming Rescue',
            therapistAction:
              'Pause the pour to guide Owen through 2 minutes of 4-7-8 diaphragmatic breathing until his SUDs drops from 8 to 3, praising his emotion regulation before having him finish handing Rachel the cup calmly.',
            quality: 'partial',
            allianceDelta: 1,
            skillDelta: 0,
            clientResponse:
              'Owen relaxes to a 3 and finishes pouring—but at home that evening he can only approach the kitchen if he performs four sets of 4-7-8 breaths first, effectively swapping finger-tapping for a new "breathing compulsion."',
            supervisorNote:
              'A very common clinician trap. Using relaxation strategies contingent on peak exposure anxiety converts an adaptive coping skill into a conditioned safety signal and teaches Owen he cannot tolerate uncertainty while aroused.',
          },
          {
            id: 's2-opt3',
            approachTag: 'Mid-Trial Logical Disputation',
            therapistAction:
              'Pause and run a quick physics/probability check: "Owen, look closely at the sealed plastic cap—can liquid soap teleport two feet sideways through solid plastic? What’s the real scientific percentage—0.0001%, right? So logically you know it’s completely safe."',
            quality: 'pitfall',
            allianceDelta: 0,
            skillDelta: 0,
            clientResponse:
              'Owen nods eagerly ("Yeah, sealed plastic can’t jump!") and pours easily—then 20 minutes later asks Rachel: "What if there was a microscopic pinhole in the soap bottle cap that we didn’t check?"',
            supervisorNote:
              'Cognitive disputation delivered during an OCD exposure acts as therapist-supplied certainty reassurance. It temporarily lowers SUDs while starving inhibitory learning and training Owen to demand airtight scientific proof.',
          },
        ],
      },
      {
        id: 'case-cbt-1-s3',
        stageLabel: 'Session 5 — Untangling the 40+ Daily Maternal Reassurance Loop',
        narrative:
          'Owen is making bold strides in clinic exposures—he can now slice strawberries with a butter knife and sit next to sealed cleaning sprays. Yet his home CY-BOCS has barely budged (26/40). In a caregiver check-in, Rachel breaks down crying: "Between 7 and 9:30 PM he follows me around asking ‘Did you rinse Lily’s cup? Swear I didn’t touch the bleach.’ If I don’t answer, he sobs on the floor for 40 minutes and wakes Lily up. I feel like a cruel mother ignoring my terrified 11-year-old—so I always cave and reassure him."',
        clinicalData: [
          'Home reassurance log: 38–44 verbal checks/day (peak at bedtime)',
          'Parent guilt & intermittent reinforcement: Mom resists for 10–15 minutes, then caves during peak meltdown',
          'Clinic ERP compliance high; home generalization blocked by accommodation loop',
        ],
        decisionPrompt:
          'How do you coach Rachel to dismantle the reassurance ritual without triggering an uncontained rupture or intermittent-reinforcement collapse?',
        options: [
          {
            id: 's3-opt2',
            approachTag: 'Unannounced Cold-Turkey Ignoring',
            therapistAction:
              'Instruct Rachel to start planned ignoring tonight without warning Owen beforehand: whenever he asks a reassurance question, make zero eye contact, say nothing, and walk into another room until he stops.',
            quality: 'partial',
            allianceDelta: -1,
            skillDelta: 1,
            clientResponse:
              'Blindsided at bedtime, Owen panics that his mother is angry or believes he really is evil; he escalates for 70 minutes until Rachel feels heartbroken, abandons the plan, and gives 20 minutes of tearful reassurance—leaving the ritual stronger than before.',
            supervisorNote:
              'Unannounced behavioral extinction feels punitive and rejecting to an anxious 11-year-old, spikes distress needlessly, and almost always causes exhausted parents to cave mid-burst—reinforcing peak escalation.',
          },
          {
            id: 's3-opt1',
            approachTag: 'SPACE-Aligned Collaborative Accommodation Fade',
            therapistAction:
              'Validate Rachel’s exhaustion and fierce love without blame; explain why resisting-then-caving accidentally creates an intermittent reinforcement jackpot; co-write a clear, compassionate *advance announcement* delivered to Owen during a calm afternoon explaining Mom is teaming up against the Poison Bully by stopping content-checks; rehearse a warm supportive script ("I see how loud the Bully is right now and I know this feels awful—AND I trust you can ride this wave without me checking Lily’s cup"), paired with a concrete extinction-burst plan for the first 3 nights.',
            quality: 'optimal',
            allianceDelta: 2,
            skillDelta: 2,
            clientResponse:
              'Rachel visibly relaxes: "So I’m NOT ignoring him—I’m loving him through the discomfort without feeding the Bully." After announcing the plan calmly with Owen on Saturday morning, Night 1 brings a tough 25-minute burst where Rachel holds steady with warm supportive statements; by Night 4, bedtime checks drop from 40+ to 3.',
            supervisorNote:
              'Exemplary integration of pediatric ERP and Lebowitz’s SPACE principles: shifts focus from blaming Mom or controlling Owen to modifying caregiver behavior transparently, pairing warmth/validation with firm non-accommodation and preparing explicitly for the extinction burst.',
          },
          {
            id: 's3-opt3',
            approachTag: 'The "One Firm Answer" Compromise',
            therapistAction:
              'Propose a middle ground so Rachel doesn’t feel cruel: allow Owen strictly *one* reassurance question per evening, which Rachel answers clearly and factually ("Yes, I rinsed her cup, Lily is 100% safe, no more questions"), then end the conversation.',
            quality: 'pitfall',
            allianceDelta: 1,
            skillDelta: 0,
            clientResponse:
              'Within three days, Owen begins crafting elaborate multi-part "one questions" ("Did you check her cup AND the juice jug AND my sleeves?") and melts down if Rachel’s tone doesn’t sound "100% sure enough."',
            supervisorNote:
              'Classic compromise pitfall. While occasionally a brief faded cap can be used as a stepping stone *explicitly toward zero*, settling on "one factual reassurance" preserves content-answering as a valid coping tool and teaches OCD to escalate question complexity.',
          },
        ],
      },
      {
        id: 'case-cbt-1-s4',
        stageLabel: 'Session 9 — Real-World Trigger Flare & Deepened Extinction',
        narrative:
          'By Session 9, Owen’s CY-BOCS has plummeted from 29 to 11. He eats dinner comfortably with knives on the table, helps pack Lily’s lunchbox, and Rachel’s accommodations are near zero. Then a real-world curveball hits: a stomach virus sweeps Lily’s first-grade classroom, and Lily vomits twice on Tuesday night. Owen panics—convinced he *finally* poisoned her—and spends two hours silently replaying every step he took in the kitchen that day trying to prove his innocence.',
        clinicalData: [
          'CY-BOCS pre-flare: 11/40 (Subclinical/Mild) → acute 48-hour spike',
          'Real-world ambiguous US occurrence: Lily vomited (likely classroom norovirus, yet 100% proof impossible)',
          'Return of covert compulsion: 2 hours of silent mental timeline-review',
        ],
        decisionPrompt:
          'How do you use this real-world relapse flare to consolidate durable inhibitory learning and relapse prevention?',
        options: [
          {
            id: 's4-opt2',
            approachTag: 'Protective Evidence-Reassurance to Stabilize Gains',
            therapistAction:
              'Protect Owen’s hard-won confidence by walking through the pediatrician’s note and the school’s norovirus outbreak email together so he can see objective medical proof that Lily’s vomiting had nothing to do with him.',
            quality: 'partial',
            allianceDelta: 1,
            skillDelta: 0,
            clientResponse:
              'Owen feels relieved for the afternoon, but the next time Lily has a mild headache two weeks later, he immediately begs Rachel to email the school nurse to check whether a headache virus is going around.',
            supervisorNote:
              'Understandable urge to steady a flaring child, yet providing medical "proof" at the exact moment real-world ambiguity strikes reinstates certainty-seeking as his primary safety strategy.',
          },
          {
            id: 's4-opt3',
            approachTag: 'Retreat & Perfectionistic Symptom-Zero Goal',
            therapistAction:
              'Pause kitchen exposures until Lily is completely healthy again, step back down to the bottom of the original fear ladder, and advise Rachel to extend weekly therapy indefinitely until Owen stops having intrusive thoughts altogether.',
            quality: 'pitfall',
            allianceDelta: -1,
            skillDelta: 0,
            clientResponse:
              'Owen becomes discouraged ("I’m back at square one") and starts hyper-monitoring his mind for any trace of an intrusive thought, triggering a secondary spike in worry and avoidance.',
            supervisorNote:
              'Reinforces avoidance during high-uncertainty life events and sets an impossible clinical endpoint—healthy brains never reach zero intrusive thoughts; durable recovery means rapid non-compulsive response when thoughts return.',
          },
          {
            id: 's4-opt1',
            approachTag: 'Deepened Extinction & Imaginal Uncertainty Script',
            therapistAction:
              'Normalize the spike as classic reinstatement under real-world ambiguity—NOT treatment failure; unmask the 2-hour mental replay as OCD’s last stronghold; write a brief, age-appropriate uncertainty script ("Maybe Lily caught the 1st-grade bug, or maybe I’ll never have 100% video proof—and I can hold that messy ‘maybe’ without rewinding my brain tape"); and run a deepened-extinction trial combining kitchen-knife proximity + pouring Lily’s recovery crackers/electrolyte drink while actively dropping mental review across home contexts.',
            quality: 'optimal',
            allianceDelta: 2,
            skillDelta: 2,
            clientResponse:
              'Owen exhales and smiles ruefully: "Oh man, the Poison Bully saw Lily throw up and tried to trick me into watching the brain-replay movie all night!" He reads his "Messy Maybe" card twice while preparing Lily’s crackers beside a chopping knife, refuses to replay Tuesday, and finishes termination 3 weeks later with CY-BOCS = 7 and confident relapse tools.',
            supervisorNote:
              'Master clinician synthesis: converts a scary real-world trigger into the highest-yield inhibitory learning opportunity of treatment—strengthening retrieval under high ambiguity, dismantling covert mental review, and generalizing via deepened extinction.',
          },
        ],
      },
    ],
    expertSynthesis: {
      formulation:
        'Owen presented with severe pediatric Harm OCD driven by Moral and Likelihood Thought-Action Fusion ("having a violent pop-up image means I am evil and might poison Lily"), maintained by overt avoidance (hiding knives), covert neutralizing (silent 4-count finger tapping and 2-hour mental timeline review), and high-frequency intermittent maternal reassurance (40+ daily checks).',
      keyMechanisms: [
        'Ego-dystonicity risk differential: accurately separating horrifying intrusive obsessions from violent intent prevents iatrogenic hospitalization or household restriction.',
        'Expectancy violation over SUDs habituation: staying inside falsifiable threat predictions while stripping covert counting and breathing safety behaviors drives durable CS–noUS inhibitory learning.',
        'SPACE-informed caregiver accommodation reduction: advance-announced supportive statements replace intermittent reassurance without triggering punitive rejection.',
        'Deepened extinction & uncertainty scripting during real-world ambiguity (Lily’s stomach bug) immunize against context renewal and reinstatement.',
      ],
      pitfallsAvoided: [
        'Implementing defensive knife/chemical lock-ups that confirm the child’s core fear of being dangerous.',
        'Delivering warm truth-reassurance ("you’d never hurt her") or mid-exposure logical probability arguments.',
        'Converting diaphragmatic breathing into a covert neutralizing safety behavior during peak SUDs.',
        'Ordering unannounced cold-turkey parental ignoring or settling for "one firm reassurance" compromises.',
      ],
      developmentalTakeaway:
        'In school-age children (6–11), successful ERP requires playful, shame-free externalization ("Poison Bully / Scientist Test"), relentless radar for invisible somatic or counting rituals, and parallel caregiver coaching that turns exhausted reassurance loops into warm, non-accommodating co-regulation.',
    },
  },
};
