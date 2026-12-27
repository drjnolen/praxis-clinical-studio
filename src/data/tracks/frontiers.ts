import type { ClinicalTrack } from '../../types/curriculum';

export const frontiersTrack: ClinicalTrack = {
  id: 'frontiers',
  title: 'Clinical Science Frontiers',
  shortTitle: 'New Research',
  subtitle: 'Neurodivergence-affirming care, MBC, PBT & modern clinical science',
  category: 'Clinical Frontiers',
  accent: 'slate',
  iconName: 'Sparkles',
  description:
    'Translate the most consequential clinical science shifts of the past decade directly into youth and young-adult sessions: neurodivergence-affirming adaptations beyond compliance training, rapid Measurement-Based Care that catches deterioration intuition misses, idiographic Process-Based Therapy networks, and empirically validated Single-Session Interventions built for high-waitlist realities.',
  expertOutcome:
    'Formulate and adapt care idiographically across neurotypes, run 2-minute feedback loops that salvage off-track alliances, perturb dynamic process networks rather than static DSM checklists, and deploy scalable single-session bridges without falling for digital mental health hype.',
  lessons: [
    {
      id: 'frontiers-1',
      trackId: 'frontiers',
      unitNumber: 1,
      title: 'Neurodivergence-Affirming Care (Autism, ADHD & AuDHD)',
      subtitle: 'Double empathy, masking burnout vs. MDD, interoception & non-compliance adaptations',
      estimatedMinutes: 8,
      xpReward: 120,
      ageBands: ['child', 'adolescent', 'young_adult'],
      masteryLevel: 'Foundational Depth',
      exercises: [
        {
          id: 'frontiers-1-ex1',
          type: 'concept',
          title: 'Double Empathy, Monotropism & Masking-Load Architecture',
          eyebrow: 'Neurodivergence-Affirming Mechanism',
          coreMechanism:
            'Legacy behavioral and cognitive models framed autistic and AuDHD communication differences as unilateral social-cognitive deficits, inadvertently turning therapy into neurotypical compliance training. Damian Milton’s Double Empathy Problem reframes cross-neurotype friction as a bidirectional translation mismatch—empirically supported by Crompton et al.’s (2020) diffusion-chain studies showing autistic-to-autistic pairs transfer information and build rapport as effectively as neurotypical-to-neurotypical pairs, with breakdown occurring primarily across mixed neurotypes. Simultaneously, chronic camouflaging/masking (suppressing stims, scripting micro-expressions, overriding sensory pain) extracts a severe allostatic toll that culminates in autistic burnout (Raymaker et al., 2020): pervasive exhaustion, loss of previously accessible adaptive/executive skills, and heightened sensory intolerance.',
          clinicalBullets: [
            'Monotropism (Murray et al., 2005): Autistic and AuDHD attention tunnels deeply into fewer simultaneous channels; abrupt forced transitions or multi-channel verbal + eye-contact demands create genuine neurological processing overload, not "oppositional defiance."',
            'Masking is a survival adaptation, not a treatment goal: High CAT-Q camouflaging scores robustly predict exhaustion, identity erosion, and suicidality in autistic and late-identified AuDHD youth and young adults (Cassidy et al., 2018; Hull et al., 2019).',
            'Interoception & Alexithymia (Bird & Cook, 2013): Co-occurring alexithymia—not autism itself—drives difficulty naming internal emotional states. Open-ended emotion probing ("How does that feel in your heart?") often evokes shame or shutdown; concrete sensory, somatic, and energy-budget anchors outperform abstract emotion wheels.',
            'Affirming CBT/ACT/DBT shifts the target from "looking neurotypical" to reducing genuine distress, eliminating sensory/executive friction, and building self-directed agency.'
          ],
          developmental: {
            child:
              'Ages 6–11: Replace "whole-body listening" and forced eye contact with collaborative sensory comfort ("Your hands can fidget with putty while your ears listen—show me what helps your brain stay comfortable here"). Coach parents to view after-school meltdowns as delayed masking-decompression rather than manipulation.',
            adolescent:
              'Ages 12–17: Name the "social translation tax" explicitly without pathologizing difference ("You’re not broken at socializing—you’re running a real-time translation app all day at school, and it’s draining your battery to 5% by fourth period"). Separate strategic, chosen masking for safety from automatic, self-erasing masking.',
            young_adult:
              'Ages 18–26: Validate post-identification grief and prior iatrogenic therapy experiences ("When previous CBT called your fluorescent-light pain ‘catastrophizing,’ it taught you to distrust your own nervous system"). Anchor ACT values work in sustainable nervous-system ergonomics and workplace/academic self-advocacy.'
          },
          evidenceCitation:
            'Milton (2012) Disability & Society; Crompton et al. (2020) Autism; Raymaker et al. (2020) Autism in Adulthood; Hull et al. (2019) JADD; Bird & Cook (2013) Translational Psychiatry.',
          clinicalPearl:
            'If an intervention trains an autistic or AuDHD client to suppress non-harmful regulation (stimming, gaze aversion) to look neurotypical, it increases allostatic masking load—even when observable "compliance" improves.'
        },
        {
          id: 'frontiers-1-ex2',
          type: 'differential',
          ageBand: 'young_adult',
          vignetteTitle: 'Exhaustion, Skill Loss & Paradoxical Behavioral Activation Failure',
          presentation:
            'Nadia, 20, a late-identified AuDHD computer science junior, presents for "treatment-resistant depression." Over the past 4 months of a crowded studio-course semester and a new campus roommate, she stopped attending seminars, struggles to initiate meals, and experiences 5–10 second verbal-response delays by late afternoon. Her prior therapist prescribed standard Behavioral Activation (scheduling daily coffee dates, study groups, and campus gym visits), after which Nadia’s functioning collapsed further and she became intermittently non-speaking for hours.',
          keySignals: [
            'Sharp regression in previously mastered executive and verbal-fluency skills under chronic load',
            'Heightened sensory intolerance (ordinary hallway noise now triggers nausea and shutdown)',
            'When completely alone in a quiet, dim room for 48 hours over break, she felt genuine delight hyperfocusing on a retro-synth coding project',
            'Classic social/activity-heavy Behavioral Activation produced steep paradoxical deterioration rather than mood lift'
          ],
          prompt:
            'Which clinical formulation best differentiates Nadia’s primary state and guides immediate next-step care?',
          options: [
            {
              id: 'opt-1',
              label: 'Severe Major Depressive Episode with melancholic features and psychomotor retardation',
              sublabel: 'Escalate Behavioral Activation intensity and request SSRI augmentation',
              isCorrect: false,
              rationale:
                'While PHQ-9 scores overlap heavily, melancholic MDD is defined by pervasive anhedonia across contexts. Nadia’s intact joy during low-demand solitary special-interest engagement, acute sensory amplification, and sharp worsening under social BA strongly argue against pure melancholia—and escalating unaccommodated BA risks deepening collapse.'
            },
            {
              id: 'opt-2',
              label: 'Autistic burnout driven by cumulative sensory and masking overload',
              sublabel: 'Prioritize demand/sensory decompression and nervous-system recovery before graded values-based re-engagement',
              isCorrect: true,
              rationale:
                'Raymaker et al. (2020) define autistic burnout by the triad of chronic exhaustion, loss of functional/speech skills, and reduced sensory tolerance resulting from prolonged life-demand/masking mismatch. Intact hedonic capacity in low-demand special interests differentiates burnout from pervasive MDD anhedonia; treatment must first lower sensory/masking load rather than piling on neurotypical social activation.'
            },
            {
              id: 'opt-3',
              label: 'Social Anxiety Disorder with avoidant coping reinforced by isolation',
              sublabel: 'Implement graduated unaccommodated exposure to seminars and dining halls',
              isCorrect: false,
              rationale:
                'Treating sensory-neurological overload and post-masking speech-latency shutdowns as conditioned anxiety avoidance is a classic iatrogenic trap. Unaccommodated exposure does not produce habituation to sensory pain or depleted executive capacity; it accelerates nervous-system collapse and self-distrust.'
            },
            {
              id: 'opt-4',
              label: 'ADHD stimulant crash and emerging Bipolar II depressive switch',
              sublabel: 'Attribute solitary coding immersion to hypomania and halt project engagement',
              isCorrect: false,
              rationale:
                'Restorative monotropic immersion in a special interest when sensory demands drop is a hallmark of autistic energy recovery—not hypomanic grandiosity, decreased need for sleep, or pressured goal-directed recklessness. Pathologizing her primary source of regulation removes a crucial recovery lever.'
            }
          ],
          takeaway:
            'Autistic burnout mimics MDD on standard symptom checklists (fatigue, withdrawal, executive collapse), but differs mechanistically: sensory tolerance plummets, speech/adaptive skills regress, special-interest joy often persists in low-demand solitude, and standard social Behavioral Activation backfires until sensory and masking demands are reduced.',
          reviewPrompt:
            'What 3 clinical markers differentiate autistic burnout from a classic Major Depressive Episode?',
          reviewAnswer:
            '1) Regression in previously mastered adaptive/speech skills; 2) markedly heightened sensory intolerance; 3) preserved hedonic spark in low-demand special interests—alongside worsening under neurotypical social Behavioral Activation.'
        },
        {
          id: 'frontiers-1-ex3',
          type: 'dialogue',
          ageBand: 'adolescent',
          clientLabel: 'Devon, 15 — Autistic/ADHD sophomore with high alexithymia',
          sessionContext:
            'Devon melts down after school three times a week. When you ask a standard CBT check-in—"When your teacher changed the lab partner last minute, what emotion came up and how strong was it from 0 to 100?"—Devon stares at the floor, pulls their hoodie over their chin, and goes silent for 15 seconds.',
          clientQuote:
            'I don’t know. "Bad," I guess? Everyone keeps asking what I’m feeling and I literally can’t find a word, and then you stare at me waiting and my brain just blue-screens.',
          prompt:
            'Which therapist response best adapts CBT/DBT for alexithymia and interoceptive differences without abandoning functional assessment?',
          options: [
            {
              id: 'opt-1',
              label: 'Hand Devon a 60-word feelings wheel and normalize persistence',
              sublabel: '"Let’s take our time—pick three words from this wheel so we can build your emotional vocabulary."',
              isCorrect: false,
              rationale:
                'Presenting 60 abstract emotion labels to a teen actively experiencing alexithymic cognitive overload amplifies performance shame and processing paralysis. Vocabulary drilling fails when the underlying bottleneck is interoceptive signal translation.'
            },
            {
              id: 'opt-2',
              label: 'Interpret the silence as cognitive avoidance and gently challenge it',
              sublabel: '"Notice how saying ‘I don’t know’ helps you avoid sitting with the anxiety—let’s stay with it for 30 seconds."',
              isCorrect: false,
              rationale:
                'Mislabeling genuine alexithymia and monotropic processing lag as experiential avoidance damages epistemic trust and punishes the client for neurodivergent interoceptive architecture.'
            },
            {
              id: 'opt-3',
              label: 'Pivot from abstract emotion labels to concrete sensory/body/system-load anchors and remove gaze pressure',
              sublabel: '"Fair—drop the emotion words. Let’s use a systems check instead: when the lab partner switched, what happened to your bandwidth—did noise get louder, chest get tight, or did your brain jump straight from 40% to overheat? You don’t have to look at me while you check."',
              isCorrect: true,
              rationale:
                'This response immediately relieves Double Empathy and gaze pressure, validates the blue-screen phenomenon, and translates emotional tracking into concrete interoceptive, sensory, and bandwidth metaphors (Mahler; Bird & Cook) that still yield high-precision functional data for coping plans.'
            },
            {
              id: 'opt-4',
              label: 'Bypass internal tracking altogether and pivot straight to behavioral problem-solving',
              sublabel: '"No problem, we don’t need to talk about internal stuff—let’s just draft an email asking your teacher never to change partners."',
              isCorrect: false,
              rationale:
                'While classroom predictability accommodations can help, completely abandoning accessible interoceptive/load awareness leaves Devon without early warning cues to deploy self-regulation before reaching shutdown in unpredictable real-world environments.'
            }
          ],
          takeaway:
            'With alexithymic or interoceptively divergent youth, drop abstract emotion-word quizzes and map concrete system signals: sensory volume, physical tension, processing speed, and "battery/bandwidth" levels.',
          reviewPrompt:
            'How should a clinician adapt emotion tracking when an autistic or AuDHD teen reports "blue-screening" on standard feelings questions?',
          reviewAnswer:
            'Drop abstract emotion labels and gaze pressure; scaffold concrete sensory, somatic, and bandwidth/battery-level anchors to map early overload signals without inducing alexithymic shame.'
        },
        {
          id: 'frontiers-1-ex4',
          type: 'spotter',
          ageBand: 'child',
          title: 'Spotting Hidden Compliance Training in Pediatric CBT',
          context:
            'Session 4 with Leo, 9 (autistic + ADHD), and his mother. Leo is practicing telling his teacher when a classroom worksheet is confusing while rocking slightly in his chair and looking at his Lego minifigure.',
          instruction:
            'Identify the single clinical segment that introduces an iatrogenic neurotypical-compliance trap.',
          segments: [
            {
              id: 'seg-1',
              speaker: 'Client',
              text: 'Okay, I can hand Ms. Rivera my yellow "need a quick check-in" card when the directions have too many steps, instead of ripping the paper.',
              isError: false,
              explanation:
                'Co-designing a low-friction visual communication tool directly reduces functional distress and preserves Leo’s agency without relying on high-load verbal improvisation during overwhelm.'
            },
            {
              id: 'seg-2',
              speaker: 'Therapist',
              text: 'That card is a solid plan. Before we role-play handing it to her, let’s practice keeping your body still in the chair and looking at my eyes for five seconds—rocking and looking at your Lego are avoidance behaviors that keep your anxiety going.',
              isError: true,
              explanation:
                'Error: Misclassifying benign motor stimming (rocking) and gaze aversion as anxiety-maintaining "safety/avoidance behaviors" turns CBT into neurotypical masking training. For autistic children, stimming and averting eye contact actively down-regulate sensory and cognitive load so verbal/executive communication remains online.'
            },
            {
              id: 'seg-3',
              speaker: 'Parent',
              text: 'At home he actually explains his math way more clearly when he’s pacing or looking at the wall instead of staring right at me.',
              isError: false,
              explanation:
                'The parent provides vital idiographic evidence that motor movement and reduced eye contact enhance—rather than impair—Leo’s expressive processing.'
            },
            {
              id: 'seg-4',
              speaker: 'Note',
              text: 'Plan: Coordinate with Leo’s 504 team to honor his visual check-in card and allow quiet seated movement/fidgeting during transitions.',
              isError: false,
              explanation:
                'Aligning school accommodations with the child’s actual regulatory mechanisms builds durable environmental fit rather than demanding constant camouflaging.'
            }
          ],
          correction:
            'Validate Leo’s rocking and Lego anchor as effective regulation tools: "Keep rocking and holding your minifigure if that keeps your brain steady—let’s practice handing over the card in the exact way that feels easiest for your body, eyes wherever you want them."',
          reviewPrompt:
            'Why is extinguishing benign stimming or forcing eye contact during exposure/skills practice clinically iatrogenic for autistic youth?',
          reviewAnswer:
            'Non-harmful stimming and gaze aversion regulate sensory and cognitive load rather than functioning as anxiety-maintaining safety behaviors; suppressing them increases masking exhaustion and impairs executive/verbal access.'
        },
        {
          id: 'frontiers-1-ex5',
          type: 'match',
          ageBand: 'adolescent',
          title: 'Neurodivergent Mechanism → Affirming Clinical Adaptation',
          instruction:
            'Match each neurodivergent mechanism to its highest-precision affirming therapeutic adaptation.',
          pairs: [
            {
              id: 'p1',
              cue: 'Double Empathy breakdown with neurotypical peers or parents',
              target: 'Teach bidirectional translation (explicit intent-checking on both sides) rather than unilateral social-script compliance'
            },
            {
              id: 'p2',
              cue: 'Monotropic inertia & high task-switching metabolic cost',
              target: 'Build predictable transition runways, visual off-ramps, and body-doubling instead of harsh timer interruptions'
            },
            {
              id: 'p3',
              cue: 'Interoceptive hyposensitivity + alexithymic distress blindness',
              target: 'Use externalized time/body cues (hydration prompts, sensory-load meters) before emotional crisis thresholds hit'
            },
            {
              id: 'p4',
              cue: 'AuDHD interest-based nervous system + executive initiation paralysis',
              target: 'Shrink activation friction via micro-entry steps and novelty/interest pairing rather than shame-based willpower lectures'
            }
          ],
          rationale:
            'Neurodivergence-affirming care does not mean abandoning evidence-based intervention—it means matching behavioral, cognitive, and environmental levers to the client’s actual neurocognitive architecture (monotropism, Double Empathy, interoceptive profile, and executive initiation mechanics).',
          reviewPrompt:
            'How does monotropism inform transition coaching for autistic and AuDHD youth?',
          reviewAnswer:
            'Because deep single-channel attention carries high switching costs, clinicians build predictable transition runways and visual off-ramps rather than abrupt interruptions that trigger overload.'
        },
        {
          id: 'frontiers-1-ex6',
          type: 'sequence',
          ageBand: 'young_adult',
          title: 'Adapting Exposure & ACT for Values-Based Agency (Not Masking)',
          instruction:
            'Order the 5 steps to redesign a social exposure plan for a 23-year-old AuDHD client who fears graduate lab meetings after years of exhausting over-masking.',
          scenario:
            'Your client wants to contribute their research ideas in weekly lab meetings (a deeply held value) without ending every Thursday night in a 14-hour post-masking shutdown.',
          orderedSteps: [
            {
              id: 'step-1',
              text: 'Differentiate genuine threat-based avoidance from real sensory/neurological overload constraints.',
              hint: 'Separate what is fear-driven from what is physiologically painful or draining.'
            },
            {
              id: 'step-2',
              text: 'Establish non-negotiable sensory and cognitive accommodations first (e.g., Loop earplugs, written agenda preview, permission to look at notes).',
              hint: 'Accommodations are ergonomics, not "safety behaviors."'
            },
            {
              id: 'step-3',
              text: 'Anchor the behavioral target in the client’s authentic value (sharing one clear research question) rather than neurotypical performance metrics (small talk, constant eye contact).',
              hint: 'Define success by values-aligned agency, not passing as neurotypical.'
            },
            {
              id: 'step-4',
              text: 'Run graded values-aligned practice while intentionally dropping one unnecessary masking habit (e.g., allowing subtle hand-fidgeting or pausing 3 seconds before answering).',
              hint: 'Test expectancy violation around being authentically neurodivergent.'
            },
            {
              id: 'step-5',
              text: 'Debrief both expectancy violation AND post-event nervous-system energy cost to calibrate a sustainable recovery buffer.',
              hint: 'Measure both psychological learning and somatic sustainability.'
            }
          ],
          rationale:
            'Traditional exposure mistakes sensory accommodations for anxiety safety behaviors and implicitly measures success by neurotypical social performance. Separating neurological ergonomics from fear-based avoidance allows genuine inhibitory learning around authentic participation without driving burnout.',
          reviewPrompt:
            'In neurodivergence-affirming exposure, how do you distinguish a sensory accommodation from an anxiety-maintaining safety behavior?',
          reviewAnswer:
            'Sensory accommodations reduce physiological overload so values-aligned engagement becomes sustainable (like eyeglasses); safety behaviors serve solely to prevent a feared catastrophe and block expectancy violation.'
        }
      ]
    },
    {
      id: 'frontiers-2',
      trackId: 'frontiers',
      unitNumber: 2,
      title: 'Measurement-Based Care (MBC) & Feedback-Informed Treatment',
      subtitle: 'Beating clinician blind spots with 2-minute youth/YA feedback loops & rupture repair',
      estimatedMinutes: 8,
      xpReward: 130,
      ageBands: ['child', 'adolescent', 'young_adult'],
      masteryLevel: 'Core Execution',
      exercises: [
        {
          id: 'frontiers-2-ex1',
          type: 'concept',
          title: 'The Collect–Share–Act Engine & Why Intuition Misses Deterioration',
          eyebrow: 'Feedback-Informed Clinical Science',
          coreMechanism:
            'Even highly experienced therapists exhibit stark blind spots for client deterioration. In Hannan et al.’s (2005) landmark study, clinicians predicted deterioration in only 1 of 40 cases that actually worsened (2.5% accuracy), whereas routine actuarial outcome tracking detected 85%+. Meta-analyses across adult and youth care (Lambert et al., 2018; Bickman et al., 2011; Miller et al., 2015) demonstrate that Measurement-Based Care (MBC) and Feedback-Informed Treatment (FIT) cut deterioration rates roughly in half for "Not-On-Track" (NOT) clients—but ONLY when clinicians complete the full Collect–Share–Act loop (Lewis et al., 2019). Collecting questionnaires into an EHR black hole without visibly discussing the graph and adjusting session process yields near-zero clinical benefit.',
          clinicalBullets: [
            'Early trajectory predicts outcome: Clients showing zero reliable change by Sessions 3–5—or dropping ≥2 points on the Session Rating Scale (SRS) / scoring <36—carry sharply elevated dropout and deterioration risk (Miller et al., 2015).',
            'Youth MBC requires multi-informant nuance: Bickman’s youth trials and De Los Reyes’s (2015) Operations Triad Model prove youth–parent discrepancies are usually meaningful contextual data (e.g., covert internalizing distress at school vs. outward compliance at home), not "measurement error" or lying.',
            'Pair nomothetic + idiographic metrics: Combine brief standardized scales (RCADS-25, PHQ-A, GAD-7, ORS/CORS) with Weisz’s (2011) Top Problems Assessment (TPA)—rating the client’s own 3 lived problems 0–10 weekly—to keep data deeply personal and alliance-enhancing.',
            'Speed protects rapport: Ultra-brief administration (60–90 seconds pre-session or in-room + 60 seconds reviewing the visual trend line together) turns paperwork into collaborative clinical curiosity.'
          ],
          developmental: {
            child:
              'Ages 6–11: Use Child ORS/SRS (CORS/CSRS with visual smiley-to-frowny sliders) plus 2 child-named "Top Problems." Frame it playfully as a co-pilot dashboard: "You’re the boss of telling me if our sessions actually feel helpful or if I’m being boring or confusing."',
            adolescent:
              'Ages 12–17: Position SRS/ORS as anti-authority accountability: "I don’t want to waste your Tuesday afternoons doing stuff that feels useless. This 30-second slider gives you a direct way to tell me if I missed the mark so I can fix how I work with you."',
            young_adult:
              'Ages 18–26: Share the literal trend graph on screen every session like a collaborative lab dashboard. Invite shared hypothesis testing: "Your GAD-7 dropped 4 points, yet your ORS ‘interpersonal’ line stayed flat—what’s happening between sessions that the anxiety score isn’t capturing?"'
          },
          evidenceCitation:
            'Hannan et al. (2005) J Clinical Psychology; Lambert et al. (2018) Psychotherapy; Bickman et al. (2011) Psychiatric Services; Prescott, Maeschalck & Miller (2017) FIT; Weisz et al. (2011) JCCP; De Los Reyes et al. (2015) Psych Bulletin.',
          clinicalPearl:
            'MBC never fails because a scale took 90 seconds—it fails when clinicians collect scores without sharing the graph aloud or inviting negative feedback on the alliance.'
        },
        {
          id: 'frontiers-2-ex2',
          type: 'sequence',
          ageBand: 'adolescent',
          title: 'The 2-Minute Collect–Share–Act Micro-Routine',
          instruction:
            'Order the 5 steps to weave ORS/RCADS + SRS into a 45-minute teen session in under 2 minutes without disrupting therapeutic warmth.',
          scenario:
            'You are seeing Maya, 14, for Session 4 of anxiety and mood care. You want MBC to feel like an alliance accelerator rather than clinic bureaucracy.',
          orderedSteps: [
            {
              id: 'step-1',
              text: 'Collect briefly at arrival (60 seconds): Maya completes the 4-item ORS (plus biweekly PHQ-A/RCADS subscale) on a tablet or paper slip in the first minute.',
              hint: 'Keep entry friction under one minute.'
            },
            {
              id: 'step-2',
              text: 'Share visually and anchor to lived experience (45 seconds): Turn the trend graph toward Maya and connect one visible shift or flat line directly to her week ("Your school-life line bumped up 2 points—what made this week slightly lighter?").',
              hint: 'Never leave scores silently in the chart.'
            },
            {
              id: 'step-3',
              text: 'Act on the trajectory: Use the data—especially any flat/declining trend or Top Problem spike—to co-select today’s highest-leverage session focus.',
              hint: 'Data must visibly shape the session agenda.'
            },
            {
              id: 'step-4',
              text: 'Reserve the final 90 seconds for the Session Rating Scale (SRS) with explicit permission for critique ("Even a 9 instead of a 10 helps me calibrate better for you").',
              hint: 'Actively lower the social cost of giving less-than-perfect scores.'
            },
            {
              id: 'step-5',
              text: 'If any SRS item dips below 9 or total <36, thank her non-defensively and name one concrete adjustment you will test next session.',
              hint: 'Close the feedback loop with an observable behavioral tweak.'
            }
          ],
          rationale:
            'Bickman, Lambert, and Miller’s implementation research shows that the active ingredient of MBC is not passive measurement—it is the visible closed loop of Collect, Share, and Act, anchored by proactive solicitation of alliance micro-ruptures before dropout occurs.',
          reviewPrompt:
            'What are the three sequential pillars required for Measurement-Based Care to actually reduce client deterioration?',
          reviewAnswer:
            'Collect (briefly and routinely), Share (review visual trend lines aloud with the client/family), and Act (visibly adjust focus, method, or alliance based on the data).'
        },
        {
          id: 'frontiers-2-ex3',
          type: 'dialogue',
          ageBand: 'adolescent',
          clientLabel: 'Caleb, 16 — Polite, perfectionistic junior with GAD & social worry',
          sessionContext:
            'At the end of Session 3, Caleb’s SRS total drops from 39 to 33—specifically dropping from 9.5 to 7.2 on "We worked on and talked about what I wanted to work on" and 7.5 on "The therapist’s approach is a good fit for me." When you glance at the tablet, Caleb smiles nervously.',
          clientQuote:
            'Oh, don’t worry about those marks—it was totally fine! I just didn’t want to put 10s on everything because that seems fake. Honestly you’re doing great.',
          prompt:
            'Which response exemplifies high-skill Feedback-Informed Treatment (FIT) alliance repair?',
          options: [
            {
              id: 'opt-1',
              label: 'Accept his reassurance warmly so you don’t make an anxious teen feel put on the spot',
              sublabel: '"Totally fair, I appreciate your honesty! We’ll keep rolling with our exposure ladder next week."',
              isCorrect: false,
              rationale:
                'Deferential, socially anxious teens almost always minimize dissatisfaction verbally when put on the spot. Taking "it was totally fine" at face value wastes a crucial early-warning SRS dip (total <36, drop >2 points) that strongly predicts silent dropout or superficial compliance.'
            },
            {
              id: 'opt-2',
              label: 'Interpret his drop through his clinical diagnosis of perfectionism and people-pleasing',
              sublabel: '"I wonder if dropping the score and then apologizing is your people-pleasing pattern showing up right here in the room?"',
              isCorrect: false,
              rationale:
                'Pathologizing negative feedback as "client resistance" or "transference" is a notorious FIT pitfall. It teaches the client that critiquing the therapist gets turned back into their pathology, shutting down honest alliance data.'
            },
            {
              id: 'opt-3',
              label: 'Thank him for the data, assume ownership for the fit, and ask a low-threat concrete calibration question',
              sublabel: '"I’m genuinely glad you didn’t just click 10s—a 7 on approach is gold for me because my job is to adapt to you. If we could tweak just 10% of how we ran today—like less worksheet structure or spending more time on what actually felt heavy this week—what would make next Tuesday feel even a point closer to a 9?"',
              isCorrect: true,
              rationale:
                'This operationalizes Miller & Duncan’s core FIT stance: express genuine gratitude without defensiveness, lower the stakes ("tweak just 10%"), offer concrete menu options so a polite teen doesn’t have to invent criticism from scratch, and demonstrate that their feedback actively changes your behavior.'
            },
            {
              id: 'opt-4',
              label: 'Explain the empirical rationale for your current CBT protocol so he buys in more fully',
              sublabel: '"Sometimes structured CBT feels a bit clunky in Session 3, but the research shows sticking closely to the thought-record sequence pays off by Session 8."',
              isCorrect: false,
              rationale:
                'Defending the protocol when the client signals an approach/goal mismatch reinforces an expert-down dynamic and worsens alliance ruptures rather than discovering what is misfiring.'
            }
          ],
          takeaway:
            'When an SRS score dips below 36 (or drops ≥2 points), never accept polite verbal minimization and never pathologize the feedback—thank the client, own the fit, and offer concrete 10% micro-adjustments.',
          reviewPrompt:
            'What SRS thresholds signal an alliance warning requiring immediate, non-defensive clinical exploration?',
          reviewAnswer:
            'A total SRS score below 36 (out of 40), any individual subscale below 9, or a drop of 2 or more points from the previous session.'
        },
        {
          id: 'frontiers-2-ex4',
          type: 'spotter',
          ageBand: 'child',
          title: 'Spotting the Informant-Discrepancy & Black-Hole MBC Trap',
          context:
            'Session 5 review with Elena, 10, and her father. Father’s parent-report RCADS-25 Anxiety T-score dropped from 68 to 59 because Elena stopped crying at school drop-off. However, Elena’s self-report RCADS-25 Anxiety rose from 64 to 71 and her CORS dropped from 28 to 21.',
          instruction:
            'Spot the clinical error in how the therapist interprets and responds to this multi-informant MBC divergence.',
          segments: [
            {
              id: 'seg-1',
              speaker: 'Parent',
              text: 'Mornings have been night and day—she walked straight into school all week without clinging once! I really think the breathing plan is working.',
              isError: false,
              explanation:
                'Father is accurately reporting observable behavioral compliance at a specific home-to-school transition.'
            },
            {
              id: 'seg-2',
              speaker: 'Client',
              text: 'I stopped crying in the car because I didn’t want Dad to be late, but my stomach feels sick all day in math and I’ve been hiding in the nurse’s office.',
              isError: false,
              explanation:
                'Elena’s narrative explains the exact contextual mechanism behind the cross-informant divergence (covert internalizing distress shifting from drop-off to the classroom).'
            },
            {
              id: 'seg-3',
              speaker: 'Therapist',
              text: 'Ten-year-olds often overestimate symptoms on self-report scales when they’re tired—since Dad’s RCADS score is our more objective anchor and mornings look great, let’s keep our current plan and just file Elena’s scores in the chart.',
              isError: true,
              explanation:
                'Error: Dismissing youth self-report as "inaccurate" violates De Los Reyes’s (2015) Operations Triad Model and creates a classic MBC blind spot. Youth are uniquely valid informants for covert internalizing states (nausea, worry, nurse visits) invisible to parents; filing her worsening scores without acting risks acute deterioration.'
            },
            {
              id: 'seg-4',
              speaker: 'Note',
              text: 'Reminder: Verify whether covert avoidance (nurse visits) has replaced overt drop-off reassurance seeking.',
              isError: false,
              explanation:
                'Functional tracking of covert avoidance is precisely the right clinical hypothesis to pursue from the discrepant data.'
            }
          ],
          correction:
            'Treat the discrepancy as high-value clinical data: "Both graphs are telling us something super important—Dad sees huge bravery at drop-off, AND Elena’s chart shows the worry moved underground into math class and the nurse’s office. Thank you for showing me that on your scale, Elena—let’s aim our tools right at math class next."',
          reviewPrompt:
            'According to De Los Reyes’s Operations Triad Model, how should clinicians interpret divergent parent and youth MBC ratings?',
          reviewAnswer:
            'Treat discrepancies as meaningful context-specific clinical data (e.g., covert internalizing distress visible only to the youth vs. overt behavioral compliance visible to parents), never as measurement error to discard.'
        },
        {
          id: 'frontiers-2-ex5',
          type: 'differential',
          ageBand: 'young_adult',
          vignetteTitle: 'Decoding a Flat Trajectory at Session 6',
          presentation:
            'Jordan, 23, started therapy for Panic Disorder with Agoraphobia and co-occurring depressive exhaustion. At Session 6, you review the MBC dashboard: PHQ-9 has stayed flat (15 → 14 → 15 → 14), GAD-7 ticked up slightly (13 → 15), and ORS slipped below intake baseline (21 → 17). Meanwhile, Jordan’s SRS has been 39–40 every week, and they enthusiastically praise your empathy. When you probe between-session routines, Jordan mentions they started pulling 3 a.m. freelance shifts to pay rent and quietly stopped practicing interoceptive exposures three weeks ago because they triggered dizzy spells at work.',
          keySignals: [
            'Flat PHQ-9 + worsening GAD-7 and ORS below baseline by Session 6 = clear Not-On-Track (NOT) signal',
            'Ceiling SRS (39–40) despite worsening outcomes suggests warm bond masking task/feasibility misalignment',
            'Unaddressed external life stressor (3 a.m. shift sleep collapse) + silent discontinuation of core mechanism (exposures)'
          ],
          prompt:
            'Using Lambert’s Clinical Support Tools (CST) logic for Not-On-Track cases, which formulation and action is most clinically precise?',
          options: [
            {
              id: 'opt-1',
              label: 'Expected mid-exposure symptom bump — stay the course without changing the plan',
              sublabel: 'Reassure Jordan that anxiety often rises before it falls during exposure',
              isCorrect: false,
              rationale:
                'An exposure-phase spike only explains distress when exposures are actually occurring. Jordan stopped exposures three weeks ago AND ORS dropped below intake baseline—staying the course guarantees a preventable treatment failure.'
            },
            {
              id: 'opt-2',
              label: 'True Not-On-Track trajectory driven by masked task-feasibility failure + acute sleep/life-stressor interference',
              sublabel: 'Run a structured CST review: validate the warm alliance, recalibrate exposure dosing for low-sleep feasibility, and target circadian/survival stabilization first',
              isCorrect: true,
              rationale:
                'Lambert’s CST framework targets four exact levers for NOT cases: alliance (including "too-nice" agreement masking task mismatch), readiness/feasibility, social/environmental stressors, and diagnostic/process recalibration. High SRS + declining ORS signals that warmth alone is not producing functional change—requiring immediate collaborative restructuring.'
            },
            {
              id: 'opt-3',
              label: 'Immediate termination and referral out for higher level of care (IOP)',
              sublabel: 'Conclude outpatient therapy has failed after 6 flat sessions',
              isCorrect: false,
              rationale:
                'Prematurely discharging without first conducting a structured NOT course-correction abandons a motivated, engaged client whose flat trajectory has clear, modifiable causes (circadian collapse and uncalibrated homework).'
            },
            {
              id: 'opt-4',
              label: 'Measurement artifact due to ceiling SRS response bias',
              sublabel: 'Discontinue weekly scales because Jordan is clearly just clicking numbers to please you',
              isCorrect: false,
              rationale:
                'Jordan’s ORS and GAD-7 are NOT showing social-desirability inflation—they are honestly signaling deterioration! Abandoning MBC right when it caught a silent crisis defeats its entire empirical purpose.'
            }
          ],
          takeaway:
            'High SRS + flat/declining ORS at Sessions 4–6 is a classic "warm bond, stalled mechanism" NOT signature—triggering a structured Clinical Support Tool check on task feasibility, hidden stressors, and intervention fit.',
          reviewPrompt:
            'What does a pattern of high SRS (39–40) alongside flat or declining ORS/symptom scores by Session 5–6 typically indicate?',
          reviewAnswer:
            'A "warm bond, stalled mechanism" Not-On-Track signature: the client likes the therapist, but hidden task-feasibility barriers, unaddressed external stressors, or a wrong intervention target are blocking real-world change.'
        },
        {
          id: 'frontiers-2-ex6',
          type: 'match',
          ageBand: 'adolescent',
          title: 'Youth/YA MBC Instrument → Optimal Clinical Use Case',
          instruction:
            'Match each evidence-based measurement tool to its distinct operational strength in a 2-minute MBC workflow.',
          pairs: [
            {
              id: 'p1',
              cue: 'ORS / CORS + SRS / CSRS (Miller & Duncan)',
              target: 'Ultra-brief (<60s) every-session tracking of global functioning + real-time alliance rupture detection'
            },
            {
              id: 'p2',
              cue: 'Weisz Top Problems Assessment (TPA)',
              target: 'Idiographic weekly 0–10 severity rating of the youth’s and parent’s own top 3 lived concerns'
            },
            {
              id: 'p3',
              cue: 'RCADS-25 (Youth & Parent versions)',
              target: 'Biweekly/monthly broadband internalizing tracking separating anxiety subtypes from depression across informants'
            },
            {
              id: 'p4',
              cue: 'PHQ-A / PHQ-9 Item 9 + GAD-7',
              target: 'Rapid standardized depression/anxiety severity monitoring with built-in weekly suicidal ideation safety trigger'
            }
          ],
          rationale:
            'Effective MBC does not mean administering exhaustive batteries every week; it pairs an ultra-brief every-session functional/alliance pulse (ORS/SRS or TPA) with targeted biweekly/monthly standardized symptom anchors (RCADS-25, PHQ-A, GAD-7).',
          reviewPrompt:
            'Why is pairing Weisz’s Top Problems Assessment (TPA) with a standardized scale like RCADS-25 especially effective for youth?',
          reviewAnswer:
            'RCADS-25 gives norm-referenced diagnostic benchmarks across informants, while the TPA tracks the exact concrete problems the youth and family care most about in their own words—boosting engagement and ecological sensitivity.'
        }
      ]
    },
    {
      id: 'frontiers-3',
      trackId: 'frontiers',
      unitNumber: 3,
      title: 'Process-Based Therapy (PBT) & Network Psychopathology',
      subtitle: 'Moving from static DSM checklists to idiographic EEMM process networks',
      estimatedMinutes: 9,
      xpReward: 140,
      ageBands: ['child', 'adolescent', 'young_adult'],
      masteryLevel: 'Developmental Nuance',
      exercises: [
        {
          id: 'frontiers-3-ex1',
          type: 'concept',
          title: 'From Latent Disease Entities to Dynamic Process Networks & the EEMM',
          eyebrow: 'Modern Psychopathology & Intervention Science',
          coreMechanism:
            'For 40 years, DSM-based "protocols-for-syndromes" assumed symptoms were passive indicators of an underlying latent disease (like fever and cough reflecting a single virus). Denny Borsboom’s (2017) Network Theory of Mental Disorders overturned that assumption: psychopathology emerges from direct causal interactions among biopsychosocial elements (e.g., sleep loss → irritability → peer conflict → rumination → worse sleep) that lock into self-reinforcing "attractor states" and exhibit hysteresis—persisting even after the original trigger disappears. Building on this, Steven Hayes and Stefan Hofmann’s Process-Based Therapy (PBT) uses the Extended Evolutionary Meta-Model (EEMM) to map idiographic functional processes across 6 psychological dimensions (Cognition, Affect, Attention, Self, Motivation, Overt Behavior) nested within Biophysiological and Sociocultural levels—selecting evidence-based intervention kernels dynamically to perturb the client’s unique maintaining loop.',
          clinicalBullets: [
            'The Non-Ergodicity Problem (Fisher et al., 2018; Hayes et al., 2022): Group-level nomothetic averages rarely match any single individual’s within-person dynamics. "Idionomic" clinical science starts with the individual’s functional network over time and generalizes upward only when patterns hold.',
            'Bridge & Central Nodes (Jones et al., 2021): Comorbidity isn’t two unrelated diseases co-occurring—it’s overlapping symptoms linked by bridge processes (e.g., intolerance of uncertainty or sleep disruption bridging anxiety and depression). Perturbing a high-leverage bridge node collapses downstream symptoms faster than running sequential manuals.',
            'Evolutionary Change Filters (Variation, Selection, Retention, Context): Maladaptive patterns are rigid (low variation), reinforced by short-term relief (faulty selection), and insensitive to shifting contexts. PBT expands healthy variation and retains skills that serve client-chosen values in context.',
            'Transtheoretical Kernel Integration: PBT liberates clinicians from brand-name silos—combining CBT-I sleep anchoring (biophysiological), ACT defusion (cognition/self), SPACE accommodation reduction (sociocultural), and ERP (overt behavior) inside one coherent network map.'
          ],
          developmental: {
            child:
              'Ages 6–11: Draw a simple 4-bubble "Domino Loop" with colored arrows on paper with child and parent ("Scary bedtime thought → body gets jumpy → Mom stays in bed → tired/grumpy at school → harder to fall asleep next night"). Ask: "Which domino should we tip first?"',
            adolescent:
              'Ages 12–17: Frame network mapping as "reverse-engineering your feedback loop" rather than slapping on three DSM labels ("Instead of arguing whether you have GAD, MDD, or ADHD, let’s map how 1 a.m. doomscrolling, morning dread, and skipping first period actually feed each other").',
            young_adult:
              'Ages 18–26: Co-build a live idiographic process diagram on a shared whiteboard/iPad incorporating circadian, relational, and self-narrative loops. Use ecological mini-experiments ("Let’s perturb this one arrow for 5 days and inspect what moves across the rest of the network").'
          },
          evidenceCitation:
            'Borsboom (2017) World Psychiatry; Hofmann & Hayes (2019) Clinical Psychological Science; Hayes et al. (2022) Behaviour Research and Therapy; Fisher et al. (2018) PNAS; Jones et al. (2021) Multivariate Behavioral Research.',
          clinicalPearl:
            'Comorbidity is rarely two separate latent diseases—it is usually one tightly coupled functional network with a high-leverage bridge node waiting to be perturbed.'
        },
        {
          id: 'frontiers-3-ex2',
          type: 'match',
          ageBand: 'young_adult',
          title: 'Mapping Clinical Processes to EEMM Dimensions & Levels',
          instruction:
            'Match each idiographic maintaining process in a 21-year-old’s network to its precise EEMM dimension or nested level.',
          pairs: [
            {
              id: 'p1',
              cue: 'Hyper-scanning peers’ micro-expressions for micro-signs of rejection during seminars',
              target: 'Attention dimension (rigid, threat-locked attentional narrowing)'
            },
            {
              id: 'p2',
              cue: 'Rigid fusion with "I am fundamentally defective and everyone eventually leaves me"',
              target: 'Self dimension (inflexible conceptualized self-story)'
            },
            {
              id: 'p3',
              cue: 'Delayed 3 a.m. circadian phase + 400mg afternoon caffeine driving nocturnal somatic arousal',
              target: 'Biophysiological level (autonomic & sleep-homeostatic dysregulation)'
            },
            {
              id: 'p4',
              cue: 'Parents calling four times daily to solve routine college logistics, reinforcing perceived helplessness',
              target: 'Sociocultural level (interpersonal accommodation contingency)'
            }
          ],
          rationale:
            'Accurate EEMM classification prevents "cognitive-only tunnel vision." When a maintaining driver lives at the biophysiological level (circadian/caffeine arousal) or sociocultural level (parental over-accommodation), cognitive restructuring alone will stall until those nested levels are perturbed.',
          reviewPrompt:
            'What are the 6 psychological dimensions and 2 nested levels of the PBT Extended Evolutionary Meta-Model (EEMM)?',
          reviewAnswer:
            'Six psychological dimensions: Cognition, Affect, Attention, Self, Motivation, and Overt Behavior; two nested levels: Biophysiological and Sociocultural.'
        },
        {
          id: 'frontiers-3-ex3',
          type: 'differential',
          ageBand: 'adolescent',
          vignetteTitle: 'Locating the Highest-Leverage Bridge Node in Comorbid Distress',
          presentation:
            'Tessa, 16, meets full DSM-5-TR criteria for Generalized Anxiety Disorder, Major Depressive Disorder, and Insomnia Disorder. Her idiographic network map shows: evening academic perfectionism → 11 p.m. to 2:30 a.m. anxious rumination + TikTok numbing → 4.5 hours of sleep → intense morning nausea and executive fog → skipping 1st/2nd period → falling behind in AP Calc → harsh shame ("I’m a total failure") + social withdrawal from lunch friends → heightened evening panic before the next school day.',
          keySignals: [
            'Three comorbid DSM diagnoses are tightly coupled inside a single diurnal self-amplifying feedback loop',
            'Late-night rumination/phone-avoidance and sleep collapse act as the upstream bridge converting academic worry into daytime somatic dread, avoidance, and depressive isolation',
            'Self-deprecating thoughts spike primarily AFTER morning avoidance and accumulated missed assignments'
          ],
          prompt:
            'From a Process-Based Therapy and Network Theory perspective, which initial intervention strategy provides the highest-leverage perturbation?',
          options: [
            {
              id: 'opt-1',
              label: 'Run a 12-session standard MDD cognitive restructuring manual first, then address GAD, then insomnia',
              sublabel: 'Treat each comorbid DSM diagnosis sequentially by severity',
              isCorrect: false,
              rationale:
                'Sequential single-disorder manuals ignore network coupling. Challenging Tessa’s depressive shame cognitions while she continues sleeping 4.5 hours and skipping first period leaves the upstream physiological/behavioral engine generating fresh real-world failure evidence every morning.'
            },
            {
              id: 'opt-2',
              label: 'Target the upstream bridge hub: pair brief CBT-I circadian/device anchoring with an evening "worry-shutdown" & graded morning school-entry kernel',
              sublabel: 'Perturb the sleep–avoidance bridge node first and monitor downstream cascades across anxiety and mood',
              isCorrect: true,
              rationale:
                'In Borsboom’s network framework and PBT, intervening on a high-centrality bridge node (nocturnal rumination/sleep collapse coupled to morning avoidance) disrupts the core causal pathway fueling all three syndromes simultaneously—yielding rapid cross-domain ripple effects.'
            },
            {
              id: 'opt-3',
              label: 'Focus exclusively on self-esteem enhancement and positive affirmations to dissolve her shame',
              sublabel: 'Target the "Self" node directly before asking for any behavioral or sleep changes',
              isCorrect: false,
              rationale:
                'Shame in Tessa’s network is largely a downstream consequence of chronic sleep exhaustion and mounting missed classes. Affirmations without perturbing the sleep/attendance loop rarely hold against daily functional collapse.'
            },
            {
              id: 'opt-4',
              label: 'Recommend temporary medical homebound schooling until her PHQ-A and GAD-7 normalize',
              sublabel: 'Remove the school stressor to let the network reset passively',
              isCorrect: false,
              rationale:
                'Due to hysteresis and negative reinforcement, pulling Tessa completely out of school removes social contact, amplifies diurnal circadian drift, and locks in an even deeper avoidant attractor state.'
            }
          ],
          takeaway:
            'In tightly coupled youth comorbidity, map the directional arrows first and strike the highest-leverage bridge hub (often sleep/arousal + avoidance loops) rather than marching through sequential DSM manuals.',
          reviewPrompt:
            'Why does Network Theory explain the clinical phenomenon of "hysteresis" after a stressor ends?',
          reviewAnswer:
            'Once strongly connected symptoms form a self-reinforcing feedback loop (attractor state), they sustain one another autonomously even after the triggering stressor disappears—requiring active perturbation of maintaining links.'
        },
        {
          id: 'frontiers-3-ex4',
          type: 'dialogue',
          ageBand: 'young_adult',
          clientLabel: 'Mateo, 21 — Pre-med senior overwhelmed by four diagnostic labels',
          sessionContext:
            'Mateo brings a three-page print-out from an online evaluation listing GAD, Persistent Depressive Disorder, ADHD-Inattentive, and possible OCD. He looks defeated and asks how therapy could possibly fix four broken brain conditions before MCAT season.',
          clientQuote:
            'Look at this list—I basically have four mental illnesses stacked on top of each other. How am I supposed to fix all four? Which disorder do we even start with?',
          prompt:
            'Which therapist response translates Process-Based Therapy and Network Science into an empowering, collaborative young-adult framing?',
          options: [
            {
              id: 'opt-1',
              label: 'Reassure Mateo that online evaluations over-diagnose and tell him he probably only has GAD',
              sublabel: '"Don’t worry about those labels—most of that is just garden-variety anxiety wearing different hats."',
              isCorrect: false,
              rationale:
                'Dismissing his distress as "just anxiety" risks invalidation and still stays trapped inside a latent-disease model ("which single box do you belong in?") rather than mapping functional mechanisms.'
            },
            {
              id: 'opt-2',
              label: 'Rank the four diagnoses by DSM severity and propose a 40-week sequential treatment roadmap',
              sublabel: '"We’ll stabilize the depression for 10 weeks, then move to OCD ERP, then ADHD coaching, then GAD."',
              isCorrect: false,
              rationale:
                'A 40-week siloed diagnostic queue reinforces hopelessness ("I’m fundamentally broken in four places") and misses the shared transdiagnostic processes driving his MCAT paralysis right now.'
            },
            {
              id: 'opt-3',
              label: 'Reframe the four labels as one interconnected functional system and invite him to co-map the live arrows on the whiteboard',
              sublabel: '"Seeing four labels on paper would make anyone feel buried. Modern clinical science actually sees this differently: instead of four separate diseases living in your brain, those symptoms are usually talking to each other in one tight feedback loop—like perfectionistic checking feeding task paralysis, which triggers dread and late-night exhaustion. Want to spend 10 minutes mapping your exact arrows on this board so we can find the single leverage point that shifts the whole system?"',
              isCorrect: true,
              rationale:
                'This response demystifies comorbidity using Borsboom & Hayes’s network logic, immediately lowers shame/overwhelm, respects Mateo’s analytical pre-med identity ("mapping the system"), and recruits him as an active co-scientist in locating high-leverage perturbation points.'
            },
            {
              id: 'opt-4',
              label: 'Pivot to unstructured supportive listening so he feels less overwhelmed by clinical frameworks',
              sublabel: '"Let’s put the labels away completely and just talk openly about how heavy senior year feels."',
              isCorrect: false,
              rationale:
                'While supportive empathy matters, dropping active functional formulation leaves an analytical young adult stuck in ambiguity without a clear mechanism for reducing MCAT-season impairment.'
            }
          ],
          takeaway:
            'Translating scary multi-diagnosis lists into a single co-drawn functional process network replaces passive "broken-brain" hopelessness with testable scientific agency.',
          reviewPrompt:
            'How does Process-Based Therapy reframe multi-diagnosis comorbidity for an overwhelmed young adult?',
          reviewAnswer:
            'As a single interconnected idiographic network of causally linked biopsychosocial processes—shifting focus from "curing four separate diseases" to perturbing the few high-leverage arrows sustaining the loop.'
        },
        {
          id: 'frontiers-3-ex5',
          type: 'sequence',
          ageBand: 'adolescent',
          title: 'Executing a Dynamic Process-Based Therapy (PBT) Cycle',
          instruction:
            'Order the 5 core steps of an idiographic PBT clinical formulation and intervention cycle (Hayes & Hofmann).',
          scenario:
            'You are shifting a stalled 15-year-old client from a rigid manualized depression workbook to a dynamic Process-Based Therapy workflow.',
          orderedSteps: [
            {
              id: 'step-1',
              text: 'Clarify the client’s personally meaningful life goal and identify the dominant maladaptive attractor state blocking it.',
              hint: 'Anchor the network in what the client actually wants their life to move toward.'
            },
            {
              id: 'step-2',
              text: 'Map the idiographic interacting nodes across EEMM psychological dimensions plus biophysiological and sociocultural contexts.',
              hint: 'Include sleep/physiology and family/peer contingencies alongside thoughts and behaviors.'
            },
            {
              id: 'step-3',
              text: 'Identify self-amplifying feedback loops and select the highest-leverage, most modifiable bridge node to perturb first.',
              hint: 'Look for directional arrows with strong downstream reach and realistic client buy-in.'
            },
            {
              id: 'step-4',
              text: 'Deploy a targeted, evidence-based therapeutic kernel (regardless of modality brand) designed to introduce healthy variation at that node.',
              hint: 'Match the specific process to the best empirical kernel (e.g., defusion, behavioral experiment, circadian anchor, parent contingency shift).'
            },
            {
              id: 'step-5',
              text: 'Track within-person idiographic change over the next 1–2 weeks to verify whether the perturbation weakened downstream links, then retain or pivot.',
              hint: 'Treat every intervention as an empirical N=1 test.'
            }
          ],
          rationale:
            'PBT operates as iterative idionomic science: map the client’s dynamic EEMM system, select the highest-leverage modifiable bridge node, apply a precision evidence-based kernel, and evaluate real-time within-person network ripple effects.',
          reviewPrompt:
            'What makes PBT "idionomic" rather than purely nomothetic?',
          reviewAnswer:
            'It begins with longitudinal within-person functional process networks (idiographic N=1 data) to guide dynamic kernel selection, integrating nomothetic evidence only when it fits the individual’s active processes.'
        },
        {
          id: 'frontiers-3-ex6',
          type: 'spotter',
          ageBand: 'child',
          title: 'Spotting Latent-Disease Protocol Lock-In in Child Supervision',
          context:
            'Case consultation note for Owen, 10, presenting with bedtime separation panic, daytime school irritability, and homework refusal.',
          instruction:
            'Identify the single segment in this consultation record that reflects rigid latent-disease thinking rather than Process-Based network formulation.',
          segments: [
            {
              id: 'seg-1',
              speaker: 'Note',
              text: 'Network map shows bedtime separation fear triggers 90 minutes of parental reassurance and co-sleeping delays, cutting Owen’s sleep to 7 hours.',
              isError: false,
              explanation:
                'Accurately links affective distress (bedtime fear), sociocultural contingency (parental accommodation), and biophysiological consequence (sleep curtailment).'
            },
            {
              id: 'seg-2',
              speaker: 'Note',
              text: 'Morning sleep deficit lowers Owen’s frustration tolerance, driving explosive homework refusal and peer snapping at school, which intensifies nighttime shame and clinginess.',
              isError: false,
              explanation:
                'Clearly traces the bidirectional feedback loop closing the network back onto bedtime anxiety.'
            },
            {
              id: 'seg-3',
              speaker: 'Therapist',
              text: 'Because Owen’s irritable outbursts meet criteria for Oppositional Defiant Disorder in addition to Separation Anxiety, we must pause anxiety work for 8 weeks and run a separate behavioral parent-management compliance protocol strictly for ODD before revisiting bedtime.',
              isError: true,
              explanation:
                'Error: Reifying downstream sleep-deprived irritability as an independent latent "ODD entity" and pausing the upstream bedtime-accommodation hub reflects rigid DSM protocol lock-in. In Owen’s network, bedtime accommodation and sleep loss are the primary engine driving daytime irritability.'
            },
            {
              id: 'seg-4',
              speaker: 'Parent',
              text: 'Honestly, on the rare weekends when he falls asleep by 8:30 and gets 10 hours of sleep, he’s sweet, flexible, and doesn’t argue at all.',
              isError: false,
              explanation:
                'Naturalistic N=1 contextual evidence confirming that daytime irritability is tightly coupled to the sleep/bedtime node rather than an autonomous oppositional disorder.'
            }
          ],
          correction:
            'Keep the unified network intact: perturb the upstream bedtime-accommodation/sleep hub first (using SPACE-informed supportive accommodation reduction + predictable wind-down) and track whether daytime irritability drops automatically as sleep rebounds—adding frustration-tolerance skills only if residual daytime nodes persist.',
          reviewPrompt:
            'How does mapping a child’s idiographic network prevent misdiagnosing secondary irritability as an independent behavioral disorder?',
          reviewAnswer:
            'It reveals causal temporal links—such as anxiety-driven bedtime accommodation causing sleep loss that fuels daytime irritability—so clinicians target the upstream driver rather than running an unneeded parallel ODD protocol.'
        }
      ]
    },
    {
      id: 'frontiers-4',
      trackId: 'frontiers',
      unitNumber: 4,
      title: 'Single-Session Interventions (SSIs) & Emerging Youth Science',
      subtitle: 'Scalable waitlist SSIs, precision brief models & separating digital hype from effect size',
      estimatedMinutes: 9,
      xpReward: 150,
      ageBands: ['child', 'adolescent', 'young_adult'],
      masteryLevel: 'Expert Synthesis',
      exercises: [
        {
          id: 'frontiers-4-ex1',
          type: 'concept',
          title: 'Evidence-Based SSIs, the B.E.S.T. Architecture & Waitlist Stepped Care',
          eyebrow: 'Scalable Precision Youth Science',
          coreMechanism:
            'Over half of youth who enter outpatient care attend only 1–3 sessions—and millions more sit on 6-to-24-month waitlists receiving zero intervention. Jessica Schleider’s Lab for Scalable Mental Health proved that intentionally engineered Single-Session Interventions (SSIs) produce reliable, durable clinical gains: Schleider & Weisz’s (2017) meta-analysis of 50 RCTs found a mean post-intervention effect of g = 0.32, and Schleider et al.’s (2022, Nature Human Behaviour) nationwide RCT (N = 2,452 adolescents) showed that a single 20–30 minute self-guided SSI—either Project Personality (growth mindset of personality) or Project ABC (Action Brings Change, brief behavioral activation)—significantly reduced depression, hopelessness, and agency deficits at 3-month follow-up (d ≈ 0.18–0.21) compared to an active control. Parent-facing SSIs like Project EMPOWER (Sung et al., 2021) similarly reduce parental accommodation of child anxiety in a single sitting.',
          clinicalBullets: [
            'The B.E.S.T. Design Architecture (Schleider et al., 2020): Effective SSIs do not cram 12 sessions into 30 minutes; they combine four precise mechanisms—Brain science (neuroplasticity normalizing change), Empowering youth as experts/helpers, Saying-is-believing self-persuasion writing, and Testimonials from relatable near-peers.',
            'Waitlist Stepped-Care Reality: For clinicians with a 2-year waitlist, deploying validated open-access SSIs (e.g., Project YES / Project Personality / Project ABC / Project EMPOWER) at waitlist entry transforms an inert waiting period into active agency-building—while clearly consenting families that SSIs are bridges, not substitutes for acute/comprehensive care.',
            'Critical Appraisal of Digital Mental Health (DMH) & AI Hype: Unguided consumer mental health apps show catastrophic real-world attrition (Baumel et al., 2019: median 30-day retention <4%), and commercial trials routinely inflate effect sizes using waitlist controls and completer-only analyses (Torous et al., 2021; Linardon et al., 2024).',
            'LLM/AI Safety Boundary: General-purpose or unvalidated therapy chatbots lack reliable crisis escalation, reinforce sycophantic reassurance/compulsions in OCD/anxiety, and must never replace clinical triage for youth risk.'
          ],
          developmental: {
            child:
              'Ages 6–11: Direct the SSI to the highest-leverage system actor—the caregiver. Deploy parent-facing SSIs (such as Project EMPOWER) targeting parental accommodation of child anxiety so families gain immediate, supportive behavioral levers while awaiting full family therapy.',
            adolescent:
              'Ages 12–17: Autonomy and anti-patronizing framing are decisive. Offer Project Personality or Project ABC (via Project YES) as an optional "25-minute science-backed experiment designed with teens, where you’re treated as an expert giving advice to a younger peer—not lectured by an adult."',
            young_adult:
              'Ages 18–26: Integrate therapist-guided Single-Session Consultation (SSC) as a precision waitlist bridge or booster: co-identify one concrete values-aligned bottleneck, build a 2-week micro-experiment using saying-is-believing synthesis, and schedule a brief MBC pulse check.'
          },
          evidenceCitation:
            'Schleider & Weisz (2017) JAACAP; Schleider et al. (2022) Nature Human Behaviour; Schleider et al. (2020) Clinical Psychology Review; Sung et al. (2021) JMIR Mental Health; Baumel et al. (2019) JMIR; Torous et al. (2021) World Psychiatry.',
          clinicalPearl:
            'A great Single-Session Intervention never tries to shrink 12 sessions into one hour—it targets one malleable belief or action lever (agency, neuroplasticity, accommodation) using saying-is-believing self-persuasion.'
        },
        {
          id: 'frontiers-4-ex2',
          type: 'match',
          ageBand: 'adolescent',
          title: 'B.E.S.T. SSI Design Ingredients → Psychological Mechanism',
          instruction:
            'Match each element of Schleider’s B.E.S.T. SSI architecture to its exact active mechanism of change.',
          pairs: [
            {
              id: 'p1',
              cue: 'B — Brain science / neuroplasticity explanation',
              target: 'De-shames distress and counters fixed-trait hopelessness ("my brain is permanently stuck this way") with biological malleability'
            },
            {
              id: 'p2',
              cue: 'E — Empowering youth as helpers/co-experts',
              target: 'Bypasses adolescent psychological reactance by shifting the teen from passive patient to active contributor'
            },
            {
              id: 'p3',
              cue: 'S — Saying-is-believing written exercise',
              target: 'Consolidates lasting attitude/behavior change via self-persuasion as the youth advises a struggling peer in their own words'
            },
            {
              id: 'p4',
              cue: 'T — Near-peer testimonials',
              target: 'Normalizes setbacks and models credible coping trajectories from relatable peers rather than distant adult authorities'
            }
          ],
          rationale:
            'The durability of 25-minute SSIs at 3- to 9-month follow-ups relies heavily on social-psychological self-persuasion (Walton; Schleider) rather than didactic information transfer. When youth actively generate advice for a peer using neuroplasticity principles, they internalize agency far more deeply than when lectured.',
          reviewPrompt:
            'What does the B.E.S.T. acronym stand for in Schleider’s Single-Session Intervention design framework?',
          reviewAnswer:
            'Brain science (neuroplasticity), Empowering youth as experts, Saying-is-believing self-persuasion exercises, and Testimonials from near-peers.'
        },
        {
          id: 'frontiers-4-ex3',
          type: 'dialogue',
          ageBand: 'adolescent',
          clientLabel: 'Zoe, 15 — Waitlisted teen attending a single-session bridge consultation',
          sessionContext:
            'Your practice waitlist for ongoing weekly therapy is 9 months. You offer Zoe a structured 45-minute Single-Session Consultation (SSC) plus optional access to Project Personality. Zoe crosses her arms immediately upon sitting down.',
          clientQuote:
            'Honestly, what’s even the point of doing one session if I’m stuck waiting months for real therapy? I’ve felt miserable since eighth grade—one conversation isn’t going to magically cure me.',
          prompt:
            'Which therapist response embodies evidence-based SSI / Single-Session Consultation framing without overselling or inducing hopelessness?',
          options: [
            {
              id: 'opt-1',
              label: 'Reassure her optimistically that one session can actually resolve depression for most teens',
              sublabel: '"You’d be surprised—the research shows single sessions are basically just as effective as long-term therapy, so you might not even need the waitlist!"',
              isCorrect: false,
              rationale:
                'Overstating SSI effect sizes (d ≈ 0.20–0.32 vs. active controls) destroys credibility with a skeptical teen and misrepresents clinical science. SSIs are potent agency-catalysts and bridges—not universal cures replacing ongoing care for complex needs.'
            },
            {
              id: 'opt-2',
              label: 'Agree sympathetically and spend the 45 minutes taking a thorough developmental intake history for later',
              sublabel: '"I hear you—waitlists are awful. Let’s use today just to gather your background history so whoever sees you in 9 months has a head start."',
              isCorrect: false,
              rationale:
                'Turning a single-session consultation into a passive bureaucratic intake wastes the highest-leverage window for instilling agency and confirms Zoe’s belief that nothing meaningful can happen until months from now.'
            },
            {
              id: 'opt-3',
              label: 'Validate her realism, clarify the precision goal of today, and recruit her agency around one testable shift',
              sublabel: '"You’re 100% right—45 minutes isn’t a magic cure for two years of misery, and I’d be suspicious if someone claimed it was. Today isn’t about fixing everything; it’s about finding one concrete pattern that’s draining you most right now and building one doable experiment you actually control over the next two weeks—so you’re not stuck hitting pause on your life while waiting. Want to pick the one snag that’s annoying you most this week?"',
              isCorrect: true,
              rationale:
                'This response honors adolescent skepticism, avoids toxic positivity, establishes an honest stepped-care frame, and immediately shifts Zoe into active agency around a single high-leverage target—consistent with Schleider’s SSC model and single-session therapy evidence.'
            },
            {
              id: 'opt-4',
              label: 'Hand her a 12-page CBT coping packet so she can self-treat during the wait',
              sublabel: '"Let’s run through cognitive distortions, progressive muscle relaxation, sleep hygiene, and opposite action quickly so you have the whole toolkit."',
              isCorrect: false,
              rationale:
                'Information-dumping an entire manual into one session violates core SSI design principles, triggers cognitive overload, and yields poor retention compared to focusing deeply on one personally chosen mechanism.'
            }
          ],
          takeaway:
            'Effective Single-Session Consultations validate realism ("not a magic cure"), refuse passive intake-only waste, and focus sharply on one client-chosen agency lever.',
          reviewPrompt:
            'Why should a clinician avoid trying to cover an entire multi-skill CBT toolkit during a Single-Session Consultation?',
          reviewAnswer:
            'Cramming multiple skills dilutes depth, overwhelms working memory, and turns the client into a passive recipient; effective SSIs target one high-leverage belief or behavioral experiment to maximize perceived agency.'
        },
        {
          id: 'frontiers-4-ex4',
          type: 'differential',
          ageBand: 'young_adult',
          vignetteTitle: 'Critical Appraisal: Separating Digital Mental Health Hype from Replicated Science',
          presentation:
            'A well-funded startup pitches a "Generative AI Companion + VR Calm App" for your waitlisted 16–24-year-olds. Their slide deck boasts: "d = 0.88 anxiety reduction in 4 weeks! 91% user satisfaction!" When you inspect the fine print of their whitepaper, you find: (a) N = 64 college students recruited via Instagram ads; (b) compared against a no-treatment waitlist control; (c) 68% dropped out before Week 4, and the d = 0.88 was calculated exclusively on the 20 completers (per-protocol analysis); and (d) the AI chatbot uses an unconstrained general LLM with a small disclaimer banner reading "Not for emergencies."',
          keySignals: [
            'Waitlist-only control group inflates digital effect sizes substantially relative to active controls',
            '68% attrition + completer-only (per-protocol) analysis instead of Intent-to-Treat (ITT) creates severe survivorship bias',
            'Unconstrained LLM architecture poses documented risks of sycophantic reassurance and inadequate crisis escalation in youth'
          ],
          prompt:
            'Which methodological appraisal best captures why you should decline deploying this tool to your waitlist?',
          options: [
            {
              id: 'opt-1',
              label: 'Reject solely because digital interventions never work for youth without a live therapist',
              sublabel: 'All self-guided digital tools have zero replicated clinical value',
              isCorrect: false,
              rationale:
                'Over-generalized skepticism is also unscientific. Rigorously designed, brief, active-controlled self-guided digital SSIs (e.g., Schleider’s Project YES) and guided iCBT have robust ITT evidence—the problem here is atrocious trial methodology and unsafe AI architecture, not the digital medium itself.'
            },
            {
              id: 'opt-2',
              label: 'Adopt it cautiously because d = 0.88 is large enough to remain meaningful even if slightly inflated',
              sublabel: 'Waitlist families have nothing else, so any large effect size is worth trying',
              isCorrect: false,
              rationale:
                'Per-protocol analysis after 68% dropout against a waitlist control can turn a null or even mildly harmful intervention into an apparent d = 0.88. Deploying an unconstrained LLM to vulnerable youth without crisis safeguards also carries real ethical and clinical liability.'
            },
            {
              id: 'opt-3',
              label: 'Decline due to compounded waitlist-control + completer-bias inflation and unacceptable unguarded LLM clinical risk',
              sublabel: 'Require Intent-to-Treat analyses against active controls, transparent real-world retention data, and hard-coded clinical safety rails before recommending any digital adjunct',
              isCorrect: true,
              rationale:
                'This nails modern digital mental health appraisal (Torous et al., 2021; Linardon et al., 2024): ITT vs. completer bias, waitlist vs. active control inflation, real-world retention collapse, and LLM safety/sycophancy risks are the exact red flags separating rigorous digital clinical science from commercial hype.'
            },
            {
              id: 'opt-4',
              label: 'Approve it only for your OCD and panic clients because an always-available AI companion provides instant reassurance at 2 a.m.',
              sublabel: '24/7 availability fills the gap between human sessions',
              isCorrect: false,
              rationale:
                'An unconstrained, sycophantic 24/7 reassurance bot is actively iatrogenic for OCD and panic disorder—functioning as an infinite compulsive reassurance machine that strengthens threat-intolerance loops.'
            }
          ],
          takeaway:
            'When evaluating digital or AI youth tools, demand four non-negotiables: Intent-to-Treat (not completer-only) effect sizes, active control comparators, transparent real-world retention, and deterministic crisis/anti-reassurance safety rails.',
          reviewPrompt:
            'What three methodological red flags most commonly inflate reported effect sizes in commercial digital mental health apps?',
          reviewAnswer:
            '1) Waitlist-only (no-treatment) control groups; 2) completer-only (per-protocol) analyses hiding massive attrition instead of Intent-to-Treat; and 3) small, self-selected convenience samples.'
        },
        {
          id: 'frontiers-4-ex5',
          type: 'sequence',
          ageBand: 'child',
          title: 'Designing an Ethical Waitlist Stepped-Care Protocol',
          instruction:
            'Order the 5 steps to build an empirically grounded waitlist-bridge system for a youth/young-adult practice with a long waitlist.',
          scenario:
            'Your clinic has an 18-month waitlist for children, teens, and young adults. You want to replace a passive "we’ll call you in a year" queue with ethical, science-backed stepped care.',
          orderedSteps: [
            {
              id: 'step-1',
              text: 'Conduct brief initial acuity/risk triage at inquiry so youth with acute suicidality, psychosis, or severe eating-disorder medical risk are routed to immediate higher-level care rather than a waitlist.',
              hint: 'Safety triage always precedes waitlist placement.'
            },
            {
              id: 'step-2',
              text: 'Provide transparent informed consent framing waitlist SSIs as optional, evidence-based agency bridges—not a therapeutic relationship or replacement for comprehensive treatment.',
              hint: 'Protect ethical boundaries and realistic expectations.'
            },
            {
              id: 'step-3',
              text: 'Match age-appropriate, open-access, RCT-validated SSIs to the referral profile (e.g., Project EMPOWER for parents of anxious 6–11s; Project Personality or Project ABC for teens/young adults).',
              hint: 'Deploy only tools backed by active-controlled ITT research.'
            },
            {
              id: 'step-4',
              text: 'Pair waitlist bridges with clear crisis resources and an automated or periodic brief check-in/MBC pulse to flag families whose acuity escalates during the wait.',
              hint: 'Maintain a safety net without promising unscheduled therapy.'
            },
            {
              id: 'step-5',
              text: 'When the client reaches the top of the waitlist, integrate what worked (or stalled) from their SSI directly into Session 1’s Process-Based formulation.',
              hint: 'Turn waitlist data into immediate Session 1 momentum.'
            }
          ],
          rationale:
            'Stepped-care waitlist design transforms a structural public-health bottleneck into ethical, scalable clinical impact—combining acuity triage, clear consent boundaries, Schleider’s RCT-validated SSIs, and seamless MBC/PBT intake integration.',
          reviewPrompt:
            'For parents of anxious children (ages 6–11) sitting on a clinic waitlist, which validated SSI directly targets a core maintaining mechanism?',
          reviewAnswer:
            'Parent-facing SSIs like Project EMPOWER (Sung et al., 2021), which reduce parental accommodation of child anxiety in a single ~30-minute self-guided module.'
        },
        {
          id: 'frontiers-4-ex6',
          type: 'spotter',
          ageBand: 'adolescent',
          title: 'Spotting the Fixed-Trait / Passive-Recipient Pitfall in Brief Intervention',
          context:
            'A clinician is attempting to run a 30-minute growth-mindset Single-Session Intervention with Marcus, 14, who feels hopeless after being cut from varsity soccer and struggling with depressive withdrawal.',
          instruction:
            'Identify the single therapist segment that actively undermines the core mechanism of an evidence-based SSI.',
          segments: [
            {
              id: 'seg-1',
              speaker: 'Therapist',
              text: 'Here’s a quick story written by a 16-year-old who also felt totally crushed after getting benched—let’s read what shifted for him over the next few weeks.',
              isError: false,
              explanation:
                'Uses relatable near-peer testimonials (the "T" in B.E.S.T.) to normalize setbacks without lecturing.'
            },
            {
              id: 'seg-2',
              speaker: 'Therapist',
              text: 'The reason people get stuck in sadness isn’t weakness—it’s that teen brains have a genetic depression circuit that is pretty hardwired once it turns on, so our main goal is just accepting that your personality leans pessimistic and memorizing these five coping rules I wrote down for you.',
              isError: true,
              explanation:
                'Error: Framing distress as a hardwired genetic/personality trait actively induces fixed-mindset hopelessness (the exact opposite of Schleider’s neuroplasticity mechanism), while prescribing top-down "rules I wrote down" puts Marcus in a passive-recipient role that triggers adolescent reactance.'
            },
            {
              id: 'seg-3',
              speaker: 'Client',
              text: 'So if my brain is basically wired to be pessimistic, I guess I just have to wait for it to pass?',
              isError: false,
              explanation:
                'Marcus immediately mirrors the iatrogenic fixed-trait message, demonstrating reduced perceived agency.'
            },
            {
              id: 'seg-4',
              speaker: 'Therapist',
              text: 'Before we wrap, imagine a 7th grader just got cut from his team and thinks he’ll always feel this awful—write a three-sentence note in your own words about what you’d tell him about how brains adapt after a hit.',
              isError: false,
              explanation:
                'A classic saying-is-believing self-persuasion prompt (the "S" in B.E.S.T.), though its potency depends on anchoring it in neuroplasticity rather than fixed-trait messaging.'
            }
          ],
          correction:
            'Anchor in neuroplasticity and collaborative agency: "Because teen brains are in one of the highest neuroplasticity windows of human life, emotional circuits aren’t concrete—they rewire based on small repeated actions. Nothing about getting cut locks in who you’ll be six months from now. What’s one small way you’ve seen your own brain adapt after a tough hit before?"',
          reviewPrompt:
            'Why can overly biological "hardwired chemical/genetic defect" psychoeducation backfire in youth depression interventions?',
          reviewAnswer:
            'Biogenetic essentialism increases prognostic pessimism and fixed-trait hopelessness (Lebowitz & Ahn, 2014; Schleider), whereas neuroplasticity framing preserves non-blaming validation while cultivating agency for change.'
        }
      ]
    }
  ],
  caseSimulation: {
    id: 'case-frontiers-1',
    trackId: 'frontiers',
    title: 'Unmasking Burnout: Sam’s Process-Based Reset',
    clientProfile:
      'Sam, 22 (they/them) — First-year computational linguistics grad student, recently late-identified AuDHD, referred for "treatment-resistant depression & social anxiety"',
    ageBand: 'young_adult',
    setting:
      'Outpatient specialty psychology practice (post-waitlist intake integrating Neurodivergence-Affirming Care, MBC/FIT, PBT & SSI Agency Framing)',
    presentingProblem:
      'Four years of prior standard CBT challenged Sam’s fluorescent-light and open-office sensory overwhelm as "catastrophizing" and prescribed graded unaccommodated networking exposures. Sam arrives guarded, exhausted, experiencing post-seminar verbal shutdowns, and convinced therapy only tries to "sand down my brain until it looks normal."',
    modalitiesIntegrated: [
      'Neurodivergence-Affirming Care',
      'Measurement-Based Care (FIT/MBC)',
      'Process-Based Therapy (EEMM)',
      'Single-Session Agency Framing'
    ],
    difficulty: 'Master Clinician',
    xpReward: 200,
    stages: [
      {
        id: 'case-frontiers-1-s1',
        stageLabel: 'Session 1 — Repairing Iatrogenic Injury & Differential Formulation',
        narrative:
          'Sam sits stiffly on the edge of the sofa, holding an unlit phone tightly and avoiding eye contact. Their intake packet lists 4 years of prior CBT and two SSRI trials with minimal gain. They say flatly: "My last therapist told me my headaches in the fluorescent lab were somaticized catastrophizing and made me sit in the crowded student union for an hour without headphones until my SUDS dropped. I just stopped being able to talk after those sessions. Honestly, I only came off your waitlist because my advisor noticed I missed three lab meetings."',
        clinicalData: [
          'PHQ-9: 19 (severe fatigue, psychomotor slowing, concentration collapse; Item 9 = 0)',
          'GAD-7: 15 | ORS: 16/40 | CAT-Q (Camouflaging): 148 (very high masking load)',
          'Developmental note: Reports intense joy and crisp focus when building syntax parsers alone at night in dim quiet lighting'
        ],
        decisionPrompt:
          'How do you open Session 1 to differentiate Sam’s presentation accurately and repair epistemic trust after iatrogenic CBT?',
        options: [
          {
            id: 's1-opt-1',
            approachTag: 'Affirming Differential + Trust Repair',
            therapistAction:
              'Validate the prior therapy injury explicitly ("Challenging real sensory pain as catastrophizing taught you to override your own nervous system"), offer immediate room sensory adjustments (dimming overhead lights, zero eye-contact requirement), and share the differential hypothesis of autistic masking burnout vs. pure MDD—pointing directly to their intact solitary coding joy and high CAT-Q score.',
            quality: 'optimal',
            allianceDelta: 2,
            skillDelta: 2,
            clientResponse:
              'Sam exhales visibly, leans back into the couch for the first time, and turns off the harsh lamp next to them. "Wait—so I’m not failing depression treatment? When I’m in quiet dim light coding, I actually love my life. I just lose the ability to form sentences after four hours of performing normal in the lab."',
            supervisorNote:
              'Masterful execution. You immediately separated autistic burnout (skill regression, sensory intolerance, preserved low-demand special-interest joy) from melancholic MDD, corrected Double Empathy/sensory friction in vivo, and restored epistemic trust.'
          },
          {
            id: 's1-opt-2',
            approachTag: 'Gentle Traditional CBT Re-Engagement',
            therapistAction:
              'Empathize that their prior therapist pushed too fast, and suggest restarting a gentler, slower exposure hierarchy to the student union paired with Behavioral Activation so their PHQ-9 of 19 begins dropping.',
            quality: 'partial',
            allianceDelta: -1,
            skillDelta: 0,
            clientResponse:
              'Sam’s posture tightens again. "Okay... I guess we can try slower exposure if you think that’s what I have to do, though honestly just hearing ‘exposure hierarchy’ makes my chest shut down."',
            supervisorNote:
              'Even "gentle" unaccommodated sensory exposure misformulates neurological overload as conditioned fear avoidance, risking another masking-burnout collapse and reinforcing compliant masking inside therapy.'
          },
          {
            id: 's1-opt-3',
            approachTag: 'Diagnostic Re-Testing Delay',
            therapistAction:
              'Tell Sam that before doing any clinical work, you need 3 sessions of formal diagnostic re-assessment to confirm whether their PHQ-9 of 19 reflects treatment-resistant MDD, Social Anxiety Disorder, or Autism.',
            quality: 'pitfall',
            allianceDelta: -2,
            skillDelta: 0,
            clientResponse:
              'Sam stares at the floor and nods stiffly. "Sure. More questionnaires. I’ll just answer them." Their answers shorten to two-word replies for the rest of the hour.',
            supervisorNote:
              'Prioritizing latent-disease diagnostic gatekeeping over immediate sensory safety and affirming formulation repeats the exact invalidating medical gaze Sam has endured for four years.'
          }
        ]
      },
      {
        id: 'case-frontiers-1-s2',
        stageLabel: 'Session 2 — Building an Idiographic PBT Network (EEMM)',
        narrative:
          'Sam returns with slightly more energy after wearing noise-dampening earbuds in the lab twice this week, though they crashed hard Thursday evening and missed a thesis draft deadline. Sam asks: "Okay, I get that it’s burnout plus AuDHD plus anxiety—but everything feels tangled together. Where do we even start without making me mask harder?"',
        clinicalData: [
          'ORS: 19/40 (+3) | PHQ-9: 17 | SRS (Session 1): 38/40',
          'Weekly pattern: Open-lab sensory/masking overload → interoceptive dissociation (forgets lunch/water) → 6 p.m. executive collapse → late-night thesis paralysis → harsh shame ("I’m an imposter") → compensatory hyper-masking the next morning'
        ],
        decisionPrompt:
          'How do you formulate Sam’s treatment plan using Process-Based Therapy (EEMM) and Network Theory?',
        options: [
          {
            id: 's2-opt-1',
            approachTag: 'Siloed Modality Sequencing',
            therapistAction:
              'Propose a clean 3-phase protocol: 6 weeks of ADHD executive-function coaching first, followed by 6 weeks of ACT for imposter shame, followed by social skills coaching for lab meetings.',
            quality: 'partial',
            allianceDelta: 0,
            skillDelta: 1,
            clientResponse:
              'Sam furrows their brow. "Six weeks of scheduling apps won’t stop me from dissociating at 2 p.m. in that loud lab—I already have four planner apps I abandon whenever I crash."',
            supervisorNote:
              'Sequential symptom protocols ignore network coupling: ADHD planning tools reliably collapse when upstream biophysiological sensory/masking overload remains untouched.'
          },
          {
            id: 's2-opt-2',
            approachTag: 'Idiographic EEMM Network Perturbation',
            therapistAction:
              'Co-draw Sam’s live feedback loop on a whiteboard across EEMM levels (Biophysiological sensory/fuel depletion → Attention/Interoception dissociation → Overt executive collapse → Self-shame story → Sociocultural hyper-masking) and target the highest-leverage upstream bridge hub first: scheduled midday sensory/fuel decompression breaks + low-friction lab acoustics before touching thesis productivity.',
            quality: 'optimal',
            allianceDelta: 2,
            skillDelta: 2,
            clientResponse:
              'Sam lights up and grabs a marker to add an arrow between "skipping lunch" and "4 p.m. verbal lag." "Seeing it as a systems diagram makes total sense—I’m literally debugging a feedback loop instead of trying to fix a defective personality."',
            supervisorNote:
              'Outstanding PBT translation. Using Sam’s computational-linguistics strengths to co-map an EEMM systems diagram targets the upstream biophysiological/masking bridge hub and recruits Sam as an active N=1 co-scientist.'
          },
          {
            id: 's2-opt-3',
            approachTag: 'Premature Cognitive Defusion Only',
            therapistAction:
              'Focus Session 2 exclusively on ACT cognitive defusion exercises for the "I’m an imposter" thought so shame stops driving Thursday crashes.',
            quality: 'pitfall',
            allianceDelta: -1,
            skillDelta: 0,
            clientResponse:
              'Sam tries the defusion exercise politely, then says quietly: "Saying ‘I notice I’m having the thought I’m an imposter’ doesn’t really stop my brain from turning to static after six hours of fluorescent buzzing."',
            supervisorNote:
              'Targeting a downstream cognitive/self node while ignoring an active upstream biophysiological/sensory bridge hub makes even affirming third-wave techniques feel gaslighting and ineffective.'
          }
        ]
      },
      {
        id: 'case-frontiers-1-s3',
        stageLabel: 'Session 4 — MBC Feedback Dip & Alexithymic Mismatch',
        narrative:
          'At Session 4, Sam’s symptom scores show clear real-world improvement: midday decompression breaks and quiet-corner coding cut severe evening crashes from 5/week to 1/week. However, when you review the Session 3/4 MBC dashboard, Sam’s SRS dropped from 38 to 31—specifically on "Felt heard/understood" (7.0) and "Approach fit" (7.2). When you gently check in, Sam answers flatly: "It’s fine, I’m just bad at answering how I feel about stuff."',
        clinicalData: [
          'PHQ-9: 13 (-6 from intake) | ORS: 26/40 (+10 from intake)',
          'SRS dropped 38 → 31 (≥2-point drop & total <36 = clear FIT alliance warning)',
          'Session 3 micro-event: You spent 15 minutes asking Sam to name nuanced emotions around their post-diagnosis grief using an emotion wheel'
        ],
        decisionPrompt:
          'How do you respond to this split MBC signal (improving symptoms + sharp SRS alliance drop) using FIT and neurodivergence-affirming care?',
        options: [
          {
            id: 's3-opt-1',
            approachTag: 'Symptom-First Reassurance',
            therapistAction:
              'Point out that their PHQ-9 dropped 6 points and ORS jumped 10 points, reassuring Sam that therapy is clearly working well and not to stress about the SRS numbers.',
            quality: 'pitfall',
            allianceDelta: -2,
            skillDelta: 0,
            clientResponse:
              'Sam nods compliantly and puts 9.5s across the board next week—but starts canceling sporadically and stops sharing honest internal friction.',
            supervisorNote:
              'Dismissing an SRS drop below 36 because symptom scores improved trains the client to mask inside therapy and misses a classic Double Empathy / alexithymic alliance rupture.'
          },
          {
            id: 's3-opt-2',
            approachTag: 'FIT Non-Defensive Repair + Interoceptive Translation',
            therapistAction:
              'Thank Sam warmly for giving an honest 31 instead of masking with 10s, own the mismatch ("Last week I pulled out that abstract feelings wheel—I wonder if that felt like an alexithymia pop quiz?"), and co-design a concrete replacement metric (0–100% nervous-system bandwidth + concrete body/sensory cues) so session language fits Sam’s interoceptive style.',
            quality: 'optimal',
            allianceDelta: 2,
            skillDelta: 2,
            clientResponse:
              'Sam looks genuinely surprised and relieved. "Yes—exactly that. I felt stupid staring at 40 emotion words I couldn’t map to my body, so I went back into masking mode. Using a bandwidth/sensory meter and concrete systems language feels ten times more usable."',
            supervisorNote:
              'Textbook integration of Miller’s FIT alliance repair and Bird & Cook’s alexithymia adaptation. You used the SRS dip as gold, took non-defensive ownership of the Double Empathy gap, and immediately adapted your clinical language.'
          },
          {
            id: 's3-opt-3',
            approachTag: 'Relational Process Interpretation',
            therapistAction:
              'Explore whether Sam’s drop on "Felt heard" mirrors their lifelong fear of disappointing authority figures like their graduate advisor.',
            quality: 'partial',
            allianceDelta: -1,
            skillDelta: 1,
            clientResponse:
              'Sam pauses, looking confused. "No, I wasn’t thinking about my advisor—I just literally got stuck when you kept asking me whether I felt ‘melancholic’ versus ‘wistful’ last week."',
            supervisorNote:
              'Jumping to psychodynamic/relational transference before checking concrete, observable session-method misfits violates FIT principles and often reflects a Double Empathy misunderstanding.'
          }
        ]
      },
      {
        id: 'case-frontiers-1-s4',
        stageLabel: 'Session 8 — Authentic Agency & Durable Self-Persuasion Under Real-World Stress',
        narrative:
          'By Session 8, Sam’s verbal fluency has returned, they submitted their thesis proposal ahead of schedule, and their PHQ-9 is down to 8 (ORS = 32, SRS = 39). Now a major real-world test arrives: Sam’s advisor invites them to present a poster at a loud, 3-day national conference next month. Old urges spike immediately—either cancel completely to avoid shutdown, or force 12-hour hyper-masked networking until collapsing.',
        clinicalData: [
          'PHQ-9: 8 (mild, -11 from intake) | GAD-7: 7 | ORS: 32/40 | SRS: 39/40',
          'Stated value: Sharing computational linguistics research and connecting authentically with 2–3 fellow niche researchers',
          'Emerging binary trap: Total avoidance vs. full neurotypical masking endurance'
        ],
        decisionPrompt:
          'How do you integrate neurodivergence-affirming ACT/PBT and SSI saying-is-believing principles to consolidate durable agency for the conference?',
        options: [
          {
            id: 's4-opt-1',
            approachTag: 'Protective Avoidance Endorsement',
            therapistAction:
              'Advise Sam to decline the conference this year to protect their fragile burnout recovery and avoid risking any setback in their PHQ-9.',
            quality: 'pitfall',
            allianceDelta: -1,
            skillDelta: 0,
            clientResponse:
              'Sam slumps slightly. "I mean, skipping it would be safer... I just really wanted to talk about my parser model with Dr. Lin’s lab. I don’t want my whole career to shrink just because I’m autistic."',
            supervisorNote:
              'Over-accommodating into blanket avoidance shrinks Sam’s valued life just as surely as forced masking burns them out. Affirming care expands authentic agency—not lifelong retreat.'
          },
          {
            id: 's4-opt-2',
            approachTag: 'Unmasked Values Blueprint + Saying-Is-Believing Consolidation',
            therapistAction:
              'Co-design an unmasked conference ergonomics plan anchored in Sam’s actual value (present the poster with discreet earplugs, pre-schedule 20-minute quiet hotel-room resets every 2 hours, skip loud mixer halls in favor of two 1:1 coffee chats with niche researchers), then invite a brief saying-is-believing reflection ("What would you write to a newly diagnosed AuDHD first-year grad student who thinks their only choices are total avoidance or burning out?").',
            quality: 'optimal',
            allianceDelta: 2,
            skillDelta: 2,
            clientResponse:
              'Sam smiles broadly and types a crisp 4-sentence note in their phone. "Reading my own advice back actually hits hard: I don’t have to perform extroverted conference endurance to belong in my field—I can engineer my bandwidth and show up as myself for the exact two conversations that matter."',
            supervisorNote:
              'Master-level synthesis. You broke the false binary between avoidance and masking, operationalized values-based neurodivergent ergonomics, and locked in durable self-efficacy via Schleider’s saying-is-believing self-persuasion.'
          },
          {
            id: 's4-opt-3',
            approachTag: 'Standard Graded Social Exposure Prep',
            therapistAction:
              'Role-play 20 minutes of spontaneous cocktail-mixer small talk and eye contact so Sam feels prepared to blend smoothly into the main evening reception.',
            quality: 'partial',
            allianceDelta: -1,
            skillDelta: 0,
            clientResponse:
              'Sam sighs softly. "I don’t actually care about cocktail small talk—I thought we stopped measuring my success by whether I can pass at noisy mixers."',
            supervisorNote:
              'Reverting to neurotypical social-performance targets at the finish line undermines the affirming shift you spent seven sessions building.'
          }
        ]
      }
    ],
    expertSynthesis: {
      formulation:
        'Sam’s "treatment-resistant depression and social anxiety" was a classic diagnostic mirage generated by four years of chronic camouflaging (CAT-Q = 148) and sensory-neurological mismatch in a demanding graduate environment—compounded by prior iatrogenic CBT that reframed sensory pain as catastrophizing. Mapping Sam’s idiographic EEMM network revealed an upstream biophysiological/masking bridge hub (sensory overload + interoceptive fuel neglect → evening executive shutdown → imposter shame → compensatory hyper-masking). Perturbing that upstream hub, repairing an alexithymic alliance dip via real-time FIT/SRS tracking, and consolidating unmasked values-based agency through saying-is-believing self-persuasion yielded rapid, sustainable recovery.',
      keyMechanisms: [
        'Differential clarity between autistic masking burnout (skill regression, sensory amplification, preserved solitary special-interest joy) and melancholic MDD',
        'Process-Based Therapy (EEMM) network mapping to perturb the highest-leverage upstream biophysiological/accommodation bridge node first',
        'Closed-loop Measurement-Based Care (Collect–Share–Act) using an SRS dip (<36) to catch and repair a Double Empathy / alexithymia language mismatch before silent masking resumed',
        'B.E.S.T. saying-is-believing self-persuasion to consolidate durable young-adult self-advocacy beyond the therapy room'
      ],
      pitfallsAvoided: [
        'Mistaking sensory ergonomics (dim lighting, earplugs, quiet decompression breaks) for anxiety-maintaining safety behaviors',
        'Applying classic social Behavioral Activation or unaccommodated exposure during active autistic burnout',
        'Dismissing an SRS alliance drop because standardized symptom scores (PHQ-9/ORS) were improving',
        'Collapsing into either neurotypical masking training OR over-protective career avoidance at the conference milestone'
      ],
      developmentalTakeaway:
        'For late-identified neurodivergent young adults (18–26), identity integration, workplace/academic accommodation negotiation, and repairing prior iatrogenic invalidation are central clinical tasks. Combining affirming sensory ergonomics with idiographic PBT systems thinking and transparent MBC dashboards respects emerging-adult autonomy while producing durable functional agency.'
    }
  }
};
