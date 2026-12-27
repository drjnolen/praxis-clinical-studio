import type { ClinicalTrack } from '../../types/curriculum';

export const familyTrack: ClinicalTrack = {
  id: 'family',
  title: 'Family Systems, SPACE & Attachment',
  shortTitle: 'Family & SPACE',
  subtitle: 'Unilateral parent change, PCIT, CPS & attachment repair',
  category: 'Systems & Development',
  accent: 'ochre',
  iconName: 'Users',
  description:
    'Master systemic interventions that shift developmental ecosystems even when youth resist individual care: Lebowitz’s SPACE accommodation reduction, Eyberg’s PCIT versus Greene’s Collaborative & Proactive Solutions, Diamond’s Attachment-Based Family Therapy, and neutrality across high-conflict co-parenting and school 504/IEP teams.',
  expertOutcome:
    'Design unilateral caregiver interventions, differentiate contingency-responsive behavior from lagging executive/demand-avoidant profiles, orchestrate corrective attachment repair with suicidal youth, and engineer competence-building school plans without forensic drift.',
  lessons: [
    // =========================================================================
    // UNIT 1: SPACE — REDUCING FAMILY ACCOMMODATION
    // =========================================================================
    {
      id: 'family-1',
      trackId: 'family',
      unitNumber: 1,
      title: 'SPACE: Reducing Family Accommodation',
      subtitle: 'Unilateral parent change, the Support Formula & weathering extinction bursts',
      estimatedMinutes: 10,
      xpReward: 130,
      ageBands: ['child', 'adolescent', 'young_adult'],
      masteryLevel: 'Foundational Depth',
      exercises: [
        {
          id: 'family-1-ex-1',
          type: 'concept',
          title: 'Accommodation as Attachment Threat-Signaling',
          eyebrow: 'Mechanism of Action · SPACE (Lebowitz)',
          coreMechanism:
            'In Supportive Parenting for Anxious Childhood Emotions (SPACE), anxiety is conceptualized through an interpersonal attachment lens rather than solely individual operant conditioning. Mammalian young emit distress cues that hardwire caregivers to provide immediate protection. When parents repeatedly accommodate anxiety (answering reassurance loops, co-sleeping, modifying routines, participating in OCD rituals), they act as an external threat-regulation prosthesis—paradoxically transmitting a non-verbal signal to the youth’s nervous system: "This threat is genuinely dangerous, and you cannot survive it without my rescue." SPACE reverses this signal unilaterally by changing caregiver behavior alone—requiring zero child buy-in—through two pillars: increasing Supportive Responses (Validation + Confidence) and systematically withdrawing specific accommodations.',
          clinicalBullets: [
            'Support Formula = Acceptance/Validation of genuine internal distress + Confidence in the youth’s capacity to tolerate discomfort (contrasted with Protective Accommodation = high validation, low confidence; and Demanding Dismissal = low validation, high confidence).',
            'Unilateral focus: SPACE targets only what the parent will do or stop doing—never relying on sticker charts, consequences, or coercing the child to change.',
            'Landmark RCT evidence: In a randomized non-inferiority clinical trial (Lebowitz et al., 2020, JAMA Psychiatry, N = 124), parent-only SPACE was statistically non-inferior to gold-standard individual child CBT across primary anxiety outcomes (PARS, CGI-I), while producing significantly greater reductions in family accommodation and parenting stress.',
            'Because accommodation withdrawal reliably provokes an extinction burst, SPACE integrates Haim Omer’s Non-Violent Resistance (NVR) principles—transparent written Announcements, calm non-escalation, and recruiting trusted "supporters" outside the nuclear dyad.'
          ],
          developmental: {
            child:
              'Ages 6–11: Frame the Support Statement concretely and warmly without debating anxiety logic: "I can see your stomach feels tight and bedtime feels really scary right now, AND I know you can handle sleeping in your own bed tonight. I love you and I’m right down the hall."',
            adolescent:
              'Ages 12–17: Strip away patronizing cheerleading and honor autonomy while holding firm unilateral limits: "I know walking into third period when your heart is pounding feels brutal. I’m not going to text you through class anymore because I respect that you’re capable of riding out that wave on your own."',
            young_adult:
              'Ages 18–26 (SPACE-FTL / Failure to Launch): Apply unilateral caregiver boundaries to entrenchment (funding DoorDash, driving everywhere, shielding from adult obligations) without shaming ultimatums: "I see how paralyzing the job search feels right now. Because I believe in your ability to build an independent life, starting May 1 I won’t be paying for delivery or managing your appointments—I’m here to talk whenever you want."'
          },
          evidenceCitation:
            'Lebowitz, E. R., Marin, C., Martino, A., Shimshoni, Y., & Silverman, W. K. (2020). Parent-Based Treatment as Efficacious as Cognitive-Behavioral Therapy for Childhood Anxiety: A Randomized Noninferiority Study of Supportive Parenting for Anxious Childhood Emotions. JAMA Psychiatry, 77(4), 360–368; Lebowitz (2021), Breaking Free of Child Anxiety and OCD.',
          clinicalPearl:
            'SPACE never requires the child to attend therapy or agree to an exposure; shifting the caregiver from Protection (Validation without Confidence) to Support (Validation + Confidence) dismantles the interpersonal maintenance loop unilaterally.'
        },
        {
          id: 'family-1-ex-2',
          type: 'dialogue',
          ageBand: 'child',
          clientLabel: 'Parent of Eli, 8 — Severe emetophobia & bedtime checking',
          sessionContext:
            'You are rehearsing SPACE Supportive Statements with Eli’s mother before launching any accommodation withdrawal. Every night, Eli panics at bedtime, insisting she feel his forehead and promise he will not vomit.',
          clientQuote:
            'Okay, so tonight when he runs out crying "Check my forehead, tell me I’m not going to throw up!"—how do I actually answer without sounding cold or letting him spin out?',
          prompt:
            'Which scripted parent response exemplifies Lebowitz’s Support Formula (Validation + Confidence) without slipping into reassurance accommodation or premature cognitive debate?',
          options: [
            {
              id: 'f1-2-a',
              label: '"I hear how scary that sick feeling is right now, and I know how hard bedtime feels—and I also know you can handle this worry without me checking your forehead."',
              sublabel: 'Acceptance + Confidence',
              isCorrect: true,
              rationale:
                'This hits both halves of the SPACE Support Formula cleanly: it validates Eli’s internal emotional reality ("how scary that feeling is") without validating the distorted threat, then communicates calm, unconditional confidence in his coping capacity while holding the non-accommodating boundary.'
            },
            {
              id: 'f1-2-b',
              label: '"I know you’re really scared, buddy. Let me check your forehead just this one last time so you can see you don’t have a fever, and then you’ll feel safe enough to sleep."',
              sublabel: 'Covert Protective Accommodation',
              isCorrect: false,
              rationale:
                'Classic protective trap: high empathy paired with low confidence. Even "just one last check" keeps the caregiver operating as an external safety signal, reinforcing the belief that Eli’s internal state is intolerable unless Mom certifies he is medically safe.'
            },
            {
              id: 'f1-2-c',
              label: '"Eli, we talked about this—what’s the actual evidence you’re sick? You ate dinner fine and nobody at school had a stomach bug, so your brain is playing a trick on you."',
              sublabel: 'Premature Cognitive Debate',
              isCorrect: false,
              rationale:
                'Recruiting a parent to deliver Socratic cognitive restructuring during high sympathetic arousal almost always degrades into covert reassurance loops ("Are you SURE nobody had a bug?") or anxious arguing, and fails to deliver emotional acceptance.'
            },
            {
              id: 'f1-2-d',
              label: '"You are completely fine, Eli. There is nothing to be scared of, so stop checking and march right back into your bed."',
              sublabel: 'Demanding / Dismissive Response',
              isCorrect: false,
              rationale:
                'High confidence/demand with zero acceptance. Dismissing Eli’s distress leaves him feeling emotionally alone with his fear, which typically escalates attachment-driven clinging or triggers power struggles rather than internalizing coping confidence.'
            }
          ],
          takeaway:
            'A true SPACE Support Statement requires BOTH halves—empathic acceptance of discomfort AND explicit confidence in coping—delivered briefly without arguing logic or offering "one last check."',
          reviewPrompt: 'What are the two non-negotiable ingredients of a SPACE Supportive Statement, and what happens if either is missing?',
          reviewAnswer: 'Acceptance/Validation of distress + Confidence in the child’s coping. Validation alone becomes Protective Accommodation; Confidence/Demand alone becomes invalidating Dismissal.'
        },
        {
          id: 'family-1-ex-3',
          type: 'match',
          ageBand: 'adolescent',
          title: 'Mapping Accommodation Topographies to SPACE Mechanisms',
          instruction:
            'Match each parental behavior observed on the Family Accommodation Scale–Anxiety (FASA) to its exact clinical mechanism or SPACE intervention lever.',
          pairs: [
            {
              id: 'f1-3-p1',
              cue: 'Answering "Am I going to fail AP Chem?" 12 times every evening',
              target: 'Verbal reassurance loop blocking inhibitory learning and tolerance of uncertainty'
            },
            {
              id: 'f1-3-p2',
              cue: 'Emailing teachers to excuse the teen from every cold-call or group lab',
              target: 'Routine/environmental modification cementing institutional avoidance'
            },
            {
              id: 'f1-3-p3',
              cue: 'Washing groceries with bleach alongside a teen with contamination OCD',
              target: 'Direct symptom participation validating the obsessive threat appraisal'
            },
            {
              id: 'f1-3-p4',
              cue: 'Asking a trusted aunt to text the teen warm encouragement during a parent boundary shift',
              target: 'NVR supporter mobilization to disrupt isolation and dampen extinction-burst escalation'
            }
          ],
          rationale:
            'Precise accommodation mapping distinguishes symptom participation, reassurance, and routine modification—while recognizing that NVR supporters are an active systemic lever in SPACE when dyadic escalation spikes.',
          reviewPrompt: 'How does SPACE distinguish symptom participation from routine modification on the FASA, and why recruit "supporters"?',
          reviewAnswer: 'Participation involves actively joining rituals/reassurance; modification alters family/school schedules to prevent triggers. Recruiting trusted supporters (NVR) breaks secrecy, reduces parent isolation, and buffers extinction bursts.'
        },
        {
          id: 'family-1-ex-4',
          type: 'sequence',
          ageBand: 'child',
          title: 'Sequencing a Unilateral SPACE Plan for a Therapy-Refusing Youth',
          scenario:
            'A 10-year-old with severe separation anxiety refuses to attend therapy. His parents spend 2 hours nightly lying beside him, answer 15+ daily reassurance calls, and cancel social plans whenever he panics.',
          instruction:
            'Order the 5 steps of a standard SPACE treatment rollout from initial systemic mapping through extinction-burst execution.',
          orderedSteps: [
            {
              id: 'f1-4-s1',
              text: 'Map the complete Accommodation Chart (frequency, contexts, family toll) non-judgmentally.',
              hint: 'Start with comprehensive, blame-free behavioral data.'
            },
            {
              id: 'f1-4-s2',
              text: 'Practice baseline Supportive Statements across daily life BEFORE withdrawing any accommodation.',
              hint: 'Build the relational cushion of Validation + Confidence first.'
            },
            {
              id: 'f1-4-s3',
              text: 'Select ONE concrete, high-salience target accommodation that is 100% under parent control.',
              hint: 'Focus strictly on unilateral parent behavior—not a child outcome.'
            },
            {
              id: 'f1-4-s4',
              text: 'Deliver a brief, calm, transparent written Announcement stating the parent’s change without debating.',
              hint: 'Communicate love, clarity, and confidence outside an anxious moment.'
            },
            {
              id: 'f1-4-s5',
              text: 'Implement the unilateral plan consistently while tracking responses and deploying NVR de-escalation/supporters through the extinction burst.',
              hint: 'Hold the supportive line as protest peaks and subsides.'
            }
          ],
          rationale:
            'Parents who strip away accommodations before building Supportive Statements risk feeling punitive; parents who target five accommodations simultaneously collapse during the extinction burst. Sequencing creates sustainable unilateral momentum.',
          reviewPrompt: 'Why must parents practice Supportive Statements and deliver a written Announcement BEFORE withdrawing an accommodation in SPACE?',
          reviewAnswer: 'Supportive Statements establish emotional safety first so withdrawal is experienced as confidence rather than punishment; a calm written Announcement prevents mid-crisis negotiation and signals predictability.'
        },
        {
          id: 'family-1-ex-5',
          type: 'spotter',
          ageBand: 'young_adult',
          title: 'Spotting Covert Coercion Drift in SPACE-FTL',
          context:
            'Parents of Devon, 22 (living at home 18 months post-college dropout, severe social anxiety, refusing therapy, demanding parents fund delivery meals and drive him to all errands) meet with you for SPACE-Failure to Launch.',
          instruction:
            'Identify the single segment where the therapist violates SPACE’s unilateral, non-coercive principle and drifts into a punitive contingency ultimatum.',
          segments: [
            {
              id: 'f1-5-seg1',
              speaker: 'Parent',
              text: 'We feel completely held hostage. If we stop ordering his DoorDash or driving him, he shuts himself in his room for three days and won’t speak to us.',
              isError: false,
              explanation:
                'Accurate clinical disclosure of caregiver helplessness and the relational toll of entrenched accommodation.'
            },
            {
              id: 'f1-5-seg2',
              speaker: 'Therapist',
              text: 'It makes total sense you feel trapped—when Devon withdraws, your alarm bells scream that he’s deteriorating, so stepping in feels like the only loving option.',
              isError: false,
              explanation:
                'Strong non-blaming systemic validation of the attachment protection loop.'
            },
            {
              id: 'f1-5-seg3',
              speaker: 'Therapist',
              text: 'Here is our leverage: tell Devon that if he doesn’t submit three job applications and attend an intake appointment by Friday, you are cutting off his Wi-Fi and canceling his car insurance on Saturday.',
              isError: true,
              explanation:
                'CLINICAL ERROR: This converts SPACE-FTL into a punitive, child-behavior-contingent ultimatum (Plan A coercion). In SPACE, parents NEVER hold resources hostage to force the young adult to attend therapy or apply for jobs; they make calm, unconditional, non-punitive unilateral decisions about what THEY will stop doing, anchored in Support.'
            },
            {
              id: 'f1-5-seg4',
              speaker: 'Note',
              text: 'Target selected: Parents announce they will stop funding food delivery and driving non-emergency errands starting Monday, while keeping groceries stocked and expressing calm confidence in Devon’s autonomy.',
              isError: false,
              explanation:
                'Represents an authentic unilateral SPACE-FTL boundary—predictable, non-shaming, and independent of Devon’s compliance.'
            }
          ],
          correction:
            'Replace the contingent threat with a clean unilateral SPACE-FTL Announcement: "Devon, we love you and we know how heavy things feel right now. Because we believe in your ability to navigate adulthood, starting Monday we won’t be ordering delivery or driving errands anymore. There is always food in the kitchen and we’re always glad to spend time together."',
          reviewPrompt: 'What distinguishes a unilateral SPACE-FTL boundary from a punitive ultimatum for an entrenched young adult?',
          reviewAnswer: 'A SPACE-FTL boundary changes only the parent’s own accommodating action unconditionally and calmly ("I will stop paying for delivery"), whereas an ultimatum tries to coerce young-adult compliance via contingent punishment ("Apply for jobs or lose Wi-Fi").'
        },
        {
          id: 'family-1-ex-6',
          type: 'differential',
          ageBand: 'adolescent',
          vignetteTitle: 'Night 2 Escalation in Severe OCD & Separation Anxiety',
          presentation:
            'Parents of Maya, 14 (severe contamination OCD and separation anxiety, refusing individual therapy), launch a unilateral SPACE plan to stop performing her 45-minute nightly door-lock and doorknob-sanitizing ritual. On Night 2, Maya screams, throws a pillow, and yells, "If you leave me like this I swear I’ll kill myself!" Parents freeze in terror and call your urgent line the next morning.',
          keySignals: [
            'First lifetime verbalization of self-harm; occurred exclusively at peak ritual interruption',
            'No history of NSSI, no access to lethal means, no stated method or plan',
            'When parents stayed calm outside her door and said "We love you, we are keeping you safe, and we are not doing the locks," Maya cried 25 minutes and then slept until morning',
            'Next morning she ate breakfast normally, refused eye contact, and asked "Are you really not locking the doors tonight either?"'
          ],
          prompt:
            'How should you formulate and guide the parents through this Night 2 escalation using SPACE’s safety and NVR protocols?',
          options: [
            {
              id: 'f1-6-a',
              label: 'Treat every suicidal threat seriously with a structured safety assessment and lethal-means check, while formulating this as likely acute affective protest—hold the non-accommodating line calmly, avoid debating, and recruit NVR supporters.',
              sublabel: 'Safety-First + Non-Escalating SPACE Persistence',
              isCorrect: true,
              rationale:
                'Lebowitz’s SPACE protocol for destructive/suicidal threats mandates a dual stance: NEVER dismiss or ignore a threat (conduct thorough safety screening, verify means safety, and create a calm safety-supervision plan if needed), AND recognize that reinstating rituals in response to threats powerfully conditions high-stakes coercive escalation. Calm presence + safety verification + NVR supporters protects the child without surrendering to the OCD.'
            },
            {
              id: 'f1-6-b',
              label: 'Immediately resume the 45-minute lock ritual for two weeks until Maya’s baseline anxiety stabilizes and she agrees to start individual ERP.',
              sublabel: 'Retreat Under Coercive Escalation',
              isCorrect: false,
              rationale:
                'Resuming the ritual directly after a suicidal threat creates an extraordinarily dangerous intermittent reinforcement contingency—teaching both Maya’s nervous system and the OCD that extreme threat statements are the reliable lever to restore accommodation.'
            },
            {
              id: 'f1-6-c',
              label: 'Reassure parents that this is strictly an attention-seeking extinction burst and advise them to ignore any future self-harm remarks completely so they do not reinforce them.',
              sublabel: 'Dangerous Dismissal of Safety Cues',
              isCorrect: false,
              rationale:
                'A major clinical error. Advising parents to "ignore" suicidal statements violates standard of care and risks missing genuine escalations to intent. Safety screening and calm supervision can occur WITHOUT reinstating OCD accommodations.'
            },
            {
              id: 'f1-6-d',
              label: 'Instruct parents to take Maya directly to the emergency department tonight as a natural consequence if she repeats the statement.',
              sublabel: 'Punitive Use of Crisis Services',
              isCorrect: false,
              rationale:
                'Using the ED as a behavioral "consequence" is clinically inappropriate, erodes therapeutic trust, and often traumatizes youth. Emergency evaluation is reserved for acute, unmanageable imminent risk—not as leverage.'
            }
          ],
          takeaway:
            'In SPACE, safety and non-accommodation are orthogonal, not mutually exclusive: screen and ensure physical safety calmly every time, while refusing to let threat escalations reinstate the anxiety ritual.',
          reviewPrompt: 'How do you handle a youth’s threat of self-harm during a SPACE extinction burst without either compromising safety or reinforcing coercive threats?',
          reviewAnswer: 'Always take safety seriously (screen risk, secure lethal means, maintain calm supervision as needed) while holding the non-accommodating boundary without arguing, and mobilize NVR supporters to de-escalate isolation.'
        }
      ]
    },

    // =========================================================================
    // UNIT 2: PCIT, DIFFERENTIAL ATTENTION & COLLABORATIVE PROBLEM SOLVING
    // =========================================================================
    {
      id: 'family-2',
      trackId: 'family',
      unitNumber: 2,
      title: 'PCIT, Differential Attention & Collaborative Problem Solving',
      subtitle: 'PRIDE skills, Plan B micro-process & differentiating operant vs. lagging-skill profiles',
      estimatedMinutes: 11,
      xpReward: 140,
      ageBands: ['child', 'adolescent', 'young_adult'],
      masteryLevel: 'Core Execution',
      exercises: [
        {
          id: 'family-2-ex-1',
          type: 'concept',
          title: 'Operant Contingency Shaping (PCIT) vs. Lagging-Skill Collaboration (CPS)',
          eyebrow: 'Differential Intervention Architecture · Eyberg & Greene',
          coreMechanism:
            'Skilled child psychologists do not treat behavioral management and collaborative problem-solving as rival dogmas—they match mechanism to clinical formulation. Sheila Eyberg’s Parent-Child Interaction Therapy (PCIT) leverages attachment warmth (Child-Directed Interaction: PRIDE skills + elimination of Questions, Commands, Criticisms) to establish parental attention as a potent reinforcer before introducing Parent-Directed Interaction (PDI: direct alpha commands, 5-second wait, labeled praise, predictable calm timeout). Conversely, Ross Greene’s Collaborative & Proactive Solutions (CPS) operates from the premise "kids do well if they can," targeting lagging executive/frustration-tolerance skills through Proactive Plan B (Empathy -> Define Adult Concern -> Invitation). When noncompliance reflects skill-in-repertoire attention/escape contingencies (especially ages 2–7), PCIT excels; when explosive episodes stem from executive overload, autism/sensory distress, or Pathological/Extreme Demand Avoidance (PDA), rigid PDI commands provoke autonomic threat-panic and iatrogenic escalation.',
          clinicalBullets: [
            'PCIT CDI PRIDE skills: Labeled Praise (exact prosocial behavior), Reflect (appropriate speech), Imitate (play), Behavioral Describe (sportscasting), Enjoy (genuine warmth)—paired with Strategic Ignoring of minor annoying/attention-seeking behavior.',
            'PCIT Mastery Criteria before PDI: Parents must reach behavioral fluency (e.g., 10 Labeled Praises, 10 Reflections, 10 Behavioral Descriptions, and ≤3 combined Questions/Commands/Criticisms in a 5-minute coding window) so discipline never rests on a depleted relational bank account.',
            'CPS Plan B Three-Step Architecture: (1) Empathy step—neutral drilling to uncover the youth’s exact concern/barrier; (2) Define Adult Concern—concise health/safety/impact statement; (3) Invitation—collaborative brainstorming of a realistic, mutually satisfactory plan (plus strategic Plan C to drop low-priority battles).',
            'Empirical parity & nuance: Ollendick et al. (2016, JCCP) demonstrated CPS was equivalent to Parent Management Training (PMT) for youth ODD (ages 7–14), while Luby et al. (2018, AJP) showed PCIT-ED significantly reduced early childhood depression by targeting emotion development.'
          ],
          developmental: {
            child:
              'Ages 6–11: Use PCIT-derived CDI/PRIDE play ("Special Time") to repair strained parent-child warmth, and introduce simplified Proactive Plan B for recurring friction points like transitions or homework when frustration tolerance—not motivation—is the bottleneck.',
            adolescent:
              'Ages 12–17: Formal PCIT timeout/PDI is developmentally contraindicated and fuels reactance. Retain differential attention principles (catching prosocial effort with authentic specificity) while making Proactive Plan B the primary family engine for screens, curfews, and academic executive barriers.',
            young_adult:
              'Ages 18–26: Adapt CPS into adult-to-adult collaborative negotiation around shared-household expectations (rent, quiet hours, chores): surface executive/emotional bottlenecks empathically before co-designing concrete, mutually viable agreements.'
          },
          evidenceCitation:
            'Eyberg, S. M., & Funderburk, B. W. (2011). Parent-Child Interaction Therapy Protocol; Ollendick, T. H., Greene, R. W., et al. (2016). Parent Management Training vs. Collaborative & Proactive Solutions for ODD. JCCP, 84(2), 141–153; Luby, J. L., et al. (2018). Randomized Controlled Trial of PCIT-ED for Preschool Depression. American Journal of Psychiatry, 175(11), 1102–1110.',
          clinicalPearl:
            'Always ask the differential question before coaching behavioral consequences: "Is this a motivation/contingency problem where the skill is accessible under pressure, or an executive/autonomic demand-overload problem where raising stakes triggers panic?"'
        },
        {
          id: 'family-2-ex-2',
          type: 'differential',
          ageBand: 'child',
          vignetteTitle: 'When Direct Alpha Commands Trigger Full Collapse (PDA vs. Operant Defiance)',
          presentation:
            'Leo, 8 (autistic, verbally gifted, ADHD-Combined), was referred after 6 weeks of standard behavioral parent training worsened his meltdowns. Whenever his parents use crisp direct commands ("Leo, put your shoes on now") followed by a 5-second count and a timeout/loss-of-privilege warning, Leo screams, flips a chair, hides under the dining table, or bolts toward the street—even when the destination is his favorite Lego store.',
          keySignals: [
            'Direct commands provoke fight/flight/bolt responses even for HIGHLY PREFERRED activities (ruling out pure task aversion)',
            'Escalating consequences intensifies panic and autonomic flooding rather than producing compliance',
            'When a teacher uses declarative, low-demand invitations ("I wonder which shoes will keep our feet dry on the way to the Lego store") or offers collaborative choice, Leo transitions smoothly',
            'Post-meltdown, Leo expresses intense shame ("My brain wouldn’t let my body move")'
          ],
          prompt:
            'What is the sharpest differential formulation and treatment pivot for Leo’s family?',
          options: [
            {
              id: 'f2-2-a',
              label: 'Formulate as an extreme demand-avoidant / threat-system autonomy response (PDA profile) with lagging flexibility skills; pivot from PDI/Plan A commands to low-demand declarative framing, Plan C triage, and Proactive Plan B collaboration.',
              sublabel: 'Neuro-Affirming Threat & Lagging-Skill Pivot',
              isCorrect: true,
              rationale:
                'When direct demands trigger panic even for preferred events, perceived loss of autonomy is activating a sympathetic threat response—not calculated operant manipulation. Raising aversive contingencies (Plan A / PDI warnings) pours gasoline on the threat alarm. Shifting to low-demand declarative phrasing, dropping non-essential battles (Plan C), and co-designing transitions proactively via CPS Plan B restores felt safety and executive access.'
            },
            {
              id: 'f2-2-b',
              label: 'The parents are inadvertently reinforcing noncompliance by backing down when Leo hides; intensify PDI consistency with a calm-down room backup and stricter privilege removal.',
              sublabel: 'Escalating Operant Contingency Trap',
              isCorrect: false,
              rationale:
                'A classic iatrogenic misapplication of behavioral theory. Doubling down on PDI consequences when a neurodivergent child is experiencing demand-driven nervous system panic increases bolting, aggression, trauma, and shame—and directly contradicts the evidence that Leo refuses even preferred outings under command pressure.'
            },
            {
              id: 'f2-2-c',
              label: 'Eliminate all adult expectations and routines indefinitely so Leo never experiences a demand at home or school.',
              sublabel: 'Unstructured Capitulation',
              isCorrect: false,
              rationale:
                'Low-demand, collaborative support is NOT zero structure. Total absence of predictable scaffolding actually increases anxiety for autistic youth. CPS Plan B preserves essential health/safety expectations while changing HOW expectations are negotiated and introduced.'
            },
            {
              id: 'f2-2-d',
              label: 'Begin individual child CBT teaching Leo to label cognitive distortions about rules before changing parental communication.',
              sublabel: 'Misplaced Individual Cognitive Focus',
              isCorrect: false,
              rationale:
                'Trying to reason with an 8-year-old’s top-down prefrontal cortex while caregivers continue delivering bottom-up autonomic demand triggers leaves the core ecological driver untouched.'
            }
          ],
          takeaway:
            'When direct commands trigger fight-or-flight even for preferred activities, suspect demand-driven autonomic threat (PDA profile) rather than operant defiance—and pivot from PDI contingencies to low-demand declarative language and CPS Plan B.',
          reviewPrompt: 'What key clinical signal differentiates a demand-avoidant (PDA) threat response from classic escape-maintained noncompliance?',
          reviewAnswer: 'Extreme avoidance and fight/flight panic triggered by direct commands even for highly preferred activities, worsening sharply under contingent consequences and improving with low-demand declarative/collaborative framing.'
        },
        {
          id: 'family-2-ex-3',
          type: 'spotter',
          ageBand: 'child',
          title: 'Live Bug-in-the-Ear PCIT CDI Coaching Audit',
          context:
            'You are coaching a father via bug-in-the-ear during a 5-minute Child-Directed Interaction (CDI) play session with his 6-year-old son, Noah, who has ODD and frequent attention-seeking disruptions.',
          instruction:
            'Spot the segment where the therapist inadvertently coaches a CDI "Don’t" skill and unlabeled praise instead of pure PRIDE mastery.',
          segments: [
            {
              id: 'f2-3-seg1',
              speaker: 'Parent',
              text: 'You’re stacking the green blocks right on top of the red bridge—that tower is getting tall!',
              isError: false,
              explanation:
                'Clean Behavioral Description (sportscasting) with warm Enjoyment—lets Noah lead the play and delivers rich positive attention.'
            },
            {
              id: 'f2-3-seg2',
              speaker: 'Client',
              text: 'Yeah! It’s a dinosaur fortress so the lava can’t get in!',
              isError: false,
              explanation:
                'Engaged, appropriate child verbalization primed for a crisp Reflection.'
            },
            {
              id: 'f2-3-seg3',
              speaker: 'Therapist',
              text: '(In ear) "Awesome! Tell him ‘Good job, buddy! What kind of dinosaur lives inside your fortress?’ to keep the conversation going."',
              isError: true,
              explanation:
                'CLINICAL ERROR: Two CDI violations in one prompt! "Good job" is UNLABELED praise (fails to specify the exact behavior being reinforced), and "What kind of dinosaur...?" is a QUESTION—a core CDI "Don’t" skill because questions subtly hijack play leadership and test the child rather than letting the child steer.'
            },
            {
              id: 'f2-3-seg4',
              speaker: 'Therapist',
              text: '(In ear, next minute as Noah whines briefly when a block falls) "Hold still—ignore the whine, keep building your own tower quietly, and the second he picks up a block calmly, hit him with a Labeled Praise."',
              isError: false,
              explanation:
                'Textbook differential attention: active strategic ignoring of minor whining coupled with immediate readiness to reinforce calm frustration recovery.'
            }
          ],
          correction:
            'Coach a pure Reflection + Labeled Praise instead: "(In ear) Reflect him warmly and praise his creativity: ‘It’s a dinosaur fortress keeping the lava out! I love how carefully you’re building those walls.’"',
          reviewPrompt: 'Why are Questions classified as a CDI "Don’t" skill in PCIT even when asked warmly?',
          reviewAnswer: 'Questions subtly seize conversational control from the child, introduce implicit performance demands, and interrupt the child-led relational flow that PRIDE skills (Praise, Reflect, Imitate, Describe, Enjoy) build.'
        },
        {
          id: 'family-2-ex-4',
          type: 'sequence',
          ageBand: 'adolescent',
          title: 'Executing Proactive Plan B Without Covert Plan A Drift',
          scenario:
            'Parents and their 14-year-old with ADHD have nightly screaming matches at 11:30 PM over turning off Discord/gaming, resulting in chronic morning exhaustion and missed first-period classes.',
          instruction:
            'Sequence the 5 clinical steps of a textbook Proactive Plan B conversation (Ross Greene’s CPS).',
          orderedSteps: [
            {
              id: 'f2-4-s1',
              text: 'Select a calm, regulated Saturday afternoon—never 11:30 PM mid-conflict—to initiate the conversation.',
              hint: 'Proactive Plan B happens when prefrontal executive capacity is online.'
            },
            {
              id: 'f2-4-s2',
              text: 'Open with a neutral, blame-free observation naming the specific unsolved problem ("I’ve noticed it’s been hard to get off Discord at 11 PM lately—what’s up?").',
              hint: 'Avoid moralizing labels like "addicted" or "irresponsible."'
            },
            {
              id: 'f2-4-s3',
              text: 'Stay in the Empathy Step, drilling gently with reflections until the teen’s underlying concern surfaces (e.g., social fear of missing out and racing thoughts in silence).',
              hint: 'Do not rush to solutions until the teen’s full perspective is understood.'
            },
            {
              id: 'f2-4-s4',
              text: 'Deliver a concise, non-lecturing Adult Concern focused strictly on health/functioning ("My concern is that sleeping 5 hours leaves you exhausted and failing first period").',
              hint: 'State the concern—never smuggle in a pre-decided solution.'
            },
            {
              id: 'f2-4-s5',
              text: 'Offer the Invitation ("I wonder if there’s a way we can protect your friendships AND get you enough sleep—do you have any ideas?") and test whether proposals are realistic and mutually satisfactory.',
              hint: 'Give the youth first crack at brainstorming so ownership is genuine.'
            }
          ],
          rationale:
            'Most clinicians and parents botch Plan B by rushing through Empathy in 30 seconds and smuggling a disguised Plan A ("What if you put your phone in my room at 10?") into Step 2. Thorough Empathy drilling reveals the true lagging skill or barrier that the solution must actually solve.',
          reviewPrompt: 'What are the two criteria a proposed solution must meet during the Invitation step of CPS Plan B?',
          reviewAnswer: 'It must be (1) Realistic (both parties actually have the capacity to carry it out) and (2) Mutually Satisfactory (genuinely addresses both the youth’s concern and the adult’s concern).'
        },
        {
          id: 'family-2-ex-5',
          type: 'dialogue',
          ageBand: 'adolescent',
          clientLabel: 'Jaden, 13 — ADHD-Inattentive & chronic evening math battles',
          sessionContext:
            'You are facilitating a Proactive Plan B session with Jaden and his mom regarding recurring shutdowns when starting Algebra homework. You just asked neutrally what gets in the way of starting math after school.',
          clientQuote:
            'I don’t know, okay? Math is just stupid and Mom’s always breathing down my neck about it. Whatever, just take my Xbox away already.',
          prompt:
            'How do you respond to keep the CPS Empathy Step alive and uncover the real executive barrier beneath Jaden’s defensive deflection?',
          options: [
            {
              id: 'f2-5-a',
              label: '"You’re not in trouble and nobody’s taking your Xbox today. You said it feels like Mom’s breathing down your neck—I’m wondering if it’s that feeling of being watched, or if something about starting the math problems themselves makes your brain hit a wall?"',
              sublabel: 'De-escalate Threat + Reflective Drilling',
              isCorrect: true,
              rationale:
                'Textbook CPS Empathy drilling when a youth defaults to "I don’t know / whatever." First, it explicitly removes Plan A threat ("nobody’s taking your Xbox") to lower defensiveness; second, it reflects his stated piece and offers low-pressure, curious hypotheses (reflective drilling) to help a youth with lagging language/metacognitive skills pinpoint the exact bottleneck.'
            },
            {
              id: 'f2-5-b',
              label: '"Okay, fair enough—since we know you hate Mom hovering, let’s jump right to brainstorming a homework timer and a quiet desk schedule."',
              sublabel: 'Premature Jump to Invitation',
              isCorrect: false,
              rationale:
                'Skipping past an incomplete Empathy step guarantees a failed solution. If Jaden’s real barrier is working-memory overload or inability to initiate multi-step word problems without a worked example, a timer and quiet desk will immediately fail.'
            },
            {
              id: 'f2-5-c',
              label: '"Jaden, I hear that you’re frustrated, AND Algebra is a graduation requirement—so calling it stupid won’t make it go away. How can you take more ownership?"',
              sublabel: 'Covert Plan A Lecture',
              isCorrect: false,
              rationale:
                'Shifts immediately into moralizing persuasion ("take more ownership"), which confirms Jaden’s expectation that this conversation is just another adult trap, shutting down honest disclosure.'
            },
            {
              id: 'f2-5-d',
              label: '"Mom, it sounds like math is causing too much conflict right now—let’s put homework on Plan C and drop it entirely for the semester."',
              sublabel: 'Misapplied Plan C Capitulation',
              isCorrect: false,
              rationale:
                'Plan C is reserved for genuinely lower-priority expectations (like a messy bedroom) while higher-priority problems are solved. Unilaterally dropping a core academic requirement before even completing Empathy misuses Plan C and alarms parents.'
            }
          ],
          takeaway:
            'When a teen says "I don’t know / just ground me" in CPS, treat it as an expected defensive reflex—neutralize threat first, then use curious, low-stakes reflective drilling to help them identify the concrete cognitive or emotional hurdle.',
          reviewPrompt: 'What is "drilling" in the CPS Empathy step, and why is it essential when working with youth with ADHD or low emotional granularity?',
          reviewAnswer: 'Drilling uses calm reflective listening, clarifying questions, and gentle non-leading hypotheses to uncover the specific situational barrier beneath vague defenses like "I don’t know" or "it’s stupid."'
        },
        {
          id: 'family-2-ex-6',
          type: 'match',
          ageBand: 'child',
          title: 'Precision Matching: Behavioral & Collaborative Micro-Skills',
          instruction:
            'Match each parent statement to its exact clinical micro-skill across PCIT and CPS.',
          pairs: [
            {
              id: 'f2-6-p1',
              cue: '"Thank you for putting the Lego bin back on the shelf the very first time I asked."',
              target: 'Labeled Praise reinforcing exact prosocial behavioral topography (PCIT)'
            },
            {
              id: 'f2-6-p2',
              cue: 'Maintaining calm silence and turning slightly away during minor foot-stomping, then praising immediate recovery',
              target: 'Differential Attention / Strategic Ignoring of attention-maintained protest'
            },
            {
              id: 'f2-6-p3',
              cue: '"So once you stare at the blank Google Doc, you worry the first sentence will sound dumb and then you completely freeze?"',
              target: 'CPS Empathy Drilling surfacing an executive/perfectionism bottleneck'
            },
            {
              id: 'f2-6-p4',
              cue: '"We’re dropping the battle over wearing mismatched socks this month so we have bandwidth to solve bedtime transitions."',
              target: 'Strategic Plan C prioritization reducing total household demand load'
            }
          ],
          rationale:
            'Master clinicians blend these tools seamlessly without muddling their mechanisms: Labeled Praise and Differential Attention shape clear contingencies, while Empathy Drilling and Plan C triage resolve lagging-skill friction.',
          reviewPrompt: 'How does Strategic Plan C differ from permissive parenting?',
          reviewAnswer: 'Plan C is a deliberate, proactive clinical triage decision to temporarily table lower-priority expectations so the family’s finite regulatory bandwidth can resolve high-priority unsolved problems via Plan B.'
        }
      ]
    },

    // =========================================================================
    // UNIT 3: ATTACHMENT-BASED FAMILY THERAPY (ABFT) & TEEN ALLIANCE
    // =========================================================================
    {
      id: 'family-3',
      trackId: 'family',
      unitNumber: 3,
      title: 'Attachment-Based Family Therapy (ABFT) & Teen Alliance',
      subtitle: 'Guy Diamond’s 5-task repair model & balancing confidentiality with parent engagement',
      estimatedMinutes: 11,
      xpReward: 150,
      ageBands: ['adolescent', 'young_adult'],
      masteryLevel: 'Developmental Nuance',
      exercises: [
        {
          id: 'family-3-ex-1',
          type: 'concept',
          title: 'ABFT: Repairing the Secure Base in Adolescent Depression & Suicidality',
          eyebrow: 'Attachment Repair Architecture · Guy Diamond',
          coreMechanism:
            'Guy Diamond’s Attachment-Based Family Therapy (ABFT) is the only manualized, empirically supported family therapy specifically designed for adolescent depression and suicidal ideation. Its core mechanism is emotion-focused attachment repair, not behavioral communication coaching: when chronic relational ruptures (parental criticism, emotional unavailability, unresolved trauma, invalidation of identity, or role reversal) erode a teen’s trust that caregivers are a safe haven, the adolescent stops turning to parents under stress—leaving them isolated with unbearable depressive or suicidal pain. ABFT works systematically through Five Treatment Tasks to shift the family’s narrative from "fixing the defective teen" to healing the attachment rupture, preparing both teen and parents separately before orchestrating an in-session corrective emotional experience.',
          clinicalBullets: [
            'Task I (Relational Reframe — Family): Pivot away from symptom policing ("How do we make her do homework?") to the relational breach ("Why can’t she come to you when she feels like disappearing?").',
            'Task II (Adolescent Alliance — Teen alone): Build deep trust, unpack the core attachment narrative of hurt/disappointment, ensure safety, and prepare the teen to express vulnerable attachment emotions rather than rage or withdrawal.',
            'Task III (Parent Alliance — Parents alone): Validate parents’ own stressors and intergenerational attachment wounds—lowering shame and defensiveness AND coaching emotion-coaching skills BEFORE conjoint contact.',
            'Task IV (Attachment Task — Conjoint) & Task V (Promoting Autonomy): Facilitate direct, non-defensive repair where the parent receives the teen’s pain with accountability and empathy (Task IV), then leverage the restored secure base to support school, peer, and developmental autonomy (Task V).',
            'Evidence base: Diamond et al. (2010, JAACAP) showed significantly greater and faster reductions in suicidal ideation and higher clinical recovery rates (87% vs. 51.7% at post-treatment) compared to enhanced usual care.'
          ],
          developmental: {
            child:
              'Ages 6–11: While manualized ABFT targets adolescents, its repair logic translates to caregiver-led co-regulation repair: coaching parents first in private to own angry ruptures cleanly ("I yelled earlier and scared you—you didn’t deserve that; I’m going to work on keeping my voice calm").',
            adolescent:
              'Ages 12–17: Execute the full 5-Task ABFT sequence while maintaining a clear confidentiality architecture ("headlights, not transcripts") so the teen trusts Task II preparation without parents feeling shut out or blamed during Task III.',
            young_adult:
              'Ages 18–26 (ABFT-YA): Adapt Task IV and Task V for emerging adults returning from crisis or psychiatric hospitalization—balancing safe-haven emotional repair with explicit adult boundaries around privacy, living autonomy, and differentiation from enmeshed monitoring.'
          },
          evidenceCitation:
            'Diamond, G. S., Wintersteen, M. B., Brown, G. K., et al. (2010). Attachment-Based Family Therapy for Adolescents With Suicidal Ideation: A Randomized Controlled Trial. JAACAP, 49(2), 122–131; Diamond, G. S., Diamond, G. M., & Levy, S. A. (2014). Attachment-Based Family Therapy for Depressed Adolescents (APA).',
          clinicalPearl:
            'Never launch a conjoint attachment repair conversation (Task IV) until Task III has genuinely lowered parental defensiveness—an unprepared parent who counter-attacks turns an attempted repair into an in-session re-traumatization.'
        },
        {
          id: 'family-3-ex-2',
          type: 'sequence',
          ageBand: 'adolescent',
          title: 'Sequencing Guy Diamond’s Five ABFT Treatment Tasks',
          scenario:
            'Elena, 16, has major depression and recent passive suicidal ideation. Her parents bring her in arguing about her declining grades, late-night phone use, and "constant attitude," while Elena stares at the floor silently.',
          instruction:
            'Arrange the five ABFT clinical tasks in their exact therapeutic sequence.',
          orderedSteps: [
            {
              id: 'f3-2-s1',
              text: 'Task I (Relational Reframe): Shift the conjoint focus from Elena’s grades/symptoms to what blocks her from turning to her parents for comfort when she feels hopeless.',
              hint: 'Establishes relationship repair—not symptom policing—as the shared treatment contract.'
            },
            {
              id: 'f3-2-s2',
              text: 'Task II (Adolescent Alliance): Meet individually with Elena to map her core attachment hurts (feeling only valued for achievement) and prepare her to voice vulnerable pain.',
              hint: 'Build teen trust and clarity around the attachment narrative first.'
            },
            {
              id: 'f3-2-s3',
              text: 'Task III (Parent Alliance): Meet individually with parents to explore their own stress and attachment histories, softening defensiveness and coaching empathic listening.',
              hint: 'Critical emotional preparation so parents can hold Elena’s pain without rebutting.'
            },
            {
              id: 'f3-2-s4',
              text: 'Task IV (Attachment Repair Conversation): Bring the family back together so Elena shares her hurt directly and her parents respond with curiosity, validation, and accountability.',
              hint: 'The corrective emotional experience that rebuilds the safe haven.'
            },
            {
              id: 'f3-2-s5',
              text: 'Task V (Promoting Autonomy): Leverage the newly repaired secure base to collaboratively tackle school re-engagement, peer life, and relapse-prevention boundaries.',
              hint: 'Behavioral and developmental competency follows emotional repair.'
            }
          ],
          rationale:
            'ABFT’s clinical power lives in its structure: Task I creates consent for relational work, Tasks II and III serve as separate "backstage rehearsals" that disarm blame and defensiveness, making Task IV safe enough for genuine corrective attachment repair before Task V tackles functional autonomy.',
          reviewPrompt: 'Why does ABFT place Task V (Promoting Autonomy/Competency) AFTER Task IV rather than starting therapy with behavioral problem-solving around grades and routines?',
          reviewAnswer: 'When attachment trust is ruptured, behavioral negotiations degenerate into power struggles or withdrawal; repairing the secure base first gives the teen emotional safety to accept support and engage in autonomous functioning.'
        },
        {
          id: 'family-3-ex-3',
          type: 'dialogue',
          ageBand: 'adolescent',
          clientLabel: 'Mother of Mateo, 15 — MDD, withdrawal & passive SI',
          sessionContext:
            'First conjoint session (Task I). Mateo sits slumped in a hoodie staring at his sneakers. His mother looks exhausted and frustrated as she opens the session.',
          clientQuote:
            'Honestly, Doctor, I’m at my wit’s end. He sleeps all day, ignores his schoolwork, snaps whenever I ask how he is, and last week the counselor called saying he wished he wouldn’t wake up. I need you to fix his depression and get him motivated again.',
          prompt:
            'Which therapist intervention executes a true ABFT Task I Relational Reframe without blaming the mother or capitulating to an individual "fix-the-kid" contract?',
          options: [
            {
              id: 'f3-3-a',
              label: '"Hearing your son say he wishes he wouldn’t wake up is terrifying for any mom—and Mateo, it sounds like you’re carrying a heavy weight completely alone. Before we even touch grades, I’m struck by something painful: when Mateo feels that low, what gets in the way of him coming to you for comfort? Would you both be open to working on rebuilding that bridge first?"',
              sublabel: 'True ABFT Relational Reframe',
              isCorrect: true,
              rationale:
                'Validates the mother’s terror and love (joining without blaming), acknowledges Mateo’s solitary burden, and pivots cleanly from behavioral symptom policing to the attachment breach—inviting explicit family buy-in for relational repair.'
            },
            {
              id: 'f3-3-b',
              label: '"I hear how worried you are. Let’s spend the first month working individually with Mateo on behavioral activation, sleep hygiene, and cognitive restructuring to lift his mood."',
              sublabel: 'Individual Medical-Model Capitulation',
              isCorrect: false,
              rationale:
                'Accepts the family’s "fix the broken teen" frame. While CBT skills have value, leaving the parent-teen rupture unaddressed keeps Mateo emotionally isolated at home and misses ABFT’s core relational mechanism.'
            },
            {
              id: 'f3-3-c',
              label: '"Mom, when you focus so heavily on schoolwork and sleep, it probably makes Mateo feel criticized and unseen—which is why he shuts you out. Can we look at how your pressure contributes to his depression?"',
              sublabel: 'Premature Parent-Blaming Confrontation',
              isCorrect: false,
              rationale:
                'Triggers instant parental shame and defensiveness in Session 1. ABFT never blames parents for causing depression; it frames the parent as the potential medicine and explores ruptures compassionately in Task III.'
            },
            {
              id: 'f3-3-d',
              label: '"It sounds like communication has broken down. Let’s teach you two ‘I-statements’ and active listening rules right now so you can talk about homework without arguing."',
              sublabel: 'Premature Surface Communication Skills',
              isCorrect: false,
              rationale:
                'Generic communication drills miss the underlying attachment wound and typically feel mechanical or patronizing to a depressed, suicidal adolescent who doubts his mother truly wants to hear his pain.'
            }
          ],
          takeaway:
            'A masterful Task I Relational Reframe holds both the parent’s love/fear and the teen’s isolation simultaneously—reframing the parent from frustrated enforcer into the irreplaceable safe haven.',
          reviewPrompt: 'What is the signature clinical question that anchors ABFT Task I (the Relational Reframe)?',
          reviewAnswer: 'Shifting from "How do we fix this teen’s symptoms?" to "When your teen feels so overwhelmed they want to disappear, what gets in the way of them coming to you for comfort—and do you want to repair that bridge?"'
        },
        {
          id: 'family-3-ex-4',
          type: 'spotter',
          ageBand: 'adolescent',
          title: 'Spotting Premature Task IV Launch During Parent Preparation',
          context:
            'You are in an individual Task III parent-alliance session with the mother of Chloe, 16 (recovering from a suicide attempt, deeply hurt by years of parental dismissal after her parents’ divorce). You are deciding whether to schedule the conjoint Task IV attachment conversation next week.',
          instruction:
            'Identify the single segment where the therapist makes a critical ABFT process error by rushing past unresolved parental defensiveness.',
          segments: [
            {
              id: 'f3-4-seg1',
              speaker: 'Parent',
              text: 'I worked two jobs after the divorce to keep a roof over her head. If she sits in here next week and tells me I "wasn’t emotionally there," I’m going to lose it—she has no idea how much I sacrificed.',
              isError: false,
              explanation:
                'Clear clinical marker of raw parental pain, exhaustion, and active defensiveness—the exact material Task III is built to process.'
            },
            {
              id: 'f3-4-seg2',
              speaker: 'Therapist',
              text: 'You carried an enormous load all by yourself after the divorce, and nobody checked in on how depleted you were. Hearing that Chloe still felt lonely feels like a slap in the face after everything you gave up.',
              isError: false,
              explanation:
                'Strong Task III empathy that validates the mother’s own unmet attachment/support needs, creating safety to soften.'
            },
            {
              id: 'f3-4-seg3',
              speaker: 'Therapist',
              text: 'Still, Chloe is ready to talk, so let’s go ahead and bring her in next Tuesday for the repair session—I’ll just remind you to bite your tongue and nod when she brings up the divorce.',
              isError: true,
              explanation:
                'CLINICAL ERROR: Launching Task IV while the parent is still fiercely defensive and relying on behavioral compliance ("bite your tongue and nod") sets up an iatrogenic rupture. In ABFT, Task III continues until the parent genuinely shifts from self-defense to authentic emotional curiosity about their teen’s experience—even if that takes an extra parent-only session.'
            },
            {
              id: 'f3-4-seg4',
              speaker: 'Note',
              text: 'Alternative Task III move: Explore the mother’s own childhood experience of never having her pain heard, helping her distinguish "Chloe needed more comfort" from "I was a terrible mother," and role-play empathic listening before scheduling Task IV.',
              isError: false,
              explanation:
                'Correctly captures the emotional transformation required to make Task IV a genuine corrective attachment experience.'
            }
          ],
          correction:
            'Hold Task IV for another week and stay in Task III: explore the mother’s own history of unacknowledged sacrifice, separate intent ("I worked two jobs because I loved her") from impact ("and she still felt scared and alone at 11"), and rehearse non-defensive empathy until she feels genuinely ready to receive Chloe’s hurt.',
          reviewPrompt: 'What is the clinical readiness criterion for moving from ABFT Task III (Parent Alliance) into Task IV (Conjoint Attachment Repair)?',
          reviewAnswer: 'The parent has genuinely shifted from defensiveness/counter-blame into emotional openness and curiosity—able to hear their teen’s pain as a bid for closeness rather than an indictment of their sacrifices.'
        },
        {
          id: 'family-3-ex-5',
          type: 'match',
          ageBand: 'adolescent',
          title: 'Balancing Adolescent Confidentiality & Parent Engagement',
          instruction:
            'Match each high-pressure confidentiality dilemma in teen family work to the alliance-preserving clinical maneuver that protects teen trust without alienating caregivers.',
          pairs: [
            {
              id: 'f3-5-p1',
              cue: 'Parent corners you post-session demanding to know verbatim what their 16-year-old said about vaping and dating',
              target: 'Hold the "headlights, not transcripts" boundary: share broad treatment themes/process while validating parental care and declining verbatim leaks'
            },
            {
              id: 'f3-5-p2',
              cue: '15-year-old discloses non-imminent passive SI and begs you never to tell her parents because "Mom will freak out"',
              target: 'Co-author a structured disclosure bridge: validate her fear, clarify safety transparency, rehearse how SHE wants to tell Mom in-session while you buffer Mom’s reaction'
            },
            {
              id: 'f3-5-p3',
              cue: 'Parents feel shut out and threaten to terminate therapy after 4 teen-only sessions with zero caregiver contact',
              target: 'Schedule a dedicated parent-alliance check-in (with teen’s awareness) to elicit parents’ observations and coach their emotional role without disclosing teen secrets'
            },
            {
              id: 'f3-5-p4',
              cue: 'Intake session with a wary 14-year-old and anxious parents before individual work begins',
              target: 'Establish an explicit tripartite confidentiality contract upfront defining routine privacy, exact safety overrides, and how collaborative updates will work'
            }
          ],
          rationale:
            'Adolescent therapy fails at both extremes: acting as a "parent informant" destroys teen honesty, while shutting parents out creates systemic sabotage and unmonitored risk. Transparent upfront contracts and co-authored disclosures preserve dual alliance.',
          reviewPrompt: 'What does the "headlights, not transcripts" rule mean when updating parents of an adolescent client?',
          reviewAnswer: 'Keep parents oriented to broad therapeutic themes, safety status, and ways they can support progress ("headlights") without divulging the teen’s confidential verbatim disclosures ("transcripts").'
        },
        {
          id: 'family-3-ex-6',
          type: 'differential',
          ageBand: 'young_adult',
          vignetteTitle: 'Post-Crisis Medical Leave With Asymmetric Parental Dynamics (ABFT-YA)',
          presentation:
            'Sora, 19, returned home on medical leave from college three weeks after an impulsive overdose following a breakup and academic probation. Her mother insists on reading Sora’s text messages nightly, tracks her phone GPS constantly, and sleeps outside her door; her father has barely spoken to her since discharge beyond asking when she will re-enroll. Sora tells you privately, "I want to feel close to them again, but Mom is suffocating me and Dad acts like I embarrassed the family."',
          keySignals: [
            'Safety stabilized: outpatient safety plan active, no current intent/plan, engaging well in therapy',
            'Mother’s hyper-vigilant intrusion stems from acute terror of losing Sora—functioning as enmeshed surveillance rather than safe-haven support',
            'Father’s silence reflects shame/helplessness masking grief and fear, experienced by Sora as rejection',
            'Developmental stage (19): requires re-establishing emotional safe haven WITHOUT regressing into adolescent/child loss of privacy'
          ],
          prompt:
            'Which clinical sequencing best integrates ABFT-YA attachment repair with developmentally appropriate emerging-adult differentiation?',
          options: [
            {
              id: 'f3-6-a',
              label: 'Use Task III parent preparation separately with both parents—helping Mom channel terror from surveillance into agreed safety check-ins and helping Dad soften shame into warmth—before facilitating Task IV repair AND Task V adult-privacy boundaries.',
              sublabel: 'Differentiated ABFT-YA Sequencing',
              isCorrect: true,
              rationale:
                'Honors both the attachment need AND the emerging-adult developmental task. Mother’s enmeshment is driven by uncontained post-attempt trauma; coaching her in Task III to replace secret text-reading with transparent, mutually agreed safety agreements lowers Sora’s suffocation while keeping Mom regulated. Simultaneously, helping Dad surface grief beneath his withdrawal prepares for genuine Task IV repair and Task V autonomy.'
            },
            {
              id: 'f3-6-b',
              label: 'Bring all three together immediately in Session 2 so Sora can confront her mother’s text-reading and her father’s coldness directly.',
              sublabel: 'Unprepared Conjoint Confrontation',
              isCorrect: false,
              rationale:
                'Without Task III preparation, Mom will defensively invoke the suicide attempt ("I’m only reading your texts to keep you alive!") and Dad will retreat further into stonewalling, deepening Sora’s hopelessness.'
            },
            {
              id: 'f3-6-c',
              label: 'Recommend Sora move back to campus or an apartment immediately since parental involvement at age 19 inherently undermines autonomy.',
              sublabel: 'Premature Pseudo-Independence',
              isCorrect: false,
              rationale:
                'Confuses healthy differentiation with emotional cutoff. Pushing a recently suicidal 19-year-old out of her family system before repairing the safe haven leaves her vulnerable to relapse and isolation.'
            },
            {
              id: 'f3-6-d',
              label: 'Endorse the mother’s nightly text-reading and GPS monitoring as necessary suicide prevention until Sora has been symptom-free for six months.',
              sublabel: 'Endorsing Trauma-Driven Surveillance',
              isCorrect: false,
              rationale:
                'Unilateral covert/intrusive phone surveillance in a 19-year-old destroys trust, drives distress underground (youth simply use alternate channels or stop disclosing), and substitutes false control for genuine relational safety planning.'
            }
          ],
          takeaway:
            'In ABFT for emerging adults (18–26), safe-haven connection and adult privacy are complementary: dissolve trauma-driven parental surveillance in Task III so Task IV repair and Task V differentiation can thrive together.',
          reviewPrompt: 'How must ABFT be adapted when working with a 19-year-old returning home after a suicidal crisis to an enmeshed parent?',
          reviewAnswer: 'Address the parent’s post-crisis terror in Task III so surveillance (reading texts, constant tracking) is replaced with transparent, mutually agreed safety protocols, preserving emerging-adult privacy alongside attachment repair.'
        }
      ]
    },

    // =========================================================================
    // UNIT 4: HIGH-CONFLICT CO-PARENTING & SCHOOL ECOSYSTEM ADVOCACY
    // =========================================================================
    {
      id: 'family-4',
      trackId: 'family',
      unitNumber: 4,
      title: 'High-Conflict Co-Parenting & School Ecosystem Advocacy',
      subtitle: 'Triangulation-proof neutrality, forensic boundaries & competence-building 504/IEP plans',
      estimatedMinutes: 11,
      xpReward: 160,
      ageBands: ['child', 'adolescent', 'young_adult'],
      masteryLevel: 'Expert Synthesis',
      exercises: [
        {
          id: 'family-4-ex-1',
          type: 'concept',
          title: 'Systemic Neutrality in High-Conflict Divorce & Exposure-Aligned School Plans',
          eyebrow: 'Ecosystemic Synthesis · AFCC, APA & Kearney MTSS',
          coreMechanism:
            'Children and adolescents do not recover in clinical vacuums—they live across two dominant ecosystems: co-parenting households and schools. In high-conflict divorce, treating clinicians face relentless gravitational pull toward triangulation, splitting, and forensic role creep; protecting the child requires strict adherence to treating-role boundaries (APA Forensic Guidelines; AFCC Court-Involved Therapy Guidelines), symmetric written communication with both legal custodians, and holding the child’s nervous system—never either parent’s legal narrative—as the sole client. Simultaneously, in schools, well-intentioned 504/IEP accommodations frequently backfire by institutionalizing avoidance (unlimited nurse visits, parent texting, permanent presentation exemptions). Applying Kearney & Graczyk’s Multi-Tiered System of Supports (MTSS) for school attendance transforms 504 plans from escape hatches into graduated, competence-building scaffolds.',
          clinicalBullets: [
            'Treating vs. Forensic Firewall: A treating child psychologist must NEVER issue custody, visitation, or parental-fitness recommendations—doing so violates multiple-relationship ethics (APA Standard 3.05; AFCC Guidelines) because clinical data is inherently one-sided and therapeutic alliance destroys forensic objectivity.',
            'Anti-Triangulation Protocol: Verify legal custody decrees and obtain BOTH joint legal custodians’ informed consent prior to intake; copy both parents on scheduling and substantive updates; decline "off-the-record" alliance-building against the other parent.',
            'Functional Assessment of School Refusal (Kearney): Distinguish the 4 maintaining functions—(1) avoidance of negative affect, (2) escape from aversive social/evaluative situations, (3) attention/separation reassurance from caregivers, and (4) tangible reinforcement outside school (screens, sleep, comfort).',
            'Competence-Building vs. Avoidance-Cementing 504s: Every anxiety accommodation should be time-limited, return-to-class oriented, paired with a measurable approach ladder, and scheduled for systematic fading—never permanent removal from core developmental demands.'
          ],
          developmental: {
            child:
              'Ages 6–11: Protect children from loyalty binds ("You never have to choose sides or carry messages between Mom and Dad") and build warm, brisk school arrival handoffs with a designated school adult so prolonged parent goodbyes cease.',
            adolescent:
              'Ages 12–17: Involve the teen transparently in co-designing 504/IEP scaffolds (e.g., discreet 5-minute reset pass rather than embarrassing public intervention) and shield teens from being used as courtroom witnesses by clarifying non-forensic clinical limits upfront.',
            young_adult:
              'Ages 18–26: Transition from parent-driven IDEA/IEP advocacy to student-owned ADA university disability accommodations—resisting permanent "remote-only/asynchronous" exemptions for anxiety that institutionalize agoraphobic avoidance instead of scaffolding campus engagement.'
          },
          evidenceCitation:
            'AFCC (2022). Guidelines for Court-Involved Therapy; APA (2013). Specialty Guidelines for Forensic Psychology; Kearney, C. A., & Graczyk, P. A. (2020). A Multidimensional, Multi-tiered System of Supports Model to Promote School Attendance and Address School Absenteeism. Clinical Child and Family Psychology Review, 23, 316–337.',
          clinicalPearl:
            'Ask two acid-test questions across ecosystems: in divorce, "Does this action protect the child from loyalty binds without crossing into a forensic opinion?"—and in schools, "Does this 504 accommodation build approach competence or institutionalize escape?"'
        },
        {
          id: 'family-4-ex-2',
          type: 'spotter',
          ageBand: 'child',
          title: 'Spotting Forensic Role Creep in High-Conflict Divorce',
          context:
            'You have been the treating psychologist for Ava, 10, for 5 months following her parents’ acrimonious divorce (joint legal custody). Mother emails asking for a brief treatment letter ahead of an upcoming custody modification hearing.',
          instruction:
            'Identify the single segment where the treating psychologist commits a serious ethical and forensic boundary violation.',
          segments: [
            {
              id: 'f4-2-seg1',
              speaker: 'Note',
              text: 'Chart check: Both parents hold joint legal custody and signed the Court-Involved Therapy Informed Consent at intake clarifying that the clinician serves strictly in a treating—not forensic custody-evaluation—role.',
              isError: false,
              explanation:
                'Gold-standard upfront boundary documentation compliant with AFCC Court-Involved Therapy Guidelines.'
            },
            {
              id: 'f4-2-seg2',
              speaker: 'Therapist',
              text: '(Email copied to both parents) "With signed consent, I can provide a brief, factual treatment summary outlining Ava’s dates of attendance, presenting anxiety symptoms, and general treatment goals to both parents equally."',
              isError: false,
              explanation:
                'Proper symmetric communication offering factual clinical data without taking sides or rendering legal opinions.'
            },
            {
              id: 'f4-2-seg3',
              speaker: 'Therapist',
              text: '(Letter to Mother’s attorney) "Given Ava’s reported stomachaches on Sunday mornings before transitioning to her father’s house, it is my clinical recommendation that overnight weekend visits with Father be suspended in favor of alternating Sunday afternoon dinners."',
              isError: true,
              explanation:
                'CLINICAL/ETHICAL ERROR: Textbook forensic role creep (APA Standard 3.05 / AFCC Guidelines). A treating therapist has not conducted a multi-method custody evaluation of both parents, cannot reliably separate transition anxiety or loyalty binds from parental unfitness based solely on child self-report, and compromises Ava’s safe therapeutic space by becoming an adversarial weapon in court.'
            },
            {
              id: 'f4-2-seg4',
              speaker: 'Therapist',
              text: '(In parent consultation) "My goal is helping Ava’s nervous system handle transitions smoothly between both of her homes, and I’d love to work with each of you on predictable Sunday handoff routines."',
              isError: false,
              explanation:
                'Exemplifies neutral, child-centered systemic alignment that refuses triangulation.'
            }
          ],
          correction:
            'Decline to make custody or parenting-time recommendations in writing or testimony: "As Ava’s treating psychologist, my role is strictly therapeutic; ethical guidelines prohibit me from making custody or visitation recommendations. If the court requires recommendations regarding parenting time, an independent forensic custody evaluator should be appointed."',
          reviewPrompt: 'Why do APA and AFCC guidelines prohibit a child’s treating psychologist from making custody or visitation recommendations?',
          reviewAnswer: 'Treating clinicians lack balanced, multi-source forensic data across both households, hold a therapeutic alliance bias, and destroy the child’s neutral safe haven the moment they enter an adversarial custody dispute.'
        },
        {
          id: 'family-4-ex-3',
          type: 'match',
          ageBand: 'child',
          title: 'Redesigning Avoidance-Cementing 504 Plans into Competence Scaffolds',
          instruction:
            'Match each commonly requested iatrogenic 504 accommodation with its exposure-aligned, competence-building redesign.',
          pairs: [
            {
              id: 'f4-3-p1',
              cue: '"Unlimited nurse visits and parent pickup whenever child reports stomachache"',
              target: '5-minute calm nurse check with non-reinforcing return-to-class script; parent pickup strictly limited to objective medical criteria (e.g., fever >100.4°F)'
            },
            {
              id: 'f4-3-p2',
              cue: '"Permanently exempt from all oral presentations and class participation"',
              target: 'Graded presentation ladder (video recording -> teacher-only -> pair -> small group -> class) with quarterly step-up benchmarks'
            },
            {
              id: 'f4-3-p3',
              cue: '"Child permitted to text or call parent from hallway whenever anxious"',
              target: 'Device stored in office; brief 3-minute check-in with designated school point person using a grounding cue card before re-entering class'
            },
            {
              id: 'f4-3-p4',
              cue: '"Open-ended extended deadlines with no in-class initiation support"',
              target: 'Chunked 10-minute work sprints with a discrete teacher start-check and planned fading as task-initiation stamina builds'
            }
          ],
          rationale:
            'Effective school advocacy honors real functional impairment while refusing to codify negative reinforcement into federal legal documents. Every 504 support should point back toward the classroom and progressive mastery.',
          reviewPrompt: 'What distinguishes a competence-building 504 accommodation for anxiety from an avoidance-cementing accommodation?',
          reviewAnswer: 'Competence-building accommodations are time-limited, return-to-class oriented, scaffolded in graded steps, and scheduled to fade—whereas avoidance-cementing ones provide open-ended escape or permanent exemption from feared tasks.'
        },
        {
          id: 'family-4-ex-4',
          type: 'dialogue',
          ageBand: 'adolescent',
          clientLabel: 'Divorced father of Riley, 13 — High-conflict co-parenting',
          sessionContext:
            'You are holding a routine parent check-in call with Riley’s father. Both parents have been locked in post-decree litigation for two years, and Riley presents with severe generalized anxiety and loyalty-bind distress.',
          clientQuote:
            'Look, just between us—you’re a trained psychologist, you can obviously see her mom is causing this anxiety by coddling her and letting her skip school on Mom’s days, right? My lawyer wants to know if you’ll document in your chart that Mom is sabotaging treatment.',
          prompt:
            'How do you respond to neutralize triangulation, maintain strict neutrality, and keep Father engaged productively in Riley’s treatment?',
          options: [
            {
              id: 'f4-4-a',
              label: '"I hear how frustrating it feels when you see different rules across homes and worry Riley’s falling behind. Because Riley needs this office to be the one place free of court conflict, I don’t keep off-the-record alliances or document blame against either parent—and I share the same clinical guidance on school routines with both of you. What I can help with right now is what’s 100% in your control on your parenting days."',
              sublabel: 'Neutral, Child-Centered Boundary + Pivot to Agency',
              isCorrect: true,
              rationale:
                'Validates Father’s underlying protective concern without agreeing with his indictment of Mother, transparently declines secrecy and court weaponization, reaffirms symmetric treatment of both parents, and pivots cleanly to Father’s own sphere of influence.'
            },
            {
              id: 'f4-4-b',
              label: '"I can definitely see why her mom letting her stay home is making things harder for Riley, though ethically I can’t put that in a letter for your lawyer."',
              sublabel: 'Covert Coalition / Splitting Leak',
              isCorrect: false,
              rationale:
                'Fatal triangulation error. Even a mild offhand validation against Mother ("I can see why her mom is making things harder") will be quoted verbatim in Father’s next affidavit or repeated to Riley, detonating your alliance with Mother and dragging you into court.'
            },
            {
              id: 'f4-4-c',
              label: '"I told you at intake not to bring your divorce battle into my office. If you keep trying to use me against her mother, I’ll have to terminate Riley’s care."',
              sublabel: 'Defensive / Punitive Shutdown',
              isCorrect: false,
              rationale:
                'Alienates Father unnecessarily, frames him as the enemy, and risks triggering him to revoke joint legal consent—ending Riley’s therapy altogether.'
            },
            {
              id: 'f4-4-d',
              label: '"It sounds like you and Riley’s mom really need to get on the same page—let’s schedule a joint co-parenting session next week so I can help you two resolve your disagreements."',
              sublabel: 'Misjudged Conjoint Co-Parenting in Active Litigation',
              isCorrect: false,
              rationale:
                'In active high-conflict litigation, pulling warring ex-spouses into unplanned conjoint sessions with the child’s therapist often escalates hostility and blurs roles into co-parenting mediation; parallel, symmetric parent coaching (or referral to a dedicated parenting coordinator) is far safer.'
            }
          ],
          takeaway:
            'In high-conflict divorce, assume every sentence you speak to one parent could be read aloud in family court—validate parental worry without ever validating parental blame, and redirect each parent to their own sphere of influence.',
          reviewPrompt: 'What is the "courtroom litmus test" for clinician speech during separate parent check-ins in high-conflict divorce?',
          reviewAnswer: 'Never say anything to one parent that you would be unwilling to have read verbatim in front of the other parent and a judge; validate concern for the child without endorsing blame of the co-parent.'
        },
        {
          id: 'family-4-ex-5',
          type: 'sequence',
          ageBand: 'child',
          title: 'Engineering an Exposure-Aligned School Re-Entry & 504 Plan',
          scenario:
            'A 10-year-old has missed 4 consecutive weeks of 5th grade due to separation anxiety and somatic stomachaches. Parents, the principal, and the school counselor are requesting your roadmap.',
          instruction:
            'Order the 5 systemic steps for launching a durable, exposure-aligned school re-entry plan.',
          orderedSteps: [
            {
              id: 'f4-5-s1',
              text: 'Obtain signed two-way ROI and conduct a functional assessment of school refusal (Kearney’s 4 functions: affect avoidance, social/evaluative escape, separation reassurance, home tangible gain).',
              hint: 'Map what actually maintains the absence across both home and school.'
            },
            {
              id: 'f4-5-s2',
              text: 'Strip out hidden daytime reinforcement at home during missed school hours (no screens, gaming, cozy outings, or high-attention caregiver lounging).',
              hint: 'Neutralize tangible/attention secondary gains before re-entry day.'
            },
            {
              id: 'f4-5-s3',
              text: 'Design a brisk, warm 2-minute arrival handoff to a designated school point person, eliminating prolonged parent lingering at the classroom door.',
              hint: 'Replace parental accommodation at the doorway with predictable school warmth.'
            },
            {
              id: 'f4-5-s4',
              text: 'Implement a graded in-school approach ladder backed by time-limited, return-to-class 504 scaffolds (e.g., 5-minute regulation pass—no open-ended nurse escape or early pickups).',
              hint: 'Build distress tolerance inside the building rather than escaping it.'
            },
            {
              id: 'f4-5-s5',
              text: 'Track daily arrival latency and class-time minutes, systematically fading 504 scaffolds as independent tolerance consolidates.',
              hint: 'Treat school accommodations as temporary casts, not permanent crutches.'
            }
          ],
          rationale:
            'School re-entry fails when clinicians treat anxiety solely in the therapy office while home remains rewarding (iPads/Mom) and the school doorway remains chaotic. Synchronizing home de-reinforcement, clean handoffs, and approach-oriented 504 scaffolding restores attendance rapidly.',
          reviewPrompt: 'Why must daytime home reinforcement (screens, relaxed privileges, high caregiver attention) be removed BEFORE launching a school re-entry plan?',
          reviewAnswer: 'If staying home remains comfortable, stimulating, or socially rewarding, it creates competing positive reinforcement that dramatically increases the child’s resistance to confronting school anxiety.'
        },
        {
          id: 'family-4-ex-6',
          type: 'differential',
          ageBand: 'young_adult',
          vignetteTitle: 'Permanent Remote-Class ADA Request for Panic & Social Anxiety',
          presentation:
            'Priya, 19, a college sophomore with panic disorder and social anxiety, has avoided in-person lectures for 3 weeks after having a panic attack in a 200-seat hall. She brings you a university Disability Services form asking you to certify a permanent accommodation for "100% asynchronous remote attendance and exemption from all in-person exams and group work." Her parents call leaving an urgent voicemail: "Please just sign it so she doesn’t lose her scholarship!"',
          keySignals: [
            'No medical contraindication to campus attendance; panic attacks are classic anxiety-driven interoceptive/agoraphobic avoidance',
            'Priya has already stopped going to the dining hall and gym since avoiding class (avoidance generalization accelerating)',
            'She has not yet initiated structured ERP/interoceptive exposure',
            'University Disability Services also offers targeted, functional in-person supports (aisle/back-row seating, brief step-out pass, reduced-distraction testing room)'
          ],
          prompt:
            'What is the most clinically sound, developmentally protective response to Priya’s ADA documentation request?',
          options: [
            {
              id: 'f4-6-a',
              label: 'Decline permanent 100% remote exemption while validating Priya’s panic; collaborate directly with Priya (not via parents) to recommend targeted in-person ADA scaffolding (aisle seating, brief reset pass, temporary flexibility tied to active ERP/exposure re-entry).',
              sublabel: 'Approach-Aligned ADA Scaffolding + Adult Autonomy',
              isCorrect: true,
              rationale:
                'Signing a permanent remote-exemption form for panic disorder is clinically iatrogenic—it codifies agoraphobic avoidance, accelerates functional constriction (already spreading to the dining hall and gym), and deprives Priya of corrective inhibitory learning. Collaborating directly with Priya (honoring her adult HIPAA privacy rather than capitulating to parental urgency) on targeted in-person scaffolds protects her GPA while keeping campus life accessible.'
            },
            {
              id: 'f4-6-b',
              label: 'Sign the permanent asynchronous remote accommodation immediately to protect her scholarship and reduce acute distress, planning to discuss exposure later in the semester.',
              sublabel: 'Avoidance-Cementing Sign-Off',
              isCorrect: false,
              rationale:
                'Once a panic-avoidant young adult secures blanket remote exemption, motivation for challenging in-person exposure collapses and agoraphobia typically entrenches across semesters, jeopardizing graduation and career entry.'
            },
            {
              id: 'f4-6-c',
              label: 'Refuse to sign ANY ADA accommodations because any campus support constitutes a safety behavior that undermines exposure therapy.',
              sublabel: 'Rigid Exposure Purism',
              isCorrect: false,
              rationale:
                'Over-corrects into clinical rigidity. Modest, time-limited ADA scaffolds (like aisle seating or a brief reset pass with a planned fade-out) can act as a bridge into in-person classrooms when the alternative is total withdrawal or academic failure.'
            },
            {
              id: 'f4-6-d',
              label: 'Call Priya’s parents back first to negotiate a compromise plan before presenting it to Priya.',
              sublabel: 'HIPAA & Emerging-Adult Autonomy Violation',
              isCorrect: false,
              rationale:
                'Priya is a 19-year-old legal adult. Coordinating behind her back with her parents breaches HIPAA (absent explicit ROI) and undermines the exact developmental self-advocacy ADA services are meant to build.'
            }
          ],
          takeaway:
            'Across K–12 504s and college ADA offices alike, refuse to let clinical letters certify permanent avoidance; advocate for targeted, fadeable scaffolds that keep the young adult moving into—not away from—their life.',
          reviewPrompt: 'Why is certifying permanent asynchronous remote classes for a college student with panic disorder usually iatrogenic, and what is the better ADA alternative?',
          reviewAnswer: 'Blanket remote exemption institutionalizes agoraphobic avoidance and accelerates functional contraction; better alternatives are targeted in-person scaffolds (aisle seating, brief reset pass, temporary step-up attendance bridge) paired with active interoceptive/in-vivo exposure.'
        }
      ]
    }
  ],

  // ===========================================================================
  // 4-STAGE CASE SIMULATION: NORA, 9 (SPACE + SCHOOL RE-ENTRY + 504 ALIGNMENT)
  // ===========================================================================
  caseSimulation: {
    id: 'case-family-1',
    trackId: 'family',
    title: 'The Empty Chair in the Waiting Room',
    clientProfile: 'Nora, 9 (4th grade) — Severe separation anxiety & 3-week school refusal',
    ageBand: 'child',
    setting: 'Outpatient Child & Family Psychology Practice + Elementary School 504 Team',
    presentingProblem:
      'Nora has refused school for 3 consecutive weeks following a minor stomach virus. She refuses to exit the minivan for her intake appointment, insists both parents sleep beside her nightly, and on her last attempted half-day sent 22 frantic smartwatch/nurse texts before Mom picked her up at 10:15 AM.',
    modalitiesIntegrated: [
      'SPACE (Lebowitz)',
      'Non-Violent Resistance (Omer)',
      'Functional School Re-Entry (Kearney)',
      'Competence-Building 504 Scaffolding'
    ],
    difficulty: 'Master Clinician',
    xpReward: 250,
    stages: [
      {
        id: 'case-f1-stage-1',
        stageLabel: 'Stage 1 · Session 1 — The Parking Lot Standstill',
        narrative:
          'Ten minutes past the intake start time, Nora’s parents hurry into your office looking flushed and defeated. Nora is sitting in their parked minivan with her grandmother, sobbing and gripping the seatbelt while refusing to walk into the clinic. Mother whispers, "We promised her ice cream if she’d just sit in your waiting room and she still panicked. Should we reschedule, or can you come out to the car and coax her in?"',
        clinicalData: [
          'SCARED–Parent Report: 48 (severe separation & somatic subscales)',
          'Family Accommodation Scale–Anxiety (FASA): 32/36 (extreme)',
          'School attendance: 0 full days in past 3 weeks; last half-day involved 22 nurse/smartwatch texts before 10:15 AM parent pickup',
          'Nighttime: Both parents alternate sleeping in Nora’s bed every night; daytime home routine includes open iPad access on the couch'
        ],
        decisionPrompt:
          'How do you respond in this pivotal first 5 minutes when the identified child refuses to cross your threshold?',
        options: [
          {
            id: 'cf1-s1-opt2',
            approachTag: 'Parking-Lot Play Coaxing',
            therapistAction:
              'Grab a fidget toy and walk out to the minivan for 20 minutes to sit on the curb, reassure Nora you won’t make her talk about school, and coax her into the office next week.',
            quality: 'partial',
            allianceDelta: 1,
            skillDelta: 0,
            clientResponse:
              'Nora cracks the car window two inches and takes the fidget, but pulls the door shut the moment you mention coming inside next Tuesday. Parents spend the remaining 25 minutes worried about how to get her back into the car next week.',
            supervisorNote:
              'Warm and well-intended, yet clinically costly here: parking-lot coaxing models high-effort accommodation around Nora’s refusal, burns intake momentum, and keeps parents believing therapy cannot begin until a frightened 9-year-old consents.'
          },
          {
            id: 'cf1-s1-opt1',
            approachTag: 'Unilateral SPACE Entry',
            therapistAction:
              'Confirm Nora is calm and safely supervised with her grandmother, welcome both parents directly into the office, normalize child therapy refusal, cite SPACE’s JAMA Psychiatry non-inferiority evidence to individual CBT, and immediately begin mapping the Family Accommodation Chart.',
            quality: 'optimal',
            allianceDelta: 2,
            skillDelta: 2,
            clientResponse:
              'Both parents visibly exhale—Mother tears up with relief: "Wait—you mean we don’t have to drag her kicking and screaming into therapy for this to actually work? We’ve been feeling like total failures."',
            supervisorNote:
              'Masterful systemic pivot. Ensuring Nora is safely supervised (grandmother in the car) while welcoming parents into parent-only SPACE immediately breaks the helplessness trap, prevents an iatrogenic power struggle in the parking lot, and targets the FASA 32/36 accommodation ecosystem directly.'
          },
          {
            id: 'cf1-s1-opt3',
            approachTag: 'Defer Care & Prescribe "Reset Week"',
            therapistAction:
              'Tell parents Nora’s nervous system is too flooded for therapy right now; reschedule for two weeks out and advise taking all pressure off school for a "mental health reset week" so her anxiety drops naturally.',
            quality: 'pitfall',
            allianceDelta: -1,
            skillDelta: 0,
            clientResponse:
              'Parents initially feel relieved, but over the next 14 days Nora’s avoidance generalizes—she now refuses to let Mother shower with the bathroom door closed, and returning to school feels insurmountable.',
            supervisorNote:
              'Severe iatrogenic trap. Unstructured "time off" for separation-driven school refusal deepens negative reinforcement, erodes baseline distress tolerance, and makes every subsequent week of absence exponentially harder to reverse.'
          }
        ]
      },
      {
        id: 'case-f1-stage-2',
        stageLabel: 'Stage 2 · Session 3 — Selecting the First Unilateral Target',
        narrative:
          'Over Sessions 1–2, Nora’s parents rapidly embraced the SPACE Support Formula (Validation + Confidence) and mapped 14 daily accommodations. Now you are choosing their FIRST unilateral withdrawal plan. Tension surfaces between the parents: Father says, "Let’s cut everything Monday—no co-sleeping, take her smartwatch, and march her into school at 8 AM; rip off the Band-Aid." Mother counters, "No way, she’ll break! Let’s offer her a sticker chart where she earns a new Squishmallow if she agrees to sleep alone."',
        clinicalData: [
          'Parents now deliver clean Support Statements 4–5x/day without debating anxiety logic',
          'Nora still refuses individual therapy; nighttime co-sleeping occurs 7/7 nights',
          'During school hours at home, Nora watches Netflix/iPad on the living room couch while Mother works remotely beside her',
          'Parental alignment is fragile—Father leans Demanding, Mother leans Protective'
        ],
        decisionPrompt:
          'How do you guide the parents to craft a sustainable, unified SPACE action plan?',
        options: [
          {
            id: 'cf1-s2-opt1',
            approachTag: 'Single Unilateral Target + Written Announcement',
            therapistAction:
              'Unify both parents around ONE high-salience, 100% parent-controlled target first—parents returning to their own bed nightly—delivered via a brief, warm written SPACE Announcement (no bribing, no arguing), while quietly neutralizing daytime home screen/couch perks during school hours to prepare for Stage 4 school re-entry.',
            quality: 'optimal',
            allianceDelta: 2,
            skillDelta: 2,
            clientResponse:
              'Father appreciates the concrete boundary and immediate start date; Mother feels reassured that they are tackling one manageable mountain with explicit warmth and a clear script rather than overwhelming Nora all at once.',
            supervisorNote:
              'Clinical precision. Selecting ONE concrete, parent-controlled target (co-sleeping) bridges the protective-vs-demanding parental split, builds parental mastery through a contained first win, and avoids turning SPACE into child-contingent bribery.'
          },
          {
            id: 'cf1-s2-opt2',
            approachTag: 'Negotiated Sticker-Chart Compromise',
            therapistAction:
              'Adopt Mother’s sticker-chart plan so Nora feels motivated and included, agreeing that parents will only stay out of her bed on nights Nora chooses to earn a star.',
            quality: 'partial',
            allianceDelta: 0,
            skillDelta: 1,
            clientResponse:
              'Nora declares on Night 1, "I don’t care about Squishmallows, I’m too scared!"—leaving parents back in her bed and convinced she is "too severe" for behavioral tools.',
            supervisorNote:
              'Violates SPACE’s core unilateral principle. Tying parent accommodation withdrawal to child agreement hands veto power back to the anxiety disorder—when panic peaks, rewards lose all salience.'
          },
          {
            id: 'cf1-s2-opt3',
            approachTag: 'All-At-Once Cold-Turkey Overhaul',
            therapistAction:
              'Back Father’s "rip off the Band-Aid" approach and eliminate all 14 accommodations—co-sleeping, smartwatch, daytime reassurance, and full-day school drop-off—simultaneously on Monday morning.',
            quality: 'pitfall',
            allianceDelta: -2,
            skillDelta: 0,
            clientResponse:
              'Mother panics and quietly undermines the plan by Tuesday morning, triggering a bitter spousal fight in front of Nora and an abrupt collapse of all boundaries.',
            supervisorNote:
              'Attempting to withdraw 14 entrenched accommodations simultaneously triggers a multi-front extinction burst that overwhelms parental bandwidth, fractures co-parenting unity, and teaches the child that boundaries don’t hold.'
          }
        ]
      },
      {
        id: 'case-f1-stage-3',
        stageLabel: 'Stage 3 · Session 5 — Weathering the Night 2 Extinction Burst',
        narrative:
          'Parents delivered the calm written Announcement on Sunday afternoon and held the co-sleeping boundary Sunday night (40 minutes of crying). On Night 2, Nora escalated sharply: she sobbed outside their bedroom door for 75 minutes, hyperventilated, banged on the door, and screamed, "You don’t love me anymore—I’m going to throw up and die!" Mother texts your office Tuesday morning in tears: "We broke her. I feel abusive. I think we traumatized her and we have to sleep in her bed tonight."',
        clinicalData: [
          'Timeline: After 75 minutes of calm, brief Support Statements from parents without lecturing or capitulating, Nora returned to her own bed and slept soundly from 10:45 PM to 7:15 AM',
          'Safety check: No self-harm, no vomiting, no medical red flags; ate waffles normally at 7:30 AM and played with the family dog',
          'Mother’s distress rating: 9/10 guilt; Father exhausted but willing to continue if reassured it is not harming Nora',
          'Extended network: Nora adores her Aunt Clara, who lives 10 minutes away'
        ],
        decisionPrompt:
          'What is your highest-yield clinical intervention during this acute extinction-burst crisis?',
        options: [
          {
            id: 'cf1-s3-opt2',
            approachTag: 'Retreat to Temporary Floor Mattress',
            therapistAction:
              'Ease Mother’s guilt by suggesting parents sleep on a floor mattress inside Nora’s bedroom for the next two weeks to "fade out more gently."',
            quality: 'partial',
            allianceDelta: 1,
            skillDelta: 0,
            clientResponse:
              'Night 3 is quieter, but whenever parents try moving the mattress into the hallway two weeks later, Nora immediately jumps back to screaming "I’m going to die!" within 5 minutes.',
            supervisorNote:
              'Retreating mid-extinction-burst creates a potent intermittent reinforcement schedule—inadvertently teaching Nora’s threat system that 75 minutes of extreme panic and death-talk is the exact threshold that brings parents back into the room.'
          },
          {
            id: 'cf1-s3-opt3',
            approachTag: 'Halt SPACE & Defer to Psychiatry First',
            therapistAction:
              'Pause the entire SPACE plan immediately, tell parents Nora’s distress proves she is too severe for parent-based treatment, and advise waiting 8 weeks for an SSRI consultation before attempting separation again.',
            quality: 'pitfall',
            allianceDelta: -1,
            skillDelta: 0,
            clientResponse:
              'Parents return to Nora’s bed feeling terrified that her anxiety is biologically unmanageable, confirming both their helplessness and Nora’s belief that she cannot survive separation.',
            supervisorNote:
              'Confuses an expected, time-limited extinction burst with treatment failure or clinical deterioration. While pediatric pharmacotherapy can be a valuable adjunct for severe, refractory anxiety, abandoning supportive boundaries mid-burst entrenches accommodation.'
          },
          {
            id: 'cf1-s3-opt1',
            approachTag: 'Reframe Extinction Burst + Tighten NVR & Supporters',
            therapistAction:
              'Validate Mother’s agonizing guilt deeply, reframe the Night 2 spike as a classic, expected extinction burst—highlighting the landmark proof of competence that Nora self-settled at 10:45 PM and woke up fine—tighten parents’ midnight script to brief, non-debating Support Statements, and recruit Aunt Clara (NVR supporter) to send Nora a warm voice note celebrating her bravery.',
            quality: 'optimal',
            allianceDelta: 2,
            skillDelta: 2,
            clientResponse:
              'Mother’s shoulders drop as the data sinks in: "Wait... she really DID fall asleep on her own at 10:45, and she was giggling with the dog this morning." By Night 4, crying drops to 8 minutes; by Night 6, Nora sleeps independently without tears.',
            supervisorNote:
              'Textbook extinction-burst navigation. Anchoring parents in objective behavioral data (Nora DID survive and self-soothe!), normalizing the Night 2 peak, and mobilizing Aunt Clara as an NVR supporter transforms parental guilt into quiet confidence.'
          }
        ]
      },
      {
        id: 'case-f1-stage-4',
        stageLabel: 'Stage 4 · Session 7 — School Re-Entry & 504 Team Alignment',
        narrative:
          'Remarkable shift: Nora is sleeping independently 6/7 nights, FASA has plummeted from 32 to 17, and she voluntarily walked into your office with her parents last week to help plan her return to 4th grade. The elementary school convenes a 504 meeting and proposes a draft plan: "Unlimited nurse passes whenever Nora’s stomach hurts, permission to keep her smartwatch on to text Mom during class, and excused half-day early pickup whenever she cries." Parents forward you the draft asking for your input before signing.',
        clinicalData: [
          'FASA dropped from 32/36 -> 17/36; nighttime separation resolved',
          'Smartwatch previously drove 22 frantic texts in a single 2-hour morning window',
          'School counselor is warm and willing to serve as Nora’s designated morning greeter',
          'Parents have signed a two-way ROI authorizing direct collaboration with the school team'
        ],
        decisionPrompt:
          'How do you advise the parents and collaborate with the school team to finalize Nora’s 504 re-entry plan?',
        options: [
          {
            id: 'cf1-s4-opt2',
            approachTag: 'Accept Nurse Passes & Texting "Just for Month One"',
            therapistAction:
              'Advise parents to sign the school’s draft as written for the first month—keeping unlimited nurse passes and Mom-texting—just to reduce friction and get Nora back in the building.',
            quality: 'partial',
            allianceDelta: 0,
            skillDelta: 1,
            clientResponse:
              'Nora enters the school building Monday, spends 3 hours daily on the nurse’s cot texting Mom nonstop, and by Week 3 refuses to re-enter her classroom whenever the teacher tries to limit nurse visits.',
            supervisorNote:
              'Classic school-accommodation trap. Institutionalizing nurse escape and real-time parent texting simply relocates the accommodation loop from the living room to the nurse’s cot—and once written into a 504, avoidance rights are notoriously hard to unwind.'
          },
          {
            id: 'cf1-s4-opt1',
            approachTag: 'Competence-Building 504 + Clean Handoff + Nurse Protocol',
            therapistAction:
              'Join the 504 call (with ROI) to convert each escape clause into an approach scaffold: smartwatch stays home/in office; brisk 2-minute curbside handoff to the school counselor; time-limited 5-minute nurse/reset pass with a warm return-to-class script; one neutral noon "Nora is safe" update from the counselor (not Nora) for Week 1; and NO early parent pickup absent objective fever/medical illness.',
            quality: 'optimal',
            allianceDelta: 2,
            skillDelta: 2,
            clientResponse:
              'The principal and nurse eagerly adopt the clear protocol—relieved to have concrete boundaries instead of fielding 20 panicked calls. Nora completes 4 full days in Week 1 and proudly tells you on Friday, "I only needed one 5-minute reset pass and I went right back for art!"',
            supervisorNote:
              'Master-clinician ecosystem synthesis. Aligning home SPACE boundaries with Kearney’s competence-building school scaffolding closes the final avoidance loophole—turning the school building itself into an arena of earned mastery.'
          },
          {
            id: 'cf1-s4-opt3',
            approachTag: 'Recommend Temporary Homebound Tutoring',
            therapistAction:
              'Write a clinical letter recommending medical homebound tutoring for the rest of the grading quarter so Nora can consolidate her bedtime gains and do individual ERP before facing school.',
            quality: 'pitfall',
            allianceDelta: -2,
            skillDelta: 0,
            clientResponse:
              'Nora’s daytime anxiety drops temporarily while homebound, but social disconnection deepens and she panics intensely at the mere mention of re-entering 4th grade next quarter.',
            supervisorNote:
              'One of the highest-risk iatrogenic moves in pediatric anxiety care. Homebound instruction for anxiety-based school refusal provides maximal negative reinforcement and strongly predicts chronic, entrenched school absenteeism.'
          }
        ]
      }
    ],
    expertSynthesis: {
      formulation:
        'Nora’s severe separation anxiety and 3-week school refusal were maintained not by a lack of child insight, but by a high-intensity interpersonal accommodation ecosystem (FASA 32/36) spanning nightly co-sleeping, daytime screen/couch reinforcement, and 20+ school-day reassurance texts—which continuously signaled to her attachment system that separation was survivable only via parental rescue.',
      keyMechanisms: [
        'Unilateral SPACE entry bypassed Nora’s therapy refusal completely, aligning with Lebowitz et al.’s (2020) JAMA Psychiatry non-inferiority findings.',
        'Sequencing Supportive Statements (Validation + Confidence) before targeting ONE concrete, parent-controlled accommodation (co-sleeping) unified protective and demanding co-parents.',
        'Reframing Night 2 escalation as an expected extinction burst—backed by objective self-settling data and NVR supporter mobilization—prevented intermittent-reinforcement retreat.',
        'Translating school 504 supports from open-ended escape passes into time-limited, return-to-class scaffolds synchronized home and school around earned competence.'
      ],
      pitfallsAvoided: [
        'Parking-lot coaxing or deferring treatment until an anxious 9-year-old voluntarily consents to individual therapy.',
        'Converting unilateral SPACE plans into child-contingent bribery (sticker charts) or unsustainable cold-turkey overhauls.',
        'Retreating mid-extinction-burst to floor mattresses or abandoning supportive boundaries out of parental guilt.',
        'Codifying unlimited nurse visits, smartwatch parent texting, or homebound tutoring into federal 504 documents.'
      ],
      developmentalTakeaway:
        'For school-age children (6–11), anxiety recovery rarely hinges on getting the child to sit in a therapist’s office—it hinges on transforming the adult ecosystem around the child from an anxious protection prosthesis into a calm, confident launchpad.'
    }
  }
};
