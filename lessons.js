// Authored story frames. Each row contains a visual cue, headline and explanation. The tilde separates a prediction from its answer.
const lessons = {
 "transformer": {
  "icon": "chat",
  "slides": [
   [
    "Reading clues",
    "Fact",
    "A Transformer is a type of AI that can use clues from far away in a sentence to work out what a word means. This way of connecting words is called self-attention."
   ],
   [
    "Analogy",
    "Analogy",
    "A friend texts, “Meet me at the bank and bring your fishing rods.” You probably picture a river. Change “fishing rods” to “deposit slip” and you picture a different place."
   ],
   [
    "Explanation",
    "Explanation",
    "“Bank” stays the same. The clue that helps you interpret it changes. The model gives each clue a weight, meaning how much it contributes to the new description of “bank”. A stronger clue has more influence on that description."
   ],
   [
    "8 in 10",
    "Which word gets more weight?",
    "Imagine the model has ten votes to share between “fishing” and “meet”. It gives eight to “fishing” and two to “meet”. In this simplified example, “fishing” has four times as much influence on the description of “bank”."
   ],
   [
    "New clue",
    "Your friend changes the plan.",
    "The new message says, “Meet me at the bank to cash this cheque.” Which word would you give the most weight when deciding where to go?~“Cheque” is the strongest clue to a financial bank. It can guide the meaning of “bank” even though several words separate them."
   ],
   [
    "Several views",
    "One word can carry several clues.",
    "“Cheque” helps you find the place. “Me” helps you work out whom to meet. A Transformer can calculate several sets of weights at once. Each calculation is called an attention head. The model learns its own patterns, so a head may track several kinds of clues."
   ]
  ]
 },
 "bert": {
  "icon": "ticket",
  "slides": [
   [
    "Missing words",
    "Fact",
    "An AI system called BERT learned about language by trying to recover missing pieces of text. It could use clues on both sides of a gap."
   ],
   [
    "Analogy",
    "Analogy",
    "A ticket gets wet. You can still read “One ___ to Kisumu, window seat please.” The destination helps, but the words after it make a ticket for travel especially likely."
   ],
   [
    "Explanation",
    "Explanation",
    "The wet patch stands for a word the researchers deliberately hid. Because they kept the original sentence, they could check the model’s guess. Each mistake gave the model information it could use to improve its next guess."
   ],
   [
    "15 in 100",
    "How did BERT practise?",
    "Think of a page containing 100 pieces of text. A piece can be a word or part of a word. Researchers selected about 15 pieces as targets. They hid most of those, changed some and left a few visible. BERT tried to recover each original piece."
   ],
   [
    "Your turn",
    "“She booked a ___.”",
    "Add “with a window seat for the flight.” Then try “for two at the restaurant.” Would you fill the gap the same way?~“Seat” or “ticket” suits the flight. “Table” fits dinner. More than one guess may be sensible even though the exercise has one recorded answer."
   ],
   [
    "Two stages",
    "From practice to a job.",
    "First the model builds a general feel for how text fits together. That is pre-training. Next it practises a particular job, such as finding the answer in a passage, using examples marked by people. That second stage is fine-tuning."
   ]
  ]
 },
 "gpt3": {
  "icon": "receipt",
  "slides": [
   [
    "The order pad",
    "Fact",
    "A text generator called GPT-3 sometimes did better on a new task when it saw a few solved examples in the question. Its stored settings stayed the same."
   ],
   [
    "Analogy",
    "Analogy",
    "It’s your first shift at a café. The order pad says T+M for tea with milk and C+S for coffee with sugar. When someone asks for tea with sugar, you write T+S."
   ],
   [
    "Explanation",
    "Explanation",
    "The order pad is the prompt, the text the model can see while answering. The two orders show a pattern it can continue. This is called in-context learning. It works only as far as the examples make the rule clear."
   ],
   [
    "Two examples",
    "What did the pad teach you?",
    "Cover both completed orders and try writing tea with sugar. Now uncover T+M. You can infer the code for tea, but sugar is still a guess. Uncover C+S and you can combine two clues to write T+S. Each added example narrows the possibilities."
   ],
   [
    "Your turn",
    "A customer asks for cocoa.",
    "Coffee and cocoa both begin with C. Can the model know your café’s special code for cocoa from the first two orders?~No. Several rules fit the examples. Add an order showing the code for cocoa, then test it with a different extra."
   ],
   [
    "New order",
    "Take the pad away.",
    "A model given no examples is in a zero-shot test. One example makes it a one-shot test. A handful makes it a few-shot test. Comparing the same order with and without the pad shows how much the examples helped on that particular task."
   ]
  ]
 },
 "rag": {
  "icon": "book",
  "slides": [
   [
    "A timetable",
    "Fact",
    "A language model can look up relevant passages before it writes an answer. The researchers tested whether this helped it answer factual questions."
   ],
   [
    "Analogy",
    "Analogy",
    "You ask when the Sunday bus leaves. The booking clerk finds the right route in a timetable, follows the Sunday row and reads out the time."
   ],
   [
    "Explanation",
    "Explanation",
    "Finding the timetable is retrieval. Turning the row into a reply is generation. The model does both. It can fetch the wrong page or misread the right one, so checking the page and checking the reply are two different jobs."
   ],
   [
    "2 pages",
    "A good search can still mislead.",
    "Imagine page one says Friday at 8 pm. Page two says Sunday at 6 pm. Both pages name the right route. A search engine might return both. To answer correctly the writer must also notice which day you asked about."
   ],
   [
    "Your turn",
    "It’s Sunday. The reply says 8 pm.",
    "You can see the Sunday row in the material the system retrieved. Which step would you inspect first?~Start with how the answer was written. The right evidence reached the writer. Now check which row it used and whether it confused the days."
   ],
   [
    "Check twice",
    "Two questions for any answer.",
    "Did the system find the right source? Does the sentence it wrote follow from that source? A link makes this check possible. The researchers also measured how often an answer matched a reference exactly. That score answers a narrower question."
   ]
  ]
 },
 "qlora": {
  "icon": "box",
  "slides": [
   [
    "Fewer colours",
    "Fact",
    "Researchers used a method called QLoRA to adapt a text generator using much less computer memory. It kept a compact copy of the model fixed and trained a small set of extra adjustments."
   ],
   [
    "Analogy",
    "Analogy",
    "Imagine storing a large painting as a picture with just sixteen colours. To make a night version, you put a thin tinted sheet over it. You can adjust the tint while leaving the original picture alone."
   ],
   [
    "Explanation",
    "Explanation",
    "The limited palette stands for quantisation, storing each of many numbers with fewer possible values. The adjustable sheet stands for the adapter, the small part that learns the new task. Space saved on the picture leaves room to work on the sheet."
   ],
   [
    "16 codes",
    "Try four switches.",
    "One switch has two possibilities. Two switches give four combinations. Four give sixteen. Imagine picking the nearest of sixteen paint shades for every pixel in a picture. You save space, but nearby colours can become indistinguishable. The choices of shades matter."
   ],
   [
    "Your turn",
    "Does a smaller file guarantee a fit?",
    "You have compressed a model to exactly the size of your graphics card’s memory. Is there room to teach it a new task?~You still need working space for calculations and for the adapters being trained. The weight codes are only part of the total."
   ],
   [
    "Keep score",
    "Check the quality after packing.",
    "A smaller representation is helpful if the model can still do the job. The team compared task scores after adaptation and tracked memory use. Adapting a model that already exists is a very different job from training the original model."
   ]
  ]
 },
 "gates": {
  "icon": "mixer",
  "slides": [
   [
    "Two controls",
    "Fact",
    "A language model can choose which clues to combine and then control how much of that combined information it passes on. Researchers call the second control a gate."
   ],
   [
    "Analogy",
    "Analogy",
    "At a concert, one microphone picks up the singer and another picks up the crowd. You balance the two, then turn down the master volume during a quiet passage."
   ],
   [
    "Explanation",
    "Explanation",
    "Balancing the microphones is like attention, which decides how much each clue contributes. In this example the gate works like the master volume. It can quiet the entire mixture even when the balance between the clues is already right."
   ],
   [
    "25%",
    "Listen to one quarter of the mix.",
    "Start with eight parts singer and two parts crowd. Lower the master volume to a quarter. You now have the equivalent of two parts singer and half a part crowd. The singer still has four times the crowd’s share. Both are quieter."
   ],
   [
    "Your turn",
    "The singer needs to sound clearer.",
    "Can the master volume alone remove the crowd while leaving the singer at full strength?~No. It scales both together in this example. To change their relative shares you would adjust the original balance."
   ],
   [
    "First word",
    "What happens to an over-loud clue?",
    "Sometimes the first piece of text gets a large share of attention even when it carries little useful information. Think of a microphone that dominates the mix. In the model the researchers tested, adding gates reduced the share going to that first piece. The model could still make mistakes."
   ]
  ]
 },
 "mews": {
  "icon": "gauge",
  "slides": [
   [
    "One warning",
    "Fact",
    "In a study of hospital admissions, people with higher early warning scores were more likely to become seriously ill. The score combined several bedside measurements into one number."
   ],
   [
    "Analogy",
    "Analogy",
    "Picture a dashboard with gauges for engine heat, battery charge and oil pressure. Each gauge adds points when its reading moves away from the usual range. A single warning light shows the total is high."
   ],
   [
    "Explanation",
    "Explanation",
    "The gauges stand for measurements such as pulse and breathing rate. The points form the Modified Early Warning Score, or MEWS. Different readings can add up to the same score, so the total alone cannot explain the cause of a warning."
   ],
   [
    "2 + 1 + 1",
    "Same total, different stories.",
    "On an imaginary car dashboard, temperature adds two points, battery one and oil one. Another car might get all four from one gauge. The totals match. To work out what might be wrong, the mechanic needs to see the original gauges."
   ],
   [
    "Your turn",
    "What would show the score is useful?",
    "Would you count how many cars show a warning, or track whether cars with higher scores actually break down more often?~Track the outcomes in both higher and lower groups. A system that lights up on every car produces warnings even if it cannot separate the groups."
   ],
   [
    "Risk ≠ cause",
    "Two questions about one score.",
    "First ask whether people with higher scores more often experience a serious event. Then ask whether showing the score and responding differently improves outcomes. The paper below asks the first question. The car points above are invented and have no clinical use."
   ]
  ]
 },
 "checklist": {
  "icon": "list",
  "slides": [
   [
    "A shared pause",
    "Fact",
    "Across eight hospitals, complications fell from 11 in every 100 operations to 7 in every 100 after teams introduced a surgical checklist. Other changes could have contributed."
   ],
   [
    "Analogy",
    "Analogy",
    "Before each concert, the crew starts pausing together to check the microphones and speakers. Fewer shows have sound problems. The venue also bought new speakers that month."
   ],
   [
    "Explanation",
    "Explanation",
    "The sound check stands for the surgical checklist. The new speakers stand for anything else that changed over time. Counting problems before and after tells us how much changed. To isolate the checklist’s contribution, we also need a fair comparison."
   ],
   [
    "10 → 6",
    "Did the pause make a difference?",
    "Picture 100 events before the new check and 100 afterwards. Sound failed at ten of the first events and six of the later ones. Four fewer per hundred is a drop of four percentage points. Relative to the original ten, the drop is 40%."
   ],
   [
    "Your turn",
    "The venue also bought new speakers.",
    "How much of that improvement can you confidently give to the checklist alone?~The two counts cannot tell you. New equipment could explain some or all of the change. You would want a comparison that separates the two changes."
   ],
   [
    "Same clock",
    "What could strengthen the case?",
    "Compare venues that bought the same equipment at the same time but introduced the check on different dates. Now you have a better chance of separating a general improvement from a checklist effect. Keep that question in mind when reading the hospital comparison."
   ]
  ]
 },
 "crash": {
  "icon": "shield",
  "slides": [
   [
    "Out of 100",
    "Fact",
    "In a trial of patients at risk of serious bleeding after injury, 16.0% given a dummy treatment died, compared with 14.5% given a medicine called tranexamic acid. The difference was 1.5 percentage points."
   ],
   [
    "Analogy",
    "Analogy",
    "Two couriers each say they have halved breakages. For every hundred parcels, one used to break two and the other broke forty. Would their customers see the same number of parcels saved?"
   ],
   [
    "Explanation",
    "Explanation",
    "Halving describes the change relative to where each courier started. Counting parcels saved per hundred gives the absolute change. The same distinction applies to the trial. Subtracting 14.5 from 16 gives the absolute gap in deaths per hundred participants."
   ],
   [
    "1 versus 20",
    "Now open the parcels.",
    "The first courier goes from two broken parcels to one. The second goes from forty to twenty. Each cut breakages by half. For every hundred deliveries, one company saved one parcel while the other saved twenty."
   ],
   [
    "8 down to 6",
    "A third courier improves.",
    "Eight parcels in every hundred used to break. Now six break. How many parcels did the courier save per hundred, and what fraction of the original breakages did that prevent?~Two fewer per hundred is a drop of two percentage points. Divide those two by the original eight breakages. That is a quarter, or a 25% relative reduction."
   ],
   [
    "Fair groups",
    "How did the trial make groups?",
    "In a randomised trial, chance decides which group each participant enters. That helps spread differences in starting health across groups. A placebo is a comparison treatment without the active ingredient. Look for both the actual event counts and the relative comparison in the trial."
   ]
  ]
 },
 "epic": {
  "icon": "bell",
  "slides": [
   [
    "Missed alarms",
    "Fact",
    "Sepsis is a life-threatening response to infection. In one hospital test, a warning system missed most sepsis cases at the alert setting researchers studied. It also raised many alerts for people who did not meet the study’s definition of sepsis."
   ],
   [
    "Analogy",
    "Analogy",
    "A smoke alarm goes off whenever someone burns toast. You hear it almost every day. Later you learn that several actual fires started without setting it off."
   ],
   [
    "Explanation",
    "Explanation",
    "A fire stands for a real case. A ring stands for an alert. To count missed cases, start with all the fires. To find out how often a warning was useful, start with all the rings. Those two counts answer different questions."
   ],
   [
    "10 fires",
    "Count the quiet ones.",
    "In an imaginary building, ten fires occur. The alarm catches three and misses seven. It also rings seventeen times for toast. You heard twenty alarms. Only three of those twenty were linked to fires. Meanwhile seven real fires made no sound."
   ],
   [
    "10 fires",
    "How many fires did the alarm catch?",
    "The alarm rang twenty times. Ten fires actually happened. Only three of those fires set it off. To measure the share of real fires detected, would you divide three by ten or three by twenty?~Three divided by ten gives 30%. That measure is called sensitivity. Three divided by twenty tells you something else. Only 15% of the rings corresponded to a fire."
   ],
   [
    "New building",
    "A detector needs a local test.",
    "A device adjusted for one kitchen may struggle in another. Checking a model on data outside the setting where it was built is called external validation. This team asked how a sepsis warning model performed in a particular hospital. The fire counts were invented for practice."
   ]
  ]
 },
 "trews": {
  "icon": "timer",
  "slides": [
   [
    "Busy shifts",
    "Fact",
    "Sepsis is a dangerous response to infection. In the TREWS study, patients were less likely to die in hospital when clinicians confirmed a sepsis alert sooner. The study could not establish how much of that difference came from faster confirmation itself."
   ],
   [
    "Analogy",
    "Analogy",
    "A restaurant finds that orders arrive sooner when staff reply quickly. On shifts with more staff, someone can answer the phone immediately and more riders are free to deliver."
   ],
   [
    "Explanation",
    "Explanation",
    "Extra staff can speed up both the reply and the delivery. A factor that influences both sides of a comparison is called a confounder. In the hospital, differences in patients or working conditions could also help explain the link between response time and outcomes."
   ],
   [
    "8 versus 4",
    "Split the week into two piles.",
    "Imagine eight of ten orders arrive on time after fast replies, compared with four of ten after slow replies. Then you discover almost every fast reply came from the fully staffed shift. You have compared two different working conditions at once."
   ],
   [
    "Your turn",
    "Which comparison would you want next?",
    "Compare fast and slow replies on shifts with similar staffing, or simply collect more busy days?~Start with similar staffing. That gives workload less room to explain the gap. You may still need to compare parcel distance, stock availability and the difficulty of each order."
   ],
   [
    "A real ward",
    "An alert starts a chain.",
    "Sepsis is a life-threatening reaction to infection that can damage organs. A warning system can flag possible danger. A clinician still needs to review the warning. This paper compared response times and outcomes. Consider what else could affect both before deciding why the groups differed."
   ]
  ]
 },
 "concern": {
  "icon": "clock",
  "slides": [
   [
    "Extra checks",
    "Fact",
    "A hospital study tested a warning based on patterns in nurses’ notes. Units using it had a lower rate of death over time and more unexpected transfers to intensive care."
   ],
   [
    "Analogy",
    "Analogy",
    "A mechanic goes back to the same vehicle three times in an hour. Each reading looks ordinary. The supervisor notices the repeated visits and asks what prompted another look."
   ],
   [
    "Explanation",
    "Explanation",
    "The visits stand for extra checks that can show up in nursing records. The warning used patterns in how nurses documented care as clues to concern. Because colleagues share information, researchers assigned whole units to use the warning or continue usual care."
   ],
   [
    "Two garages",
    "Why give a whole team the same display?",
    "Two mechanics at one garage share a desk. If one has a screen showing repeated checks, they may tell the other what it says. Now the comparison is muddled. Giving the display to one whole garage and comparing it with another reduces this mixing."
   ],
   [
    "Your turn",
    "There is a catch in the clock.",
    "One garage enters every check immediately. Another enters a whole afternoon of checks at closing time. Which looks busiest at 5 pm?~The second one could show a burst of entries even if the work was evenly spaced. A timestamp describes the recording process as well as the work."
   ],
   [
    "Groups by chance",
    "That design has a name.",
    "A cluster is a group, such as a ward. Randomisation means chance decides which groups get the display. People on the same ward share staff and routines. That is why the number of wards matters alongside the much larger number of patient encounters."
   ]
  ]
 },
 "markowitz": {
  "icon": "umbrella",
  "slides": [
   [
    "Rainy days",
    "Fact",
    "Two investments that swing widely on their own can form a steadier pair if their gains and losses tend to offset each other."
   ],
   [
    "Analogy",
    "Analogy",
    "You run a juice stall and an umbrella stall. Sunshine brings a queue for juice. When it rains, the queue moves to the umbrellas. At closing time you put both tills into one cashbox."
   ],
   [
    "Explanation",
    "Explanation",
    "The combined cashbox is your portfolio. What matters is how the two sets of sales move together. Covariance measures that tendency. When one usually falls as the other rises, the total can change less than either business alone."
   ],
   [
    "KSh 1,000",
    "Watch what a whole day earns.",
    "Imagine juice earns KSh 800 on a sunny day and 200 in rain. Umbrellas earn 200 in sunshine and 800 in rain. Combined, that is 1,000 either day. Two identical juice stalls would instead swing between 1,600 and 400."
   ],
   [
    "Your turn",
    "Now both stalls rent the same building.",
    "The building closes for repairs. Can umbrella sales still protect the juice business?~Both stalls lose access to customers. You diversified the weather exposure but kept another shared risk. Always ask what could hit several holdings at once."
   ],
   [
    "Real weather",
    "The offset is rarely perfect.",
    "The example was deliberately tidy. Real investments seldom move in perfectly opposite directions. Markowitz showed how to combine the size of each swing, how the swings line up and the share held in each investment. This turns a vague idea about variety into a calculation."
   ]
  ]
 },
 "beta": {
  "icon": "boat",
  "slides": [
   [
    "Shared waves",
    "Fact",
    "Owning many different shares can soften a loss at one company. It offers less protection when the same shock hits the whole market."
   ],
   [
    "Analogy",
    "Analogy",
    "A fleet of boats shares a harbour. A passenger shifting seats rocks just one boat. A passing ferry sends a wave across the whole fleet, although some boats rock more than others."
   ],
   [
    "Explanation",
    "Explanation",
    "Each boat stands for a share. The wave stands for a market movement. Beta describes how strongly a share tends to move with the market. A boat can wobble a lot for its own reasons and still respond very little to the wave."
   ],
   [
    "β = 1.5",
    "How big is the response?",
    "Imagine a wave lifts a floating platform by ten centimetres and a small boat typically moves fifteen. That ratio is 1.5. In a similar way, a share with a beta of 1.5 tends to move about one and a half points for each point of market movement, after accounting for a low-risk return."
   ],
   [
    "Your turn",
    "A boat rocks violently on calm water.",
    "Does that automatically give it high sensitivity to waves?~No. It could be extremely wobbly because people keep stepping on board. A share can have large swings of its own yet move only weakly with the wider market."
   ],
   [
    "Expected return",
    "Why would anyone accept more risk?",
    "Imagine having a low-risk place to keep money. The extra return you expect for accepting uncertainty is a risk premium. Sharpe’s model asks how much of that premium should be tied to shared market exposure. It describes an idealised market, so the answer depends on the assumptions."
   ]
  ]
 },
 "factors": {
  "icon": "basket",
  "slides": [
   [
    "Shared bets",
    "Fact",
    "Two funds can own different shares and still rise and fall together. The researchers found that company size was one clue to these shared movements."
   ],
   [
    "Analogy",
    "Analogy",
    "Two market traders sell different fruit. One sells mangoes and one sells bananas, but both depend on the same delivery truck. When that truck breaks down, both lose sales."
   ],
   [
    "Explanation",
    "Explanation",
    "The truck represents a shared influence, called a factor. If both funds favour smaller companies, a strong month for small companies can lift both funds. Comparing smaller companies with larger ones helps reveal that common exposure."
   ],
   [
    "6 points",
    "Build a size comparison.",
    "Imagine shares of small companies gain 8% while large ones gain 2%. Small minus large is six percentage points. A fund heavy in small companies could look brilliant beside a broad index that month. Size alone might explain part of the lead."
   ],
   [
    "Your turn",
    "Both managers beat the index.",
    "Both also buy mostly small companies. What would make their stock-picking skill easier to judge?~Compare them with a basket of similar-sized companies. If the lead shrinks, you have identified a shared pattern worth separating from the managers’ individual choices."
   ],
   [
    "Stocks & bonds",
    "Now add a different kind of asset.",
    "A share gives you part ownership of a business. A bond is a loan to an issuer. Time until repayment and the possibility of missed payments can affect bond returns. The authors looked for shared patterns within and across both kinds of investment."
   ]
  ]
 },
 "equal": {
  "icon": "pie",
  "slides": [
   [
    "Equal shares",
    "Fact",
    "In the comparisons in this paper, no sophisticated investment rule consistently beat splitting money equally among all the options."
   ],
   [
    "Analogy",
    "Analogy",
    "You have four tills to staff. Last Saturday one had a long queue, so this week you send most staff there. A different entrance opens, and now the queue forms at another till."
   ],
   [
    "Explanation",
    "Explanation",
    "Last Saturday’s queues stand for past investment data. Using them to decide where to put money means relying on estimates that can be wrong. An equal split makes fewer guesses. The researchers tested what happened after each allocation was chosen."
   ],
   [
    "1 ÷ 4",
    "What does the simplest rule do?",
    "Imagine dividing KSh 4,000 between four options. Give each KSh 1,000, or 25%. Researchers call this one over N, where N is the number of options. It makes no attempt to predict which one will be best."
   ],
   [
    "Your turn",
    "The clever rule won on last year’s data.",
    "It also used that year to choose its settings. Which year should you score next?~Use a later period it has never seen. Freeze the choices first. Otherwise the rule gets to study the answers before sitting the exam."
   ],
   [
    "Outside the sample",
    "Count the cost of changing your mind.",
    "Moving between holdings can cost money. Turnover measures how much a portfolio changes. A useful comparison asks what the strategy earned on fresh data, how bumpy the ride was and how often the rule moved money around. Those are different ways to judge “better”."
   ]
  ]
 },
 "multiple": {
  "icon": "coin",
  "slides": [
   [
    "Lucky streaks",
    "Fact",
    "The more trading ideas researchers test, the more likely they are to find a convincing result by chance. The number of attempts matters when judging the winner."
   ],
   [
    "Analogy",
    "Analogy",
    "A friend sends a video of ten heads in a row. Then you learn that a stadium full of people flipped coins and only the longest streak was filmed."
   ],
   [
    "Explanation",
    "Explanation",
    "Each person stands for a different idea being tested. Even with fair coins, someone can get an impressive streak. When we see only the winning chart, we lose the information we need to judge how surprising the result really was."
   ],
   [
    "5 in 100",
    "A research test has a similar problem.",
    "Imagine testing 100 trading ideas that have no genuine edge. A rule that falsely flags 5% of them would flag five on average. A positive result from a single test means something different after a long search for a winner."
   ],
   [
    "Your turn",
    "One analyst shows you one chart.",
    "What would you ask before deciding that the pattern is unusual?~Ask how many charts, time periods and settings the analyst tried. Ask which ones never made the report. Similar tests can overlap, so the number of independent chances may differ from the raw count."
   ],
   [
    "A higher bar",
    "How strong is a signal?",
    "A t-ratio compares the estimated effect with the uncertainty in that estimate. A larger absolute value means the estimate stands further from zero on that scale. The authors explored how high the bar should move when a whole research field keeps running tests."
   ]
  ]
 },
 "fragility": {
  "icon": "bridge",
  "slides": [
   [
    "Two orchards",
    "Fact",
    "A small change in a forecast can make a carefully calculated investment plan impossible to achieve. The paper examined which assumptions made plans most sensitive to change."
   ],
   [
    "Analogy",
    "Analogy",
    "You have two kinds of orchard and want an average of seven crates per plot. One kind produces more fruit. To keep the farm diverse, you set a limit on how much land it can occupy."
   ],
   [
    "Explanation",
    "Explanation",
    "The crops stand for investments, the harvest for returns and the land for money. If the better crop produces less than expected, the only way to reach seven may require more land than the rule allows. That is how a small forecast error can change the whole plan."
   ],
   [
    "7 crates",
    "How much land will you need?",
    "One orchard yields four crates per plot and the other yields eight. Plant one plot of the first and three of the second. That gives four plus twenty-four, or twenty-eight crates across four plots. The average is seven. The better crop occupies 75% of the land, below your 80% limit."
   ],
   [
    "Your turn",
    "The second yield falls to 7.5.",
    "Could you still average seven crates if at most 80% of the land uses that crop?~At the maximum, 80% of 7.5 gives six and 20% of four gives 0.8. Even the best allowed mix gives only 6.8. The target has become impossible."
   ],
   [
    "Several changes",
    "What matters most when things shift?",
    "The paper varied several estimates and limits together. It asked which change explained the most variation in the chosen mix. A rule that barely matters when the target is easy can dominate once the target leaves very little room for error."
   ]
  ]
 },
 "recall": {
  "icon": "pin",
  "slides": [
   [
    "Three stops",
    "Fact",
    "Students who reread a passage did better on a test minutes later. Those who practised recalling it from memory did better after a longer delay."
   ],
   [
    "Analogy",
    "Analogy",
    "You study a route on your phone. While the map is open, every turn looks familiar. Close the map and try to tell a friend which landmarks they will pass in order."
   ],
   [
    "Explanation",
    "Explanation",
    "Looking at the map again is like rereading. Giving directions without the map is retrieval, bringing the information back yourself. The second task feels harder because you have to produce the route. That is also what the later test asks you to do."
   ],
   [
    "60 seconds",
    "Try it right here.",
    "Study these three stops in order. A blue gate, a mango tree, a railway bridge. Look away. Say them backwards, then in travel order. Notice how much more you have to do when the words leave your sight."
   ],
   [
    "Your turn",
    "Which stop came second?",
    "Before looking back, picture what stood between the gate and the bridge. Say it aloud.~The mango tree. If you got stuck, the attempt still located the gap. Check the route and try again later. This tiny demonstration cannot tell you which study method will win after a week."
   ],
   [
    "Wait a week",
    "The test date changes the question.",
    "Someone who just reread a page may have it fresh in mind. Someone who practised remembering may have an advantage later. To tell those possibilities apart, researchers gave different groups their final test after different waits. Watch how the ranking changes."
   ]
  ]
 },
 "spacing": {
  "icon": "calendar",
  "slides": [
   [
    "Two gaps",
    "Fact",
    "The best time to review a fact depends on how long you want to remember it. In this study, a later final test generally favoured a longer gap before review."
   ],
   [
    "Analogy",
    "Analogy",
    "You learn a song, rehearse it once more, then perform it. There are two gaps in your calendar. One comes before the rehearsal and the other comes between rehearsal and concert."
   ],
   [
    "Explanation",
    "Explanation",
    "Learning the song stands for studying a fact. Rehearsing is the review and performing is the memory test. The researchers varied the two gaps separately. Waiting longer before rehearsal helped up to a point, after which performance declined."
   ],
   [
    "2 + 7 days",
    "Lay the dates on a calendar.",
    "Imagine learning on Monday, reviewing on Wednesday and performing the following Wednesday. Two days separate learning and review. Seven days separate review and performance. From first practice to concert you waited nine days. Which number would you change to test spacing?"
   ],
   [
    "Your turn",
    "Keep the second Wednesday fixed.",
    "If you keep the review on Wednesday too, how could you test a longer study gap?~Move the first rehearsal earlier, perhaps to Saturday. That changes the gap from two days to four while the wait after review stays at seven days."
   ],
   [
    "A moving target",
    "The best gap can change.",
    "The actual study taught facts rather than songs. Researchers changed both clocks independently. That let them see whether the useful gap moved as the final test moved further away. Treat the reported pattern as a starting point for experimenting with your own recall."
   ]
  ]
 },
 "mapping": {
  "icon": "map",
  "slides": [
   [
    "Missing links",
    "Fact",
    "Students who rebuilt a science passage from memory later answered more understanding questions correctly than students who made a diagram with the passage open."
   ],
   [
    "Analogy",
    "Analogy",
    "Imagine copying a route from a map. Now hide the map and try to draw it again. You may remember the landmarks but discover you have no idea which road connects them."
   ],
   [
    "Explanation",
    "Explanation",
    "The landmarks stand for facts. The roads stand for explanations. For example, liquid water can become vapour. When moist air cools, some vapour forms droplets that make a cloud. Rebuilding that chain tests whether you can explain each connection."
   ],
   [
    "Clouds",
    "Can you redraw the chain?",
    "Draw this route on paper. Liquid water warms and some evaporates into vapour. Moist air cools and some vapour condenses into droplets. Many droplets together can form a cloud. Cover the page. Draw the route from memory and write a reason beside each arrow."
   ],
   [
    "Your turn",
    "What made the droplets appear?",
    "Answer in a sentence before you reopen the diagram. Naming the three stages alone will not explain the change.~Cooling allowed some vapour to turn into liquid droplets. That explanation is a link. Testing the links asks whether you can use a relationship as well as name its parts."
   ],
   [
    "A fair test",
    "What if the exam itself is a map?",
    "Students who practised making diagrams might have an advantage on a diagram exam. The researchers tried that assessment as well as questions requiring new conclusions. Look for what happened when the way students were tested changed."
   ]
  ]
 },
 "active": {
  "icon": "class",
  "slides": [
   [
    "Your move",
    "Fact",
    "Across many university science and technical courses, students generally scored higher and failed less often when they worked on problems during class."
   ],
   [
    "Analogy",
    "Analogy",
    "A chess coach pauses before a crucial move. You choose a move, explain it to a partner and see how your opponent might reply. You can now spot a weakness in your plan while the coach is there to help."
   ],
   [
    "Explanation",
    "Explanation",
    "Choosing and defending a move is active learning. The researchers combined results from many classes to estimate its average effect. Just as a large chess club contributes more games than a small one, the size of each class matters when interpreting combined results."
   ],
   [
    "Two clubs",
    "Why does group size matter?",
    "In one chess club, ten of twenty students solve a puzzle. In another, eighty of a hundred solve it. Give each club equal weight and the average of 50% and 80% is 65%. Count every player equally and ninety out of 120 solve it, or 75%."
   ],
   [
    "One player",
    "Pick one name from both clubs.",
    "Imagine each of the 120 players puts their name into a bag. What is the chance that a randomly chosen player solved the puzzle?~It is 75%. Each player has one ticket, so the larger club contributes more names. Giving the two clubs equal weight answers a question about the average club instead."
   ],
   [
    "Across studies",
    "Now scale up the comparison.",
    "A meta-analysis combines the estimated effects from multiple studies. The authors needed to compare classes using different exams and give appropriate weight to each estimate. Our two-class calculation illustrates why weighting matters. It is simpler than the procedure used in the paper."
   ]
  ]
 },
 "guardrails": {
  "icon": "bike",
  "slides": [
   [
    "Help or skill?",
    "Fact",
    "Students using an unrestricted AI helper solved more maths problems during practice. When the helper was removed, they scored lower than classmates who had practised without it."
   ],
   [
    "Analogy",
    "Analogy",
    "A friend steadies your bicycle at every bend. You complete the whole route. To find out how well you can balance, you need to try another bend after your friend lets go."
   ],
   [
    "Explanation",
    "Explanation",
    "Finishing the route is the assisted practice score. Staying upright alone is the later exam. A helper can do the difficult part for you. In maths, that might mean choosing the operation before you have had a chance to work out why it fits."
   ],
   [
    "KSh 240",
    "Let go of the bicycle.",
    "Suppose a helper tells you to divide KSh 240 by four to price one of four identical notebooks. You get KSh 60. Now try six notebooks for KSh 480 on your own. The test is whether you can choose division yourself and explain why six equal shares give KSh 80 each."
   ],
   [
    "Your turn",
    "A class finishes twice as much homework.",
    "What extra evidence would convince you that the helper improved students’ own skill?~Give everyone comparable new questions without help and include a group that practised without the tool. Compare results. Otherwise faster homework could simply mean the assistant took on more of the task."
   ],
   [
    "Design matters",
    "The support can change the outcome.",
    "A guardrail is a rule shaping how the assistant responds, such as guiding someone through a step first. The study compared two assistants and ordinary practice. Pay attention to which numbers describe assisted practice and which describe the later exam."
   ]
  ]
 },
 "tutor": {
  "icon": "swap",
  "slides": [
   [
    "Swap coaches",
    "Fact",
    "In a university physics study, students scored higher immediately after a lesson with a purpose-built AI tutor than after an active classroom lesson."
   ],
   [
    "Analogy",
    "Analogy",
    "Two coaches teach short passes to different groups of players. For long passes the groups swap coaches. Both coaches now teach both skills, and each player experiences both approaches."
   ],
   [
    "Explanation",
    "Explanation",
    "The coaches stand for the tutor and the classroom. The passing skills stand for two physics topics. Switching the groups is called a crossover. It helps separate the effect of the teaching approach from differences between the groups of students."
   ],
   [
    "2 rounds",
    "See the comparison inside each round.",
    "In the first round you can compare two coaches teaching the same short pass. In the second you compare them teaching the same long pass. Each player also experiences both coaches. A coach no longer owns the easier task."
   ],
   [
    "Your turn",
    "Is swapping always enough?",
    "Imagine a trick from the first coach also helps with the second lesson. Whose result might now include the benefit of that earlier trick?~The second coach’s. Researchers call this carryover. Earlier learning can travel with the learner. Reversing the order helps investigate that possibility."
   ],
   [
    "Physics class",
    "Now replace coaches with lessons.",
    "Here the two formats were a purpose-built computer tutor and an active classroom. The subjects were two physics topics. Researchers checked scores before and after teaching. Ask how far an immediate improvement can take you toward a claim about lasting understanding."
   ]
  ]
 },
 "warming": {
  "icon": "wave",
  "slides": [
   [
    "Up the stairs",
    "Fact",
    "By 1981, scientists had found a warming trend in the global temperature record. Individual years could still be cooler than the year before."
   ],
   [
    "Analogy",
    "Analogy",
    "Imagine someone walking up a staircase while playing with a yo-yo. Watch the toy for a second and it might be falling. Watch for a minute and it has climbed a whole flight."
   ],
   [
    "Explanation",
    "Explanation",
    "The stairs represent the longer trend. The toy’s ups and downs represent shorter changes in temperature. Comparing averages across many years helps reveal the trend. The researchers then asked whether rising carbon dioxide could explain the size of that warming."
   ],
   [
    "4 readings",
    "Find the stairs under the motion.",
    "Imagine four yearly averages of 20, 19, 21 and 20 degrees. The first pair averages 19.5. The next pair averages 20.5. Several individual steps went down, yet the average of the second pair was higher. Four invented readings illustrate the arithmetic."
   ],
   [
    "Your turn",
    "A cold week makes the news.",
    "What would you need before deciding whether a long-term warming pattern has reversed?~Compare many years across the same broad region, measured consistently. One cold week can be real and still say very little about the direction of that longer pattern."
   ],
   [
    "Signal & noise",
    "Which changes need explaining?",
    "Scientists call the underlying change they are looking for the signal. Other variations can make it harder to see. Volcanoes and oceans can affect temperatures too. The paper compared records available in 1981 with physical explanations for what those records showed."
   ]
  ]
 },
 "heatwave": {
  "icon": "dice",
  "slides": [
   [
    "Loaded dice",
    "Fact",
    "The researchers estimated that human influence at least doubled the chance of a European summer exceeding their extreme heat threshold. The amount of heat and the chance of extreme heat are different measurements."
   ],
   [
    "Analogy",
    "Analogy",
    "You roll a fair die and a weighted die. Both can land on six. If the weighted die shows six twice as often, the number on its face is still six."
   ],
   [
    "Explanation",
    "Explanation",
    "A six stands for a summer above the temperature threshold. The two dice stand for simulated climates with and without human influence. Counting how often each crosses the threshold tells us how the odds changed."
   ],
   [
    "10 → 20",
    "Give the two worlds equal chances.",
    "Imagine a thousand simulated summers without human influence on climate. Ten cross the line. In a thousand with that influence, twenty do. The chance rose from 1% to 2%. That is double the risk and a one percentage point increase."
   ],
   [
    "Your turn",
    "Did the second world get twice as hot?",
    "The number of summers above the line doubled. What does that tell you about their actual temperatures?~Very little. Twenty summers could each be just above the line. Counting crossings tells you how often the event occurred. Its intensity is another measurement."
   ],
   [
    "Attribution",
    "Which question can the paper answer?",
    "Attribution means estimating how much a particular influence contributed to a change. Researchers cannot rerun the actual summer of 2003. They can ask how human influence changed the chances of a summer that crossed a specified line in the region studied."
   ]
  ]
 },
 "budget": {
  "icon": "tap",
  "slides": [
   [
    "Two taps",
    "Fact",
    "The total carbon dioxide released over many years matters for warming. Two countries can reach the same annual emissions target and still have released very different totals."
   ],
   [
    "Analogy",
    "Analogy",
    "Put a bucket under each of two taps. One pours quickly before you turn it down. The other trickles from the start. After three minutes the taps flow at the same rate, but one bucket is fuller."
   ],
   [
    "Explanation",
    "Explanation",
    "The flow is the amount released each year. The water collected is the total released over time. A carbon budget sets a limit on that total for a chosen chance of staying below a temperature target. Cutting emissions sooner uses less of the budget."
   ],
   [
    "30 or 20?",
    "Count three minutes of water.",
    "One tap delivers 15, then 10, then 5 litres. The other delivers 10, then 5, then 5 litres. They finish at five litres a minute. The first bucket has collected thirty litres, the second only twenty."
   ],
   [
    "Your turn",
    "You turn both taps off.",
    "Have you erased the ten-litre difference? What would have to happen to the water already collected?~The difference remains. You would have to remove water or move it somewhere else. Cutting the flow changes what arrives next. It cannot change yesterday’s total."
   ],
   [
    "Real outlets",
    "Where the bucket comparison ends.",
    "Land and oceans absorb some carbon dioxide, and other gases also affect temperature. A carbon budget links cumulative emissions to a chance of staying below a warming limit under assumptions about those processes. Always check the start year before treating any figure as an amount still available."
   ]
  ]
 },
 "heathealth": {
  "icon": "crowd",
  "slides": [
   [
    "Which total?",
    "Fact",
    "Across the countries studied, researchers estimated that human-caused warming accounted for about 37% of deaths linked to heat during warm months. The percentage refers specifically to heat-related deaths."
   ],
   [
    "Analogy",
    "Analogy",
    "Imagine a concert with a thousand seats. A hundred are empty. The organiser estimates that thirty more seats would have been filled if a train had run. That is thirty out of the hundred empty seats."
   ],
   [
    "Explanation",
    "Explanation",
    "The empty seats represent all deaths linked to heat. The train comparison shows how researchers ask what might have been different. They compared the observed climate with a simulated climate without the added warming, then divided the estimated difference by all heat-related deaths."
   ],
   [
    "100 versus 70",
    "Picture two versions of one city.",
    "Imagine a model estimates 100 heat-related deaths with the temperatures the city experienced. With the added human warming removed, it estimates seventy. The difference is thirty. Divide thirty by the original hundred heat deaths and you get a 30% attributable fraction."
   ],
   [
    "Your turn",
    "Can you name those thirty people?",
    "If you had the actual list of deaths, could you mark exactly which individuals would have lived in the cooler version of the city?~No. That other version is a comparison built from a model. The estimate describes an overall difference across a population. It cannot tell us an individual’s alternative history."
   ],
   [
    "Local conditions",
    "Why study hundreds of locations?",
    "The same temperature can mean different levels of danger in places with different buildings, health services and usual weather. The researchers first estimated how mortality varied with temperature locally. Then they compared possible climates. Keep that local step in mind when reading the combined number."
   ]
  ]
 },
 "forests": {
  "icon": "tree",
  "slides": [
   [
    "Downwind",
    "Fact",
    "In satellite records, areas of tropical forest loss tended to receive less rain. The link became clearer when researchers examined areas wider than roughly fifty kilometres."
   ],
   [
    "Analogy",
    "Analogy",
    "Hang wet laundry near an open window. Water leaves the clothes as vapour. A breeze carries that moisture away, so the air beside the clothes only tells part of the story."
   ],
   [
    "Explanation",
    "Explanation",
    "Leaves also release water vapour. Wind can carry it elsewhere before rain falls. That helps explain why researchers compared forest loss and rainfall across different distances. A small patch on a map can miss changes farther downwind."
   ],
   [
    "5 to 200 km",
    "Change the size of your map.",
    "Place a transparent grid over a region. Start with squares about five kilometres wide. Then redraw the grid using much wider squares. A clearing that dominates one small square may be a tiny share of a larger one. Each grid asks a different question."
   ],
   [
    "Your turn",
    "Two villages share the same wind.",
    "One village protects its trees. The other loses forest upwind. Could the protected village still experience changes in incoming moisture?~It could. Wind can carry moisture across a boundary. That is one reason the place that loses trees and the place where rain changes need not line up exactly."
   ],
   [
    "Zoom matters",
    "How would you test this?",
    "Find places that lost more forest and compare them with nearby places that lost less. Then repeat at different map sizes. Neighbours share some weather, but they can differ in other important ways. The paper compared several sources of rainfall observations as another check."
   ]
  ]
 },
 "ledger": {
  "icon": "ledger",
  "slides": [
   [
    "The ledger",
    "Fact",
    "Each year people release carbon dioxide. Some builds up in the air, while land and oceans take up some of it. Researchers estimate each amount separately and check whether the numbers agree."
   ],
   [
    "Analogy",
    "Analogy",
    "A shopkeeper counts the day’s takings. Some cash stays in the till, some goes to the bank and some pays suppliers. The three amounts ought to add up to the day’s sales."
   ],
   [
    "Explanation",
    "Explanation",
    "The takings stand for carbon released. The till represents what remains in the air. The other two amounts stand for carbon taken up by land and sea. A gap in the accounts gives researchers a reason to check the measurements."
   ],
   [
    "10 − 4 = 6",
    "Run a tiny carbon ledger.",
    "Imagine human activity adds ten units of carbon. Land takes up three and the ocean takes up one. You expect six units to remain as extra carbon in the atmosphere. If independent measurements show 5.8, there is a gap of 0.2 to investigate."
   ],
   [
    "Your turn",
    "Does that gap prove carbon disappeared?",
    "What would you check if different teams measured the inputs, the uptake and the change in the air?~Check the units, dates and uncertainty of each estimate. A ledger assembled from several imperfect measurements can fail to balance even when the physical quantities do."
   ],
   [
    "One atom, two units",
    "Carbon and carbon dioxide.",
    "A carbon dioxide molecule contains one carbon atom and two oxygen atoms. Counting only the carbon gives a lower mass than counting the whole molecule. The report uses both units. Check the label before adding or comparing figures, just as you would check currencies on a receipt."
   ]
  ]
 },
 "Pooling results": {
  "icon": "basket",
  "slides": [
   [
    "Five stars?",
    "Which café would you trust?",
    "One café has a perfect rating from two customers. Another has 4.7 stars from 800. The first number looks better. The second tells you what a much larger crowd experienced. How would you put both pieces of information together?"
   ],
   [
    "A review",
    "Start by finding the studies.",
    "A research paper reports one investigation. A systematic review sets rules for finding and selecting papers that address a particular question. Some reviews can go further and combine numerical estimates. That calculation is called a meta-analysis."
   ],
   [
    "Find > Compare > Combine",
    "Check the measuring sticks.",
    "One café survey asks about service, the other about food. Averaging the stars would mix two different questions. Researchers check what each team measured, which groups they compared and how long they watched before combining results."
   ],
   [
    "2 and 8",
    "What would one customer say?",
    "Imagine two customers give five stars each and eight give three each. Averaging the two group scores gives four. Counting every customer equally gives 34 stars divided by ten, or 3.4. What you give weight to matters."
   ],
   [
    "Your turn",
    "What if all eight are staff?",
    "Does the bigger group automatically give the more trustworthy estimate of what visitors think?~No. More responses can reduce random uncertainty while leaving a biased selection intact. Staff might experience a very different café from ordinary visitors."
   ],
   [
    "Different settings",
    "Look behind the average.",
    "Research teams often give more weight to estimates with less statistical uncertainty. They also examine how much studies disagree. In the paper below, look for one reason two included groups might see different results even when the average looks convincing."
   ]
  ]
 },
 "A fair comparison": {
  "icon": "dice",
  "slides": [
   [
    "Two queues",
    "Which queue moves faster?",
    "A supermarket opens a new checkout. Everyone with a small basket rushes to it. By lunchtime it has the shortest waits. Before buying ten more machines, what would you want to know about the shoppers?"
   ],
   [
    "The alternative",
    "What would have happened otherwise?",
    "To learn the effect of a machine, you would like to send the same shopper through both queues at exactly the same moment. You cannot do that. The next best idea is to create groups that are similar before they reach the machines."
   ],
   [
    "Arrive > Draw > Compare",
    "Let a draw decide.",
    "Ask shoppers to draw one of two coloured tickets. One colour sends them to the new machine and the other to the familiar checkout. Assignment by chance is called randomisation. Over many draws it helps spread both small and giant baskets across the queues."
   ],
   [
    "60 people",
    "Start the same stopwatch.",
    "Suppose thirty people use each machine. Start timing when they join their queue and stop after payment. If one team times only scanning while the other includes waiting, even a perfect draw cannot save the comparison. Both groups need the same measure."
   ],
   [
    "Your turn",
    "Ten people walk out of the slow line.",
    "What happens if the report counts only customers who paid?~The longest waits may disappear from the results. A queue that drove people away could look artificially quick. Find out how many people left each group and why."
   ],
   [
    "Follow everyone",
    "Carry this into the trial.",
    "Identify who was assigned, what each group received, what counted as success and whose results were available at the end. The group people started in can differ from what they actually received. A careful paper explains how it handled that difference."
   ]
  ]
 },
 "A snapshot in time": {
  "icon": "camera",
  "slides": [
   [
    "One photo",
    "Did the umbrellas bring the rain?",
    "A photo shows a wet street and a sea of open umbrellas. You already know enough about weather to guess the order. Now imagine a photo showing two things whose connection you have never seen before."
   ],
   [
    "One moment",
    "A survey can freeze time.",
    "A survey asks people questions. A cross-sectional survey asks about several things during one observation period. It can show how common an answer is and which answers appear together. The photograph has detail, but the earlier frames are missing."
   ],
   [
    "Ask > Count > Compare",
    "Try a workshop survey.",
    "Suppose you ask people on the way out whether they enjoyed the workshop and whether they feel they learned something. A person can sincerely answer yes to both. You have recorded two perceptions. To measure a change in skill, you would need another kind of evidence."
   ],
   [
    "12 of 20",
    "Give the percentages faces.",
    "In an imaginary workshop, twelve of twenty people who enjoyed it say they learned a lot. Among twenty who enjoyed it less, six say the same. That is 60% compared with 30%. The difference is real in these answers. Its explanation is still open."
   ],
   [
    "Your turn",
    "Which way does the arrow point?",
    "Did enjoyment make learning easier? Did making progress make the workshop enjoyable? Could an experienced teacher have helped with both?~All three explanations fit the snapshot. The answers alone cannot tell us which happened first. A test before and after the workshop would answer a different, useful question about change."
   ],
   [
    "Read the wording",
    "What did the question actually ask?",
    "Self-reported means the participant described their own experience. That can tell us something important about satisfaction or confidence. As you read the paper, keep a line between what respondents said they gained and what an independent assessment could demonstrate."
   ]
  ]
 },
 "The unfamiliar test": {
  "icon": "map",
  "slides": [
   [
    "New route",
    "Your driver knows every pothole.",
    "A delivery rider gets every order across town in twenty minutes. Today you move the rider to a new town. Streets have different names, bridges close at noon and the map is out of date. Is twenty minutes still a good promise?"
   ],
   [
    "New examples",
    "What is a model?",
    "A model is a simplified way to turn information into an estimate or a decision. Some learn from past examples. Others follow rules designed by people. They may work beautifully under the conditions in which they were built and struggle when those conditions change."
   ],
   [
    "Build > Freeze > Test",
    "Put away the practice routes.",
    "First let the rider learn the routes. Then agree on a time target and choose new addresses. If you keep changing the target after seeing each result, the final score will flatter you. New examples give you a cleaner test."
   ],
   [
    "9 out of 10",
    "Same rider, new surroundings.",
    "Imagine nine of ten orders arrived on time in the old town and six of ten did in the new one. The rate dropped from 90% to 60%. Check the distances, traffic and order sizes before deciding what the rider needs to change."
   ],
   [
    "Your turn",
    "The new routes were twice as long.",
    "What comparison could help separate distance from unfamiliarity?~Compare similar-length journeys in the two towns. Then repeat during similar traffic. A change in performance can reflect the mix of tasks as well as the ability of the system."
   ],
   [
    "Beyond practice",
    "Find the boundary of the evidence.",
    "Look for where the test examples came from, whether anyone used them while refining the method, and what counted as success. A benchmark is a common test for comparing methods. Passing one leaves open how well the method travels to a new setting."
   ]
  ]
 },
 "The hidden third factor": {
  "icon": "umbrella",
  "slides": [
   [
    "A curious link",
    "Do ice creams cause sunburn?",
    "On days when a beach kiosk sells more ice cream, visitors report more sunburn. The owner sees the chart and decides to stop selling ice cream. What else about those days might explain both numbers?"
   ],
   [
    "Association",
    "Two things move together.",
    "An association is a pattern linking two measurements. It can help us predict one from another. By itself it does not tell us what would happen if we changed one of them. That second question is about cause and effect."
   ],
   [
    "Sunny day > Ice cream + sunburn",
    "Draw two arrows.",
    "Hot, sunny days bring people outdoors and make cold food appealing. More time in the sun can increase sunburn. The weather affects both things being measured. A shared influence like this can distort a comparison. Researchers call that confounding."
   ],
   [
    "200 visitors",
    "Also count who was there.",
    "Imagine four cases among twenty visitors on a quiet day and ten among 200 on a busy day. The count rose, but the share fell from 20% to 5%. Start with comparable groups before trying to explain why a count changed."
   ],
   [
    "Your turn",
    "Would a year of extra sales data settle it?",
    "Suppose the new records have perfect sales counts but still say nothing about the weather or number of visitors.~The pattern could become clearer while its explanation stays uncertain. Compare days with similar weather and attendance. Even then, other differences may remain."
   ],
   [
    "Follow the groups",
    "What does a cohort mean?",
    "A cohort is a group followed over time. In a retrospective study, researchers look back through existing records. Those records may capture outcomes very well yet omit an important difference between groups. Look for what the researchers could measure and what they could not."
   ]
  ]
 },
 "Whose voice is missing?": {
  "icon": "chat",
  "slides": [
   [
    "Last bus",
    "Who loves the new timetable?",
    "A driver asks everyone riding the last bus whether the new departure time works for them. Almost everyone says yes. The driver is thrilled. Where are the people whose shifts end ten minutes after the bus leaves?"
   ],
   [
    "Listening",
    "Some questions need a story.",
    "A count can show how many people rode the bus. An interview can help explain why someone stopped using it. Qualitative research studies accounts, experiences and meanings. A focus group is a guided discussion where people respond to each other too."
   ],
   [
    "Invite > Listen > Compare",
    "How do stories become evidence?",
    "Imagine reading interview notes and marking every mention of cost, safety or shift times. These short labels are sometimes called codes. Researchers compare them, look for repeated themes and pay attention to stories that challenge the emerging explanation."
   ],
   [
    "12 voices",
    "Read one more interview.",
    "Eleven passengers tell you the new route is convenient. A twelfth describes a stop that is impossible to reach with a wheelchair. That one account can expose a real design problem. The conversation alone cannot tell you how common it is across the city."
   ],
   [
    "Your turn",
    "Where would you recruit next?",
    "You want to understand missed journeys. Would you interview another full bus or speak to workers as their evening shifts finish?~The workplaces can reach people absent from the bus. Combining both settings can reveal experiences the first recruitment method missed."
   ],
   [
    "Who got heard?",
    "Take the question to the paper.",
    "Check who was invited, who declined and how the questions were asked. A person talking privately might say something different in front of colleagues. Look for quotations or observations that show how the authors reached their themes."
   ]
  ]
 },
 "Stress-test an assumption": {
  "icon": "bridge",
  "slides": [
   [
    "Rain plan",
    "Will the school trip make the ferry?",
    "The map says the journey takes 45 minutes. The ferry leaves in an hour. You have fifteen spare minutes, until somebody asks how long the same road takes in heavy rain. Which part of the plan would you change first?"
   ],
   [
    "Model",
    "A useful simplification.",
    "A model represents a complicated situation using a few important pieces. The route planner uses distance and an assumed speed. It leaves other details out. A scenario is a particular set of conditions you ask the model to consider, such as a rainy morning."
   ],
   [
    "Choose > Change > Compare",
    "Change one thing first.",
    "Keep the route and departure the same. Try a slower speed. Record the new arrival time. Sensitivity describes how much the result shifts when an input changes. Try another input, like the loading time, and see which matters more."
   ],
   [
    "30 km",
    "Put numbers on the journey.",
    "At 40 kilometres an hour, thirty kilometres takes three quarters of an hour, or 45 minutes. At 30 kilometres an hour, the same distance takes an hour. Your fifteen spare minutes have disappeared even before the class steps off the bus."
   ],
   [
    "Your turn",
    "The driver tested two routes in rain.",
    "Both miss the ferry. Does that mean the class will definitely miss it tomorrow?~No. The result depends on the conditions tested. It tells you the plan is vulnerable in rain. It gives no probability of rain tomorrow unless the analysis also includes that information."
   ],
   [
    "A projection",
    "Read the small word “if”.",
    "A projection tells you what a model gives under stated conditions. Look for the starting information, the alternative futures the authors tried and whether the main conclusion survived across them. Agreement across two scenarios is informative even when other futures are possible."
   ]
  ]
 },
 "Following a claim back to evidence": {
  "icon": "book",
  "slides": [
   [
    "Big promise",
    "“This phone lasts twice as long.”",
    "The poster catches your eye. You are halfway to the till before you wonder what “twice” means. Twice as long as your phone, last year’s model or a phone running a video at full brightness?"
   ],
   [
    "A claim",
    "Turn the headline into a question.",
    "A claim is something the author says is true. Evidence is the information that lets you judge it. To investigate battery life, decide which phones to compare, what they will do, and how you will know the battery has run out."
   ],
   [
    "Who > Compared with > Measured how",
    "Find three missing pieces.",
    "Who or what was tested? What was the comparison? What counted as an outcome? A study can measure something carefully and still answer a narrower question than the headline suggests. Find those details in the methods, the part that explains what the team did."
   ],
   [
    "4 → 8 hours",
    "Put the result in a sentence.",
    "Imagine the old phone streamed video for four hours and the new one for eight at the same brightness. That is four extra hours and twice the original duration. Now you can see what the promise means and the conditions that made it true."
   ],
   [
    "Your turn",
    "You mostly use the camera.",
    "Can those video results tell you exactly how many photos you can take on a single charge?~No. Streaming and photography use the hardware differently. You have a reason to investigate the battery, but you need a test closer to your own use."
   ],
   [
    "Where to stop",
    "Write a claim you can defend.",
    "Try this sentence in your own words. “Among these examples, under these conditions, the authors measured this result.” Underline any piece you cannot fill in. That gap is the next question to take to the original paper."
   ]
  ]
 }
};
