export type ResearchThemeKey = "mahogany" | "navy" | "amber" | "forest" | "crimson";

export type ResearchContentBlock =
    | { type: "heading"; level: 2 | 3; text: string }
    | { type: "paragraph"; text: string; emphasize?: boolean }
    | { type: "quote"; text: string; caption?: string }
    | { type: "callout"; title?: string; paragraphs: string[] }
    | { type: "list"; items: string[] }
    | { type: "citations"; heading: string; urls: string[] }
    | { type: "contact"; heading?: string; lines: string[]; linkUrl?: string; linkLabel?: string };

export interface ResearchArticle {
    slug: string;
    href: string;
    volumeNumber: number;
    title: string;
    subtitle?: string;
    byline?: string;
    hubSummary: string;
    theme: ResearchThemeKey;
    blocks: ResearchContentBlock[];
}

export const RESEARCH_ARTICLES: Record<string, ResearchArticle> = {
    "summary-of-research": {
        slug: "summary-of-research",
        href: "/research/summary-of-research",
        volumeNumber: 1,
        title: "Summary of Research on the WFF ’N PROOF Instructional Gaming Program",
        subtitle: "On the WFF 'N PROOF Instructional Gaming Program",
        byline: "WFF ‘N PROOF Publishers",
        hubSummary:
            "A summary of published classroom studies (1972–1978) examining IQ gains, standardized math achievement, attendance, concept transfer, and scoring reinforcement with EQUATIONS and WFF ’N PROOF.",
        theme: "mahogany",
        blocks: [
            {
                type: "heading",
                level: 2,
                text: "Research on the WFF ‘N PROOF Instructional Gaming Program",
            },
            {
                type: "paragraph",
                text: "The WFF ‘N PROOF series of games represent more than forty years of research, development and testing. These efforts has been focused on finding the most effective methods to motivate and teach problem solving, logical thinking, fundamental reasoning and creative, divergent analysis.",
            },
            {
                type: "paragraph",
                text: "Profound and dramatic changes in learning and life attitudes have been observed in schools using these games. These results come from three important discoveries*:",
            },
            {
                type: "callout",
                paragraphs: [
                    "(1) Resource Allocation Games that allow students to create a rich, interactive, problem-solving environment involving a broad range of academic subject matter.",
                    "(2) Classroom Tournament Methods that generate tremendous motivation and efficient dissemination through peer teaching. Tournaments use carefully adjusted competition to allow players of all ability levels to demonstrate meaningful success and receive positive, public reinforcement.",
                    "(3) Special Game Rules and Scoring Methods that dramatically accelerate and deepen the acquisition of specific curriculum concepts. Constant, focused reinforcement of these concepts are provided throughout the school year.",
                ],
            },
            {
                type: "heading",
                level: 2,
                text: "Higher IQ Scores",
            },
            {
                type: "paragraph",
                text: "The first studies published (in 1972) on the effects of resource allocation games involved IQ tests on groups of students playing WFF ‘N PROOF: The Game of Modern Logic intensively for three weeks in summer school classes. The average increase in the non-verbal I.Q. scores was more than 20 points. Although researchers have questions about the sort of intelligence actually measured by such tests, it is clear that there was a dramatic improvement in the problem-solving skills utilized in such exercises.",
            },
            {
                type: "heading",
                level: 2,
                text: "Increased Math Achievement",
            },
            {
                type: "paragraph",
                text: "The WFF ‘N PROOF game format was adapted to mathematics in 1962 producing EQUATIONS: The Game of Creative Mathematics. This allowed direct focus on a broad range of the standard arithmetic and pre-algebra curriculum.",
            },
            {
                type: "paragraph",
                text: "The refinement of classroom tournament methods with EQUATIONS led (in 1972) to studies on the combined effect on mathematics achievement. Math classes in urban schools using twice-a-week EQUATIONS tournaments for 9 weeks showed average student achievement gains on standardized tests that were more than double those produced in conventional classes.",
            },
            {
                type: "heading",
                level: 2,
                text: "Low Ability Students Improve the Most!",
            },
            {
                type: "paragraph",
                text: "Further, the above EQUATIONS study indicated that the greatest increase in achievement occurred among students in classes previously identified as “low ability”. It is critical for students at all ability levels to have their success recognized and reinforced in any competitive activity (including school).",
            },
            {
                type: "paragraph",
                text: "At a time when most urban U.S. school districts face extreme challenges, these results offer an effective solution for students not served by traditional methods of instruction, grade competition and curriculum tracking.",
            },
            {
                type: "paragraph",
                text: "There are much more effective and enjoyable methods to inspire all levels of learners in a class simultaneously. It is not necessary to settle for lowered expectations in any group.",
            },
            {
                type: "heading",
                level: 2,
                text: "Dramatically Improved Attendance",
            },
            {
                type: "paragraph",
                text: "Some urban schools in the U.S. have absenteeism rates as high as 30% on any given day. For such schools, attendance is one of the most pragmatic predictors of student attitudes and resulting retention and graduation rates.",
            },
            {
                type: "paragraph",
                text: "A controlled year-long study (1976) in inner city math classes using the same teachers to conduct both control and experimental classes found that the absentee rate for students participating in twice-a-week EQUATIONS classroom tournaments was reduced to less than one third that of students receiving only traditional math instruction.",
            },
            {
                type: "paragraph",
                text: "Amazingly this beneficial effect on attendance carried over to the other subjects and classes that the games students were enrolled in.",
            },
            {
                type: "paragraph",
                text: "Further, students switched from games math classes in the first semester to traditional math instructions for the second semester resumed their poor attendance behavior at a rate approximately double that of their own absentee rate during the first semester. Clearly, EQUATIONS tournaments in math class had a profound impact on student attitudes toward learning in general and participation at the most fundamental level.",
            },
            {
                type: "heading",
                level: 2,
                text: "Increased Skill in Applying Math Ideas",
            },
            {
                type: "paragraph",
                text: "In 1977, a study was published showing that students learning specific math concepts in the complex problem-solving environment of an EQUATIONS match understand and apply those concepts more deeply. Students engaging in regular classroom EQUATIONS tournaments were exposed to a series of specially designed teaching matches in which they were taught specific new math concepts in a simulated game situation.",
            },
            {
                type: "paragraph",
                text: "These students were significantly more effective at recognizing relevance and applying the targeted concepts than students from any of the control groups (including students who regularly played EQUATIONS but were taught the targeting ideas through traditional instruction).",
            },
            {
                type: "paragraph",
                text: "This result was the impetus for a decade-long project to develop a comprehensive series of computerized teaching matches, each designed to teach a specific math concept. The resulting DIG Math Program and the EQUATIONS Challenge Matches programs cover a broad curriculum in this manner. When used along with regular classroom EQUATIONS tournaments, these programs offer an encyclopedia of new ideas that can be rapidly circulated among the gaming group.",
            },
            {
                type: "heading",
                level: 2,
                text: "Dramatic Success in Reinforcing Concepts through Simple Scoring",
            },
            {
                type: "paragraph",
                text: "Continued experimentation and evolution of game rules have extended the range of curriculum topics dealt with by EQUATIONS and other similar games. It has also led to surprising discoveries about the motivational impact of how games are scored.",
            },
            {
                type: "paragraph",
                text: "In 1978, a study was published on the effect of offering bonus points in scoring to students who used specific math concepts in the solutions they presented during EQUATIONS matches. Over the course of a year, students in classes using this special scoring system mastered the targeted concepts at a level 200% to 300% higher than students in classes using EQUATIONS without the special scoring system.",
            },
            {
                type: "paragraph",
                text: "This increase in mastery of specific concepts was over and above the general achievement gains usually associated with EQUATIONS tournaments in class. The fact that the learning of specific concepts can be so readily accelerated by such simple methods is astonishing, but it highlights the quality of attention that students will give to activities that “really matter”.",
            },
            {
                type: "heading",
                level: 2,
                text: "Future Directions for Research – the “Basic Skills” Conundrum",
            },
            {
                type: "paragraph",
                text: "The current national emphasis on standardized testing of minimum skills as a yardstick for teacher and administrative competence should hopefully fuel the search for programs that can dramatically improve performance on such tests.",
            },
            {
                type: "paragraph",
                text: "Unfortunately, in many schools, the result has been vastly increased classroom time spent on “preparing” for the tests (not surprising, given the stakes). Teachers who now spend a month or more drilling classes on material from this all-important determiner of funding and job security are not likely to feel there is time to spare for additional programs – however useful.",
            },
            {
                type: "heading",
                level: 2,
                text: "Study and Beta Test Schools Welcome",
            },
            {
                type: "paragraph",
                text: "Experiences in schools using EQUATIONS tournaments strongly suggest that dramatic gains in basic skills test scores are possible – without formal “test preparation”.",
            },
            {
                type: "paragraph",
                text: "Learning basic skills in order to engage in an integrated, higher-order thinking activity is a lot more inspiring than endless drills on isolated skills. Further, the repeated practice of a series of individual skills does not necessarily lead to synthesis and integration any more than the separate exercise of the individual muscles involved in bicycle riding will teach you how to ride one.",
            },
            {
                type: "paragraph",
                text: "The authors of the Instructional Gaming Program would welcome districts seeking to document the effect of EQUATIONS tournaments on improved standardized test scores. However, decades of experience suggests that successful research studies do not necessarily cause a stampede to implementation.",
            },
            {
                type: "callout",
                paragraphs: [
                    "We are currently developing video and internet-based professional development courses and internet-based games tournaments that will allow class matches to be conducted outside normal school hours from home or other sites.",
                    "These innovations should reduce costs for implementation and deliver the full benefit of the program with reduced class time. Hopefully, these developments can overcome the final hurdles to widespread implementation.",
                ],
            },
            {
                type: "paragraph",
                text: "WFF ‘N PROOF Publishers welcomes inquiries from educators, parents and corporations interested in participating in or promoting these projects.",
                emphasize: true,
            },
        ],
    },

    "math-education-in-america": {
        slug: "math-education-in-america",
        href: "/research/math-education-in-america",
        volumeNumber: 2,
        title: "Math Education in America",
        subtitle: "Why Technology Can’t Fix Math Education in America",
        byline: "By Buzz Allen",
        hubSummary:
            "Buzz Allen’s essay on why educational technology alone cannot solve math education, and how peer-learning game tournaments and Online EQUATIONS support teacher professional development.",
        theme: "navy",
        blocks: [
            {
                type: "heading",
                level: 2,
                text: "Why Technology Can’t Fix Math Education in America",
            },
            {
                type: "paragraph",
                text: "A carpenter I worked with once sent me to fetch the “board stretcher” from his toolbox after I had cut one too short. As I returned puzzled through a grinning group of contractors, he observed that “Any tool is only as good as the guy using it… measure twice, cut once.”",
            },
            {
                type: "paragraph",
                text: "I never forgot this baptismal experience in jobsite training. Seems to me it applies as much to the field of educational technology as it does to greenhorn construction assistants.",
            },
            {
                type: "paragraph",
                text: "Since the 1980’s, technology has been dumped into the American school system amidst ever more fervent predictions of “The Revolution in Learning” it would produce.",
            },
            {
                type: "paragraph",
                text: "I’m not saying the Information Age hasn’t changed many things. Of course, it has…. and yet, it’s revealing to consider the things it has not changed – the sort of things that depend less on the tools than on the people using them.",
            },
            {
                type: "paragraph",
                text: "“Garbage in… garbage out” is the searingly frank proverb that predicts the limits of technology to improve educational quality. Why don’t we get what we want out of our schools? Hmmm. What do we put in?",
            },
            {
                type: "paragraph",
                text: "Well, we start by vastly underpaying American teachers and thus depend upon the inherent saintliness of any high performing folks who will love the profession regardless. We also attract some to whom a 25K a year starting salary for WYAO in a critical field looks like a good deal.",
            },
            {
                type: "paragraph",
                text: "I don’t know what the current stats are, but in the 80’s I was told that the average School of Ed candidate generally placed in the bottom third quartile of college students (That’s the 25% – 50% percentile crowd – not exactly the realm of rocket science.)",
            },
            {
                type: "paragraph",
                text: "But regardless, most of them are good people, with big hearts, interested in learning, who want to help kids. Okay. You go to war with the army you have… and we owe it to them to give them what they need to succeed.",
            },
            {
                type: "paragraph",
                text: "Finland pays its teachers four times our rates and recruits from the top tenth percentile of college grads. And everything they do seems to work. But nobody is prescribing that recipe for the massive American educational workforce.",
            },
            {
                type: "paragraph",
                text: "And our top 1% (the ones who could afford it) seem to be doing everything they can these days to avoid paying for anything except the cheapest politicians they can buy. Lovely, but not my battle. So, what to do?",
            },
            {
                type: "paragraph",
                text: "There’s an old Indian proverb that tells the story of an overloaded goat unable to carry a farmer’s bumper crop to market. The farmer’s options are: a) lighten the load… or b) strengthen the goat.",
            },
            {
                type: "paragraph",
                text: "Lightening the load is inherently distasteful – loss of money, extra trips, low efficiency, etc. In earlier decades we sought to increase educational quality through small class sizes and added instructional aides (thus lightening the load.)",
            },
            {
                type: "paragraph",
                text: "I’m not saying this hasn’t helped teachers but I don’t think anyone is completely satisfied with the result of that approach alone.",
            },
            {
                type: "paragraph",
                text: "So, what about that strengthening the goat idea? How do you do that? I mean, really do it. For elementary and middle school math teachers. How do you cultivate a profound understanding of mathematics in them while also increasing their effectiveness to communicate those advanced concepts to students in an inspiring way?",
            },
            {
                type: "paragraph",
                text: "Clamoring for ever harder standardized tests and bludgeoning everyone when they fall short is just plain stupid. When did fear-based, negative reinforcement ever make anyone do better at anything? So much for Common Core in practice… despite high expectations generally being better than low ones.",
            },
            {
                type: "paragraph",
                text: "Do we send teachers back to the same schools that trained them in the first place? With the same methods? That sounds like the classic definition of ignorance – same people, doing the same thing in the same way and expecting different results. We actually need a new approach.",
            },
            {
                type: "paragraph",
                text: "Peer learning through games is one of the most powerful, motivating methods in education. But you need the right sort of games to make the most of it… and the right methods for using them.",
            },
            {
                type: "paragraph",
                text: "The games should be comprehensive and profound so they cover the curriculum at depth, yet flexible enough for both remedial and gifted students. And the methods for using them should manage competition in a balanced way – it being such a massive two-edged sword.",
            },
            {
                type: "paragraph",
                text: "There’s no quicker way to reinforce negative attitudes toward math than to have a struggling student get pounded repeatedly in front of peers. At the same time, no more powerful inspiration exists than public triumph with recognition for performance at every ability level.",
            },
            {
                type: "paragraph",
                text: "These are the hallmarks of the Instructional Gaming Program developed at the University of Michigan over a forty year period with board games like EQUATIONS, ON-SETS and WFF ‘N PROOF.",
            },
            {
                type: "paragraph",
                text: "Recently, while working with programmers to finish the online version of EQUATIONS: The Game of Creative Mathematics, I began thinking about how it could be used for professional development of teachers.",
            },
            {
                type: "paragraph",
                text: "Teachers are incredibly busy. Usually, they don’t have the luxury of experiencing a learning approach in the same way over time as students do. The really cool thing about Online EQUATIONS is that it can be used to deliver continuing education classes to teachers, at home, in their pajamas, playing the game with peers at the most appropriate pace in a non-threatening way. I say non-threatening because matching wits in a competitive online game with middle schoolers is a daunting proposition for most adults.",
            },
            {
                type: "paragraph",
                text: "Who configures the phones in your household and downloads the latest apps and music? My bet is your resident IT wiz is under 18 and for good reasons.",
            },
            {
                type: "paragraph",
                text: "So teachers need to play EQUATIONS with other teachers to experience the application of advanced math concepts at their own pace. And Online EQUATIONS is the perfect tool for that. It also lets them appreciate, first hand, how managing competition and reinforcement can be built into the tournament structure automatically by the program. All this translates to easy implementation with their own students afterward.",
            },
            {
                type: "paragraph",
                text: "So there are enjoyable ways to expand teacher’s understanding of mathematics and give them effective tools to use in class. There is hope for American math education.",
            },
            {
                type: "contact",
                heading: "Join the Revolution",
                lines: [
                    "We are disseminating Online EQUATIONS to schools for free and training teachers in their pajamas.",
                    "It works.",
                    "Call me if your school or class might be interested: 641-919-2466",
                ],
            },
        ],
    },

    "naked-math": {
        slug: "naked-math",
        href: "/research/naked-math",
        volumeNumber: 3,
        title: "Naked Math",
        subtitle: "Are you ready for NAKED MATH?",
        byline: "By Buzz Allen",
        hubSummary:
            "Buzz Allen’s essay exploring why Resource Allocation math games like EQUATIONS build holistic mathematical understanding more effectively than isolated drills or story problems.",
        theme: "amber",
        blocks: [
            {
                type: "heading",
                level: 2,
                text: "Are you ready for NAKED MATH?",
            },
            {
                type: "paragraph",
                text: "I have a good friend, Eric, who is a math professor and respected teacher. (He was one of a half dozen primary contributors to a National Science Foundation textbook project in the 90’s.)",
            },
            {
                type: "paragraph",
                text: "He’s been aware of my family’s work with the game EQUATIONS for decades. In a talk several years ago about our online programming project, he made a very candid and insightful observation.",
            },
            {
                type: "paragraph",
                text: "It went something like this:",
            },
            {
                type: "quote",
                text: "“Well, the math teaching profession in America spent several decades creating lists of objectives with drill and practice exercises to reinforce them …and that didn’t seem to work.”",
            },
            {
                type: "quote",
                text: "“So, then we tried creative and relevant story problems as the basis for curriculum and that has had limited success… and there you still are with that wonderful game with all this NAKED MATH and kids loving it… maybe the world is finally ready for that!”",
            },
            {
                type: "paragraph",
                text: "“Oh, my God” I said, “NAKED MATH – we should have used that name instead of Online EQUATIONS!” We both shared a laugh, but the thought stuck with me.",
            },
            {
                type: "paragraph",
                text: "What is it about this game based on Resource Allocation math problems that is so much more interesting and effective than traditional methods?",
                emphasize: true,
            },
            {
                type: "paragraph",
                text: "It certainly has something to do with the rich environment.",
            },
            {
                type: "paragraph",
                text: "When you consider all the Solutions that can be built equal to a numerical Goal by choosing among twenty-four single-digit numerals and operations, the number of potential Solutions usually runs into the hundreds – with everything from simple arithmetic to complex relations between algebraic operations in play.",
            },
            {
                type: "paragraph",
                text: "In fact, any time a mathematical operation appears in the game, you cannot exclude absolutely anything someone might do with it – and in relation to all the other operations available as well. So, yes, it is amazingly rich.",
            },
            {
                type: "paragraph",
                text: "And within this incredibly rich environment, it’s the players’ knowledge and insight that determines the complexity of what actually gets applied in the game.",
            },
            {
                type: "paragraph",
                text: "This is a blessing and self-regulating factor, but it also leaves a tantalizing sense that in every match, players only touch part of the mysterious whole of the system they are exploring.",
            },
            {
                type: "paragraph",
                text: "The intensity of problem solving in every minute of EQUATIONS is only approached by something like the SAT test or similar ordeal. Yet, matching wits in EQUATIONS is a blast and kids will voluntarily do it for hours.",
            },
            {
                type: "paragraph",
                text: "Try getting that kind of response by offering them a handy five-page list of story problems to slog through… oh, goody.",
            },
            {
                type: "paragraph",
                text: "And EQUATIONS has all the elements that make classic games great: the bluffing of poker combined with the strategic planning and counter-moves of chess.",
            },
            {
                type: "paragraph",
                text: "All of this unfolds as the end game crystallizes from the multi-faceted potential present at the start down to a few elegant Solutions in the final challenge.",
            },
            {
                type: "paragraph",
                text: "When one adds in systems for balanced competition with tournament structures that reward players at all ability levels simultaneously, the whole effect in a classroom is absolutely electric.",
            },
            {
                type: "paragraph",
                text: "It is this systemic whole that is not created by traditional instruction. Efforts at objectification will never develop wholistic appreciation of mathematical systems.",
            },
            {
                type: "paragraph",
                text: "Fred Goodman, esteemed professor at the University of Michigan (and one of my dad’s closest colleagues), often used the example of the futility of objectification for learning something like how to ride a bicycle.",
            },
            {
                type: "paragraph",
                text: "You could identify and analyze each muscle, tendon and ligament involved in bike riding. You could develop a series of drills that maximally exercise each one of those individual components. But such an approach would have no value whatsoever in actually learning to ride a bike. Why?",
            },
            {
                type: "paragraph",
                text: "Because we all know the wholistic integration of velocity, balance and “feel” that learning to ride a bike involves.",
            },
            {
                type: "paragraph",
                text: "After mastering that integrated experience, THEN doing all those exercises might make you into Lance Armstrong – but it is not a way to grasp the initial synthesis.",
            },
            {
                type: "paragraph",
                text: "Appreciating the primary system of mathematics – the arithmetic and algebraic operations and their relationships that form the bedrock of K-12 education, is a lot like riding a bike. Breaking it into hundreds of parts disallows appreciation of the systemic whole.",
            },
            {
                type: "paragraph",
                text: "Playing EQUATIONS succeeds because that whole potential is present at the start of every match and then proceeds toward specific Solutions as the game unfolds. I think this is the magic of it.",
            },
            {
                type: "paragraph",
                text: "How each match starts with the whole of the possible mathematics and then crystallizes down to a specific elegant Solution meeting the constraints created by the alternating player moves.",
            },
            {
                type: "paragraph",
                text: "As the minds of players swing back and forth between scanning the potential of the whole and focusing on the specific Solutions, flexibility for handling real-life problems is cultured.",
            },
            {
                type: "paragraph",
                text: "Real-life challenges are always resource allocation problems with many possible approaches. To succeed, it’s always useful to consider:",
            },
            {
                type: "list",
                items: [
                    "What are the most elegant Solutions?",
                    "What are the economical ones?",
                    "Have we missed any economical Solutions in the past?",
                ],
            },
            {
                type: "paragraph",
                text: "These are the basic decision-making questions EQUATIONS players reflect upon with every move in the game. And this is what makes this game so special and powerful.",
            },
            {
                type: "contact",
                heading: "Are you ready for NAKED MATH?",
                lines: [
                    "With kids loving every minute of it?",
                    "Contact me, it has never been easier than with Online EQUATIONS.",
                    "Layman G. (Buzz) Allen",
                    "641-919-2466",
                    "enswell@gmail.com",
                ],
                linkUrl: "https://gamesforthinkers.org",
                linkLabel: "gamesforthinkers.org",
            },
        ],
    },

    "online-games": {
        slug: "online-games",
        href: "/research/online-games",
        volumeNumber: 4,
        title: "Online Games: What Do They Teach?",
        subtitle: "What do they teach?",
        byline: "By Buzz Allen",
        hubSummary:
            "Buzz Allen’s essay comparing popular entertainment video games and electronic workbooks with high-yield Resource Allocation games such as Online EQUATIONS and Math Science Quest.",
        theme: "forest",
        blocks: [
            {
                type: "quote",
                text: "“What do online games teach us?” is NOT a useful question…",
                caption: "“What kind of games teach students the stuff we want them to learn?” is a better one…",
            },
            {
                type: "paragraph",
                text: "An awful lot of current academic study of online gaming seems to be focused on identifying what is actually being taught by popular offerings.",
            },
            {
                type: "paragraph",
                text: "Do Minecraft and World of Warcraft develop and exercise certain cognitive abilities? Of course, you say.",
            },
            {
                type: "paragraph",
                text: "But do they culture the same skills and knowledge we usually seek from a formal education? Probably not so much, you might admit… not exactly the Common Core Standards, right?",
            },
            {
                type: "quote",
                text: "Yeah, but how could we ever make the Common Core Standards as much fun as blowing stuff up?",
                caption: "Good question, Skywalker…",
            },
            {
                type: "paragraph",
                text: "Ever proliferating electronic workbooks slap Candyland graphics on drill and practice math problems and pass them off as “educational games”. They have not exactly created chess or poker in the process… (even if one occasionally gets to blow stuff up.)",
            },
            {
                type: "paragraph",
                text: "At the same time, modeling instructional gaming after popular consumer programs usually falls short from an instructional efficiency point of view. (Spending a lot of time rooting about in an “adventure learning” dungeon to occasionally solve a story problem riddle in order to open the magic treasure door is not really a concentrated, high yield teaching method.)",
            },
            {
                type: "callout",
                paragraphs: [
                    "Aren’t there any great games whose constant, primary activity teaches the very things we want students to learn?",
                    "Games that focus as intensively on academic subjects as chess does on strategy?",
                    "And that are really FUN to play?",
                    "Where are the games like that?",
                ],
            },
            {
                type: "paragraph",
                text: "This is a loaded question… coming from me, given the household I grew up in, and the many decades of academic game development that we are still attempting to foist upon the world.",
            },
            {
                type: "paragraph",
                text: "Yes, Virginia, there are such games…and if the adults in charge of the schools will help… we can all play and learn more, faster than a soggy old textbook will ever teach anyone.",
                emphasize: true,
            },
            {
                type: "paragraph",
                text: "We may never know exactly what Grand Theft Auto teaches you (except that running over the hooker is always worth 25 extra points) but…do we really care?",
            },
            {
                type: "paragraph",
                text: "If instead you learn to employ advanced math concepts as game winning strategies and become adept at scanning available resources in real life problems to select the most relevant ideas to apply for the most economical solutions… should anyone care what you might have learned becoming a Level 200 Dungeon Master? Really? I don’t think so.",
            },
            {
                type: "callout",
                title: "So check out Online EQUATIONS and Math Science Quest",
                paragraphs: [
                    "These are Resource Allocation games that teach real life problem-solving skills with mathematics and scientific reasoning in a more engaging and intensive way than sitting for the SAT test.",
                    "And these games are as much fun to play as chess or poker for the right reasons.",
                    "They are classic blends of strategy, bluffing, and the triumph of superior knowledge through flashes of intuitive insight.",
                ],
            },
            {
                type: "contact",
                heading: "Sound like what you want your kids to grow up doing?",
                lines: ["Start Playing Today"],
                linkUrl: "https://gamesforthinkers.org",
                linkLabel: "gamesforthinkers.org",
            },
        ],
    },

    "games-gods-grades": {
        slug: "games-gods-grades",
        href: "/research/games-gods-grades",
        volumeNumber: 5,
        title: "Games, Gods and Grades",
        byline: "By Fred Goodman, Professor of Education, Emeritus, University of Michigan (1/27/07)",
        hubSummary:
            "Fred Goodman’s essay contrasting puzzle-based schooling with game-based education, examining how EQUATIONS and Queries ’n Theories cultivate real-world reasoning and scientific inquiry.",
        theme: "crimson",
        blocks: [
            {
                type: "quote",
                text: "“Games are to puzzles as mysteries are to secrets…”",
            },
            {
                type: "paragraph",
                text: "School grades may be misleading because the problems students learn to solve in school may not be the kind of problems they face after they graduate.",
                emphasize: true,
            },
            {
                type: "paragraph",
                text: "Solving a puzzle brings closure to a problematic situation. The creator of a puzzle must not pose a problem that does not have a solution. Success at puzzle solving can be measured by comparing the speed, completeness and elegance of different solvers’ performance and by assessing the relative difficulty of the puzzle.",
            },
            {
                type: "paragraph",
                text: "Closure in a game is defined by the game rules not by a problem being solved the way the creator specified. The creator of a game constructs a situation in which players are both the posers and solvers of one another’s problems.",
            },
            {
                type: "paragraph",
                text: "Success at games is measured in a startlingly surprising variety of ways, not just in terms of whether a player’s team wins or loses. These characterizations lead me to the following points.",
            },
            {
                type: "heading",
                level: 2,
                text: "First, an analogy:",
            },
            {
                type: "paragraph",
                text: "Games are to puzzles as mysteries are to secrets.",
            },
            {
                type: "heading",
                level: 2,
                text: "Second, a claim:",
            },
            {
                type: "paragraph",
                text: "The more you know about a mystery, the more mysterious it becomes. The more you know about a secret, the less secret it becomes.",
            },
            {
                type: "heading",
                level: 2,
                text: "Third, a comparison:",
            },
            {
                type: "paragraph",
                text: "A puzzle creator is “God-like” in that the creator constructs both the problem and the correct solution to it.",
            },
            {
                type: "paragraph",
                text: "A game creator is “God-like” in that the creator constructs the rules that enable participants to make choices that affect each other, provide a criterion by which to compare the participants’ overall success, and specify when the activity ends.",
            },
            {
                type: "heading",
                level: 2,
                text: "Fourth, an observation:",
            },
            {
                type: "paragraph",
                text: "Schools tend to pose problems to students in the form of puzzles far more than in the form of games. This can result in students being taught to think that there is an answer to every question, a solution to every problem. There is an endless array of secrets that others know and you don’t.",
            },
            {
                type: "paragraph",
                text: "When students leave school they frequently find that problems in the “real world” tend not to have “once and for all” solutions. Many problems seem to have no solution at all. People create problems themselves and solve problems created by others.",
            },
            {
                type: "paragraph",
                text: "They begin to think in terms of strategies for coping with their problems, strategies that serve their ends but can be expected to conflict with other people’s goals. Therefore a puzzle-based education might not prepare people for life after school as well as a game-based education might.",
            },
            {
                type: "paragraph",
                text: "These four points call into question the importance that our society assigns to school grades.",
            },
            {
                type: "paragraph",
                text: "In many contemporary upwardly mobile families getting good grades is right up there with “Godliness.” (In some families good grades are probably ranked even higher than “Godliness.”)",
            },
            {
                type: "paragraph",
                text: "Grading is intended not only to give feedback to students in a manner that might help them learn better in the future, grading is intended to sort people out in terms of their future value to others.",
            },
            {
                type: "paragraph",
                text: "If pernicious grade inflation is to be avoided, some students must learn to adjust to the fact that they just aren’t as good at solving certain kinds of problems as others are.",
            },
            {
                type: "paragraph",
                text: "Further, they learn that some kinds of problems are more important than others. But what if the problems that are the basis for such conclusions aren’t the kind of problems that people need to solve when they get out of school?",
            },
            {
                type: "paragraph",
                text: "The answer to that question might well have economic implications but there could be even more serious consequences.",
            },
            {
                type: "paragraph",
                text: "As the world moves closer and closer to a world where Gods collide and their followers depend with greater and greater certainty on the correctness of their God’s solution, we need to look more closely at the relations that might exist between games, Gods and grades.",
            },
            {
                type: "paragraph",
                text: "If learning is conceived primarily as a matter of finding the one correct answer according to the teacher who already knows the answer, and students’ sense of worth is tied to their ability to discover, understand and accept that correct answer, we may be encouraging, even in our secular schools, a tendency towards sectarian thinking.",
                emphasize: true,
            },
            {
                type: "paragraph",
                text: "There are practical alternatives to the puzzle approach, alternatives that encourage people to reflect upon, cope with, and even enjoy mysteries.",
            },
            {
                type: "paragraph",
                text: "That games are analogous to mysteries does seem to be the case insofar as progress towards higher and higher levels of game playing proves to bring greater and more confusing challenges.",
            },
            {
                type: "paragraph",
                text: "“Solutions” that worked at one level are exposed quickly as solutions that were only relevant to the prior situation. This follows whether the game is bridge, chess, football … or to move closer to the topic at hand … EQUATIONS: The Game of Creative Mathematics.",
            },
            {
                type: "paragraph",
                text: "EQUATIONS, created by Layman Allen, has been played by generations of students nationally for forty-some years.",
            },
            {
                type: "paragraph",
                text: "The game speaks profoundly to the question of what it means to be right, focusing attention on imaginative and efficient use of resources.",
            },
            {
                type: "paragraph",
                text: "Students are continuously shifted to learning environments that maximize the challenges to each one and are provided with opportunities to make tangible, positive contributions to their team. Their performance is recorded and shared in a constructive, motivating form of grading.",
            },
            {
                type: "paragraph",
                text: "Similarly Allen’s Queries ‘n Theories: The Game of Science and Language offers students the opportunity to practice performing the act of asking good questions, guided by the construction and testing of theories, in a way that illustrates the very essence of the scientific method.",
            },
            {
                type: "paragraph",
                text: "Further, it does so in a way that teaches the relationship between “facts” and “theories” in a manner that is worthy of the attention of anyone concerned with how those two words are used and abused in contemporary discussions of science, religion and policy.",
            },
            {
                type: "paragraph",
                text: "The example of EQUATIONS and Queries ‘n Theories is offered to demonstrate that the points being argued are not solely theoretical. There is a great deal of experience with the use of soundly constructed educational games that manage competition constructively.",
            },
            {
                type: "paragraph",
                text: "The example, however, might also serve as “the exception that proves the rule.” That is, even the best of educational games tend to be marginalized and channeled in the direction of extra-curricular activities.",
            },
            {
                type: "paragraph",
                text: "Schools pose problems in the form of puzzles, almost to the complete exclusion of problems posed in the form of games. That observation deserves serious attention because how a problem is structured makes all the difference in the world.",
                emphasize: true,
            },
            {
                type: "citations",
                heading: "Previously Appeared In:",
                urls: [
                    "http://rationalmathed.blogspot.com/2008/06/game-gods-and-grades-fred-goodman-runs.html",
                    "http://thenjournal.org/essay/248/",
                ],
            },
            {
                type: "contact",
                lines: ["See gamesforthinkers.org for more on EQUATIONS and Queries 'n Theories."],
                linkUrl: "https://gamesforthinkers.org",
                linkLabel: "gamesforthinkers.org",
            },
        ],
    },
};

export const RESEARCH_ARTICLE_LIST: ResearchArticle[] = [
    RESEARCH_ARTICLES["summary-of-research"],
    RESEARCH_ARTICLES["math-education-in-america"],
    RESEARCH_ARTICLES["naked-math"],
    RESEARCH_ARTICLES["online-games"],
    RESEARCH_ARTICLES["games-gods-grades"],
];
