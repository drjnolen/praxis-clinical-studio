import type { ClinicalTrack } from '../../types/curriculum';

export const actTrack: ClinicalTrack = {
  id: 'act',
  title: 'Acceptance & Commitment Therapy',
  shortTitle: 'ACT & DNA-V',
  subtitle: 'Functional contextualism, RFT, and youth DNA-V mastery',
  category: 'Core Modality',
  accent: 'sage',
  iconName: 'Compass',
  description:
    'Master process-based ACT from its philosophical roots in functional contextualism and Relational Frame Theory (RFT) through developmentally tailored DNA-V execution, clinical pitfall navigation, and ACT-informed inhibitory-learning exposure across childhood, adolescence, and young adulthood.',
  expertOutcome:
    'Formulate covert verbal contingencies in real time, execute idiographic experiential defusion and DNA-V shifts without canned metaphors, differentiate toxic acceptance from true willingness, and integrate ACT with inhibitory-learning exposure under acute distress.',
  lessons: [
    // =========================================================================
    // UNIT 1: FOUNDATIONAL DEPTH
    // =========================================================================
    {
      id: 'act-1',
      trackId: 'act',
      unitNumber: 1,
      title: 'Functional Contextualism & RFT in Practice',
      subtitle:
        'Experiential avoidance vs. cognitive fusion, pliance/tracking/augmenting, and live functional analysis',
      estimatedMinutes: 14,
      xpReward: 150,
      ageBands: ['child', 'adolescent', 'young_adult'],
      masteryLevel: 'Foundational Depth',
      exercises: [
        {
          id: 'act-1-ex-1',
          type: 'concept',
          title: 'From Topography to Function: RFT & Rule-Governed Behavior in the Room',
          eyebrow: 'Functional Contextualism · RFT Core',
          coreMechanism:
            'In functional contextualism, psychological events have no fixed pathological essence; truth is evaluated strictly by workability toward chosen values within a given historical and situational context. Through Relational Frame Theory (RFT), arbitrarily applicable relational responding (AARR) allows verbal humans to derive aversive functions in the absence of direct conditioning—and once verbal rules take control of behavior, insensitivity to direct contingencies (rule-governed rigidity) maintains avoidance loops.',
          clinicalBullets: [
            'Differentiate topography from function: Deep breathing, journaling, or even "mindful noticing" function as experiential avoidance whenever their controlling consequence is immediate distress elimination rather than behavioral expansion.',
            'Track the three classes of rule-governed behavior (Zettle & Hayes; Törneke): Pliance (following rules for socially mediated approval/avoidance of disapproval), Tracking (following rules because they accurately correspond to natural environmental contingencies), and Augmenting (verbal stimuli altering the reinforcing value of consequences—motivative vs. formative).',
            'Cognitive fusion vs. experiential avoidance: Fusion is the domination of verbal stimulus functions over direct experiential contingencies (treating a derived relational network as literal reality); experiential avoidance is the functional operant class of behaviors aimed at altering the form, frequency, or sensitivity of private events despite long-term cost.',
            'Clinical leverage in RFT (Villatte, Villatte, & Hayes, 2016): Rather than debating the literal truth of a client’s relational frame (which adds more nodes to the network and strengthens relational elaboration), alter the functional context using hierarchical framing ("I am the space containing this thought"), deictic shifts (I–Here–Now vs. There–Then), and pragmatic workability testing.',
          ],
          developmental: {
            child:
              'Ages 6–11: Children rely heavily on pliance early in development ("good kids don’t feel mad"). Shift gently into concrete tracking with curiosity: "Let’s be scientists and test what actually happens in your belly and on the playground when you listen to that worry boss versus when you bring it along in your backpack."',
            adolescent:
              'Ages 12–17: Teens are hyper-attuned to social pliance and counter-pliance (reflexively doing the opposite of adult rules). Anchor directly in their own lived tracking: "Forget what your parents or I think should work—when you follow the rule ‘skip first period whenever your chest gets tight,’ what does it buy you at 8:05 a.m., and what does it cost you by Friday?"',
            young_adult:
              'Ages 18–26: Emerging adults frequently mistake internalized academic or perfectionistic pliance for authentic values. Use explicit RFT tracking: "Notice how ‘if I disappoint my advisor, I’m a failure’ runs on autopilot like a law of physics. Is following that rule bringing you closer to the scientist you want to be, or just keeping the guilt quiet for ten minutes?"',
          },
          evidenceCitation:
            'Hayes, Barnes-Holmes, & Roche (2001); Törneke (2010), Learning RFT; Villatte, Villatte, & Hayes (2016), Mastering the Clinical Conversation; Gloster et al. (2020) meta-analysis of 20 ACT meta-analyses.',
          clinicalPearl:
            'Never ask "Is that thought true?" when a client is fused; ask "When you buy that rule, what does your life shrink to?" Challenging content expands the relational network, whereas shifting to workability changes its behavioral function.',
        },
        {
          id: 'act-1-ex-2',
          type: 'differential',
          ageBand: 'young_adult',
          vignetteTitle: 'Topography Trap: Ritualized "Mindfulness" Before Organic Chemistry',
          presentation:
            'Devon, a 21-year-old pre-med junior, reports that he downloaded an ACT app and spends 45 minutes before every exam repeating "I am having the thought that I will fail" and doing body scans until his heart rate drops below 75 bpm on his smartwatch. Twice this semester, when his pulse stayed at 92 bpm, he emailed his professor claiming a migraine and took an incomplete.',
          keySignals: [
            'Uses ACT-congruent verbal topography ("I am having the thought that...")',
            'Monitors smartwatch heart rate with a strict behavioral threshold (<75 bpm)',
            'Cancels exam attendance when physiological arousal fails to subside',
            'Reports intense frustration that "defusion isn’t calming me down fast enough"',
          ],
          prompt:
            'From a functional contextualist perspective, what is the primary maintaining process operating in Devon’s pre-exam routine?',
          options: [
            {
              id: 'a',
              label: 'Deficit in metacognitive skill acquisition requiring longer defusion practice',
              sublabel: 'Skill-deficit hypothesis',
              isCorrect: false,
              rationale:
                'Devon already executes the linguistic form of defusion accurately. Prescribing longer or more frequent practice would feed the exact control agenda driving his avoidance.',
            },
            {
              id: 'b',
              label: 'Experiential avoidance maintained by an intact emotional control agenda',
              sublabel: 'Function over topography',
              isCorrect: true,
              rationale:
                'Correct. Although the topography looks like ACT defusion and mindfulness, the controlling function is negative reinforcement via immediate physiological reduction (<75 bpm). Using ACT techniques as covert anxiety-elimination rituals is a classic clinical pitfall that preserves the rule "I cannot perform while anxious."',
            },
            {
              id: 'c',
              label: 'Adaptive behavioral tracking of autonomic overload',
              sublabel: 'Accurate contingency tracking',
              isCorrect: false,
              rationale:
                'A heart rate of 92 bpm prior to a high-stakes exam is normal sympathetic mobilization, not physiological danger. Treating it as a prerequisite to cancel an exam represents inaccurate verbal tracking and avoidance, not adaptive pacing.',
            },
            {
              id: 'd',
              label: 'Pure social pliance toward the app developer’s instructions',
              sublabel: 'Rule-governed pliance',
              isCorrect: false,
              rationale:
                'While minor pliance toward self-help rules may exist, the dominant reinforcer is immediate escape from somatic arousal and fear of failure—classic experiential avoidance paired with fusion around physiological threat.',
            },
          ],
          takeaway:
            'In ACT, no technique is intrinsically "ACT." Defusion and mindfulness become experiential avoidance the instant their unspoken metric of success is symptom reduction.',
          reviewPrompt:
            'When does an ACT exercise like "I am having the thought that..." functionally become experiential avoidance?',
          reviewAnswer:
            'Whenever the client uses it to make distressing thoughts or physiological arousal go away (symptom reduction) as a precondition for valued action, rather than to create space to act alongside discomfort.',
        },
        {
          id: 'act-1-ex-3',
          type: 'match',
          ageBand: 'adolescent',
          title: 'RFT Rule-Governed Behavior in Adolescent Sessions',
          instruction:
            'Match each adolescent clinical cue on the left to its precise RFT functional process on the right.',
          pairs: [
            {
              id: 'p1',
              cue: '"I did every worksheet you gave me this week so you’d tell my mom I’m trying, even though I felt numb doing them."',
              target: 'Pliance — behavior controlled by socially mediated approval rather than direct experiential utility',
            },
            {
              id: 'p2',
              cue: '"The second my coach says ‘relax before the free throw,’ I tense up harder and purposely ignore everything he says."',
              target: 'Counter-pliance — rigid oppositional rule-following still controlled by the speaker’s social contingency',
            },
            {
              id: 'p3',
              cue: '"If I don’t check my grades every 20 minutes, I’ll lose control and fail out"—despite maintaining a 3.9 GPA all year.',
              target: 'Inaccurate tracking — verbal contingency persists because avoidance blocks contact with natural disconfirming outcomes',
            },
            {
              id: 'p4',
              cue: 'Realizing "speaking up in debate isn’t about winning—it’s how I practice being someone who stands up for quieter kids."',
              target: 'Motivative augmenting — verbal framing transforms the reinforcing value of an effortful, anxiety-provoking action',
            },
          ],
          rationale:
            'Distinguishing pliance, counter-pliance, inaccurate tracking, and motivative augmenting allows the clinician to intervene at the exact source of rigidity. Notably, counter-pliance looks like autonomy on the surface, yet remains tethered to the authority figure’s contingency; true freedom requires shifting to direct experiential tracking and values-based augmenting.',
          reviewPrompt:
            'Why is adolescent counter-pliance functionally similar to pliance in RFT?',
          reviewAnswer:
            'Both remain under the control of socially mediated contingencies from an authority figure rather than direct contact with natural consequences (tracking) or personally chosen values (augmenting).',
        },
        {
          id: 'act-1-ex-4',
          type: 'dialogue',
          ageBand: 'adolescent',
          clientLabel: 'Caleb, 16 — High-achieving junior facing AP Calculus anxiety',
          sessionContext:
            'Session 2. Caleb’s parents referred him for perfectionism and panic before quizzes. He sits upright with a notebook open, expecting symptom-elimination tools.',
          clientQuote:
            '"Look, I don’t want to talk about my feelings for six months. Just teach me how to stop thinking I’m a fraud before AP Calc quizzes, otherwise I’m dropping down to regular math on Monday."',
          prompt:
            'Which therapist response best shifts the frame from cognitive control to functional workability without invalidating Caleb’s urgency?',
          options: [
            {
              id: 'a',
              label:
                '"Let’s examine the evidence for that fraud thought—you got an A- in Honors Pre-Calc, so statistically you belong in AP Calc."',
              sublabel: 'Cognitive restructuring',
              isCorrect: false,
              rationale:
                'Debating content engages Caleb’s verbal relational network directly. Even if he concedes the A-, his mind will immediately generate a counter-frame ("Pre-Calc was easier; this time they’ll catch on"), preserving fusion and the premise that thoughts must be won over before acting.',
            },
            {
              id: 'b',
              label:
                '"It makes total sense you want that noise gone—it’s exhausting. Before we try another way to silence it, can we check the scoreboard? You’re smart and you’ve probably tried fifty ways to shut down ‘I’m a fraud.’ How well have they worked long-term, and what happens to what you actually care about if dropping AP Calc becomes the only way to get relief?"',
              sublabel: 'Validating workability inquiry',
              isCorrect: true,
              rationale:
                'Correct. This respects Caleb’s competence and agency (no patronizing tone), avoids arguing truth, explicitly tests the workability of his existing control strategies ("check the scoreboard"), and links avoidance (dropping the class) to its long-term cost in his chosen life.',
            },
            {
              id: 'c',
              label:
                '"Actually, in ACT we don’t try to stop thoughts at all—you have to accept the fraud thought completely before things will get better."',
              sublabel: 'Didactic rule-giving',
              isCorrect: false,
              rationale:
                'Lecturing about ACT rules invites pliance or counter-pliance ("Great, another adult telling me what I have to do") and frames acceptance as a rigid command rather than an experiential discovery.',
            },
            {
              id: 'd',
              label:
                '"If you’re feeling this overwhelmed, maybe dropping down to regular math for a semester is the healthiest way to protect your nervous system."',
              sublabel: 'Premature avoidance collusion',
              isCorrect: false,
              rationale:
                'Without first evaluating whether the class aligns with Caleb’s values versus parental pressure, endorsing escape reinforces the fusion rule "I must feel confident before taking on challenge."',
            },
          ],
          takeaway:
            'When a client demands symptom removal, validate the exhaustion of the struggle and pivot immediately to empirical workability—turning the client into the evaluator of their own avoidance system.',
          reviewPrompt:
            'What is the risk of using evidence-based cognitive disputation when a teen is tightly fused with "I’m a fraud"?',
          reviewAnswer:
            'Disputing content adds relational elaboration to the verbal network and subtly validates the control agenda—that the thought must be disproven or silenced before valued action can occur.',
        },
        {
          id: 'act-1-ex-5',
          type: 'spotter',
          ageBand: 'child',
          title: 'Spotting Covert Control Disguised as Acceptance',
          context:
            'Leo (10) has separation anxiety and refuses sleepovers. His mother sits in for the final 10 minutes of session to plan a weekend sleepover at his cousin’s house.',
          instruction:
            'Identify the single transcript segment that introduces a subtle iatrogenic ACT error.',
          segments: [
            {
              id: 's1',
              speaker: 'Client',
              text: '"Whenever it gets dark at Jake’s house, my stomach feels like a washing machine and my brain yells that Mom won’t pick up the phone."',
              isError: false,
              explanation:
                'Leo accurately describes both interoceptive discomfort ("washing machine") and fused verbal threat predictions.',
            },
            {
              id: 's2',
              speaker: 'Therapist',
              text: '"Your worry alarm gets super loud at night—it’s trying really hard to keep you safe, even when you’re actually at Jake’s playing Mario Kart."',
              isError: false,
              explanation:
                'Effective child-friendly externalization and functional framing of the threat system without shaming or arguing.',
            },
            {
              id: 's3',
              speaker: 'Therapist',
              text: '"So tonight, when the washing-machine belly shows up, let’s practice accepting it really well—because once you truly accept the butterflies, they’ll shrink down and disappear so you can fall asleep easily."',
              isError: true,
              explanation:
                'Error: This is the "acceptance-as-a-control-strategy" trap (pseudo-acceptance). Promising that acceptance will make anxiety shrink sets up covert experiential avoidance; when the butterflies persist at 10 p.m., Leo will conclude he "failed at accepting" and escalate panic.',
            },
            {
              id: 's4',
              speaker: 'Parent',
              text: '"I can tell you I love you at drop-off and remind you that you’re brave enough to carry the bumpy stomach while you play, without calling every hour to check in."',
              isError: false,
              explanation:
                'Strong supportive, non-accommodating caregiver stance that separates emotional validation from avoidance reassurance.',
            },
          ],
          correction:
            'Replace Segment 3 with: "Tonight, when the washing-machine belly shows up, we’re NOT trying to make it disappear—we’re testing whether you can be the captain of your feet and stay at Jake’s even if the washing machine keeps spinning for a while."',
          reviewPrompt:
            'Why is telling a child "if you truly accept the butterflies, they will go away" clinically iatrogenic?',
          reviewAnswer:
            'It turns acceptance into a covert anxiety-reduction technique (pseudo-acceptance); when arousal persists, the child interprets normal sensations as failure and intensifies avoidance.',
        },
        {
          id: 'act-1-ex-6',
          type: 'sequence',
          ageBand: 'young_adult',
          title: 'Micro-Process Sequence: Live Functional Analysis of an Avoidance Loop',
          scenario:
            'Priya (22, first-year law student) discloses she spent four hours doom-scrolling instead of outlining her torts brief, then stayed up until 4 a.m. in panic.',
          instruction:
            'Order the 5 micro-process clinical steps to conduct a precise functional contextualist analysis in session (first to last).',
          orderedSteps: [
            {
              id: 'st1',
              text: 'Anchor in a concrete, recent behavioral episode without moral judgment ("Walk me through the exact 60 seconds before you picked up your phone at 7 p.m.").',
              hint: 'Start with specific topography and context before interpreting.',
            },
            {
              id: 'st2',
              text: 'Identify the immediate antecedent private events and fused verbal rules ("Right as you opened the blank document, what showed up in your chest and what did your mind predict?").',
              hint: 'Map the establishing operations and derived threat frames.',
            },
            {
              id: 'st3',
              text: 'Track the immediate negatively reinforced consequence ("In the first 90 seconds of scrolling, what shifted inside? What relief did that buy you?").',
              hint: 'Make the short-term payoff explicit so the behavior makes functional sense.',
            },
            {
              id: 'st4',
              text: 'Contrast short-term relief with medium/long-term workability toward chosen values ("And fast-forward to 2 a.m.—did scrolling move you closer to the advocate you want to become, or shrink your world?").',
              hint: 'Establish experiential contact with the cost of the avoidance loop.',
            },
            {
              id: 'st5',
              text: 'Evoke a small, testable behavioral alternative under the same antecedent ("Next time that ‘blank-page dread’ shows up, what is one 5-minute action you could take WITH the dread sitting in the chair beside you?").',
              hint: 'Shift from functional insight to committed, workable action.',
            },
          ],
          rationale:
            'Functional analysis in ACT is never a dry paper worksheet—it is a compassionate, moment-to-moment experiential tracking of Antecedent → Behavior → Short-term Relief vs. Long-term Cost. Validating the 90-second relief removes shame and illuminates why the avoidance loop is so sticky, paving the way for a realistic values-based pivot.',
          reviewPrompt:
            'Why must a functional analysis explicitly validate the short-term payoff of avoidance before examining long-term costs?',
          reviewAnswer:
            'Naming the immediate negative reinforcement (relief/numbing) eliminates client shame, clarifies the exact controlling contingency, and prevents premature behavioral advice from collapsing under the next urge.',
        },
      ],
    },

    // =========================================================================
    // UNIT 2: CORE EXECUTION
    // =========================================================================
    {
      id: 'act-2',
      trackId: 'act',
      unitNumber: 2,
      title: 'DNA-V & Experiential Defusion with Youth',
      subtitle:
        'Discoverer, Noticer, Advisor, and Values in live session—beyond canned metaphors into somatic noticing and non-invalidating creative hopelessness',
      estimatedMinutes: 15,
      xpReward: 175,
      ageBands: ['child', 'adolescent', 'young_adult'],
      masteryLevel: 'Core Execution',
      exercises: [
        {
          id: 'act-2-ex-1',
          type: 'concept',
          title: 'DNA-V Architecture & Live Idiographic Defusion',
          eyebrow: 'Louise Hayes & Joseph Ciarrochi · Developmental ACT',
          coreMechanism:
            'DNA-V translates ACT’s six hexaflex processes into a developmentally intuitive, evolutionary-science model built specifically for youth and emerging adults: the Advisor (inner verbal problem-solver/evaluator shaped to predict danger), the Noticer (interoceptive, sensory, and emotional awareness in the present), the Discoverer (behavioral trial-and-error, curiosity, and skill expansion), and Values (compass of vitality and meaning), all nested within flexible Self-View and Social-View.',
          clinicalBullets: [
            'Functional, non-pathologizing Advisor work: Never tell youth to "ignore" or "silence" their Advisor—its evolutionary job is survival prediction. Instead, evaluate its utility: "Is my Advisor giving me helpful navigation right now, or is it running an outdated alarm?"',
            'Noticer before Advisor: When arousal spikes, adolescents attempt to out-think somatic threat using the Advisor (rumination/worry), which escalates sympathetic activation. Dropping into concrete, non-judgmental Noticer anchors (temperature, jaw tension, breath rhythm, pressure of feet) interrupts verbal fusion.',
            'Beyond canned metaphors: Stock exercises ("leaves on a stream," "milk-milk-milk") often trigger eye-rolling, compliance, or intellectualization in sharp teens. True experiential defusion happens live in the relational field—slowing down when a fused phrase emerges, changing physical posture/voice cadence, or using the client’s own gaming/sports/music metaphors.',
            'Creative hopelessness without invalidation: Creative hopelessness targets the *system of emotional control*, NEVER the client’s worth or effort. Frame it collaboratively: "You’ve been working twice as hard as anyone I know—and the rules you were handed for fighting anxiety are rigged."',
          ],
          developmental: {
            child:
              'Ages 6–11: Make DNA-V tactile and embodied—draw or use character cards for the "Safety Coach/Advisor," "Body Detective/Noticer," and "Explorer/Discoverer." Keep Noticer reps 15–30 seconds ("Can your Body Detective spot where the grumpy feeling is hiding right now—hot, heavy, or buzzy?").',
            adolescent:
              'Ages 12–17: Drop cutesy labels if they feel juvenile; call them "your internal algorithm/commentator" (Advisor), "raw sensor data" (Noticer), and "live beta-testing" (Discoverer). Invite teens to test whether their Discoverer can run a 48-hour experiment instead of trusting the Advisor’s prediction.',
            young_adult:
              'Ages 18–26: Leverage DNA-V’s Self-View and Social-View layers during identity transitions (college, early career, dating). Examine rigid self-concepts ("I’m the dependable one who never drops a ball") as Advisor shorthand rather than fixed identity, and mobilize Discoverer to test new relational roles.',
          },
          evidenceCitation:
            'Hayes, L. L., & Ciarrochi, J. (2015), The Thriving Adolescent; Ciarrochi, Hayes, & Bailey (2022), What Makes You Stronger; Fang & Ding (2020) meta-analysis of ACT for children and adolescents.',
          clinicalPearl:
            'When an adolescent rolls their eyes at an ACT metaphor, thank their Noticer and drop the script immediately. The best defusion exercise in the room is always the live verbal hook already sitting between you.',
        },
        {
          id: 'act-2-ex-2',
          type: 'match',
          ageBand: 'adolescent',
          title: 'Mapping In-Session Micro-Movements to DNA-V Spaces',
          instruction:
            'Match each live adolescent session moment to the DNA-V process the clinician is targeting.',
          pairs: [
            {
              id: 'm1',
              cue: '"Pause right there—before we figure out whether your friends actually hate you, where in your body did that sting just land? Tight, hot, hollow?"',
              target: 'Noticer — shifting from verbal threat elaboration into raw present-moment interoceptive contact',
            },
            {
              id: 'm2',
              cue: '"Notice how fast your internal commentator jumped from ‘she left me on read for 20 minutes’ to ‘I’m going to eat lunch alone all year.’ Is that commentary helping you navigate right now?"',
              target: 'Advisor — labeling verbal prediction functionally without debating factual accuracy',
            },
            {
              id: 'm3',
              cue: '"Since your brain is 100% sure robotics club will be awkward, what if we treat Thursday’s meeting like a 20-minute field test just to collect real data?"',
              target: 'Discoverer — expanding behavioral repertoire through low-stakes experiential trial-and-error',
            },
            {
              id: 'm4',
              cue: '"Even if your hands shake when you play guitar in front of others, what kind of person are you getting to be in that moment?"',
              target: 'Values — evoking intrinsic vitality and chosen direction to organize effortful behavior',
            },
          ],
          rationale:
            'Mastery of DNA-V lies in fluid movement between spaces rather than linear teaching. Clinicians frequently get stuck in Advisor-vs.-Advisor debates; deliberately routing through Noticer (somatic anchoring) into Discoverer (behavioral experimentation) aligned with Values builds genuine psychological flexibility.',
          reviewPrompt:
            'In DNA-V, why do clinicians often route a ruminating teen through Noticer before mobilizing Discoverer?',
          reviewAnswer:
            'Rumination keeps the teen trapped inside the Advisor’s verbal network; dropping into concrete somatic Noticer awareness disrupts fusion and creates the physiological steadiness needed to run a Discoverer experiment.',
        },
        {
          id: 'act-2-ex-3',
          type: 'dialogue',
          ageBand: 'adolescent',
          clientLabel: 'Zoe, 14 — Treatment-weary eighth grader with generalized worry and insomnia',
          sessionContext:
            'Session 1. Zoe has seen two prior counselors and enters arms crossed, hoodie up, visibly braced for canned coping skills.',
          clientQuote:
            '"Every therapist tells me to do box breathing or put my worries on leaves floating down a stream, and it never works. You’re going to hand me another stupid coping-skills worksheet, aren’t you?"',
          prompt:
            'Which response models non-invalidating creative hopelessness and establishes a genuine experiential frame?',
          options: [
            {
              id: 'a',
              label:
                '"Those techniques actually do work if you practice them consistently for 20 minutes a day when you’re already calm—maybe nobody showed you the right way to do leaves on a stream."',
              sublabel: 'Technique defense & subtle blame',
              isCorrect: false,
              rationale:
                'Defending the technique implicitly blames Zoe for insufficient compliance, triggers immediate counter-pliance, and reinforces the exact symptom-reduction expectation that failed her twice before.',
            },
            {
              id: 'b',
              label:
                '"That sounds really frustrating to feel unheard by past therapists. Why don’t we just talk about whatever you want today and not worry about anxiety at all?"',
              sublabel: 'Over-accommodation & drift',
              isCorrect: false,
              rationale:
                'While rapport matters, colluding to avoid the presenting struggle altogether misses a prime clinical opening to align on a fresh, non-control-based contract.',
            },
            {
              id: 'c',
              label:
                '"Honestly? No worksheets, and no leaves on a stream. It sounds like you actually tried what people handed you, and fighting your own brain with breathing tricks only made you feel more broken when the worry came back. I’m way more curious about why the ‘make anxiety disappear’ game has been rigged against you."',
              sublabel: 'Validating creative hopelessness',
              isCorrect: true,
              rationale:
                'Correct. This honors Zoe’s accurate tracking of prior treatment failures, drops defensive allegiance to ACT metaphors, removes personal blame ("rigged game," not defective teen), and initiates creative hopelessness around the emotional control agenda itself.',
            },
            {
              id: 'd',
              label:
                '"It makes sense you’re skeptical—actually, ACT isn’t about calming down at all. Let me draw the six processes of the hexaflex on this whiteboard so you can see how different this is."',
              sublabel: 'Premature didacticism',
              isCorrect: false,
              rationale:
                'Launching into a whiteboard lecture on the hexaflex replicates the exact top-down psychoeducational posture Zoe is braced against. Experiential contact must precede conceptual labeling.',
            },
          ],
          takeaway:
            'Non-invalidating creative hopelessness validates the client’s effort while exposing the unworkability of the control agenda—freeing wary teens from feeling like "treatment failures."',
          reviewPrompt:
            'What distinguishes skillful creative hopelessness from invalidation when working with a treatment-weary teen?',
          reviewAnswer:
            'Skillful creative hopelessness blames the rigged emotional-control strategy while explicitly honoring the teen’s effort and lived data, rather than implying the teen failed to execute coping skills properly.',
        },
        {
          id: 'act-2-ex-4',
          type: 'differential',
          ageBand: 'child',
          vignetteTitle: 'Somatic Noticer vs. Covert Distraction in a 9-Year-Old',
          presentation:
            'Sam (9) wakes up every Monday with nausea and a racing heart before school. During session, you practice somatic noticing with him while he imagines walking through the school doors. Halfway through, Sam starts rapidly reciting all 151 original Pokémon names aloud while squeezing his eyes shut, saying, "Look! I’m using my Noticer so I don’t feel my tummy!"',
          keySignals: [
            'Rapid, pressured verbal recitation of Pokémon names',
            'Squeezing eyes shut to block internal/external cues',
            'Explicitly states goal: "so I don’t feel my tummy"',
            'Elevated shoulder tension and breath-holding while reciting',
          ],
          prompt:
            'How should you formulate Sam’s behavior in DNA-V terms, and what is the most precise immediate clinical adjustment?',
          options: [
            {
              id: 'a',
              label:
                'Genuine Noticer mastery; praise his creativity and assign Pokémon recitation at school drop-off',
              sublabel: 'Reinforcing distraction',
              isCorrect: false,
              rationale:
                'Reciting trivia with eyes squeezed shut to block stomach sensations is attentional distraction (experiential avoidance), not somatic Noticer contact. Reinforcing it consolidates the rule that nausea is intolerable.',
            },
            {
              id: 'b',
              label:
                'Oppositional defiance; set a firm behavioral limit that Pokémon talk is off-limits during therapy exercises',
              sublabel: 'Misattributing fear to defiance',
              isCorrect: false,
              rationale:
                'Sam is not being oppositional—he is anxiously attempting to succeed at "not feeling bad." A punitive limit induces shame and ruins the playful safety required for child exposure and noticing.',
            },
            {
              id: 'c',
              label:
                'Cognitive fusion with Pokémon; conduct a defusion exercise thanking his mind for Pokémon thoughts',
              sublabel: 'Misplaced defusion target',
              isCorrect: false,
              rationale:
                'The Pokémon list is not the core fused threat—it is the avoidance response. The functional target is willingness to make brief, non-avoidant contact with the stomach sensation itself.',
            },
            {
              id: 'd',
              label:
                'Advisor-driven covert distraction masquerading as Noticer; gently pause, validate how hard his brain is trying to escape the yucky belly, and invite a 10-second playful "Body Detective" check-in with eyes open',
              sublabel: 'Precision DNA-V recalibration',
              isCorrect: true,
              rationale:
                'Correct. Sam’s Advisor hijacked the exercise into distraction to suppress nausea. Warmly noticing the switch without scolding ("Whoa, your Pokémon-shield popped up fast to block out the tummy!") and shrinking the Noticer task to a brief, concrete, eyes-open sensory scan builds real interoceptive willingness.',
            },
          ],
          takeaway:
            'With children, distraction frequently wears the costume of mindfulness. Watch behavioral markers (breath-holding, eyes squeezed shut, "so I don’t feel it") to keep Noticer grounded in gentle, direct contact.',
          reviewPrompt:
            'What behavioral markers signal that a child’s "Noticer" practice has functionally flipped into experiential avoidance?',
          reviewAnswer:
            'Urgent verbal distraction, breath-holding, shutting out sensory cues, or stating the goal is to stop feeling the sensation rather than noticing it with curiosity.',
        },
        {
          id: 'act-2-ex-5',
          type: 'spotter',
          ageBand: 'adolescent',
          title: 'Spotting the Canned-Metaphor Misfire',
          context:
            'Devon (15) just revealed, eyes down and voice cracking, that his best friend mocked his stutter in front of their entire lunch table yesterday. He whispers, "I’m literally defective."',
          instruction:
            'Identify the segment where the therapist commits a serious experiential defusion pitfall.',
          segments: [
            {
              id: 's1',
              speaker: 'Client',
              text: '"Everyone laughed and I just froze. I keep replaying it and my brain just says I’m literally defective."',
              isError: false,
              explanation:
                'Devon is experiencing acute relational shame and fusion with a globalized self-concept ("defective").',
            },
            {
              id: 's2',
              speaker: 'Therapist',
              text: '"Okay, let’s defuse from that right now! Say ‘I’m defective’ in a Mickey Mouse voice ten times fast with me so it loses its power!"',
              isError: true,
              explanation:
                'Error: Deploying a cartoonish, pre-packaged vocal defusion gimmick during raw interpersonal shame—before even landing empathy—feels deeply invalidating, trivializes genuine relational betrayal, and risks severe alliance rupture. Defusion must match the emotional gravity of the moment.',
            },
            {
              id: 's3',
              speaker: 'Client',
              text: '"...Yeah, never mind. It wasn’t even a big deal anyway. Can we talk about school?"',
              isError: false,
              explanation:
                'Predictable withdrawal response following a tone-deaf technique misfire—the client shuts down vulnerability to protect against feeling ridiculed a second time.',
            },
            {
              id: 's4',
              speaker: 'Note',
              text: 'Devon avoids eye contact and offers one-word answers for the remaining 20 minutes of session.',
              isError: false,
              explanation:
                'Behavioral indicator of an unaddressed relational rupture triggered by gimmicky defusion.',
            },
          ],
          correction:
            'Replace Segment 2 with grounded empathy followed by dignified live defusion: "Having someone you trust turn on you in front of a whole table hurts deep. Notice how cruel and absolute that label is—your hurt gets hijacked and turned into a whole verdict on who you are: ‘defective.’ If we slow down for a second, can we look *at* that harsh word together instead of letting it sit on your chest like a fact?"',
          reviewPrompt:
            'Why are silly-voice or rapid-repetition defusion exercises contraindicated during acute interpersonal shame?',
          reviewAnswer:
            'They mismatch emotional gravity, risk replicating the experience of being mocked or dismissed, and turn defusion into a gimmick rather than dignified perspective-taking.',
        },
        {
          id: 'act-2-ex-6',
          type: 'sequence',
          ageBand: 'adolescent',
          title: 'Executing Live Experiential Defusion → Discoverer Shift',
          scenario:
            'Nadia (15) wants to audition for the spring musical ensemble, but mid-session she freezes and says, "I can’t do it—my voice will crack and everyone will think I’m pathetic."',
          instruction:
            'Sequence the 5 live clinical moves to guide Nadia from Advisor fusion into a values-aligned Discoverer action without using canned metaphors.',
          orderedSteps: [
            {
              id: 'st1',
              text: 'Slow the conversational pace and mark the live moment of fusion ("Hold on—did you notice how fast the air just left the room the second that sentence landed?").',
              hint: 'Bring attention to the real-time shift happening right now.',
            },
            {
              id: 'st2',
              text: 'Externalize the Advisor functionally with respect ("Your Advisor just jumped into full disaster-broadcast mode—trying to spare you humiliation by convincing you to quit before you even step onstage.").',
              hint: 'Validate the protective function while creating verbal distance.',
            },
            {
              id: 'st3',
              text: 'Pivot to brief somatic Noticer contact ("Before we listen to the broadcast, check your sensor data: where is that dread sitting in your throat or stomach right now? Can we let it be there for ten seconds without fighting it?").',
              hint: 'Ground in raw interoceptive sensation rather than verbal argument.',
            },
            {
              id: 'st4',
              text: 'Reconnect to intrinsic Values ("Beneath the fear of a voice crack, what actually pulled you toward that audition flyer in the first place?").',
              hint: 'Augment behavioral motivation through chosen meaning.',
            },
            {
              id: 'st5',
              text: 'Co-design a concrete, low-stakes Discoverer trial ("What’s one small experiment your Discoverer could run this week—like singing 8 bars for one trusted friend—with the Advisor’s commentary riding shotgun?").',
              hint: 'Translate flexibility into live behavioral data collection.',
            },
          ],
          rationale:
            'This five-step sequence embodies live DNA-V execution: catch the real-time behavioral constriction → frame the Advisor functionally → ground in Noticer → augment via Values → mobilize Discoverer. No stock metaphor is required because the entire process unfolds in the live contingencies of the session.',
          reviewPrompt:
            'What is the core clinical flow of moving an adolescent out of live Advisor fusion in DNA-V?',
          reviewAnswer:
            'Mark the live shift → validate the Advisor’s protective function → ground in somatic Noticer → anchor in Values → launch a concrete Discoverer behavioral experiment.',
        },
      ],
    },

    // =========================================================================
    // UNIT 3: DEVELOPMENTAL NUANCE & CLINICAL PITFALLS
    // =========================================================================
    {
      id: 'act-3',
      trackId: 'act',
      unitNumber: 3,
      title: 'Developmental Nuance & Clinical Pitfalls',
      subtitle:
        'Avoiding "toxic acceptance," navigating neurodivergent sensory needs, engaging mandated teens, and separating values from adult-imposed pliance',
      estimatedMinutes: 15,
      xpReward: 175,
      ageBands: ['child', 'adolescent', 'young_adult'],
      masteryLevel: 'Developmental Nuance',
      exercises: [
        {
          id: 'act-3-ex-1',
          type: 'concept',
          title: 'Avoiding Toxic Acceptance, Honoring Neurodivergence & Dismantling Pliance',
          eyebrow: 'Clinical Safeguards · Developmental Context',
          coreMechanism:
            'ACT willingness applies strictly to *uncontrollable private events* (thoughts, sensations, grief, fear) in the service of valued living—NEVER to external abuse, ongoing bullying, systemic harm, or avoidable neurological pain. Confusing internal acceptance with external passivity ("toxic acceptance") gaslights vulnerable youth and violates functional contextualism, which demands changing the external environment whenever direct environmental modification is workable.',
          clinicalBullets: [
            'Internal willingness vs. external advocacy: In cases of bullying, racial/identity microaggressions, or unsafe home environments, ACT calls for *committed protective action and systems advocacy*, while holding space for the understandable anger and fear that arise—never telling a child to "defuse" from real danger.',
            'Neurodiversity-affirming ACT (autism/ADHD): Sensory overload (e.g., fluorescent lights, chaotic cafeterias) is a genuine neurobiological stressor, not cognitive fusion or experiential avoidance. Prescribing "exposure" or "acceptance" without sensory accommodations (headphones, decompression passes) causes meltdown and burnout. Differentiate *accommodating neurology* from *accommodating anxiety*.',
            'Mandated or reluctant adolescents: Direct lecturing or early values worksheets trigger fierce counter-pliance. Join the teen’s autonomy and Discoverer immediately ("You didn’t choose to be here, so let’s figure out if there’s anything in this hour worth using for *your* own agenda—even if it’s just getting adults off your back faster").',
            'Values vs. adult-imposed goals & "dead-person’s goals": A goal is a checkable outcome ("get a 4.0," "stop smoking weed"); a value is an ongoing quality of action ("curiosity," "loyalty," "self-respect"). Beware youth echoing parental pliance ("I value getting into Stanford") or dead-person’s goals ("I want to not feel anxious"—something a corpse achieves effortlessly).',
          ],
          developmental: {
            child:
              'Ages 6–11: Children cannot independently alter unsafe schools or sensory environments. Partner directly with caregivers and IEP/504 teams to modify genuine environmental barriers first, reserving willingness work for developmentally appropriate anxieties once safety and sensory regulation are secured.',
            adolescent:
              'Ages 12–17: Protect developmental autonomy fiercely. When parents push therapy goals ("make him care about grades"), frame your role transparently: "I’m not here to be your parents’ remote control. We’ll look at what *you* actually want your life to feel like at 18, and test what moves you there."',
            young_adult:
              'Ages 18–26: Emerging adults frequently suffer from "borrowed values" (introjected family, cultural, or perfectionistic pliance). Use values-tracking probes: "If nobody in your family or on social media ever knew what you chose, what direction would still feel quietly worth the effort?"',
          },
          evidenceCitation:
            'Hayes & Ciarrochi (2015); Coyne, McHugh, & Martinez (2011); Pahnke et al. (2014, 2023) Neurodiversity-adapted ACT for autistic youth; Twohig & Levin (2017); APA Guidelines for Psychological Practice with Children and Adolescents.',
          clinicalPearl:
            'Functional contextualism asks: Can we workably change the external context? If yes (bullying, sensory pain, unsafe dynamics), change the environment. Acceptance is exclusively for the inner pain that shows up while you build a life worth living.',
        },
        {
          id: 'act-3-ex-2',
          type: 'differential',
          ageBand: 'adolescent',
          vignetteTitle: 'Cafeteria Shutdown: Sensory Overload vs. Social Anxiety Avoidance',
          presentation:
            'Eli, a 12-year-old autistic and ADHD sixth grader, bolts from the school cafeteria three times a week, covering his ears and weeping in the counselor’s office. His previous therapist framed this as "experiential avoidance of cafeteria noise and social judgment" and instituted graded exposure without headphones. Over four weeks, Eli’s meltdowns worsened, he stopped eating lunch entirely, and began having headaches and morning vomiting.',
          keySignals: [
            'Covers ears, reports physical pain from overlapping clatter and fluorescent buzz',
            'Happily eats and chats with two peers in a quiet courtyard or library nook',
            'Graded unaccommodated exposure produced worsening physiological exhaustion and meal skipping',
            'No catastrophic social predictions ("they’ll laugh at me")—reports "my brain feels like static and glass"',
          ],
          prompt:
            'What is the most clinically accurate formulation and ACT-consistent course correction?',
          options: [
            {
              id: 'a',
              label:
                'Refractory experiential avoidance; slow down the cafeteria exposure hierarchy to 2-minute increments while reinforcing Noticer acceptance of the clatter',
              sublabel: 'Iatrogenic toxic acceptance',
              isCorrect: false,
              rationale:
                'Treating autistic sensory pain as an anxiety hierarchy causes chronic autonomic dysregulation, masking fatigue, and secondary meal restriction. Sensory pain does not habituate like conditioned fear.',
            },
            {
              id: 'b',
              label:
                'Hidden social anxiety masked by sensory complaints; add cognitive defusion targeting peer-rejection thoughts before returning to the cafeteria',
              sublabel: 'Dismissing sensory data',
              isCorrect: false,
              rationale:
                'Eli explicitly engages happily with peers in quiet environments and denies social threat thoughts. Overriding a neurodivergent youth’s accurate interoceptive reporting undermines trust and self-tracking.',
            },
            {
              id: 'c',
              label:
                'Genuine neurodivergent sensory pain misformulated as experiential avoidance; immediately advocate for sensory accommodations (noise-reducing headphones, quiet lunch option with chosen peers) and focus ACT work on self-advocacy and energy pacing',
              sublabel: 'Neurodiversity-affirming functional formulation',
              isCorrect: true,
              rationale:
                'Correct. Eli’s distress is driven by auditory/sensory neurobiological overload ("static and glass"), not social-evaluative fear—evidenced by his relaxed peer engagement in quiet spaces and physiological deterioration under forced exposure. Functional contextualism prioritizes environmental modification here, using ACT to support values-based self-advocacy and safe nourishment (protecting against emerging meal avoidance).',
            },
            {
              id: 'd',
              label:
                'School-refusal pliance; have parents remove electronics at home whenever Eli leaves the cafeteria',
              sublabel: 'Punitive contingency',
              isCorrect: false,
              rationale:
                'Applying punitive consequences to neurological overload intensifies trauma around school and fails to address the actual environmental antecedent.',
            },
          ],
          takeaway:
            'Always differentiate neurological sensory pain from conditioned anxiety avoidance. In neurodivergent youth, environmental accommodation is not "avoidance collusion"—it is the foundation that makes valued social connection possible.',
          reviewPrompt:
            'What clinical markers help differentiate autistic sensory overload from anxiety-driven experiential avoidance in a noisy school setting?',
          reviewAnswer:
            'Presence of somatic/sensory pain cues without catastrophic social predictions, intact valued peer engagement in lower-sensory settings, and physiological deterioration (burnout/exhaustion) rather than inhibitory learning during unaccommodated exposure.',
        },
        {
          id: 'act-3-ex-3',
          type: 'dialogue',
          ageBand: 'adolescent',
          clientLabel: 'Marcus, 16 — Mandated to therapy after cannabis suspension and truancy',
          sessionContext:
            'Session 1. Marcus’s parents made returning his car keys contingent on attending 8 sessions. He slumps in the chair checking his phone.',
          clientQuote:
            '"Just so we don’t waste time: I’m only sitting here so they give my car keys back. I’m not quitting weed, and you can’t make me care about college applications."',
          prompt:
            'Which therapist opening best avoids triggering counter-pliance while opening a genuine ACT/DNA-V entry point?',
          options: [
            {
              id: 'a',
              label:
                '"I hear you’re frustrated, Marcus, but heavy cannabis use at 16 actually impairs prefrontal cortex development and memory—let’s look at the research together so you can make an informed choice."',
              sublabel: 'Righting reflex / psychoeducational lecture',
              isCorrect: false,
              rationale:
                'Deploying neurobiology lectures in minute two triggers the classic righting reflex, cements the therapist as another parental proxy, and locks Marcus into rigid counter-pliance.',
            },
            {
              id: 'b',
              label:
                '"Even though you’re mad at your parents, deep down I bet you have big values around your future. Let’s do a Values Card Sort so we can uncover them."',
              sublabel: 'Premature values imposition',
              isCorrect: false,
              rationale:
                'Forcing a structured values card sort onto a mandated teen who just declared non-consent feels patronizing and generates performative pliance or shutdown.',
            },
            {
              id: 'c',
              label:
                '"Honestly, your parents are way too strict taking your keys over weed. We can just chill and talk about music for eight weeks until they give them back."',
              sublabel: 'Boundary-blurring collusion',
              isCorrect: false,
              rationale:
                'Vilifying parents and abandoning therapeutic purpose models avoidance and erodes systemic trust. Joining autonomy never requires colluding against caregivers or surrendering clinical integrity.',
            },
            {
              id: 'd',
              label:
                '"I appreciate you being straight with me—getting your keys back and getting adults off your back is a totally real reason to be in this chair. I have zero interest in lecturing you about weed or college. Since you’re stuck in this room for 45 minutes anyway, want to test whether we can make this hour actually useful for *your* freedom?"',
              sublabel: 'Autonomy-respecting Discoverer join',
              isCorrect: true,
              rationale:
                'Correct. By immediately neutralizing the authority-pliance frame ("zero interest in lecturing"), validating his real-world goal (autonomy/keys), and inviting collaborative curiosity ("test whether we can make this useful for your freedom"), the clinician disarms counter-pliance and activates his Discoverer.',
            },
          ],
          takeaway:
            'With mandated teens, drop the tug-of-war rope immediately. Freedom, autonomy, and getting adults off their back are legitimate starting tracks that naturally lead toward authentic values and workability.',
          reviewPrompt:
            'How does an ACT clinician prevent counter-pliance in the first five minutes with a mandated adolescent?',
          reviewAnswer:
            'Explicitly step out of the parental-proxy role, validate the teen’s real immediate goal (e.g., regaining autonomy), and invite a low-stakes experiment in making the session useful to the teen’s own life.',
        },
        {
          id: 'act-3-ex-4',
          type: 'spotter',
          ageBand: 'adolescent',
          title: 'Spotting "Toxic Acceptance" in Active Peer Bullying',
          context:
            'Amina (13) discloses that two older students have been cornering her by her locker, pulling at her hijab, and posting edited photos of her in a school group chat.',
          instruction:
            'Identify the segment displaying dangerous "toxic acceptance."',
          segments: [
            {
              id: 's1',
              speaker: 'Client',
              text: '"I dread walking down the B-wing hallway. Yesterday they grabbed my scarf again and told me I don’t belong here. My stomach twists all night thinking I’m not safe at school."',
              isError: false,
              explanation:
                'Amina is reporting active identity-based harassment and physical boundary violation—an objective environmental safety threat.',
            },
            {
              id: 's2',
              speaker: 'Therapist',
              text: '"Amina, thank you for telling me. What they are doing is harassment and completely unacceptable—you deserve to be physically and emotionally safe at school."',
              isError: false,
              explanation:
                'Essential, unambiguous validation and naming of external harm.',
            },
            {
              id: 's3',
              speaker: 'Therapist',
              text: '"At the same time, since we can’t control other kids, let’s practice thanking your mind for the thought ‘I’m not safe at school’ and making room for the fear so you can walk down B-wing without letting them bother you."',
              isError: true,
              explanation:
                'Error: Classic "toxic acceptance." Applying cognitive defusion to an accurate safety appraisal ("I’m not safe") while instructing a 13-year-old to walk back into ongoing physical/identity harassment misuses ACT to normalize abuse. Functional contextualism requires immediate external safety planning, caregiver involvement, and school administrative intervention.',
            },
            {
              id: 's4',
              speaker: 'Note',
              text: 'Following session, clinician coordinates with Amina and her parents on a concrete safety plan, documentation of cyberbullying, and formal school Title VI / anti-bullying escalation.',
              isError: false,
              explanation:
                'Appropriate systems-level committed action addressing the real external contingency.',
            },
          ],
          correction:
            'Replace Segment 3 with: "Your alarm system isn’t malfunctioning—it’s reading a real threat. We are NOT going to ask you to ‘accept’ being targeted. First, let’s build a concrete plan with your parents and the school to protect your safety and hold them accountable; and alongside that action, I’ll stay right with you in the anger and fear this has caused."',
          reviewPrompt:
            'Why is cognitive defusion ("thank your mind for the thought ‘I’m not safe’") contraindicated when a youth reports active bullying or abuse?',
          reviewAnswer:
            'Because the verbal appraisal accurately tracks an objective external danger; defusing from real threat gaslights the client, delays protective environmental action, and exemplifies toxic acceptance.',
        },
        {
          id: 'act-3-ex-5',
          type: 'match',
          ageBand: 'young_adult',
          title: 'Untangling Authentic Values from Pliance & Dead-Person’s Goals',
          instruction:
            'Match each young-adult client statement (ages 19–24) to its functional category in ACT.',
          pairs: [
            {
              id: 'v1',
              cue: '"My biggest value is getting into a top-10 medical school so my parents feel their sacrifices were finally worth it."',
              target: 'Pliance / Borrowed Goal — outcome-focused rule driven primarily by socially mediated approval rather than intrinsic vitality',
            },
            {
              id: 'v2',
              cue: '"I honestly just want to stop feeling lonely, stop overthinking texts, and never have another panic attack."',
              target: 'Dead-Person’s Goal — negatively defined absence of private events (emotional control agenda, not a living direction)',
            },
            {
              id: 'v3',
              cue: '"I’m refusing to apply to any corporate jobs mostly because my dad thinks finance is the only respectable career."',
              target: 'Counter-Pliance — career avoidance still functionally organized around reacting against a parental rule',
            },
            {
              id: 'v4',
              cue: '"Even when I’m intimidated in clinic, I feel most alive when I slow down and make scared patients feel genuinely seen."',
              target: 'Authentic Value (Motivative Augmenting) — ongoing, freely chosen quality of action that sustains effort amid discomfort',
            },
          ],
          rationale:
            'In young adulthood, clients frequently present goals, pliance, or counter-pliance dressed in values language. Testing whether a stated direction survives the "invisible choice" test (would you still walk this way if no one applauded or disapproved?) and the "dead-person’s test" (is it an active verb rather than the absence of pain?) rapidly clarifies genuine values.',
          reviewPrompt:
            'What is Lindsley’s "dead-person’s test" as applied to ACT goal-setting and values work?',
          reviewAnswer:
            'If a dead person can achieve the stated goal better than a living person (e.g., "not feeling anxious," "never getting angry"), it is an experiential control goal rather than a workable, living valued direction.',
        },
        {
          id: 'act-3-ex-6',
          type: 'sequence',
          ageBand: 'adolescent',
          title: 'Systemic Alignment: Untangling Parent Goals from Teen Values',
          scenario:
            'Hannah (15) loves sketching and community animal rescue, while her anxious parents insist she quit volunteering to take SAT prep and raise her B+ in Honors Physics to an A.',
          instruction:
            'Order the 5 steps to navigate parent-teen values divergence without alienating caregivers or colluding with pliance.',
          orderedSteps: [
            {
              id: 'st1',
              text: 'Validate the parents’ underlying protective value beneath their rigid rule ("Underneath the push for SAT prep, I hear how fiercely you love Hannah and want her to have financial security and choices.").',
              hint: 'Connect with caregivers’ values before loosening their rigid topography.',
            },
            {
              id: 'st2',
              text: 'Conduct a non-blaming functional check on how parental pressure is landing ("When the rule ‘quit volunteering until Physics is an A’ gets enforced, what happens to Hannah’s actual motivation and your evening relationship?").',
              hint: 'Use workability rather than criticizing parenting style.',
            },
            {
              id: 'st3',
              text: 'Meet individually with Hannah to clarify her own authentic values versus counter-pliance ("Setting aside what your parents want—and setting aside wanting to prove them wrong—what matters to *you* about learning, art, and caring for animals?").',
              hint: 'Separate genuine teen values from rebellion.',
            },
            {
              id: 'st4',
              text: 'Identify shared values overlap in a conjoint session (e.g., both parents and Hannah value competence, reliability, and building a meaningful future, even if their strategies differ).',
              hint: 'Shift the family from battling over topography to shared direction.',
            },
            {
              id: 'st5',
              text: 'Co-construct a time-limited behavioral experiment (Discoverer contract) testing balanced scaffolding—retaining animal-rescue volunteering alongside a realistic, teen-owned study rhythm—and review empirical data in 3 weeks.',
              hint: 'Replace rigid pliance rules with collaborative tracking.',
            },
          ],
          rationale:
            'Adolescent ACT fails when clinicians side rigidly with the teen against parents (triggering premature termination) or act as agents of parental pliance (triggering teen disengagement). Translating parental control demands back into underlying parental values creates systemic psychological flexibility.',
          reviewPrompt:
            'Why should an ACT clinician identify the parents’ underlying value before questioning a rigid academic rule they impose on their teen?',
          reviewAnswer:
            'Validating the protective value (e.g., wanting the teen to thrive and be secure) reduces caregiver defensiveness and allows the family to evaluate whether their current rule is actually workable toward that shared value.',
        },
      ],
    },

    // =========================================================================
    // UNIT 4: EXPERT SYNTHESIS
    // =========================================================================
    {
      id: 'act-4',
      trackId: 'act',
      unitNumber: 4,
      title: 'Process-Based Synthesis & ACT + Exposure',
      subtitle:
        'Integrating ACT willingness with inhibitory-learning exposure, managing covert safety behaviors, and repairing ruptures under acute distress',
      estimatedMinutes: 16,
      xpReward: 200,
      ageBands: ['child', 'adolescent', 'young_adult'],
      masteryLevel: 'Expert Synthesis',
      exercises: [
        {
          id: 'act-4-ex-1',
          type: 'concept',
          title: 'Synergizing ACT Willingness with Inhibitory-Learning Exposure (PBT)',
          eyebrow: 'Craske Inhibitory Learning × Process-Based ACT',
          coreMechanism:
            'Traditional habituation-based exposure ("stay until SUDS drops 50%") inadvertently reinforces the experiential-avoidance premise that anxiety must decrease for an experience to be safe or successful. Modern inhibitory learning theory (Craske et al., 2014, 2022) pairs seamlessly with ACT (Arch & Craske, 2008; Twohig et al., 2018): exposure works not by erasing original fear memories, but by building new, maximally salient inhibitory associations ("I felt peak panic AND stayed intact/lived my values") through expectancy violation, safety-behavior removal, contextual variability, and affect labeling.',
          clinicalBullets: [
            'Values-anchored willingness > SUDS habituation: Replace "Let’s wait until your fear drops from an 8 to a 3" with "How willing are you to carry an 8/10 fear for 10 minutes to test what actually happens and move toward what matters?" Track *willingness* and *expectancy violation* rather than mere distress decay.',
            'Maximizing expectancy violation: Before every exposure, elicit the client’s explicit, falsifiable Advisor prediction ("If my voice shakes during the presentation, everyone will stare in disgust and I’ll black out within 60 seconds"). Afterward, consolidate the mismatch through Discoverer tracking—never through therapist reassurance.',
            'Affect labeling (Noticer) over cognitive reappraisal mid-trial: Naming raw somatic/affective states ("tight chest, heat in my cheeks, urge to bolt") engages ventrolateral prefrontal inhibitory pathways without serving as cognitive reassurance or safety-checking (Kircanski, Lieberman, & Craske, 2012).',
            'Therapist psychological flexibility during rupture & acute distress: When a client panics or attacks the therapist mid-exposure, clinician fusion ("I pushed too hard; I’m harming them") drives premature rescue or defensive rigidity. Modeling open, non-defensive Self-as-Context contact and transparent values-aligned repair is itself a potent live exposure to relational safety.',
          ],
          developmental: {
            child:
              'Ages 6–11: Frame exposures as "Worry-Buster Experiments" or "Brave Scientist Missions." Ask the child to predict what the Worry Boss says will happen ("I’ll throw up if I touch the doorknob"), run the test with zero reassurance rituals, and record the real Discoverer outcome.',
            adolescent:
              'Ages 12–17: Invite teens to co-design variable, real-world exposures tied directly to autonomy and peer/identity values (e.g., ordering food while letting hands shake, running an interoceptive sprint before class). Explicitly distinguish *consenting to discomfort* from *being forced*.',
            young_adult:
              'Ages 18–26: Integrate deepened extinction (combining interoceptive cues like caffeine/hyperventilation with situational cues like seminar participation) and explicit relapse-prevention framing—preparing for spontaneous recovery and renewal in novel life transitions as normal learning cues, not treatment failure.',
          },
          evidenceCitation:
            'Craske et al. (2014, 2022) Inhibitory Learning Approach to Exposure; Arch & Craske (2008); Twohig et al. (2018) ACT + ERP; Hofmann & Hayes (2019) Process-Based Therapy; Kircanski et al. (2012).',
          clinicalPearl:
            'If a client finishes an exposure with SUDS still at 7/10—yet stayed without safety behaviors, violated their catastrophic expectancy, and acted in line with their values—that trial is a gold-standard clinical win.',
        },
        {
          id: 'act-4-ex-2',
          type: 'differential',
          ageBand: 'young_adult',
          vignetteTitle: 'High End-of-Trial SUDS: Failure or Gold-Standard Inhibitory Learning?',
          presentation:
            'Sienna (23, graduate student with panic disorder and agoraphobia) completes a 15-minute solo exposure riding a crowded subway line without her water bottle, rescue benzodiazepine, or texting her partner. Her pre-trial prediction was: "If I get trapped between stations with a racing heart, I will lose my mind and have to pull the emergency brake." Upon exiting, she reports SUDS started at 8/10, peaked at 9/10, and stayed at 7/10 the entire ride. She looks worried and asks, "Since my panic never really came down, does that mean the exposure didn’t work?"',
          keySignals: [
            'Peak SUDS 9/10, end-of-trial SUDS 7/10 (minimal within-session habituation)',
            'Zero safety behaviors used (no rescue med, water ritual, or reassurance texting)',
            'Explicit catastrophic expectancy ("lose my mind / pull emergency brake") 100% violated',
            'Client holds an implicit habituation rule ("if anxiety didn’t drop, it failed")',
          ],
          prompt:
            'Based on ACT-informed inhibitory learning theory, how should you evaluate and consolidate this trial?',
          options: [
            {
              id: 'a',
              label:
                'Partial failure; extend the next subway ride to 45 minutes so she achieves at least a 50% within-session SUDS drop before exiting',
              sublabel: 'Habituation-model fixation',
              isCorrect: false,
              rationale:
                'Craske et al. (2014) demonstrated that within-session habituation does not reliably predict long-term outcome—and insisting on SUDS reduction reinforces the exact experiential-avoidance rule ("I must feel calm to be okay") that maintains panic disorder.',
            },
            {
              id: 'b',
              label:
                'High-value inhibitory-learning success; celebrate her willingness without safety behaviors, highlight the direct expectancy violation ("9/10 panic occurred AND you stayed fully intact without pulling the brake"), and frame sustained 7/10 arousal as proof she can live her life even when anxiety refuses to cooperate',
              sublabel: 'ACT + Inhibitory Learning consolidation',
              isCorrect: true,
              rationale:
                'Correct. High distress tolerance coupled with total expectancy violation and zero safety behaviors yields powerful inhibitory learning ("panic is loud and miserable, AND I am fully capable of riding to my destination"). Consolidating this explicitly dismantles the control agenda.',
            },
            {
              id: 'c',
              label:
                'Too intense for her current window of tolerance; step back down the hierarchy and re-introduce her partner riding one car behind her as a transitional support',
              sublabel: 'Unnecessary retreat / safety reintroduction',
              isCorrect: false,
              rationale:
                'Sienna successfully completed the trial safely and voluntarily. Stepping backward or adding a safety signal (partner nearby) degrades expectancy violation and communicates that 9/10 panic is genuinely dangerous.',
            },
            {
              id: 'd',
              label:
                'Reassure her that because she survived today, her heart rate will definitely stay lower on tomorrow’s subway ride',
              sublabel: 'Inadvertent reassurance trap',
              isCorrect: false,
              rationale:
                'Promising lower anxiety tomorrow reinstates emotional control as the metric of success and sets up a demoralizing setback if normal spontaneous recovery occurs.',
            },
          ],
          takeaway:
            'Within-session SUDS reduction is neither necessary nor sufficient for durable recovery. In ACT + inhibitory learning, the true markers of success are willingness, expectancy violation, and elimination of safety behaviors.',
          reviewPrompt:
            'Why is an exposure trial where SUDS stays at 7/10 often *more* valuable in ACT-informed inhibitory learning than one where SUDS drops to 2/10?',
          reviewAnswer:
            'Because it proves directly that the client can violate catastrophic predictions and execute valued action *while* anxiety remains high, breaking the conditional rule that distress must subside before living.',
        },
        {
          id: 'act-4-ex-3',
          type: 'dialogue',
          ageBand: 'young_adult',
          clientLabel: 'Jordan, 19 — College sophomore with severe social anxiety mid-exposure',
          sessionContext:
            'Session 7. Five minutes into an in-vivo coffee-shop exposure (asking a barista an intentionally awkward question without rehearsing), Jordan walks abruptly back to the table, flushed and tearful.',
          clientQuote:
            '"Stop! Just stop looking at your clipboard. You don’t actually care that I’m humiliating myself—you’re just checking boxes from some manual while I feel like I’m dying out here."',
          prompt:
            'Which response demonstrates master-level therapist psychological flexibility, genuine rupture repair, and non-avoidant grounding?',
          options: [
            {
              id: 'a',
              label:
                '"Notice that your Advisor is giving you the thought that I don’t care so you can escape the coffee shop—can you defuse from that thought and go ask the barista one more question?"',
              sublabel: 'Weaponized ACT / clinical gaslighting',
              isCorrect: false,
              rationale:
                'Pathologizing legitimate relational feedback as "Advisor avoidance" destroys alliance, models therapist experiential avoidance of criticism, and turns ACT into a coercive weapon.',
            },
            {
              id: 'b',
              label:
                '"I’m so sorry—exposure was clearly too harsh for you. Let’s walk back to the office right now and we don’t have to do any more public exercises."',
              sublabel: 'Therapist fusion & premature rescue',
              isCorrect: false,
              rationale:
                'Driven by the therapist’s own fused guilt ("I harmed my client"), abruptly abandoning exposure altogether reinforces escape under acute distress and deprives Jordan of collaborative agency.',
            },
            {
              id: 'c',
              label:
                '"Jordan, I’m setting the clipboard down right now. Thank you for telling me straight—that landed hard, and I’m genuinely sorry I made you feel like a protocol instead of a human being. Let’s pause the task completely for a minute. You’re in real pain right now, and I care way more about us being real together than checking any box."',
              sublabel: 'Flexible, non-defensive rupture repair',
              isCorrect: true,
              rationale:
                'Correct. The clinician models open Self-as-Context awareness, drops defensive posture (puts the clipboard down physically), validates the relational impact without abandoning therapeutic steadiness, and prioritizes alliance repair. Importantly, pausing briefly to repair a genuine relational rupture is NOT avoidance collusion—it restores collaborative consent before deciding next steps together.',
            },
            {
              id: 'd',
              label:
                '"I actually do care very much, Jordan—the only reason I had the clipboard is to record your expectancy ratings like we agreed to in Session 5."',
              sublabel: 'Defensive justification',
              isCorrect: false,
              rationale:
                'Arguing intent ("I actually do care") and citing Session 5 consent invalidates Jordan’s live interpersonal experience in the moment and escalates relational distance.',
            },
          ],
          takeaway:
            'Never weaponize defusion to dismiss client feedback during a rupture. Putting down the protocol, owning your impact openly, and repairing in real time models the exact psychological flexibility you are teaching.',
          reviewPrompt:
            'What are the two opposite clinician-fusion traps when a client expresses anger during an exposure trial?',
          reviewAnswer:
            'Defensive rigidity/weaponized ACT (dismissing the client’s anger as "avoidance") and guilt-driven rescue (abruptly abandoning exposure altogether to soothe the clinician’s own discomfort).',
        },
        {
          id: 'act-4-ex-4',
          type: 'spotter',
          ageBand: 'adolescent',
          title: 'Spotting a Covert Safety Behavior Engineered Mid-Exposure',
          context:
            'Talia (16) has emetophobia and panic in crowded grocery stores. During Session 8, you are standing outside a busy market preparing for a 10-minute aisle walk.',
          instruction:
            'Identify the single segment where the therapist inadvertently undermines inhibitory learning with a covert safety strategy.',
          segments: [
            {
              id: 's1',
              speaker: 'Client',
              text: '"My throat already feels tight and queasy just looking at the automatic doors. My brain is screaming that if I go past the produce aisle, I’ll throw up in front of everyone."',
              isError: false,
              explanation:
                'Clear elicitation of somatic sensations and an explicit, falsifiable catastrophic expectancy.',
            },
            {
              id: 's2',
              speaker: 'Therapist',
              text: '"Awesome clarity—let’s write that prediction down: ‘queasy throat in produce = throwing up in public.’ And remember why we’re here: being able to grab groceries with your friends instead of staying trapped at home."',
              isError: false,
              explanation:
                'Textbook integration of Craske expectancy elicitation and ACT values anchoring.',
            },
            {
              id: 's3',
              speaker: 'Client',
              text: '"My nausea is already at a 6 out of 10 right here on the sidewalk. Should I calm my stomach down first before we cross the doors?"',
              isError: false,
              explanation:
                'Expected client pull for a pre-entry reassurance/safety threshold.',
            },
            {
              id: 's4',
              speaker: 'Therapist',
              text: '"Yes—let’s do three slow Noticer breaths and check your throat until the nausea drops from a 6 down to a 3; once it settles to a 3, we’ll walk in."',
              isError: true,
              explanation:
                'Error: Turning the Noticer into a pre-entry symptom-reduction threshold ("drops from a 6 to a 3") creates a covert safety ritual and teaches conditional safety ("I can only enter spaces once nausea subsides"). In inhibitory learning, entering *with* the 6/10 queasiness maximizes expectancy violation.',
            },
          ],
          correction:
            'Replace Segment 4 with: "Notice that 6/10 queasy throat right now—label it out loud as raw body noise, not a green-light/red-light meter. Are you willing to carry that exact 6/10 queasiness right through the automatic doors to test what actually happens?"',
          reviewPrompt:
            'Why does waiting for anxiety or nausea to drop to a lower number before entering an exposure undermine inhibitory learning?',
          reviewAnswer:
            'It establishes a conditional safety rule ("I am only safe when arousal is low") and prevents the client from learning that catastrophic outcomes do not occur even at elevated baseline distress.',
        },
        {
          id: 'act-4-ex-5',
          type: 'sequence',
          ageBand: 'adolescent',
          title: 'Designing & Running an ACT + Inhibitory Learning Exposure Trial',
          scenario:
            'Mateo (17) avoids driving on highway merges after a minor panic episode three months ago, shrinking his ability to attend evening robotics competitions.',
          instruction:
            'Arrange the 5 steps of a gold-standard ACT-informed inhibitory-learning exposure trial in optimal execution order.',
          orderedSteps: [
            {
              id: 'st1',
              text: 'Anchor the trial in personally chosen values ("Why is getting back on Route 9 worth carrying discomfort today? Who do you get to be when you show up for your team?").',
              hint: 'Establish motivative augmenting before approaching threat.',
            },
            {
              id: 'st2',
              text: 'Elicit a specific, falsifiable catastrophic expectancy and baseline confidence rating ("What exact disaster does your Advisor predict on the on-ramp, and how sure does it feel, 0–100%?").',
              hint: 'Inhibitory learning requires a clear prediction to violate.',
            },
            {
              id: 'st3',
              text: 'Identify and strip subtle safety behaviors (no white-knuckle tapping ritual, no cold water splash, no therapist verbal reassurance) and obtain explicit willingness consent.',
              hint: 'Safety behaviors steal credit from the client’s learning.',
            },
            {
              id: 'st4',
              text: 'Execute the exposure while prompting brief, non-avoidant affect labeling ("Name the raw sensations—sweaty palms, tight shoulders, loud Advisor—without trying to lower them").',
              hint: 'Maximize salience of the mismatch without covert soothing.',
            },
            {
              id: 'st5',
              text: 'Consolidate inhibitory learning post-trial via Discoverer tracking ("Compare what your Advisor predicted with what actually happened—what did your brain just learn about driving with adrenaline?").',
              hint: 'Explicit retrieval strengthens the new inhibitory memory trace.',
            },
          ],
          rationale:
            'This five-phase sequence fuses ACT’s motivative augmenting and willingness with Craske’s expectancy-violation architecture. Post-trial consolidation is frequently rushed in busy clinics, yet explicit verbal retrieval of the prediction-vs.-outcome mismatch is critical for durable inhibitory memory consolidation.',
          reviewPrompt:
            'Why is post-trial verbal consolidation ("compare prediction vs. actual outcome") essential in inhibitory-learning exposure?',
          reviewAnswer:
            'Explicitly retrieving and articulating the mismatch between catastrophic expectancy and actual reality strengthens the new inhibitory memory trace so it competes more effectively against the original fear memory in future contexts.',
        },
        {
          id: 'act-4-ex-6',
          type: 'match',
          ageBand: 'young_adult',
          title: 'Process-Based Pivots Across Acute Stuck Points',
          instruction:
            'Match each acute clinical stuck point in young-adult therapy to the highest-leverage Process-Based ACT / Inhibitory Learning pivot.',
          pairs: [
            {
              id: 'pb1',
              cue: 'Client completes exposure cleanly in your office but relapses into panic at a loud university party two weeks later.',
              target: 'Context variability & renewal framing — explain context-dependent fear renewal and practice exposures across varied environments/internal states',
            },
            {
              id: 'pb2',
              cue: 'Client intellectualizes ACT concepts effortlessly ("Yes, I notice I’m fused with perfectionism") while emotionally detached and unchanged.',
              target: 'Drop verbal abstraction into embodied Noticer & live Discoverer action — bypass Advisor meta-commentary with real-time behavioral contact',
            },
            {
              id: 'pb3',
              cue: 'Client says "I did everything right for a month, so feeling anxious again today proves I’m back at square one."',
              target: 'Defuse from "linear recovery" rule & normalize spontaneous recovery — treat returning arousal as a fresh gym rep for willingness',
            },
            {
              id: 'pb4',
              cue: 'Client tolerates somatic panic during exposure only by silently reciting a mental checklist to prove they aren’t having a stroke.',
              target: 'Expose and drop covert cognitive safety ritual — run a deepened trial deliberately withholding mental checking to allow true expectancy violation',
            },
          ],
          rationale:
            'Process-Based Therapy (Hofmann & Hayes, 2019) requires matching each specific maintaining mechanism to a targeted intervention rather than delivering a fixed manual. Recognizing fear renewal, intellectualized pseudo-defusion, spontaneous recovery fusion, and covert cognitive safety behaviors separates competent protocol delivery from master clinical execution.',
          reviewPrompt:
            'How does an ACT + Inhibitory Learning clinician address a young adult who intellectualizes defusion ("I notice I’m fused") without behavioral change?',
          reviewAnswer:
            'Stop feeding Advisor-level conceptual discussion and pivot directly into embodied somatic Noticer awareness paired with an immediate, live Discoverer behavioral step.',
        },
      ],
    },
  ],

  // ===========================================================================
  // 4-STAGE BRANCHING CASE SIMULATION: MAYA (16, VARSITY DISTANCE RUNNER)
  // ===========================================================================
  caseSimulation: {
    id: 'case-act-1',
    trackId: 'act',
    title: 'The Starting Line: Panic, Perfectionism & School Avoidance',
    clientProfile:
      'Maya, 16 (11th grade) — Varsity 3200m distance runner, 4.0 GPA, referred by her pediatrician after three acute panic episodes at track meets and escalating school avoidance.',
    ageBand: 'adolescent',
    setting: 'Outpatient pediatric/adolescent specialty clinic (integrated caregiver & individual sessions)',
    presentingProblem:
      'Following a sudden panic attack on the starting line of a major invitational meet two months ago, Maya developed intense interoceptive fear ("If I feel anxious at the starting line, my body is broken"), missed 9 school days this month, visits the school nurse during 3rd-period honors chemistry, and has begun skipping hard track workouts.',
    modalitiesIntegrated: [
      'ACT & RFT Functional Analysis',
      'Youth DNA-V (Hayes & Ciarrochi)',
      'ACT + Inhibitory Learning Exposure (Craske)',
      'Systemic Caregiver Alignment',
    ],
    difficulty: 'Master Clinician',
    xpReward: 250,
    stages: [
      // -----------------------------------------------------------------------
      // STAGE 1
      // -----------------------------------------------------------------------
      {
        id: 'case-act-1-s1',
        stageLabel: 'Session 1 — Assessment & The Control Agenda',
        narrative:
          'Maya sits at the edge of the couch in her varsity warm-up jacket, leg bouncing rapidly. Her father—a former collegiate runner who is clearly worried and deeply proud of her—joins for the first 15 minutes and says, "Her cardiologist cleared her completely. We just need solid mental toughness drills to shut down the adrenaline spike before Regionals in six weeks." Once alone, Maya exhales tightly and says, "Everyone thinks I’m just nervous. They don’t get it. Last time my chest locked up at the starting line, my legs turned to concrete. If I feel anxious at the starting line, my body is broken—I have to feel 100% calm and locked in before the gun goes off, or I’ll collapse in front of the whole stadium."',
        clinicalData: [
          'Medical clearance: Normal ECG, ferritin, thyroid panel, and pulmonary function; pediatrician confirmed panic attacks',
          'School attendance: 9 full days missed in past 30 days; 6 nurse-office exits during 3rd-period AP Chemistry',
          'Core fused rule: "Anxious at the starting line = broken body / imminent public collapse"',
          'Safety/avoidance behaviors: Constant Garmin heart-rate checks, skipping interval workouts, asking coach to pull her from relays',
        ],
        decisionPrompt:
          'How do you open the therapeutic contract with Maya in Session 1 without colluding with her father’s "mental toughness/control" agenda or invalidating her terror?',
        options: [
          {
            id: 's1-opt1',
            approachTag: 'Psychoeducation & Reassurance',
            therapistAction:
              'Review her normal cardiology results in detail, explain the sympathetic fight-or-flight cascade on a whiteboard, and reassure her that panic attacks physically cannot cause a healthy 16-year-old runner to collapse, then teach diaphragmatic breathing to keep her pulse under 90 before races.',
            quality: 'partial',
            allianceDelta: 1,
            skillDelta: 0,
            clientResponse:
              'Maya nods politely and takes neat notes. "Okay, that makes sense scientifically. So if I practice the breathing every night, my heart rate should stay under 90 at Regionals, right?"',
            supervisorNote:
              'Plausible clinical trap. While neurobiological psychoeducation lowers immediate distress, pairing reassurance with a target pulse (<90 bpm) reinforces the exact emotional-control rule ("I must regulate arousal down before racing") that will blow up the moment race-day adrenaline spikes.',
          },
          {
            id: 's1-opt2',
            approachTag: 'Functional Workability & DNA-V Framing',
            therapistAction:
              'Validate how terrifying it feels when a body you rely on as an athlete suddenly feels hijacked; gently expose the trap in the "100% calm before the gun" rule ("Your brain—your Advisor—has turned normal pre-race adrenaline into a ‘broken-body’ verdict, and checking your Garmin or staying home buys ten minutes of relief while shrinking your whole season"). Propose testing whether she can run *with* adrenaline rather than waiting to eliminate it.',
            quality: 'optimal',
            allianceDelta: 2,
            skillDelta: 2,
            clientResponse:
              'Maya pauses, looking down at her Garmin watch. "Wait... I do check my pulse like forty times before warm-ups. And the more I check it, the higher it jumps. I thought if I couldn’t get it below 85, I wasn’t fit to race. Nobody’s ever told me I don’t have to feel calm to start."',
            supervisorNote:
              'Masterful Session 1 pivot. You sidestepped both parental pliance ("mental toughness drills to erase adrenaline") and cognitive disputation ("your ECG is normal, so you’re not broken"), immediately naming the functional loop (Garmin checking → hypervigilance → escalating arousal → avoidance) and introducing willingness around athletic identity.',
          },
          {
            id: 's1-opt3',
            approachTag: 'Premature Metaphor & Parental Alignment',
            therapistAction:
              'Tell Maya that Regionals is her top goal and introduce the "Passengers on the Bus" metaphor right away, advising her and her father to commit to zero missed school days starting tomorrow.',
            quality: 'pitfall',
            allianceDelta: -2,
            skillDelta: 0,
            clientResponse:
              'Maya stiffens and pulls her sleeves over her hands. "Yeah, sure, I’ll try the bus thing. Whatever gets my dad to stop looking disappointed."',
            supervisorNote:
              'Iatrogenic misfire: Jumping straight to a canned metaphor and enforcing a parent-aligned attendance mandate before exploring Maya’s own values activates rigid pliance and leaves Maya feeling unheard.',
          },
        ],
      },

      // -----------------------------------------------------------------------
      // STAGE 2
      // -----------------------------------------------------------------------
      {
        id: 'case-act-1-s2',
        stageLabel: 'Session 3 — Creative Hopelessness & Advisor Hijack',
        narrative:
          'Maya arrives visibly defeated and irritated. Before a timed AP Chemistry quiz during 3rd period on Tuesday, her chest tightened and her watch hit 118 bpm. She tried forcing slow breathing and repeating "it’s just adrenaline" in her head for five minutes; when her hands kept shaking, she fled to the nurse’s office, had her mom pick her up, and skipped afternoon track practice. She drops her backpack onto the floor and says, "See? Even your ACT stuff failed. I tried noticing my heart and it just got louder. Clearly something is actually wrong with me—maybe I should just quit varsity and switch to online school so I stop embarrassing myself."',
        clinicalData: [
          'Missed 2 more school days after Tuesday’s chemistry quiz exit',
          'Used Noticer/breathing with covert goal: "make the 118 bpm drop before the quiz starts"',
          'Emerging globalized self-view fusion: "Something is actually wrong with me / broken athlete"',
          'Values conflict surfacing: Feels immense pressure to perform for her dad, unsure what *she* even loves about running anymore',
        ],
        decisionPrompt:
          'Maya is acutely demoralized and fused with "ACT failed / I’m broken." What is your sharpest micro-process move right now?',
        options: [
          {
            id: 's2-opt1',
            approachTag: 'Cognitive Challenging of Catastrophic Thoughts',
            therapistAction:
              'Walk Maya through a thought record challenging "something is wrong with me" and "quitting varsity is the only option," listing evidence of her past 4.0 grades and previous PRs to rebuild her confidence before returning to 3rd period.',
            quality: 'partial',
            allianceDelta: 0,
            skillDelta: 0,
            clientResponse:
              '"I know I *used* to run fast and get A’s, that’s what makes this worse—the old me could handle it, and the current me can’t."',
            supervisorNote:
              'Classic RFT trap with perfectionistic teens: citing past achievements fuels a comparative relational frame ("old unbroken Maya" vs. "current defective Maya"), intensifying shame and fusion rather than building psychological flexibility.',
          },
          {
            id: 's2-opt2',
            approachTag: 'Endorsing Avoidance as Self-Care',
            therapistAction:
              'Validate that varsity track and AP Chemistry are clearly overloading her nervous system right now, and suggest drafting a medical note recommending temporary homebound online instruction and a pause from track until her panic resolves.',
            quality: 'pitfall',
            allianceDelta: 1,
            skillDelta: 0,
            clientResponse:
              'Maya looks instantly relieved for ten seconds—then quiet. "I mean... I guess online school would stop the panic. I’d just miss the team, and I’d feel like I totally gave up."',
            supervisorNote:
              'Major iatrogenic pitfall. Unlike neurodivergent sensory overload (where environmental accommodation is warranted), Maya’s symptoms are driven by conditioned interoceptive panic and avoidance. Removing school and track provides instant negative reinforcement while entrenching agoraphobic avoidance and severing her from her core values.',
          },
          {
            id: 's2-opt3',
            approachTag: 'Live Functional Debrief + Non-Invalidating Creative Hopelessness',
            therapistAction:
              'Own the trap warmly without defending ACT ("Actually, I’m glad you brought Tuesday in—let’s check the tape like race film. When you were breathing and repeating ‘just adrenaline’ at 118 bpm, what was your secret scoreboard? Were you secretly trying to force the number down?"). Validate how exhausting that tug-of-war is, separate her *inner Noticer* from the *control rule*, and gently ask—if her dad and college recruiters disappeared tomorrow, what part of running or school still belongs to *Maya*?',
            quality: 'optimal',
            allianceDelta: 2,
            skillDelta: 2,
            clientResponse:
              'Maya’s shoulders drop slightly and she lets out a wry breath. "Okay... yeah. I was staring at my wrist the whole time begging it to drop below 100. And honestly? Sometimes I don’t even know if I want Regionals for me or just so I don’t let my dad down. What I actually miss is those early-morning long runs with my teammates where we’re laughing and my legs just feel strong."',
            supervisorNote:
              'Superb execution. Using her own athletic metaphor ("check the tape like race film") caught covert pseudo-acceptance without blaming her, and the invisible-choice probe ("if dad and recruiters disappeared") immediately untangled parental pliance from Maya’s authentic values: vitality, strength, and teammate connection.',
          },
        ],
      },

      // -----------------------------------------------------------------------
      // STAGE 3
      // -----------------------------------------------------------------------
      {
        id: 'case-act-1-s3',
        stageLabel: 'Session 6 — ACT + Inhibitory Learning Interoceptive Exposure',
        narrative:
          'Maya has resumed full school days using a collaborative no-nurse-escape plan and removed her Garmin watch during class. Today she is ready to target her core starting-line fear. You propose an in-session interoceptive exposure: taking off her smartwatch, running rapid stair sprints in the clinic stairwell for 90 seconds to drive her heart rate above 145 bpm, then standing motionless on a taped "starting line" in your office for 3 minutes while simulating race-starter commands—with zero breathing-control rituals. Standing at the top of the stairs, heart pounding audibly, Maya whispers, "Okay, my heart is hammering and my legs feel buzzy—my Advisor is screaming that if I stand still right now instead of sitting down, I’ll black out and hit the floor. Confidence in that prediction: 75%."',
        clinicalData: [
          'Explicit Advisor expectancy: "Standing on the starting line with pounding heart/buzzy legs = blacking out within 2 minutes (75% belief)"',
          'Values anchor identified in Session 4: "Showing up as a brave teammate who owns her own race—not waiting to feel fearless"',
          'Live somatic intensity: 8/10 arousal, flushed face, rapid breathing, strong urge to sit down and sip cold water',
        ],
        decisionPrompt:
          'Maya is at peak arousal on the taped starting line with a strong urge to sit down. How do you coach her through this live exposure trial to maximize ACT willingness and inhibitory learning?',
        options: [
          {
            id: 's3-opt1',
            approachTag: 'Inhibitory Learning + Live Noticer Affect Labeling',
            therapistAction:
              'Keep her standing on the taped line without her water bottle or reassurance. Coach crisp, non-avoidant Noticer affect labeling ("Call out the raw data like a sports announcer—pounding pulse, hot cheeks, buzzy quads, Advisor yelling ‘sit down!’—without trying to lower it by one beat"). Hold the full 3 minutes alongside her, then immediately debrief the Discoverer data: "Compare the 75% blackout prediction to what your feet and body actually just did at 8/10 adrenaline."',
            quality: 'optimal',
            allianceDelta: 2,
            skillDelta: 2,
            clientResponse:
              'At minute two Maya’s knees wobble slightly, and she laughs nervously: "Okay—chest pounding, throat tight, brain yelling ‘sit!’... wait, I’m still standing." At minute three, SUDS is still 6/10, yet her eyes are bright: "My heart didn’t even calm down much, and I didn’t collapse once. My body wasn’t broken—it was literally just revving like an engine on the line."',
            supervisorNote:
              'Textbook ACT + Craske inhibitory learning integration. Notice three critical mechanics: (1) zero safety behaviors or verbal reassurance ("you won’t faint!"), (2) affect labeling engaging inhibitory pathways without covert soothing, and (3) explicit post-trial expectancy-violation consolidation even while SUDS remained 6/10.',
          },
          {
            id: 's3-opt2',
            approachTag: 'Habituation Coaching & Verbal Reassurance',
            therapistAction:
              'Reassure Maya repeatedly ("You’re totally safe, your ECG is normal, you will NOT pass out") and have her stay on the line doing 4-7-8 breathing until her SUDS drops from an 8 down to a 2 so she leaves the trial feeling calm and victorious.',
            quality: 'partial',
            allianceDelta: 1,
            skillDelta: 0,
            clientResponse:
              'After 9 minutes of slow breathing, Maya’s heart rate settles. "Okay, I’m down to a 2. As long as you remind me I’m safe and I have 10 minutes to breathe it down, I can survive it."',
            supervisorNote:
              'Subtle but consequential error. Therapist reassurance and paced breathing functioned as safety signals that stole credit from Maya’s body ("I only survived because we breathed it down to a 2 and you reassured me"). At a real meet, the starter’s gun will not wait 9 minutes for SUDS to hit 2.',
          },
          {
            id: 's3-opt3',
            approachTag: 'Premature Termination of Trial',
            therapistAction:
              'Seeing her knees tremble at 8/10 distress, immediately invite Maya to sit down and drink cold water, praising her for pushing to her edge so you do not overwhelm her nervous system.',
            quality: 'pitfall',
            allianceDelta: 0,
            skillDelta: 0,
            clientResponse:
              'Maya sits quickly, gulping water, shoulders slumped. "Yeah... good thing we stopped, I really felt like I was about to go down."',
            supervisorNote:
              'Escape at peak arousal directly confirms the catastrophic expectancy ("sitting down saved me from collapsing"), strengthening the original fear network rather than building inhibitory learning.',
          },
        ],
      },

      // -----------------------------------------------------------------------
      // STAGE 4
      // -----------------------------------------------------------------------
      {
        id: 'case-act-1-s4',
        stageLabel: 'Session 10 — Rupture, Perfectionism & Autonomous Values Consolidation',
        narrative:
          'Over the weekend, Maya raced her first full 3200m invitational without her Garmin watch. A sudden wave of adrenaline hit on lap 4 (mile 1); she stayed on the track, ran through the buzz, and finished the race—placing 7th instead of her pre-panic top-3 standard. She walks into Session 10 tight-jawed, avoiding eye contact, and snaps: "Yeah, I didn’t collapse, congratulations—and I ran twelve seconds off my PR and finished 7th while my dad watched from the fence. You pushed me to race with anxiety instead of fixing it first, and now I just feel humiliated. What was even the point of this?"',
        clinicalData: [
          'Objective behavioral milestone: Completed full 3200m race, attended 100% of school days for 3 consecutive weeks, zero nurse exits',
          'Rupture trigger: Acute perfectionism ("7th place = humiliation") intersecting with fear of disappointing her father',
          'Clinical opportunity: Repair alliance non-defensively, decouple worth/values from outcome metrics (PR/ranking), and consolidate relapse-resilient psychological flexibility',
        ],
        decisionPrompt:
          'How do you navigate Maya’s anger, repair the relational rupture, and consolidate autonomous psychological flexibility?',
        options: [
          {
            id: 's4-opt1',
            approachTag: 'Positive Reframing & Cheerleading',
            therapistAction:
              'Enthusiastically point out how huge her progress is—from missing 9 days of school to finishing a full 3200m—and remind her that 7th place after two months off is objectively impressive and her times will drop back to PR level within weeks.',
            quality: 'partial',
            allianceDelta: -1,
            skillDelta: 0,
            clientResponse:
              '"You sound just like my coach trying to give me a participation-trophy speech. Forget it, I’m fine."',
            supervisorNote:
              'Well-intentioned cheerleading bypasses Maya’s genuine grief/shame, leaves the rupture unaddressed, and subtly reinforces outcome-contingent self-worth ("don’t worry, your times will drop back to PR level soon").',
          },
          {
            id: 's4-opt2',
            approachTag: 'Interpreting Anger as Advisor Defusion Target',
            therapistAction:
              'Point out immediately that her anger at you is just her perfectionistic Advisor trying to avoid vulnerability, and ask her to label the thought "I’m having the thought that my therapist pushed me too hard."',
            quality: 'pitfall',
            allianceDelta: -2,
            skillDelta: 0,
            clientResponse:
              'Maya grabs her backpack. "Seriously? Every time I push back you just call it my ‘Advisor.’ That’s super manipulative."',
            supervisorNote:
              'Severe clinical error: Weaponizing ACT language to deflect client criticism destroys therapeutic trust and models therapist experiential avoidance of interpersonal rupture.',
          },
          {
            id: 's4-opt3',
            approachTag: 'Non-Defensive Repair + Values vs. Outcome Decoupling',
            therapistAction:
              'Meet her anger with genuine stillness and respect—zero defensiveness ("Hold on—I hear how raw and disappointed you feel right now, and if at any point you felt pushed by *my* agenda instead of choosing that starting line for yourself, I want to own that and hear it straight"). Let the hurt breathe before gently inviting her to look at two different scoreboards: the Advisor’s perfectionism scoreboard ("top-3 or humiliated") versus her own Discoverer/Values scoreboard ("reclaiming her legs, finishing a full 3200m through a mile-1 surge after two months out, and deciding what kind of athlete *she* wants to be next—including how to talk to her dad about pressure").',
            quality: 'optimal',
            allianceDelta: 2,
            skillDelta: 2,
            clientResponse:
              'Maya’s eyes well up and the tightness in her jaw softens. "No... you didn’t force me, I chose to toe the line. I’m just furious that my brain immediately erased the fact that I actually finished my first two-mile in months because it wasn’t top three. And when I saw my dad clapping anyway, I realized half the pressure in my head isn’t even him anymore—it’s my own perfectionist Advisor."',
            supervisorNote:
              'Master-clinician synthesis. By welcoming the rupture without defending the protocol or cheerleading ("But finishing 7th is amazing!"), you created safety for Maya to contact her own disappointment, differentiate outcome goals (PR/ranking) from chosen values (courage, vitality, athletic ownership), and prepare for a healthy conjoint conversation with her father.',
          },
        ],
      },
    ],
    expertSynthesis: {
      formulation:
        'Maya’s panic and school avoidance were maintained by a tightly coupled RFT and behavioral loop: cognitive fusion with an athletic perfectionism rule ("anxious arousal = broken body / collapse"), hypervigilant somatic monitoring (Garmin pulse checks), and negatively reinforced experiential avoidance (nurse exits, skipping workouts/school), further amplified by internalized parental pliance around Regionals performance.',
      keyMechanisms: [
        'Shifted from symptom-elimination control ("get heart rate below 90") to functional workability and willingness using Maya’s own athletic framing ("race film").',
        'Untangled borrowed performance pliance (pleasing her dad/recruiters) from authentic intrinsic values (strength, vitality, teammate connection).',
        'Integrated ACT willingness and Noticer affect labeling with Craske’s inhibitory-learning interoceptive exposure—violating her 75% blackout expectancy without safety behaviors or SUDS-reduction thresholds.',
        'Modeled therapist psychological flexibility during a Session 10 rupture, decoupling outcome perfectionism (PR/placement) from values-driven athletic identity.',
      ],
      pitfallsAvoided: [
        'Pseudo-acceptance / covert control: Caught Maya using breathing and noticing to force her heart rate down during AP Chemistry.',
        'Iatrogenic accommodation: Refused to collude with medicalized homebound online schooling that would have entrenched agoraphobic avoidance.',
        'Habituation & reassurance traps: Avoided reassuring Maya "you won’t faint" or waiting for SUDS to drop to 2/10 during interoceptive exposure.',
        'Weaponized ACT during rupture: Owned relational impact directly rather than dismissing Maya’s anger as "Advisor resistance."',
      ],
      developmentalTakeaway:
        'High-achieving adolescents frequently merge self-worth with adult-endorsed performance metrics and mistake control for toughness. Respecting teen autonomy, stripping away patronizing metaphors, and pairing live experiential exposure with genuine values ownership transforms perfectionistic rigidity into durable, self-directed resilience.',
    },
  },
};
