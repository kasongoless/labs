// Authored story frames. Each row contains a visual cue, headline and explanation. The tilde separates a prediction from its answer.
const lessons = {
 "transformer": {
  "icon": "chat",
  "slides": [
   [
    "Which bank?",
    "“Meet me at the bank.”",
    "You’ve put on your shoes. Your friend sends one more text. “Bring the fishing rods.” Suddenly you know where to go. Which part of that second message changed the picture in your head?"
   ],
   [
    "Context",
    "A word borrows meaning.",
    "The words around “bank” help you choose between a place with money and the edge of a river. Those surrounding clues are called context. A computer first turns the words, or pieces of them, into lists of numbers it can compare."
   ],
   [
    "Question > Match > Message",
    "Imagine a group chat.",
    "“Bank” asks the chat for help. Each word has a label saying what it knows and a message to pass along. “Fishing” has a useful label. Its message gets a bigger say. Researchers call those three jobs query, key and value."
   ],
   [
    "8 out of 10",
    "Give the clues ten votes.",
    "Imagine “fishing” gets eight votes and “meet” gets two. The computer mixes eight parts of one message with two of the other. Those shares are attention weights. During training, the computer adjusts how it assigns them by practising on many examples."
   ],
   [
    "Your turn",
    "Now swap the second text.",
    "“Bring your deposit slip.” Where would you go? Which word did the most work?~A financial bank is the better bet. “Deposit” changes which meaning fits. The original word stayed exactly the same."
   ],
   [
    "Many heads",
    "Several chats run at once.",
    "One group could track places while another links an action to the person doing it. Each parallel calculation is called a head. Real heads learn their own patterns. The chat is an analogy, and the numbers alone cannot tell us exactly why the model chose a translation."
   ]
  ]
 },
 "bert": {
  "icon": "ticket",
  "slides": [
   [
    "The missing bit",
    "Your receipt got wet.",
    "A drop of rain erased one word. “Please keep this ___ for a refund.” You can probably fill the gap. Now imagine the paper also lost the words after the blank. How much harder would the guess be?"
   ],
   [
    "Both sides",
    "The ending gives you a clue.",
    "“Please keep this” could end with a secret, a key or a receipt. “For a refund” narrows the possibilities. Reading clues from both directions is what the word bidirectional means in this paper."
   ],
   [
    "Hide > Guess > Check",
    "Turn damage into a lesson.",
    "Take a sentence you already have. Cover a word and let a model guess. You know the answer because you covered it yourself. Compare the guess with the original and adjust the model. That is a training exercise you can repeat without hiring someone to write every question."
   ],
   [
    "15 in 100",
    "What exactly gets hidden?",
    "The model works with tokens, small pieces of text. Imagine a page of 100 tokens. The team picked about 15 as targets. Most were covered, a few were replaced, and a few stayed visible. The task was to recover the originals."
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
    "No manual",
    "Can you finish this order?",
    "A café writes “tea with milk” as T+M and “coffee with sugar” as C+S. A customer orders tea with sugar. You probably know what to write even though nobody gave you a list of rules."
   ],
   [
    "T + S",
    "The examples carried a pattern.",
    "You worked out that the first letter names a drink, the next names the extra, and a plus joins them. This works because you already know letters, drinks and patterns. A language model also arrives with a lot of earlier practice."
   ],
   [
    "Example > Pattern > Reply",
    "Leave a note on the counter.",
    "The text you give the model is its prompt. Think of it as a note the model can look at while replying. In-context learning means examples on that note guide the current answer. The examples do not have to change the model’s stored settings."
   ],
   [
    "0 · 1 · 3",
    "How many examples help?",
    "Give a model just the instruction and you have a zero-shot test. Show one completed order and it becomes one-shot. Add a handful and it is few-shot. The fair comparison uses the same new order each time, so only the help has changed."
   ],
   [
    "Your turn",
    "A customer asks for cocoa.",
    "Coffee and cocoa both begin with C. Can the model know your café’s special code for cocoa from the first two orders?~No. Several rules fit the examples. Add an order showing the code for cocoa, then test it with a different extra."
   ],
   [
    "Fresh order",
    "Performance can be temporary.",
    "Take the note away and ask again. If the answer changes, the note was doing some of the work. The researchers compared these different amounts of help across many tasks, keeping the model’s stored settings fixed for each test."
   ]
  ]
 },
 "rag": {
  "icon": "book",
  "slides": [
   [
    "Open book",
    "The timetable changed yesterday.",
    "Your friend knows last term’s bus times by heart. The station clerk checks the new timetable. Both confidently say a time. Before running for the bus, what would you ask the clerk to show you?"
   ],
   [
    "Two memories",
    "Remembering and looking up.",
    "A language model is a computer program trained to predict pieces of text. Its earlier training shapes how it answers. You can also give it an outside library. Finding a relevant passage in that library is called retrieval."
   ],
   [
    "Ask > Find > Write",
    "Follow the clerk’s finger.",
    "You ask for the last bus to Kisumu. The clerk finds a page, chooses the right route, and reads the departure aloud. In a retrieval-augmented system, one part finds useful passages. Another writes an answer using those passages and its earlier training."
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
    "Small suitcase",
    "Pack a wardrobe in one bag.",
    "You need outfits for a week. Instead of packing seven heavy coats, take one coat and a set of light, interchangeable layers. Now imagine the coat itself can travel in a vacuum bag. Those are two separate ways to save space."
   ],
   [
    "Stored numbers",
    "What makes a model heavy?",
    "A trained language model contains many adjustable numbers called weights. A computer stores them using tiny switches called bits. More bits allow more distinct codes. A model with billions of weights can fill a graphics card’s working memory before you even begin changing it."
   ],
   [
    "Compress > Freeze > Adapt",
    "Pack the coat. Change the layers.",
    "Quantisation stores weights using a smaller set of codes. Freezing means leaving those base weights unchanged while training. An adapter is a small set of extra numbers that learns a change to the model’s behaviour, like fitting the outer layer to a new climate."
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
    "Two knobs",
    "The DJ has a problem.",
    "Two microphones are open. One picks up the singer, the other the crowd. You can change how much of each you hear. But during a quiet moment both pick up unwanted chatter. What if all you have is a balance knob?"
   ],
   [
    "The blend",
    "A mix has to add up.",
    "In a language model, attention combines clues from pieces of text. Each clue gets a share of the mix. The usual shares add to one, meaning the entire mix is allocated. Even when every clue is weak, the system has to spread those shares somewhere."
   ],
   [
    "Clues > Mix > Volume",
    "Add a master volume knob.",
    "A head is one little mixing operation inside the model. A gate is a learned control that can turn down what comes out of that operation. The question the model is dealing with helps determine how far the gate opens."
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
    "First token",
    "Why inspect the first word?",
    "A token is a piece of text. Some heads gave the first token a surprisingly large share even when it carried little useful information. Researchers call that an attention sink. They tested whether a gate changed this pattern and whether the models did better on longer passages."
   ]
  ]
 },
 "mews": {
  "icon": "gauge",
  "slides": [
   [
    "Dashboard",
    "One warning light. Then three.",
    "Your car still moves. The temperature gauge is climbing, the battery light flickers and the engine sounds different. Each clue seems small. Together they change how urgently you want someone to look under the bonnet."
   ],
   [
    "A vital sign",
    "What can you measure at a bedside?",
    "A vital sign is a measurement such as how fast someone breathes or how quickly their heart beats. A change can be a clue that the person is becoming unwell. People can have similar readings for very different reasons."
   ],
   [
    "Observe > Score > Add",
    "Build a shared language.",
    "Imagine a dashboard that gives each unusual reading a number of points. Add the points and you get a score that a colleague can quickly understand. The Modified Early Warning Score, or MEWS, combines several observations in this way."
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
    "There are two studies here.",
    "First ask whether people with higher scores more often experience a serious event. Then ask whether showing the score and responding differently improves outcomes. The paper below asks the first question. The car points above are invented and have no clinical use."
   ]
  ]
 },
 "checklist": {
  "icon": "list",
  "slides": [
   [
    "Sound check",
    "Everyone thought someone else did it.",
    "The microphones work. The speaker is on. The wedding starts, and no sound reaches the back row. The team tested every part separately. Nobody checked whether someone at the back could actually hear."
   ],
   [
    "Shared pause",
    "A checklist puts work in the open.",
    "A checklist is a short set of checks at a specific moment. One person asks. Another confirms. Anyone who knows a step has been missed gets a chance to speak while there is time to fix it."
   ],
   [
    "Ask > Confirm > Continue",
    "Listen for the missing answer.",
    "Imagine a sound technician asking the person in the last row for a thumbs-up before the first speech. The value comes from getting an answer. In an operating room, a team can similarly pause to confirm important details together."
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
    "Half of what?",
    "“We cut breakages in half.”",
    "Two couriers make that promise. One used to break two packages in every hundred. The other broke forty. Would the promise save the same number of parcels if you sent a hundred with each company?"
   ],
   [
    "Risk",
    "Start with the total at stake.",
    "Risk means the chance of a particular event during a stated period. In this example we count damaged parcels out of all parcels delivered this month. A fair comparison needs the same definition of damage and a comparable period."
   ],
   [
    "Count > Divide > Compare",
    "Use two ways to describe change.",
    "Absolute change asks how many fewer events happened per hundred. Relative change compares the drop with the old rate. Both are useful. If you hear only the relative change, you are missing the starting point."
   ],
   [
    "1 versus 20",
    "Now open the parcels.",
    "The first courier goes from two broken parcels to one. The second goes from forty to twenty. Each cut breakages by half. For every hundred deliveries, one company saved one parcel while the other saved twenty."
   ],
   [
    "Your turn",
    "A third courier goes from 8 to 6.",
    "Is that a two per cent reduction or a twenty-five per cent reduction? Work out the difference and the fraction separately.~Two fewer per hundred means two percentage points. Divide the two saved by the eight originally damaged to get a 25% relative reduction."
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
    "Smoke alarm",
    "The alarm rings every breakfast.",
    "It wakes you every time toast burns. Everyone complains it is too sensitive. Then a real fire starts in the hallway and the alarm stays quiet. Can a detector ring too often and still miss most fires?"
   ],
   [
    "Two questions",
    "Start with the real fires.",
    "First list every fire, including the ones nobody heard an alarm for. What fraction triggered a warning? That fraction is sensitivity. Now list every warning. What fraction corresponded to a fire? That is a different question with a different starting list."
   ],
   [
    "Event > Alarm > Check",
    "Make two lists on paper.",
    "A hospital prediction system gives a score. Above a chosen cut-off it can raise an alert. To evaluate it, researchers also need a way of deciding who actually had the condition. Otherwise the alarm would be grading its own homework."
   ],
   [
    "10 fires",
    "Count the quiet ones.",
    "In an imaginary building, ten fires occur. The alarm catches three and misses seven. It also rings seventeen times for toast. You heard twenty alarms. Only three of those twenty were linked to fires. Meanwhile seven real fires made no sound."
   ],
   [
    "Your turn",
    "Which fraction measures sensitivity?",
    "Is it three out of ten or three out of twenty? Decide which people or events you would put on your first list.~Three out of ten. Start with the actual fires. Three out of twenty answers how often an alarm was correct."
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
    "Fast replies",
    "Does a fast reply fix a delivery?",
    "A shop finds that customers who get a reply within ten minutes receive their parcels sooner. The manager considers rewarding quick replies. Before spending money, you ask what the warehouse looked like on those days."
   ],
   [
    "Two moving things",
    "A link is a starting point.",
    "When two things tend to happen together, researchers call it an association. One may affect the other. They might also share a cause. Discovering which explanation fits changes what you would try to improve."
   ],
   [
    "Staff > Reply + delivery",
    "Look at the shift roster.",
    "On a well-staffed day someone can reply quickly and someone else can pack the order. A shortage can delay both. Staffing is a possible confounder, a third factor that can make the link between replies and delivery misleading."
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
    "Extra visits",
    "Why did the mechanic come back?",
    "Two cars have identical final readings. One was checked once. The other drew the mechanic back five times in an hour. Even without the earlier numbers, you might wonder what kept pulling the mechanic back."
   ],
   [
    "A second clue",
    "The pattern leaves a trace.",
    "A clinical record can tell you what someone measured and when they recorded it. Extra observations can reflect a nurse’s concern. A computer can learn patterns in those entries by comparing earlier records with what happened afterwards."
   ],
   [
    "Notice > Record > Display",
    "How can a note become a signal?",
    "Imagine lining up the times of checks as dots on a clock. Several close dots might deserve attention. CONCERN uses patterns in nursing records to estimate risk. The trial asked what changes when that estimate becomes visible to a care team."
   ],
   [
    "Two teams",
    "Why assign a whole ward?",
    "Suppose half the staff at one garage receive a new warning display. They share a desk and discuss cars all day. Advice can easily reach the other half. Assigning whole garages to different conditions makes that mixing less likely."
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
    "Rainy day",
    "Two stalls. One bad Tuesday.",
    "You own a stall selling cold juice. A week of rain sends sales tumbling. A friend suggests opening a second juice stall next door. You would have twice as many stalls. Would you have twice the protection?"
   ],
   [
    "A portfolio",
    "A collection can behave differently.",
    "A portfolio is a collection of investments. A return measures how much an investment gains or loses compared with its starting value. Returns change over time. One way to describe risk is to measure how widely those returns swing around their average."
   ],
   [
    "Rain > Juice ↓ > Umbrellas ↑",
    "Give the second stall another job.",
    "An umbrella seller might have a good day when the juice stall struggles. Covariance measures whether two results tend to sit above their own averages together, below together, or on opposite sides. Opposite movements can soften a bad day."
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
    "High tide",
    "Every boat just moved.",
    "A wave lifts every boat in the harbour. One boat also rocks because somebody jumps aboard. If you want to know which boat is most sensitive to the waves, how do you separate the two movements?"
   ],
   [
    "The market",
    "First choose a reference.",
    "An investment’s return is its gain or loss relative to its starting value. A market index combines many investments into one reference. We can compare changes in a single investment with the ups and downs of that reference over the same dates."
   ],
   [
    "Market > Shared move > Extra move",
    "Separate the wave from the passenger.",
    "A piece of company news may affect one business. A broad economic change can affect many at once. Holding many companies can soften isolated surprises. The shared movement can remain, just as adding more boats does not stop the tide."
   ],
   [
    "β = 1.5",
    "Meet beta, the sensitivity number.",
    "Suppose a one-point rise in the market’s return above a low-risk reference usually goes with a 1.5-point rise in a share’s equivalent return. We would describe that fitted sensitivity as a beta of 1.5. Individual days can stray far from it."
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
    "Same basket?",
    "Two shops. The same bill.",
    "One shop sells mandazi. Another sells bread. They look like different businesses until the price of flour jumps. Suddenly both owners have the same problem. How many shared ingredients are hiding inside a collection of investments?"
   ],
   [
    "Shared ingredients",
    "That common influence is a factor.",
    "A factor is a pattern that helps explain why many investments move together. A portfolio is simply a collection of holdings. Two funds with different names can respond similarly if both lean heavily on the same kind of company."
   ],
   [
    "Group > Compare > Track",
    "Make the pattern visible.",
    "Imagine tracking bakeries and fruit stalls every month. Subtract the average change in fruit sales from the change in bakery sales. That difference is a spread. If it moves with a shop’s earnings repeatedly, you have a clue about what the shop is exposed to."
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
    "Four tills",
    "Would you move every cashier?",
    "One checkout served the most people yesterday. You move most of today’s staff there. Then you discover yesterday’s crowd arrived through a side entrance that opens only on Fridays. A precise count led to a shaky decision."
   ],
   [
    "An estimate",
    "Yesterday is only one sample.",
    "A sample is a slice of the information you wish you had. An estimate is your best guess from that slice. The gap between your guess and the underlying quantity is estimation error. A larger spreadsheet can still be missing the busiest days."
   ],
   [
    "Estimate > Choose > Test",
    "A computer can amplify a tiny edge.",
    "An optimiser tries many ways to divide a fixed amount and chooses the best according to a rule. If one investment looks slightly better by accident, the program may give that accident a very large share of the money."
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
    "Lucky streak",
    "One person flipped ten heads.",
    "At a market, a stranger flips a coin ten times and gets heads every time. Impressive. Then you notice a thousand other people flipping coins behind the camera. Would you still call the stranger a magician?"
   ],
   [
    "A fair coin",
    "Start with one attempt.",
    "A fair coin has a one-in-two chance of heads on each independent flip. For two heads in a row, multiply a half by a half. That gives one in four. Keep halving for ten flips and a particular person’s chance is one in 1,024."
   ],
   [
    "Many tries > Best run > Headline",
    "Now bring the crowd back.",
    "With 1,024 independent people trying, you expect about one perfect run on average. Some crowds will have none, some several. Showing only the winner hides how many opportunities luck had to produce that clip."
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
    "Last matatu",
    "Can you still make the connection?",
    "Your matatu arrives at 8:55. The last connecting bus leaves at 9:00. The route planner says you can make it. Now move the arrival time six minutes later. A small delay just changed the whole journey."
   ],
   [
    "Room to move",
    "That is what fragility feels like.",
    "A plan is fragile when a small, believable change in what you assumed produces a large change in what you must do. Sensitivity analysis means changing those assumptions on purpose and measuring the consequences before relying on the plan."
   ],
   [
    "Inputs > Rules > Plan",
    "Give a computer the same problem.",
    "A portfolio rule takes estimates of what investments might earn. It also takes constraints, such as a maximum share for any one holding. It then tries to find a mix that reaches your target while keeping the estimated swings small."
   ],
   [
    "80% cap",
    "Try it with two orchards.",
    "One orchard is expected to yield four crates per plot. The other yields eight. Plant three quarters of your land like the second and the average is seven. If no crop can take more than 80% of the land, the plan still fits."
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
    "No map",
    "You know the route. Or do you?",
    "Your friend drives you through town every day. Every turn looks familiar. Then you have to lead the way alone. Suddenly two side streets look exactly alike. Where did all that confidence go?"
   ],
   [
    "Two memory jobs",
    "Recognising is easier to mistake for knowing.",
    "Recognition happens when you see something and it feels familiar. Recall means bringing it back when the answer is missing. Reading a page again gives you many clues. Closing the book changes the job your memory has to do."
   ],
   [
    "Read > Close > Rebuild",
    "Practise being the driver.",
    "After a ride, draw the route without looking at a map. You have to produce the sequence yourself. That effort to pull information from memory is retrieval practice. Every wrong turn also tells you what you need to check on the real map."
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
    "One evening?",
    "Four songs. One school concert.",
    "You have two chances to rehearse. Both could happen tonight, or you could leave a few days between them. Your answer might change if the concert moves from next week to the end of the year."
   ],
   [
    "Two clocks",
    "First separate the waiting periods.",
    "Clock one starts when you learn a song and stops when you practise it again. That is the study gap. Clock two starts after that practice and stops at the performance. That is the delay until you need the memory."
   ],
   [
    "Learn > Review > Perform",
    "Why might a gap help?",
    "If you repeat the tune immediately, it might still be playing in your head. After a short break you have to rebuild it. Wait a very long time and you might have lost the opening notes. That suggests a question about where the useful middle lies."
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
    "Blank paper",
    "Can you rebuild the map?",
    "Copy a street map carefully and it might look perfect. Put the original away and try to draw your way from the market to the clinic. The missing turns tell you something the neat copy could hide."
   ],
   [
    "Ideas + links",
    "A concept map works like a street map.",
    "Put one idea in each circle. Use an arrow to connect two ideas, then label the arrow with how they relate. “Rain” and “river” are two places on the map. “Feeds” is a connection that explains something."
   ],
   [
    "Water > Vapour > Cloud",
    "Build a chain you can explain.",
    "Warmth helps liquid water become water vapour. When moist air cools, some vapour becomes tiny droplets. A cloud is a collection of such droplets or ice crystals. A labelled map should let you explain how you got from one idea to the next."
   ],
   [
    "2 attempts",
    "Try two ways of drawing.",
    "First copy the chain while looking at it. Then cover it and draw the same three stages from memory. The second attempt requires retrieval, the act of bringing knowledge back without being shown the answer. Mark any arrows you cannot explain."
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
    "Who learned to play chess?",
    "You watched a champion explain six brilliant moves. The board resets. You have to make move seven alone. When did you actually practise choosing between alternatives and explaining why one was better?"
   ],
   [
    "Active learning",
    "Put a decision in the lesson.",
    "A teacher shows a position, pauses and asks everyone to choose a move. You explain yours to a neighbour. They spot a threat you missed. You revise. That cycle of making and checking a decision is one example of active learning."
   ],
   [
    "Predict > Discuss > Revise",
    "What would count as progress?",
    "The room may feel livelier. That is a useful observation, but a different question is whether students can solve new problems later. Compare performance on a common test. Also count how many students complete the course successfully."
   ],
   [
    "Two classes",
    "Even percentages need context.",
    "Suppose ten of twenty students pass in one class and eighty of a hundred pass in another. Averaging the two pass rates gives 65%. Counting all the students gives ninety out of 120, or 75%. Different ways of combining results answer different questions."
   ],
   [
    "Your turn",
    "Which number describes a random student?",
    "Imagine drawing one student’s name from a bag containing all 120 names. Which percentage estimates the chance they passed?~75%. Each person gets one ticket. The 65% calculation instead gives each class the same weight, however many people it contains."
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
    "Training wheels",
    "Who kept the bicycle upright?",
    "A parent holds the back of your bicycle for the entire trip. You travel a kilometre without falling. Have you learned to balance? You can only tell what you contributed once you try a safe stretch without that hand."
   ],
   [
    "Two scores",
    "Finishing and learning can separate.",
    "Supported performance means what you can do while someone helps. Independent performance means what remains when help goes away. If the goal is being able to solve the next problem alone, you need to measure both."
   ],
   [
    "Attempt > Hint > Retry",
    "A hint can leave you work to do.",
    "Suppose a tutor faces “three notebooks cost KSh 150”. One assistant says “KSh 50 each”. Another asks “How many equal shares make up 150?” Both can help you finish. Only the second has left the division for you to choose."
   ],
   [
    "KSh 240",
    "Change the numbers and lose the hint.",
    "Four identical notebooks cost KSh 240. Find the price of one. Then explain why your operation works. If each notebook costs the same, dividing the total into four equal shares gives KSh 60. Multiplying back checks the answer."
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
    "Two coaches",
    "Is the coach better, or the drill easier?",
    "Coach A teaches a short pass. Coach B teaches a difficult long pass. Everyone succeeds more often with A. You want to compare the coaches, but they have been teaching different things."
   ],
   [
    "A fair comparison",
    "People bring different starting skills.",
    "If all the experienced players go to one coach, that coach may look better before training even begins. Random assignment means using chance to decide who goes where. This helps distribute differences between groups."
   ],
   [
    "Group A > Swap > Group B",
    "Give both groups both formats.",
    "In round one, half the players practise short passes with A and half with B. In round two everyone practises long passes, and the groups switch coaches. This is the basic idea of a crossover design."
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
    "Moving target",
    "Are the stairs going up?",
    "Imagine someone walking up a staircase with a yo-yo. A camera zooms in on the toy for half a second. It is falling. Zoom out and you see the person has climbed two floors. Both observations can be true."
   ],
   [
    "Weather & climate",
    "Choose the length of the film.",
    "Weather describes conditions at a particular place and time. Climate describes patterns over much longer periods, including averages and extremes. A thermometer outside your house gives one reading. Many measurements across places and years help us see a wider pattern."
   ],
   [
    "Sunlight > Surface > Heat",
    "Where does warming come from?",
    "Sunlight warms the surface. The warm surface sends energy back out as invisible heat radiation. Carbon dioxide absorbs and re-emits some of that energy. Adding more changes how readily Earth loses heat to space. The temperature gradually adjusts as energy comes in and goes out."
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
    "You rolled a six. Was that luck?",
    "A friend offers two dice. One is fair. The other has been weighted so six comes up more often. You see one six, but you never saw which die was rolled. Can the result tell you for certain?"
   ],
   [
    "Chance",
    "One roll hides the odds.",
    "A fair six-sided die gives you a one-in-six chance of a six. An altered die might give one in three. Both can produce the exact same roll. What changes is how frequently you would expect to see it over many attempts."
   ],
   [
    "Set a line > Replay > Count",
    "Now imagine replaying a summer.",
    "Researchers set a temperature threshold, a line that marks an unusually hot summer. A climate model is a computer simulation of how the climate behaves. Running one many times gives a collection of possible summers to compare."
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
    "Same last drop",
    "Two taps. Two buckets.",
    "Both taps are dripping at exactly the same speed when you walk in. One bucket is almost full and the other is half empty. To explain the difference, what would you want to know about the last hour?"
   ],
   [
    "Rate or total?",
    "Look at the tap, then the bucket.",
    "A rate tells you how much arrives in a period, such as litres each minute. The cumulative amount is everything that has arrived since you started counting. If there is no outlet, you can find that amount by adding up the water from every minute."
   ],
   [
    "Year one > Year two > Total",
    "Start the clock for carbon.",
    "Burning fuels adds carbon dioxide to the air. Annual emissions tell us how much was released during a year. Add each year’s emissions from a specified starting date to get cumulative emissions. Countries can end with the same annual rate after taking very different paths."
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
    "Which crowd?",
    "A third of whom?",
    "A stadium has 1,000 spectators. Sixty bought a snack. Twenty of those bought popcorn. The announcer says “a third chose popcorn”. You look around. Does a third of the stadium really have a bag?"
   ],
   [
    "The denominator",
    "Find the group under the fraction.",
    "The top number counts the thing you care about. The bottom number, called the denominator, names the group you compare it with. Twenty divided by sixty is about 33%. Twenty divided by a thousand is 2%. Both calculations describe the same twenty people."
   ],
   [
    "All deaths > Heat deaths > Added heat",
    "Three groups, one inside another.",
    "Start with deaths during the warm season. Researchers estimate how many are linked to heat. Then they ask how much of that heat burden came from the additional warming caused by human activities. Each step narrows the question."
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
    "Wet laundry",
    "Where did the water go?",
    "You hang a wet shirt outside. By afternoon it is dry. The water has moved into the air as invisible vapour. A forest also sends water into the air, although it has a much better supply system than a shirt."
   ],
   [
    "Roots to air",
    "A tree is part of a water journey.",
    "Roots take in water from the ground. Some moves to leaves and escapes through tiny openings as vapour. That release is called transpiration. Multiply it by many leaves across a forest and it becomes one source of moisture for the air."
   ],
   [
    "Roots > Vapour > Rain",
    "Follow the wind.",
    "Air carrying moisture can move far from the trees. If it cools enough, tiny droplets can form clouds. Some of that water may return as rain. Clearing trees can also change surface heating and air movement. These processes work across different distances."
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
    "Where did it go?",
    "The till is short. Or is it?",
    "A shop takes KSh 10,000 in sales. At closing time there is KSh 6,000 more in the drawer. Before accusing anyone of losing the rest, you check the mobile payments, cash purchases and opening balance."
   ],
   [
    "Stocks and flows",
    "A balance is different from a payment.",
    "The money in the drawer at a moment is a stock. Money entering or leaving during a day is a flow. Likewise, the amount of carbon dioxide already in the atmosphere differs from the amount added during a particular year."
   ],
   [
    "Sources > Air > Sinks",
    "Meet the other accounts.",
    "A source releases carbon dioxide. A sink takes some up. Land and the ocean can act as sinks. If we know what entered the air and what moved out, the difference should help explain the change we measure in the atmosphere."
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
