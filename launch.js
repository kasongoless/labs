// Paper-specific lessons for the original 28 December edition.
const launchStories = {
 "10.1371/journal.pone.0363323": {
  "story": {
   "icon": "tree",
   "analogy": "A shrinking patch of shade",
   "headline": "Can protection rise while a forest loses ground?",
   "slides": [
    [
     "Inside the fence",
     "Fact",
     "Researchers projected that suitable habitat for six endangered pines in Vietnam could shrink. A larger percentage of what survives could be inside reserves even while the amount inside gets smaller."
    ],
    [
     "Analogy",
     "Analogy",
     "A park has ten shady picnic spots. Four are inside a fenced garden. As the day heats up, shade disappears faster outside the fence than inside."
    ],
    [
     "Explanation",
     "Explanation",
     "The shade stands for land with the conditions a pine needs. The fence is the reserve boundary. To find the protected percentage, divide the suitable land inside the reserve by all suitable land. If the total shrinks faster, the percentage can rise even as trees lose space."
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
     "Late deliveries",
     "Fact",
     "A review of heart surgery risk models found that some could rank patients by risk reasonably well while giving unreliable percentages. A correct ranking can still leave the size of the risk unclear."
    ],
    [
     "Analogy",
     "Analogy",
     "A delivery app labels one group of orders 80% likely to be late and another group 20% likely. More orders in the first group arrive late. Does that tell you whether eighty in every hundred were late?"
    ],
    [
     "Explanation",
     "Explanation",
     "The order of the two groups tells you how well the app ranks risk. Checking each prediction against how often the event happens is called calibration. The same check matters when a model estimates the chance of a complication after surgery."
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
     "Fact",
     "In a survey of 131 workshop participants, people who liked the workshop more also tended to say they had learned more. The survey measured their impressions of learning."
    ],
    [
     "Analogy",
     "Analogy",
     "Imagine three cooks leaving a chapati class. You ask each one to rate the lesson and then rate how much their chapati skills improved. You have two ratings from each cook, but you have yet to taste anything."
    ],
    [
     "Explanation",
     "Explanation",
     "The first rating represents satisfaction. The second represents perceived improvement. When both rise together, the ratings are positively correlated. To find out whether the cooks actually improved, you would also want to compare what they made before and after class."
    ],
    [
     "Three cooks",
     "Put each cook’s ratings side by side.",
     "The first cook gives the lesson two stars and their own improvement two stars. The next gives four stars for both. The third gives five for both. The two ratings move together perfectly. We still have no idea whose chapati would come out round."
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
     "Written plans",
     "Fact",
     "In records from eight complex nursing care units in Israel, people with frailty had lower adjusted odds of a documented Allow Natural Death decision than people with cancer."
    ],
    [
     "Analogy",
     "Analogy",
     "Two families keep travel diaries. Both may have discussed who would meet them on arrival. One wrote the arrangement down. The other left the page blank."
    ],
    [
     "Explanation",
     "Explanation",
     "The diary stands for the care record. An Allow Natural Death entry documents a decision about whether to attempt resuscitation. A missing entry cannot tell us everything a person wanted or what was discussed. The researchers could compare only what the records showed."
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
     "Twenty scans",
     "Fact",
     "A search program can appear faster because it checks more possibilities in each round. The researchers counted each check so that competing methods had the same allowance."
    ],
    [
     "Analogy",
     "Analogy",
     "You lose a ring on a beach. Two teams each have enough battery for twenty scans. One team spreads out and then scans again wherever the signal gets stronger. The other spends one scan per turn."
    ],
    [
     "Explanation",
     "Explanation",
     "Each patch of sand represents a possible solution. A scan is one evaluation, a check of how good that solution is. An extra scan might guide a team towards the ring, but it also uses part of the budget. Counting rounds alone hides that cost."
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
// Updated teaching scenes for the second edition. Original research records stay intact.
const revisedScenes = {
 "10.1177/22143602261512905": [
  [
   "Two routes",
   "Fact",
   "A review found that weather can affect people with nerve and muscle conditions in two ways. Heat can affect how some nerves and muscles work. Severe weather can also interrupt access to care."
  ],
  [
   "Analogy",
   "Analogy",
   "A concert can fall silent because a cable stops carrying sound or because a flooded road keeps the musicians away. The audience hears silence either way."
  ],
  [
   "Explanation",
   "Explanation",
   "The cable represents the signal travelling from a nerve to a muscle. A change in that signal is a direct effect. The flooded road stands for an indirect effect, such as losing transport to a clinic. The review found that the evidence varied by condition."
  ],
  [
   "Road closed",
   "Trace the interruption.",
   "Imagine a sound engineer tests the entire system before a concert. Every speaker works. A storm washes out the road and the musicians cannot reach the stage. In the same way, a damaged road can disrupt a person’s regular care even if the weather has no direct effect on their muscles."
  ],
  [
   "Your turn",
   "What would you check first?",
   "Two concerts were quieter than planned. You have a sound recording and a log showing which roads closed. Which record would tell you whether the crew could travel? Could it also tell you whether the microphone worked?~The road log helps investigate access. A recording tells you what reached the audience. Checking the equipment separately would help you distinguish the explanations. Both could be true."
  ],
  [
   "Two paths",
   "Where the concert analogy ends.",
   "A muscle is living tissue. Different diseases affect different links in the chain, and people can be exposed to several pressures at once. The useful part of the comparison is the question it leaves us with. Which pathway did a particular study actually measure?"
  ]
 ],
 "10.1186/s13321-026-01358-4": [
  [
   "Two apprentices",
   "Fact",
   "Researchers asked language models to predict how much product a chemical reaction would make. Some smaller models did especially well when shown a few examples. A second approach split the job between two programs."
  ],
  [
   "Analogy",
   "Analogy",
   "A baker keeps notes on how many loaves each batch produced. One apprentice reads the notes and predicts whether the next batch will produce many loaves or few. A second apprentice turns the notes into numbers and lets the baker decide."
  ],
  [
   "Explanation",
   "Explanation",
   "The loaves stand for the amount of product, called the yield. Like the first apprentice, a model can predict the yield directly. Or it can turn the recipe into a list of numbers called an embedding. Another program learns to predict from that list. Its score measures how well the pair works together."
  ],
  [
   "Three batches",
   "Try the first apprentice’s job.",
   "Two notes say “steady oven” and both batches produced many saleable loaves. One note says “power cut” and that batch produced few. You see a new note saying “steady oven”. Predicting a high yield from the three examples is called few-shot classification. You used examples to choose a category."
  ],
  [
   "Swap the task",
   "Which apprentice did the work?",
   "Imagine the second apprentice writes excellent numerical summaries. The program reading those summaries wins the contest. Does that result tell you how well the first apprentice would do if you asked for a label directly?~They are different tests. The program trained on the summaries may learn a useful boundary between groups even when a direct answer is unreliable. We need a separate score for each approach."
  ],
  [
   "Two scorecards",
   "A pattern is a starting point.",
   "Our bakery labels were deliberately simple. Real chemical records vary in what was measured and how completely it was recorded. A good score for classifying historical examples leaves open what will happen when the inputs or the source of the records change."
  ]
 ],
 "10.2196/110368": [
  [
   "The race clock",
   "Fact",
   "A review of 73 studies found that researchers used different time windows and different ways of preparing data to predict sepsis, a dangerous response to infection. That makes scores hard to compare."
  ],
  [
   "Analogy",
   "Analogy",
   "Two reporters predict who will win a race. One makes the call after two laps. The other waits until the final lap. Even with the same accuracy, the earlier forecast gives you more time to act."
  ],
  [
   "Explanation",
   "Explanation",
   "The laps stand for measurements collected over time. A number chosen to help a model predict an outcome is called a feature. A fair comparison asks both how the number was calculated and whether it was available when the forecast was due."
  ],
  [
   "Three laps",
   "When can you use an average?",
   "A runner takes 60 seconds, 60 seconds and then 75 seconds. After two laps the average is 60 seconds. After three it is 65, because the total of 195 seconds is divided by three. The later average includes a slowdown the first reporter could never have seen."
  ],
  [
   "Your turn",
   "What can the second reporter see?",
   "Suppose a prediction is meant to be made after lap two. The team uses the three-lap average as an input. Could a real commentator have calculated it at that point? Why would the result look unusually good?~The last lap had yet to happen. Later information slipped into the forecast. This is called leakage. A score can look impressive even though the same inputs would be impossible to obtain at the promised time."
  ],
  [
   "No finish line",
   "Real records arrive unevenly.",
   "On a track everyone passes the same painted line. In hospital records, measurements may be taken at different times for different reasons. Researchers can even use different definitions for when sepsis begins. That makes a single league table of models difficult to interpret."
  ]
 ],
 "10.1371/journal.pone.0359627": [
  [
   "Above the roar",
   "Fact",
   "In a study of five Latin American presidential systems, stock returns differed across political groups and around elections. To interpret a market reaction, the researcher needed an estimate of what would normally happen."
  ],
  [
   "Analogy",
   "Analogy",
   "You hear a cheer from one football stand. The entire stadium was already roaring. To judge how much louder that stand became, you need to know how loud you would have expected it to be."
  ],
  [
   "Explanation",
   "Explanation",
   "The roar represents the usual market movement. Subtract the expected price change from the actual change and you get the part that surprised you. Researchers call this an abnormal return. Other news can also create a surprise on election day."
  ],
  [
   "Plus one",
   "Try a fictional market.",
   "Imagine a share rises three percent. The comparison model predicted a rise of two percent. Subtract the expected change from the observed change and you get a positive gap of one percentage point. That gap is often called an abnormal return."
  ],
  [
   "Your turn",
   "Can a rising price be disappointing?",
   "A second share rose by one percent. Its baseline predicted a rise of three percent. Is the abnormal return positive or negative? And what would you want to know before linking that gap to an election?~One minus three gives negative two percentage points. The price rose less than expected. Check the baseline and look for other news, such as an unexpected change in interest rates, before interpreting the gap."
  ],
  [
   "Crowds overlap",
   "A comparison is only as good as its assumptions.",
   "A stadium cheer could have several causes. Election news also arrives alongside changes in the economy. Looking at many elections can reveal a pattern, but a political label alone cannot tell us what would have happened under a different election result."
  ]
 ],
 "10.1187/cbe.26-02-0027": [
  [
   "A closed bridge",
   "Fact",
   "A paper on active learning argues that a class can look busy while some students have little influence on what the group learns. The author offers a way to examine that problem."
  ],
  [
   "Analogy",
   "Analogy",
   "A class plans a school bus route. Everyone draws a map. One quiet student spots a closed bridge, but the loudest student chooses the route without looking at anyone else’s map."
  ],
  [
   "Explanation",
   "Explanation",
   "The bridge is a fact the group needs. Drawing the route is the activity. Deciding whose drawing changes the plan is a question of power. These three parts explain why counting how many students took part can miss whose ideas were heard."
  ],
  [
   "Power",
   "Who gets to change the plan?",
   "Imagine the group collects four drawings but always hands the final decision to the loudest student. Everyone has completed the activity. Yet the person who noticed the bridge still has no influence. Participation counts alone would miss that difference."
  ],
  [
   "Your turn",
   "Does giving everyone a turn solve it?",
   "Suppose every student speaks for one minute. Afterwards the same person selects the original route without discussing the bridge. Which part of the activity changed? Which part stayed the same?~The speaking routine changed. Decision-making stayed concentrated. The group could also agree to test each route against the same list of obstacles and invite anyone to challenge the proposed choice."
  ],
  [
   "The bridge",
   "A framework gives you better questions.",
   "Look again at the student who spotted the bridge. What did they understand? How could they demonstrate it? Whose evidence shaped the final map? These questions give us three different ways to investigate the same classroom moment."
  ]
 ]
};
