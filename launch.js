// Paper-specific lessons for the original 28 December edition.
const launchStories = {
 "10.1371/journal.pone.0363323": {
  "story": {
   "icon": "tree",
   "analogy": "A shrinking patch of shade",
   "headline": "Can protection rise while a forest loses ground?",
   "slides": [
    [
     "High noon",
     "You have ten picnic mats.",
     "A group of friends is meeting in a park. Each family needs shade, and the weather forecast says the afternoon will get hotter. You arrive early to mark the cool spots. Some lie inside a fenced garden. The rest are scattered across the lawns outside."
    ],
    [
     "Cool enough",
     "What makes a spot usable?",
     "A shaded spot on a steep rock is useless for a picnic. All the important conditions must overlap. A tree also needs a particular combination of conditions to grow. Scientists call a place that meets those needs suitable habitat. Each kind of pine has its own requirements."
    ],
    [
     "Soil > Weather > Terrain",
     "The fence stays put.",
     "Think of the fence as a nature reserve. Shift the weather and the usable spots move. The researchers estimated where different pines could live using local climate, soil, terrain and land cover. Then they asked where those combinations might occur under two possible futures."
    ],
    [
     "4 becomes 3",
     "The picnic gets crowded.",
     "Imagine ten usable spots today, four inside the fence. Later only five spots stay cool enough, three inside. The share inside has jumped from forty to sixty percent. Count the shaded spots inside the garden again. You have actually lost one."
    ],
    [
     "Your turn",
     "Can a perfect score hide a loss?",
     "Tomorrow only two usable spots remain, both inside. What percentage is protected now? How many families could still have a picnic compared with the first day?~Every remaining spot is protected. Yet only two families fit, down from ten across the park. The percentage answers where the surviving spots are, while the count tells you how many survived."
    ],
    [
     "Uphill",
     "A pine cannot pick up its mat.",
     "A family can walk to a new patch of shade. A forest shifts over generations as seeds reach new places and seedlings survive. Some species may run into unsuitable soil. A tree already near a mountain summit can run out of higher ground."
    ]
   ],
   "why": "Conservation teams use maps to decide where to focus limited resources. A percentage alone can make the same network of reserves appear increasingly successful as the habitat around it disappears.",
   "method": "The researchers combined predictions from Maxent models, which use known locations and environmental conditions to estimate where a species could find suitable conditions. They compared the present with the 2070s under a lower-emissions pathway and a much higher-emissions one, then looked at overlap with protected areas.",
   "result": "Highland species faced steep shifts upslope. For two northern species, the obstacles differed. Soil limited one, winter temperatures another. The models projected almost no suitable area left for Pinus cernua. Remaining suitable habitat increasingly overlapped high ground already within reserves.",
   "limit": "The map describes potential habitat. It cannot tell us exactly which trees will survive, where seedlings will establish or whether seeds can cross a particular barrier. Local monitoring would help check those predictions.",
   "kind": "Biology",
   "demo": "Suitable ground → seed arrival → establishment",
   "explain": "Imagine an empty hillside with the right soil and weather. A pine still needs a seed to arrive and a seedling to take root. Those are separate events. Finding the right environmental conditions answers only the first part of the question.",
   "basis": "Abstract",
   "editorial": true
  },
  "term": "Habitat suitability",
  "teach": "Le and colleagues modelled six endangered pines in Vietnam. By the 2070s, both emissions scenarios projected major losses for all six. A greater fraction of the remaining suitable land could lie within reserves even as the total suitable area inside them shrinks.",
  "apply": "A reserve report shows coverage climbing from half to three quarters. Ask for the areas in hectares. If suitable land fell from 100 hectares to 40, protected suitable land fell from 50 to 30 hectares.",
  "quiz": [
   "What should accompany a protected percentage?",
   "The total area still suitable.",
   "Only the number of named reserves.",
   "Multiplying the share by the remaining suitable area reveals how much habitat actually lies inside reserves."
  ]
 },
 "10.1097/aco.0000000000001729": {
  "story": {
   "icon": "gauge",
   "analogy": "An overconfident delivery app",
   "headline": "Can a model rank risk correctly and still get the odds wrong?",
   "slides": [
    [
     "Running late",
     "Your parcel has an 80% chance of arriving late.",
     "The courier app puts your delivery at the top of its list of likely delays. You have to decide whether to stay home. Is being first on that list enough to tell you how seriously to take the eighty percent on the screen?"
    ],
    [
     "Two promises",
     "A list and a number.",
     "A ranking tells us which of two parcels looks more likely to be late. A probability describes how often something should happen across similar predictions. Calibration means checking those promises against what happens in groups of real deliveries."
    ],
    [
     "Score > Group > Count",
     "Move from deliveries to surgery.",
     "Here the parcel is a prediction made for a patient, and a delay stands for a specific complication. A model might separate higher-risk patients from lower-risk patients yet give both groups misleading numbers. That distinction runs through this review of cardiac surgery research."
    ],
    [
     "80 versus 40",
     "Count the delays.",
     "Imagine a hundred deliveries labelled eighty percent likely to be late. Forty arrive late. In another hundred labelled twenty percent, ten arrive late. The first group really was riskier. But the app exaggerated the delay rate in both groups."
    ],
    [
     "A new city",
     "Would you trust the same percentages in Kisumu?",
     "Suppose the app fixes its estimates using Nairobi routes. It now gets the average right there. What could happen if the delivery network in another city has a different mix of roads, traffic and distances?~The same scores could correspond to different delay rates. Test fresh predictions against actual outcomes there. This is external validation, checking performance beyond the setting that shaped the model."
    ],
    [
     "New information",
     "A prediction can change mid-journey.",
     "A traffic update changes a delivery estimate. Clinical models can also incorporate information that arrives over time. Surgery brings much more serious consequences, and the usefulness of a warning depends on when it arrives, what it measures and whether a team can act."
    ]
   ],
   "why": "Clinicians need to know both who might experience complications and whether a stated chance is dependable. A model can improve one of these abilities while leaving the other uncertain.",
   "method": "The authors examined work on conventional risk scores, machine learning, deep learning and language models around heart surgery. They considered established scores such as EuroSCORE II, approaches that update as information arrives and systems that process written reports. This paper reviews other research.",
   "result": "The review highlighted changing estimates that combine several data types for outcomes including acute kidney injury and confusion after surgery. Language models showed promise in organising information, but results varied with the wording of requests and studies rarely reported calibration.",
   "limit": "Better ranking alone cannot establish that deploying a model improves outcomes. That calls for testing in new hospitals, checking uncertainty and studying how care teams respond to predictions.",
   "kind": "Math",
   "demo": "Observed rate = 40 ÷ 100 = 40%",
   "explain": "In the imaginary high-risk delivery group, subtract the observed rate from the predicted rate. Eighty minus forty gives a gap of forty percentage points. Repeat for several prediction bands. An average across all groups can conceal opposite errors in different bands.",
   "basis": "Abstract",
   "editorial": true
  },
  "term": "Calibration",
  "teach": "Kim and colleagues reviewed AI for cardiac surgery risk assessment. They found modest gains in separating patients by risk, alongside frequent calibration problems and little testing in other settings. They also examined the different job of extracting information from clinical text.",
  "apply": "A weather app flags 50 days with a 60% chance of rain. Rain falls on 30 of those days. That band matches its promise. To assess whether the app can rank days, compare it with days assigned lower chances.",
  "quiz": [
   "A score orders cases well. What still needs checking?",
   "Whether predicted chances match event rates.",
   "Whether sorting the scores again gives the same order.",
   "A stable ranking can coexist with systematically inflated probabilities."
  ]
 },
 "10.2147/amep.s651847": {
  "story": {
   "icon": "class",
   "analogy": "A cooking course review",
   "headline": "Does a five-star workshop mean you learned more?",
   "slides": [
    [
     "Five stars",
     "Your first chapati is a triangle.",
     "Yesterday you gave a cooking class a glowing review. You left sure you could roll a perfectly round chapati. This morning, alone with the dough, the result has corners. Which part of yesterday’s review would you change, if any?"
    ],
    [
     "Three questions",
     "Separate the things you rated.",
     "Did you enjoy the class? Do you feel more capable? Can you demonstrate the skill? Each question measures something different. The first two ask you to describe your experience. The third needs a task and a way to judge the result."
    ],
    [
     "Enjoy > Report > Compare",
     "Hand out a survey.",
     "Imagine asking every cook to rate the instructor and how much they believe they improved. Pair each person’s two ratings. If people with higher ratings on one question tend to give higher ratings on the other, we call that a positive correlation."
    ],
    [
     "One pair each",
     "Line up three imaginary cooks.",
     "One gives enjoyment and perceived improvement two stars each. Another gives both four. The last gives both five. The two ratings move together perfectly in this small example. You still have no idea whose chapati would come out round."
    ],
    [
     "Blind tasting",
     "What would change your mind?",
     "A chef receives three unlabelled plates and scores them very differently from the students’ ratings. Does that erase the relationship between the two survey questions? What new question did the chef answer?~The survey ratings still move together. The chef measured performance on a task. To measure improvement, the chef would also need comparable work from before the class."
    ],
    [
     "Same pen",
     "One mood can colour several answers.",
     "Enthusiasm could lift both ratings. Learning could also make a workshop more satisfying. A single questionnaire leaves these possibilities tangled. In the actual study, faculty members reported their own perceived changes in knowledge, skills and performance."
    ]
   ],
   "why": "Workshop organisers can collect feedback before people leave the room. Establishing what those people do differently once back at work takes more time and a different kind of evidence.",
   "method": "At King Saud bin Abdulaziz University for Health Sciences, the questionnaire used eight satisfaction items and six items each for perceived knowledge, skills and performance. The author examined relationships separately and then used regression to examine them together.",
   "result": "The reported correlations with satisfaction were 0.720 for knowledge, 0.685 for skills and 0.649 for performance. Only knowledge retained statistical significance in the joint model. The ratings overlapped substantially, making their individual contributions difficult to separate.",
   "limit": "The same people supplied the ratings at one point in time. Neither the direction of the relationship nor an objective change in teaching can be established. A follow-up with independent ratings of teaching would address a different question.",
   "kind": "Statistics",
   "demo": "r = 0.720   ≠   72% better",
   "explain": "The letter r measures how closely two measures move together along a straight line. Its scale runs from minus one to plus one. A positive value here means higher satisfaction tended to accompany higher perceived knowledge. It gives no percentage change in skill.",
   "basis": "Abstract",
   "editorial": true
  },
  "term": "Self-reported learning",
  "teach": "Alhassan surveyed 131 participants in faculty development activities. More satisfied participants tended to report greater gains on all three dimensions. The survey could show how responses travelled together, while actual changes in teaching remained untested.",
  "apply": "You run a spreadsheet class. Collect satisfaction ratings, then ask learners to clean an unfamiliar spreadsheet independently. Compare that task with a similar one completed before class. The survey tells you about experience, the tasks about performance.",
  "quiz": [
   "Which observation best tests whether skill changed?",
   "Independently scored comparable tasks before and after.",
   "An extra question about confidence after class.",
   "Repeated performance measures address change directly. Other explanations for that change may still need a comparison group."
  ]
 },
 "10.1186/s13584-026-00803-x": {
  "story": {
   "icon": "map",
   "analogy": "Three road diaries",
   "headline": "What can a ward record tell us about planning for end-of-life care?",
   "slides": [
    [
     "Three routes",
     "Draw a journey from yesterday’s notes.",
     "You have three travel diaries. One has a clear arrival time. The second describes long stretches of progress broken by unexpected stops. The third records a gradual slowing of pace. Which traveller would have found it easiest to arrange a pickup?"
    ],
    [
     "Over time",
     "A route has a shape.",
     "A trajectory is the path something takes over time. Illness can change gradually or in sudden episodes. A label like frailty describes vulnerability to setbacks. It cannot tell you exactly what will happen to a particular person or when."
    ],
    [
     "Records > Groups > Compare",
     "Read the entries backwards.",
     "Instead of asking people to start a diary today, the researchers read records already written. They grouped people by patterns linked to cancer, organ failure or frailty. Then they checked which conversations, decisions and events had been documented for each group."
    ],
    [
     "A blank line",
     "What does an empty box mean?",
     "Imagine two travel diaries. One says a pickup was discussed. In the other, that box is empty. Perhaps the conversation never happened. Perhaps it happened by phone and nobody recorded it. The notes give you stronger evidence about documentation than about every conversation."
    ],
    [
     "Equal visits",
     "Count the visits. Then look closer.",
     "Two teams each check in with a traveller ten times. Only one writes down a plan for arrival. Would the equal number of visits let you conclude both travellers had the same chance to talk through their preferences?~No. Contact counts tell you how often someone was seen. They leave out the timing, what was discussed, whether it was understood and whose wishes were recorded."
    ],
    [
     "Personal choices",
     "This is where the journey comparison ends.",
     "End-of-life care concerns individual values and preferences. People may want very different things. A difference between groups can prompt closer investigation of documentation and communication. It cannot tell us what the right choice was for a particular person."
    ]
   ],
   "why": "A unit providing prolonged nursing support may also care for many people near the end of life. The researchers asked how much of this care took place there and whether documented planning and outcomes varied with the course of illness.",
   "method": "The team screened 1,793 people who had stayed at least seven days between May 2024 and May 2025. They identified 673 who met the study criteria. Of those, 372 were in the cancer group, 214 in the frailty group and 87 in the organ failure group. The team compared records and adjusted for measured differences.",
   "result": "Of those 673 people, 437 died in the unit and 188 were transferred to acute care. Records indicated advance care planning conversations for 69.5%. For frailty compared with cancer, the adjusted odds ratio for Allow Natural Death status was 0.44. For attempted resuscitation among deaths in the unit, it was 4.76.",
   "limit": "The study looked back at one provider network and excluded shorter stays. The records cannot establish that the illness trajectory caused differences in care or whether decisions matched individual wishes. Interviews could help explore that gap.",
   "kind": "Statistics",
   "demo": "Odds = events ÷ non-events",
   "explain": "In an imaginary group of ten people with two recorded events, the probability is two out of ten. The odds are two to eight. An odds ratio compares two sets of odds. Multiplying a probability by 4.76 would misread the result in this paper.",
   "basis": "Abstract",
   "editorial": true
  },
  "term": "Illness trajectories",
  "teach": "Klahr and colleagues reviewed eight complex nursing care units in Israel. Compared with the cancer group, people with frailty had lower adjusted odds of documented Allow Natural Death status. Among people who died on the unit, those with frailty had higher adjusted odds of attempted resuscitation.",
  "apply": "A team audits 40 records and finds 30 signed entries. That establishes a documentation rate of 75%. To learn how people experienced the conversations, the team could separately invite them to describe what they understood and whether they felt heard.",
  "quiz": [
   "Why specify who died in the unit?",
   "That group defines the resuscitation comparison.",
   "Everyone screened was included in that comparison.",
   "Changing the population changes the question. The reported comparison was restricted to people who died in the unit."
  ]
 },
 "10.3390/biomimetics11100762": {
  "story": {
   "icon": "pin",
   "analogy": "A lost ring on a beach",
   "headline": "How should a computer spend a limited number of guesses?",
   "slides": [
    [
     "One lost ring",
     "The tide is coming in.",
     "You dropped a ring on a beach. A detector can scan just twenty patches before the water reaches you. Five friends are ready to help. Would you put everyone near the entrance, or spread them across the sand first?"
    ],
    [
     "One scan",
     "Give each guess a score.",
     "Imagine the detector reports a stronger signal as you get closer. You can compare two patches, but you cannot see the entire signal map. Optimisation means searching for a choice with the best score. Your limit of twenty scans is the evaluation budget."
    ],
    [
     "Spread > Measure > Move",
     "Now use the trail.",
     "Each searcher remembers which way they moved. You also track how the centre of the whole group has shifted. The algorithm in the paper uses both kinds of movement to guide extra searches. It also tries to spread its initial guesses across the available space."
    ],
    [
     "20 scans",
     "Extra clues cost something.",
     "Imagine one team makes five starting scans and spends another five checking a promising direction. It has ten left. The other team makes five starting scans and skips the extra check. It has fifteen left. Both teams must finish within twenty total scans."
    ],
    [
     "Count again",
     "Which race was fair?",
     "One team announces a better signal after twenty rounds. It sometimes scanned two patches per round. The other team always scanned one. Can you tell which approach made better use of the detector?~Count every scan. The first team may have spent more than twenty. Compare the best signal each team had when both had used the same number of scans."
    ],
    [
     "More dimensions",
     "Add a dial for every decision.",
     "A beach position takes two coordinates. An investment mix can have many more moving parts because you choose a share for each asset. As the number of decisions grows, a search strategy that worked in a small space may lose its lead."
    ]
   ],
   "why": "Trying every possible allocation becomes difficult as choices multiply. The paper asks whether spreading the initial guesses and using information about their movement improves the search enough to justify the extra evaluations.",
   "method": "The researchers added a structured starting pattern and a direction based on individual and group movement to the Secretary Bird Optimizer. They tested 29 mathematical benchmark functions, examined the contributions of the two changes separately, varied a direction weight and studied five OR-Library portfolio problems.",
   "result": "In the 30-dimensional comparison against a field of eleven algorithms, the new method had the lowest average error on 14 functions. In a separate comparison of four methods, it ranked first at 50 dimensions and third at 100. The portfolio tests examined closeness to and coverage of a set of risk and return trade-offs.",
   "limit": "Performance on these mathematical problems depends on the number of dimensions, comparison methods and evaluation budget. The portfolio tests cannot establish future investment returns. That would require a separate evaluation over unseen periods with realistic costs.",
   "kind": "Pseudocode",
   "demo": "remaining = 20\nfor guess in proposed_guesses:\n    if remaining == 0: break\n    score = evaluate(guess)\n    remaining = remaining - 1",
   "explain": "This teaching sketch isolates the budget rule. Each guess is a possible solution. Evaluating it produces a score and spends one unit. Even a special follow-up guess must pass through the same counter. The paper’s actual search procedure also decides which guesses to propose.",
   "basis": "Abstract",
   "editorial": true
  },
  "term": "Optimisation under a budget",
  "teach": "Ma and colleagues changed how a search algorithm starts and uses movement. They counted extra evaluations against the same budget. Their method performed strongly in some benchmark settings, but its relative standing changed with the number of dimensions. They also tested portfolio search problems.",
  "apply": "Two delivery planners have time for 60 route simulations. One spends 12 comparing starting routes and two on each later refinement. It can afford 24 refinements. Compare both planners at 60 simulations, then check how often the result holds on new delivery maps.",
  "quiz": [
   "Why count extra direction checks?",
   "They consume evaluations that another method could spend elsewhere.",
   "They reveal how many assets a person should buy.",
   "A common budget makes search efficiency comparable. It cannot establish whether a portfolio will be profitable."
  ]
 }
};
