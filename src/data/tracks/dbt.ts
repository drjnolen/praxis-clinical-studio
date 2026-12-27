import type { ClinicalTrack } from '../../types/curriculum';

export const dbtTrack: ClinicalTrack = {
  id: 'dbt',
  title: 'DBT & Adolescent Dialectics',
  shortTitle: 'DBT & DBT-A',
  subtitle: 'Biosocial precision, chain analysis, skills & collaborative safety',
  category: 'Core Modality',
  accent: 'indigo',
  iconName: 'Scale',
  description:
    'Master the micro-process architecture of Dialectical Behavior Therapy across children (DBT-C), adolescents (DBT-A), and young adults—moving fluently between Levels 1–6 validation, high-resolution behavioral chain and solution analysis, neurophysiologically grounded skills coaching, and non-defensive collaborative suicide risk management.',
  expertOutcome:
    'Execute dialectically balanced interventions under high affective intensity, isolate functional reinforcement contingencies through crisp chain analysis, coach polarized caregivers toward the Middle Path, and manage acute suicide/NSSI risk via LRAMP, CAMS, and Stanley-Brown Safety Planning without iatrogenic overreaction.',
  lessons: [
    // =========================================================================
    // UNIT 1: Biosocial Theory, Validation Levels 1-6 & Dialectical Dilemmas
    // =========================================================================
    {
      id: 'dbt-1',
      trackId: 'dbt',
      unitNumber: 1,
      title: 'Biosocial Theory, Validation Levels 1–6 & Dialectical Dilemmas',
      subtitle: 'Transactional invalidation, radical genuineness & adolescent family polarities',
      estimatedMinutes: 14,
      xpReward: 120,
      ageBands: ['child', 'adolescent', 'young_adult'],
      masteryLevel: 'Foundational Depth',
      exercises: [
        {
          id: 'dbt-1-ex1',
          type: 'concept',
          title: 'The Biosocial Transactional Loop & Validation Precision',
          eyebrow: 'Foundational Mechanism',
          coreMechanism:
            'Linehan’s biosocial model (extended developmentally by Crowell, Beauchaine & Linehan, 2009) is not an additive "bad parents + sensitive kid" equation—it is a bidirectional transaction. Biological emotional vulnerability (low activation threshold, high peak reactivity, slow return to baseline) collides with an invalidating environment that oversimplifies problem-solving and punishes ordinary emotional displays while intermittently reinforcing extreme escalation. Over time, youth fail to learn accurate interoceptive labeling and distress tolerance, and caregivers become conditioned to respond only at crisis amplitude.',
          clinicalBullets: [
            'Validate the valid, never the invalid: validate the primary emotion, biological vulnerability, learning history, or kernel of contextual truth—without endorsing distorted appraisals, hopelessness as fact, or behavioral avoidance.',
            'Level 5 validation (normalizing in terms of current context and normative human functioning) is the highest-leverage clinical antidote to shame, whereas Level 6 (radical genuineness) treats the client as an intact, capable equal rather than a fragile patient.',
            'Pervasive over-validation without change demands inadvertently signals fragility ("you cannot handle reality"), whereas premature change strategies without validation reproduce the original invalidating environment and spike dropout.',
            'In DBT-A (Rathus & Miller, 2015), dialectical dilemmas operate systemically across parent–teen dyads: Excessive Leniency vs. Authoritarian Control, Normalizing the Pathological vs. Pathologizing the Normal, and Forcing Autonomy vs. Fostering Dependence.'
          ],
          developmental: {
            child:
              'DBT-C (Perepletchikova et al., 2017) targets the caregiver environment first: coach parents to validate big feelings using concrete reflection ("Your body feels like a volcano because your tower broke") before issuing a calm behavioral cue, breaking the coercive escalation cycle.',
            adolescent:
              'Lead with Level 5 contextual validation and Level 6 radical genuineness—drop clinical "therapist voice." Teens detect patronizing tone instantly; honest, direct curiosity communicates respect for their autonomy while keeping change on the table.',
            young_adult:
              'Focus on internalized self-invalidation—how early invalidating contingencies now operate automatically as harsh self-criticism or perfectionistic shame. Pair radical genuineness with explicit collaborative responsibility for adult life-worth-living goals.'
          },
          evidenceCitation:
            'Linehan (1993, 2015); Crowell, Beauchaine & Linehan (2009, Psychological Bulletin); Rathus & Miller (2015, DBT Skills Manual for Adolescents); Perepletchikova et al. (2017, JAACAP DBT-C RCT); McCauley et al. (2018, JAMA Psychiatry DBT-A RCT).',
          clinicalPearl:
            'Validation is not agreement or soothing—it is communicating that the client’s response makes lawful sense given their biology, history, or present context, while holding firm faith in their capacity to change.'
        },
        {
          id: 'dbt-1-ex2',
          type: 'match',
          ageBand: 'adolescent',
          title: 'Discriminating Validation Levels 3 through 6',
          instruction:
            'Match each in-session clinician response to the precise DBT Validation Level it executes.',
          pairs: [
            {
              id: 'dbt-1-m1',
              cue: '“You’re saying you don’t care that they left you off the roster, and I notice your jaw tightened—I wonder if underneath the anger there’s a sting of feeling discarded?”',
              target: 'Level 3: Articulating the unverbalized emotion or experience (“mind-reading”)'
            },
            {
              id: 'dbt-1-m2',
              cue: '“Given that every time you asked for help in middle school you were told you were being dramatic, it makes total sense that reaching out now triggers instant dread.”',
              target: 'Level 4: Validating in terms of past learning history or biological temperament'
            },
            {
              id: 'dbt-1-m3',
              cue: '“Anyone who worked 15 hours a week all season and got cut by text message without a conversation would feel gutted and furious right now.”',
              target: 'Level 5: Validating in terms of present context and normative human functioning'
            },
            {
              id: 'dbt-1-m4',
              cue: '“Honestly, I’d be ticked off too—and I also know you’re tough enough to get through this week without wrecking your grades to prove a point to that coach. Let’s figure out our move.”',
              target: 'Level 6: Radical genuineness—responding person-to-person as a capable equal'
            }
          ],
          rationale:
            'Clinicians often overuse Level 4 (historical explanation), which can inadvertently communicate "your reaction only makes sense because you’re damaged/traumatized." Whenever a response is genuinely understandable in the present context, Level 5 is stronger because it normalizes the client’s humanity. Level 6 removes the sterile clinical mask and communicates authentic belief in competence.',
          reviewPrompt:
            'Why is Level 5 validation clinically preferable to Level 4 whenever the client’s reaction fits current context?',
          reviewAnswer:
            'Level 5 affirms that the reaction is normatively understandable in the present situation, whereas relying solely on Level 4 ("given your trauma...") can inadvertently imply the client’s current response is only a byproduct of pathology.'
        },
        {
          id: 'dbt-1-ex3',
          type: 'dialogue',
          ageBand: 'young_adult',
          clientLabel: 'Maya, 21 — First-generation biology major applying to PhD programs',
          sessionContext:
            'Maya received critical tracked-changes feedback on her thesis draft three days ago, avoided opening the email thread, missed a lab meeting, and is now spiraling in shame.',
          clientQuote:
            '“I haven’t even replied to Dr. Chen. Clearly I’m too fragile for research—I should just withdraw from honors before she figures out I don’t belong there.”',
          prompt:
            'Choose the response that integrates Level 5 validation and Level 6 radical genuineness WITHOUT validating the invalid.',
          options: [
            {
              id: 'opt-a',
              label:
                '“Hold on—let’s check the evidence. You have a 3.8 GPA and Dr. Chen invited you into the lab, so thinking you don’t belong is a cognitive distortion.”',
              sublabel: 'Premature Cognitive Refuting',
              isCorrect: false,
              rationale:
                'Jumping straight into cognitive disputation during peak shame bypasses emotional validation and replicates invalidating "just think rationally" messaging, typically triggering defensiveness or superficial compliance.'
            },
            {
              id: 'opt-b',
              label:
                '“If the lab is hurting your mental health this badly, maybe stepping back from honors really is the wisest self-care move right now.”',
              sublabel: 'Validating the Invalid',
              isCorrect: false,
              rationale:
                'This validates an avoidance urge and a shame-driven appraisal ("I’m too fragile") as wise judgment. Colluding with avoidance reinforces escape and communicates that the clinician secretly agrees she cannot handle academic rigor.'
            },
            {
              id: 'opt-c',
              label:
                '“Getting a sea of red edits when you’re the first in your family navigating academia hits like a gut punch—avoiding that inbox makes total sense in the moment. And I’m not buying that you’re too fragile for research. You’re overwhelmed, not incapable. Want to draft a three-sentence repair email together right now?”',
              sublabel: 'Level 5 + Level 6 Dialectical Synthesis',
              isCorrect: true,
              rationale:
                'This nails the exact DBT balance: Level 5 normalizes the sting of heavy critique and short-term avoidance urge in her real context, while Level 6 radically refuses to treat her as fragile and pivots directly to an empowering behavioral repair.'
            },
            {
              id: 'opt-d',
              label:
                '“Take a deep breath, you’re safe here. Let’s not even think about Dr. Chen today—we can just do some soothing imagery so your nervous system can rest.”',
              sublabel: 'Infantilizing Fragility Treatment',
              isCorrect: false,
              rationale:
                'Treating an intact young adult as too brittle to discuss a stressful email undermines Level 6 genuineness, increases experiential avoidance of academic feedback, and allows the real-world consequence (unanswered advisor) to worsen.'
            }
          ],
          takeaway:
            'Radical genuineness (Level 6) means refusing to treat clients as glass while staying warmly human—validating the sting of shame without conceding to avoidance.',
          reviewPrompt:
            'What is the core clinical error when a clinician agrees that withdrawing from a valued goal is "self-care" during an acute shame spiral?',
          reviewAnswer:
            'It validates the invalid (treating an avoidance urge and fragility belief as objective truth), which negatively reinforces escape and erodes self-efficacy.'
        },
        {
          id: 'dbt-1-ex4',
          type: 'differential',
          ageBand: 'adolescent',
          vignetteTitle: 'Whiplash Parenting & Diagnostic Polarity',
          presentation:
            'Chloe, 14, was brought in after superficial wrist scratching following a breakup. Last week, after she slammed her door and yelled "leave me alone," her mother panicked that Chloe was "having a borderline psychotic relapse" and took her to the ER. Meanwhile, when Chloe skipped three days of school and stayed up until 4 a.m. texting, her father said, "All teens are moody and hate school, just let her sleep in and don’t push her."',
          keySignals: [
            'Mother catastrophizes normative adolescent protest (door-slamming) as severe psychopathology',
            'Father dismisses clinically significant functional impairment (3 days school refusal + sleep inversion) as typical teen moodiness',
            'Both parents oscillate away from balanced Middle Path contingencies'
          ],
          prompt:
            'Which DBT-A dialectical dilemma (Rathus & Miller, 2015) is the primary clinical target in this parent subsystem?',
          options: [
            {
              id: 'opt-a',
              label: 'Normalizing the Pathological vs. Pathologizing the Normal',
              sublabel: 'Rathus & Miller Dilemma #2',
              isCorrect: true,
              rationale:
                'Mother is pathologizing normative adolescent autonomy/frustration (door-slamming -> ER visit for "psychotic relapse"), while Father is normalizing genuinely impairing behavioral dysregulation (multi-day school avoidance and circadian collapse). Naming this exact polarity lets parents calibrate response intensity to actual behavioral function.'
            },
            {
              id: 'opt-b',
              label: 'Active Passivity vs. Apparent Competence',
              sublabel: 'Adult Linehan Behavioral Pattern',
              isCorrect: false,
              rationale:
                'Active passivity vs. apparent competence is one of Linehan’s client-level secondary targets (approaching problems helplessly vs. masking distress in structured contexts), not the parental calibration error dominating this vignette.'
            },
            {
              id: 'opt-c',
              label: 'Forcing Autonomy vs. Fostering Dependence',
              sublabel: 'Rathus & Miller Dilemma #3',
              isCorrect: false,
              rationale:
                'While school avoidance can eventually foster dependence, the acute diagnostic distortion here is misclassifying normative teen anger as severe pathology while minimizing true functional impairment.'
            },
            {
              id: 'opt-d',
              label: 'Unrelenting Crises vs. Inhibited Grieving',
              sublabel: 'Adult Linehan Secondary Target',
              isCorrect: false,
              rationale:
                'Unrelenting crises vs. inhibited grieving describes a client’s oscillation between constant external emergencies and suppressed emotional loss, rather than the parents’ divergent appraisals of adolescent behavior.'
            }
          ],
          takeaway:
            'In DBT-A, helping caregivers distinguish normative adolescent individuation from genuinely risky/impairing dysregulation prevents both iatrogenic crisis escalation and neglectful minimization.',
          reviewPrompt:
            'Name the three adolescent–family dialectical dilemmas formulated by Rathus & Miller (2015) in DBT-A.',
          reviewAnswer:
            '1) Excessive Leniency vs. Authoritarian Control; 2) Normalizing the Pathological vs. Pathologizing the Normal; 3) Forcing Autonomy vs. Fostering Dependence.'
        },
        {
          id: 'dbt-1-ex5',
          type: 'spotter',
          ageBand: 'child',
          title: 'Spotting Pseudo-Validation in DBT-C Parent Coaching',
          context:
            'Parent consultation for Eli, 8, who has severe emotional lability and threw a wooden chair at his sister when told screen time was over. The therapist is coaching Eli’s mother using DBT-C principles.',
          instruction:
            'Identify the segment where the clinician commits a subtle validation error that undermines change.',
          segments: [
            {
              id: 'seg-1',
              speaker: 'Parent',
              text: '“I felt awful after he threw the chair—I ended up giving him ten more minutes on the iPad just to stop the screaming before dinner.”',
              isError: false,
              explanation:
                'The parent is honestly disclosing an intermittent reinforcement trap (yielding to escape high-intensity distress), giving the clinician prime behavioral data.'
            },
            {
              id: 'seg-2',
              speaker: 'Therapist',
              text: '“When a kid is screaming at 100 decibels and dinner is burning, every parent’s nervous system begs for an instant off-switch—it makes complete sense why handing back the iPad felt like the only way to survive that minute.”',
              isError: false,
              explanation:
                'Clean Level 5 validation of the parent’s in-the-moment autonomic strain without shaming or approving the long-term contingency.'
            },
            {
              id: 'seg-3',
              speaker: 'Therapist',
              text: '“And honestly, with Eli’s neurobiology right now, he literally cannot help throwing things when transitions happen—so the safest approach is to drop screen-time limits entirely until his brain matures.”',
              isError: true,
              explanation:
                'Clinician error: This confuses biological vulnerability with total behavioral incapacity ("validating the invalid" + Excessive Leniency). Removing all limits teaches Eli that aggression successfully eliminates rules and deprives him of scaffolded practice regulating frustration.'
            },
            {
              id: 'seg-4',
              speaker: 'Parent',
              text: '“So if I shouldn’t cave on the iPad, how do I validate him without making it look like throwing a chair is okay?”',
              isError: false,
              explanation:
                'This is an adaptive parent question opening the door for concrete DBT-C coaching: validate the disappointment, hold the boundary calmly, and reinforce safe transition behavior.'
            }
          ],
          correction:
            'Replace Segment 3 with: “Eli’s neurobiology makes transitions hit ten times harder than they do for his sister—AND he is fully capable of learning safe hands when we keep the boundary steady. Let’s pair a two-minute warning and brief feeling-reflection with zero iPad return after throwing, so aggression stops working as an off-switch.”',
          reviewPrompt:
            'How does DBT-C reconcile high biological emotional vulnerability with firm behavioral limits for a 6–11-year-old?',
          reviewAnswer:
            'It validates the child’s intense emotional reaction while holding predictable, non-punitive limits—never excusing unsafe behavior as biologically unchangeable and never reinforcing aggression with escape or reward.'
        },
        {
          id: 'dbt-1-ex6',
          type: 'sequence',
          ageBand: 'adolescent',
          title: 'Executing a Dialectical Synthesis with a Polarized Dyad',
          scenario:
            'A 16-year-old refuses to let her parents monitor her grades online (“You treat me like a baby!”), while her father insists on checking her portal nightly after she failed algebra last semester (“You’ve proven you can’t be trusted!”).',
          instruction:
            'Order the 4 micro-steps to synthesize Forcing Autonomy vs. Fostering Dependence in session.',
          orderedSteps: [
            {
              id: 'step-1',
              text: 'Validate the valid kernel on each pole separately (teen’s developmental drive for privacy/respect; father’s real fear of academic derailment after last semester).',
              hint: 'De-escalate polarization before proposing any behavioral deal.'
            },
            {
              id: 'step-2',
              text: 'Name the dialectical trap aloud as a shared pattern rather than a villain/victim dynamic (“The tighter Dad grips out of fear, the harder you pull away to feel respected—and the further away you pull, the more panicked Dad gets”).',
              hint: 'Externalize the transaction.'
            },
            {
              id: 'step-3',
              text: 'Replace “either/or” with “both/and” framing: she needs increasing autonomy AND the family needs objective, predictable evidence that grades are on track.',
              hint: 'Establish the dialectical synthesis.'
            },
            {
              id: 'step-4',
              text: 'Co-design a graduated behavioral contingency (e.g., teen opens the grade portal herself once weekly on Sunday for a 5-minute neutral review; four consecutive passing weeks earns biweekly check-ins).',
              hint: 'Operationalize earned autonomy with measurable shaping.'
            }
          ],
          rationale:
            'Jumping straight to a compromise contract before validating both poles and naming the reciprocal escalation loop leads both parties to feel unheard and sabotage the plan at home. Graduated shaping operationalizes the Middle Path.',
          reviewPrompt:
            'What is the functional danger of proposing a parent–teen compromise before validating both poles of a dialectic?',
          reviewAnswer:
            'Each party experiences the compromise as siding with the opponent, escalating polarization rather than building genuine commitment to a "both/and" agreement.'
        }
      ]
    },

    // =========================================================================
    // UNIT 2: Behavioral Chain & Solution Analysis Mastery
    // =========================================================================
    {
      id: 'dbt-2',
      trackId: 'dbt',
      unitNumber: 2,
      title: 'Behavioral Chain & Solution Analysis Mastery',
      subtitle: 'Crisp micro-tracking, reinforcement contingencies & earliest-link repair',
      estimatedMinutes: 15,
      xpReward: 135,
      ageBands: ['child', 'adolescent', 'young_adult'],
      masteryLevel: 'Core Execution',
      exercises: [
        {
          id: 'dbt-2-ex1',
          type: 'concept',
          title: 'Functional Precision Over Storytelling in Chain Analysis',
          eyebrow: 'Core Execution Mechanism',
          coreMechanism:
            'Behavioral Chain Analysis (BCA) is an applied idiographic functional assessment, not a chronological narrative or moral interrogation. By dissecting a single target behavior into high-resolution links—vulnerability factors, exact prompting event, moment-by-moment thoughts, body sensations, emotions, urges, and actions, followed by immediate reinforcement and delayed consequences—the therapist exposes the exact controlling variables maintaining the behavior (most often immediate negative reinforcement via autonomic drop or social escape). Solution Analysis then inserts targeted change procedures at the earliest modifiable leverage link.',
          clinicalBullets: [
            'Define the target behavior topographically and objectively ("scratched left forearm 3 times with a razor blade at 11:15 p.m."), never globally ("had a bad week" or "got triggered").',
            'Distinguish immediate consequences (what actually reinforces the behavior in the next 30 seconds—e.g., emotional numbness, partner rushing over, escaping homework) from long-term consequences (shame, scars, parent restriction).',
            'Keep the tone matter-of-fact, curious, and non-punitive—Rizvi & Ritschel (2014) emphasize that a punishing chain analysis turns the intervention itself into an aversive event that drives diary-card falsification and shame-escape.',
            'When an expected adaptive behavior did NOT occur (e.g., didn’t use phone coaching or skipped homework), run a Missing-Links Analysis: Did they know what was expected? Were they willing? Did the thought cross their mind? What got in the way?'
          ],
          developmental: {
            child:
              'Use a visual "Domino Chain" or comic-strip storyboard ("Sleepy morning -> Brother took LEGO -> Hot tummy + mad brain -> Pushed brother -> Time-out") and let the child draw the "Super-Skill Block" that stops the third domino from falling.',
            adolescent:
              'Move briskly (10–15 minutes) using a shared whiteboard or movie-director metaphor ("Pause the frame right when your thumb hovered over the text—what flashed in your head in that two-second gap?"). Avoid tedious interrogation.',
            young_adult:
              'Track nuanced cognitive-emotional cascades (e.g., primary loneliness -> secondary shame -> alcohol/texting urge) and explicitly highlight intermittent reinforcement schedules maintaining self-sabotaging relational or avoidance loops.'
          },
          evidenceCitation:
            'Linehan (1993, 2015); Rizvi & Ritschel (2014, Cognitive and Behavioral Practice—Mastering Chain Analysis); Koerner (2012, Doing Dialectical Behavior Therapy).',
          clinicalPearl:
            'The highest-leverage Solution Analysis link is rarely at 95/100 crisis intensity—it is usually 20 minutes earlier at the vulnerability factor, appraisal shift, or first somatic warning sign.'
        },
        {
          id: 'dbt-2-ex2',
          type: 'sequence',
          ageBand: 'adolescent',
          title: 'Conducting a Crisp Behavioral Chain & Solution Analysis',
          scenario:
            'A 16-year-old arrives with a diary card showing an episode of burning her wrist with a hair straightener on Thursday night after a fight with her boyfriend.',
          instruction:
            'Arrange the 5 steps of a complete Behavioral Chain and Solution Analysis in optimal clinical sequence.',
          orderedSteps: [
            {
              id: 'seq-1',
              text: 'Anchor the exact target behavior in concrete, non-judgmental topography (time, method, severity) and orient briefly to the non-punitive goal of mapping the moment.',
              hint: 'Start with a clear behavioral anchor before rewinding.'
            },
            {
              id: 'seq-2',
              text: 'Identify preceding vulnerability factors (sleep debt, skipped meals, unresolved stress) and pinpoint the discrete external or internal prompting event that initiated the cascade.',
              hint: 'Establish baseline vulnerability and the exact starting spark.'
            },
            {
              id: 'seq-3',
              text: 'Trace moment-by-moment links between the prompting event and target behavior—alternating thoughts, physiological sensations, emotions, urges, and micro-actions without allowing vague leaps.',
              hint: 'Close every unexplained gap ("and then I just lost it").'
            },
            {
              id: 'seq-4',
              text: 'Specify immediate consequences (especially rapid relief/numbing or interpersonal rescue reinforcing the behavior) alongside delayed short- and long-term consequences.',
              hint: 'Identify what functionally keeps the behavior alive.'
            },
            {
              id: 'seq-5',
              text: 'Weave Solution Analysis into the earliest actionable links (skills, exposure, cognitive shift, or contingency tweak), rehearse one skill in vivo, and troubleshoot real-world barriers.',
              hint: 'Never end a chain without behavioral rehearsal and repair.'
            }
          ],
          rationale:
            'Clinicians commonly rush straight from the prompting event to "what skill could you have used?"—missing the reinforcing immediate consequence and the covert cognitive/somatic link where distress jumped from 40 to 90. Completing the chain AND weaving rehearsal into the earliest leverage point converts insight into behavioral generalization.',
          reviewPrompt:
            'Why must a Behavioral Chain Analysis explicitly capture immediate consequences even when the client already hates the long-term consequences?',
          reviewAnswer:
            'Behaviors are controlled primarily by immediate consequences (such as rapid negative reinforcement via autonomic drop or interpersonal attention), not delayed shame or punishment.'
        },
        {
          id: 'dbt-2-ex3',
          type: 'spotter',
          ageBand: 'young_adult',
          title: 'Spotting Punitive Interrogation During Chain Analysis',
          context:
            'Session with Ethan, 19, a college freshman who drank six shots alone in his dorm after failing a calculus midterm and texted his ex-girlfriend 14 times.',
          instruction:
            'Spot the therapist segment that turns a functional chain analysis into an aversive, shame-inducing interrogation.',
          segments: [
            {
              id: 'seg-1',
              speaker: 'Therapist',
              text: '“Let’s map Thursday night starting right when Canvas posted the 58%—were there any vulnerability factors already stacked against you that afternoon?”',
              isError: false,
              explanation:
                'Crisp, objective anchoring of the prompting event and vulnerability factors without judgment.'
            },
            {
              id: 'seg-2',
              speaker: 'Client',
              text: '“I’d pulled an all-nighter, hadn’t eaten since noon, and when I saw 58% my stomach dropped and I thought, ‘My dad was right, I’m going to wash out.’”',
              isError: false,
              explanation:
                'High-resolution chain data: physiological vulnerability + acute somatic drop + specific shame-generating appraisal.'
            },
            {
              id: 'seg-3',
              speaker: 'Therapist',
              text: '“Wait—we literally spent two sessions on TIPP and Check the Facts. Why didn’t you just open your skills binder instead of pouring six shots? You know texting your ex always blows up in your face.”',
              isError: true,
              explanation:
                'Clinician error: Lecturing and asking a shaming "why didn’t you just..." question punishes disclosure, bypasses the functional gap between the thought and drinking, and triggers secondary shame (making future diary-card honesty less likely).'
            },
            {
              id: 'seg-4',
              speaker: 'Client',
              text: '“I don’t know, I guess I’m just stupid. Can we talk about something else?”',
              isError: false,
              explanation:
                'Predictable clinical fallout of an aversive chain: shame withdrawal and therapy-interfering avoidance.'
            }
          ],
          correction:
            'Replace Segment 3 with a curious Missing-Links & micro-tracking probe: “That thought—‘my dad was right’—hit like a ton of bricks on zero sleep. Pause right there: what happened in the five minutes between seeing the grade and reaching for the bottle? Did any skill even cross your mind, or was the urge to numb out already louder than everything else?”',
          reviewPrompt:
            'What are the four diagnostic questions of a DBT Missing-Links Analysis when a client fails to use a known skill?',
          reviewAnswer:
            '1) Did they know what effective behavior was expected? 2) Were they willing to do it? 3) Did the thought of doing it ever enter their mind? 4) What internal or external obstacle got in the way?'
        },
        {
          id: 'dbt-2-ex4',
          type: 'dialogue',
          ageBand: 'adolescent',
          clientLabel: 'Leo, 16 — High school sophomore referred after punching a hole in bedroom drywall',
          sessionContext:
            'You asked to do a chain analysis on Tuesday night’s property destruction. Leo has been talking rapidly for three minutes about how unfair his geometry teacher is and how his mother "always nags."',
          clientQuote:
            '“—and Mr. Alvarez didn’t even grade my late lab yet, plus Mom starts in about laundry the second I walk in, she never listens to anyone in this house, so yeah, obviously I punched the wall. Wouldn’t you?”',
          prompt:
            'Choose the sharpest DBT redirection to stop storytelling drift and capture the functional pivot link.',
          options: [
            {
              id: 'opt-a',
              label:
                '“Let’s keep unpacking what’s going on with Mr. Alvarez and your mom—it sounds like you’ve been carrying a lot of resentment toward authority figures all semester.”',
              sublabel: 'Reinforcing Storytelling Drift',
              isCorrect: false,
              rationale:
                'Following the broad interpersonal narrative lets the session devolve into unstructured venting while the exact micro-links driving violent urges remain invisible and unchanged.'
            },
            {
              id: 'opt-b',
              label:
                '“Leo, blaming your teacher and your mom isn’t taking accountability. Nobody forced your fist into the wall.”',
              sublabel: 'Invalidating Confrontation',
              isCorrect: false,
              rationale:
                'Unbalanced confrontation without validation triggers oppositional shutdown in an adolescent and models authoritarian control rather than functional curiosity.'
            },
            {
              id: 'opt-c',
              label:
                '“Pause the movie right there—you’re giving me the whole season recap and I want the 30-second slow-motion clip! I get that you walked in already steamed at Alvarez and Mom’s laundry comment felt like piling on. Freeze right at the bedroom doorway: what exact sentence ran through your head and where did you feel the heat right before your knuckles hit drywall?”',
              sublabel: 'Warm-Irreverent Micro-Zoom',
              isCorrect: true,
              rationale:
                'Uses light DBT irreverence ("season recap vs. 30-second clip") to interrupt storytelling without shaming, inserts brief Level 5 validation of the pile-up, and zooms straight to the missing cognitive/somatic link preceding the target behavior.'
            },
            {
              id: 'opt-d',
              label:
                '“Okay, so anger was the trigger. Next time your mom mentions laundry, let’s have you do box breathing for two minutes.”',
              sublabel: 'Premature Generic Solution',
              isCorrect: false,
              rationale:
                'Skipping directly to a generic skill without identifying the actual controlling appraisal, somatic cue, or immediate consequence (e.g., Mom backed off instantly after he punched the wall) yields poor skill uptake.'
            }
          ],
          takeaway:
            'A good chain analysis feels like a collaborative slow-motion instant replay, not a courtroom cross-examination or an aimless narrative recap.',
          reviewPrompt:
            'When a teen narrates broad grievances ("everyone pushes my buttons, so I snapped"), what is the clinician’s immediate behavioral move in a chain analysis?',
          reviewAnswer:
            'Briefly validate the emotional pile-up, kindly interrupt the global narrative, and freeze-frame the exact seconds before the target behavior to capture the missing thought, body sensation, and urge.'
        },
        {
          id: 'dbt-2-ex5',
          type: 'differential',
          ageBand: 'young_adult',
          vignetteTitle: 'Targeting the Controlling Variables in Solution Analysis',
          presentation:
            'Sienna, 22, repeatedly sends furious 1:00 a.m. breakup texts to her partner whenever he leaves a message on "Read." A crisp chain reveals: (1) chronic 4.5-hour sleep nights during exams (vulnerability); (2) saw "Read 11:42 p.m." (prompting event); (3) instant thought "He’s disgusted with me and planning to leave"; (4) chest constriction + panic 85/100; (5) fired off "Forget it, we’re done"; (6) Partner immediately called in tears reassuring her for 40 minutes, dropping her panic from 85 to 20 (immediate negative reinforcement).',
          keySignals: [
            'Severe sleep deprivation lowering emotional threshold (vulnerability)',
            'Unchecked mind-reading catastrophe driving acute panic',
            'Immediate partner reassurance phone call strongly reinforcing 1 a.m. breakup threats',
            'Peak panic (85/100) exceeds cognitive reframing threshold until physiology drops'
          ],
          prompt:
            'Which Solution Analysis plan most precisely interrupts this functional chain at high-leverage points?',
          options: [
            {
              id: 'opt-a',
              label:
                'Explore childhood attachment trauma for the next four sessions so Sienna gains insight into why silence triggers abandonment fears.',
              sublabel: 'Insight-Only Drift',
              isCorrect: false,
              rationale:
                'Historical insight alone does not dismantle an acute 85/100 panic surge or an active intermittent reinforcement schedule maintaining nighttime breakup texts.'
            },
            {
              id: 'opt-b',
              label:
                'Have Sienna practice Check the Facts while at 85/100 panic at 1:00 a.m. and instruct her to delete her boyfriend’s phone number every night.',
              sublabel: 'Mis-Sequenced Cognitive Skill',
              isCorrect: false,
              rationale:
                'Asking for complex cognitive reappraisal at 85/100 physiological arousal typically fails due to prefrontal downregulation, and deleting his number is an unsustainable avoidance maneuver.'
            },
            {
              id: 'opt-c',
              label:
                'Target four linked levers: ABC PLEASE sleep stabilization (vulnerability), phone-out-of-bed stimulus control after 11 p.m., TIPP paced breathing/cold water when chest tightens before texting, followed by Check the Facts + pre-agreed daytime DEAR MAN instead of late-night reassurance calls.',
              sublabel: 'Multi-Link Functional Solution Analysis',
              isCorrect: true,
              rationale:
                'Each intervention directly matches a controlling variable in the chain: reduces baseline vulnerability (PLEASE), alters the environment (stimulus control), drops 85/100 arousal first (TIPP) before cognitive shift (Check the Facts), and removes the accidental reinforcement of panic-texting.'
            },
            {
              id: 'opt-d',
              label:
                'Coach Sienna to use Radical Acceptance of her partner’s silence and tell her to stop feeling anxious when texts go unanswered.',
              sublabel: 'Misapplied Acceptance / Suppression',
              isCorrect: false,
              rationale:
                'Telling a client to "stop feeling anxious" is invalidating suppression, and deploying Radical Acceptance without addressing sleep vulnerability, acute physiological panic, and interpersonal contingencies rarely holds at 1 a.m.'
            }
          ],
          takeaway:
            'Match every Solution Analysis procedure to its exact controlling link: regulate vulnerability (PLEASE), downshift high arousal (TIPP) before cognitive work (Check the Facts), and reshape reinforcing contingencies.',
          reviewPrompt:
            'In Solution Analysis, why should physiological downregulation (TIPP) precede Check the Facts when arousal hits 85/100?',
          reviewAnswer:
            'At extreme sympathetic arousal, executive cognitive reappraisal is impaired; downshifting autonomic intensity first restores prefrontal bandwidth so Check the Facts can actually land.'
        },
        {
          id: 'dbt-2-ex6',
          type: 'match',
          ageBand: 'child',
          title: 'Matching Functional Breakdown Points to DBT Change Procedures',
          instruction:
            'Match each functional deficit uncovered in a Behavioral Chain or Missing-Links Analysis to the exact DBT change procedure indicated (Linehan, 1993).',
          pairs: [
            {
              id: 'dbt-2-m1',
              cue: 'Client genuinely wanted to ask for a break in class but had never practiced a non-escalatory script and froze.',
              target: 'Skills Training & In-Session Behavioral Rehearsal'
            },
            {
              id: 'dbt-2-m2',
              cue: 'Client knows how to apologize and repair, but intense conditioned shame blocks them from initiating the conversation.',
              target: 'In-Session / In-Vivo Exposure to the Blocking Emotion'
            },
            {
              id: 'dbt-2-m3',
              cue: 'Caregiver immediately cancels homework expectations whenever the child yells and throws pencils, relieving both parties’ distress.',
              target: 'Contingency Management (Extinguish escape payoff; reinforce brief regulated breaks)'
            },
            {
              id: 'dbt-2-m4',
              cue: 'Client misinterprets a friend’s neutral expression as "she’s plotting to ruin my life," triggering unjustified terror.',
              target: 'Cognitive Modification (Check the Facts & alternative appraisal generation)'
            }
          ],
          rationale:
            'DBT relies on four core change procedures—Skills Training, Exposure, Contingency Management, and Cognitive Modification. Selecting the wrong procedure (e.g., re-teaching a skill the client already knows when contingency reinforcement or conditioned shame is the real barrier) stalls clinical progress.',
          reviewPrompt:
            'What are the four core behavioral change procedures mapped onto Solution Analysis links in DBT?',
          reviewAnswer:
            '1) Skills Training, 2) Exposure, 3) Contingency Management, and 4) Cognitive Modification.'
        }
      ]
    },

    // =========================================================================
    // UNIT 3: High-Leverage Skills In Vivo & Walking the Middle Path
    // =========================================================================
    {
      id: 'dbt-3',
      trackId: 'dbt',
      unitNumber: 3,
      title: 'High-Leverage Skills In Vivo & Walking the Middle Path',
      subtitle: 'TIPP physiology, Opposite Action rules, interpersonal priorities & family synthesis',
      estimatedMinutes: 16,
      xpReward: 150,
      ageBands: ['child', 'adolescent', 'young_adult'],
      masteryLevel: 'Developmental Nuance',
      exercises: [
        {
          id: 'dbt-3-ex1',
          type: 'concept',
          title: 'Neurophysiology of TIPP & Precision Rules for Opposite Action',
          eyebrow: 'Mechanism & Nuance',
          coreMechanism:
            'Mediation analyses (Neacsiu et al., 2014) demonstrate that active DBT skills use—not nonspecific support—accounts for reductions in suicide attempts and depression. Yet clinicians frequently dilute skills by teaching generic versions that miss the underlying physiological or behavioral mechanism. TIPP works via direct autonomic levers (trigeminal-vagal dive reflex, sympathetic discharge, respiratory sinus arrhythmia), while Opposite Action works via Pavlovian/operant extinction of unjustified action urges—and becomes iatrogenic if misapplied to justified danger.',
          clinicalBullets: [
            'TIPP — Temperature (Mammalian Dive Reflex): submerge the face (specifically eyes/cheekbones around the trigeminal nerve) in ~50°F (10°C) cold water while leaning forward and holding the breath 15–30 seconds to trigger a rapid parasympathetic vagal drop in heart rate. Merely holding an ice cube in the hand is mild sensory distraction, NOT the dive reflex. Always screen medical contraindications (anorexia bradycardia, cardiac arrhythmias, beta-blockers).',
            'TIPP — Intense Exercise (brief 5–15 min sympathetic discharge; screen out compulsive exercise in eating disorders), Paced Breathing (exhale longer than inhale, e.g., 4-in / 6–8 out, boosting vagal tone), and Paired Muscle Relaxation (pairing exhale with intentional muscle release and the word "relax").',
            'Opposite Action Strict Rule: Check the Facts FIRST. Deploy Opposite Action ONLY when (a) the emotion does NOT fit the facts, OR (b) acting on the emotion urge is ineffective. Execute it "all the way" (posture, facial muscles, voice tone, behavioral approach)—halfway execution maintains distress.',
            'Interpersonal Effectiveness requires choosing the primary priority before scripting: DEAR MAN (Objective), GIVE (Relationship), or FAST (Self-Respect). In DBT-A, Walking the Middle Path equips families with validation, behaviorism (positive reinforcement/shaping over punishment), and dialectical thinking.'
          ],
          developmental: {
            child:
              'Translate physiology into playful embodied games: "Cool Splash Superhero" (cold wet washcloth over eyes/cheeks with parent supervision), "Balloon Belly Exhale" (blow out slow enough to bend a pinwheel without knocking it over), and "Brave Body" Opposite Action for unjustified monster/school fears.',
            adolescent:
              'Teach the real autonomic neuroscience—teens engage dramatically better when TIPP is framed as "hacking the vagus nerve" rather than "calming down." Practice DEAR MAN/FAST on real group-chat and curfew scripts, and screen quietly for restrictive eating/bradycardia before recommending cold-water immersion or intense exercise.',
            young_adult:
              'Focus on nuanced Check the Facts vs. Opposite Action discriminations in adult romantic/workplace power dynamics (never using Opposite Action to stay in abusive relationships), and calibrate GIVE vs. FAST to counter chronic people-pleasing or scorched-earth conflict.'
          },
          evidenceCitation:
            'Linehan (2015, DBT Skills Training Manual, 2nd ed.); Neacsiu et al. (2014, Behaviour Research and Therapy—skills use as mediator); Rathus & Miller (2015, DBT-A); Mehlum et al. (2014, 2019, JAACAP DBT-A long-term follow-up).',
          clinicalPearl:
            'Opposite Action is never an unconditional "do the opposite of your feelings" rule—applying it to justified fear in an unsafe relationship or justified grief after loss is clinically harmful.'
        },
        {
          id: 'dbt-3-ex2',
          type: 'match',
          ageBand: 'adolescent',
          title: 'Matching Affective States to Precision DBT Skills',
          instruction:
            'Pair each clinical presentation with the mechanistically accurate DBT skill intervention.',
          pairs: [
            {
              id: 'dbt-3-m1',
              cue: 'Medically cleared 17-year-old at 92/100 panic with racing HR (128 bpm) and acute urge to slam head against wall.',
              target: 'TIPP: Cold-water facial immersion (Dive Reflex) + prolonged-exhale Paced Breathing'
            },
            {
              id: 'dbt-3-m2',
              cue: 'Unjustified shame (hiding, avoiding eye contact) after truthfully reporting a peer’s cyberbullying to a trusted counselor.',
              target: 'Opposite Action All the Way: tall posture, eye contact, repeat valued action without apologizing'
            },
            {
              id: 'dbt-3-m3',
              cue: 'Justified anger at a teammate who stole her cleats, paired with an ineffective urge to slash the teammate’s backpack.',
              target: 'Problem Solving / DEAR MAN (validate anger + honor goal while acting opposite ONLY to the destructive urge)'
            },
            {
              id: 'dbt-3-m4',
              cue: 'Weekly war between parents and a 15-year-old over phone curfew oscillating between total confiscation and zero limits.',
              target: 'Walking the Middle Path: Dialectical negotiation + contingent earned privileges'
            }
          ],
          rationale:
            'Precision skill matching prevents two common clinician errors: attempting cognitive/interpersonal skills during 90+ autonomic flooding (where TIPP is required first), and applying Opposite Action indiscriminately when Problem Solving fits the justified emotion.',
          reviewPrompt:
            'What are the ONLY two conditions under which DBT’s Opposite Action is clinically indicated?',
          reviewAnswer:
            '1) The emotion does not fit the facts of the situation, OR 2) the emotion fits the facts, but acting on its action urge would be ineffective for the client’s goals.'
        },
        {
          id: 'dbt-3-ex3',
          type: 'dialogue',
          ageBand: 'young_adult',
          clientLabel: 'Nadia, 23 — Graduate student in a controlling 9-month relationship',
          sessionContext:
            'Nadia describes her boyfriend cornering her in the kitchen, demanding her phone passcode, and slamming a cabinet near her head when she hesitated.',
          clientQuote:
            '“My heart was pounding and I wanted to grab my keys and run out, so I remembered Opposite Action from my old DBT group—I forced myself to walk toward him and stay calm because fear makes you want to flee. I must have done it wrong because it just got scarier.”',
          prompt:
            'Select the clinically accurate DBT response that corrects the dangerous misuse of Opposite Action.',
          options: [
            {
              id: 'opt-a',
              label:
                '“You had the right idea—Opposite Action just takes repeated exposures before the fear extinguishes, so let’s rehearse keeping your voice even steadier next time.”',
              sublabel: 'Dangerous Misapplication of Opposite Action',
              isCorrect: false,
              rationale:
                'Coaching a client to approach an intimidating partner who is slamming cabinets near her head misapplies Opposite Action to justified fear signaling genuine physical/relational threat—an egregious safety error.'
            },
            {
              id: 'opt-b',
              label:
                '“Let’s pause right there—you didn’t do it wrong; Opposite Action was the wrong tool for that room. Let’s Check the Facts: he cornered you and slammed a cabinet near your head. Your fear fit the facts 100%—it was a working alarm system telling you to get safe. When fear fits real danger, we NEVER do Opposite Action; we listen to it and shift straight to safety and Problem Solving.”',
              sublabel: 'Check the Facts + Protective Validation + Safety Pivot',
              isCorrect: true,
              rationale:
                'Applies Linehan’s cardinal rule: Check the Facts precedes Opposite Action. Validates her fear as accurate threat detection (Level 5), clears her self-blame, and transitions immediately to relational safety planning and Problem Solving.'
            },
            {
              id: 'opt-c',
              label:
                '“Sounds like you should have used GIVE instead so he felt validated and didn’t escalate.”',
              sublabel: 'Misplaced Relationship Effectiveness / Victim-Blaming',
              isCorrect: false,
              rationale:
                'Prioritizing GIVE (appeasing an aggressor) implicitly assigns responsibility for a partner’s coercive intimidation to the victim and compromises both safety and FAST self-respect.'
            },
            {
              id: 'opt-d',
              label:
                '“You need to break up with him tonight and file a restraining order before you leave my office.”',
              sublabel: 'Unbalanced Directive Overreach',
              isCorrect: false,
              rationale:
                'While safety is paramount, unilaterally issuing ultimatums bypasses collaborative safety planning—leaving an abusive relationship can carry acute escalation risk and requires careful, client-empowered risk assessment and planning.'
            }
          ],
          takeaway:
            'Always run Check the Facts before Opposite Action. When fear detects actual interpersonal danger, the adaptive DBT response is honoring the alarm and building a concrete safety plan.',
          reviewPrompt:
            'What is the clinician’s immediate correction if a client uses Opposite Action to approach an intimidating or physically threatening partner?',
          reviewAnswer:
            'Use Check the Facts to validate that fear fits real danger, clarify that Opposite Action is contraindicated for justified threat, and pivot immediately to collaborative safety and Problem Solving.'
        },
        {
          id: 'dbt-3-ex4',
          type: 'spotter',
          ageBand: 'adolescent',
          title: 'Spotting Medical & Eating-Disorder Contraindications in TIPP',
          context:
            'In-vivo distress tolerance coaching with Claire, 15, a cross-country runner presenting with acute anxiety after a social media rumor. Chart notes from last week’s pediatrician visit document 14-pound weight loss over 3 months, food restriction, dizziness on standing, and resting heart rate of 46 bpm.',
          instruction:
            'Identify the segment where the clinician misses a critical medical and eating-disorder-safety contraindication.',
          segments: [
            {
              id: 'seg-1',
              speaker: 'Client',
              text: '“Everyone saw the post—my chest is buzzing and I feel like I’m going to explode right here.”',
              isError: false,
              explanation:
                'Client is reporting high acute affective/somatic distress requiring rapid physiological grounding.'
            },
            {
              id: 'seg-2',
              speaker: 'Therapist',
              text: '“I can see how intensely that hit—your whole system is in overdrive right now, and we’re going to bring your body down before we touch anything else.”',
              isError: false,
              explanation:
                'Appropriate validation and clear orientation toward physiological regulation prior to problem solving.'
            },
            {
              id: 'seg-3',
              speaker: 'Therapist',
              text: '“Let’s hit TIPP hard: dunk your face in the ice-water bowl for 30 seconds to drop your heart rate fast, and tonight whenever panic spikes, knock out 20 minutes of high-intensity burpees to burn off the adrenaline.”',
              isError: true,
              explanation:
                'Clinician error: Two serious contraindications! (1) Cold-water facial immersion triggers a strong vagal bradycardic reflex—medically risky in a restrictive teen with existing bradycardia (HR 46) and orthostasis. (2) Prescribing "intense exercise" to burn distress is ED-unsafe and risks reinforcing compulsive/compensatory exercise.'
            },
            {
              id: 'seg-4',
              speaker: 'Note',
              text: 'Prior to selecting Distress Tolerance physiology drills, chart review indicates pending medical clearance for malnutrition and resting bradycardia.',
              isError: false,
              explanation:
                'Accurate clinical reminder highlighting why medical parameters must govern TIPP selection.'
            }
          ],
          correction:
            'Replace Segment 3 with ED-safe, cardiac-safe regulation: “Because your resting heart rate has been low lately and we’re protecting your body’s energy, we’re going to skip cold-water plunging and intense exercise. Instead, let’s use seated Paced Breathing—inhaling for 4, exhaling gently for 6—paired with progressive shoulder release while we coordinate with your pediatrician.”',
          reviewPrompt:
            'Which two TIPP components carry medical or eating-disorder-safety contraindications in a youth with restrictive eating and bradycardia?',
          reviewAnswer:
            'Cold-water facial immersion (Temperature/dive reflex can dangerously worsen bradycardia) and Intense Exercise (risks fueling compulsive/compensatory exercise and further caloric/cardiac depletion).'
        },
        {
          id: 'dbt-3-ex5',
          type: 'differential',
          ageBand: 'adolescent',
          vignetteTitle: 'Calibrating Interpersonal Priorities: DEAR MAN vs. GIVE vs. FAST',
          presentation:
            'Marcus, 16, varsity point guard, is cornered in the locker room by two close teammates passing around a THC vape before a Friday night away game. He says, "If I act preachy they’ll freeze me out, and if I cave and get caught, I lose my captaincy and violate everything I promised my grandfather." He does not need them to do anything for him except accept his "no."',
          keySignals: [
            'High risk of violating personal values and athletic integrity if he complies',
            'Does not need a favor granted—needs clean refusal without over-apologizing',
            'Moderate desire to preserve teammate camaraderie without groveling'
          ],
          prompt:
            'Which DBT Interpersonal Effectiveness priority weighting is clinically optimal to rehearse with Marcus?',
          options: [
            {
              id: 'opt-a',
              label:
                'Primary: FAST (Self-Respect Effectiveness) paired with a concise, broken-record DEAR MAN refusal; Secondary: light GIVE (easy manner, no lecturing).',
              sublabel: 'Values-First Self-Respect Priority',
              isCorrect: true,
              rationale:
                'When peer pressure threatens core values and consequences, FAST (Fair, no over-Apologies, Stick to values, Truthful) is primary so he exits with self-respect intact. Pairing brief DEAR MAN refusal with a relaxed, non-preachy GIVE tone ("Easy manner"—e.g., "I’m good, man, keeping my lungs clean for tonight’s game") protects peer standing without caving.'
            },
            {
              id: 'opt-b',
              label:
                'Primary: GIVE (Relationship Effectiveness) with extensive validation and apologizing so teammates don’t feel judged.',
              sublabel: 'Over-Appeasement Trap',
              isCorrect: false,
              rationale:
                'Over-apologizing ("I’m so sorry guys, I know I’m lame") violates FAST ("no Apologies"), signals ambivalence that invites continued peer pressure, and erodes adolescent self-respect.'
            },
            {
              id: 'opt-c',
              label:
                'Primary: Full 7-step DEAR MAN including elaborate Reinforce statements explaining the neurodevelopmental harms of adolescent THC.',
              sublabel: 'Over-Scripted "Therapist-Speak"',
              isCorrect: false,
              rationale:
                'A formal multi-paragraph DEAR MAN lecture in a high school locker room is developmentally tone-deaf, invites mockery, and backfires socially.'
            },
            {
              id: 'opt-d',
              label:
                'Primary: Radical Acceptance of peer pressure combined with Distract (ACCEPTS) so he avoids conflict.',
              sublabel: 'Passivity Misapplication',
              isCorrect: false,
              rationale:
                'Distress tolerance is for unchangeable moments, not substituting for clear interpersonal boundary-setting when active refusal is needed.'
            }
          ],
          takeaway:
            'In adolescent peer-pressure coaching, weight FAST first and translate DEAR MAN into 10-second, socially fluent phrasing—never stiff workbook speeches.',
          reviewPrompt:
            'What does the FAST acronym stand for in DBT Interpersonal Effectiveness, and when should it be prioritized over GIVE?',
          reviewAnswer:
            'Fair, (no) Apologies, Stick to values, Truthful—prioritize FAST whenever compromising boundaries would violate core values or erode self-respect.'
        },
        {
          id: 'dbt-3-ex6',
          type: 'sequence',
          ageBand: 'child',
          title: 'Coaching Polarized Caregivers on Walking the Middle Path',
          scenario:
            'Parents of 10-year-old Sofia (frequent explosive tantrums over bedtime) are deadlocked: Mom lies in Sofia’s bed for 90 minutes nightly to avoid meltdowns, while Dad threatens to throw away Sofia’s art supplies if she cries once.',
          instruction:
            'Order the 4 steps to move these caregivers into a Walking the Middle Path behavioral plan.',
          orderedSteps: [
            {
              id: 'mp-1',
              text: 'Validate both caregivers’ protective motives (Mom’s dread of seeing Sofia suffer in panic; Dad’s exhaustion and desire to build sturdy bedtime independence).',
              hint: 'Lower parental defensiveness and shame first.'
            },
            {
              id: 'mp-2',
              text: 'Teach the behavioral learning mechanism neutrally: harsh threats spike Sofia’s threat physiology (punishment backfire), while 90-minute rescue inadvertently reinforces nighttime escalation (negative reinforcement).',
              hint: 'Replace moral blame with clean behaviorism.'
            },
            {
              id: 'mp-3',
              text: 'Introduce the dialectical Middle Path goal: warm, predictable emotional validation BEFORE bedtime AND calm, firm independence contingencies AT lights-out.',
              hint: 'Synthesize acceptance and change.'
            },
            {
              id: 'mp-4',
              text: 'Build a concrete shaping schedule using immediate positive reinforcement (e.g., 10-minute cozy routine + 10 minutes seated by bed fading by 2 minutes every 3 nights, paired with a morning sticker/art-time reward for staying in bed).',
              hint: 'Prioritize shaping and positive reinforcement over punishment.'
            }
          ],
          rationale:
            'Walking the Middle Path (Rathus & Miller, 2015; Perepletchikova DBT-C) combines dialectical balance with behavioral principles: positive reinforcement and gradual shaping outperform harsh punishment and rescue-extinction swings.',
          reviewPrompt:
            'Why does DBT’s Walking the Middle Path emphasize positive reinforcement and shaping over punishment for youth behavioral change?',
          reviewAnswer:
            'Punishment only suppresses behavior temporarily while spiking arousal, avoidance, and parent–child hostility; shaping and immediate positive reinforcement actively build new adaptive neural and behavioral repertoires.'
        }
      ]
    },

    // =========================================================================
    // UNIT 4: Collaborative Suicide & NSSI Risk Management
    // =========================================================================
    {
      id: 'dbt-4',
      trackId: 'dbt',
      unitNumber: 4,
      title: 'Collaborative Suicide & NSSI Risk Management',
      subtitle: 'LRAMP, CAMS, Stanley-Brown SPI, lethal means counseling & clinician regulation',
      estimatedMinutes: 16,
      xpReward: 165,
      ageBands: ['child', 'adolescent', 'young_adult'],
      masteryLevel: 'Expert Synthesis',
      exercises: [
        {
          id: 'dbt-4-ex1',
          type: 'concept',
          title: 'Beyond Defensive Risk Management: LRAMP, CAMS & Safety Planning',
          eyebrow: 'Expert Clinical Synthesis',
          coreMechanism:
            'Traditional risk management often defaults to defensive practices driven by clinician anxiety: "no-suicide contracts" (empirically ineffective and potentially hazardous—Rudd et al., 2006; Garvey et al., 2009) and reflexive inpatient hospitalization for non-imminent suicidal ideation. Meta-analyses show suicide risk spikes sharply in the first weeks post-psychiatric discharge (Chung et al., 2017, JAMA Psychiatry), and in DBT, unnecessary hospitalization can iatrogenically reinforce suicidal communication via escape from aversive life contingencies. Contemporary best practice pairs structured outpatient-first risk formulation (Linehan’s LRAMP), collaborative driver-focused assessment (Jobes’ CAMS), personalized coping architecture (Stanley-Brown Safety Planning Intervention), and Lethal Means Counseling (CALM).',
          clinicalBullets: [
            'Stanley-Brown Safety Planning Intervention (SPI): A randomized and meta-analytically supported (Nuij et al., 2021, British Journal of Psychiatry—~43% reduction in suicidal behavior) 6-step collaborative tool specifying warning signs, internal coping, social distraction, help-seeking, crisis lines (988), and lethal means safety—never a legalistic promise not to die.',
            'CAMS (Jobes, 2016, 2023): Side-by-side completion of the Suicide Status Form (SSF) rating psychological pain, stress, agitation, hopelessness, and self-hate to isolate and directly treat the client’s idiographic suicidal "drivers" while maintaining an outpatient-first stance whenever feasible.',
            'Linehan LRAMP: Systematically documents acute vs. chronic risk factors, protective factors, imminence, interventions delivered, and transparent clinical rationale—protecting both client life and clinician clinical reasoning without abandoning therapeutic alliance.',
            'Lethal Means Counseling (CALM; Barber & Miller, 2014): Suicidal crises are typically brief and means-specific; putting time and distance between a youth in crisis and firearms, toxic medications, or ligatures saves lives without triggering "means substitution."'
          ],
          developmental: {
            child:
              'Assess suicidal statements in ages 6–11 with calm, concrete language (checking understanding of permanence and intent) while immediately partnering with caregivers on environmental safety, constant compassionate supervision during acute spikes, and removing any household hazards without shaming the child.',
            adolescent:
              'Balance adolescent privacy with transparent safety limits: co-create the Stanley-Brown Safety Plan WITH the teen first so they own the language, then invite caregivers to collaborate on lethal means restriction and supportive coaching—explicitly avoiding punitive "body checks" or surveillance that drive secrecy.',
            young_adult:
              'Engage the young adult as the primary author of their CAMS stabilization plan and SPI; with consent, enlist chosen support allies (roommate, partner, or parent) to hold lethal means temporarily (e.g., medication lockbox, firearm off-site storage) during acute vulnerability windows.'
          },
          evidenceCitation:
            'Stanley & Brown (2012, Cognitive and Behavioral Practice); Nuij et al. (2021, British Journal of Psychiatry meta-analysis); Jobes (2016, 2023, Managing Suicidal Risk—CAMS); Linehan, Comtois & Ward-Ciesielski (2012, LRAMP); Chung et al. (2017, JAMA Psychiatry); Rudd et al. (2006); Barber & Miller (2014, AJPM).',
          clinicalPearl:
            'Hospitalization is reserved for acute, unmanageable imminent lethality—not to soothe clinician anxiety. Collaborative safety planning, lethal means restriction, and driver-focused outpatient care are active, life-saving clinical treatments.'
        },
        {
          id: 'dbt-4-ex2',
          type: 'sequence',
          ageBand: 'adolescent',
          title: 'Building a High-Fidelity Stanley-Brown Safety Plan',
          scenario:
            'You are co-creating a Stanley-Brown Safety Planning Intervention (SPI) with a 17-year-old experiencing recurrent evening suicidal urges after peer conflict. They have agreed to outpatient safety management.',
          instruction:
            'Order the 5 sequential clinical phases of the Stanley-Brown Safety Plan from earliest self-regulation step to environmental protection.',
          orderedSteps: [
            {
              id: 'spi-1',
              text: 'Step 1 — Personalized Warning Signs: identify the client’s exact idiographic thoughts, images, mood shifts, body cues, and situations signaling a crisis is starting.',
              hint: 'Specify when the plan turns on.'
            },
            {
              id: 'spi-2',
              text: 'Step 2 — Internal Coping Strategies: concrete solo actions (e.g., TIPP paced breathing, shower, guitar) the teen can deploy without contacting anyone else.',
              hint: 'Build immediate autonomous self-efficacy first.'
            },
            {
              id: 'spi-3',
              text: 'Step 3 — People & Social Settings Providing Distraction: low-pressure humans or safe public spots (coffee shop, shooting hoops with cousin) to shift focus without even needing to disclose crisis.',
              hint: 'Social distraction precedes explicit crisis disclosure.'
            },
            {
              id: 'spi-4',
              text: 'Step 4 & 5 — People to Ask for Help + Professional/Crisis Resources: named trusted contacts with phone numbers, clinician clinic protocol, and 988 Suicide & Crisis Lifeline / local mobile crisis.',
              hint: 'Escalate to explicit help-seeking and professional backup.'
            },
            {
              id: 'spi-5',
              text: 'Step 6 — Making the Environment Safe: collaborative Lethal Means Counseling specifying exact removal/locking of firearms, medications, and sharp/ligature hazards with clear verification.',
              hint: 'Anchor environmental means restriction and verify feasibility.'
            }
          ],
          rationale:
            'The Stanley-Brown SPI is deliberately hierarchical: it trains the youth to recognize early cues and deploy solo coping and natural distraction before escalating to explicit crisis help, while Step 6 (lethal means safety) provides the highest-impact physical buffer during impulsive spikes. Clinicians frequently make the error of filling out only Step 5 (988) and skipping personalized internal coping and means verification.',
          reviewPrompt:
            'Why does the Stanley-Brown Safety Plan place "People & Social Settings for Distraction" BEFORE "People Whom I Can Ask for Help"?',
          reviewAnswer:
            'Adolescents and young adults are far more likely to engage low-stigma social distraction early in a spiral than to immediately disclose suicidal ideation; lowering the activation barrier interrupts escalation earlier.'
        },
        {
          id: 'dbt-4-ex3',
          type: 'differential',
          ageBand: 'young_adult',
          vignetteTitle: 'LRAMP Disposition: Outpatient Collaborative Management vs. Inpatient Hold',
          presentation:
            'Jordan, 20, a college sophomore with chronic passive suicidal ideation for two years, arrives distressed after a breakup. Two prior ER admissions last year resulted in 18-hour hallway holds, minimal intervention, intense humiliation, and dropping out of outpatient care for 4 months. Today Jordan rates SI intensity 6/10, reports fleeting thoughts of taking extra OTC painkillers, denies intent to die tonight ("I don’t actually want to die, I just want my chest to stop aching"), has made zero preparations, identifies passing finals and their younger sister as real reasons to live, and willingly agrees to let their trusted roommate lock away OTC meds and attend a 48-hour follow-up plus brief skills coaching.',
          keySignals: [
            'Chronic baseline SI with situational exacerbation—no plan, no preparation, no acute intent',
            'Clear history of iatrogenic harm and treatment disengagement from prior brief ER holds',
            'Intact reality testing, strong alliance, active protective anchors, and verifiable lethal means safety plan',
            'Willingness to engage in concrete outpatient stabilization and close follow-up'
          ],
          prompt:
            'Applying Linehan’s LRAMP and CAMS outpatient-first standards, what is the most clinically sound disposition?',
          options: [
            {
              id: 'opt-a',
              label:
                'Initiate involuntary psychiatric hospitalization immediately because any endorsement of 6/10 SI with an OTC overdose thought requires inpatient observation.',
              sublabel: 'Defensive Reflexive Hospitalization',
              isCorrect: false,
              rationale:
                'Reflexively hospitalizing a client with no plan, no intent, intact collaboration, and known iatrogenic injury from prior ER holds increases hopelessness, ruptures alliance, and exposes them to elevated post-discharge suicide risk without clinical necessity.'
            },
            {
              id: 'opt-b',
              label:
                'Have Jordan sign a written "No-Suicide Contract" promising not to overdose before next Tuesday’s regular session and resume standard talk therapy.',
              sublabel: 'Empirically Ineffective No-Harm Contract',
              isCorrect: false,
              rationale:
                'No-suicide contracts have zero empirical support for reducing suicide, provide false reassurance to the clinician, fail to restrict lethal means, and leave acute distress drivers unaddressed.'
            },
            {
              id: 'opt-c',
              label:
                'Maintain outpatient care using LRAMP documentation: update the Stanley-Brown Safety Plan, verify roommate-assisted OTC medication lockup (with Jordan’s consent), target breakup pain via CAMS/DBT skills in session, schedule a 48-hour follow-up, and seek peer consultation team review.',
              sublabel: 'Structured Collaborative Outpatient Stabilization',
              isCorrect: true,
              rationale:
                'Matches risk acuity with high-precision outpatient stabilization: explicitly reduces acute modifiable risk (means restriction, active coping, rapid follow-up), preserves alliance and natural reinforcers, documents thoughtful risk-benefit reasoning via LRAMP, and uses consultation to regulate clinician anxiety.'
            },
            {
              id: 'opt-d',
              label:
                'Minimize the risk ("passive thoughts after a breakup are totally normal") and avoid revisiting suicide assessment so you do not inadvertently plant ideas.',
              sublabel: 'Under-Assessment / Myth of Iatrogenic Inquiry',
              isCorrect: false,
              rationale:
                'Asking directly and systematically about suicide does NOT increase ideation (Dazzi et al., 2014). Failing to update means safety and structured follow-up during an acute 6/10 spike constitutes negligent under-assessment.'
            }
          ],
          takeaway:
            'Outpatient-first does not mean passive—it means delivering active, verifiable risk reduction (means safety, SPI, CAMS drivers, increased contact, consultation) instead of outsourcing anxiety to the ER.',
          reviewPrompt:
            'What two major empirical liabilities make reflexive inpatient hospitalization hazardous for chronic, non-imminent suicidal ideation?',
          reviewAnswer:
            '1) Suicide risk spikes acutely in the weeks immediately post-discharge (Chung et al., 2017); 2) unnecessary admission can disrupt protective routines, fracture therapeutic alliance, and inadvertently reinforce crisis escalation.'
        },
        {
          id: 'dbt-4-ex4',
          type: 'dialogue',
          ageBand: 'adolescent',
          clientLabel: 'Father of Noah, 15 — Defensive caregiver during Lethal Means Counseling (CALM)',
          sessionContext:
            'Noah disclosed passive suicidal ideation and superficial cutting after bullying. In the parent portion of safety planning, you asked routinely about medications and firearms at home. Noah’s father tenses visibly.',
          clientQuote:
            '“Look, I’m not giving up my Second Amendment rights. My pistol stays in my nightstand drawer to protect this family, and Noah knows he’s not allowed in our bedroom. Besides, if a kid is determined to hurt himself, he’ll just find another way.”',
          prompt:
            'Select the CALM-aligned clinician response that avoids political polarization and achieves genuine lethal means safety.',
          options: [
            {
              id: 'opt-a',
              label:
                '“Actually, guns in the home are statistically far more likely to kill a family member than an intruder, so if you refuse to get rid of it, I’ll have to consider a CPS report.”',
              sublabel: 'Shaming & Coercive Escalation',
              isCorrect: false,
              rationale:
                'Lecturing on gun politics and issuing premature threats destroys caregiver trust, triggers entrenched defiance, and makes it far less likely the firearm will actually be secured.'
            },
            {
              id: 'opt-b',
              label:
                '“I hear that keeping your family safe is your top priority—and I’m not here to debate gun rights or ask you to permanently give up your firearm. What research shows is that teen suicidal crises usually peak for minutes, not days, and people almost never switch to another lethal method if the most lethal option isn’t instantly reachable. Just like taking car keys when someone is impaired, could we brainstorm a temporary safe-storage option—like a trusted relative’s safe or a biometric lockbox plus locking medications—just while Noah’s in this rough window?”',
              sublabel: 'Non-Shaming CALM + Substitution-Myth Correction',
              isCorrect: true,
              rationale:
                'Classic CALM execution (Barber & Miller, 2014): validates his protective identity as a father, frames storage as temporary safety rather than ideological surrender, uses the accessible "car keys" analogy to correct the means-substitution myth, and offers concrete choices.'
            },
            {
              id: 'opt-c',
              label:
                '“I respect your household rules. Since Noah knows not to go in your bedroom, let’s just focus on locking up the ibuprofen and skip the firearm.”',
              sublabel: 'Unsafe Clinician Avoidance',
              isCorrect: false,
              rationale:
                'Unsecured household firearms carry an ~85–90% case fatality rate in suicide attempts, and youth routinely know where parents hide unlocked bedside guns. Yielding to discomfort leaves the highest-lethality hazard untouched.'
            },
            {
              id: 'opt-d',
              label:
                '“Let’s bring Noah in right now so he can promise you to his face that he will never open your nightstand drawer.”',
              sublabel: 'False-Reassurance Promise Trap',
              isCorrect: false,
              rationale:
                'Relying on a verbal promise from an emotionally dysregulated adolescent is functionally equivalent to an ineffective no-harm contract and places safety on willpower rather than physical distance.'
            }
          ],
          takeaway:
            'Effective Lethal Means Counseling aligns with caregivers’ protective instincts, frames storage as temporary ("holding the car keys during a storm"), and gently debunks the means-substitution myth.',
          reviewPrompt:
            'Why is the "if they really want to die, they’ll just find another way" belief empirically false in youth suicide prevention?',
          reviewAnswer:
            'Adolescent suicidal crises are typically brief and impulsive; restricting rapid access to high-lethality means (especially firearms, ~85–90% fatal) allows the acute surge to pass or results in survival via far lower-lethality alternatives.'
        },
        {
          id: 'dbt-4-ex5',
          type: 'spotter',
          ageBand: 'young_adult',
          title: 'Spotting Clinician-Anxiety Drift & Iatrogenic Punishment of Disclosure',
          context:
            'Session with Priya, 24, who has a 4-year history of NSSI and intermittent suicidal ideation. She bravely shares that suicidal thoughts returned at 5/10 last night after losing her internship.',
          instruction:
            'Identify the clinician segment where unmonitored therapist anxiety produces an iatrogenic risk-management error.',
          segments: [
            {
              id: 'seg-1',
              speaker: 'Client',
              text: '“I didn’t hurt myself, and I used cold water, but honestly the thought ‘I wish I could just disappear’ came back pretty loud last night.”',
              isError: false,
              explanation:
                'Transparent disclosure paired with active distress tolerance skills use—a major therapeutic gain that needs reinforcement.'
            },
            {
              id: 'seg-2',
              speaker: 'Therapist',
              text: '“Thank you for telling me directly instead of hiding it—and seriously, using cold water while that thought was screaming at you shows real muscle.”',
              isError: false,
              explanation:
                'Reinforces honest disclosure and effective skill deployment (contingency management + Level 6 genuineness).'
            },
            {
              id: 'seg-3',
              speaker: 'Therapist',
              text: '“Now I need you to sign this no-harm contract before you walk out today—and just so we’re clear, if you come in next week still having suicidal thoughts, I’ll have no choice but to send you straight to the ER.”',
              isError: true,
              explanation:
                'Clinician error: Unregulated clinician anxiety leads to (1) an empirically discredited no-harm contract and (2) an explicit threat of automatic ER transfer for mere ideation—which powerfully punishes future honesty and drives dangerous concealment.'
            },
            {
              id: 'seg-4',
              speaker: 'Client',
              text: '“Oh… okay. Actually, I’m totally fine now, they already went away. We don’t need to talk about it.”',
              isError: false,
              explanation:
                'Classic iatrogenic concealment: the client immediately recants to escape threatened coercion, leaving real risk unassessed.'
            }
          ],
          correction:
            'Replace Segment 3 with collaborative LRAMP/SPI assessment: “Let’s take five calm minutes to check the intensity, intent, and whether anything shifted around access to means—then let’s update your Safety Plan for the next 72 hours while the internship shock is fresh. Having thoughts alone doesn’t mean the ER; hiding them is what actually makes things unsafe.”',
          reviewPrompt:
            'How does threatening automatic ER transfer for disclosing passive suicidal ideation paradoxically increase suicide risk?',
          reviewAnswer:
            'It punishes honest clinical disclosure, conditioning clients to conceal escalating ideation and severing the very collaborative relationship needed to monitor and buffer acute risk.'
        },
        {
          id: 'dbt-4-ex6',
          type: 'match',
          ageBand: 'adolescent',
          title: 'Matching Risk-Management Functions to Evidence-Based Tools',
          instruction:
            'Match each clinical risk-management objective to the exact evidence-based framework or DBT mechanism designed for it.',
          pairs: [
            {
              id: 'dbt-4-m1',
              cue: 'Collaborative side-by-side rating of psychological pain, stress, agitation, hopelessness, and self-hate to isolate and treat root suicidal drivers.',
              target: 'CAMS Suicide Status Form (Jobes)'
            },
            {
              id: 'dbt-4-m2',
              cue: 'Structured clinical documentation of acute/chronic risk, protective anchors, imminence, interventions, and outpatient-vs-inpatient rationale.',
              target: 'Linehan Risk Assessment & Management Protocol (LRAMP)'
            },
            {
              id: 'dbt-4-m3',
              cue: 'Differentiating intrapersonal affect-regulation cutting from lethal self-directed intent via topography, expected medical outcome, and immediate reinforcement.',
              target: 'Functional NSSI vs. Suicide Intent Assessment & Behavioral Chain'
            },
            {
              id: 'dbt-4-m4',
              cue: 'Monitoring therapist burnout, defensive over-hospitalization, and subtle invalidation or fragility drift when working with high-risk youth.',
              target: 'DBT Consultation Team (“Therapy for the Therapist”)'
            }
          ],
          rationale:
            'Master clinicians do not treat suicide risk with a single generic checklist. Pairing CAMS driver formulation, LRAMP disposition documentation, functional NSSI/SI differentiation, and Consultation Team self-regulation creates a resilient, empirically grounded safety architecture.',
          reviewPrompt:
            'Why is the DBT Consultation Team considered a core structural component—not an optional luxury—when managing chronically suicidal youth?',
          reviewAnswer:
            'It actively detects and corrects clinician burnout, fear-driven overreaction (reflexive hospitalization), and fragility drift so the therapist stays dialectically balanced and adherent.'
        }
      ]
    }
  ],

  // ===========================================================================
  // 4-STAGE BRANCHING CASE SIMULATION: DEVON, 15
  // ===========================================================================
  caseSimulation: {
    id: 'case-dbt-1',
    trackId: 'dbt',
    title: 'The Polarized Storm: Devon, 15',
    clientProfile: 'Devon, 15 (he/they) — 10th grader, jazz guitarist, high lifelong emotional sensitivity',
    ageBand: 'adolescent',
    setting: 'Outpatient DBT-A informed adolescent psychology clinic (urgent Tuesday afternoon session)',
    presentingProblem:
      '48 hours post-superficial forearm cutting (4 shallow scratches with a pencil sharpener blade) after discovering a secret peer group chat excluding him; passive suicidal ideation ("wished I wouldn’t wake up Monday"). Polarized parents in waiting room: hyper-controlling terrified father (Marcus) and avoidant/permissive mother (Elena).',
    modalitiesIntegrated: ['DBT-A', 'Validation Levels 1–6', 'Chain & Solution Analysis', 'LRAMP / CAMS / Stanley-Brown SPI', 'CALM'],
    difficulty: 'Master Clinician',
    xpReward: 250,
    stages: [
      {
        id: 'case-dbt-1-s1',
        stageLabel: 'Stage 1 — Individual Intake & Collaborative Risk Framing',
        narrative:
          'You meet with Devon alone first. He sits hunched in an oversized hoodie, sleeves tugged past his knuckles, avoiding eye contact. Before you closed the waiting-room door, his father Marcus muttered loudly, “Tell the doctor about your arm or I’m driving you straight to the psych ward tonight.” Devon stares at the rug and whispers, “Look, I’m fine. I don’t know why I’m here. Everyone’s blowing four dumb scratches out of proportion.”',
        clinicalData: [
          'Event: Sunday 10:40 p.m. — 4 superficial epidermal scratches on left dorsal forearm (pencil sharpener blade); no sutures needed',
          'SI Screen (initial): Passive thoughts Sunday/Monday morning ("wished I wouldn’t wake up"); denies active plan or intent to die',
          'Current affect: Shame 85/100, guardedness high, fear of involuntary admission'
        ],
        decisionPrompt:
          'How do you open the risk assessment to build alliance, clarify NSSI vs. suicidal intent, and prevent concealment?',
        options: [
          {
            id: 's1-opt2',
            approachTag: 'Warm Rapport-First Check-In Without Explicit Risk Framing',
            therapistAction:
              '“Walking in after that hallway comment from your dad had to feel awful—let’s take a breath and talk a bit about your guitar and band first, and before we wrap up we’ll just check in gently on how you’re feeling.”',
            quality: 'partial',
            allianceDelta: 1,
            skillDelta: 1,
            clientResponse:
              'Devon relaxes slightly and talks about jazz chords for ten minutes, though he keeps his sleeves pulled down and answers “Yeah, I’m fine” when you casually ask about safety later—leaving his NSSI function and passive SI unclarified.',
            supervisorNote:
              'Validating Devon’s tension protects immediate rapport, yet deferring transparent outpatient-first risk framing leaves his fear of involuntary admission intact—so he still masks his Sunday night self-injury and passive SI.'
          },
          {
            id: 's1-opt1',
            approachTag: 'Level 5/6 Validation + Transparent LRAMP Framing',
            therapistAction:
              'Drop clinical formality: “Honestly, walking in here right after your dad threatened the psych ward would make anyone pull their sleeves down and say ‘I’m fine.’ I’m not looking for an excuse to ship you to an ER—my job is to figure out with you how to keep you safe out here in your real life. Let’s take five straight-up minutes to check what happened Sunday night and separate hurting yourself to turn down pain from actually wanting to die.”',
            quality: 'optimal',
            allianceDelta: 2,
            skillDelta: 2,
            clientResponse:
              'Devon exhales and relaxes his shoulders a notch. “Wait—you’re not automatically calling an ambulance just because I said I wished I wouldn’t wake up? Because I didn’t try to kill myself. I just felt like my skin was on fire after seeing the group chat, and scratching made my head stop buzzing for ten minutes.”',
            supervisorNote:
              'Masterful opening: Level 5 contextualizes his guardedness, Level 6 speaks person-to-person, and explicit outpatient-first framing disarms the concealment contingency created by Dad’s ER threat—allowing accurate differentiation of affect-regulatory NSSI from suicidal intent.'
          },
          {
            id: 's1-opt3',
            approachTag: 'Defensive Risk Interrogation & No-Harm Contract',
            therapistAction:
              'Open the C-SSRS clipboard briskly: “Before we talk about anything else, I need you to roll up your sleeve so I can inspect the cuts, rate your suicidal thoughts 1 to 10, and sign a safety contract promising you won’t touch a blade this week.”',
            quality: 'pitfall',
            allianceDelta: -2,
            skillDelta: 0,
            clientResponse:
              'Devon pulls his sleeves tighter, jaw clenched. “Whatever. Zero out of ten. Give me the paper, I’ll sign it.”',
            supervisorNote:
              'Demanding immediate wound inspection and a discredited no-harm contract mirrors Dad’s authoritarian surveillance, floods Devon with shame, and guarantees unreliable self-report.'
          }
        ]
      },
      {
        id: 'case-dbt-1-s2',
        stageLabel: 'Stage 2 — High-Resolution Chain & Earliest-Link Solution Analysis',
        narrative:
          'Having clarified that Devon’s Sunday cutting served rapid intrapersonal affect regulation (no lethal intent, passive SI currently 2/10, no plan or prep), you invite a brief behavioral chain. Devon starts generalizing: “My friends are fake, high school is a joke, Mom just tells me to ignore it, Dad screams—so yeah, I snapped. I’m just broken.”',
        clinicalData: [
          'Vulnerability factors: Slept 4 hours Saturday (late gig + doomscrolling); skipped Sunday dinner',
          'Prompting event: 10:15 p.m. Instagram story showing 5 close friends at bowling with caption referencing a separate group chat without him',
          'Immediate consequence of cutting: Heart rate/chest tightness dropped from 90 to 35 within 3 minutes (strong negative reinforcement), followed 20 minutes later by crushing shame and passive SI'
        ],
        decisionPrompt:
          'How do you guide the chain and insert a high-leverage Solution Analysis without triggering shame or storytelling drift?',
        options: [
          {
            id: 's2-opt2',
            approachTag: 'Invalidating Cognitive Challenge at Peak Arousal',
            therapistAction:
              '“Wait—you don’t actually know they hate you! Maybe they forgot to invite you by accident. Let’s list five alternative thoughts you can repeat next time you feel left out.”',
            quality: 'pitfall',
            allianceDelta: -1,
            skillDelta: 0,
            clientResponse:
              'Devon rolls his eyes sharply and pulls back. “They literally named the new chat without me. Telling me ‘maybe they forgot’ feels fake and clueless when my chest feels like it’s caving in.”',
            supervisorNote:
              'Trying to talk a teen out of real social exclusion invalidates a genuine contextual hurt (failing Level 5), and deploying cognitive reframing alone at 90/100 arousal without first downshifting physiology (TIPP) breaks alliance and leaves cutting urges untouched.'
          },
          {
            id: 's2-opt3',
            approachTag: 'Empathic Venting Without Functional Mapping',
            therapistAction:
              'Spend the next 15 minutes empathizing about how cruel 10th-grade cliques are and exploring how peer rejection relates to feeling misunderstood by his father.',
            quality: 'partial',
            allianceDelta: 1,
            skillDelta: 1,
            clientResponse:
              'Devon feels momentarily heard and less defensive, yet leaves this segment without mapping the 15-minute doomscrolling-to-panic cascade or identifying a concrete skill to replace the immediate physiological relief cutting provided.',
            supervisorNote:
              'Warm empathy strengthens bond temporarily, but without behavioral chain precision the negative-reinforcement loop remains completely intact—risking recurrence the next time social pain spikes.'
          },
          {
            id: 's2-opt1',
            approachTag: 'Slow-Motion Micro-Chain + Multi-Link Solution Rehearsal',
            therapistAction:
              '“Pause the movie right at 10:15 when that Instagram story loaded—that’s a brutal gut-punch on four hours of sleep and an empty stomach. Walk me through the exact 20 minutes between seeing that photo and unscrewing the pencil sharpener: what thought hit first, where did it land in your body, and what changed in the 60 seconds AFTER you scratched? Then let’s pick the earliest link—before 90/100—to test a physical reset.”',
            quality: 'optimal',
            allianceDelta: 2,
            skillDelta: 2,
            clientResponse:
              'Devon tracks the sequence clearly: “I stared at it on loop for 15 minutes thinking ‘Everyone leaves once they really know me.’ My throat felt choked, chest super hot. Cutting gave me instant quiet… until I felt disgusting.” Together you pair cold-water facial plunge (Dive Reflex—medically cleared) at the 5-minute mark + putting phone in the hallway before re-checking facts the next day.',
            supervisorNote:
              'Text-book Behavioral Chain & Solution Analysis: gently halts storytelling, validates the real sting of exclusion (Level 5), surfaces the controlling negative reinforcement ("instant quiet"), and inserts TIPP + stimulus control before peak crisis rather than shaming Devon for cutting.'
          }
        ]
      },
      {
        id: 'case-dbt-1-s3',
        stageLabel: 'Stage 3 — Joint Parent Session: Polarized Caregivers & Walking the Middle Path',
        narrative:
          'You bring Marcus (father) and Elena (mother) in for the family segment with Devon’s prepared consent on what will be shared. Within 60 seconds the room polarizes. Marcus snaps: “I already took his bedroom door off the hinges, confiscated his phone permanently, and I’m checking his arms every night at 9 p.m.—and frankly I still think he belongs inpatient.” Elena cuts in tearfully: “Marcus, you’re suffocating him! Devon, honey, just stay home from school the rest of the week, don’t stress about grades, and we won’t even mention the cuts again.” Devon buries his face in his hands.',
        clinicalData: [
          'Active DBT-A Dialectic: Authoritarian Control (Marcus) vs. Excessive Leniency / Avoidance (Elena)',
          'Risk: Dad’s door removal + nightly body checks spike shame & secrecy; Mom’s full school-avoidance rescue negatively reinforces avoidance & isolates Devon from routines',
          'Shared hidden truth: Both parents are terrified of losing Devon'
        ],
        decisionPrompt:
          'How do you intervene in this live parental polarization to synthesize a Walking the Middle Path stance?',
        options: [
          {
            id: 's3-opt1',
            approachTag: 'Dual-Pole Level 5 Validation + Dialectical Synthesis',
            therapistAction:
              'Slow the room down calmly: “Both of you are reacting out of ferocious love and sheer terror—Marcus, you’re clamping down because keeping Devon alive matters more to you than anything; Elena, you’re pulling back pressure because seeing him hurt breaks your heart. Here’s the painful trap: taking off doors and nightly arm inspections spike the exact shame that fuels hiding, AND keeping him home all week accidentally teaches his brain that school is too dangerous to face. Let’s build the Middle Path: we put the door back with sensible knock-and-check privacy, keep normal school attendance with a regulated break pass, and shift from policing cuts to reinforcing using his skills plan.”',
            quality: 'optimal',
            allianceDelta: 2,
            skillDelta: 2,
            clientResponse:
              'Marcus’s jaw unclenches slightly: “I didn’t realize the door was making him want to hide more—I just don’t know what else keeps him safe.” Elena nods: “I just didn’t want to push him over the edge.” Devon looks up, visibly less humiliated, willing to negotiate phone curfews and a hallway cool-down pass at school.',
            supervisorNote:
              'Signature DBT-A family mastery: validates the valid terror underneath BOTH parents’ extreme poles without endorsing either ineffective strategy, externalizes the behavioral trap non-blamingly, and charts a concrete Middle Path that preserves dignity and routine.'
          },
          {
            id: 's3-opt2',
            approachTag: 'Siding with Mother Against Authoritarian Father',
            therapistAction:
              '“Marcus, removing a teenager’s door and doing body checks is humiliating and counterproductive—you need to back off immediately and follow Elena’s lead in giving Devon space this week.”',
            quality: 'pitfall',
            allianceDelta: -2,
            skillDelta: 0,
            clientResponse:
              'Marcus bristles defensively (“Fine, when he’s in the ER it’s on you!”) and threatens to terminate treatment, while Elena’s unstructured school avoidance goes unchallenged.',
            supervisorNote:
              'Taking a pole in a polarized family system triggers immediate caregiver rupture and ignores the equally problematic Excessive Leniency / escape-reinforcement contingency on the other pole.'
          },
          {
            id: 's3-opt3',
            approachTag: 'Compromising Without Addressing Contingencies',
            therapistAction:
              '“How about a compromise: keep the door off only for two days, let Devon skip school Wednesday and Thursday, and revisit next week?”',
            quality: 'partial',
            allianceDelta: 0,
            skillDelta: 1,
            clientResponse:
              'Both parents reluctantly agree, yet Devon still feels humiliated without a door and misses two school days—leaving neither safety nor adaptive coping strengthened.',
            supervisorNote:
              'A dialectical synthesis is NOT splitting the difference between two ineffective extremes—it transforms the dilemma into an effective "both/and" solution grounded in validation and sound behaviorism.'
          }
        ]
      },
      {
        id: 'case-dbt-1-s4',
        stageLabel: 'Stage 4 — Stanley-Brown Safety Plan, CALM & Non-Reinforcing Follow-Up',
        narrative:
          'The family is aligned on outpatient management. Before ending the session, you need to finalize Devon’s Stanley-Brown Safety Plan, address household lethal means (Elena mentions unlocked prescription bottles in the hall bathroom and Marcus mentions an old hunting rifle in the hall closet, "unloaded, ammo in another drawer"), and establish follow-up/coaching boundaries so crisis contact does not accidentally reinforce NSSI.',
        clinicalData: [
          'Household hazards: Pencil sharpeners/razors in Devon’s desk; unlocked family prescriptions; hunting rifle + ammo in same home',
          'Protective anchors: Jazz band rehearsal Thursday, close bond with older cousin Jay, willingness to use cold water + music before urges peak',
          'Follow-up capacity: 48-hour Thursday check-in slot available + brief skills-coaching protocol'
        ],
        decisionPrompt:
          'What final safety architecture best integrates Stanley-Brown SPI, CALM lethal means safety, and DBT contingency precision?',
        options: [
          {
            id: 's4-opt2',
            approachTag: 'Co-Authored SPI & Means Lockup, Unstructured Post-Cutting Calls',
            therapistAction:
              'Co-write Devon’s 6-step Stanley-Brown SPI and verify with Marcus and Elena that the hunting rifle will be moved off-site and prescriptions locked tonight—then tell Devon warmly, “See you at next Tuesday’s regular session, and anytime you cut this week, call me right after so we can talk it through for 30 minutes until you feel better.”',
            quality: 'partial',
            allianceDelta: 1,
            skillDelta: 1,
            clientResponse:
              'Marcus secures the rifle and medications tonight and Devon keeps the SPI on his phone—yet waiting a full week without a 48-hour check-in leaves acute gaps, and by Wednesday night Devon notices an urge to cut partly linked to knowing a soothing 30-minute therapist call follows.',
            supervisorNote:
              'Strong on collaborative SPI and verified CALM firearm/medication safety, yet misses two critical DBT outpatient-safety safeguards: rapid 48-hour follow-up during acute risk and DBT’s 24-hour/skills-before-crisis coaching rule (delivering prolonged warm soothing calls *after* self-injury inadvertently reinforces NSSI).'
          },
          {
            id: 's4-opt1',
            approachTag: 'Co-Authored SPI + CALM Verification + Skills-Before-Crisis Coaching',
            therapistAction:
              'Co-write Devon’s 6-step Stanley-Brown SPI in his own words (warning sign: chest heat + doomscrolling; internal: Dive Reflex + guitar; distraction: texting cousin Jay or shooting hoops; help: parents via code-word "yellow" + 988). Use non-shaming CALM with Marcus and Elena to store the rifle off-site or locked with ammo separate, lock all medications, and swap Devon’s sharpener blades for a safe electric sharpener collaboratively. Book a 48-hour Thursday follow-up and orient clearly to DBT skills coaching: “Call or text BEFORE you cut so we can coach skills live—if self-injury already happened, we check medical safety and save the warm deep-dive for Thursday’s chain so crisis calls never accidentally reward cutting.”',
            quality: 'optimal',
            allianceDelta: 2,
            skillDelta: 2,
            clientResponse:
              'Marcus agrees to move the rifle to his brother’s gun safe tonight and buy a medication lockbox on the way home. Devon saves the SPI on his phone lock-screen and likes having the low-shame "yellow" code word with his parents so he doesn’t have to give a dramatic speech when urges climb.',
            supervisorNote:
              'Gold-standard outpatient risk execution: personalized hierarchical SPI, genuine CALM verification covering both high-lethality firearms/meds and NSSI sharps without punitive surveillance, rapid 48-hour follow-up, and DBT’s 24-hour/skills-before-crisis contingency rule preventing inadvertent reinforcement of NSSI.'
          },
          {
            id: 's4-opt3',
            approachTag: 'Parent-Policed Surveillance & Unverified Firearm Safety',
            therapistAction:
              'Write the Safety Plan solely with Marcus and Elena, accept Dad’s assurance that the "unloaded" rifle is fine in the closet, instruct parents to search Devon’s backpack and bedroom every evening, and tell Devon to call 911 if any sad thought crosses his mind.',
            quality: 'pitfall',
            allianceDelta: -2,
            skillDelta: 0,
            clientResponse:
              'Devon shuts down completely and privately decides he will never mention urges to his parents or to you again, while an unsecured firearm remains in the home.',
            supervisorNote:
              'Compounds severe safety and relational pitfalls: leaving an "unloaded" household firearm unsecured violates CALM standard of care, a parent-only surveillance plan drives teen secrecy, and conflating any sad thought with 911 violates Pathologizing the Normal.'
          }
        ]
      }
    ],
    expertSynthesis: {
      formulation:
        'Devon exemplifies the biosocial transaction in adolescence: high baseline emotional sensitivity colliding with acute peer rejection (group-chat exclusion) on depleted physiological reserves (sleep debt, skipped meal), driving rapid shame/arousal spikes negatively reinforced by superficial NSSI. Polarized family contingencies—Father’s authoritarian surveillance (Authoritarian Control) and Mother’s school-avoidance rescue (Excessive Leniency)—unintentionally amplify shame, secrecy, and functional impairment.',
      keyMechanisms: [
        'Level 5 contextual validation + Level 6 radical genuineness disarm adolescent guardedness and caregiver defensiveness without validating ineffective urges.',
        'Micro-level Behavioral Chain Analysis exposes immediate negative reinforcement ("instant quiet") and guides Solution Analysis to the earliest modifiable link (physiological TIPP + stimulus control prior to 90/100 peak).',
        'Walking the Middle Path synthesizes caregiver terror and warmth into non-shaming privacy, maintained school routine, and positive reinforcement of skill use.',
        'Collaborative LRAMP/SPI + CALM lethal means safety + skills-before-crisis coaching (24-hour rule) actively reduce lethality while preventing iatrogenic hospitalization or reinforcement of NSSI.'
      ],
      pitfallsAvoided: [
        'Reflexive ER referral or coerced no-harm contracts that punish honest disclosure and drive concealment.',
        'Premature cognitive reframing ("maybe they just forgot") that invalidates real peer hurt during autonomic flooding.',
        'Siding with one caregiver pole instead of validating both fears and synthesizing a Middle Path.',
        'Leaving an "unloaded" household firearm unsecured or delivering extended soothing phone calls *after* cutting.'
      ],
      developmentalTakeaway:
        'Effective adolescent DBT (DBT-A) treats the teen as a capable collaborator while actively coaching caregivers out of polarized panic—protecting dignity and autonomy alongside concrete, verified environmental safety.'
    }
  }
};
