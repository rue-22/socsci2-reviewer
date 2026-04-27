export const title = "Long Exam 2";
export const subtitle = "Hobbes, Locke, Rousseau, Mill";
export const sections = "Sections I–IV — Questions 1–100";

export const quizData = [
  // ─── SECTION 1: Questions 1–25 ───────────────────────────────────
  {
    id: 1,
    philosopher: "Hobbes",
    type: "Multiple-Response",
    question: `According to Hobbes, the "state of nature" is inevitably a state of war. Which of the following are explicitly identified by Hobbes as the three principal causes of quarrel in human nature?`,
    choices: [
      "A) The desire to accumulate vast material wealth",
      "B) Competition, which makes men invade for gain",
      "C) The innate human desire for malice and cruelty",
      "D) Diffidence, which drives men to seek safety",
      "E) Glory, which causes men to fight for reputation and against undervalue",
    ],
    answer: "B, D, E",
    explanation:
      "Hobbes explicitly states in Leviathan that in the nature of man, there are three principal causes of quarrel: first, competition; secondly, diffidence; thirdly, glory. Competition leads to violence for gain, diffidence for safety, and glory for reputation.",
  },
  {
    id: 2,
    philosopher: "Hobbes",
    type: "Multiple-Choice",
    question: `In Hobbes's framework, what is the precise philosophical definition of "injustice"?`,
    choices: [
      "A) The violation of another person's natural right to life.",
      "B) The non-performance of a covenant or contract.",
      "C) Any act of violence committed outside the bounds of self-defense.",
      "D) The unequal distribution of property and power by the sovereign.",
    ],
    answer: "B",
    explanation:
      "Hobbes defines injustice strictly within the confines of the social contract. He writes, 'the definition of INJUSTICE, is no other than the not performance of covenant. And whatsoever is not unjust, is just.'",
  },
  {
    id: 3,
    philosopher: "Hobbes",
    type: "True/False",
    question: `In Hobbes's theory of the social contract, the sovereign is an active, mutual party to the contract, and if the sovereign fails to protect the citizens, the sovereign has legally breached the terms of the agreement.`,
    choices: ["True", "False"],
    answer: "False",
    explanation:
      "For Hobbes, the sovereign is NOT a party to the social contract. The contract is a collective, reciprocal, and simultaneous renouncement of the individual's Right of Nature made between subjects. The sovereign is the entity imbued with power to enforce the contract, but has no contractual obligations to the subjects.",
  },
  {
    id: 4,
    philosopher: "Hobbes",
    type: "Fill-in-the-Blank",
    question: `Hobbes makes a strict distinction between a *Right* and a *Law*. The Right of Nature (*jus naturale*) is the liberty each man has to use his own power for his preservation. Conversely, a ________ of Nature (*lex naturalis*) is a precept found out by reason, which forbids a man to do that which is destructive of his life.`,
    choices: null,
    answer: "Law",
    explanation:
      "Hobbes clarifies that a Right consists of liberty to do or forbear, whereas a Law (lex naturalis) determines and binds. Therefore, a Law of Nature is a precept found by reason that forbids self-destructive acts.",
  },
  {
    id: 5,
    philosopher: "Hobbes",
    type: "Matching",
    question: `Match Hobbes's identified "cause of quarrel" in the state of nature to the primary aim or use of violence it provokes:\n\n1. Competition\n2. Diffidence\n3. Glory\n\nA) To defend one's person, family, and property.\nB) To extract a higher value from contemners and for reputation.\nC) To make themselves masters of other men's persons and goods.`,
    choices: null,
    answer: "1-C, 2-A, 3-B",
    explanation:
      "According to Hobbes, the first (competition) makes men use violence to make themselves masters of other men's persons and goods (gain); the second (diffidence) is to defend them (safety); and the third (glory) is for trifles/reputation.",
  },
  {
    id: 6,
    philosopher: "Hobbes",
    type: "Multiple-Choice",
    question: `Why does Hobbes argue that it is logically impossible for the subjects to justly punish or execute the sovereign?`,
    choices: [
      "A) Because the sovereign possesses absolute military dominance that cannot be overcome.",
      "B) Because divine law forbids the overthrow of an anointed king.",
      `C) Because every subject is the "author" of the sovereign's actions; thus, to punish the sovereign is to unjustly punish another for one's own actions.`,
      "D) Because the state of nature is so horrific that any sovereign action, no matter how abusive, is objectively morally good.",
    ],
    answer: "C",
    explanation:
      "Hobbes argues that through the social contract, 'every subject is author of every act the sovereign doth.' Therefore, a subject complaining of injury from the sovereign is complaining of something they themselves are the author of, making it impossible for the sovereign to commit a true injustice against the subject.",
  },
  {
    id: 7,
    philosopher: "Locke",
    type: "Multiple-Choice",
    question: `How does Locke fundamentally distinguish the "state of nature" from the "state of war"?`,
    choices: [
      "A) The state of nature is a condition of peace, while the state of war occurs only when a sovereign abuses their power.",
      "B) The state of nature involves men living according to reason without a common judge; the state of war is force used without right upon another, regardless of whether a common judge exists.",
      "C) The state of nature is characterized by a lack of private property; the state of war begins when the institution of money is introduced.",
      "D) There is no distinction; Locke agrees with Hobbes that the state of nature is inherently a state of war.",
    ],
    answer: "B",
    explanation:
      "Locke distinctly separates the two. The state of nature is 'men living together according to reason, without a common superior.' The state of war occurs when there is 'force, or a declared design of force, upon the person of another, where there is no common superior... to appeal to.'",
  },
  {
    id: 8,
    philosopher: "Locke",
    type: "Multiple-Response",
    question: `According to Locke, men leave the state of nature and unite into a commonwealth to preserve their property (life, liberty, and estates) because the state of nature lacks certain crucial elements. Which of the following are the specific deficiencies Locke identifies?`,
    choices: [
      "A) An established, settled, and known law to serve as a standard of right and wrong.",
      "B) A sovereign with absolute, indivisible power to terrify the populace into obedience.",
      "C) A known and indifferent (impartial) judge with authority to determine differences according to the established law.",
      "D) The power to back and support a just sentence and ensure its due execution.",
      "E) A natural equality among men, which does not exist until the government creates it.",
    ],
    answer: "A, C, D",
    explanation:
      "Locke states the state of nature lacks three things to preserve property: (1) an established, settled, known law; (2) a known and indifferent judge; and (3) power to back and support the sentence (execution).",
  },
  {
    id: 9,
    philosopher: "Locke",
    type: "True/False",
    question: `According to Locke's concept of the social contract, if a government is dissolved due to tyrannical abuses, the people immediately revert to a chaotic state of nature and the entire social fabric disintegrates.`,
    choices: ["True", "False"],
    answer: "False",
    explanation:
      "Locke's theory implies a two-fold process (a double contract). Men contract first to create a civil society, and then to form a government. If the government collapses or is dissolved due to tyranny, the people remain in a civil society and can establish a new government; they do not immediately revert to the state of nature.",
  },
  {
    id: 10,
    philosopher: "Locke",
    type: "Fill-in-the-Blank",
    question: `Locke radically departed from absolute monarchy by arguing that civil government acts as a ________ trust; the people are both the trustor and the beneficiary, and the government is merely an agent delegated to protect their rights.`,
    choices: null,
    answer: "Fiduciary",
    explanation:
      "Locke views the relationship between government and the people as a 'fiduciary trust.' The people are both the trustor and the beneficiary, and the government is merely the trustee given delegated powers to protect their rights.",
  },
  {
    id: 11,
    philosopher: "Locke",
    type: "Matching",
    question: `Match the type of "Liberty" in Locke's philosophy to its correct definition:\n\n1. Natural Liberty\n2. Civil Liberty\n\nA) To be under no other restraint but the law of nature, free from any superior power on earth.\nB) To have an uncontrollable liberty to dispose of one's person or possessions however one pleases, including destroying oneself.\nC) To be under no legislative power but that established by consent in the commonwealth, operating under a standing rule.`,
    choices: null,
    answer: "1-A, 2-C",
    explanation:
      "Locke defines Natural Liberty as being free from any superior power on earth, ruled only by the law of nature. Civil Liberty is being subject to no legislative power other than that established by the consent of the commonwealth. Option B describes license, which Locke explicitly says the state of nature is NOT.",
  },
  {
    id: 12,
    philosopher: "Locke",
    type: "Multiple-Choice",
    question: `In Locke's view, which of the following scenarios absolutely voids the legitimacy of a government and justifies rebellion?`,
    choices: [
      "A) The legislative power requires citizens to pay taxes without their consent or the consent of their deputies.",
      "B) The government fails to completely eradicate poverty and inequality.",
      "C) A citizen subjectively feels that a law is unfair to their personal business interests.",
      "D) The government establishes a single, state-mandated church.",
    ],
    answer: "A",
    explanation:
      "Locke explicitly listed limits on government, stating that 'They must not raise taxes on the property of the people without the consent of the people, given by themselves or their deputies.' Violating these fundamental property rights justifies the people in taking back their power.",
  },
  {
    id: 13,
    philosopher: "Rousseau",
    type: "Multiple-Choice",
    question: `Rousseau opens *The Social Contract* with the famous line, "Man is born free, yet everywhere he is in chains." What is the fundamental problem the social contract must solve to address this?`,
    choices: [
      "A) How to completely eradicate the institution of private property to return man to his natural primitive state.",
      "B) How to find a form of association that defends the person and goods of each associate, while allowing each to obey only himself and remain as free as before.",
      "C) How to establish a representative legislature that can successfully balance the competing factions and particular wills of the populace.",
      "D) How to consolidate all earthly and ecclesiastical power into a single Leviathan to prevent civil war.",
    ],
    answer: "B",
    explanation:
      "Rousseau states the fundamental problem is 'to find a form of association which will defend and protect with the whole common force the person and goods of each associate, and in which each, while uniting himself with all, may still obey himself alone, and remain as free as before.'",
  },
  {
    id: 14,
    philosopher: "Rousseau",
    type: "Multiple-Response",
    question: `Which of the following statements accurately characterize Rousseau's concept of the "General Will"?`,
    choices: [
      "A) It is simply the numerical sum of all the private, particular wills of the citizens.",
      "B) It is the expression of the enlightened interest of the community.",
      "C) It must both come from all and apply to all.",
      "D) It can be effectively represented by an elected body of politicians.",
      "E) It is always right and tends to the public advantage.",
    ],
    answer: "B, C, E",
    explanation:
      "Rousseau's 'General Will' is the enlightened interest of the community that must come from all and apply to all. It is always right and works to the public advantage. It is NOT the mere sum of private wills (that is the 'Will of All'), and Rousseau fiercely rejected representative democracy for sovereignty.",
  },
  {
    id: 15,
    philosopher: "Rousseau",
    type: "True/False",
    question: `According to Rousseau, the "Will of All" and the "General Will" are identical concepts, provided that the entire populace is allowed to vote unanimously on an issue.`,
    choices: ["True", "False"],
    answer: "False",
    explanation:
      "Rousseau explicitly differentiates the two. The 'General Will' considers only the common interest and public advantage. The 'Will of All' takes private interests into account and is no more than a sum of particular wills.",
  },
  {
    id: 16,
    philosopher: "Rousseau",
    type: "Fill-in-the-Blank",
    question: `To ensure the social compact is not an empty formula, Rousseau argues that whoever refuses to obey the general will shall be compelled to do so by the whole body. Paradoxically, Rousseau states that this means nothing less than that the individual will be "________ to be ________."`,
    choices: null,
    answer: "Forced to be Free",
    explanation:
      "Rousseau famously states that whoever refuses to obey the general will shall be compelled by the whole body, meaning 'he will be forced to be free.'",
  },
  {
    id: 17,
    philosopher: "Rousseau",
    type: "Multiple-Choice",
    question: `What specific role does the "Legislator" play in Rousseau's political theory?`,
    choices: [
      "A) An elected representative who drafts laws on behalf of the passive citizenry.",
      "B) A sovereign monarch who rules by divine right to enforce the general will.",
      "C) An extraordinary intelligence who perceives the optimum conditions of sociability and devises foundational laws, but possesses no coercive authority to enforce them.",
      "D) A military dictator responsible for physically forcing factions to conform to the state religion.",
    ],
    answer: "C",
    explanation:
      "The 'Legislator' in Rousseau's theory is a superior intelligence/engineer who invents the machine of the state and perceives the optimum conditions of sociability, but has no governmental or coercive authority to actually force the people to accept the laws.",
  },
  {
    id: 18,
    philosopher: "Rousseau",
    type: "Matching",
    question: `Match the type of liberty to its consequence in Rousseau's transition from the state of nature to the civil state:\n\n1. Natural Liberty\n2. Civil Liberty\n3. Moral Liberty\n\nA) Makes man a true master of himself, as obedience to a law one prescribes to oneself is true freedom.\nB) Is limited only by the strength of the individual and is lost upon entering the social contract.\nC) Is limited by the general will and is accompanied by the legal right of property.`,
    choices: null,
    answer: "1-B, 2-C, 3-A",
    explanation:
      "Upon entering the civil state, man loses his natural liberty (bounded only by his own strength) but gains civil liberty (limited by the general will) and moral liberty (obedience to a self-prescribed law, which makes man a true master of himself).",
  },
  {
    id: 19,
    philosopher: "Mill",
    type: "Multiple-Choice",
    question: `How did John Stuart Mill significantly alter Jeremy Bentham's original doctrine of Utilitarianism?`,
    choices: [
      "A) Mill argued that happiness is totally irrelevant to morality; only duty matters.",
      "B) Mill asserted that all pleasures are exactly equal in quality, and only the duration of pleasure matters.",
      "C) Mill introduced the idea that pleasures differ in *quality* as well as quantity, asserting that higher intellectual pleasures are superior to baser physical ones.",
      `D) Mill rejected the idea that the "greatest number" should be considered, focusing entirely on the pleasure of the individual actor.`,
    ],
    answer: "C",
    explanation:
      "While Bentham equated utility strictly with quantifiable pleasure and pain, Mill argued that 'pleasures differ in quality as well as in quantity.' He stated that intellectual pleasures hold higher value than baser animal pleasures (e.g., 'Better to be Socrates dissatisfied than a fool satisfied').",
  },
  {
    id: 20,
    philosopher: "Mill",
    type: "Multiple-Response",
    question: `In *On Liberty*, Mill identifies three basic, inviolable liberties that must exist absolute and unqualified for a society to be considered truly free. Which of the following are included in his list?`,
    choices: [
      "A) The absolute liberty of thought, opinion, and sentiment on all subjects.",
      "B) The liberty to pursue one's own tastes and pursuits without impediment, so long as no harm is done to others.",
      "C) The liberty to accumulate limitless property without taxation.",
      "D) The liberty of combination (freedom to unite) among individuals for any non-harmful purpose.",
      "E) The liberty to freely overthrow a government at any time for any reason.",
    ],
    answer: "A, B, D",
    explanation:
      "In On Liberty, Mill outlines three basic liberties: (1) Liberty of thought and ideas/speech, (2) Liberty to pursue one's own tastes and pursuits, and (3) Liberty of combination/unite among individuals.",
  },
  {
    id: 21,
    philosopher: "Mill",
    type: "True/False",
    question: `According to Mill's "Harm Principle," the state is fully justified in compelling an individual to change their behavior if that behavior is deeply morally offensive to the majority of society, even if it physically harms no one but the individual themselves.`,
    choices: ["True", "False"],
    answer: "False",
    explanation:
      "The Harm Principle strictly asserts that power can only be exercised over a member of a civilized community against his will 'to prevent harm to others.' Mill explicitly states that a person's 'own good, either physical or moral, is not a sufficient warrant.'",
  },
  {
    id: 22,
    philosopher: "Mill",
    type: "Fill-in-the-Blank",
    question: `Mill warns that democratic societies face a unique danger that is arguably worse than political oppression. This phenomenon, which stifles eccentricities, forces conformity, and utilizes the moral coercion of public opinion, is called the "Tyranny of the ________."`,
    choices: null,
    answer: "Majority",
    explanation:
      "Mill was deeply concerned with the 'Tyranny of the Majority,' which he believed stifled individuality and forced conformity not just through political oppression, but through the social coercion of public opinion and custom.",
  },
  {
    id: 23,
    philosopher: "Mill",
    type: "Multiple-Choice",
    question: `Why does Mill argue passionately against the suppression of *any* opinion, even if that opinion is widely believed to be entirely false?`,
    choices: [
      "A) Because humans are infallible and generally know the complete truth already.",
      "B) Because the government owes equal airtime to all citizens regardless of merit.",
      "C) Because suppressing it prevents the true opinion from colliding with error, which keeps the true opinion from becoming a dead dogma.",
      "D) Because Bentham's felicific calculus strictly forbids censorship of any kind.",
    ],
    answer: "C",
    explanation:
      "Mill argues that without discussion and argument against opposing (even false) ideas, people will not appreciate the basis of true ideas, which then become dead dogmas, parroted without any real understanding.",
  },
  {
    id: 24,
    philosopher: "Mill",
    type: "Multiple-Response",
    question: `While Mill was deeply skeptical of excessive government intervention, under what specific parameters did he believe state-mandated education was justified?`,
    choices: [
      "A) The state should compel education so that citizens are equipped for the responsibilities of representative government.",
      "B) The state must hold an absolute monopoly on all schools to ensure ideological uniformity.",
      "C) The state should intervene to protect children from the neglect of their parents, who might otherwise fail to provide instruction.",
      "D) State-run schools should exist only as competing experiments to stimulate and maintain standards of excellence among private schools.",
    ],
    answer: "A, C, D",
    explanation:
      "Mill supports compulsory education because it prepares citizens for representative government. He allows state intervention if parents neglect their duty to educate their children. However, to preserve individuality, state schools should only exist as 'one among many competing experiments' to maintain a standard of excellence, not as a monopoly.",
  },
  {
    id: 25,
    philosopher: "Mill",
    type: "Matching",
    question: `Match Mill's justification for freedom of speech to the specific scenario it addresses regarding a suppressed opinion:\n\n1. The suppressed opinion is totally True.\n2. The suppressed opinion is totally False.\n3. The suppressed opinion is a mix of Truth and Error.\n\nA) We are prevented from experiencing the clearer perception and livelier impression of truth produced by its collision with error.\nB) We are robbed of the opportunity to exchange error for truth.\nC) We lose the opportunity to supply the remainder of the truth through the collision of adverse opinions.`,
    choices: null,
    answer: "1-B, 2-A, 3-C",
    explanation:
      "Mill argues that suppressing opinion is wrong in all three scenarios: If true, we are robbed of the truth (exchange error for truth). If false, we lose the understanding that comes from its collision with error. If partly true (as often happens), the suppressed opinion supplies the remainder of the truth.",
  },

  // ─── SECTION 2: Questions 26–50 ──────────────────────────────────
  {
    id: 26,
    philosopher: "Hobbes",
    type: "Multiple-Choice",
    question: `How does Hobbes mathematically or logically justify his claim that all men are equal in the faculties of the body in the State of Nature?`,
    choices: [
      "A) He argues that God divinely ordained all men with the exact same physical dimensions.",
      "B) He notes that while some are stronger, the weakest has enough strength to kill the strongest through secret machination or confederacy.",
      "C) He claims that the scarcity of food prevents anyone from growing significantly stronger than their neighbor.",
      "D) He suggests that physical differences are irrelevant because only intellectual superiority matters in the state of nature.",
    ],
    answer: "B",
    explanation:
      "Hobbes justifies the equality of men in the state of nature by noting that 'as to the strength of body, the weakest has strength enough to kill the strongest, either by secret machination, or by confederacy with others.'",
  },
  {
    id: 27,
    philosopher: "Hobbes",
    type: "True/False",
    question: `In the Hobbesian state of nature, the fundamental concepts of justice and injustice are determined by an individual's innate moral conscience, meaning a solitary man can still act unjustly even without a sovereign.`,
    choices: ["True", "False"],
    answer: "False",
    explanation:
      "Hobbes explicitly states that in the condition of a war of every man against every man, 'nothing can be unjust. The notions of right and wrong, justice and injustice have there no place. Where there is no common power, there is no law: where no law, no justice.'",
  },
  {
    id: 28,
    philosopher: "Hobbes",
    type: "Fill-in-the-Blank",
    question: `Hobbes argues that the "natural seed" of what every man calls religion stems from an ignorance of natural causes and the fear of ________ powers.`,
    choices: null,
    answer: "Invisible",
    explanation:
      "Hobbes argues that individuals who do not inquire into natural causes feign powers to explain good or harm, stating, 'this fear of things invisible, is the natural seed of that, which every one in himself calleth religion.'",
  },
  {
    id: 29,
    philosopher: "Hobbes",
    type: "Matching",
    question: `Match the specific Hobbesian "Law of Nature" to its defining principle:\n\n1. First Law of Nature\n2. Second Law of Nature\n3. Third Law of Nature\n\nA) That men perform their covenants made.\nB) To seek peace, and follow it.\nC) To be willing, when others are so too, to lay down the right to all things, and be contented with equal liberty.`,
    choices: null,
    answer: "1-B, 2-C, 3-A",
    explanation:
      "The first law is 'to seek peace, and follow it.' The second law is 'that a man be willing... to lay down this right to all things; and be contented with so much liberty against other men, as he would allow other men against himself.' The third law is 'that men perform their covenants made.'",
  },
  {
    id: 30,
    philosopher: "Hobbes",
    type: "Multiple-Response",
    question: `According to Hobbes, why is the sovereign of a commonwealth logically NOT subject to the civil laws?`,
    choices: [
      "A) Because the sovereign is directly anointed by God and answers only to divine law.",
      "B) Because having the power to make and repeal laws, the sovereign can simply free himself from subjection by repealing any law that troubles him.",
      "C) Because the sovereign remains in the state of nature where only force and fraud govern.",
      "D) Because a law is not abrogated except by another law, and the sovereign alone holds the power of execution.",
      "E) Because civil laws are merely suggestions and carry no coercive power for anyone in the commonwealth.",
    ],
    answer: "B, D",
    explanation:
      "Hobbes reasons that the sovereign is not subject to the civil laws because 'having power to make, and repeal laws, he may when he pleaseth, free himself from that subjection, by repealing those laws that trouble him.' Additionally, a law is only abrogated by 'another law, that forbiddeth it to be put in execution,' which only the sovereign can enact.",
  },
  {
    id: 31,
    philosopher: "Hobbes",
    type: "Multiple-Choice",
    question: `Hobbes distinguishes between a commonwealth by acquisition and a "commonwealth by institution." What defines a commonwealth by institution?`,
    choices: [
      "A) When men are forced to submit to a conqueror under the immediate threat of death or destruction.",
      "B) When a monarch inherits the throne through an established, hereditary aristocratic lineage.",
      "C) When a multitude of men voluntarily agree and covenant, every one with every one, to submit to a man or assembly to be protected against all others.",
      "D) When the state of nature peacefully and gradually evolves into a civil society without the need for a formal contract.",
    ],
    answer: "C",
    explanation:
      "Hobbes defines a commonwealth by institution as occurring 'when a multitude of men do agree, and covenant, every one, with every one, that to whatsoever man, or assembly of men, shall be given by the major part, the right to present the person of them all' in order to be protected against others.",
  },
  {
    id: 32,
    philosopher: "Locke",
    type: "Multiple-Choice",
    question: `In Locke's *Second Treatise*, what natural limitation or "measure" prevents an individual from monopolizing property in the state of nature?`,
    choices: [
      "A) Property is limited by the amount of currency an individual can accumulate.",
      "B) Property is limited by the strict distribution of land mandated by the sovereign.",
      "C) Property is confined by the extent of a man's labor and the conveniences of life, as no man can consume everything without it spoiling.",
      "D) Property limits are determined by a democratic vote among all inhabitants of the state of nature.",
    ],
    answer: "C",
    explanation:
      "Locke writes that 'The measure of property nature has well set by the extent of men's labour and the conveniences of life. No man's labour could subdue or appropriate all, nor could his enjoyment consume more than a small part,' ensuring enough is left for others.",
  },
  {
    id: 33,
    philosopher: "Locke",
    type: "True/False",
    question: `According to Locke's principles of constitutionalism, because the legislative power is the supreme power of the commonwealth, it possesses the absolute right to transfer the power of making laws to any other individual or foreign body it chooses.`,
    choices: ["True", "False"],
    answer: "False",
    explanation:
      "Locke asserts that 'The legislative cannot transfer the power of making laws to any other hands; for it being but a delegated power from the people, they who have it cannot pass it over to others.'",
  },
  {
    id: 34,
    philosopher: "Locke",
    type: "Fill-in-the-Blank",
    question: `Locke differentiates between two types of consent that bind an individual to a civil society. While *express* consent makes a man a perpetual member of a society, ________ consent is given merely by owning land, lodging for a week, or even traveling freely on the highway within a government's territories.`,
    choices: null,
    answer: "Tacit",
    explanation:
      "Locke explains that express consent makes a man a perfect member of society, while tacit consent binds anyone who has 'possession or enjoyment of any part of the dominions of any government,' whether it be land forever, a lodging for a week, or 'barely travelling freely on the highway.'",
  },
  {
    id: 35,
    philosopher: "Locke",
    type: "Matching",
    question: `Match the specific power in Locke's separation of powers to its correct function:\n\n1. Legislative Power\n2. Executive Power\n3. Federative Power\n\nA) The power that manages war and peace, leagues, and alliances without the commonwealth.\nB) The power that has the right to direct how the force of the commonwealth shall be employed to preserve the community.\nC) The power, always in being, that sees to the execution of the laws that are made and remain in force.`,
    choices: null,
    answer: "1-B, 2-C, 3-A",
    explanation:
      "The Legislative power has the 'right to direct how the force of the commonwealth shall be employed.' The Executive power is 'always in being which should see to the execution of the laws.' The Federative power contains 'the power of war and peace, leagues and alliances.'",
  },
  {
    id: 36,
    philosopher: "Locke",
    type: "Multiple-Response",
    question: `According to Locke, which of the following specific actions by a government constitute a breach of trust, thereby dissolving the government and justifying the people in erecting a new legislative?`,
    choices: [
      "A) When the legislative or the prince act contrary to their trust.",
      "B) When the government endeavors to invade the property of the subject.",
      "C) When the government attempts to make themselves arbitrary disposers of the lives, liberties, or fortunes of the people.",
      "D) When the government fails to eliminate all natural inequalities among men.",
      "E) When the legislative establishes a standing army to defend against foreign invasion.",
    ],
    answer: "A, B, C",
    explanation:
      "Locke states that government is dissolved 'when the legislative or the prince, either of them, act contrary to their trust,' specifically when they 'endeavour to invade the property of the subject, and to make themselves or any part of the community masters or arbitrary disposers of the lives, liberties, or fortunes of the people.'",
  },
  {
    id: 37,
    philosopher: "Locke",
    type: "Multiple-Choice",
    question: `In Locke's political theory, if a controversy arises between a prince and some of the people over whether the prince has violated the social trust, who serves as the ultimate "umpire" or judge?`,
    choices: [
      "A) The Supreme Judiciary of the commonwealth.",
      "B) The Federative branch of government.",
      "C) The body of the people.",
      "D) An impartial monarch from a neighboring commonwealth.",
    ],
    answer: "C",
    explanation:
      "Locke asks, 'Who shall be judge whether the prince or legislative act contrary to their trust?' and replies, 'The people shall be judge; for who shall be judge whether his trustee or deputy acts well and according to the trust reposed in him but he who deputes him.'",
  },
  {
    id: 38,
    philosopher: "Rousseau",
    type: "Multiple-Choice",
    question: `In his *Discourse on the Origin of Inequality*, how does Rousseau describe the precise origin of civil society and the root of human inequality?`,
    choices: [
      "A) It originated from the natural differences in physical strength and intelligence among primitive men.",
      `B) It began when the first man enclosed a piece of ground, claimed "this is mine," and found people simple enough to believe him.`,
      "C) It was established by a divine decree that separated the earthly rulers from the ruled masses.",
      "D) It started when the Legislator drafted the first constitution to protect the poor from the rich.",
    ],
    answer: "B",
    explanation:
      "Rousseau famously states in the Discourse, 'The first man who, having enclosed a piece of ground, bethought himself of saying this is mine, and found people simple enough to believe him, was the real founder of civil society.'",
  },
  {
    id: 39,
    philosopher: "Rousseau",
    type: "Fill-in-the-Blank",
    question: `According to Rousseau, the collective public entity formed by the social contract is called the "State" when it is passive, but it is called the "________" when it is active and legislating.`,
    choices: null,
    answer: "Sovereign",
    explanation:
      "Rousseau notes that the public person or collective body formed by the social contract 'is called by its members State when passive, Sovereign when active.'",
  },
  {
    id: 40,
    philosopher: "Rousseau",
    type: "Matching",
    question: `Match the type of law identified by Rousseau to its correct structural definition:\n\n1. Political (Fundamental) Laws\n2. Civil Laws\n3. Criminal Laws\n\nA) Laws that regulate the relation of the members one to another, or to the body as a whole, ensuring citizens are independent of each other but dependent on the city.\nB) Laws that regulate the action of the complete body upon itself, specifically the relation of the Sovereign to the State.\nC) Laws that arise from the relation of disobedience to its penalty, acting as the sanction behind all other laws.`,
    choices: null,
    answer: "1-B, 2-A, 3-C",
    explanation:
      "Political/fundamental laws regulate the 'action of the complete body upon itself... the relation of the Sovereign to the State.' Civil laws regulate the 'relation of the members one to another... independent of all the rest, and at the same time very dependent on the city.' Criminal laws relate to 'disobedience to its penalty.'",
  },
  {
    id: 41,
    philosopher: "Rousseau",
    type: "True/False",
    question: `According to Rousseau, the best and most legitimate form of government is one where the executive administrators who enforce the laws (the Government) and the entity that makes the laws (the Sovereign) are exactly the same body, ruling together without a division of labor.`,
    choices: ["True", "False"],
    answer: "False",
    explanation:
      "Rousseau specifically warns against the sovereign and government being the exact same body, noting 'it is not good for him who makes the laws to execute them, or for the body of the people to turn its attention away from a general standpoint and devote it to particular objects.' He advocates a division of labor where the government looks at particular issues and the sovereign looks at general interests.",
  },
  {
    id: 42,
    philosopher: "Rousseau",
    type: "Multiple-Response",
    question: `According to Rousseau, what are the primary characteristics of the "State of Nature" *before* it is corrupted by civil society and the institution of property?`,
    choices: [
      "A) It is a condition of constant warfare and profound insecurity of everyone against everyone.",
      "B) It is a state of primitiveness and amorality alongside goodness.",
      "C) It is characterized by physical inequality, but complete self-sufficiency.",
      "D) Humans in this state are driven by compassion (pity) for other men.",
      "E) Humans in this state are driven by *amour-propre*, a destructive love of self based on pride and jealousy.",
    ],
    answer: "B, C, D",
    explanation:
      "For Rousseau, the state of nature is characterized by primitiveness, amorality alongside goodness, and physical inequality but self-sufficiency. Man is driven by compassion for other men. Option A is Hobbes's state of nature; Option E (amour-propre) arises AFTER society is formed.",
  },
  {
    id: 43,
    philosopher: "Rousseau",
    type: "Multiple-Choice",
    question: `Rousseau argues that a "civil religion" is highly beneficial for the state. What is the proper, limited scope of this civil religion according to *The Social Contract*?`,
    choices: [
      "A) It must enforce a single, universal theological dogma regarding the exact nature of the afterlife to prevent heresy.",
      "B) Its dogmas should only concern morality and the duties which the citizen is bound to perform for others, leaving private spiritual opinions free.",
      "C) It should merge the Church and State entirely, making the political sovereign the divine head of all ecclesiastical courts.",
      "D) It must actively suppress all forms of established Christianity in favor of a purely rationalistic deism.",
    ],
    answer: "B",
    explanation:
      "Rousseau states that the dogmas of the civil religion 'concern the State and its members only so far as they have reference to morality and to the duties which he who professes them is bound to do to others. Each man may have, over and above, what opinions he pleases.'",
  },
  {
    id: 44,
    philosopher: "Mill",
    type: "Multiple-Choice",
    question: `Mill passionately defended freedom of expression, arguing that silencing an opinion is always a detriment to humanity. According to Mill, what is the specific danger of suppressing a *false* opinion, leaving only the *true* opinion unchallenged?`,
    choices: [
      `A) The true opinion becomes a "dead dogma," parroted without any real understanding of its rational basis because it is never tested in the crucible of debate.`,
      "B) Society becomes overly complacent and focuses entirely on economic progress rather than philosophical exploration.",
      "C) The government will inevitably use this precedent to ban all political opposition.",
      "D) It forces the minority to violently rebel against the state to have their voices heard.",
    ],
    answer: "A",
    explanation:
      "Mill argues that without discussion and argument against opposing (even false) ideas, people will not appreciate the basis of true ideas, which then become dead dogmas, parroted without any real understanding.",
  },
  {
    id: 45,
    philosopher: "Mill",
    type: "Multiple-Response",
    question: `In his *Principles of Political Economy*, Mill discusses the role of government. While he generally supports a *laissez-faire* approach, he rejects Bentham's strict view that the individual is *always* the best judge of their own interests. In which of the following specific areas does Mill concede that government intervention is justified and necessary?`,
    choices: [
      "A) The regulation of personal tastes and unorthodox lifestyles.",
      "B) The provision of education.",
      "C) Issues concerning labor.",
      "D) Poverty issues and the provision of public goods.",
      "E) The absolute control of religious doctrine.",
    ],
    answer: "B, C, D",
    explanation:
      "Mill rejects Bentham's view that the individual is always the best judge of their own interest, stating that 'there may be certain instances when government interference is necessary (e.g., in education, labor, and poverty issues).' He vehemently rejects government interference in personal tastes and free speech.",
  },
  {
    id: 46,
    philosopher: "Mill",
    type: "True/False",
    question: `In clarifying the doctrine of Utilitarianism, Mill asserts that the standard of right conduct is the agent's *own* personal maximum happiness, meaning an individual is morally justified in prioritizing their own pleasure over the happiness of the society.`,
    choices: ["True", "False"],
    answer: "False",
    explanation:
      "Mill explicitly clarifies that 'the happiness which forms the utilitarian standard of what is right in conduct is not the agent's own happiness but that of all concerned. As between his own happiness and that of others, utilitarianism requires him to be as strictly impartial as a disinterested and benevolent spectator.'",
  },
  {
    id: 47,
    philosopher: "Mill",
    type: "Fill-in-the-Blank",
    question: `Mill built upon Jeremy Bentham's utilitarian foundation but criticized its rigidity. While Bentham evaluated pleasure using an algorithm for calculating happiness known as the "________ calculus" (based on duration, intensity, etc.), Mill introduced the vital concept that pleasures also differ in *quality*.`,
    choices: null,
    answer: "Felicific",
    explanation:
      "Bentham developed the 'felicific calculus' (an algorithm for calculating happiness based on quantitative measures like duration and intensity). Mill modified this by arguing that it is also important to consider the quality of pleasure.",
  },
  {
    id: 48,
    philosopher: "Mill",
    type: "Matching",
    question: `Match the type of desire or action in Mill's utilitarian philosophy to its correct description:\n\n1. Unmotivated desires\n2. Conscientious actions\n\nA) Things we do out of a sense of duty or charity, which are desired as a *means* to our happiness, feeling pleasure only when the virtuous act reaches its end.\nB) Things we want that will give us immediate pleasure, desired actively as a *part* of our happiness itself.`,
    choices: null,
    answer: "1-B, 2-A",
    explanation:
      "Mill distinguishes between unmotivated desires ('the things we want that will give us pleasure,' desired as a part of happiness) and conscientious actions ('the things we do out a sense of duty or charity... desired it as a means to our happiness, which is felt only when the act reaches its virtuous end').",
  },
  {
    id: 49,
    philosopher: "Mill",
    type: "Multiple-Choice",
    question: `Why does Mill argue that "representative government" is the best possible form of government?`,
    choices: [
      "A) Because it guarantees that the most highly educated and enlightened philosophers will rule the state efficiently.",
      `B) Because it completely eradicates the "tyranny of the majority" by eliminating popular voting.`,
      "C) Because the rights of the people are secure only when they can articulate and stand up for them, and general prosperity attains a greater height when diverse personal energies are enlisted in promoting it.",
      "D) Because it is the only system that allows the state to legally compel all citizens to participate in higher intellectual pleasures.",
    ],
    answer: "C",
    explanation:
      "Mill argues representative government is best because 'the rights and interests of the people are secure only when they are able to articulate and work for these interests' and 'the general prosperity attains a greater height... in proportion to the amount and variety of the personal energies enlisted in promoting it.'",
  },
  {
    id: 50,
    philosopher: "Mill",
    type: "Fill-in-the-Blank",
    question: `Mill contrasted the dynamism of Europe with the stagnation of China, warning that if British society continued to unthinkingly follow traditions and enforce a homogeneity of tastes, it would suffer from the "Tyranny of ________," a social force that makes ways of living sterile and weakens individuals' moral faculties.`,
    choices: null,
    answer: "Custom",
    explanation:
      "Mill contrasted the dynamism of Europe with the stagnation of China, warning that unthinkingly following traditions creates a 'tyranny of custom.' He believed that when people automatically follow customs, 'ways of living become sterile, and the individual's moral faculties are weakened.'",
  },

  // ─── SECTION 3: Questions 51–75 ──────────────────────────────────
  {
    id: 51,
    philosopher: "Hobbes",
    type: "Fill-in-the-Blank",
    question: `Hobbes describes the formation of the commonwealth as a multitude of men united in one person, generated by mutual covenants. He famously calls this great collective entity the "________," or rather, to speak more reverently, the "mortal god" to which we owe our peace and defense.`,
    choices: null,
    answer: "Leviathan",
    explanation:
      "Hobbes writes that when a multitude is united in one person by mutual covenants, it 'is the generation of that great LEVIATHAN, or rather, to speak more reverently, of that mortal god, to which we owe under the immortal God, our peace and defence.'",
  },
  {
    id: 52,
    philosopher: "Hobbes",
    type: "Multiple-Choice",
    question: `In *Leviathan*, how does Hobbes distinguish a "good law" from a "just law"?`,
    choices: [
      "A) A good law aligns with universal Christian morality, whereas a just law only aligns with the sovereign's personal desires.",
      "B) There is no distinction; every good law is fundamentally unjust because it restricts natural liberty.",
      "C) A good law is one that is needful for the good of the people and perspicuous (clear), whereas *every* law made by the sovereign is automatically just by definition.",
      "D) A good law is created by a democratic assembly, whereas a just law is created by an absolute monarch.",
    ],
    answer: "C",
    explanation:
      "Hobbes explicitly states, 'By a good law, I mean not a just law: for no law can be unjust.' Instead, a good law is that 'which is needful, for the good of the people, and withal perspicuous [clear].'",
  },
  {
    id: 53,
    philosopher: "Hobbes",
    type: "True/False",
    question: `According to Hobbes, civil law and natural law are two completely distinct and opposing kinds of law, meaning that obedience to the civil law often requires a citizen to completely violate the law of nature.`,
    choices: ["True", "False"],
    answer: "False",
    explanation:
      "Hobbes writes that 'Civil, and natural law are not different kinds, but different parts of law; whereof one part being written, is called civil, the other unwritten, natural.' Obedience to civil law is part of the law of nature.",
  },
  {
    id: 54,
    philosopher: "Hobbes",
    type: "Matching",
    question: `Match the type of commonwealth in Hobbes's theory to its correct origin or method of establishment:\n\n1. Commonwealth by Institution\n2. Commonwealth by Acquisition\n\nA) Established when men agree amongst themselves voluntarily to submit to a man or assembly, confident they will be protected against all others.\nB) Established when a sovereign acquires power by force, such as when men submit to a conqueror under the immediate threat of destruction.\nC) Established when a multitude gradually and unconsciously develops shared customs over centuries of peace.`,
    choices: null,
    answer: "1-A, 2-B",
    explanation:
      "A commonwealth by institution occurs when men voluntarily agree amongst themselves to submit to an assembly. A commonwealth by acquisition occurs when a sovereign acquires power by force and subdues enemies to his will under threat of death or destruction.",
  },
  {
    id: 55,
    philosopher: "Hobbes",
    type: "Multiple-Response",
    question: `Hobbes argues that the sovereign possesses the absolute right to judge which doctrines and opinions are fit to be taught in the commonwealth. Which of the following reasons does Hobbes explicitly use to justify this censorship?`,
    choices: [
      "A) Because men's actions are derived directly from the opinions they hold about what is good or evil.",
      "B) Because the sovereign is a divine prophet and is the only entity capable of understanding theological truths.",
      "C) Because if men hold the opinion that obeying the laws is more hurtful than disobeying them, they will introduce confusion and civil war.",
      "D) Because the uneducated masses have no native faculty of reason and cannot comprehend complex thoughts.",
      "E) Because the diseases of a commonwealth often proceed from the poison of seditious doctrines, which must be suppressed to maintain peace.",
    ],
    answer: "A, C, E",
    explanation:
      "Hobbes justifies sovereign control over doctrines by stating that 'men's actions are derived from the opinions they have.' If men are taught seditious doctrines (that disobedience is better than obedience), they will 'introduce confusion and civil war.' Therefore, the sovereign must judge what is fit to be taught to prevent the 'diseases of a commonwealth' that proceed from the 'poison of seditious doctrines.'",
  },
  {
    id: 56,
    philosopher: "Hobbes",
    type: "Fill-in-the-Blank",
    question: `Hobbes argues that a commonwealth should exhibit to God but *one* worship. Because the commonwealth has no will and makes no laws except through the sovereign, actions done differently by different men cannot be considered public worship. He concludes that there is no public worship unless the commonwealth is acting as one "________."`,
    choices: null,
    answer: "Person",
    explanation:
      "Hobbes argues that because a commonwealth is 'but one person,' it ought to exhibit to God but one worship. Public worship requires uniformity under the command of the sovereign.",
  },
  {
    id: 57,
    philosopher: "Locke",
    type: "Multiple-Choice",
    question: `According to Locke, when an individual leaves the state of nature and joins a commonwealth, they give up two primary natural powers. What is the *first* power they surrender to be regulated by the laws of the society?`,
    choices: [
      "A) The power to physically punish offenders who steal from them.",
      "B) The power of doing whatsoever they thought fit for the preservation of themselves and the rest of mankind.",
      "C) The power to extract infinite resources from the earth without consequence.",
      "D) The power to freely travel on the highways without paying taxes.",
    ],
    answer: "B",
    explanation:
      "Locke states that man in the state of nature gives up 'The power of doing whatsoever he thought fit for the preservation of himself and the rest of mankind' so that it may be regulated by laws made by the society. (The second power given up is the power to physically punish.)",
  },
  {
    id: 58,
    philosopher: "Locke",
    type: "True/False",
    question: `In Locke's constitutional theory, although the legislative is the supreme power of the commonwealth, it remains merely a "fiduciary power" acting for certain ends. Therefore, the people retain a supreme power to remove or alter the legislative if it breaches their trust.`,
    choices: ["True", "False"],
    answer: "True",
    explanation:
      "Locke affirms that while the legislative is supreme, it is 'only a fiduciary power to act for certain ends, there remains still in the people a supreme power to remove or alter the legislative' when they find it acting contrary to the trust reposed in them.",
  },
  {
    id: 59,
    philosopher: "Locke",
    type: "Multiple-Response",
    question: `Which of the following does Locke explicitly identify as boundaries or limitations placed upon the legislative power by the trust of society and the law of God and nature?`,
    choices: [
      "A) They must govern by promulgated, established laws that are applied equally to the rich and the poor.",
      "B) They must enforce a single state religion to ensure societal unity.",
      "C) They must not raise taxes on the property of the people without the consent of the people or their deputies.",
      "D) They cannot transfer the power of making laws to any other hands or foreign power.",
      "E) They must abolish the institution of private property to ensure perfect equality.",
    ],
    answer: "A, C, D",
    explanation:
      "Locke lays out specific limits: (1) They must govern by promulgated established laws not varied in particular cases; (2) The laws must be designed for the good of the people; (3) They must not raise taxes without the people's consent; and (4) They cannot transfer the power of making laws to anyone else.",
  },
  {
    id: 60,
    philosopher: "Locke",
    type: "Fill-in-the-Blank",
    question: `Locke distinguishes between the dissolution of the *society* and the dissolution of the *government*. He notes that the usual, and almost only, way the union of the society is dissolved from the *outside* is by the inroad of foreign force making a "________" upon them.`,
    choices: null,
    answer: "Conquest",
    explanation:
      "Locke explicitly distinguishes between the dissolution of society and government. The 'usual and almost only way' the union of society itself is dissolved is 'the inroad of foreign force making a conquest upon them.'",
  },
  {
    id: 61,
    philosopher: "Locke",
    type: "Matching",
    question: `Match the mechanism of consent to its specific consequence in Locke's political theory:\n\n1. Express Consent\n2. Tacit Consent\n\nA) Binds a person to the laws of a government only for as long as they enjoy possessions, lodgings, or travel within its territories, leaving them free to quit the society later.\nB) Makes a person a perpetual, indispensable member of the commonwealth, removing their liberty to ever revert to the state of nature.\nC) Grants a person the immediate executive power to punish all crimes committed within the commonwealth's borders.`,
    choices: null,
    answer: "1-B, 2-A",
    explanation:
      "Express consent makes a man a perfect and perpetual member of society. Tacit consent (such as owning land or traveling freely on a highway) binds a person to the laws only while enjoying those benefits, allowing them to later quit the possession and incorporate into another commonwealth.",
  },
  {
    id: 62,
    philosopher: "Locke",
    type: "Multiple-Choice",
    question: `How does Locke apply the concept of "unanimity" versus "majority rule" in his social contract theory?`,
    choices: [
      "A) Both the initial formation of civil society and the passing of all subsequent legislation require absolute unanimity.",
      "B) The initial decision to leave the state of nature and form a society must be unanimous, but all subsequent decisions regarding the form of government are decided by the majority.",
      "C) The initial formation of society is decided by a simple majority, but the levying of taxes requires unanimous consent.",
      "D) Unanimity is entirely irrelevant; Locke relies entirely on a monarch's decree to form a society.",
    ],
    answer: "B",
    explanation:
      "Locke requires the original decision to form a society to be unanimous. Once formed, all succeeding decisions regarding the form of government or laws are based on the voice and determination of the majority.",
  },
  {
    id: 63,
    philosopher: "Rousseau",
    type: "Multiple-Choice",
    question: `In *The Social Contract*, how does Rousseau view the emergence of "partial associations" (factions or political parties) within the State?`,
    choices: [
      "A) They are vital for representing the diverse, multifaceted interests of a large population.",
      "B) They are highly dangerous because the will of the faction becomes general to its members but particular in relation to the State, distorting the true General Will.",
      "C) They are the primary mechanism through which the Legislator communicates with the masses.",
      "D) They are acceptable only if they are strictly limited to economic trade guilds rather than political entities.",
    ],
    answer: "B",
    explanation:
      "Rousseau argues that when 'factions arise, and partial associations are formed at the expense of the great association, the will of each of these associations becomes general in relation to its members, while it remains particular in relation to the State.' This distorts the general will.",
  },
  {
    id: 64,
    philosopher: "Rousseau",
    type: "True/False",
    question: `According to Rousseau, as laws grow old, they naturally lose their strength and relevance; therefore, the fact that a law is ancient is proof that the legislative power is dead and the law should be discarded.`,
    choices: ["True", "False"],
    answer: "False",
    explanation:
      "Rousseau argues the exact opposite. He states that in a well-constituted State, 'so far from growing weak, the laws continually gain new strength... the precedent of antiquity makes them daily more venerable.' If laws weaken as they age, it proves the legislative power is dead.",
  },
  {
    id: 65,
    philosopher: "Rousseau",
    type: "Matching",
    question: `Match the type of relation in the State to the specific kind of law it produces in Rousseau's system:\n\n1. The relation of the whole to the whole (the Sovereign to the State).\n2. The relation of the members to one another, making citizens independent of each other but dependent on the city.\n3. The relation between the individual's disobedience and its corresponding penalty.\n\nA) Civil Laws\nB) Criminal Laws\nC) Political (Fundamental) Laws`,
    choices: null,
    answer: "1-C, 2-A, 3-B",
    explanation:
      "Political (Fundamental) laws govern the relation of the Sovereign to the State. Civil laws govern the relation of members to each other. Criminal laws govern the relation between disobedience and its penalty.",
  },
  {
    id: 66,
    philosopher: "Rousseau",
    type: "Fill-in-the-Blank",
    question: `Along with political, civil, and criminal laws, Rousseau identifies a fourth, most important kind of law. It is not graven on tablets of marble or brass, but on the hearts of the citizens. It forms the real constitution of the State. He is speaking of morality, custom, and above all, public ________.`,
    choices: null,
    answer: "Opinion",
    explanation:
      "Rousseau highlights a fourth type of law that 'keeps a people in the ways in which it was meant to go.' This law is inscribed on the hearts of citizens and consists of 'morality, of custom, above all of public opinion.'",
  },
  {
    id: 67,
    philosopher: "Rousseau",
    type: "Multiple-Response",
    question: `According to Rousseau, for the "General Will" to remain truly general and maintain its natural rectitude (rightness), what strict conditions must it meet?`,
    choices: [
      "A) It must come from all members of the collective body.",
      "B) It must apply equally to all members of the collective body.",
      "C) It must occasionally be directed toward a specific, determinate object or individual to punish corruption.",
      "D) It must be mediated and interpreted by a representative assembly of aristocrats.",
      "E) It must seek the common good rather than private interests.",
    ],
    answer: "A, B, E",
    explanation:
      "Rousseau insists the general will must 'come from all and apply to all' and must be directed at the common good. He explicitly warns that it 'loses its natural rectitude when it is directed to some particular and determinate object' because it loses its principle of equity.",
  },
  {
    id: 68,
    philosopher: "Rousseau",
    type: "Multiple-Choice",
    question: `What is the specific purpose and scope of the "Civil Religion" as outlined in Rousseau's *The Social Contract*?`,
    choices: [
      "A) To completely replace all private spiritual beliefs with a purely rationalistic, secular state philosophy.",
      "B) To force citizens to adopt a specific metaphysical belief about the literal nature of the afterlife to prevent heresy.",
      "C) To establish dogmas that solely concern morality and the duties citizens owe to others, making them love their duty, while leaving private opinions free.",
      "D) To merge church and state into a theocratic dictatorship governed by the clergy.",
    ],
    answer: "C",
    explanation:
      "Rousseau states that it matters that citizens have a religion to make them love their duty, but the dogmas of the civil religion concern the State 'only so far as they have reference to morality and to the duties which he who professes them is bound to do to others. Each man may have, over and above, what opinions he pleases.'",
  },
  {
    id: 69,
    philosopher: "Mill",
    type: "Multiple-Choice",
    question: `In defining Utilitarianism, how does Mill argue we can empirically prove that one pleasure is of a "higher quality" and more valuable than another?`,
    choices: [
      "A) By utilizing Bentham's felicific calculus to measure its exact duration and intensity.",
      "B) By observing the decided preference of all or almost all who have experienced both, irrespective of any feeling of moral obligation.",
      "C) By consulting the traditional customs and religious dogmas of the specific society in question.",
      "D) By determining which pleasure results in the greatest immediate financial profit for the individual.",
    ],
    answer: "B",
    explanation:
      "Mill argues that the only way to determine which of two pleasures is superior in quality is 'the decided preference' of 'all or almost all who have experience of both,' irrespective of any feeling of moral obligation to prefer it.",
  },
  {
    id: 70,
    philosopher: "Mill",
    type: "True/False",
    question: `Mill argues that the standard of Utilitarianism is the agent's *own* greatest happiness; therefore, cultivating a noble character is actually contrary to Utilitarianism unless that nobleness directly increases the agent's own personal wealth or physical pleasure.`,
    choices: ["True", "False"],
    answer: "False",
    explanation:
      "Mill explicitly rejects this, writing that the utilitarian standard 'is not the agent's own greatest happiness, but the greatest amount of happiness altogether.' He states that the world is immensely a gainer by noble character, even if the agent sacrifices their own happiness.",
  },
  {
    id: 71,
    philosopher: "Mill",
    type: "Matching",
    question: `Match the philosopher to their specific conceptualization of Utilitarianism/Pleasure based on the provided texts:\n\n1. Jeremy Bentham\n2. John Stuart Mill\n\nA) Argued that utility is strictly quantifiable, evaluating pleasure using the "felicific calculus" based on variables like intensity and duration.\nB) Rejected strict quantification, introducing the concept that pleasures drastically differ in *quality*, placing intellectual pursuits above sensual ones.\nC) Rejected Utilitarianism entirely, advocating instead for the Divine Right of Kings.`,
    choices: null,
    answer: "1-A, 2-B",
    explanation:
      "Jeremy Bentham founded utilitarianism on a strictly quantifiable basis using the 'felicific calculus.' John Stuart Mill built upon this but modified it by asserting that pleasures also differ fundamentally in quality (e.g., intellectual vs. physical).",
  },
  {
    id: 72,
    philosopher: "Mill",
    type: "Multiple-Response",
    question: `According to Mill's defense of free speech, what are the specific negative consequences of suppressing an opinion that is *partly true* and *partly false*?`,
    choices: [
      "A) We lose the opportunity to hear the prevailing opinion, which rarely accounts for the complete truth on its own.",
      "B) We cause the government to immediately lose its legitimate authority and dissolve.",
      "C) We prevent the collision of adverse opinions, which is the only way the remainder of the truth has any chance of being supplied.",
      "D) We force society into a state of violent physical rebellion.",
      "E) We automatically prove the infallibility of the state.",
    ],
    answer: "A, C",
    explanation:
      "Mill argues that a prevailing opinion 'rarely accounts for the complete truth' on its own. Therefore, if an opposing opinion is partly true, suppressing it is wrong because 'it is only by the collision of adverse opinions that the remainder of the truth has any chance of being supplied.'",
  },
  {
    id: 73,
    philosopher: "Mill",
    type: "Fill-in-the-Blank",
    question: `In *On Liberty*, Mill famously asserts the Harm Principle, stating: "the only purpose for which power can be rightfully exercised over any member of a civilized community, against his will, is to prevent ________ to others."`,
    choices: null,
    answer: "Harm",
    explanation:
      "The core of Mill's Harm Principle states that power can only be rightfully exercised over a member of a civilized community against his will 'to prevent harm to others.' His own good, physical or moral, is not a sufficient warrant.",
  },
  {
    id: 74,
    philosopher: "Mill",
    type: "Multiple-Choice",
    question: `In his *Principles of Political Economy*, how does Mill fundamentally distinguish "productive labor" from "unproductive labor"?`,
    choices: [
      "A) Productive labor produces intellectual enlightenment, while unproductive labor produces physical goods.",
      "B) Productive labor is capable of producing material wealth directly and indirectly, while unproductive labor does not produce material products.",
      "C) Productive labor is solely agricultural work on land, while unproductive labor is industrial factory work.",
      "D) Productive labor is performed by the sovereign, while unproductive labor is performed by the citizens.",
    ],
    answer: "B",
    explanation:
      "In his Principles of Political Economy, Mill defines productive labor as labor that is capable of 'producing materials directly and indirectly' (material wealth), whereas unproductive labor does not produce material products.",
  },
  {
    id: 75,
    philosopher: "Mill",
    type: "Multiple-Choice",
    question: `According to Mill, what captures the "ideal perfection of utilitarian morality"?`,
    choices: [
      "A) The pursuit of maximum capital accumulation in a completely unregulated free market.",
      "B) The total isolation of oneself from society to attain pure intellectual bliss.",
      `C) The golden rule of Jesus of Nazareth: "To do as you would be done by," and "to love your neighbor as yourself."`,
      "D) The daily calculation of every individual action using the felicific calculus.",
    ],
    answer: "C",
    explanation:
      "Mill directly links his philosophy to Christian ethics, stating: 'In the golden rule of Jesus of Nazareth, we read the complete spirit of the ethics of utility. To do as you would be done by, and to love your neighbor as yourself, constitute the ideal perfection of utilitarian morality.'",
  },

  // ─── SECTION 4: Questions 76–100 ─────────────────────────────────
  {
    id: 76,
    philosopher: "Hobbes",
    type: "Fill-in-the-Blank",
    question: `According to Hobbes's epistemology and moral philosophy, in the state of nature, there are no objective, universal moral facts. Instead, the words "good" and "evil" are simply names that signify an individual's personal ________ and ________.`,
    choices: null,
    answer: "Appetites and Aversions",
    explanation:
      "Hobbes asserts that 'good, and evil, are names that signify our appetites, and aversions.' In the state of nature, there is no common rule of good and evil taken from the nature of the objects themselves; it is entirely subjective to the individual's desires.",
  },
  {
    id: 77,
    philosopher: "Hobbes",
    type: "True/False",
    question: `Hobbes argues that "liberty" and "necessity" are consistent. Therefore, while a man's actions in a commonwealth may proceed from his own voluntary free will (liberty), those actions simultaneously proceed from necessity because every act of man's will is the result of a continuous chain of causes originating from God.`,
    choices: ["True", "False"],
    answer: "True",
    explanation:
      "Hobbes explicitly states: 'Liberty, and necessity are consistent... because every act of man's will, and every desire, and inclination proceedeth from some cause, and that from another cause, in a continual chain, whose first link is in the hand of God the first of all causes, proceed from necessity.'",
  },
  {
    id: 78,
    philosopher: "Hobbes",
    type: "Multiple-Choice",
    question: `Why does Hobbes reject the traditional Aristotelian classification of governments, which categorizes "tyranny" and "oligarchy" as distinct, perverted forms of rule?`,
    choices: [
      "A) Because Aristotle failed to recognize that a democracy can also become a tyranny of the majority.",
      "B) Because Hobbes believed that any government not directly anointed by the Pope is inherently a tyranny.",
      `C) Because "tyranny" and "oligarchy" do not represent actual structural differences in government, but are merely subjective, emotive labels used by citizens who dislike their monarch or aristocratic assembly.`,
      "D) Because Hobbes argued that a true Leviathan *must* be a tyranny in order to successfully terrify the populace into obedience.",
    ],
    answer: "C",
    explanation:
      "Hobbes views forms of government strictly numerically (one, few, all). He states that those who are discontented under a monarchy call it tyranny, and those displeased with aristocracy call it oligarchy. They are not different forms of government, just subjective, emotive labels based on whether the citizen likes or dislikes the ruler.",
  },
  {
    id: 79,
    philosopher: "Hobbes",
    type: "Matching",
    question: `Match the specific Hobbesian psychological or linguistic concept to its correct definition based on the texts:\n\n1. Felicity\n2. Prudence\n3. Religion\n\nA) Experience that equal time equally bestows on all men in those things they equally apply themselves unto.\nB) A continual progress of the desire from one object to another, where attaining the former is but the way to the latter.\nC) The fear of things invisible, feigned by the mind due to an ignorance of natural causes.`,
    choices: null,
    answer: "1-B, 2-A, 3-C",
    explanation:
      "Hobbes defines Felicity as a 'continual progress of the desire, from one object to another.' He defines Prudence as 'but experience; which equal time, equally bestows on all men.' He defines Religion as the 'fear of things invisible,' feigned by the mind from ignorance.",
  },
  {
    id: 80,
    philosopher: "Hobbes",
    type: "Multiple-Response",
    question: `While the Hobbesian social contract requires the mutual transferring of natural rights to the sovereign, Hobbes insists there are certain rights a man can *never* be understood to have abandoned or transferred, rendering any covenant to do so void. Which of the following are included in these inalienable protections?`,
    choices: [
      "A) The right to resist those that assault him by force to take away his life.",
      "B) The right to refuse to pay civil taxes if they cause economic hardship.",
      "C) The right to resist wounds, chains, and imprisonment.",
      "D) The right to maintain private ownership of land independent of the sovereign's will.",
      "E) The right to practice a private, unauthorized religion in public.",
    ],
    answer: "A, C",
    explanation:
      "Hobbes explicitly limits what can be contracted away: 'a man cannot lay down the right of resisting them, that assault him by force, to take away his life... The same may be said of wounds, and chains, and imprisonment.'",
  },
  {
    id: 81,
    philosopher: "Hobbes",
    type: "Multiple-Choice",
    question: `According to Hobbes, what is the "final cause, end, or design" of men—who naturally love liberty and dominion over others—in choosing to introduce the restraint of a commonwealth upon themselves?`,
    choices: [
      "A) The desire to fulfill the divine mandate of establishing God's kingdom on earth.",
      "B) The foresight of their own preservation and of a more contented life thereby.",
      "C) The innate human inclination to seek out complex political debate and philosophical discourse.",
      "D) The evolutionary biological drive to protect one's genetic offspring at the expense of one's own life.",
    ],
    answer: "B",
    explanation:
      "Hobbes states that the final cause or design of men in introducing the restraint of a commonwealth 'is the foresight of their own preservation, and of a more contented life thereby; that is to say, of getting themselves out from that miserable condition of war.'",
  },
  {
    id: 82,
    philosopher: "Locke",
    type: "Fill-in-the-Blank",
    question: `When discussing the primary reason men unite into commonwealths, Locke frequently uses the general, overarching term "property." He explicitly defines this term as collectively referring to a man's life, liberty, and ________.`,
    choices: null,
    answer: "Estates",
    explanation:
      "Locke frequently consolidates a man's natural rights—'his life, liberty, and estates'—under the general, overarching name of 'property.'",
  },
  {
    id: 83,
    philosopher: "Locke",
    type: "True/False",
    question: `When Locke asserts that "all men by nature are equal," he means that all humans are identical in age, virtue, merit, and intellectual capacity, thereby making all men fit for identical roles in the political commonwealth.`,
    choices: ["True", "False"],
    answer: "False",
    explanation:
      "Locke clarifies that 'all men by nature are equal' does NOT mean absolute equality in all things. 'Age or virtue may give men a just precedency; excellency of parts and merit may place others above the common level.' His equality strictly means the equal right to natural freedom without being subjected to another's will.",
  },
  {
    id: 84,
    philosopher: "Locke",
    type: "Multiple-Choice",
    question: `In his essay concerning toleration, Locke became one of the foremost advocates of freedom of belief. Which of the following is **NOT** one of the specific arguments Locke used to advocate for religious toleration?`,
    choices: [
      "A) Earthly judges and the state cannot dependably evaluate the truth-claims of competing religious standpoints.",
      `B) Enforcing a single "true religion" would never work because human beings cannot be compelled into belief through physical violence.`,
      "C) Coercing religious uniformity leads to far more social disorder than allowing for religious diversity.",
      "D) A unified state religion inevitably drains the commonwealth's financial resources, preventing economic progress and colonial expansion.",
    ],
    answer: "D",
    explanation:
      "Locke's essay on toleration advocated freedom based on three points: (1) Earthly judges cannot evaluate truth-claims, (2) Violence cannot compel belief, and (3) Coercing uniformity causes more disorder than diversity. He did not frame this around military or colonial economics.",
  },
  {
    id: 85,
    philosopher: "Locke",
    type: "Matching",
    question: `Match the Lockean epistemological concept to its correct description:\n\n1. *Tabula Rasa*\n2. Reflection\n3. Empiricism\n\nA) The active participation of the mind in processing experiences, demonstrating that the mind is not merely a passive sponge.\nB) The philosophical school or view that knowledge is based on sense experience and is not inherent or innate to man.\nC) The idea that the human mind begins as a blank or white paper where experience is written.`,
    choices: null,
    answer: "1-C, 2-A, 3-B",
    explanation:
      "Locke's empiricism rejects innate knowledge. He uses the concept of tabula rasa or blank white paper to describe the initial state of the mind. Reflection is the twin source of knowledge alongside sense experience, proving the mind actively processes data rather than just passively acting like a sponge.",
  },
  {
    id: 86,
    philosopher: "Locke",
    type: "Multiple-Response",
    question: `Locke outlines specific scenarios in which a government is dissolved from the *inside* (a breach of the fiduciary trust), devolving power back to the people. Which of the following actions by the legislative or prince trigger this dissolution?`,
    choices: [
      "A) Endeavoring to invade the property of the subject.",
      "B) Attempting to make themselves arbitrary disposers of the lives, liberties, or fortunes of the people.",
      "C) Failing to secure a unanimous vote for everyday civil laws.",
      "D) Transferring the power of making laws to a foreign power or any other hands.",
      "E) Establishing a standing army to defend against foreign conquest.",
    ],
    answer: "A, B, D",
    explanation:
      "Locke states the government is dissolved from within (a breach of trust) when the legislative or prince 'endeavour to invade the property of the subject, and to make themselves... arbitrary disposers of the lives, liberties, or fortunes of the people,' or when they transfer the law-making power to 'any other hands.'",
  },
  {
    id: 87,
    philosopher: "Locke",
    type: "Multiple-Choice",
    question: `How does Locke explain the mechanism of political obligation for succeeding generations (i.e., children who were not present to give original express consent to the social contract)?`,
    choices: [
      "A) They are bound by the permanent, blood-based oaths taken by their ancestors.",
      "B) They are bound through the inheritance and enjoyment of their father's possessions (land), which are permanently annexed to the jurisdiction of the government.",
      "C) The state requires every citizen to sign a physical document upon reaching the age of majority.",
      "D) He admits they are not bound at all, meaning the social contract must be violently renegotiated every fifty years.",
    ],
    answer: "B",
    explanation:
      "Locke solves the problem of succeeding generations through tacit consent tied to property. A father obliges his children to obedience through conditions annexed to his land. 'The son cannot ordinarily enjoy the possessions of his father but under the same terms his father did, by becoming a member of the society.'",
  },
  {
    id: 88,
    philosopher: "Rousseau",
    type: "Fill-in-the-Blank",
    question: `Rousseau argues that man in the pure, pre-social state of nature is driven by two primary instincts: the desire for self-preservation (protection of self-interests) and ________ for other men.`,
    choices: null,
    answer: "Compassion (or Pity)",
    explanation:
      "Rousseau argues that pre-social man is driven by two instincts: self-preservation (protection of self-interests) and compassion/pity for other men, which prevents him from being inherently malicious.",
  },
  {
    id: 89,
    philosopher: "Rousseau",
    type: "True/False",
    question: `According to Rousseau, humans in the pure, primitive state of nature possess an innate, highly developed moral conscience and rationality that allows them to clearly distinguish right from wrong, making them inherently "good" in a strict moral sense.`,
    choices: ["True", "False"],
    answer: "False",
    explanation:
      "Rousseau explicitly states that man in the state of nature is amoral, not morally good. 'Man has no moral or religious standards while he is still in the state of nature simply because Rousseau believed that man by nature does not possess reason... man in the state of nature is good but he is amoral.'",
  },
  {
    id: 90,
    philosopher: "Rousseau",
    type: "Multiple-Choice",
    question: `How does Rousseau correlate the optimal form of government with the physical and demographic size of the State?`,
    choices: [
      "A) He argues that a single, universal form of democracy is perfect for all states, regardless of size.",
      "B) He suggests that democracy is fit only for very small societies, aristocracy for middle-sized states, and monarchy for large states.",
      "C) He claims that large states require a direct, participatory democracy to prevent the alienation of the masses.",
      "D) He insists that small states must be ruled by absolute monarchs because they are highly vulnerable to foreign invasion.",
    ],
    answer: "B",
    explanation:
      "Rousseau correlated government form with state size: democracy can exist only in very small societies; aristocracy is perfect for middle-sized states; and monarchy is fit for large states. (Rousseau himself preferred an elective aristocracy.)",
  },
  {
    id: 91,
    philosopher: "Rousseau",
    type: "Multiple-Response",
    question: `In *The Social Contract*, Rousseau introduces the "Legislator" as an extraordinary figure necessary to establish the foundation of the state. Which of the following does Rousseau explicitly identify as tasks the Legislator must attempt?`,
    choices: [
      "A) To change human nature by transforming each solitary individual into part of a greater whole.",
      "B) To substitute a partial and moral existence for the physical and independent existence nature conferred on man.",
      "C) To alter man's constitution for the purpose of strengthening it.",
      "D) To physically conquer neighboring territories to secure resources for the new state.",
      "E) To permanently rule as an absolute dictator once the laws are written.",
    ],
    answer: "A, B, C",
    explanation:
      "Rousseau states the Legislator must feel capable of 'changing human nature, of transforming each individual... into part of a greater whole,' of 'altering man's constitution for the purpose of strengthening it,' and 'substituting a partial and moral existence for the physical and independent existence.'",
  },
  {
    id: 92,
    philosopher: "Rousseau",
    type: "Matching",
    question: `Match Rousseau's classification of inequality to its correct origin or characteristic:\n\n1. Natural or Physical Inequality\n2. Moral or Political Inequality\n\nA) Depends on a kind of convention, established by the consent of men, consisting of privileges such as wealth, honor, and power.\nB) Established by nature, arising from differences in age, health, bodily strength, and qualities of the mind or soul.`,
    choices: null,
    answer: "1-B, 2-A",
    explanation:
      "Rousseau distinguishes Natural/Physical inequality (established by nature: age, health, strength) from Moral/Political inequality (established by convention and the consent of men: privileges like wealth, honor, and power).",
  },
  {
    id: 93,
    philosopher: "Rousseau",
    type: "Multiple-Choice",
    question: `According to Rousseau, why is it theoretically impossible for the legislative power (the Sovereign body) to nominate a specific royal family or confer privileges on a specific named individual?`,
    choices: [
      "A) Because the Sovereign lacks the military force to enforce such a decree.",
      "B) Because the object of laws is always *general*, considering subjects en masse and actions in the abstract, meaning no legislative function can have a *particular* object.",
      "C) Because nominating a king requires the approval of the neighboring nation-states.",
      "D) Because the Legislator has permanently banned the institution of monarchy in the foundational constitution.",
    ],
    answer: "B",
    explanation:
      "Rousseau asserts that 'the object of laws is always general... law considers subjects en masse and actions in the abstract, and never a particular person or action.' Therefore, it can set up classes or royal succession rules, but 'it cannot nominate a royal family' or a specific king, because that is a particular object.",
  },
  {
    id: 94,
    philosopher: "Mill",
    type: "Fill-in-the-Blank",
    question: `In establishing the boundaries of human liberty, Mill makes a crucial distinction regarding human conduct. He argues that society has no right to interfere with "self-regarding" actions, but individuals are amenable to social control and legal punishment for "________-regarding" actions.`,
    choices: null,
    answer: "Other",
    explanation:
      "Mill differentiates human conduct into 'self-regarding' actions (over which the individual is absolute sovereign) and 'other-regarding' actions (where conduct concerns or harms others, making the individual amenable to society and legal punishment).",
  },
  {
    id: 95,
    philosopher: "Mill",
    type: "True/False",
    question: `In defending Utilitarianism, Mill entirely rejects the concept of self-sacrifice, arguing that a person giving up their own individual happiness is inherently irrational and useless under all circumstances.`,
    choices: ["True", "False"],
    answer: "False",
    explanation:
      "Mill acknowledges that in the imperfect state of the world, 'the readiness to make such a sacrifice is the highest virtue which can be found in man,' provided that the sacrifice contributes to the greatest amount of happiness for others. He only considers sacrifice absurd if it does not increase the general sum of happiness.",
  },
  {
    id: 96,
    philosopher: "Mill",
    type: "Multiple-Choice",
    question: `In his *Principles of Political Economy*, how does Mill approach the concept of *laissez-faire* and government intervention?`,
    choices: [
      "A) He advocates for absolute, unrestricted *laissez-faire* capitalism with zero state intervention under any circumstance.",
      "B) He argues for total state ownership of all natural resources and the abolition of the free market.",
      `C) He generally supports free markets but argues that government interference is justified by the principle of "general expediency" in areas like education, public goods, and child labor.`,
      "D) He believes government should only intervene to dictate the prices of luxury goods consumed by the aristocracy.",
    ],
    answer: "C",
    explanation:
      "In his economic thought, Mill bridges classical and neoclassical economics. While he supports the general rule of laissez-faire, he limits it by the principle of 'general expediency,' acknowledging that government intervention is necessary and justified in cases like education, child labor, and the provision of public goods.",
  },
  {
    id: 97,
    philosopher: "Mill",
    type: "Matching",
    question: `Match Mill's major work to its primary subject matter or central thesis based on the provided texts:\n\n1. *On Liberty*\n2. *Principles of Political Economy*\n3. *Considerations on Representative Government*\n\nA) Explores the concepts of production, distribution, exchange, and the limits of *laissez-faire* vs. government intervention.\nB) Argues that the merits of a state are judged by its mental advancement, concluding that a system vesting ultimate controlling power in the aggregate community is the ideal form.\nC) Addresses the tension between freedom and authority, outlining the dangers of mass society and the tyranny of the majority.`,
    choices: null,
    answer: "1-C, 2-A, 3-B",
    explanation:
      "On Liberty addresses the struggle between liberty and authority/tyranny of the majority. Principles of Political Economy addresses production, distribution, and laissez-faire. Considerations on Representative Government evaluates the merits of state systems and champions representative government.",
  },
  {
    id: 98,
    philosopher: "Mill",
    type: "Multiple-Response",
    question: `In his vigorous defense of freedom of speech, Mill identifies specific hypothetical scenarios to prove that suppressing an opinion is *always* wrong. Which of the following are the exact scenarios Mill utilizes in his argument?`,
    choices: [
      "A) The suppressed opinion is completely true, meaning society loses the opportunity to exchange error for truth.",
      "B) The suppressed opinion is partly true and partly false, meaning its collision with prevailing thought is needed to supply the remainder of the truth.",
      "C) The suppressed opinion is completely false, but its expression prevents the true opinion from becoming a dead, un-understood dogma.",
      "D) The suppressed opinion is economically profitable to the state, regardless of its truth value.",
      "E) The suppressed opinion advocates for the immediate, violent overthrow of the utilitarian framework.",
    ],
    answer: "A, B, C",
    explanation:
      "Mill categorizes three reasons why suppressing speech is wrong: (1) The opinion may be true (losing the truth); (2) It may be partly true (needed to collide with prevailing opinion to find the whole truth); (3) It may be entirely false (but its collision with truth keeps the truth from becoming a dead dogma).",
  },
  {
    id: 99,
    philosopher: "Mill",
    type: "Multiple-Choice",
    question: `As a "practical utilitarian" who put his philosophy into political action, what highly notable proposal did John Stuart Mill introduce while serving as a Member of Parliament in 1867?`,
    choices: [
      "A) The total abolition of the British monarchy.",
      "B) An amendment to secure the legal right to vote for women.",
      "C) The immediate military colonization of China.",
      "D) The criminalization of the consumption of alcohol.",
    ],
    answer: "B",
    explanation:
      "As a Member of Parliament, Mill proposed many practical liberal reforms, most notably introducing an amendment to the 1867 Reform Act to secure the legal right to vote for women.",
  },
  {
    id: 100,
    philosopher: "Mill",
    type: "Fill-in-the-Blank",
    question: `Mill defined good government as that which is most conducive to "________," a term he carefully conceptualized as involving not just moving forward and improving, but also the preservation of existing order and the prevention of falling back.`,
    choices: null,
    answer: "Progress",
    explanation:
      "Mill defined good government as that which is most conducive to 'progress.' He expanded this term to include not just 'moving onward' or improvement, but also 'the prevention of falling back' and the preservation of order and existing goods.",
  },
];

export const philosopherColors = {
  Hobbes: { bg: "#1a1a2e", accent: "#ef233c" },
  Locke: { bg: "#1a2e1a", accent: "#4ecdc4" },
  Rousseau: { bg: "#2e1a2e", accent: "#c77dff" },
  Mill: { bg: "#2e2a1a", accent: "#f4a261" },
};
