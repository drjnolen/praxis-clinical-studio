import type { ClinicalTrack } from '../../types/curriculum';

export const ifsTrack: ClinicalTrack = {
  id: 'ifs',
  title: 'Internal Family Systems (IFS)',
  shortTitle: 'IFS Parts Work',
  subtitle: 'Protectors, polarizations, Self-leadership & developmental adaptation',
  category: 'Core Modality',
  accent: 'plum',
  iconName: 'Layers',
  description:
    'Master doctoral-level Internal Family Systems across children, adolescents, and young adults. Move past surface-level parts metaphors into precise unblending assays, Self-like part detection, protector permission and backlash prevention, polarization resolution, caregiver cross-system alignment, and an empirically transparent synthesis with DBT, ACT, EMDR, and phase-oriented trauma care.',
  expertOutcome:
    'Execute safe, age-tailored protector work and polarization mediation without triggering iatrogenic backlash, accurately distinguish genuine Self-energy from subtle Self-like managers, integrate IFS transparently alongside first-line youth protocols, and recognize structural dissociation or psychotic contraindications requiring modified or phase-oriented care.',
  lessons: [
    {
      id: 'ifs-1',
      trackId: 'ifs',
      unitNumber: 1,
      title: 'Multiplicity, Protectors & Self-Energy Beyond Stereotypes',
      subtitle: 'Adaptive protector ecologies, subtle Self-like parts, and verifying the 8 Cs',
      estimatedMinutes: 14,
      xpReward: 150,
      ageBands: ['child', 'adolescent', 'young_adult'],
      masteryLevel: 'Foundational Depth',
      exercises: [
        {
          id: 'ifs-1-ex-1',
          type: 'concept',
          title: 'Non-Pathologizing Multiplicity & The Protective Ecology',
          eyebrow: 'Systemic Architecture',
          coreMechanism:
            'Derived from structural and strategic family systems theory (Minuchin, Bowen, Satir) applied intrapsychically, IFS posits that the mind is naturally multiple rather than monolithic. Psychopathology reflects extreme, rigidified roles forced upon parts by trauma, attachment disruption, or chronic invalidation—not inherently defective structures. Proactive Managers maintain preemptive control (perfectionism, intellectualizing, hyper-vigilance, people-pleasing) to keep wounded Exiles (parts holding core terror, shame, or unlovability) out of consciousness. When an Exile breaks through despite Managerial effort, reactive Firefighters deploy emergency measures (NSSI, substance binges, dissociation, rage, compulsive scrolling) to extinguish overwhelming affect immediately. Beneath these protective layers resides Self—an innate, non-part state of leadership marked by the 8 Cs (Curiosity, Compassion, Calm, Clarity, Courage, Connectedness, Confidence, Creativity).',
          clinicalBullets: [
            'Protective intent is distinct from behavioral endorsement: honoring a Firefighter’s emergency function lowers defensive secrecy without colluding with self-harm or avoidance.',
            'Watch for Self-like parts: hyper-intellectualizing, therapist-pleasing, spiritual-bypassing, or premature-forgiveness Managers frequently impersonate Self-energy while harboring a covert agenda to fix, silence, or rush a target part.',
            'Genuine Self-energy is felt somatically as spacious, unhurried, and agenda-free curiosity—not polished psychological insight or dutiful warmth.',
            'Pathologizing a protector as "resistance" or "self-sabotage" reinforces intrapsychic polarization and drives the protective system into tighter vigilance.'
          ],
          developmental: {
            child:
              'Ages 6–11: Frame the mind as an inner team or crew with different jobs ("Your Worry Alarm tries to warn you early, and your Lava Shield jumps in fast when feelings get too big—and you also have a Wise Captain inside who can listen to both").',
            adolescent:
              'Ages 12–17: Normalize competing internal drives without infantilizing jargon ("Most people have an inner coach pushing for perfection and an emergency-brake side that numbs out when the pressure gets brutal—neither means you’re broken or have split personalities").',
            young_adult:
              'Ages 18–26: Differentiate high-functioning intellectual mastery from authentic Self-leadership ("Your analytical part has gotten you through college and therapy—let’s notice the difference between analyzing your anxiety from the neck up versus actually meeting it with curiosity").'
          },
          evidenceCitation:
            'Schwartz, R. C., & Sweezy, M. (2020). Internal Family Systems Therapy (2nd ed.). Guilford Press; Anderson, F. G., Sweezy, M., & Schwartz, R. C. (2017). Internal Family Systems Skills Training Manual.',
          clinicalPearl:
            'If a client’s "compassion" carries even a subtle wish for the target part to calm down, soften, or disappear, you are speaking with a Self-like Manager—not Self.'
        },
        {
          id: 'ifs-1-ex-2',
          type: 'differential',
          ageBand: 'young_adult',
          vignetteTitle: 'Polished Forgiveness in the Therapy Room',
          presentation:
            'Liam, 23, a clinical psychology master’s student with a history of unpredictable parental criticism, is exploring a harsh internal critic that attacks him after every seminar presentation. When you ask how he feels toward this critic, he smiles serenely within two seconds: "Oh, I honestly have total compassion for it! From an attachment lens, I completely understand why it formed when my dad was explosive. I just want to wrap it in unconditional love so it finally realizes it can relax and stop torturing me." His breathing remains shallow and high in his chest, and he glances intently at you for approval.',
          keySignals: [
            'Instantaneous, rehearsed cognitive empathy with zero somatic pause',
            'Covert outcome agenda ("so it finally realizes it can relax and stop torturing me")',
            'Shallow upper-chest breathing mismatched with claims of serene compassion',
            'Subtle gaze-checking for therapist approval (compliance cadence)'
          ],
          prompt:
            'What is the most accurate IFS structural formulation of Liam’s current state?',
          options: [
            {
              id: 'opt-1',
              label: 'A Self-like Manager (therapist-pleasing / hyper-intellectualizing fixer) impersonating Self-energy',
              sublabel: 'Agenda-driven warmth masking subtle impatience',
              isCorrect: true,
              rationale:
                'Classic Self-like blending. The speed of the reply, attachment-theory framing, shallow somatic state, and explicit wish to get the critic to "relax and stop torturing me" betray a skilled Caretaker/Intellectual Manager trying to be a "good client" and neutralize discomfort rather than genuinely unhurried Self-curiosity.'
            },
            {
              id: 'opt-2',
              label: 'Genuine Self-energy (Compassion and Clarity) ready for immediate exile witnessing',
              sublabel: 'High psychological mindedness accelerating unblending',
              isCorrect: false,
              rationale:
                'High psychological literacy frequently masquerades as Self-leadership in young adults and clinician-clients. Proceeding toward an exile while a Self-like fixer is in the driver’s seat leaves the critic feeling managed rather than understood, triggering skepticism or sudden emotional shutdown.'
            },
            {
              id: 'opt-3',
              label: 'A dissociative Firefighter detaching Liam from acute shame',
              sublabel: 'Emergency numbing response to exile flooding',
              isCorrect: false,
              rationale:
                'While distancing is present, this strategy is proactive, socially polished, and cognitively organized—hallmarks of an anticipatory Manager rather than an emergency, dysregulated Firefighter response.'
            },
            {
              id: 'opt-4',
              label: 'Adaptive cognitive defusion indicating the inner critic has already unburdened',
              sublabel: 'Spontaneous resolution of the protective role',
              isCorrect: false,
              rationale:
                'Insight about *why* a protector formed rarely resolves its perceived protective mandate. Treating cognitive explanation as unburdening leaves the underlying fear completely unaddressed.'
            }
          ],
          takeaway:
            'Test apparent "compassion" for hidden agendas and somatic spaciousness; sophisticated young adults frequently deploy polished Self-like Managers that try to heal parts out of existence.',
          reviewPrompt:
            'What are the key clinical markers that distinguish a Self-like Manager from genuine Self-energy?',
          reviewAnswer:
            'A Self-like Manager carries a subtle agenda to fix, quiet, or change the target part, often relies on rapid intellectualized insight or therapist-pleasing warmth, and lacks unhurried somatic openness.'
        },
        {
          id: 'ifs-1-ex-3',
          type: 'match',
          ageBand: 'adolescent',
          title: 'Mapping the Protective Ecology & Self-Energy',
          instruction:
            'Match each clinical presentation in a 16-year-old client to its precise IFS structural role.',
          pairs: [
            {
              id: 'm1',
              cue: 'Rehearsing hallway conversations, color-coding planners at midnight, and scanning peers’ faces for micro-rejections',
              target: 'Proactive Manager preventing exile activation'
            },
            {
              id: 'm2',
              cue: 'Acute forearm scratching, 4-hour late-night doomscrolling, or sudden cannabis bingeing immediately after social humiliation',
              target: 'Reactive Firefighter extinguishing sudden exile flooding'
            },
            {
              id: 'm3',
              cue: '"I feel so bad for my anxious side—I really just want to hug it and make it stop ruining my sleep"',
              target: 'Self-like Fixer/Caretaker Part (agenda-driven empathy)'
            },
            {
              id: 'm4',
              cue: 'Unhurried breathing, open curiosity, and genuine willingness to listen even if the protector keeps its job for now',
              target: 'Authentic Self-Energy (8 Cs: Calm, Curiosity, Compassion)'
            }
          ],
          rationale:
            'Accurate structural differentiation prevents a common clinical error: treating proactive Managers, emergency Firefighters, and polished Self-like parts with identical interventions. Each occupies a distinct temporal and relational niche around the underlying exile.',
          reviewPrompt:
            'How do Managers and Firefighters differ functionally in the IFS protective ecology?',
          reviewAnswer:
            'Managers act proactively to prevent Exiles from being triggered (control, perfectionism, vigilance), whereas Firefighters act reactively as emergency responders to extinguish affect once an Exile breaks through.'
        },
        {
          id: 'ifs-1-ex-4',
          type: 'dialogue',
          ageBand: 'young_adult',
          clientLabel: 'Maya, 22 — Pre-med senior with nocturnal panic episodes',
          sessionContext:
            'Maya has spent the first 15 minutes explaining her nocturnal panic using neurobiology and polyvagal terminology, speaking briskly while gripping her mug with white knuckles.',
          clientQuote:
            '"Objectively, my amygdala is just misfiring from sympathetic over-conditioning. I literally know my panic part is only trying to protect me, so why isn’t knowing that making it stop?"',
          prompt:
            'Choose the response that respectfully unblends Maya’s hyper-analytical Manager without shaming it or bypassing into the panic.',
          options: [
            {
              id: 'd1',
              label:
                '"That smart, analytical side of you works overtime to make sense of terrifying nights—and it makes total sense why it wants a clean neurobiological fix. Would that analytical part be open to stepping back just a few inches—not disappearing—so we could get curious *with* the panic directly rather than studying it from the outside?"',
              sublabel: 'Appreciate the analytical Manager and invite collaborative space',
              isCorrect: true,
              rationale:
                'Explicitly validates the analytical Manager’s protective value (lowering defensiveness), avoids fighting her intellect, and gently invites unblending so she can shift from thinking *about* the panic to relating *to* it from Self.'
            },
            {
              id: 'd2',
              label:
                '"Your neurobiology is spot-on, and because it’s a bottom-up amygdala loop, let’s practice physiological sighs right now so your cortex can override the panic tonight."',
              sublabel: 'Validate neuroscience and prescribe top-down regulation',
              isCorrect: false,
              rationale:
                'Although physiologically sound, jumping straight to symptom override aligns with her analytical Manager’s agenda to control/eliminate the panic rather than discovering what the panic part is guarding.'
            },
            {
              id: 'd3',
              label:
                '"Notice how you’re intellectualizing right now to avoid actually feeling your emotions—if you keep staying in your head, we won’t be able to get anywhere."',
              sublabel: 'Confront intellectualization as therapeutic resistance',
              isCorrect: false,
              rationale:
                'Pathologizing an analytical protector as "avoidance" activates shame and causes the Manager to fortify further—often triggering a therapist-client power struggle.'
            },
            {
              id: 'd4',
              label:
                '"Let’s put the science aside—close your eyes and ask that panic part what childhood memory it’s stuck in right now."',
              sublabel: 'Direct leap to exile memory excavation',
              isCorrect: false,
              rationale:
                'Dismisses the analytical Manager without permission ("put the science aside") and dives prematurely toward exile material, risking protector backlash or sudden cognitive blanking.'
            }
          ],
          takeaway:
            'Never wrestle an intellectualizing Manager off the stage. Respect its competence, appreciate its protective effort, and request permission for it to soften back just enough for experiential contact.',
          reviewPrompt:
            'Why does confronting intellectualization as "resistance" misfire in IFS?',
          reviewAnswer:
            'Because the intellectualizing part is a protective Manager; shaming or opposing it escalates defensiveness, whereas appreciating its protective role invites voluntary unblending.'
        },
        {
          id: 'ifs-1-ex-5',
          type: 'spotter',
          ageBand: 'adolescent',
          title: 'Spotting the Premature-Forgiveness Self-Like Trap',
          context:
            'Session 4 with Devon, 15, who experiences explosive anger ("The Guard Dog") whenever his divorced parents break visitation promises. Devon suddenly shifts from fists clenched to quiet compliance.',
          instruction:
            'Identify the single segment where the clinician commits a subtle micro-process error by mistaking a Self-like Manager for genuine Self-energy.',
          segments: [
            {
              id: 's1',
              speaker: 'Client',
              text: 'Honestly, when my dad canceled again on Friday, that Guard Dog part wanted to punch a hole straight through my bedroom wall.',
              isError: false,
              explanation:
                'Devon is accurately naming an intense protective impulse without immediately acting on it.'
            },
            {
              id: 's2',
              speaker: 'Therapist',
              text: 'That Guard Dog showed up fast and loud right after your dad canceled. When you notice it right now, how do you feel toward it?',
              isError: false,
              explanation:
                'Solid execution of the unblending check ("How do you feel toward it?") without judging the anger.'
            },
            {
              id: 's3',
              speaker: 'Client',
              text: '(drops eyes, voice flattens) Actually, I shouldn’t be mad. My dad is super stressed with work and he’s doing his best. I forgive him, so I just need to calm down and stop being dramatic.',
              isError: false,
              explanation:
                'Devon has abruptly blended with a Peacekeeper / Premature-Forgiveness Manager that shames his own anger ("stop being dramatic") to preserve attachment safety.'
            },
            {
              id: 's4',
              speaker: 'Therapist',
              text: 'Wow, Devon, that is incredible Compassion and Clarity coming from your Self. Hold onto that forgiveness for your dad, and let’s tell the Guard Dog it can stand down now because you’re safe.',
              isError: true,
              explanation:
                'Iatrogenic error: The clinician mistakes a collapsed, appeasing Self-like Manager ("I shouldn’t be mad... stop being dramatic") for authentic Self-energy and recruits it to silence the angry protector—reinforcing emotional invalidation.'
            }
          ],
          correction:
            'Notice the abrupt somatic collapse and self-criticism ("stop being dramatic") and name the new part gently: "Whoa, hold on—notice how fast another part just jumped in to say you shouldn’t be mad and should forgive him right away. That part really wants to keep the peace and not make waves. Could we appreciate how hard that peacekeeper works, and ask if it’s willing to give us a little space so the Guard Dog doesn’t feel silenced?"',
          reviewPrompt:
            'What somatic and verbal clues betray a Premature-Forgiveness Self-like part in an adolescent?',
          reviewAnswer:
            'Sudden affective flattening, averted gaze, moralizing "shoulds" ("I shouldn’t be mad"), self-dismissal ("stop being dramatic"), and urgency to silence angry protectors.'
        },
        {
          id: 'ifs-1-ex-6',
          type: 'sequence',
          ageBand: 'young_adult',
          title: 'Verifying Genuine Self-Energy vs. Blended Helper Parts',
          scenario:
            'A 20-year-old client says, "I feel really empathetic toward my anxious perfectionist part—I just want to soothe it." You suspect a Caretaker/Fixer Manager may be subtly blended.',
          instruction:
            'Order the four clinical micro-steps to verify authentic Self-energy before proceeding deeper.',
          orderedSteps: [
            {
              id: 'step-1',
              text: 'Track somatic and vocal congruence alongside the client’s words (unhurried, spacious openness vs. tightened shoulders, urgency, or dutiful tone).',
              hint: 'Self-energy shows up somatically before cognitively.'
            },
            {
              id: 'step-2',
              text: 'Run an agenda check: "Does the part of you feeling empathy right now have any hope or push for the perfectionist to calm down, soften, or change?"',
              hint: 'Distinguish agenda-free curiosity from outcome-driven fixing.'
            },
            {
              id: 'step-3',
              text: 'If an agenda or tension surfaces, explicitly identify and appreciate that Fixer/Caretaker as its own protective Manager trying to restore relief.',
              hint: 'Never shame the Self-like part for wanting peace.'
            },
            {
              id: 'step-4',
              text: 'Invite the Fixer Manager to step back slightly ("just to see what happens when nobody is trying to fix anything"), then re-check how the client feels toward the perfectionist.',
              hint: 'Re-test the relational field after unblending.'
            }
          ],
          rationale:
            'Skipping the agenda check allows a covert Manager to run the session in Self’s clothing. Explicitly appreciative unblending of Self-like parts builds trust across the entire protective system and produces an unmistakable somatic shift into genuine Curiosity and Calm.',
          reviewPrompt:
            'What single question reliably exposes a covert Self-like Fixer Manager?',
          reviewAnswer:
            '"Does the part of you feeling empathy right now want this target part to change, calm down, or go away?"'
        }
      ]
    },
    {
      id: 'ifs-2',
      trackId: 'ifs',
      unitNumber: 2,
      title: 'The 6 Fs & Working Safely with Protectors',
      subtitle: 'Unblending assays, protector permission, direct access, and resolving polarizations',
      estimatedMinutes: 16,
      xpReward: 175,
      ageBands: ['adolescent', 'young_adult'],
      masteryLevel: 'Core Execution',
      exercises: [
        {
          id: 'ifs-2-ex-1',
          type: 'concept',
          title: 'The 6 Fs Protocol, Backlash Prevention & Direct Access',
          eyebrow: 'Core Clinical Execution',
          coreMechanism:
            'The 6 Fs (Find, Focus, Flesh out, Feel toward, beFriend, Fears) structure safe protector work—not as a rigid checklist, but as a continuous feedback loop verifying Self-leadership. The 4th F ("How do you feel toward this part right now?") functions as a clinical diagnostic assay: only when the answer reflects one of the 8 Cs (curiosity, calm, openness, compassion without agenda) is Self sufficiently present to befriend the protector and explore its fears ("What are you afraid would happen if you stopped doing this job?"). Attempting to bypass a reluctant protector to reach an Exile violates systemic consent and triggers protector backlash—manifesting as post-session NSSI spikes, emotional numbing, sudden rage, somatic pain, or abrupt therapy dropout. When a client is too blended, exhausted, guarded, or young to access Self-energy internally (In-Sight), the clinician shifts to Direct Access—speaking directly from Therapist-Self to the client’s blended protector (explicitly or implicitly) until sufficient safety allows unblending.',
          clinicalBullets: [
            'Never proceed to beFriend or Fears while a polarized protector (disgust, anger, fear, impatience) is answering the "Feel toward" question—unblend the reacting part first.',
            'Protector permission is non-negotiable: an explicit "no" from a protector is a clinical success (it trusts you enough to be honest), never a hurdle to talk around.',
            'Internal polarizations (e.g., ruthless Perfectionist Manager vs. 4 AM Gaming/Numbing Firefighter) represent two protectors fighting symmetric wars to protect the exact same underlying Exile from opposite directions.',
            'Implicit Direct Access lets you speak directly to a fierce, skeptical protector in plain language without ever using IFS terminology—essential for guarded adolescents.'
          ],
          developmental: {
            child:
              'Ages 6–11: Use externalized 6 Fs ("Where does the Worry Bug sit? What does it look like? What is it scared will happen if it takes a nap?") and rely heavily on warm, playful Therapist-Self Direct Access when children are fully blended.',
            adolescent:
              'Ages 12–17: Treat protector consent as sacred proof of autonomy ("If the guard-up side of you says we don’t go near that memory today, I back it 100%—we don’t force doors open in here").',
            young_adult:
              'Ages 18–26: Explicitly map symmetric polarizations (e.g., hyper-independent achiever vs. burnout/avoidance firefighter) so clients see how shaming the firefighter actually intensifies the manager-firefighter tug-of-war.'
          },
          evidenceCitation:
            'Schwartz, R. C., & Sweezy, M. (2020). Internal Family Systems Therapy (2nd ed.); Anderson, F. G. (2021). Transcending Trauma: Healing Complex PTSD with Internal Family Systems. PESI Publishing.',
          clinicalPearl:
            'A protector’s "no" is never an obstacle to treatment—honoring that "no" IS the corrective relational experience that eventually makes safe exile work possible.'
        },
        {
          id: 'ifs-2-ex-2',
          type: 'sequence',
          ageBand: 'adolescent',
          title: 'Sequencing the 6 Fs Without Skipping the Unblending Assay',
          scenario:
            'Chloe, 16, reports a tight, critical knot in her chest right before giving an AP English presentation, accompanied by racing thoughts that she will humiliate herself.',
          instruction:
            'Place the 6 Fs micro-interventions in the exact clinical sequence that protects against blended interviewing.',
          orderedSteps: [
            {
              id: 'f-1',
              text: 'Find: Locate the protector somatically or experientially ("Where in or around your body do you notice that critical tension right now?").',
              hint: 'Anchor attention in present-moment experience.'
            },
            {
              id: 'f-2',
              text: 'Focus: Invite Chloe to turn gentle inward attention toward the tightness in her chest rather than rehearsing the speech narrative.',
              hint: 'Shift from talking about the problem to attending to the part.'
            },
            {
              id: 'f-3',
              text: 'Flesh out: Gather sensory, postural, or tonal details ("What do you notice about it—weight, shape, age, or how it’s bracing right now?").',
              hint: 'Deepen experiential differentiation without over-interrogating.'
            },
            {
              id: 'f-4',
              text: 'Feel toward: Ask "How do you feel toward this tight part right now?"—verifying genuine curiosity/calm and unblending any frustrated parts before proceeding.',
              hint: 'The critical diagnostic checkpoint for Self-energy.'
            },
            {
              id: 'f-5',
              text: 'beFriend & Fears: From genuine curiosity, extend appreciation and ask "What is this part afraid would happen to you if it didn’t stay on high alert before class?"',
              hint: 'Uncover the protective mandate once Self is in the seat.'
            }
          ],
          rationale:
            'Jumping straight from locating a sensation to asking about its fears skips the crucial 4th F ("Feel toward"). Without verifying Self-energy first, a frustrated or terrified part ends up interrogating the target protector, which stalls trust and escalates rigidity.',
          reviewPrompt:
            'Why is "Feel toward" (the 4th F) the clinical linchpin of the 6 Fs protocol?',
          reviewAnswer:
            'It serves as a real-time assay of whether genuine Self-energy or another reactive/polarized protector is currently relating to the target part.'
        },
        {
          id: 'ifs-2-ex-3',
          type: 'dialogue',
          ageBand: 'young_adult',
          clientLabel: 'Marcus, 21 — College junior caught in perfectionism vs. 4 AM gaming',
          sessionContext:
            'You are guiding Marcus through the 6 Fs with his "4 AM Gaming Part" (a Firefighter that takes over after overwhelming study evenings). You have just asked the 4th F: "How do you feel toward this gaming part right now?"',
          clientQuote:
            '"Honestly? I’m disgusted with it. It’s wrecking my GPA, ruining my sleep, and making me look completely pathetic. I just want to crush it."',
          prompt:
            'How do you respond to this failed "Feel toward" check without invalidating Marcus’s real academic stakes?',
          options: [
            {
              id: 'm-opt-1',
              label:
                '"It makes total sense that another part of you is furious and disgusted watching your GPA take a hit. Let’s pause on the gaming part for a second—could we acknowledge how hard that disgusted part is trying to save your future, and ask if it would be willing to step back just a little so we can find out what the gaming part is actually protecting you from, without excusing the 4 AM nights?"',
              sublabel: 'Pivot cleanly to unblend the disgusted Manager',
              isCorrect: true,
              rationale:
                'Follows the cardinal IFS rule: when a reacting protector answers the 4th F, turn toward THAT protector with respect, validate its legitimate concern (GPA/future), and request permission for it to soften back before interviewing the Firefighter.'
            },
            {
              id: 'm-opt-2',
              label:
                '"Try to soften that disgust and remember the gaming part is really just trying to help you cope—can you send it a little compassion right now?"',
              sublabel: 'Coach him to feel compassion while blended',
              isCorrect: false,
              rationale:
                'Urging a disgusted Manager to "send compassion" to its rival feels invalidating and coercive; it either triggers argument or forces fake, Self-like compliance.'
            },
            {
              id: 'm-opt-3',
              label:
                '"Even though you’re disgusted with it, go ahead and ask the gaming part what it’s afraid would happen if it let you go to bed at midnight."',
              sublabel: 'Continue to Fears despite blended hostility',
              isCorrect: false,
              rationale:
                'Allowing a hostile Manager to interrogate a Firefighter causes the Firefighter to shut down, lie, or escalate secrecy and rebound bingeing after session.'
            },
            {
              id: 'm-opt-4',
              label:
                '"That disgust is actually useful motivation—let’s design a strict stimulus-control plan right now to lock your console in a friend’s dorm for two weeks."',
              sublabel: 'Ally with the Manager for immediate behavioral restriction',
              isCorrect: false,
              rationale:
                'Allying solely with the punitive Manager to suppress a Firefighter without addressing what triggers the 4 AM numbing typically induces symptom substitution (e.g., scrolling, alcohol, or rebound gaming).'
            }
          ],
          takeaway:
            'When the 4th F reveals disgust, fear, or impatience, STOP interviewing the original target. Turn directly toward the reacting protector, honor its concern, and invite it to step back.',
          reviewPrompt:
            'What must a clinician do immediately when a client responds with anger or disgust to "How do you feel toward this part?"',
          reviewAnswer:
            'Pause work with the original target part, identify the anger/disgust as a separate polarized protector, validate its concern, and ask it to soften back before resuming.'
        },
        {
          id: 'ifs-2-ex-4',
          type: 'differential',
          ageBand: 'adolescent',
          vignetteTitle: 'Hoodie Up and Hostile to "Parts Talk"',
          presentation:
            'Jordan, 14, was brought in by his parents after repeated school suspensions for walking out of class. He sits sideways with his hoodie pulled tight, jaw clenched. When you gently invite him to "notice the part of you that feels frustrated being here today," he glares and snaps: "I’m not doing that weird ‘notice a part’ crap. It’s stupid, I’m fine, and you’re only pretending to care because my mom pays you."',
          keySignals: [
            'Complete blending with a fiercely guarded, autonomy-protecting part',
            'Zero current availability of internal Self-energy for In-Sight work',
            'Explicit rejection of explicit IFS/internal-focusing language',
            'High relational vigilance expecting adult manipulation or coercion'
          ],
          prompt:
            'Which IFS clinical stance is indicated right now?',
          options: [
            {
              id: 'da-1',
              label: 'Implicit Direct Access from Therapist-Self',
              sublabel: 'Speak directly, candidly, and respectfully to the guarded protector without parts jargon',
              isCorrect: true,
              rationale:
                'When a teen is fully blended and allergic to internal focusing, Implicit Direct Access is the gold-standard move: drop all parts jargon, stay grounded in Therapist-Self (calm, unoffended, candid), and speak directly to the guarded protector’s reality ("Fair enough—ditching the weird therapy phrasing right now. Honestly, if adults kept dragging me into rooms to fix me, I’d have my guard all the way up too").'
            },
            {
              id: 'da-2',
              label: 'Persist with Somatic 6 Fs Grounding',
              sublabel: 'Redirect him to locate the frustration in his jaw or shoulders',
              isCorrect: false,
              rationale:
                'Repeating an intervention the protector just rejected signals that the therapist is following a manual rather than listening—cementing mistrust and power struggle.'
            },
            {
              id: 'da-3',
              label: 'Psychodynamic Transference Interpretation',
              sublabel: 'Point out that he is projecting resentment toward his mother onto you',
              isCorrect: false,
              rationale:
                'Premature transference interpretation feels condescending and dismissive to an already vigilant 14-year-old, escalating defensiveness.'
            },
            {
              id: 'da-4',
              label: 'Abandon IFS Formulation and Assign CBT Worksheets',
              sublabel: 'Switch to structured psychoeducation until rapport improves',
              isCorrect: false,
              rationale:
                'Handing worksheets to a fiercely guarded adolescent reinforces his belief that therapy is school-like compliance training. IFS remains clinically active through Therapist-Self Direct Access even when zero IFS vocabulary is spoken.'
            }
          ],
          takeaway:
            'Direct Access does not require saying the word "part." When a client has no access to Self, Therapist-Self relates directly to the blended protector with calm, unoffended transparency.',
          reviewPrompt:
            'When is Implicit Direct Access preferred over In-Sight (internal 6 Fs) work?',
          reviewAnswer:
            'When a client is heavily blended, guarded, exhausted, young, or aversive to parts jargon—allowing Therapist-Self to engage the protector directly without requiring internal imagery.'
        },
        {
          id: 'ifs-2-ex-5',
          type: 'spotter',
          ageBand: 'young_adult',
          title: 'Iatrogenic Protector Bypass & Backlash Risk',
          context:
            'Session 7 with Elena, 24, who has complex developmental trauma. Her hyper-vigilant "Gatekeeper" Manager has agreed to talk about what it guards, and a young terrified Exile is felt nearby.',
          instruction:
            'Spot the exact therapist turn that violates protector consent and creates high risk for post-session decompensation/backlash.',
          segments: [
            {
              id: 'sp-1',
              speaker: 'Client',
              text: 'The Gatekeeper is standing right in front of that little girl with its arms crossed. It’s saying, "Absolutely not—if we go near her, Elena will completely fall apart and won’t be able to function at work tomorrow."',
              isError: false,
              explanation:
                'The protector is clearly communicating a specific, reality-based protective fear.'
            },
            {
              id: 'sp-2',
              speaker: 'Therapist',
              text: 'Tell the Gatekeeper I hear how serious it is about keeping you functional at work—it has carried that responsibility for a long time.',
              isError: false,
              explanation:
                'Accurate validation of the Gatekeeper’s protective mission.'
            },
            {
              id: 'sp-3',
              speaker: 'Client',
              text: 'It likes hearing that, and it softens like two percent... but it’s still saying no. It says last time we cried like that in old therapy, she couldn’t sleep for four days.',
              isError: false,
              explanation:
                'Crucial clinical history: the protector has empirical evidence from prior un-titrated therapy justifying its boundary.'
            },
            {
              id: 'sp-4',
              speaker: 'Therapist',
              text: 'Let the Gatekeeper know I’m right here and I promise I won’t let you fall apart—let’s just take a quick two-minute peek past it at the little girl so she knows she’s not alone.',
              isError: true,
              explanation:
                'Classic protector bypass! Making unilateral assurances the therapist cannot guarantee and pushing past an explicit "no" repeats boundary violation, almost reliably triggering severe post-session backlash (insomnia, dissociation, shutdown, or abrupt termination).'
            }
          ],
          correction:
            'Honor the "no" completely: "Thank the Gatekeeper for telling us about that four-day insomnia—no wonder it’s saying no! Let it know we are 100% honoring its boundary today and NOT going past it. Instead, stay right with the Gatekeeper and ask what it would need to see from you—and from me—over the next few weeks to know we won’t repeat what happened in old therapy."',
          reviewPrompt:
            'Why does overriding a hesitant protector with reassuring promises ("just a quick peek, I won’t let you fall apart") cause backlash?',
          reviewAnswer:
            'It violates systemic consent, proves to the protector that the therapist cannot be trusted to respect limits, and forces the protective system to retaliate post-session with shutdown, flooding, or avoidance to re-establish safety.'
        },
        {
          id: 'ifs-2-ex-6',
          type: 'match',
          ageBand: 'young_adult',
          title: 'Resolving Internal Polarizations',
          instruction:
            'Match each polarization intervention to its underlying therapeutic mechanism of action.',
          pairs: [
            {
              id: 'p1',
              cue: 'Mapping both poles visually on paper (e.g., Relentless Achiever vs. Numbing Firefighter)',
              target: 'Breaks "good part vs. bad part" moralizing and externalizes symmetric escalation'
            },
            {
              id: 'p2',
              cue: 'Asking each polarized protector what catastrophe it fears if the opposing pole wins',
              target: 'Reveals the shared underlying Exile both protectors defend from opposite sides'
            },
            {
              id: 'p3',
              cue: 'Moderating a slow, Self-led negotiation where each pole hears the other’s exhaustion',
              target: 'Transforms hostile tug-of-war into mutual recognition and gradual role softening'
            },
            {
              id: 'p4',
              cue: 'Validating a Firefighter’s emergency timing while collaboratively building safer crisis tools',
              target: 'Reduces defensive secrecy so the Firefighter permits safer distress tolerance'
            }
          ],
          rationale:
            'Polarizations intensify whenever the therapist—or client—takes sides. Helping both poles see that they share the same protective devotion to the client’s survival shifts an internal civil war into collaborative relief.',
          reviewPrompt:
            'What structural insight typically unlocks a stubborn internal polarization between a Manager and a Firefighter?',
          reviewAnswer:
            'Both polarized protectors are usually terrified of the exact same Exile—fighting from opposite extremes because neither trusts the other (or Self) to keep the system safe.'
        }
      ]
    },
    {
      id: 'ifs-3',
      trackId: 'ifs',
      unitNumber: 3,
      title: 'Developmental Adaptation for Kids, Teens & Young Adults',
      subtitle: 'Concrete externalization, teen de-jargoning, YA legacy burdens & caregiver parts',
      estimatedMinutes: 15,
      xpReward: 175,
      ageBands: ['child', 'adolescent', 'young_adult'],
      masteryLevel: 'Developmental Nuance',
      exercises: [
        {
          id: 'ifs-3-ex-1',
          type: 'concept',
          title: 'Translating IFS Across Developmental Windows (Ages 6–26)',
          eyebrow: 'Developmental Calibration',
          coreMechanism:
            'Self-energy is developmentally innate—even a 7-year-old accesses vivid curiosity, playfulness, and compassion when unblended—but metacognitive capacity for closed-eye somatic meditation shifts markedly from middle childhood through emerging adulthood. Effective pediatric and transitional-age IFS adapts the *medium* of externalization without diluting the systemic mechanism. Children (6–11) need tactile, concrete representation (clay, drawings, sandtray, gaming avatars) and caregiver integration so parents stop inadvertently shaming protectors at home. Adolescents (12–17) require autonomy-centered, anti-cringe language that explicitly rules out DID confusion and respects developmental loyalty to peers and self-determination. Young adults (18–26) frequently confront identity differentiation and intergenerational Legacy Burdens—inherited beliefs and survival terror transmitted through family history and cultural sacrifice—requiring reverence for ancestral gifts while releasing carried burdens.',
          clinicalBullets: [
            'Ages 6–11: Externalize parts through tangible artifacts (drawings, LEGO crews, clay, sandtray, Inside Out / video-game squad roles) rather than demanding prolonged closed-eye introspection.',
            'Ages 12–17: De-jargon aggressively—use everyday idioms ("the side of you that...", "the emergency brake", playlists/memes) and NEVER weaponize "What part of you is rolling its eyes?"',
            'Ages 18–26: Differentiate personal biographical Exiles from intergenerational Legacy Burdens (e.g., scarcity terror or perfectionism carried out of filial loyalty), allowing clients to keep Legacy Heirlooms (strength, resilience) while returning the burden.',
            'Caregiver Systems: When a child’s protector triggers a parent’s own "Failing Parent" Exile or "Control/Panic" Manager, a cross-system protector polarization ignites; briefly help the caregiver unblend within clear parent-consultation boundaries (without drifting into unauthorized individual parent therapy).'
          ],
          developmental: {
            child:
              'Ages 6–11: "Let’s build your Brain Squad out of clay—who’s the loud Alarm Guy, who’s the Shield, and who’s the Wise Captain who gets to hear what each one needs?"',
            adolescent:
              'Ages 12–17: "Forget the cheesy therapy words—we don’t even have to call them ‘parts.’ You’ve got the side pushing for a 4.0 and the side that wants to throw your laptop into a lake. Both make sense once you look at what you’re carrying."',
            young_adult:
              'Ages 18–26: "Notice how this terror of resting feels older than your 24 years—we can honor what your parents and grandparents survived to get you here, keep their courage, and check whether your nervous system still needs to carry their emergency alarm."'
          },
          evidenceCitation:
            'Krause, P. (2013). IFS with Children and Adolescents. In M. Sweezy & E. L. Ziskind (Eds.), Internal Family Systems Therapy: New Dimensions; Sinko, A. (2017) on Legacy Burdens; Schwartz & Sweezy (2020).',
          clinicalPearl:
            'In child and teen work, you are rarely treating an isolated intrapsychic system—unblending a triggered caregiver’s "Panic/Fix-It" Manager often yields faster symptom relief than ten solo child sessions.'
        },
        {
          id: 'ifs-3-ex-2',
          type: 'dialogue',
          ageBand: 'child',
          clientLabel: 'Leo, 8 — Referred for explosive classroom meltdowns during math',
          sessionContext:
            'Leo has sculpted two clay figures on the play table: a spiky red "Lava Monster" and a tiny blue "Little Leo." When you glance toward the Lava Monster, Leo shrinks in his chair and hides the red clay behind his elbow.',
          clientQuote:
            '"My teacher says I have to lock the Lava Monster in jail because he’s bad. He always ruins everything and gets me sent to the principal."',
          prompt:
            'Respond using developmentally attuned, non-shaming externalization that invites Leo’s Self-energy (curiosity) toward the Firefighter.',
          options: [
            {
              id: 'c-opt-1',
              label:
                '"Whoa, Lava Monster has been working super hard—and getting blamed a lot too! You know what I’ve noticed about Lava Monsters? Usually they only blast lava when they think Little Leo is about to feel embarrassed or super stuck. If we don’t put him in jail, can we ask him what he’s trying to protect Little Leo from right before the worksheet gets ripped?"',
              sublabel: 'Curious externalized befriending through the clay metaphor',
              isCorrect: true,
              rationale:
                'Uses Leo’s exact concrete medium (clay figures), immediately removes shame/punishment ("not putting him in jail"), frames Lava Monster’s protective intent in 8-year-old terms, and recruits Leo’s natural curiosity.'
            },
            {
              id: 'c-opt-2',
              label:
                '"That’s such a good idea—let’s build a super strong LEGO jail with calm-down breathing walls so Lava Monster can’t break out during math anymore!"',
              sublabel: 'Collaborate on containing/imprisoning the explosive part',
              isCorrect: false,
              rationale:
                'Imprisoning a protector mirrors exile and shame; in both IFS and clinical practice, "jailing" a child’s explosive protector makes it fight harder the next time humiliation strikes.'
            },
            {
              id: 'c-opt-3',
              label:
                '"Let’s put the clay down for a minute, close your eyes, take three deep breaths, and notice where inside your chest the Lava Monster lives and how you feel toward it."',
              sublabel: 'Shift to standard closed-eye adult 6 Fs',
              isCorrect: false,
              rationale:
                'Abandons Leo’s rich concrete externalization for an overly abstract, eyes-closed adult protocol that typically causes restless 8-year-olds to disengage or feel self-conscious.'
            },
            {
              id: 'c-opt-4',
              label:
                '"Remember, Leo, there isn’t really a Lava Monster—that’s just your downstairs brain flipping its lid when math gets tricky, so let’s practice using your upstairs brain."',
              sublabel: 'Correct the metaphor with neuro-psychoeducation',
              isCorrect: false,
              rationale:
                'Although Siegel’s hand-model is useful in other contexts, contradicting Leo’s metaphor right as he expresses shame invalidates his symbolic communication and pivots prematurely away from the underlying embarrassment.'
            }
          ],
          takeaway:
            'With children 6–11, stay inside the tangible externalized metaphor (clay, drawings, sandtray) and treat "bad" monster parts as overworked bodyguards protecting a smaller, embarrassed part.',
          reviewPrompt:
            'Why should clinicians avoid helping children "lock up" or "banish" an angry/monster part in play therapy?',
          reviewAnswer:
            'Banishing a protector reinforces shame and internal polarization; befriending it as an overworked bodyguard lowers defensiveness and lets the child safely address the vulnerability underneath.'
        },
        {
          id: 'ifs-3-ex-3',
          type: 'dialogue',
          ageBand: 'adolescent',
          clientLabel: 'Zoe, 16 — Social anxiety and school refusal, wary of therapy tropes',
          sessionContext:
            'In Session 2, you casually mention "a part of you that slams the brakes before walking into the cafeteria." Zoe immediately stiffens and rolls her eyes.',
          clientQuote:
            '"Ugh, please don’t do that TikTok ‘parts’ therapy thing. I don’t have DID. It’s literally just me—I’m just broken and anxious."',
          prompt:
            'How do you demystify multiplicity, protect adolescent autonomy, and avoid an iatrogenic jargon battle?',
          options: [
            {
              id: 't-opt-1',
              label:
                '"Fair call—definitely not DID, and we can toss the word ‘parts’ in the trash completely if it sounds cheesy. I only meant most humans have competing reflexes—like the side of you that genuinely wants to hang out with your friends, and the automatic emergency-brake reflex that locks up at the cafeteria door. We can call it whatever actually sounds real to you."',
              sublabel: 'De-jargon cleanly, clarify DID distinction, honor autonomy',
              isCorrect: true,
              rationale:
                'Directly dispels the DID misconception, yields control of vocabulary to the teen (high autonomy respect), removes the "broken" monolithic shame frame, and retains the exact functional multiplicity mechanism in everyday language.'
            },
            {
              id: 't-opt-2',
              label:
                '"Hold on—before we dismiss it, what part of you is rolling its eyes at me right now? Let’s get curious about that skeptical part."',
              sublabel: 'Name the eye-rolling as a skeptical protector',
              isCorrect: false,
              rationale:
                'A notorious IFS cliché that feels smug, patronizing, and weaponized to adolescents—almost guaranteed to rupture alliance.'
            },
            {
              id: 't-opt-3',
              label:
                '"Actually, IFS is totally different from DID—Richard Schwartz developed it from family systems theory showing that multiplicity is the normal state of the human mind and everyone has an undamaged Self with 8 Cs."',
              sublabel: 'Deliver corrective IFS psychoeducation',
              isCorrect: false,
              rationale:
                'Mini-lecturing a defensive 16-year-old about theory when she is already calling the modality "TikTok therapy" escalates eye-rolling and centers the clinician’s model over the teen’s lived experience.'
            },
            {
              id: 't-opt-4',
              label:
                '"Got it, no parts work at all. Let’s just track your anxious automatic thoughts on this worksheet instead."',
              sublabel: 'Abandon multiplicity framing completely for a standard worksheet',
              isCorrect: false,
              rationale:
                'Leaves her monolithic shame statement ("I’m just broken") untouched and forfeits a powerful normalizing frame simply because the clinician didn’t adapt the vocabulary.'
            }
          ],
          takeaway:
            'Hold IFS concepts firmly and IFS vocabulary loosely. Teens engage deeply with competing internal drives when clinicians drop brand jargon, clarify it is not DID, and let the teen name their own patterns.',
          reviewPrompt:
            'Why is asking an eye-rolling teenager "What part of you is rolling its eyes right now?" an iatrogenic pitfall?',
          reviewAnswer:
            'It weaponizes parts language against the teen’s legitimate boundary, feels condescending and clinical, and deepens defensive withdrawal.'
        },
        {
          id: 'ifs-3-ex-4',
          type: 'differential',
          ageBand: 'young_adult',
          vignetteTitle: 'Exhaustion Older Than Her Own Biography',
          presentation:
            'Priya, 24, a first-generation daughter of immigrants who recently secured a competitive fellowship, describes crushing dread whenever she tries to take a Sunday off. When she unblends gently from her relentless achieving Manager, it whispers: "If we slow down for one day, everything our family crossed an ocean for collapses." When you ask how old this terror feels, Priya pauses, tears forming: "Honestly, it feels way older than 24—like it lives in my grandmother’s hands and my dad’s insomnia, not just my own childhood. Letting go of it feels like betraying them."',
          keySignals: [
            'Felt sense of transgenerational weight ("older than 24")',
            'Fear rooted in family migration/survival history rather than solely individual trauma',
            'Acute loyalty bind ("letting go feels like betraying them")',
            'Coexistence of deep cultural love/pride alongside suffocating hyper-vigilance'
          ],
          prompt:
            'Which IFS conceptualization best captures what Priya is encountering?',
          options: [
            {
              id: 'lb-1',
              label: 'An Intergenerational Legacy Burden carried out of systemic loyalty',
              sublabel: 'Requires honoring ancestral survival gifts while differentiating from the carried fear',
              isCorrect: true,
              rationale:
                'Priya is explicitly describing a Legacy Burden—survival terror transmitted across generations and held out of deep familial love. Standard individual exile work misses the loyalty bind; culturally attuned IFS helps her honor and keep ancestral *Legacy Heirlooms* (grit, devotion, resilience) while respectfully releasing the chronic survival *burden*.'
            },
            {
              id: 'lb-2',
              label: 'A purely personal childhood Exile from early emotional neglect',
              sublabel: 'Standard biographical unburdening target',
              isCorrect: false,
              rationale:
                'Reducing this to personal parental neglect misses the explicit transgenerational origin and risks pathologizing loving, high-sacrifice immigrant family bonds.'
            },
            {
              id: 'lb-3',
              label: 'Ego-dystonic obsessive-compulsive perfectionism requiring strict ERP',
              sublabel: 'Intrusive catastrophic obsession maintained by checking/working',
              isCorrect: false,
              rationale:
                'Priya’s fear is deeply tied to relational meaning, cultural loyalty, and family history rather than ego-dystonic OCD obsessions; treating it purely as irrational compulsivity would feel culturally tone-deaf.'
            },
            {
              id: 'lb-4',
              label: 'Enmeshed avoidance of adult career differentiation',
              sublabel: 'Insufficient individuation requiring firm boundaries with family',
              isCorrect: false,
              rationale:
                'Framing filial devotion as "enmeshment" imposes an overly individualistic Western bias and escalates her loyalty conflict rather than integrating cultural pride with self-care.'
            }
          ],
          takeaway:
            'With young adults navigating family differentiation, assess for Legacy Burdens. Never ask a client to discard family loyalty—help them separate ancestral *gifts* to keep from survival *burdens* they no longer need to carry.',
          reviewPrompt:
            'How does working with an Intergenerational Legacy Burden differ from working with a purely personal Exile burden?',
          reviewAnswer:
            'Legacy Burdens carry transgenerational survival fear and loyalty binds; healing requires honoring ancestral sacrifice and keeping Legacy Heirlooms (strengths/values) while respectfully releasing the inherited terror.'
        },
        {
          id: 'ifs-3-ex-5',
          type: 'spotter',
          ageBand: 'child',
          title: 'Caregiver Consultation Trap: Activating Parent Shame',
          context:
            '15-minute parent check-in with Sarah, mother of 9-year-old Noah (separation anxiety). Sarah tearfully admits she lost her temper and yelled at Noah during school drop-off when he clung to her leg and made her 20 minutes late for a client presentation.',
          instruction:
            'Identify the clinician statement that inadvertently triggers the parent’s own shame Exile and worsens cross-system polarization.',
          segments: [
            {
              id: 'p-s1',
              speaker: 'Parent',
              text: 'I blew it completely this morning. He was grabbing my coat crying, my boss was texting me, and I yelled "Just get inside!" I feel like the worst mom on earth.',
              isError: false,
              explanation:
                'Sarah is already visibly blended with a "Bad Mom" shame wave right after her "Overwhelmed/Late-for-Work" Manager took over.'
            },
            {
              id: 'p-s2',
              speaker: 'Therapist',
              text: 'Sarah, take a breath—you were getting hit from both sides at once, with your boss texting and Noah terrified in the drop-off lane.',
              isError: false,
              explanation:
                'Warm, non-shaming contextual validation from Therapist-Self.'
            },
            {
              id: 'p-s3',
              speaker: 'Therapist',
              text: 'That said, when you yell at him during drop-off, it directly confirms his exile’s core fear of abandonment—so you really need to stay grounded in Self-energy and keep your voice calm no matter how late you are.',
              isError: true,
              explanation:
                'Iatrogenic caregiver shaming: Lecturing an already ashamed parent about "confirming his exile" and demanding Self-energy on command intensifies her "Failing Mom" Exile and makes her MORE tense and reactive at tomorrow’s drop-off.'
            },
            {
              id: 'p-s4',
              speaker: 'Parent',
              text: '(stiffens, pulls back) Right. I know. I guess I’m just making his anxiety worse every time I try.',
              isError: false,
              explanation:
                'Predictable relational rupture and collapse into shame following corrective lecturing.'
            }
          ],
          correction:
            'Model Self-leadership toward Sarah’s parts while keeping parent-consultation scope clear: "Notice how fast that harsh ‘Worst Mom’ critic jumps in right after your overwhelmed part hits its limit! Yelling happens when a parent’s system is cornered—it doesn’t erase Noah’s progress, and repair is actually huge medicine. Let’s build a realistic 30-second handoff plan with the school so your panicked part isn’t left alone in the carpool lane, and script a simple 10-second repair with Noah tonight."',
          reviewPrompt:
            'Why does instructing a triggered caregiver to "stay in Self-energy" misfire during child therapy?',
          reviewAnswer:
            'Demanding Self-energy activates the parent’s own shame/perfectionist protectors; validating the parent’s overwhelmed protector first models unblending and lowers cross-system reactivity.'
        },
        {
          id: 'ifs-3-ex-6',
          type: 'match',
          ageBand: 'adolescent',
          title: 'Matching Developmental Adaptations to Clinical Goals',
          instruction:
            'Pair each age-band adaptation with the developmental task it directly serves.',
          pairs: [
            {
              id: 'dev-1',
              cue: 'Ages 6–11: Sandtray figurines, clay sculptures, or video-game "crew" cards',
              target: 'Concrete externalization aligned with developing metacognitive capacity'
            },
            {
              id: 'dev-2',
              cue: 'Ages 12–17: Colloquial framing ("the side of you that...") and music/playlist mapping',
              target: 'Protects teen autonomy, reduces cringe, and clarifies non-DID multiplicity'
            },
            {
              id: 'dev-3',
              cue: 'Ages 18–26: Separating ancestral survival fear from chosen adult values',
              target: 'Releases Legacy Burdens while honoring cultural and familial loyalty'
            },
            {
              id: 'dev-4',
              cue: 'Parent Check-In: Naming the caregiver’s activated "Fix-It / Panic" Manager',
              target: 'De-escalates cross-system parent-child protector polarization without parent shaming'
            }
          ],
          rationale:
            'IFS mechanisms remain constant across the lifespan—unblending, protector respect, and Self-leadership—while clinical delivery shifts substantially to match cognitive, relational, and systemic realities from ages 6 to 26.',
          reviewPrompt:
            'What stays invariant versus what adapts when applying IFS across children, adolescents, and young adults?',
          reviewAnswer:
            'The core mechanisms (Self-leadership, protector respect, non-pathologizing multiplicity) stay invariant; the representational medium, vocabulary, and caregiver systemic involvement adapt to developmental capacity.'
        }
      ]
    },
    {
      id: 'ifs-4',
      trackId: 'ifs',
      unitNumber: 4,
      title: 'Empirical Context, Integration & Clinical Guardrails',
      subtitle: 'Honest evidence appraisal, multimodal synthesis (DBT/ACT/EMDR/ERP), and high-risk cautions',
      estimatedMinutes: 16,
      xpReward: 200,
      ageBands: ['adolescent', 'young_adult'],
      masteryLevel: 'Expert Synthesis',
      exercises: [
        {
          id: 'ifs-4-ex-1',
          type: 'concept',
          title: 'Empirical Honesty, Multimodal Synthesis & Contraindications',
          eyebrow: 'Scientist-Practitioner Rigor',
          coreMechanism:
            'Master clinicians distinguish enthusiastic clinical utility from definitive empirical validation. IFS has a promising, rapidly growing research base—highlighted by Shadick et al.’s (2013) RCT in rheumatoid arthritis (N = 79; gains in pain, physical function, self-compassion, and depressive symptoms), Haddock et al.’s (2017) small college-depression pilot (equivalence to TAU), and Hodgdon et al.’s (2022) uncontrolled PTSD/childhood trauma pilot (N = 17, 13 completers; large effect sizes with 92% below PTSD threshold at 1-month follow-up). However, large-scale randomized trials—especially in pediatric and adolescent populations—are still ongoing or absent. Therefore, in high-acuity youth care (OCD, acute NSSI/suicidality, severe PTSD), IFS is most responsibly deployed as a compassionate, process-level integrator alongside gold-standard evidence-based treatments (DBT, ERP, ACT, EMDR, TF-CBT) with transparent informed consent. Equally vital are clinical guardrails: active psychosis/unstabilized mania and severe structural dissociation (DID/OSDD-1) require stabilization, medical management, or phase-oriented modifications rather than standard IFS unburdening.',
          clinicalBullets: [
            'Evidence transparency: Never cite adult pilot studies (Hodgdon et al., 2022) or medical RCTs (Shadick et al., 2013) as proof that standalone IFS outperforms first-line pediatric treatments like ERP or DBT.',
            'Multimodal synergy: IFS pairs naturally with DBT (stabilizing high-risk Firefighters with skills while removing shame), ACT (Self-energy parallels Self-as-Context and compassionate defusion), EMDR (protector permission prevents looping/abreaction), and ERP (externalizing the Alarm protector without offering reassurance).',
            'Active Psychosis / Acute Mania Guardrail: Inviting internal dialogue with auditory hallucinations or persecutory voices can blur reality testing and worsen delusional elaboration—prioritize psychiatric evaluation, sleep/arousal stabilization, and grounded reality support.',
            'Severe Structural Dissociation (DID/OSDD-1) Guardrail: Standard IFS assumes smooth co-consciousness and quick Self-access; high dissociative barriers and amnesia require Phase-Oriented Trauma Treatment (ISSTD Guidelines, 2011; Twombly, 2023)—Phase 1 safety, grounding, and co-consciousness long before exile witnessing.'
          ],
          developmental: {
            child:
              'Ages 6–11: Anchor pediatric OCD, disruptive behavior, or trauma work in established caregiver-involved EBP protocols (ERP, SPACE, TF-CBT) while using playful parts language to boost engagement and reduce child/parent shame.',
            adolescent:
              'Ages 12–17: For episodic NSSI or high emotion dysregulation, lead with DBT safety planning and distress tolerance first—using IFS to validate the Firefighter’s emergency function so the teen actually adopts safer crisis skills.',
            young_adult:
              'Ages 18–26: Peak onset window for first-episode psychosis, bipolar I, and emerging recognition of complex dissociative disorders—screen routinely for amnesia, voice-hearing reality testing, and sleep-deprived mania before initiating inward parts dialogue.'
          },
          evidenceCitation:
            'Shadick et al. (2013), J Rheumatology; Haddock et al. (2017), J Marital & Family Therapy; Hodgdon et al. (2022), J Aggression, Maltreatment & Trauma; ISSTD Adult Treatment Guidelines (2011); Twombly, J. H. (2023), Trauma and Dissociation Informed IFS.',
          clinicalPearl:
            'Clinical enthusiasm never replaces empirical humility: tell families clearly what is gold-standard RCT-backed, what is clinically promising, and exactly why you are combining them.'
        },
        {
          id: 'ifs-4-ex-2',
          type: 'differential',
          ageBand: 'young_adult',
          vignetteTitle: 'Lost Time, Unfamiliar Notebooks & "I Want Unburdening"',
          presentation:
            'Tessa, 20, a sophomore with severe early childhood poly-victimization, schedules with you specifically requesting "IFS unburdening I saw on YouTube." During intake, she casually notes losing 3 to 4 hours twice a week, discovering pages in her journal written in noticeably different handwriting she cannot recall writing, and hearing sharp internal commands that feel "totally separate from me—like someone else literally took the wheel."',
          keySignals: [
            'Recurrent inter-identity amnesia (3–4 hour time loss, unrecognized handwriting)',
            'High dissociative compartmentalization and involuntary switching ("someone else took the wheel")',
            'Absence of baseline co-consciousness or autonomic stabilization',
            'High destabilization risk if standard exile access/unburdening is attempted prematurely'
          ],
          prompt:
            'What is the most clinically responsible next step?',
          options: [
            {
              id: 'sd-1',
              label: 'Suspect Severe Structural Dissociation (DID/OSDD-1): defer standard IFS unburdening, conduct formal dissociation assessment (MID/SCID-D), and initiate Phase 1 stabilization',
              sublabel: 'ISSTD phase-oriented trauma care / Trauma-Dissociation Informed IFS',
              isCorrect: true,
              rationale:
                'Lost time, unfamiliar handwriting, and non-co-conscious switching strongly signal severe structural dissociation. Per ISSTD Guidelines and Joanne Twombly’s dissociation-informed IFS, standard rapid unblending/exile work can fracture fragile barriers and induce severe fugue or decompensation. Phase 1 safety, grounding, nervous-system regulation, and slow co-consciousness come first.'
            },
            {
              id: 'sd-2',
              label: 'Honor her goal and run standard 6 Fs today to locate the "notebook-writing protector" and negotiate exile access',
              sublabel: 'Standard IFS protector-to-exile sequence',
              isCorrect: false,
              rationale:
                'Standard IFS assumes accessible Self-energy and intact co-consciousness. Probing directly across high amnestic barriers without Phase 1 stabilization frequently triggers acute switching, flooding, or self-harm.'
            },
            {
              id: 'sd-3',
              label: 'Reassure her that "everyone has parts" and normalize the lost time as strong blending',
              sublabel: 'De-pathologizing multiplicity normalization',
              isCorrect: false,
              rationale:
                'Conflating everyday multiplicity/blending with 4-hour amnestic gaps dangerously minimizes severe dissociative pathology and delays essential specialized assessment and safety planning.'
            },
            {
              id: 'sd-4',
              label: 'Diagnose schizophrenia spectrum disorder based on internal commands and immediately terminate outpatient psychotherapy',
              sublabel: 'Psychosis referral without dissociative differential',
              isCorrect: false,
              rationale:
                'Internal voice-like commands paired with complex trauma and inter-identity amnesia require careful differential diagnosis between dissociative disorders and primary psychosis (where Schneiderian-like internal voices frequently occur in DID without formal thought disorder or fixed delusions). Premature termination harms alliance.'
            }
          ],
          takeaway:
            'Amnesia, lost time, and involuntary switching signal structural dissociation—not routine blending. Shift from standard IFS to Phase-Oriented Trauma Treatment (ISSTD guidelines) focused on stabilization and co-consciousness first.',
          reviewPrompt:
            'Why must standard IFS unburdening be modified in clients presenting with inter-identity amnesia and lost time?',
          reviewAnswer:
            'High dissociative barriers and limited baseline co-consciousness make premature exile work destabilizing; ISSTD-aligned Phase 1 stabilization, grounding, and safety must precede memory processing.'
        },
        {
          id: 'ifs-4-ex-3',
          type: 'dialogue',
          ageBand: 'adolescent',
          clientLabel: 'Dr. Patel — Physician mother of Rohan, 15 (moderate-severe contamination OCD)',
          sessionContext:
            'During treatment planning, you outlined Exposure and Response Prevention (ERP) as the core intervention for Rohan’s OCD, while mentioning brief parts framing to help reduce his intense shame when obsessions spike.',
          clientQuote:
            '"I pulled PubMed last night on IFS. Honestly, I didn’t see large pediatric RCTs for OCD—why are we using parts language instead of sticking strictly to ERP?"',
          prompt:
            'Respond with empirical rigor, informed-consent transparency, and clinical precision.',
          options: [
            {
              id: 'ev-1',
              label:
                '"I really appreciate you checking PubMed—you’re completely right. ERP is the first-line, empirically established treatment for pediatric OCD, and it is the non-negotiable backbone of Rohan’s plan. IFS does not yet have large pediatric OCD RCTs; I use light, everyday ‘alarm-system’ parts language strictly as an adjunct to lower Rohan’s shame so he’s more willing to engage in ERP exposures—never to replace or reassure against them."',
              sublabel: 'Transparent evidence appraisal + clear adjunctive rationale',
              isCorrect: true,
              rationale:
                'Models gold-standard scientist-practitioner transparency: validates the parent’s accurate appraisal of the literature, affirms ERP as first-line, clarifies the exact adjunctive function of parts framing (engagement/shame reduction without reassurance), and builds durable credibility.'
            },
            {
              id: 'ev-2',
              label:
                '"Actually, IFS is empirically supported—Shadick’s randomized trial and Hodgdon’s PTSD study showed huge effect sizes, so it works just as well for adolescent OCD."',
              sublabel: 'Over-extrapolate adult medical/PTSD trials to pediatric OCD',
              isCorrect: false,
              rationale:
                'Scientifically inaccurate and erodes trust with an informed parent. Adult rheumatoid arthritis RCTs and a 17-person adult PTSD pilot do not establish standalone efficacy for pediatric OCD.'
            },
            {
              id: 'ev-3',
              label:
                '"Randomized trials rarely capture real-world clinical nuance—sometimes we have to trust experiential therapy over rigid lab protocols."',
              sublabel: 'Dismiss empirical RCT standards in favor of intuition',
              isCorrect: false,
              rationale:
                'Pits clinical intuition against evidence-based practice and dismisses a physician parent’s legitimate concern for her son’s standard of care.'
            },
            {
              id: 'ev-4',
              label:
                '"You’re right—let’s drop any talk of shame or protective patterns and run strictly mechanical ERP hierarchies from here on."',
              sublabel: 'Over-correct by abandoning engagement scaffolding',
              isCorrect: false,
              rationale:
                'Unnecessarily discards a helpful shame-reducing engagement tool rather than explaining how it supports behavioral willingness within ERP.'
            }
          ],
          takeaway:
            'Be rigorously honest about the IFS evidence base: affirm gold-standard first-line youth protocols (ERP, DBT, TF-CBT) and articulate precisely how parts work functions as a non-reassuring, shame-reducing process scaffold.',
          reviewPrompt:
            'What is the honest, empirically accurate summary of the current IFS research base for youth?',
          reviewAnswer:
            'Adult trials show promising signals (Shadick et al. 2013 RA RCT; Hodgdon et al. 2022 small uncontrolled PTSD pilot), but large pediatric/adolescent RCTs are still lacking—making IFS best positioned as an integrative adjunct alongside first-line youth EBPs.'
        },
        {
          id: 'ifs-4-ex-4',
          type: 'match',
          ageBand: 'young_adult',
          title: 'Multimodal Synthesis: Pairing IFS with Gold-Standard EBPs',
          instruction:
            'Match each multimodal pairing to its most precise mechanism of integration.',
          pairs: [
            {
              id: 'int-1',
              cue: 'IFS + DBT (Adolescent/YA episodic NSSI & high affective lability)',
              target: 'Pair behavioral safety & distress-tolerance skills with non-shaming curiosity toward the Firefighter’s emergency role'
            },
            {
              id: 'int-2',
              cue: 'IFS + ACT (Experiential avoidance & rigid perfectionism)',
              target: 'Align Self-energy with Self-as-Context and deepen compassionate cognitive defusion toward values-driven action'
            },
            {
              id: 'int-3',
              cue: 'IFS + EMDR (Complex trauma with looping or blocking beliefs)',
              target: 'Secure explicit protector permission before bilateral stimulation to prevent abreaction or post-session backlash'
            },
            {
              id: 'int-4',
              cue: 'IFS + ERP (Pediatric/adolescent OCD)',
              target: 'Externalize the "False Alarm / Certainty" protector without offering reassurance, strengthening willingness during exposures'
            }
          ],
          rationale:
            'IFS excels as a relational and motivational meta-framework that softens protective resistance *to* behavioral and trauma-processing interventions—provided the clinician preserves the core active ingredients (e.g., no reassurance in ERP; firm safety skills in DBT).',
          reviewPrompt:
            'What critical ERP rule must be preserved when integrating IFS parts language into OCD treatment?',
          reviewAnswer:
            'Never offer certainty or reassurance to the OCD "Alarm/Doubt" protector; externalize it with curiosity while practicing behavioral response prevention and uncertainty tolerance.'
        },
        {
          id: 'ifs-4-ex-5',
          type: 'spotter',
          ageBand: 'young_adult',
          title: 'Contraindication Alert: Parts Dialogue During Active Psychosis',
          context:
            'Caleb, 19, a freshman brought in by Student Health after 3 weeks of sleeping 2 hours/night, growing conviction that campus Wi-Fi routers are broadcasting his private thoughts, and distressing external voices telling him he is cursed.',
          instruction:
            'Spot the clinical turn that violates a critical IFS contraindication and risks destabilizing reality testing.',
          segments: [
            {
              id: 'psy-1',
              speaker: 'Client',
              text: 'The voice outside my dorm window kept saying I’m cursed all night—and I know the router on the ceiling is amplifying it to the whole hall.',
              isError: false,
              explanation:
                'Clear presentation of acute persecutory ideation and external auditory hallucinations in the context of severe sleep deprivation.'
            },
            {
              id: 'psy-2',
              speaker: 'Therapist',
              text: 'That sounds exhausting and terrifying to endure on two hours of sleep a night—I’m really glad you came in today so we can help you feel safer.',
              isError: false,
              explanation:
                'Appropriate validation of emotional distress without validating the delusional content.'
            },
            {
              id: 'psy-3',
              speaker: 'Therapist',
              text: 'Let’s try something helpful: close your eyes, invite that cursing voice to sit across from you inside, and ask it what it’s trying to protect you from—because every voice is really just a protective part of your system.',
              isError: true,
              explanation:
                'Critical contraindication violation! Inviting inward parts dialogue with acute psychotic hallucinations blurs reality testing, can elaborate persecutory beliefs, and intensifies agitation. Acute psychosis requires urgent psychiatric/medical evaluation, safety screening, sleep restoration, and grounded external reality orientation.'
            },
            {
              id: 'psy-4',
              speaker: 'Client',
              text: '(stands up abruptly, scanning ceiling vents) Wait—so it IS inside my head too?! It’s already gotten past the Wi-Fi!',
              isError: false,
              explanation:
                'Immediate escalation of paranoia and loss of grounding triggered by inappropriate parts framing.'
            }
          ],
          correction:
            'Keep Caleb externally grounded with eyes open, validate his fear without confirming the delusion, assess acute safety/command risk and substance/medical contributors, and coordinate urgent same-day psychiatric evaluation (and supportive family/campus crisis mobilization per safety protocols). Defer inward parts work until psychotic symptoms are medically stabilized.',
          reviewPrompt:
            'Why is standard IFS internal dialogue contraindicated during active psychosis or acute mania?',
          reviewAnswer:
            'Encouraging internal conversation with hallucinations or extreme mood states can erode reality testing, amplify delusional elaboration, and delay urgent medical/psychiatric stabilization.'
        },
        {
          id: 'ifs-4-ex-6',
          type: 'sequence',
          ageBand: 'adolescent',
          title: 'Sequencing IFS + DBT Integration in High-Risk Adolescent NSSI',
          scenario:
            'A 16-year-old cutting 3 times weekly after peer rejection arrives in Session 3 declaring she wants to "skip coping skills and heal my childhood abandonment wound today."',
          instruction:
            'Order the four clinical phases to safely integrate DBT stabilization with IFS protector work.',
          orderedSteps: [
            {
              id: 'seq-1',
              text: 'Prioritize behavioral safety and DBT crisis-survival capacity (collaborative safety plan, lethal-means counseling, caregiver coordination, and physiological distress tolerance).',
              hint: 'Safety and autonomic stabilization precede trauma excavation.'
            },
            {
              id: 'seq-2',
              text: 'Map the NSSI Firefighter with zero shame, validating that it has functioned as an immediate emergency extinguisher when rejection pain spikes.',
              hint: 'Remove secrecy and moralizing so the Firefighter stays in the room.'
            },
            {
              id: 'seq-3',
              text: 'Negotiate directly with the Firefighter—exploring its fears about giving up cutting and co-testing DBT alternatives (TIPP, intense grounding) it trusts to handle acute surges.',
              hint: 'Recruit the Firefighter as an informed collaborator in skills use.'
            },
            {
              id: 'seq-4',
              text: 'Only once sustained safety stabilization and explicit protector permission are established, begin titrated, Self-led witnessing of the underlying rejection Exile.',
              hint: 'Earned protector consent prevents relapse backlash.'
            }
          ],
          rationale:
            'Jumping straight into exile wounds while an adolescent lacks crisis stabilization virtually guarantees severe Firefighter backlash (escalating NSSI). Integrating DBT skills *through* respectful Firefighter negotiation increases skills adherence while keeping trauma processing safe.',
          reviewPrompt:
            'How does integrating IFS improve DBT distress-tolerance adherence in adolescents who self-injure?',
          reviewAnswer:
            'By honoring the NSSI Firefighter’s emergency function without shame and negotiating alternative crisis tools it trusts, rather than demanding compliance through guilt.'
        }
      ]
    }
  ],
  caseSimulation: {
    id: 'case-ifs-1',
    trackId: 'ifs',
    title: 'The Blade, the 4.0, and the Empty Seat: Parts Work with Aria',
    clientProfile: 'Aria, 17 — High-achieving junior, AP Honors student; parents divorced 18 months ago',
    ageBand: 'adolescent',
    setting: 'Outpatient adolescent specialty clinic (weekly individual therapy + structured caregiver check-ins)',
    presentingProblem:
      'Episodic superficial non-suicidal self-injury (forearm cutting/scratching after academic or relational setbacks), ruthless academic perfectionism, chronic sleep restriction, and unacknowledged core shame/abandonment pain following her father’s emotional withdrawal post-divorce.',
    modalitiesIntegrated: [
      'Internal Family Systems (IFS)',
      'DBT Safety Planning & Distress Tolerance',
      'Adolescent Developmental Adaptation',
      'Caregiver Systems Alignment'
    ],
    difficulty: 'Master Clinician',
    xpReward: 250,
    stages: [
      {
        id: 'case-ifs-1-s1',
        stageLabel: 'Stage 1 — Session 2: Safety, Mapping & Anti-Cringe Framing',
        narrative:
          'Aria arrives wearing an oversized hoodie despite 78°F weather. Yesterday she scored 91% on an AP Calculus quiz, stayed up until 2:30 AM rewriting notes, felt a sudden hollow wave of panic when her father forgot to text back about Sunday dinner, and made three superficial cuts on her left forearm "just to turn off the static." She sits braced for a lecture after her school counselor previously threatened to inspect her backpack.',
        clinicalData: [
          'C-SSRS: Denies suicidal intent, plan, or wish to die; endorses NSSI function as rapid affect relief',
          'Sleep log: Averaging 4.5 hours/night on school nights',
          'Aria’s quote: "Cutting is stupid, I know. My brain just gets so loud until I do it."',
          'Mother’s intake note: "She won’t let me near her grades or her room—she’s terrifyingly hard on herself."'
        ],
        decisionPrompt:
          'After completing a thorough risk assessment and collaborative safety check, how do you frame Aria’s cutting and perfectionism without shaming the Firefighter or triggering teen resistance?',
        options: [
          {
            id: 'c1-s1-opt2',
            approachTag: 'Behavioral-Only DBT Contracting',
            therapistAction:
              'Complete the safety plan cleanly and immediately focus the entire session on assigning a TIPP distress-tolerance log and a strict behavioral commitment to zero cutting this week before exploring internal conflicts.',
            quality: 'partial',
            allianceDelta: 0,
            skillDelta: 1,
            clientResponse:
              'Aria nods briskly in polished student mode. "Sure, I can fill out the log. Cold water, paced breathing, got it." Beneath the compliance, her Perfectionist Manager is simply treating therapy as another AP class to ace.',
            supervisorNote:
              'Clinically safe and grounded in DBT skills, but staying purely behavioral recruits Aria’s Perfectionist Manager into performative compliance while leaving the underlying shame and Firefighter secrecy untouched.'
          },
          {
            id: 'c1-s1-opt1',
            approachTag: 'Non-Shaming Safety + De-Jargoned Protector Map',
            therapistAction:
              'Complete collaborative DBT safety planning and means safety transparently, then map her two competing survival reflexes in plain, anti-cringe language: validate that the relentless "4.0 Driver" works overtime to keep her above criticism, while the "Emergency Relief" reflex steps in when the pressure and quiet hurt get too loud—inviting curiosity about the handover rather than lecturing either side.',
            quality: 'optimal',
            allianceDelta: 2,
            skillDelta: 2,
            clientResponse:
              'Aria’s shoulders drop half an inch. "Wait—you’re not going to make me sign a no-cutting pinky-promise? Honestly, ‘turn off the static’ is the exact thing. Nobody’s ever realized the perfectionism and the cutting are actually connected."',
            supervisorNote:
              'Textbook adolescent IFS + DBT synthesis: safety is handled thoroughly and non-punitively, clinical jargon is dropped, and framing NSSI as a functional emergency Firefighter immediately dissolves secrecy without endorsing self-harm.'
          },
          {
            id: 'c1-s1-opt3',
            approachTag: 'Premature Exile Excavation',
            therapistAction:
              'Skip detailed safety mapping and ask Aria to close her eyes right now and speak to "the abandoned little girl inside who felt rejected when your dad didn’t text back."',
            quality: 'pitfall',
            allianceDelta: -2,
            skillDelta: 0,
            clientResponse:
              'Aria freezes, pulls her sleeves tightly over her knuckles, and goes icy flat. "I’m really not doing weird inner-child stuff. I’m fine—maybe we should wrap up early."',
            supervisorNote:
              'Double error: neglects stabilization/safety scaffolding AND attempts to bypass two fierce protectors straight into an abandonment Exile in Session 2, triggering immediate defensive shutdown.'
          }
        ]
      },
      {
        id: 'case-ifs-1-s2',
        stageLabel: 'Stage 2 — Session 5: The Failed "Feel Toward" Check & Polarization',
        narrative:
          'Aria has gone 18 days NSSI-free by using cold-water TIPP when urges spike. Today she describes taking a two-hour break on Saturday—only to be hammered by ruthless internal commentary ("Lazy, pathetic, no wonder Dad checks out—you’re going to ruin your future"). When urges to cut flared afterward, she resisted. You ask how she feels toward that "Emergency Relief" (NSSI) side right now. Her jaw locks and her voice sharpens: "I hate it. It’s disgusting and weak. Honestly, The Driver is the only reason I haven’t completely fallen apart."',
        clinicalData: [
          '18 days NSSI-free; using ice-dive/TIPP effectively for 7/10 urges',
          'Active polarization: Perfectionist Manager ("The Driver") attacking NSSI Firefighter ("The Reset")',
          'Somatic cue: Shoulders hiked toward ears, rapid clipped speech—clearly blended with The Driver'
        ],
        decisionPrompt:
          'Aria has failed the 4th F ("Feel toward") check—she is heavily blended with The Driver and hostile toward the NSSI Firefighter. What is your next micro-process move?',
        options: [
          {
            id: 'c1-s2-opt2',
            approachTag: 'Cognitive Restructuring of Perfectionism',
            therapistAction:
              'Gently challenge The Driver’s all-or-nothing distortion ("Taking a two-hour break on Saturday doesn’t actually cause college rejection—let’s weigh the evidence together").',
            quality: 'partial',
            allianceDelta: 0,
            skillDelta: 1,
            clientResponse:
              '"Yeah, logically I know that," Aria replies tightly, still gripping the armrests. "I already tell myself that every night, and it doesn’t shut my brain up."',
            supervisorNote:
              'Evidence-testing debates a protector on cognitive turf it already knows intellectually. Because the Driver’s real fear is relational abandonment rather than a math error about GPA, cognitive reframing stalls.'
          },
          {
            id: 'c1-s2-opt3',
            approachTag: 'Coerced Compassion Toward the Firefighter',
            therapistAction:
              'Coach her to soften her hatred toward the cutting side immediately ("Try to let go of the disgust and send compassion to that NSSI part—remember, it’s just trying to protect you").',
            quality: 'pitfall',
            allianceDelta: -1,
            skillDelta: 0,
            clientResponse:
              'Aria scowls. "I’m not sending ‘compassion’ to something that leaves scars on my arms. Are you seriously defending cutting right now?"',
            supervisorNote:
              'Classic IFS pitfall: demanding compassion while a polarized Manager holds the seat triggers intense mistrust and makes the teen think the clinician is minimizing the harm of NSSI.'
          },
          {
            id: 'c1-s2-opt1',
            approachTag: 'Unblend the Polarized Manager First',
            therapistAction:
              'Pivot cleanly to The Driver: honor how fiercely it has held Aria’s life together since the divorce, note that The Driver is currently holding the microphone, and ask whether it would be willing to slide into the passenger seat for two minutes—not quit, not tank her GPA—just give enough space to hear what *it* is terrified would happen if it eased off the gas.',
            quality: 'optimal',
            allianceDelta: 2,
            skillDelta: 2,
            clientResponse:
              'Aria blinks, surprised, and exhales slowly. "Huh... when I actually notice it, The Driver feels exhausted. It’s not even really mad about Saturday—it’s terrified that if I stop being flawless, everyone will realize I’m too much and leave."',
            supervisorNote:
              'Masterful execution of the 4th F pivot. Instead of arguing with The Driver or forcing warmth toward cutting, you respected the blended Manager’s protective loyalty, creating the exact unblending needed to expose its underlying fear.'
          }
        ]
      },
      {
        id: 'case-ifs-1-s3',
        stageLabel: 'Stage 3 — Session 8: Protector Permission & Touching the Exile Safely',
        narrative:
          'With The Driver resting beside her in the passenger seat, Aria experiences genuine, unhurried curiosity (Self-energy) for the first time. As she stays curious about what The Driver protects, a heavy, hollow ache rises in her stomach—a felt sense of her 11-year-old self sitting at the kitchen table believing, *"If I had been smarter and less trouble, Dad would have stayed."* Tears well up softly. Seconds later, her breathing hitches and The Driver slams back in: "Stop—if I start crying here I won’t stop, I’ll bomb AP Bio tomorrow, and I’ll want to cut tonight."',
        clinicalData: [
          'Exile contact: Core shame/abandonment belief ("Unlovable unless flawless")',
          'Protector alarm: The Driver slamming the brakes to prevent overwhelm and NSSI relapse',
          'Window of tolerance: Near upper edge; tearful, oriented, and verbally accessible'
        ],
        decisionPrompt:
          'The Driver is pulling the emergency brake right as the abandonment Exile comes into view. How do you intervene in this exact micro-moment?',
        options: [
          {
            id: 'c1-s3-opt1',
            approachTag: 'Honor the Protector’s Brake & Titrate with Relational Closure',
            therapistAction:
              'Immediately pause and thank The Driver for signaling its limit. Explicitly affirm that you will NOT push past its "no" or blow up AP Bio tomorrow. Invite Aria (from Self) to offer one brief, steady message to the young aching part ("I see you, I know you’re there, and I’m not forgetting you—we’ll come back slowly in a way that keeps us safe"), then ground together with The Driver’s approval.',
            quality: 'optimal',
            allianceDelta: 2,
            skillDelta: 2,
            clientResponse:
              'Aria’s breathing steadies within 30 seconds, tears still warm rather than panicky. "Weirdly, knowing I didn’t have to lose control made that tight knot ease up. Even The Driver feels calmer knowing you actually stopped when it asked."',
            supervisorNote:
              'Peak IFS micro-process precision: honoring The Driver’s limit builds massive systemic trust (preventing post-session NSSI backlash), while offering a brief non-abandoning check-in to the Exile ensures it isn’t slammed shut in shame.'
          },
          {
            id: 'c1-s3-opt2',
            approachTag: 'Abrupt Grounding Without Relational Closure',
            therapistAction:
              'Immediately pivot to 5-4-3-2-1 sensory grounding and lighthearted conversation about Aria’s weekend music playlist to bring arousal down cleanly.',
            quality: 'partial',
            allianceDelta: 1,
            skillDelta: 1,
            clientResponse:
              'Aria grounds effectively and stops tearing up, though she looks slightly deflated afterward: "Okay, I’m back. Sorry I got emotional for a second there."',
            supervisorNote:
              'Prevents flooding and respects window of tolerance, which is protective—but snapping abruptly to small talk without acknowledging The Driver’s wisdom or offering brief reassurance to the Exile subtly reinforces that emotional pain must be hidden quickly.'
          },
          {
            id: 'c1-s3-opt3',
            approachTag: 'Override Protector for Cathartic Release',
            therapistAction:
              'Encourage Aria to push past The Driver’s warning and "let the grief come all the way out right now—crying is healthy, and once that 11-year-old cries it through, you’ll feel so much lighter."',
            quality: 'pitfall',
            allianceDelta: -2,
            skillDelta: 0,
            clientResponse:
              'Aria sobs uncontrollably for 12 minutes, dissociates at the end of the hour, and texts a crisis message at 11:30 PM reporting an intense urge to cut because she "feels raw and completely unglued."',
            supervisorNote:
              'Iatrogenic protector bypass: equating catharsis with healing and overriding an explicit protector warning predictably triggers post-session flooding and Firefighter relapse.'
          }
        ]
      },
      {
        id: 'case-ifs-1-s4',
        stageLabel: 'Stage 4 — Session 12: Cross-System Parent Polarization & Consolidation',
        narrative:
          'Aria is now 6 weeks NSSI-free, sleeping 7 hours a night, and has completed two titrated, Self-led witnessing sessions with the exiled shame wound. Last week she earned an A- on an essay without spiraling. However, before your scheduled parent consultation, Aria’s mother pulls you aside in tears: "Last night Aria told me she was too tired to revise her essay a fourth time and just went to bed! I panicked and told her she was throwing away her scholarship—then she slammed her door. Did I ruin her progress? Should I start checking her arms every night again?"',
        clinicalData: [
          'Aria: 6 weeks NSSI-free; sleep improved from 4.5 hrs to 7 hrs/night',
          'Mother: Blended with high-anxiety "Failing Parent / Financial Scarcity" protector',
          'Systemic risk: Cross-system escalation reactivating Aria’s Driver and NSSI Firefighter'
        ],
        decisionPrompt:
          'How do you navigate this caregiver consultation to unblend Mom’s panic, uphold clinical role boundaries, and protect Aria’s autonomy and gains?',
        options: [
          {
            id: 'c1-s4-opt2',
            approachTag: 'Directive Psychoeducation Without Unblending',
            therapistAction:
              'Calmly explain research linking parental academic pressure to adolescent perfectionism and instruct Mom not to make comments about Aria’s essays or scholarships going forward.',
            quality: 'partial',
            allianceDelta: 0,
            skillDelta: 1,
            clientResponse:
              'Mom nods stiffly, eyes downcast. "Okay, I’ll stay quiet about school." Privately, her unsoothed panic protector stays hyper-vigilant and quietly resentful.',
            supervisorNote:
              'Informationally accurate, yet lecturing an anxious parent without validating and unblending her protective fear leaves her feeling blamed and prone to covert tension at home.'
          },
          {
            id: 'c1-s4-opt1',
            approachTag: 'Unblend Caregiver Protector + Brief Repair Coaching',
            therapistAction:
              'Warmly validate Mom’s panicked protector ("A huge part of you is terrified for her future and terrified of missing danger—that makes complete sense after this year"), reframe Aria choosing sleep over a fourth revision as a genuine clinical victory over perfectionism rather than relapse, hold clear parent-consultation boundaries (without launching individual therapy for Mom), and coach a brief, autonomy-respecting repair ("My worry took over last night; I’m proud of you for protecting your sleep") alongside collaborative, non-invasive safety check-ins.',
            quality: 'optimal',
            allianceDelta: 2,
            skillDelta: 2,
            clientResponse:
              'Mom lets out a long, relieved sigh and wipes her eyes. "Oh—choosing sleep was actually healthy? Hearing that my worry part just hijacked me makes me feel human instead of awful. I can totally say that to her tonight without hovering over her sleeves."',
            supervisorNote:
              'Exemplary systemic IFS integration: interrupts a cross-system parent-child polarization with compassion, protects clear ethical role boundaries, prevents humiliating nightly body-checks, and equips Mom to model real-world Self-led repair.'
          },
          {
            id: 'c1-s4-opt3',
            approachTag: 'Boundary Drift or Surveillance Escalation',
            therapistAction:
              'Either endorse nightly arm-checks so Mom feels reassured, OR pivot the consultation into a 40-minute formal 6 Fs unburdening session targeting Mom’s own childhood financial trauma.',
            quality: 'pitfall',
            allianceDelta: -2,
            skillDelta: 0,
            clientResponse:
              'Nightly body-checks trigger an explosive rupture where Aria shuts down and hides urges; alternatively, deep trauma processing blurs clinical boundaries and leaves Mom dysregulated without her own therapist.',
            supervisorNote:
              'Violates either adolescent developmental autonomy (invasive body surveillance) or ethical role boundaries (conducting uncontracted individual trauma therapy with a parent inside the teen’s treatment frame).'
          }
        ]
      }
    ],
    expertSynthesis: {
      formulation:
        'Aria’s presentation reflected a tightly coupled protective polarization anchored around an exiled 11-year-old shame/abandonment wound ("I am unlovable unless flawless and low-maintenance") reactivated by her father’s post-divorce withdrawal. Her proactive Perfectionist Manager ("The Driver") restricted sleep and enforced relentless achievement to prevent relational rejection; whenever academic blemishes or paternal distance broke through The Driver’s armor, her reactive NSSI Firefighter ("The Reset") deployed superficial cutting to extinguish intolerable emotional static. Simultaneously, her mother’s anxious scarcity/safety protector inadvertently mirrored and amplified The Driver at home.',
      keyMechanisms: [
        'Integrating DBT crisis stabilization and lethal-means safety with non-shaming IFS Firefighter mapping lowers secrecy and converts behavioral skills from forced compliance into protector-endorsed tools.',
        'Respecting the 4th F ("Feel toward") assay—pausing to unblend a hostile Perfectionist Manager before interviewing a Firefighter—unlocks internal polarizations without coercive compassion.',
        'Honoring a protector’s explicit "no" at the threshold of an Exile provides the corrective safety experience that prevents post-session NSSI backlash and enables titrated witnessing.',
        'Briefly unblending a caregiver’s panic protector within clear parent-consultation boundaries interrupts cross-system polarization and turns ruptures into autonomy-supporting repair.'
      ],
      pitfallsAvoided: [
        'Shaming or trying to "contract away" a NSSI Firefighter without honoring its acute affect-regulation function.',
        'Forcing premature "inner child" or cathartic exile excavation before baseline stabilization and explicit protector consent.',
        'Coercing a blended Manager to feel compassion toward its polarized rival instead of turning toward the Manager first.',
        'Drifting into uncontracted individual trauma therapy with a caregiver or endorsing autonomy-destroying nightly body surveillance.'
      ],
      developmentalTakeaway:
        'Adolescents with high-achieving facades and covert NSSI thrive when clinicians pair rock-solid behavioral safety with anti-cringe multiplicity framing, unwavering respect for protector consent, and caregiver alignment that preserves teen autonomy.'
    }
  }
};
