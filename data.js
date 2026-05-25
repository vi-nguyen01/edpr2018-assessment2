/* data.js — reflective content + artefacts for the digital story */

(function () {

  window.STUDENT = {
    name: 'Thao Vi Nguyen',
    studentId: '19773197',
    unitCode: 'EDPR2018',
    unitName: 'Primary Professional Experience 1',
    assessment: 'Assessment 2 · Reflective Digital Storytelling',
    title: 'Preparing for Placement',
    subtitle: 'A meta-reflection on designing a small-group mini-lesson for Year 3 English',
    lessonTopic: 'Connecting character emotions to personal experience through emotion monsters',
    submitted: 'Submitted 25 May 2026',
    institution: 'Curtin University · School of Education',
  };

  window.REFERENCES = [
    ['acara_con', 'Australian Curriculum, Assessment and Reporting Authority. (2022). ', 'Australian Curriculum: English — Curriculum content, Foundation to Year 6 (Version 9.0)', '. https://www.australiancurriculum.edu.au/content/dam/en/curriculum/ac-version-9/downloads/english/english-curriculum-content-f-6-v9.docx'],
    ['acara_ms',  'Australian Curriculum, Assessment and Reporting Authority. (n.d.). ', 'MySchool: Dryandra Primary School', '. https://www.myschool.edu.au/school/48692'],
    ['aero2023a', 'Australian Education Research Organisation. (2023a). ', 'Classroom management explainer: Teaching routines', '. https://www.edresearch.edu.au/sites/default/files/2023-12/teaching-routines-aa.pdf'],
    ['aero2023b', 'Australian Education Research Organisation. (2023b). ', 'How students learn best', '. https://www.edresearch.edu.au/sites/default/files/2023-11/how-students-learn-best-aa_0.pdf'],
    ['aero2024a', 'Australian Education Research Organisation. (2024a). ', 'Rules and routines: Practice guide for primary and secondary schools', '. https://www.edresearch.edu.au/sites/default/files/2024-02/rules-and-routines-aa.pdf'],
    ['aero2024b', 'Australian Education Research Organisation. (2024b). ', 'Teach explicitly: Practice guide for primary and secondary schools', '. https://www.edresearch.edu.au/sites/default/files/2024-02/teach-explicitly-aa.pdf'],
    ['aero2025',  'Australian Education Research Organisation. (2025). ', 'Knowledge and memory', '. https://www.edresearch.edu.au/sites/default/files/2025-04/knowledge-and-memory-explainer-aa.pdf'],
    ['churchill', 'Churchill, R., Apps, T., Batt, J., Beckman, K., Grainger, P., Holloway, J., Keddie, A., Letts, W., Mackay, J., McGill, M., Moss, J., Nagel, M. C., & Shaw, K. (2025). ', 'Teaching: Making a difference', ' (6th ed.). Wiley.'],
    ['down',      'Down, B. (2022). Critically reflective practice: What is it and why is it needed now? In B. Gobby & R. Walker (Eds.), ', 'Powers of curriculum: Sociological aspects of education', ' (2nd ed., pp. 439–469). Oxford University Press.'],
    ['dryandra',  'Dryandra Primary School. (n.d.). ', 'About our school', '. https://dryandraps.wa.edu.au/'],
    ['gobby',     'Gobby, B. (2022). What is curriculum? In B. Gobby & R. Walker (Eds.), ', 'Powers of curriculum: Sociological aspects of education', ' (2nd ed., pp. 25–55). Oxford University Press.'],
    ['duchesne',  'Duchesne, S., McMaugh, A., & Mackenzie, E. (2022). ', 'Educational psychology for learning and teaching', ' (7th ed.). Cengage Learning Australia.'],
    ['kennedy',   'Kennedy, K. J., Henderson, D., & Marsh, C. (2022). ', 'Becoming a teacher', ' (7th ed.). Pearson.'],
    ['mcgregor',  'McGregor, G., & Mills, M. (2022). The virtual schoolbag and pedagogies of engagement. In B. Gobby & R. Walker (Eds.), ', 'Powers of curriculum: Sociological aspects of education', ' (2nd ed., pp. 470–497). Oxford University Press.'],
    ['killen',    'Killen, R. (2016). ', 'Effective teaching strategies: Lessons from research and practice', ' (7th ed.). Cengage Learning Australia.'],
    ['peddie',    'Peddie, B., Kelly, M., Greengard, T., Whiting, C., & Richardson, S. (2024). ', 'Foundational classroom management resources handbook', '. Australian Education Research Organisation. https://www.edresearch.edu.au/guides-resources/practice-resources/classroom-management-handbook'],
    ['scsa',      'School Curriculum and Standards Authority. (2024). ', 'English: Scope and sequence of the mandated curriculum content, Pre-primary–Year 10', '. Government of Western Australia. https://k10outline.scsa.wa.edu.au/__data/assets/pdf_file/0004/1163191/English_Scope-and-sequence-of-the-mandated-curriculum_P-10-For-implementation-in-2025.PDF'],
    ['whitton',   'Whitton, D., Barker, K., Nosworthy, M., Humphries, J., & Sinclair, C. (2016). ', 'Learning for teaching: Teaching for learning', ' (3rd ed.). Cengage Learning Australia.'],
  ];

  window.SECTIONS = [

    // ── 01 · Description ────────────────────────────────────────────────
    {
      id: 'description',
      num: '01',
      eyebrow: 'Gibbs · Description',
      title: 'What happened',
      subtitle: 'Module 2, placement, and the same text twice',
      epigraph: 'Building a lesson plan I have, in some sense, already lived.',
      mode: 'video',
      body: [
        'Across Module 2 (Topics 4–10), I built a mini-lesson plan for Year 3 English ((AC9E3LE02; ACARA, 2022)) using *Go Away, Worry Monster!*. I profiled a student (Owen, ASD Level 1), selected Cognitivism as the theoretical lens, designed a worked example with think-alouds, and created a four-step transition routine. I completed my first placement at Dryandra Primary School in June 2025, where one lesson used the same text.',
      ],
      artefacts: [
        {
          ref: 'A1', title: 'Scope & Sequence', caption: 'AC9E3LE02: Year 2 to Year 4 progression.', kind: 'table',
          content: {
            table: {
              headers: ['Year Level', 'Content', 'Cognitive Step'],
              rows: [
                ['Year 2 (prior)', 'Share feelings and thoughts about events and characters (AC9E2LE02)', 'Sharing reactions'],
                ['<strong>Year 3 (focus)</strong>', '<strong>Discuss connections between personal experiences and character experiences (AC9E3LE02)</strong>', '<strong>Making connections</strong>'],
                ['Year 4 (next)', 'Discuss how authors create characters; compare across texts (AC9E4LE02)', 'Author craft and cross-text analysis'],
              ],
            },
          },
        },
        {
          ref: 'A2', title: 'SMART Objective', caption: 'The single sentence the whole plan is built on.', kind: 'notes',
          content: {
            text: 'By the end of this small-group lesson, Year 3 students will discuss connections between a character\'s emotion in *Go Away, Worry Monster!* and real-world experiences, by verbally describing how a real-life situation relates to what the character felt, as evidenced by verbal contributions during group discussion (recorded on observational checklist).',
          },
        },
        {
          ref: 'A3', title: 'Owen\'s PROFILE', caption: 'Year 3, ASD Level 1, visual-categorical strengths.', kind: 'table',
          content: {
            table: {
              headers: ['Category', 'Detail'],
              rows: [
                ['<strong>P</strong>ersonal Background', 'Year 3, ASD Level 1, strong in Maths/Science, two close friends, supportive family'],
                ['<strong>R</strong>elationships & Regulation', 'Withdraws in large groups. Difficulty identifying emotions. Anxiety from routine changes.'],
                ['<strong>O</strong>bservations', 'Strong decoding. Struggles with implied emotions, interprets literally. Best in small predictable groups.'],
                ['<strong>L</strong>earning Strengths', 'Exceptional visual memory. Loves categorising. Talented drawer. Systematic thinker.'],
                ['<strong>E</strong>nvironmental Factors', 'Overwhelmed by noise. Benefits from advance notice, visual schedules, explicit scripts.'],
              ],
            },
          },
        },
        {
          ref: 'A4', title: 'Theoretical Lens', caption: 'Cognitivism (cognitive apprenticeship) as the chosen lens.', kind: 'document',
          content: {
            text: 'Owen\'s core barrier is cognitive: he cannot infer implied emotions from text. Cognitive apprenticeship makes the teacher\'s thinking visible through modelling and think-alouds ((Duchesne et al., 2022, p. 240)). The emotion chart leverages Owen\'s visual memory; prompt cards scaffold the multi-step reasoning process and fade as competence develops (CC 1.3.2). The group format provides the instructional context. The lens is Cognitivism because it explains the scaffolding design addressing Owen\'s barrier; the group supports but does not drive the learning.',
          },
        },
      ],
      video: { label: 'Reflection clip 01', subtitle: 'Module 2 and placement: building the same lesson twice.', youtube: 'EaL9a-g2IUQ' },
    },

    // ── 02 · Feelings ───────────────────────────────────────────────────
    {
      id: 'feelings',
      num: '02',
      eyebrow: 'Gibbs · Feelings',
      title: 'Self-understanding, not frustration',
      subtitle: 'The gap between knowing the steps and trusting the process',
      epigraph: 'My self-criticism comes from caring deeply.',
      mode: 'video',
      body: [
        'Going through Module 2 a second time, I feel more aware of myself than frustrated. The SMART objective seemed straightforward until verb surgery revealed its complexity, and I began hyperfixating on details that may never surface in a real lesson. This pattern is familiar from placement, where I spent a weekend scripting yet still stumbled. My self-criticism comes from caring deeply about whether my students are genuinely learning.',
      ],
      artefacts: [
        {
          ref: 'A5', title: 'SMART Planning Breakdown', caption: 'The layer of complexity beneath a single sentence.', kind: 'table',
          content: {
            table: {
              headers: ['', 'Workbook Prompt', 'My Response'],
              rows: [
                ['<strong>S</strong>', 'I want to focus on...', 'Connections between a character\'s emotions in <em>Go Away, Worry Monster!</em> and real-world experiences. Year 3, small group, one text, one emotion focus.'],
                ['<strong>M</strong>', 'The way I could measure this is...', 'Verbal contributions during group discussion, recorded on an observational checklist. The verb is "discuss" so the evidence must be oral and observable.'],
                ['<strong>A</strong>', 'An achievable goal for this lesson...', 'Discuss (Bloom\'s Level 2). Achievable for Owen with scaffolding, Marcus with sentence starters, Priya with extension prompts.'],
                ['<strong>R</strong>', 'How many SMART objectives would be realistic?', 'One focused objective only. "Share personal preferences" excluded for a subsequent lesson.'],
                ['<strong>T</strong>', 'How will you meet the objective in one lesson?', 'By the end of this 30–40 minute small-group lesson. Single session with clear endpoint.'],
              ],
            },
          },
        },
      ],
      video: { label: 'Reflection clip 02', subtitle: 'On self-criticism as care, not weakness.', youtube: 'Vrv5rkm-7uE' },
    },

    // ── 03 · Evaluation ─────────────────────────────────────────────────
    {
      id: 'evaluation',
      num: '03',
      eyebrow: 'Gibbs · Evaluation',
      title: 'What worked, what didn\'t, what this suggests',
      subtitle: 'A SWOT, written honestly',
      epigraph: 'The gap between preparation and practice is not a failure.',
      body: [
        'Working through Owen\'s PROFILE, mapping his characteristics to needs (Fig. A7), comparing those needs against Behaviourism, Cognitivism, and Humanism, and arriving at cognitive apprenticeship as the strongest fit, was the most rigorous part of the preparation process. It produced a genuine insight: Owen\'s barrier is cognitive, not social, which shifted the entire theoretical lens (Fig. A6) and exposed how easily a surface-level theory choice can misalign a lesson\'s scaffolding design. Having completed placement, I could evaluate these decisions against what I know classrooms actually feel like, and this sharpened both my confidence and my caution. At the same time, my tendency to hyperfixate on details, such as scripting routines, perfecting SMART wording, and deliberating between theories, mirrors the over-preparation pattern I identified in my Assessment 1 reflection ((Duchesne et al., 2022)). On placement, I discovered that scripting added "unnecessary pressure and rigidity" and that the classroom\'s dynamic nature requires flexibility. The gap between structured preparation and responsive teaching is not a failure in the process; it is the space where professional judgement develops, where knowing *which* strategies suit *which* learners becomes more than theoretical ((Kennedy et al., 2022, p. 9; Churchill et al., 2025, p. 218)). The cross-ability grouping decision, for instance, was not a default choice but a deliberate response to the lesson objective: the task has no single right answer, so students with different strengths can contribute without one dominating ((Whitton et al., 2016, p. 195; Fig. A8)).',
      ],
      artefacts: [
        {
          ref: 'A6', title: 'Theory Comparison', caption: 'Four theories evaluated against Owen\'s identified needs.', kind: 'table',
          content: {
            table: {
              headers: ['Theory', 'Fits Owen\'s Needs', 'Limitation'],
              rows: [
                ['Behaviourism', 'Explicit instruction, reinforcement, structure', 'Owen\'s challenge is cognitive, not behavioural'],
                ['<strong>Cognitivism ✓</strong>', '<strong>Cognitive apprenticeship makes thinking visible; scaffolding fades; visual encoding leverages his strength</strong>', '<strong>Selected: best explains the scaffolding design</strong>'],
                ['Humanism', 'Belonging, high-status role, interest connections', 'Owen needs explicit direction, not non-interventionist approach'],
                ['Social Constructivism', 'Co-construction through group interaction', 'Frames the group format but does not explain cognitive scaffolding'],
              ],
            },
          },
        },
        {
          ref: 'A7', title: 'Evidence → Needs Chain', caption: 'From observed behaviour to identified teaching response.', kind: 'table',
          content: {
            table: {
              headers: ['Characteristic', 'Barrier for This Lesson', 'Need'],
              rows: [
                ['Struggles to independently infer character emotions', 'Cannot complete AC9E3LE02 without scaffolding', 'Explicit teaching of emotion vocabulary using visual references'],
                ['Withdraws from unstructured group interaction', 'Will withdraw if process feels unpredictable', 'Defined role, structured turn-taking, visual schedule'],
                ['Engages through visual-categorical approaches', 'Without scaffolding, will describe events not emotions', 'Prompt cards with sentence starters and binary-choice options'],
              ],
            },
          },
        },
        {
          ref: 'A8', title: 'Three-Learner Design', caption: 'Owen, Marcus, and Priya: same theory, different scaffolding.', kind: 'table',          content: {
            table: {
              headers: ['', 'Owen (PROFILE)', 'Marcus (Novice)', 'Priya (Advanced)'],
              rows: [
                ['<strong>Snapshot</strong>', 'Cannot infer emotions; literal processing; visual-categorical strength', 'Limited emotion vocab; comfortable after hearing peers', 'Above level; identifies emotions readily; risks disengaging'],
                ['<strong>Theory</strong>', 'Cognitivism (cognitive apprenticeship)', 'Cognitivism (information processing)', 'Cognitivism (metacognition)'],
                ['<strong>Strategies</strong>', 'Think-aloud, emotion chart, prompt cards, binary prompts', 'Sentence starters, card-writer role, repetition', 'Discussion-starter role, extension prompts'],
              ],
            },
          },
        },
      ],
    },

    // ── 04 · Analysis ───────────────────────────────────────────────────
    {
      id: 'analysis',
      num: '04',
      eyebrow: 'Gibbs · Analysis',
      title: 'Why my thinking changed',
      subtitle: 'Theory, cognitive overload, and relationships',
      epigraph: 'Preparation is iterative, not perfectable.',
      weight: 'heavy',
      body: [
        'Preparing this lesson plan for the second time has confirmed something my placement only hinted at: theory reveals complexity, not simplicity. The SMART objective seemed like a single sentence until verb surgery exposed how much sits beneath it: Bloom\'s levels, scope decisions, the distinction between "discuss" as an oral verb requiring observational evidence and "describe" as a written verb suited to an exit ticket ((Churchill et al., 2025, p. 222)). Similarly, choosing a theoretical lens through the PROFILE process produced a genuine shift, from Social Constructivism to Cognitivism, but also revealed that classrooms operate under multiple theories simultaneously. The final lesson plan acknowledges this: Cognitivism drives the scaffolding, but humanist principles shape the roles, and the group format enables co-construction ((Duchesne et al., 2022, pp. 230–240; Fig. A9)), confirming that educators are curriculum creators, not document-deliverers ((Gobby, 2022, p. 50)).',
        'What I did not anticipate is that the preparation process itself can create the cognitive overload it aims to prevent. When I fixate on whether my SMART objective captures every element, I experience the same overwhelm I am trying to manage for Owen ((AERO, 2023b, p. 14; Fig. A10)). The irony is instructive: preparation designed to manage complexity becomes a source of overload when perfectionism takes hold. On placement, my mentor observed that I was "naturally quite anxious" during early lessons but "appeared relaxed and enjoying the class and teaching" by the second week. What changed was not the quality of my planning but my willingness to let go of the script and respond to what was happening in front of me. Attribution Theory helps explain this: I was attributing my early struggles to personal inadequacy rather than recognising that "practice makes practice" ((Britzman, 2003, as cited in Churchill et al., 2025, p. 209)) and that preparation is iterative, not perfectable ((Duchesne et al., 2022)). This process of questioning my own assumptions about readiness is what Down (2022) calls critically reflective practice: examining familiar situations in an unfamiliar way.',
        'The most important lesson, however, came from something Module 2 addresses only indirectly: relationships. My mentor rated me "Exceeds expectations" across every relationship standard: building respect, learning names, identifying needs through observation. On placement, I learned that routines only function when students already trust you, and that establishing mutual respect early prevents the need for repeated correction later. The AERO handbook acknowledges that "trust and positive teacher-student relationships are built on the structure, predictability, reliability and dependability provided by routines" ((Bennett, 2020, as cited in AERO, 2024a, p. 10)), but my experience suggests the reverse is equally true: routines depend on the trust you build first ((Kennedy et al., 2022)).',
      ],
      artefacts: [
        {
          ref: 'A9', title: 'Strategy-Theory Matching', caption: 'Ten lesson strategies mapped to the theory that justifies each.', kind: 'table',
          content: {
            table: {
              headers: ['Strategy', 'Theory'],
              rows: [
                ['Explicit Teaching (Emotion Vocabulary)', 'Behaviourism'],
                ['Worked Example / Think-Aloud', 'Cognitivism'],
                ['Guided Practice (Prompt Cards)', 'Cognitivism'],
                ['Visual Supports (Emotion Chart, Schedule)', 'Cognitivism'],
                ['Sentence Starters', 'Cognitivism'],
                ['Defined Roles', 'Behaviourism'],
                ['Extension Prompts for Priya', 'Humanism'],
                ['High-Status Role for Owen', 'Humanism'],
                ['Creative Application (Monster Box)', 'Social Constructivism'],
                ['Cross-Ability Grouping', 'Social Constructivism'],
              ],
            },
          },
        },
        {
          ref: 'A10', title: 'Information Processing Map', caption: 'Owen: where cognitive overload occurs and how the lesson addresses it.', kind: 'table',
          content: {
            table: {
              headers: ['Memory Stage', 'Where Overload Occurs', 'Lesson Strategy'],
              rows: [
                ['Sensory → Working Memory', 'Multiple verbal instructions without visual support; noisy environments', 'Visual schedule card, advance warnings, small-group format'],
                ['Working Memory → Processing', 'Holding story event + character action + implied emotion + real-world parallel simultaneously', 'Prompt cards chunk into 4 sequential steps; binary prompts when needed'],
                ['Working Memory → Long-Term', 'Difficulty connecting to emotional schemas not yet built', 'Explicit emotion vocab builds schema first (I Do), guided practice connects (We Do)'],
              ],
            },
          },
        },
        {
          ref: 'A11', title: 'Theory Justification', caption: 'Why Cognitivism, not Social Constructivism.', kind: 'notes',
          content: {
            text: 'Cognitivism, specifically cognitive apprenticeship ((Duchesne et al., 2022, p. 240)), selected because Owen\'s core barrier is cognitive: he cannot infer implied character emotions from text. The think-aloud makes the invisible reasoning process explicit; the emotion chart provides a visual encoding pathway leveraging his strongest cognitive channel; prompt cards scaffold the multi-step process and fade as competence develops. However, this is not purely cognitivist: high-status roles support belonging (humanist), and the group discussion enables co-construction. The lens is Cognitivism because it explains the scaffolding design addressing Owen\'s barrier; the group supports but does not drive the learning.',
          },
        },
      ],
    },

    // ── 05 · Conclusion ─────────────────────────────────────────────────
    {
      id: 'conclusion',
      num: '05',
      eyebrow: 'Gibbs · Conclusion & Action Plan',
      title: 'Preparation is necessary but not sufficient',
      subtitle: 'Two actions for placement',
      epigraph: 'Redirecting self-criticism toward student learning.',
      mode: 'video',
      body: [
        'Preparation is necessary but not sufficient. My strongest teaching on placement came from being present, not from better planning. My self-criticism must be redirected from monitoring my own performance toward monitoring student learning.',
        '**Action 1:** Use the observational checklist as an anchor for presence, recording what students do rather than evaluating my own delivery ((Kennedy et al., 2022, p. 7)).',
        '**Action 2:** Prioritise learning every student\'s name, building rapport, and establishing mutual expectations in the first week ((Peddie et al., 2024, p. 10)).',
      ],
      artefacts: [],
      video: { label: 'Reflection clip 05', subtitle: 'Two actions: focus outward, relationships first.', youtube: '3iQvr6Su0L0' },
    },

    // ── 06 · CC 1.3 ─────────────────────────────────────────────────────
    {
      id: 'content-1-3',
      num: '06',
      eyebrow: 'Core Content · 1.3',
      title: 'Scaffold fading, worked examples, and memory recombination',
      subtitle: 'How the lesson plan supports novice and advanced learners',
      epigraph: 'The connection itself is a novel product of recombination.',
      body: [
        'The lesson plan\'s developmental phase demonstrates a deliberate progression from scaffolded to independent practice. The worked example makes the multi-step reasoning process (text → emotion → connection) visible through a teacher think-aloud, cognitive apprenticeship in action ((Duchesne et al., 2022, p. 240)). During guided practice, prompt cards scaffold each step explicitly: "This character feels...", "Someone might feel this when..." Owen uses the emotion chart to identify the emotion; Marcus hears peers model before contributing; Priya receives extension prompts pushing toward evaluation. Scaffolds fade across the lesson: the think-aloud is removed first, then sentence starters for Priya, while Owen\'s visual supports remain ((AERO, 2024b, p. 5)). The connection students produce, linking emotion vocabulary, character experience, and personal memory, is itself a novel product of memory recombination, not simple recall ((AERO, 2023b, p. 22)). This aligns with how knowledge is acquired through predictable progression patterns, building from foundational concepts to more complex applications ((AERO, 2025, p. 3)).',
      ],
      artefacts: [
        {
          ref: 'A13', title: 'Worked Example', caption: 'Four prompt cards with teacher think-aloud.', kind: 'table',
          content: {
            table: {
              headers: ['Card', 'Prompt', 'Teacher Think-Aloud'],
              rows: [
                ['1', 'This character feels...', '<strong>Worried.</strong> I know because the story says Archie couldn\'t sleep and kept thinking about his new school.'],
                ['2', 'Someone might feel this when...', '<strong>They start at a new school and don\'t know anyone.</strong> I\'m thinking of a real situation, not repeating the story.'],
                ['3', 'The body might...', '<strong>Get butterflies in the tummy, or hands might feel sweaty.</strong> I\'m thinking about what worry looks like on the outside.'],
                ['4', 'You could try...', '<strong>Taking three deep breaths and saying hello to one person.</strong> Something concrete and doable.'],
              ],
            },
          },
        },
        {
          ref: 'A14', title: 'Gradual Release', caption: 'Four rounds: maximum to independent support.', kind: 'diagram',
          content: {
            table: {
              headers: ['Round', 'Support Level', 'What Changes'],
              rows: [
                ['1', 'Maximum: teacher prompts, directs Owen to chart, provides choices', 'Full teacher guidance'],
                ['2', 'Reduced: Priya reads starter, teacher observes before intervening', 'Teacher steps back'],
                ['3', 'Minimal: students generate responses with group discussion only', 'Teacher monitors'],
                ['4', 'Independent: students discuss and record with minimal teacher input', 'Students lead'],
              ],
            },
          },
        },
        {
          ref: 'A15', title: 'Memory Toolbox', caption: 'What each learner can and cannot yet access for recombination.', kind: 'table',
          content: {
            table: {
              headers: ['Student', 'Can Access', 'Cannot Yet Access', 'Teaching Response'],
              rows: [
                ['Owen', 'Factual recall, visual categorisation', 'Emotional schemas, social inference', 'Build schema explicitly via emotion chart + worked example'],
                ['Marcus', 'Basic emotion vocab, embodied knowledge', 'Nuanced terms, connection language', 'Sentence starters + repeated vocabulary exposure'],
                ['Priya', 'Rich vocab, text-to-self strategies', '(Can recombine flexibly)', 'Extension prompts toward evaluation'],
              ],
            },
          },
        },
      ],
    },

    // ── 07 · CC 3.1 ─────────────────────────────────────────────────────
    {
      id: 'content-3-1',
      num: '07',
      eyebrow: 'Core Content · 3.1',
      title: 'The four-step transition routine',
      subtitle: 'Rules, routines, and reducing cognitive load',
      epigraph: 'Students know what to do without guessing.',
      body: [
        'The lesson plan includes a four-step transition routine (Appendix D) designed to move Owen, Marcus, and Priya from their desks to the small-group table. Each step (stop, push in chair, walk quietly, sit in named seat) has a matched visual icon and verbal cue, displayed on a laminated card at the group table. The routine is explicitly taught using AERO\'s five-step process: introduce, model, practise with support, independent, reinforce ((AERO, 2023a, p. 1)). Breaking the routine into discrete steps allows students to "master the routine and commit it to long-term memory" ((Lemov, 2021, as cited in AERO, 2023a, p. 2)), reducing cognitive load by providing predictability so students know what to do without guessing, freeing working memory for the lesson content ((AERO, 2024a, p. 3)). Owen receives the visual schedule card one minute early as differentiated advance warning. Establishing positive teacher-student relationships through consistent routines creates the trust and predictability that underpin effective classroom management ((Peddie et al., 2024, p. 10)).',
      ],
      artefacts: [
        {
          ref: 'A16', title: 'Transition Routine', caption: 'Four steps with matched visual icons.', kind: 'table',
          content: {
            table: {
              headers: ['Step', 'Action', 'Visual Icon'],
              rows: [
                ['1', 'Stop current work', 'Stop sign'],
                ['2', 'Push in chair', 'Chair'],
                ['3', 'Walk quietly to blue table', 'Walking figure'],
                ['4', 'Sit in named seat, show ready bodies', 'Checkmark'],
              ],
            },
          },
        },
        {
          ref: 'A17', title: 'Explicit Teaching Plan', caption: 'AERO five-step process for teaching routines.', kind: 'document',
          content: {
            table: {
              headers: ['Step', 'Action'],
              rows: [
                ['1. Introduce', 'Explain what will happen and why'],
                ['2. Model (I do)', 'Walk through the four steps, narrating each one'],
                ['3. Practise (We do)', 'Students try while I prompt and correct'],
                ['4. Independent (You do)', 'Students complete without prompting'],
                ['5. Reinforce', 'Specific praise each session'],
              ],
            },
          },
        },
      ],
    },

    // ── 08 · Placement Context ──────────────────────────────────────────
    {
      id: 'context',
      num: '08',
      eyebrow: 'Placement Context',
      title: 'Dryandra Primary School, Mirrabooka',
      subtitle: 'Preparing for the school I already know',
      epigraph: 'Diversity is the starting point, not the exception.',
      body: [
        'Dryandra Primary School is a government primary school in Mirrabooka, WA, with an ICSEA of 883, placing it at the 8th percentile nationally ((ACARA, n.d.)). Seventy-three per cent of students have a language background other than English, and 13 per cent identify as Indigenous ((ACARA, n.d.)). Sixty-nine per cent of students fall in the bottom quarter of socio-educational advantage.',
        'This context directly shapes my lesson planning decisions. The high LBOTE population means that the explicit vocabulary teaching, visual supports, and sentence starters in my lesson plan are not accommodations for Owen alone; they are essential for the school community. Kennedy et al. (2022) note that recognising diversity is challenging for new teachers, who may be more focused on homogeneity and control. At Dryandra, diversity is the starting point, not the exception. McGregor and Mills ((2022)) remind us that students bring knowledge in their virtual schoolbags that mainstream schooling does not always value.',
        'The school\'s Positive Behaviour Support Program aligns with my CC 3.1 routine design: both prioritise explicitly taught expectations, consistent reinforcement, and predictable structure ((AERO, 2023a; Dryandra Primary School, n.d.)). My Action 2, prioritising relationships and mutual expectations in the first week, ensures I contribute to this established system rather than conflicting with it. The small school size (176 students, 13:1 ratio) makes the small-group withdrawal format of my lesson logistically realistic, shifting the teacher\'s role from director to monitor of student learning ((Killen, 2016, p. 185)). The WA English scope and sequence ((SCSA, 2024)) confirms that AC9E3LE02 sits within a clear Year 2 to Year 4 progression, ensuring the lesson content is appropriately pitched for Dryandra\'s Year 2/3 class.',
      ],
      artefacts: [
        {
          ref: 'A12', title: 'Enrolment & LBOTE Trends', caption: 'Dryandra Primary School, 2014–2025 (ACARA, n.d.).', kind: 'diagram',
          content: {
            text: '**2025:** ICSEA 883 (8th percentile), 69% SEA bottom quarter, 73% LBOTE, 13% Indigenous, attendance 89% (Indigenous 77%). Enrolment has halved since 2014 while LBOTE has risen steadily.',
          },
        },
        {
          ref: 'A12b', title: 'SEA Distribution', caption: 'School vs national: 69% of students in the bottom SEA quarter (ACARA, n.d.).', kind: 'diagram',
          content: {},
        },
        {
          ref: 'A12c', title: 'Attendance Rates', caption: '2025: Indigenous attendance 12 points below overall; only 37% attending 90%+ (ACARA, n.d.).', kind: 'diagram',
          content: {},
        },
        {
          ref: 'A13N', title: 'NAPLAN Year 3 Results', caption: 'New scale (2023–2025). Year 3 dipped in 2024, recovered in 2025 (ACARA, n.d.).', kind: 'diagram',
          content: {},
        },
      ],
    },
  ];
})();
