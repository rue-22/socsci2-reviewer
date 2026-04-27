export const title = "Long Exam 1";
export const subtitle = "Plato, Aristotle, Augustine, Aquinas, Machiavelli";
export const sections = "Sections I, II & III — Questions 1–75";

export const quizData = [
  // ─── SECTION 1: Questions 1–25 ───────────────────────────────────
  {
    id: 1,
    philosopher: "Plato",
    type: "Multiple-Choice",
    question: `In Plato's Republic, what is the primary catalyst that transforms the initial, simple "self-sufficing" commonwealth into a complex state that ultimately requires a dedicated military class (the Auxiliaries)?`,
    choices: [
      "A) The natural human inclination toward violence and conquest.",
      "B) The introduction of democratic voting, which causes factional strife.",
      "C) The citizens' desire for luxury and wealth beyond bare necessities, necessitating territorial expansion.",
      "D) A direct command from the Delphian Apollo to conquer neighboring lands.",
    ],
    answer: "C",
    explanation:
      "Plato explains that while a simple society meets bare necessities, the desire for luxury (a 'fevered' state) leads to the need for more resources and territory, which inevitably leads to war and the need for the Auxiliary class.",
  },
  {
    id: 2,
    philosopher: "Plato",
    type: "Matching",
    question: `Plato's "Myth of the Metals" (the noble lie) is designed to ensure citizens accept their station in life. Match the metal mixed into the soul with its corresponding civic class and primary virtue.\n\n1. Gold\n2. Silver\n3. Iron/Brass\n\nA) Artisans and Farmers / Temperance\nB) Guardians (Rulers) / Wisdom\nC) Auxiliaries (Warriors) / Courage`,
    choices: null,
    answer: "1-B, 2-C, 3-A",
    explanation:
      "In the Myth of the Metals, Gold is mixed into the Rulers (Reason/Wisdom); Silver into the Auxiliaries (Spirit/Courage); and Iron/Brass into the Farmers/Artisans (Appetite/Temperance).",
  },
  {
    id: 3,
    philosopher: "Plato",
    type: "True/False",
    question: `According to Plato's definition of Justice in the Republic, a just state is achieved when wealth and political power are distributed perfectly equally among all citizens to prevent class warfare.`,
    choices: ["True", "False"],
    answer: "False",
    explanation:
      "Plato defines Justice not as egalitarian wealth distribution, but as each class (and each part of the soul) doing its own proper work without usurping the functions of the others.",
  },
  {
    id: 4,
    philosopher: "Plato",
    type: "Fill-in-the-Blank",
    question: `Plato argues that true philosophers desire the knowledge of absolute reality (the Forms). However, the masses who only observe the multiplicity of beautiful or just things—without grasping the eternal Forms—do not possess true knowledge, but rather mere _________ (or opinion), which lies in the twilight between ignorance and knowledge.`,
    choices: null,
    answer: "Belief (or Opinion)",
    explanation:
      "Plato states that the intermediate faculty between absolute knowledge (of the real) and ignorance (of the unreal) is 'belief' (or opinion). Philodoxical men love belief; philosophers love knowledge/truth.",
  },
  {
    id: 5,
    philosopher: "Plato",
    type: "Multiple-Response",
    question: `According to Plato, which of the following are essential natural characteristics or dispositions that a true philosopher-ruler must possess? (Select all that apply)`,
    choices: [
      "A) A constant passion for any knowledge that reveals eternal reality.",
      "B) A love of money to ensure the state's treasury remains full.",
      "C) Truthfulness and a hatred of falsehood.",
      "D) A cowardly nature, ensuring they will avoid starting unnecessary wars.",
      "E) A good memory and a quickness to learn.",
    ],
    answer: "A, C, E",
    explanation:
      "Plato's philosopher must have a passion for truth (A), truthfulness (C), and a good memory (E). They must not love money (B is false) and must not be cowardly or fear death (D is false).",
  },
  {
    id: 6,
    philosopher: "Aristotle",
    type: "Multiple-Choice",
    question: `How does Aristotle's concept of the "good life" differ fundamentally from the purely material survival of a community?`,
    choices: [
      "A) The good life requires the complete abolition of private property and the family.",
      "B) The good life is a spiritual state attained only after death, making earthly politics irrelevant.",
      "C) The good life involves the pursuit of moral virtues (such as justice and beauty) and can only be achieved within the self-sufficient organization of the polis.",
      "D) The good life is only possible in an empire that continuously expands its borders through military conquest.",
    ],
    answer: "C",
    explanation:
      "Aristotle differentiates mere survival from the 'good life,' which involves moral virtue, intellect, and self-sufficiency, which can only be fully realized within the polis.",
  },
  {
    id: 7,
    philosopher: "Aristotle",
    type: "Matching",
    question: `Aristotle analyzes the organic evolution of the state through different levels of human association. Match the association to its natural purpose.\n\n1. Household/Family\n2. Village\n3. Polis (State)\n\nA) Exists for the sake of companionship and social/cultural wants.\nB) Exists to meet daily necessities and basic survival.\nC) Exists to attain complete self-sufficiency and the moral "good life."`,
    choices: null,
    answer: "1-B, 2-A, 3-C",
    explanation:
      "The household exists for daily survival (B); the village for companionship/social wants (A); and the polis is the ultimate natural association for self-sufficiency and the good life (C).",
  },
  {
    id: 8,
    philosopher: "Aristotle",
    type: "True/False",
    question: `Aristotle argued that the state is an artificial construct—a social contract invented by primitive humans to escape a violent "state of nature."`,
    choices: ["True", "False"],
    answer: "False",
    explanation:
      "Aristotle emphatically states that the state is a natural association, growing organically from the family to the village to the polis. He rejects the idea that it is an artificial construct.",
  },
  {
    id: 9,
    philosopher: "Aristotle",
    type: "Fill-in-the-Blank",
    question: `Aristotle famously declared that because man is naturally driven to live in a political community to achieve self-sufficiency, anyone who lives outside the polis must be either a beast or a _________.`,
    choices: null,
    answer: "God",
    explanation:
      "Aristotle states that 'he who is unable to live in society, or who has no need because he is sufficient for himself, must be either a beast or a god.'",
  },
  {
    id: 10,
    philosopher: "Aristotle",
    type: "Multiple-Response",
    question: `Which of the following form the basis of Aristotle's severe critique of Plato's ideal Republic? (Select all that apply)`,
    choices: [
      "A) The extreme unity Plato seeks is impossible and would destroy the nature of the state.",
      'B) Abolishing private property removes the incentive for individuals to work and causes endless disputes.',
      "C) Plato allows women to become Guardians, which Aristotle believed violated natural law.",
      'D) Calling all older citizens "father" and all peers "brother" dilutes natural affection, making care for others practically non-existent.',
    ],
    answer: "A, B, D",
    explanation:
      "Aristotle critiques Plato's Republic by arguing that absolute unity is impossible/destructive (A), common property removes work incentives and causes disputes (B), and abolishing the family destroys natural affection (D). Aristotle does not critique female guardians as his primary argument in the provided text.",
  },
  {
    id: 11,
    philosopher: "Augustine",
    type: "Multiple-Choice",
    question: `What historical crisis prompted St. Augustine to write The City of God?`,
    choices: [
      "A) The execution of Socrates by the Athenian democracy.",
      "B) The split of the Roman Empire into Eastern and Western halves by Constantine.",
      "C) The sacking of Rome, which led pagans to blame the disaster on the empire's adoption of Christianity.",
      "D) The Protestant Reformation's challenge to the authority of the Pope.",
    ],
    answer: "C",
    explanation:
      "Augustine wrote The City of God to defend Christianity from pagans who blamed the religion for the decline and sacking of the Roman Empire.",
  },
  {
    id: 12,
    philosopher: "Augustine",
    type: "Matching",
    question: `Augustine views the world through the lens of two intertwined cities. Match the founder/archetype to the city they represent.\n\n1. Cain\n2. Abel\n3. Romulus\n\nA) The Heavenly City (sojourning as a pilgrim on earth)\nB) The Earthly City (founded on fratricide and lust for domination)`,
    choices: null,
    answer: "1-B, 2-A, 3-B",
    explanation:
      "Cain and Romulus both committed fratricide and represent the Earthly City. Abel represents the Heavenly City, acting as a sojourner/pilgrim on earth.",
  },
  {
    id: 13,
    philosopher: "Augustine",
    type: "True/False",
    question: `According to Augustine's concept of linear history and predestination, individuals can easily identify who belongs to the City of God and who belongs to the City of Man based on their wealth, political success, and earthly virtues.`,
    choices: ["True", "False"],
    answer: "False",
    explanation:
      "Augustine argues that the two cities are 'entangled together in this world and intermixed' until the Last Judgment. Earthly success or failure does not cleanly indicate who belongs to the Heavenly City.",
  },
  {
    id: 14,
    philosopher: "Augustine",
    type: "Fill-in-the-Blank",
    question: `Augustine argued that the defining flaw of the Earthly City, and of human nature inherited from Adam, is the libido dominandi, which translates to the lust for _________.`,
    choices: null,
    answer: "Domination (or Power)",
    explanation:
      "Augustine traces the evils of the Earthly City to the libido dominandi, the lust for power or domination over others.",
  },
  {
    id: 15,
    philosopher: "Augustine",
    type: "Multiple-Response",
    question: `Which of the following represent Augustine's views on the nature of the State and earthly government? (Select all that apply)`,
    choices: [
      "A) The state is a natural institution that allows man to achieve absolute moral perfection on earth.",
      "B) Even a tyrannical state serves a purpose by providing a temporary, earthly peace and order.",
      "C) True justice cannot exist in any earthly state; it exists only in the republic founded by Christ.",
      "D) Christians should violently overthrow any government that does not strictly adhere to Church doctrine.",
    ],
    answer: "B, C",
    explanation:
      "Augustine believes that true justice only exists in Christ's republic (C), but he acknowledges that earthly states, even tyrannical ones, provide a temporary 'earthly peace' that is useful (B). He does not view the state as leading to moral perfection (A is false) nor does he advocate violent rebellion (D is false).",
  },
  {
    id: 16,
    philosopher: "Aquinas",
    type: "Multiple-Choice",
    question: `How did Thomas Aquinas fundamentally shift medieval Christian political thought regarding the origin of the State?`,
    choices: [
      "A) He argued that the state is purely a punishment for original sin, mirroring Augustine perfectly.",
      "B) He adopted the Aristotelian view that man is a political animal and that the state is a natural institution meant to promote the common good, independent of the Fall.",
      "C) He declared that the State must be entirely abolished to make way for a global theocracy ruled directly by the Pope.",
      "D) He believed the state is an artificial contract created by primitive men to avoid violent death.",
    ],
    answer: "B",
    explanation:
      "Unlike Augustine, who emphasized the state as a remedy/punishment for sin, Aquinas synthesized Christian theology with Aristotelian philosophy, arguing that man is naturally a political animal and the state exists naturally to promote the common good.",
  },
  {
    id: 17,
    philosopher: "Aquinas",
    type: "Matching",
    question: `Aquinas states that laws must be directed to the common good. Match the specific characteristic to the type of law it describes.\n\n1. Divine Law\n2. Human Law\n3. Natural Law\n\nA) The rational creature's participation in the eternal law, allowing humans to deduce right from wrong.\nB) Practical rules devised by human reason to govern daily life, enforce order, and prescribe specific punishments.\nC) The revealed will of God (e.g., scriptures) that directs man toward his supernatural end and eternal salvation.`,
    choices: null,
    answer: "1-C, 2-B, 3-A",
    explanation:
      "Divine Law is revealed scripture (C); Human Law deals with practical determination and punishments (B); Natural Law is the rational creature's participation in Eternal Law (A).",
  },
  {
    id: 18,
    philosopher: "Aquinas",
    type: "True/False",
    question: `According to Thomas Aquinas, if a ruler implements a "human law" that directly contradicts or deviates from the "natural law," it is still legally binding and must be obeyed out of respect for the sovereign's absolute power.`,
    choices: ["True", "False"],
    answer: "False",
    explanation:
      "Aquinas explicitly states that if a human law deviates from the law of nature (right reason), it is no longer a just law but a 'perverted law' and loses its moral binding force.",
  },
  {
    id: 19,
    philosopher: "Aquinas",
    type: "Fill-in-the-Blank",
    question: `Aquinas defines law as "an ordinance of reason, for the common good, _________ by one who has the care of the community." (Hint: This word refers to the act of making the law public).`,
    choices: null,
    answer: "Promulgated",
    explanation:
      "Aquinas's definition of law requires it to be 'promulgated' (made public) by the one who has care of the community so that citizens can actually follow it.",
  },
  {
    id: 20,
    philosopher: "Aquinas",
    type: "Multiple-Response",
    question: `According to Aquinas's On Kingship, why is rule by a single monarch (Kingship) practically superior to rule by an aristocracy or a democracy? (Select all that apply)`,
    choices: [
      "A) A single ruler is more effective at securing the primary goal of government: the unity of peace.",
      "B) It mirrors the divine universe, which is governed by one God.",
      "C) A single ruler is less likely to tax the peasantry than a group of aristocrats.",
      "D) Just as the physical body is ruled by one principal part (the heart or head), the political body should be guided by one directive principle.",
    ],
    answer: "A, B, D",
    explanation:
      "Aquinas argues for Kingship because a single ruler best secures peace/unity (A), imitates the single God ruling the universe (B), and reflects nature, where the body is ruled by one principal part (D).",
  },
  {
    id: 21,
    philosopher: "Machiavelli",
    type: "Multiple-Choice",
    question: `What is the core principle of Machiavelli's political realism as presented in The Prince?`,
    choices: [
      "A) A ruler must ensure the state operates according to strict Christian moral doctrines to secure God's favor.",
      "B) Politics has an autonomous value system; actions must be judged by their effectiveness in acquiring and maintaining power, not by traditional ethics.",
      "C) The ideal state can only be achieved if the ruler successfully redistributes wealth equally among all citizens.",
      "D) A prince should rely entirely on mercenaries to avoid risking the lives of his own citizens in battle.",
    ],
    answer: "B",
    explanation:
      "Machiavelli's Raison d'etat separates politics from traditional ethics, judging actions strictly by their utility in securing, retaining, and expanding the power of the state.",
  },
  {
    id: 22,
    philosopher: "Machiavelli",
    type: "Matching",
    question: `Machiavelli utilizes specific terms to describe the dynamics of power. Match the term to its definition.\n\n1. Virtù\n2. Fortuna\n3. Raison d'etat (Reason of State)\n\nA) The uncontrollable circumstances, luck, and shifting conditions that a ruler must adapt to and master.\nB) The premise that the security and expansion of the state justify actions that might otherwise be considered immoral.\nC) The competence, military valor, strategic wisdom, and ruthless skill necessary for a ruler to succeed.`,
    choices: null,
    answer: "1-C, 2-A, 3-B",
    explanation:
      "Virtù is the competence and martial skill to rule (C). Fortuna is luck/circumstance (A). Reason of State justifies amoral actions for the state's survival (B).",
  },
  {
    id: 23,
    philosopher: "Machiavelli",
    type: "True/False",
    question: `Machiavelli believed that a successful prince must completely eliminate the Church and actively discourage religious belief among his citizens, as religion makes men weak.`,
    choices: ["True", "False"],
    answer: "False",
    explanation:
      "Machiavelli recognized the political utility of religion. In The Discourses, he praises founders of religion, noting that religion helps keep people 'well conducted and united.'",
  },
  {
    id: 24,
    philosopher: "Machiavelli",
    type: "Fill-in-the-Blank",
    question: `In advising a new ruler on the use of violence, Machiavelli warns that all necessary _________ (injuries) should be inflicted all at once so they are quickly forgotten, while benefits should be given out little by little.`,
    choices: null,
    answer: "Cruelties",
    explanation:
      "Machiavelli advises that cruelties/injuries 'must be done all at once' so they offend less, whereas benefits should be given little by little so they are remembered.",
  },
  {
    id: 25,
    philosopher: "Machiavelli",
    type: "Multiple-Response",
    question: `Which of the following statements accurately reflect Machiavelli's views on human nature and how a prince should govern? (Select all that apply)`,
    choices: [
      "A) Humans are generally inherently selfish, fickle, and easily deceived.",
      "B) A prince's success is judged primarily by his noble intentions rather than the actual outcome of his policies.",
      "C) If a prince must choose, it is safer to be feared than loved.",
      "D) A prince should foster a reputation for compassion, but must be willing to act cruelly when state security demands it.",
    ],
    answer: "A, C, D",
    explanation:
      "Machiavelli assumes humans are fickle and selfish (A). He argues it is safer to be feared than loved (C). He states a prince should appear compassionate but use cruelty when necessary for stability (D). He explicitly rejects judging by intentions, focusing instead on outcomes (B is false).",
  },

  // ─── SECTION 2: Questions 26–50 ──────────────────────────────────
  {
    id: 26,
    philosopher: "Plato",
    type: "Multiple-Response",
    question: `According to Plato's Republic, which of the following are necessary conditions or characteristics of the "Guardians" (philosopher-rulers) in the ideal state? (Select all that apply)`,
    choices: [
      "A) They must hold private property to ensure they have a vested economic interest in the commonwealth's success.",
      "B) They must be passionate about gaining wisdom and knowledge of the eternal truth.",
      "C) They must not desire gold or silver because the divine counterparts of these metals already exist in their souls.",
      "D) They must abolish the traditional family unit, holding wives and children in common.",
      "E) They must govern based on the consent and popular vote of the artisan and auxiliary classes.",
    ],
    answer: "B, C, D",
    explanation:
      "Plato requires Guardians to possess no private property (A is false), have wives and children held in common (D is true), and not desire gold or silver because they have divine gold in their souls (C is true). They must be passionate about wisdom (B is true). They rule by absolute authority and reason, not by democratic consent (E is false).",
  },
  {
    id: 27,
    philosopher: "Plato",
    type: "Matching",
    question: `Plato asserts that the ideal state is ordered, just, wise, courageous, and temperate. Match the element of the state/soul to its corresponding virtue.\n\n1. Guardians (Rulers) / Reason\n2. Auxiliaries (Warriors) / Spirit\n3. The whole gamut of the state / Appetite\n4. The proper ordering of all elements\n\nA) Temperance   B) Justice   C) Wisdom   D) Courage`,
    choices: null,
    answer: "1-C, 2-D, 3-A, 4-B",
    explanation:
      "Reason corresponds to the Guardians (Wisdom). Spirit corresponds to the Auxiliaries (Courage). Appetite corresponds to the whole gamut of the state (Temperance). The proper ordering of these elements creates Justice.",
  },
  {
    id: 28,
    philosopher: "Plato",
    type: "True/False",
    question: `Because Plato believed that men and women have fundamentally different natures, he argued in the Republic that they must be educated separately and restricted from sharing the same civic duties.`,
    choices: ["True", "False"],
    answer: "False",
    explanation:
      "Plato believed that men and women destined for guardianship possess the same natural qualities and should receive the same education and training, sharing civic duties.",
  },
  {
    id: 29,
    philosopher: "Plato",
    type: "Fill-in-the-Blank",
    question: `To explain why philosophers should be kings, Plato uses the metaphor of the _________ of state, arguing that the philosopher is like a skilled navigator who does not seek power but is the only one with the knowledge to steer a proper course.`,
    choices: null,
    answer: "Ship",
    explanation:
      "Plato uses the metaphor of the ship of state, comparing the philosopher to a true navigator who is uniquely qualified to steer but doesn't vie for power.",
  },
  {
    id: 30,
    philosopher: "Plato",
    type: "Multiple-Choice",
    question: `In the Allegory of the Cave, what happens when the enlightened philosopher returns to the cave out of compassion for his former companions?`,
    choices: [
      "A) He is immediately revered and chosen as their ruler because of his superior knowledge.",
      "B) He struggles to see in the darkness, appears foolish, and angers the cave dwellers to the point that they might kill him.",
      "C) He successfully teaches them how to observe the shadows on the wall more accurately.",
      "D) He realizes that the shadows are just as real as the objects in the upper world.",
    ],
    answer: "B",
    explanation:
      "In the Allegory of the Cave, the returned philosopher stumbles in the dark, seems unimpressive, and is met with anger from the cave dwellers, who might plot to kill him for challenging their reality.",
  },
  {
    id: 31,
    philosopher: "Aristotle",
    type: "Multiple-Choice",
    question: `Why does Aristotle consider "Polity" the most practicable constitution, even though Kingship or Aristocracy might be the most ideal?`,
    choices: [
      "A) Polity is ruled by the wealthy, who have the resources to fund large standing armies.",
      "B) Polity is governed by the poorest citizens, ensuring that the majority is always satisfied.",
      "C) Polity vests power in a large middle class, balancing the extremes of the rich and the poor while providing stability.",
      "D) Polity relies entirely on a single philosopher-king, avoiding the delays of democratic deliberation.",
    ],
    answer: "C",
    explanation:
      "Aristotle believed that Polity is the most practicable constitution because it relies on a large middle class, which provides stability and balances the excesses of the rich and the poor.",
  },
  {
    id: 32,
    philosopher: "Aristotle",
    type: "Matching",
    question: `Aristotle classified constitutions based on the number of rulers and whether they ruled for the common good (True) or their own self-interest (Perverted). Match the True constitution with its Perverted counterpart.\n\n1. Kingship\n2. Aristocracy\n3. Polity\n\nA) Democracy   B) Tyranny   C) Oligarchy`,
    choices: null,
    answer: "1-B, 2-C, 3-A",
    explanation:
      "Aristotle pairs: Kingship → Tyranny; Aristocracy → Oligarchy; Polity → Democracy.",
  },
  {
    id: 33,
    philosopher: "Aristotle",
    type: "True/False",
    question: `According to Aristotle, the excellence of a "good man" and a "good citizen" are entirely identical across all forms of government, because absolute moral virtue is required to participate in any state's affairs.`,
    choices: ["True", "False"],
    answer: "False",
    explanation:
      "Aristotle argues that the excellence of a good citizen varies relative to the constitution, and the coincidence of a 'good man' and a 'good citizen' only occurs identically in the ruler.",
  },
  {
    id: 34,
    philosopher: "Aristotle",
    type: "Fill-in-the-Blank",
    question: `Contrasting with the idea that civil society is an artificial construct, Aristotle famously defined man as a naturally social creature, stating that "Man is by nature a _________ animal."`,
    choices: null,
    answer: "Political",
    explanation:
      'Aristotle stated that "Man is by nature a political animal," driven to live socially in a polis to achieve self-sufficiency.',
  },
  {
    id: 35,
    philosopher: "Aristotle",
    type: "Multiple-Response",
    question: `Based on Aristotle's strict definition of citizenship as those who enjoy the right to share in deliberative or judicial office, which of the following groups were generally excluded from citizenship in Ancient Greece? (Select all that apply)`,
    choices: [
      "A) Women",
      "B) Slaves",
      "C) Foreigners (metics)",
      "D) Adult males who participated in the assembly",
    ],
    answer: "A, B, C",
    explanation:
      "Aristotle excluded women, slaves, youth, the elderly, and foreigners (metics) from citizenship, which he defined strictly as sharing in deliberative or judicial office.",
  },
  {
    id: 36,
    philosopher: "Augustine",
    type: "Multiple-Choice",
    question: `How does St. Augustine view the existence of a tyrannical or evil government?`,
    choices: [
      "A) As a violation of the social contract that necessitates an immediate, armed rebellion by the citizens.",
      "B) As an unnatural aberration that proves the state was created by the devil rather than by God.",
      "C) As a form of divine punishment or a necessary order given by God, meaning citizens are still expected to obey.",
      "D) As a temporary phase that will inevitably evolve into a utopian City of God on earth.",
    ],
    answer: "C",
    explanation:
      "Augustine believed that even the worst tyranny has some justification and that an evil government is given by God as a form of punishment, implying citizens should not revolt.",
  },
  {
    id: 37,
    philosopher: "Augustine",
    type: "Matching",
    question: `Match the following characteristics to the two cities outlined in Augustine's The City of God.\n\n1. Seeks glory from men and delights in its own strength.\n2. Predestined to reign eternally with God.\n3. Aims only for an earthly peace to enjoy material goods.\n4. Based on the love of God, even to the contempt of self.\n\nA) The Heavenly City (City of God)\nB) The Earthly City (City of Man)`,
    choices: null,
    answer: "1-B, 2-A, 3-B, 4-A",
    explanation:
      "The Heavenly City is based on the love of God (even to contempt of self) and is predestined to reign eternally. The Earthly City seeks glory from men, delights in its own strength, and seeks earthly peace to enjoy material goods.",
  },
  {
    id: 38,
    philosopher: "Augustine",
    type: "True/False",
    question: `Augustine believed that the "City of God" and the "City of Man" are strictly segregated on earth, with the City of God perfectly corresponding to the institutional Church and the City of Man corresponding solely to the secular State.`,
    choices: ["True", "False"],
    answer: "False",
    explanation:
      'Augustine argues that the Heavenly City and the Earthly City are "entangled together in this world and intermixed until the last judgment."',
  },
  {
    id: 39,
    philosopher: "Augustine",
    type: "Fill-in-the-Blank",
    question: `Emphasizing that laws must be based on divine reference to avoid becoming mere vehicles for plunder, Augustine famously asked, "If _________ be taken away, what are governments but great bands of robbers?"`,
    choices: null,
    answer: "Justice",
    explanation:
      'Augustine wrote, "If justice be taken away, what are governments but great bands of robbers?"',
  },
  {
    id: 40,
    philosopher: "Augustine",
    type: "Multiple-Response",
    question: `For St. Augustine, what is the value of the "earthly peace" achieved by the City of Man? (Select all that apply)`,
    choices: [
      "A) It is completely worthless and should be rejected by all true Christians.",
      "B) It is desirable for the sake of enjoying earthly goods.",
      "C) It serves as a means toward attaining eternal, never-ending peace.",
      "D) It is the ultimate and highest end of human existence.",
    ],
    answer: "B, C",
    explanation:
      "Augustine did not see earthly peace as purely evil; it is desirable for enjoying earthly goods and serves as a means toward attaining eternal peace.",
  },
  {
    id: 41,
    philosopher: "Aquinas",
    type: "Multiple-Choice",
    question: `According to Thomas Aquinas, what is the primary distinction between Natural Law and Human Law?`,
    choices: [
      "A) Natural law is devised by the Church, while human law is devised by the monarchy.",
      "B) Natural law guides moral reasoning, while human law determines practical matters like specific punishments for crimes.",
      "C) Natural law is completely incomprehensible to humans, while human law is the only law humans can understand.",
      "D) Natural law governs only the animal kingdom, while human law governs rational beings.",
    ],
    answer: "B",
    explanation:
      "Aquinas argued that Natural Law guides moral reasoning, while Human Law governs practical matters devised by human reason, such as deciding fitting punishments for crimes.",
  },
  {
    id: 42,
    philosopher: "Aquinas",
    type: "Matching",
    question: `Aquinas developed a sophisticated taxonomy of laws. Match the type of law to its proper definition.\n\n1. Eternal Law\n2. Divine Law\n3. Natural Law\n4. Human Law\n\nA) The expression of God's will revealed through scriptures, directing man to a virtuous life.\nB) The law that governs practical matters in everyday life, devised by human reason.\nC) The law that governs the entire universe and all things in it, based on Divine Reason.\nD) The participation of the eternal law in rational creatures, allowing men to deduce right from wrong.`,
    choices: null,
    answer: "1-C, 2-A, 3-D, 4-B",
    explanation:
      "Eternal Law governs the universe (C); Divine Law is revealed truth (A); Natural Law is the participation of eternal law in man (D); Human Law governs practical everyday matters (B).",
  },
  {
    id: 43,
    philosopher: "Aquinas",
    type: "True/False",
    question: `Aquinas argued that if a tyrant becomes unbearable, any private citizen has the moral right and duty to act on their own private presumption to assassinate the ruler for the good of the multitude.`,
    choices: ["True", "False"],
    answer: "False",
    explanation:
      "Aquinas argued that action against a tyrant must not be taken by private presumption, as it is dangerous; it must be done through public authority or the multitude that appointed the king.",
  },
  {
    id: 44,
    philosopher: "Aquinas",
    type: "Fill-in-the-Blank",
    question: `In determining the conditions for a Just War, Aquinas specifies three core requirements: rightful intention, just cause, and the authority of the _________.`,
    choices: null,
    answer: "Sovereign",
    explanation:
      "Aquinas identified three requirements for a just war: rightful intention, just cause, and the authority of the sovereign.",
  },
  {
    id: 45,
    philosopher: "Aquinas",
    type: "Multiple-Response",
    question: `Which of the following reflect Aquinas's views on the relationship and hierarchy between the Church and the State? (Select all that apply)`,
    choices: [
      "A) The State is completely autonomous and superior to the Church in all matters.",
      'B) The State focuses on civic welfare and temporal concerns to attain the "good life."',
      "C) The Church focuses on the salvation of souls, which is a higher goal than temporal peace.",
      "D) Kings should be subject to priests when it comes to spiritual or religious matters.",
    ],
    answer: "B, C, D",
    explanation:
      "Aquinas argued that the State focuses on civic welfare/temporal ends (B), while the Church focuses on the salvation of souls (C). Because spiritual ends are higher, kings are subject to priests on spiritual matters (D).",
  },
  {
    id: 46,
    philosopher: "Machiavelli",
    type: "Multiple-Choice",
    question: `In The Prince, how does Machiavelli redefine the traditional concept of "virtue" (virtù) for a political leader?`,
    choices: [
      "A) As strict adherence to Christian morality, including modesty and pacifism.",
      "B) As the ethical pursuit of justice, regardless of the consequences to the state.",
      "C) As the skill, military valor, and sometimes ruthless cunning necessary to acquire, retain, and expand political power.",
      "D) As the passive acceptance of fate and destiny without attempting to change it.",
    ],
    answer: "C",
    explanation:
      "Machiavelli redefined virtù not as traditional Christian morality, but as military valor, skill, and the cunning necessary to exercise rule and maintain political power.",
  },
  {
    id: 47,
    philosopher: "Machiavelli",
    type: "Matching",
    question: `Machiavelli uses vivid analogies to explain how a prince must rule. Match the metaphor to its intended political lesson.\n\n1. The Lion\n2. The Fox\n3. Fortuna\n\nA) The cunning needed to recognize traps, deceit, and snares.\nB) The uncontrollable circumstances and luck that a successful prince must master and treat roughly.\nC) The physical prowess and brute force required to scare off wolves and defeat enemies.`,
    choices: null,
    answer: "1-C, 2-A, 3-B",
    explanation:
      "The Lion represents physical prowess to defeat enemies. The Fox represents the cunning to avoid traps. Fortuna represents uncontrollable circumstances that must be mastered.",
  },
  {
    id: 48,
    philosopher: "Machiavelli",
    type: "True/False",
    question: `Because he believed the end justifies the means, Machiavelli completely rejected religion as an institution, arguing that a strong prince must actively dismantle religious beliefs to secure absolute power.`,
    choices: ["True", "False"],
    answer: "False",
    explanation:
      "Machiavelli was not anti-religion; he praised founders of religion and believed religion was a highly useful political tool to keep people united and well-conducted, though he criticized the Church of Rome's practices.",
  },
  {
    id: 49,
    philosopher: "Machiavelli",
    type: "Fill-in-the-Blank",
    question: `Machiavelli advises that a ruler must determine when it is necessary to be cruel; if cruelties are needed, they should be committed all at once, whereas _________ should be given out a little at a time so people constantly remember them.`,
    choices: null,
    answer: "Benefits",
    explanation:
      "Machiavelli advised that cruelties should be committed all at once, whereas rewards or benefits should be given out a little at a time.",
  },
  {
    id: 50,
    philosopher: "Machiavelli",
    type: "Multiple-Response",
    question: `Which of the following describe Machiavelli's nuanced stance on whether a leader should be "loved" or "feared"? (Select all that apply)`,
    choices: [
      "A) It is ideally best to be both loved and feared.",
      "B) If one must choose, it is safer to be loved than feared, because gratitude is the strongest human emotion.",
      "C) If one must choose, it is safer to be feared, because love is a weak bond easily broken by self-interest.",
      "D) A ruler must ensure that inspiring fear does not cross the line into being hated or despised.",
    ],
    answer: "A, C, D",
    explanation:
      "Machiavelli stated it is desirable to be both loved and feared (A). If forced to choose, fear is safer because love is a weak bond broken by self-interest (C). He also warned that a prince must rely on fear without crossing into being hated (D).",
  },

  // ─── SECTION 3: Questions 51–75 ──────────────────────────────────
  {
    id: 51,
    philosopher: "Plato",
    type: "Multiple-Choice",
    question: `According to Plato's epistemological framework in his Theory of Forms, how do human beings come to recognize an earthly object, such as a dog or a bed?`,
    choices: [
      "A) Through acute sensory observation and empirical categorization.",
      "B) By recalling innate concepts of the Ideal Forms that the immortal soul encountered before birth.",
      "C) By studying the physical differences between various species to deduce a universal truth.",
      "D) Through democratic consensus on the definition of the object.",
    ],
    answer: "B",
    explanation:
      "Plato's epistemology (Theory of Forms) argues that we recognize earthly objects because our immortal souls inhabited the world of Ideas before birth. Learning is simply a process of 'recollection' of these innate concepts.",
  },
  {
    id: 52,
    philosopher: "Plato",
    type: "Matching",
    question: `In the Republic, Plato proposes radical reforms to construct his ideal state. Match the reform (often called the "Three Waves") to its intended justification or mechanism.\n\n1. Equality of Women\n2. Abolition of the Family\n3. Philosophers as Kings\n\nA) Eliminates the divisive labels of "mine" and "yours," preventing private loyalties from overriding the common good.\nB) Ensures that the state is ruled by those who possess a genuine passion for truth, curing the state of its evils.\nC) Based on the premise that natural gifts are found in both sexes, meaning those with the same natural capacities should share the same duties.`,
    choices: null,
    answer: "1-C, 2-A, 3-B",
    explanation:
      "Equality of Women (C) is justified because natural gifts exist in both sexes. Abolition of the Family (A) prevents rulers from having private interests ('mine' and 'yours'). Philosophers as Kings (B) merges political power with wisdom to cure the state.",
  },
  {
    id: 53,
    philosopher: "Plato",
    type: "True/False",
    question: `Because Plato views the physical world as merely a shadow of reality, he argues that the philosopher-ruler must rely heavily on their physical senses to properly observe and replicate the Forms of Beauty and Justice in the earthly state.`,
    choices: ["True", "False"],
    answer: "False",
    explanation:
      "Plato believed the physical senses are deceptive and only perceive 'shadows' (as in the Allegory of the Cave). The philosopher must use reason, not the senses, to grasp the eternal Forms.",
  },
  {
    id: 54,
    philosopher: "Plato",
    type: "Fill-in-the-Blank",
    question: `Plato believed that true learning is not the acquisition of brand-new information, but is actually a process of _________ (recalling innate memories of the Ideal Forms).`,
    choices: null,
    answer: "Recollection",
    explanation:
      "Plato states that 'What we call learning is only a process of recollection,' recalling the innate memories of the Ideas from before birth.",
  },
  {
    id: 55,
    philosopher: "Plato",
    type: "Multiple-Response",
    question: `In his critique of different constitutions, which of the following characteristics does Plato attribute to the "democratic" system of government? (Select all that apply)`,
    choices: [
      "A) It dispenses a sort of equality to equals and unequals alike.",
      "B) It is full of variety and disorder.",
      "C) It operates strictly on the principle that the most knowledgeable navigator should steer the ship of state.",
      "D) It inevitably passes into despotism/tyranny.",
      "E) It carefully assigns each citizen to the single occupation most suited to their nature.",
    ],
    answer: "A, B, D",
    explanation:
      "Plato heavily critiques democracy, noting it is 'full of variety and disorder' (B), 'dispensing a sort of equality to equals and unequals alike' (A), and warns that it inevitably 'passes into despotism' (D).",
  },
  {
    id: 56,
    philosopher: "Aristotle",
    type: "Multiple-Choice",
    question: `According to Aristotle's classification of constitutions, what is the fundamental distinction between a "True" government and a "Perverted" government?`,
    choices: [
      "A) The number of people holding office (one, few, or many).",
      "B) Whether the rulers govern for the common good or for their own self-interest.",
      "C) Whether the government relies on a standing army or a citizen militia.",
      "D) The extent to which the government enforces absolute economic equality.",
    ],
    answer: "B",
    explanation:
      "Aristotle classifies constitutions by the number of rulers AND whether they rule on behalf of the population as a whole (True) or in their own self-interest (Perverted).",
  },
  {
    id: 57,
    philosopher: "Aristotle",
    type: "Matching",
    question: `Aristotle analyzes the evolution of human communities based on their natural functions. Match the level of social organization to its primary characteristic or end.\n\n1. Household\n2. Village\n3. Polis (City-State)\n\nA) Exists for the sake of companionship and satisfying social/cultural wants beyond daily needs.\nB) The highest community, existing to secure the "good life" and attaining full self-sufficiency.\nC) The primary natural association, existing to ensure basic survival and meet daily necessities.`,
    choices: null,
    answer: "1-C, 2-A, 3-B",
    explanation:
      "The household (1) exists for basic survival (C). The village (2) provides companionship (A). The Polis (3) is the highest form, achieving self-sufficiency and the good life (B).",
  },
  {
    id: 58,
    philosopher: "Aristotle",
    type: "True/False",
    question: `Unlike Plato, Aristotle heavily criticized the idea of abolishing private property and the family, arguing that common property should not be enacted by legislation and that such unity is practically impossible to achieve.`,
    choices: ["True", "False"],
    answer: "True",
    explanation:
      "Aristotle explicitly critiqued Plato's Republic, arguing that common property should not be enacted by legislation and that the extreme unity proposed by Plato is impossible and divides the polis.",
  },
  {
    id: 59,
    philosopher: "Aristotle",
    type: "Fill-in-the-Blank",
    question: `Aristotle noted that while excellence is required of both, the excellence of a "good man" and a "good citizen" are not identical in every constitution. He states that the coincidence of the good man and the good citizen only perfectly occurs in the _________.`,
    choices: null,
    answer: "Ruler",
    explanation:
      "Aristotle argued that the excellence of citizens is relative to the constitution. The only instance where the excellence of a 'good man' and a 'good citizen' perfectly coincide is in the ruler.",
  },
  {
    id: 60,
    philosopher: "Aristotle",
    type: "Multiple-Response",
    question: `Why does Aristotle argue that a large "middle class" is the most desirable ruling body in a constitutional government (Polity)? (Select all that apply)`,
    choices: [
      "A) They are the most inclined to follow the dictates of reason.",
      "B) They possess the superior military valor required to conquer neighboring states.",
      "C) They do not covet the property of others, making them secure.",
      "D) They are free from the dissensions and factions that plague the very rich and very poor.",
    ],
    answer: "A, C, D",
    explanation:
      "Aristotle praises the middle class because they are inclined to reason (A), do not covet others' property (C), and are free from the dissensions that plague the extremes of wealth and poverty (D).",
  },
  {
    id: 61,
    philosopher: "Augustine",
    type: "Multiple-Choice",
    question: `How does St. Augustine interpret the success of the Roman Empire and the virtues of its leaders in The City of God?`,
    choices: [
      "A) As the ultimate realization of Divine Law on earth, blessed by God as a perfect meritocracy.",
      "B) As a manifestation of the libido dominandi (lust for domination) driven by the desire for earthly glory and praise.",
      "C) As the direct result of the Romans adopting Greek philosophy, specifically Aristotelian ethics.",
      "D) As proof that the City of God and the City of Man can be successfully merged into a Christianized empire.",
    ],
    answer: "B",
    explanation:
      "Augustine views the Roman Empire's success not as true justice, but as driven by the libido dominandi (lust for domination) and a desire for earthly glory and praise from men.",
  },
  {
    id: 62,
    philosopher: "Augustine",
    type: "Matching",
    question: `Match the Augustinian concept to its proper description.\n\n1. Original Sin\n2. Peace of the Earthly City\n3. True Justice\n\nA) A temporary harmony of civic obedience and rule, desired for the sake of enjoying material goods.\nB) The underlying condition inherited from Adam that fractures human nature, making absolute perfection on earth impossible.\nC) A condition that has no existence anywhere except in the republic whose founder and ruler is Christ.`,
    choices: null,
    answer: "1-B, 2-A, 3-C",
    explanation:
      "Original Sin (B) makes human perfection impossible. Earthly peace (A) is a temporary harmony used to enjoy material goods. True Justice (C) only exists in Christ's republic (the City of God).",
  },
  {
    id: 63,
    philosopher: "Augustine",
    type: "True/False",
    question: `Augustine argued that because the "Earthly City" is born of sin, Christians must completely reject "earthly peace" as worthless and actively refuse to participate in civic obedience.`,
    choices: ["True", "False"],
    answer: "False",
    explanation:
      "Augustine states that citizens of the Heavenly City do not reject earthly peace; rather, they use it as pilgrims to attain the things helpful to this mortal life, so long as it doesn't hinder their worship of God.",
  },
  {
    id: 64,
    philosopher: "Augustine",
    type: "Fill-in-the-Blank",
    question: `To illustrate the foundation of the earthly city, Augustine points out that just as Rome was founded on fratricide (Romulus killing Remus), the archetypal earthly city in the Bible was built by _________ after he slew his brother Abel.`,
    choices: null,
    answer: "Cain",
    explanation:
      "Augustine draws a parallel between Romulus killing Remus and Cain killing Abel, noting that the founder of the earthly city was a fratricide.",
  },
  {
    id: 65,
    philosopher: "Augustine",
    type: "Multiple-Response",
    question: `Which of the following characterize Augustine's "Heavenly City" (the City of God)? (Select all that apply)`,
    choices: [
      "A) It exists completely separated and physically isolated from the Earthly City in the present world.",
      "B) Its princes and subjects serve one another in love.",
      "C) It calls out citizens of all nations and gathers a society of pilgrims of all languages.",
      "D) It trusts in the power of technology and human effort to perfect society on earth.",
      "E) It seeks an eternal life in peace.",
    ],
    answer: "B, C, E",
    explanation:
      "The Heavenly City serves one another in love (B), gathers pilgrims of all nations/languages (C), and seeks eternal peace (E). It is intermixed with the earthly city, not physically separated (A is false), and relies on God, not human technology/effort (D is false).",
  },
  {
    id: 66,
    philosopher: "Aquinas",
    type: "Multiple-Choice",
    question: `How does Thomas Aquinas view the prospect of a non-Christian (pagan) ruler governing a society?`,
    choices: [
      "A) A pagan ruler is inherently illegitimate and must be violently overthrown by Christian subjects.",
      "B) A pagan ruler can legitimately rule justly according to human laws, allowing citizens to develop reason and potentially deduce natural law.",
      "C) A pagan ruler is a punishment from God and cannot possess any rational understanding of justice.",
      "D) A pagan ruler is identical to a tyrant and automatically violates the conditions of a Just War.",
    ],
    answer: "B",
    explanation:
      "Aquinas does not dismiss non-Christian rulers. He argues a pagan can rule justly according to human laws, allowing citizens to develop reason, deduce a moral code, and eventually become a Christian society.",
  },
  {
    id: 67,
    philosopher: "Aquinas",
    type: "Matching",
    question: `Aquinas carefully distinguishes the roles and ends of different authorities. Match the goal/end to the entity responsible for it.\n\n1. The Good Life (Temporal peace and earthly welfare)\n2. The Virtuous Life (Eternal salvation / spiritual matters)\n3. Promulgation (Making a law public)\n\nA) An essential requirement for any law to have binding force on a community.\nB) The responsibility of the State and the King.\nC) The responsibility of the Church and Priests.`,
    choices: null,
    answer: "1-B, 2-C, 3-A",
    explanation:
      "The State/King handles temporal peace and the good life (B). The Church/Priests handle spiritual matters and eternal salvation (C). Promulgation is the act of making a law public so it has binding force (A).",
  },
  {
    id: 68,
    philosopher: "Aquinas",
    type: "True/False",
    question: `In his synthesis of theology and philosophy, Aquinas concluded that reason and faith are in constant, irreconcilable conflict, and when they clash, human reason must be completely discarded.`,
    choices: ["True", "False"],
    answer: "False",
    explanation:
      "Aquinas is famous for his scholastic synthesis, arguing that faith and reason are both from God (Divine origin) and are supplementary modes of understanding, not in irreconcilable conflict.",
  },
  {
    id: 69,
    philosopher: "Aquinas",
    type: "Fill-in-the-Blank",
    question: `Aquinas argued that for a war to be strictly just, it must meet three criteria: the authority of the sovereign, a just cause, and a rightful _________ (which for a Christian means the restoration of peace).`,
    choices: null,
    answer: "Intention",
    explanation:
      "Aquinas specifies three criteria for a Just War: authority of the sovereign, just cause, and rightful intention (the restoration of peace).",
  },
  {
    id: 70,
    philosopher: "Aquinas",
    type: "Multiple-Response",
    question: `Regarding tyranny and resistance, which of the following align with the views of Thomas Aquinas? (Select all that apply)`,
    choices: [
      "A) If a tyranny is mild, it is often better to tolerate it to avoid the greater evils of a fractured state or a worse tyrant.",
      "B) Any private citizen has the moral duty to assassinate a tyrant based on their own private judgment.",
      "C) If human power cannot realistically remove a tyrant, citizens must abandon their sins and turn to God for divine intervention.",
      "D) If a multitude has the right to appoint a king, it also has the right to depose him if he abuses his royal power.",
    ],
    answer: "A, C, D",
    explanation:
      "Aquinas advised tolerating mild tyranny (A), turning to God if human power fails (C), and affirmed that a multitude that appoints a king can depose him (D). He strictly warned against private citizens assassinating tyrants on private presumption (B is false).",
  },
  {
    id: 71,
    philosopher: "Machiavelli",
    type: "Multiple-Choice",
    question: `What is the core premise of Machiavelli's concept of Raison d'etat (Reason of State)?`,
    choices: [
      "A) The state must strictly adhere to the moral and ethical laws laid out by the Church.",
      "B) The ultimate goal of the state is to educate its citizens in classical philosophy.",
      "C) Politics has an autonomous value system where actions (even deceit or cruelty) are justifiable if they secure, retain, or expand political power.",
      "D) The state exists solely to ensure absolute economic equality among its citizens.",
    ],
    answer: "C",
    explanation:
      "Raison d'etat (Reason of State) asserts that politics has an autonomous value system; actions are judged by their effectiveness in acquiring, retaining, and expanding state power, separate from traditional religious ethics.",
  },
  {
    id: 72,
    philosopher: "Machiavelli",
    type: "Matching",
    question: `Match the historical figure to the political lesson Machiavelli derived from them.\n\n1. Girolamo Savonarola\n2. Cesare Borgia\n3. Pope Alexander VI & Julius II\n\nA) A leader who successfully used ruthless "criminal virtue" to pacify his realm, demonstrating how to use cruelty well.\nB) Successful Church leaders whose political cunning and military ability proved to Machiavelli that Christian values should be cast aside in statecraft.\nC) An "unarmed prophet" and idealistic Christian who failed because he lacked the ruthless power (virtù) to maintain his rule.`,
    choices: null,
    answer: "1-C, 2-A, 3-B",
    explanation:
      "Savonarola (C) was the unarmed prophet who failed. Cesare Borgia (A) exemplified using 'criminal virtue' to pacify a state. Popes Alexander VI and Julius II (B) showed Machiavelli how ruthless churchmen could be in politics.",
  },
  {
    id: 73,
    philosopher: "Machiavelli",
    type: "True/False",
    question: `In his less famous work, Discourses on Livy, Machiavelli reveals that his ultimate ideal form of government is actually a republic protected by a citizen army, rather than an absolute monarchy relying on mercenaries.`,
    choices: ["True", "False"],
    answer: "True",
    explanation:
      "In the Discourses on Livy, Machiavelli strongly advocated republicanism protected by a properly constituted citizens' army (militia), rather than princedoms relying on mercenaries.",
  },
  {
    id: 74,
    philosopher: "Machiavelli",
    type: "Fill-in-the-Blank",
    question: `Machiavelli noted that people are inherently selfish and easily deceived. Therefore, a prudent ruler must know how to act like a beast: specifically, the lion to frighten wolves, and the _________ to recognize snares and traps.`,
    choices: null,
    answer: "Fox",
    explanation:
      "Machiavelli metaphorically advises rulers to be a lion to frighten off wolves and a fox to recognize and avoid traps.",
  },
  {
    id: 75,
    philosopher: "Machiavelli",
    type: "Multiple-Response",
    question: `Machiavelli's concept of virtù for a political leader radically departs from traditional Christian morality. Which of the following does Machiavelli include in his understanding of virtù? (Select all that apply)`,
    choices: [
      "A) Boldness, discipline, and martial skill.",
      "B) Unwavering honesty and transparency with political rivals.",
      "C) The strategic and swift use of cruelty when necessary for state security.",
      "D) Passive submission to fate and divine will.",
      "E) The ability to adapt one's behavior to the necessities of shifting fortune (fortuna).",
    ],
    answer: "A, C, E",
    explanation:
      "Machiavelli's virtù includes military valor, boldness, and discipline (A), the strategic/swift use of cruelty (C), and the ability to adapt to fortuna (E). It explicitly rejects unwavering honesty (B) and passive submission (D).",
  },
];

export const philosopherColors = {
  Plato: { bg: "#1a1a2e", accent: "#e94560" },
  Aristotle: { bg: "#1a2e1a", accent: "#4ecdc4" },
  Augustine: { bg: "#2e1a2e", accent: "#c77dff" },
  Aquinas: { bg: "#2e2a1a", accent: "#f4a261" },
  Machiavelli: { bg: "#1a1a1a", accent: "#ef233c" },
};
