// Course content. *stars* mark the words that carry the stress when spoken.
const PHRASES = [
  ["Start a meeting", [
    ["*Thanks* for joining, everyone. Let's get *started*.", "Opening on time"],
    ["The *goal* today is to agree on the *next steps*.", "Say the purpose first"],
    ["We have *three* things to cover in *thirty* minutes.", "Sets the pace"],
    ["Before we *begin*, does anyone want to *add* anything?", "Invites others in"],
    ["Could someone take *notes*, please?", "Sharing the work"]]],
  ["Give an update", [
    ["We're on *track* to finish by *Friday*.", "Good news, short"],
    ["*Yesterday* I finished the report. *Today* I'm testing it.", "Daily stand-up"],
    ["We're about *two* days *behind*, and here's the *plan*.", "Bad news with a plan"],
    ["The main *risk* is the *approval*, which is still *pending*.", "Flags a risk early"],
    ["I'm *blocked* on access. I need *help* from the IT team.", "Asks for help clearly"]]],
  ["Share an opinion", [
    ["From my *perspective*, the second option is *safer*.", "Better than 'I think' every time"],
    ["I'd *recommend* starting with a *small* pilot.", "Confident, not pushy"],
    ["The *data* suggests we should *wait*.", "Lets evidence speak"],
    ["Could I add a *quick* point here?", "Joining the discussion"],
    ["Let me *explain* why this *matters*.", "Holds attention"]]],
  ["Disagree politely", [
    ["I see your *point*, but I have a *concern*.", "Respect first, then the problem"],
    ["I'm not sure that would *work*, because of the *budget*.", "Always give the reason"],
    ["Can I *offer* a *different* view?", "Soft way in"],
    ["That's *fair*. What if we tried it *this* way?", "Turns a no into an option"],
    ["I'd *push back* on that *slightly*.", "Direct, still friendly"]]],
  ["Ask and clarify", [
    ["*Sorry*, could you say that *again*, please?", "Better than 'Come again?'"],
    ["Just to make *sure* I understand, you need it by *Monday*?", "Repeat it back"],
    ["Could you give me an *example*?", "When something is unclear"],
    ["When you say *soon*, do you mean *this* week?", "Pins down vague words"],
    ["I'm *not* familiar with that. Could you *explain*?", "Honest and professional"]]],
  ["Buy time", [
    ["That's a *good* question. Let me *think* for a second.", "Silence is fine after this"],
    ["I don't have that *number* now. I'll *send* it by *five*.", "Never guess, promise a time"],
    ["Let me *check* and get *back* to you.", "Simple and trusted"],
    ["Can we take this *offline*?", "Moves a side topic out"],
    ["Let's *come back* to that at the *end*.", "Protects the agenda"]]],
  ["Interrupt and handle interruptions", [
    ["*Sorry* to jump in, but we're running *short* of time.", "Polite interruption"],
    ["Could I just *finish* this point?", "Keeps your turn"],
    ["*Go ahead*, please.", "When two people speak together"],
    ["I'd like to hear from *Priya* on this.", "Brings in a quiet person"]]],
  ["Online calls", [
    ["You're on *mute*.", "The classic"],
    ["Can everyone *see* my *screen*?", "Before you present"],
    ["You're *breaking up* a little. Could you *repeat* that?", "Bad connection"],
    ["I have to *drop off* at *four*.", "Leaving early"],
    ["I'll put the *link* in the *chat*.", "Sharing something"]]],
  ["Close a meeting", [
    ["Let me *summarise* what we *agreed*.", "Shows ownership"],
    ["*So*, the next step is a *draft* by *Tuesday*.", "Action and date"],
    ["*Who* will take this *forward*?", "Names an owner"],
    ["I'll send a *short* summary after the *call*.", "Follow-up"],
    ["*Thanks*, everyone. That was *useful*.", "Warm ending"]]]
];

const UPGRADES = [
  ["Do the needful", "Please approve this by Friday"], ["I will revert back", "I'll reply by tomorrow"],
  ["Prepone the meeting", "Move the meeting earlier"], ["I have a doubt", "I have a question"],
  ["Discuss about the plan", "Discuss the plan"], ["What is your good name?", "May I have your name?"],
  ["Kindly intimate me", "Please let me know"], ["Out of station", "Out of town"],
  ["I passed out in 2020", "I graduated in 2020"], ["Today morning", "This morning"],
  ["It is very bad", "It needs a few changes"], ["I can't do it", "Here's what I can do"]
];

// title, tip, pairs, practice sentence
const SOUNDS = [
  ["v and w", "For v, touch your top teeth to your lower lip and let it buzz. For w, round your lips like a kiss, with no teeth.", [["vest","west"],["vine","wine"],["veil","whale"],["verse","worse"]], "We *very* much *want* to *review* the *work*."],
  ["th as in think", "Put the tip of your tongue lightly between your teeth and blow air. It is not a hard t.", [["thin","tin"],["three","tree"],["thank","tank"],["both","boat"]], "I *think* the *third* *month* is *worth* it."],
  ["th as in they", "Same tongue position, but switch your voice on so it buzzes. It is not a d.", [["they","day"],["then","den"],["those","doze"],["breathe","breed"]], "*They* said *this* is *better* than *that*."],
  ["s and sh", "For s, smile and keep the tongue behind the teeth. For sh, push your lips forward.", [["see","she"],["sip","ship"],["sort","short"],["mess","mesh"]], "*She* will *share* the *sales* *sheet*."],
  ["z and j", "For z, make an s and add your voice. For j, the tongue taps the roof of the mouth first.", [["zest","jest"],["buzz","budge"],["raise","rage"]], "The *design* *team* *uses* *these* *files*."],
  ["p and f", "For p, close both lips and release a puff of air. For f, top teeth touch the lower lip.", [["pan","fan"],["pile","file"],["copy","coffee"],["cheap","chief"]], "*Please* *forward* the *proposal* *file*."],
  ["Short i and long ee", "Short i is quick and relaxed. Long ee is a smile, held longer.", [["ship","sheep"],["fill","feel"],["live","leave"],["sit","seat"]], "*Please* *fill* in the *sheet* this *week*."],
  ["a in bad, e in bed", "Open your mouth wide for bad. For bed, open it only halfway.", [["bad","bed"],["man","men"],["sat","set"],["band","bend"]], "The *manager* *said* the *plan* is *ready*."],
  ["s at the start", "Go straight into the s. Do not add a small i before it: school, not i-school.", [["state","estate"],["steam","esteem"],["spy","espy"],["squire","esquire"]], "*Start* the *school* *project* on the *screen*."]
];

// syllables, stressed one in capitals, plus a hint
const STRESS = [
  ["de VEL op","not DEV-elop"],["COLL eague","two syllables, silent ue"],["COM for table","KUMF-tuh-bl"],["VEG e table","VEJ-tuh-bl"],
  ["pho TOG ra phy","but PHO-to-graph"],["e CON o my","but e-co-NOM-ic"],["WED nes day","WENZ-day"],["ho TEL","second half is strong"],
  ["CAL en dar","not ca-LEN-dar"],["MAN age ment","stress the start"],["in TER pret","in-TUR-prit"],["com MIT tee","kuh-MIT-ee"],
  ["pro NUN ci A tion","nun, not noun"],["RE cord (a file)","re CORD is the action"],["PRE sent (a gift)","pre SENT is the action"],["tech NIQUE","tek-NEEK"]
];

const WORDS = [
  ["align","verb","agree and work in the same direction","Let's align on the deadline before we start."],
  ["clarify","verb","make something easier to understand","Could you clarify the second point?"],
  ["prioritise","verb","decide what is most important","We need to prioritise the client's request."],
  ["escalate","verb","take a problem to someone senior","If it isn't fixed by noon, I'll escalate it."],
  ["delegate","verb","give part of your work to someone else","Good managers delegate early."],
  ["facilitate","verb","help something happen smoothly","Meera will facilitate the workshop."],
  ["mitigate","verb","make a risk or problem smaller","We added a backup to mitigate the risk."],
  ["streamline","verb","make a process simpler and faster","The new form will streamline approvals."],
  ["collaborate","verb","work together","We collaborate closely with the design team."],
  ["implement","verb","put a plan into action","We'll implement the change in March."],
  ["leverage","verb","use something you have to get a better result","We can leverage last year's research."],
  ["anticipate","verb","expect something and prepare for it","We anticipate more orders in December."],
  ["acknowledge","verb","show that you noticed or accept something","Please acknowledge this email."],
  ["elaborate","verb","give more detail","Could you elaborate on the cost?"],
  ["allocate","verb","give time, money or people to something","We allocated two days for testing."],
  ["resolve","verb","solve a problem completely","The issue was resolved last night."],
  ["negotiate","verb","discuss to reach a deal","We negotiated a lower price."],
  ["postpone","verb","move to a later time","Can we postpone the review to Thursday?"],
  ["endorse","verb","support something publicly","The director endorsed our plan."],
  ["streamlined","adjective","simple and efficient","We now have a streamlined process."],
  ["feasible","adjective","possible to do","Is a June launch feasible?"],
  ["concise","adjective","short and clear","Keep your update concise."],
  ["proactive","adjective","acting before a problem appears","She was proactive about the delay."],
  ["tentative","adjective","not final yet","Friday is a tentative date."],
  ["comprehensive","adjective","complete, covering everything","He wrote a comprehensive report."],
  ["crucial","adjective","extremely important","Timing is crucial here."],
  ["viable","adjective","able to work or succeed","We have two viable options."],
  ["transparent","adjective","open and honest","Let's be transparent about the delay."],
  ["accountable","adjective","responsible for the result","I'm accountable for the budget."],
  ["consistent","adjective","staying the same in quality","Her work is consistent."],
  ["adequate","adjective","enough, good enough","We have adequate time to test."],
  ["preliminary","adjective","early, before the main part","These are preliminary numbers."],
  ["bottleneck","noun","the point that slows everything down","Approvals are the bottleneck."],
  ["milestone","noun","an important stage in a project","We reached our first milestone."],
  ["stakeholder","noun","a person affected by the project","We should inform every stakeholder."],
  ["consensus","noun","general agreement in a group","We reached a consensus quickly."],
  ["constraint","noun","something that limits you","Budget is our main constraint."],
  ["agenda","noun","the list of topics for a meeting","I'll share the agenda today."],
  ["rationale","noun","the reason behind a decision","What's the rationale for this change?"],
  ["outcome","noun","the final result","We're happy with the outcome."],
  ["overview","noun","a short general description","Let me give you a quick overview."],
  ["insight","noun","a useful, deep understanding","The survey gave us good insights."],
  ["contingency","noun","a backup plan for problems","Do we have a contingency?"],
  ["turnaround","noun","time taken to finish and return work","The turnaround is two days."],
  ["bandwidth","noun","time or energy to take on work","I don't have the bandwidth this week."],
  ["follow up","phrasal verb","contact again to check progress","I'll follow up with them on Monday."],
  ["reach out","phrasal verb","contact someone","Feel free to reach out to me."],
  ["roll out","phrasal verb","launch something in stages","We'll roll out the update next week."],
  ["wrap up","phrasal verb","finish","Let's wrap up in five minutes."],
  ["look into","phrasal verb","investigate","I'll look into it today."],
  ["bring up","phrasal verb","mention a topic","Thanks for bringing that up."],
  ["figure out","phrasal verb","find the answer","We'll figure out the cause."],
  ["carry out","phrasal verb","do a planned task","The team carried out the audit."],
  ["set up","phrasal verb","arrange or prepare","Shall I set up a call?"],
  ["in the loop","idiom","kept informed","Please keep me in the loop."],
  ["on the same page","idiom","in agreement","Let's make sure we're on the same page."],
  ["touch base","idiom","have a short talk","Let's touch base tomorrow."],
  ["the big picture","idiom","the overall situation","Let's look at the big picture first."],
  ["low-hanging fruit","idiom","easy wins to do first","Start with the low-hanging fruit."],
  ["ballpark figure","idiom","a rough estimate","Can you give me a ballpark figure?"]
].map(([w,k,m,e]) => ({w,k,m,e}));

// title, trick, [wrong, right][], quiz [sentence, options, answer index, why][]
const GRAMMAR = [
  ["Past simple or present perfect", "If you say when it happened, use the past simple. If the time is not said and it matters now, use have + done.",
    [["I have sent it yesterday.","I sent it yesterday."],["Did you finish it yet?","Have you finished it yet?"]],
    [["I ___ the client last Monday.",["have called","called","have call"],1,"Last Monday is a finished time, so past simple."],
     ["We ___ the report. You can read it now.",["have finished","are finish","finishing"],0,"No time given and it matters now."],
     ["She ___ here since 2021.",["works","is working","has worked"],2,"Since + a start point needs have or has."]]],
  ["I know, not I am knowing", "Verbs for states such as know, understand, have, need, want and believe do not take -ing.",
    [["I am having a question.","I have a question."],["I am not understanding.","I don't understand."]],
    [["I ___ your point.",["am understanding","understand","understanding"],1,"Understand is a state."],
     ["We ___ more time.",["need","are needing","needing"],0,"Need is a state."],
     ["They ___ a meeting right now.",["have been","have having","are having"],2,"Here have means hold, an action, so -ing is right."]]],
  ["a, an, the or nothing", "First mention: a or an. Both people know which one: the. General plurals: nothing.",
    [["Please send me report.","Please send me the report."],["The people like the clear emails.","People like clear emails."]],
    [["I have ___ idea.",["a","an","the"],1,"Idea starts with a vowel sound."],
     ["Please close ___ file we discussed.",["a","the","no word"],1,"Both of you know which file."],
     ["It took ___ hour.",["a","an","the"],1,"The h is silent, so hour starts with a vowel sound."]]],
  ["Little words after verbs", "Learn the verb with its partner word. Discuss, order, reach and explain it need care.",
    [["Let's discuss about the budget.","Let's discuss the budget."],["Explain me the process.","Explain the process to me."]],
    [["We discussed ___ the plan.",["about","on","no word"],2,"Discuss takes no preposition."],
     ["She is responsible ___ sales.",["of","for","in"],1,"Responsible for."],
     ["It depends ___ the budget.",["on","of","in"],0,"Depend on."]]],
  ["in, on, at for time", "Go from big to small. In a month or year, on a day or date, at a clock time.",
    [["The call is on 4 pm.","The call is at 4 pm."],["We meet in Monday.","We meet on Monday."]],
    [["The review is ___ Friday.",["in","on","at"],1,"Days take on."],
     ["We launch ___ March.",["in","on","at"],0,"Months take in."],
     ["Let's start ___ 10:30.",["in","on","at"],2,"Clock times take at."]]],
  ["by or until", "By is a deadline: not later than. Until means it continues up to that point.",
    [["Send it until Friday.","Send it by Friday."],["I'm on leave by Monday.","I'm on leave until Monday."]],
    [["Please reply ___ 5 pm.",["by","until","since"],0,"A deadline."],
     ["The office is open ___ 8 pm.",["by","until","from"],1,"It continues to 8."],
     ["I'll finish the draft ___ tomorrow.",["until","for","by"],2,"Finish is one event, so by."]]],
  ["since or for", "Since + a starting point. For + a length of time.",
    [["I work here since five years.","I have worked here for five years."],["He is waiting since an hour.","He has been waiting for an hour."]],
    [["We've used it ___ 2022.",["for","since","from"],1,"2022 is a starting point."],
     ["I've been in this team ___ two years.",["for","since","from"],0,"Two years is a length."],
     ["She has led sales ___ January.",["for","in","since"],2,"January is a starting point."]]],
  ["Polite requests", "Could, would and may sound softer than can or a direct order. Add a reason and a time.",
    [["Send me the file.","Could you send me the file by noon, please?"],["I want leave tomorrow.","Would it be possible to take leave tomorrow?"]],
    [["The most polite request is:",["Give me access.","Could you give me access, please?","I want access."],1,"Could you … please is polite and clear."],
     ["Would you mind ___ this?",["to check","check","checking"],2,"Would you mind + -ing."],
     ["I'd appreciate it if you ___ reply today.",["could","can to","will"],0,"Appreciate it if you could."]]],
  ["If sentences", "Real future: if + present, then will. Imagined: if + past, then would.",
    [["If I will get time, I will call.","If I get time, I'll call."],["If I would be you, I'd wait.","If I were you, I'd wait."]],
    [["If they ___ today, we'll start tomorrow.",["approve","will approve","approved"],0,"Present after if for a real future."],
     ["If we had more people, we ___ faster.",["will be","would be","are"],1,"Imagined, so would."],
     ["I'll call you if I ___ stuck.",["will get","would get","get"],2,"No will after if."]]],
  ["Questions inside questions", "In an indirect question, use normal word order and drop do or did.",
    [["Can you tell me where is the file?","Can you tell me where the file is?"],["I don't know what does it mean.","I don't know what it means."]],
    [["Could you tell me when ___?",["does it start","it starts","starts it"],1,"Normal order: subject, then verb."],
     ["Do you know where ___?",["is she","she is","is she being"],1,"Normal order."],
     ["I'm not sure why ___.",["it failed","did it fail","failed it"],0,"No did."]]],
  ["Words with no plural", "Information, feedback, advice, equipment, work, staff and software stay singular. Add 'a piece of' to count.",
    [["Thanks for your feedbacks.","Thanks for your feedback."],["He gave me an advice.","He gave me some advice."]],
    [["Do you have ___?",["any informations","any information","an information"],1,"Information has no plural."],
     ["The equipment ___ ready.",["is","are","were"],0,"Equipment is singular."],
     ["That was a useful ___.",["advices","advice","piece of advice"],2,"To count advice, say a piece of."]]],
  ["One person, one -s", "He, she, it and one of the … all take a singular verb. After one of, the noun is plural.",
    [["She don't agree.","She doesn't agree."],["One of my friend work there.","One of my friends works there."]],
    [["One of the ___ is broken.",["system","systems","system's"],1,"One of + plural noun."],
     ["He ___ have access.",["don't","doesn't","isn't"],1,"He doesn't."],
     ["Everyone ___ here.",["are","were","is"],2,"Everyone is singular."]]]
];

const SCENES = [
  ["Daily stand-up","a friendly team lead running a short daily stand-up","Good morning! Let's go round quickly. What did you finish yesterday, and what are you working on today?","Yesterday I finished … Today I'm working on … I need help with …"],
  ["Report a delay","a manager who expected the work today and is a little worried","Hi. I was expecting the report today. Where are we with it?","We're two days behind because … Here's the plan …"],
  ["Disagree with a colleague","a confident colleague who wants to skip testing to launch faster","I think we should skip testing and launch this week. We'll save a lot of time, right?","I see your point, but I have a concern …"],
  ["Client call","a polite but busy client asking about progress and cost","Thanks for making time. Could you give me a quick overview of where the project stands?","We're on track. We've finished … The next step is …"],
  ["Job interview","an interviewer for a job in the learner's own field","Welcome! To begin, could you tell me a little about yourself and your work?","I'm currently … Before that … What I enjoy most is …"],
  ["Ask for a raise","a fair manager who needs clear reasons before agreeing","You said you wanted to discuss your role. What's on your mind?","Over the last year I've … I'd like to discuss my salary …"],
  ["Small talk","a new colleague from another office making friendly small talk","Hi, I don't think we've met! I just moved to this team. How long have you been here?","Nice to meet you! I've been here for … How about you?"],
  ["Presentation questions","an audience member asking firm questions after the learner's presentation","Thanks for presenting. Before we go on, what was the main point you'd like us to remember?","The key point is … because …"]
];

const TOPICS = ["Explain what your job is to a ten-year-old","Describe one problem you solved at work","Convince me to use your favourite app","What would make meetings better?","Tell the story of your first day at work","Explain one thing your team does well","Should people work from home? Pick a side","Describe a person you learned a lot from","What is one skill you want this year, and why?","Explain a recent decision and the reason for it"];

const BOOKS = [
  ["thinketh","As a Man Thinketh","James Allen, 1903","How your habits of thought shape your character and work. Short, and easy to finish in a week.","https://librivox.app/book/8452","About 53 minutes, read by Algy Pug"],
  ["hours","How to Live on 24 Hours a Day","Arnold Bennett, 1908","Finding time for yourself around a full working day. Funny and very practical.","https://www.gutenberg.org/ebooks/22453","13 tracks, a human reading"],
  ["","Acres of Diamonds","Russell Conwell","A famous speech: the opportunity you want is often where you already stand.","https://archive.org/details/acres_of_diamonds_1008_librivox","About 4½ hours, with his biography"],
  ["","Meditations","Marcus Aurelius","A Roman emperor's private notes on staying calm, fair and steady under pressure.","https://api.librivox.app/book/12252","About 4¾ hours in 12 parts"],
  ["","The Autobiography of Benjamin Franklin","Benjamin Franklin","A self-taught printer on building good habits, one at a time.","https://archive.org/details/franklin_autobio_gg_librivox","Read by Gary Gilberd"]
];
