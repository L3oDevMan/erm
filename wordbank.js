// wordbank.js: 200 common SAT Words in Context words, 3 original questions each, for Word Defense (games.html).
// answer is the index (0-3) of the right choice. Words are roughly in order of how often the SAT uses them.
window.WORD_BANK = [
  { word: "undermine", pos: "verb", def: "to weaken or damage something, often gradually or from beneath", questions: [
    { s: "Years of budget cuts gradually ______ the museum's ability to preserve its fragile textile collection.", choices: ["undermined", "corroborated", "bolstered", "emulated"], answer: 0, why: "Budget cuts slowly weakened the museum's ability, which is what undermined means." },
    { s: "Critics argued that the senator's inconsistent statements ______ her credibility on environmental policy.", choices: ["vindicated", "validated", "undermined", "augmented"], answer: 2, why: "Inconsistency damages credibility; it does not strengthen or clear it." },
    { s: "The discovery of older pottery fragments at the site threatened to ______ the archaeologist's tidy timeline of settlement.", choices: ["endorse", "undermine", "substantiate", "reinforce"], answer: 1, why: "Evidence that contradicts a timeline threatens to weaken it." }
  ]},
  { word: "ambivalent", pos: "adjective", def: "having mixed or contradictory feelings about something", questions: [
    { s: "Although the novelist praised the city's energy, she remained ______ about living there, calling it alternately thrilling and exhausting.", choices: ["complacent", "candid", "indifferent", "ambivalent"], answer: 3, why: "Calling a place both thrilling and exhausting shows mixed feelings." },
    { s: "Survey respondents were ______ about the proposed dam: most valued the cheaper electricity but feared losing farmland.", choices: ["resilient", "dismissive", "meticulous", "ambivalent"], answer: 3, why: "Valuing benefits while fearing costs is a mixed, conflicted attitude." },
    { s: "The composer's letters reveal his ______ attitude toward fame, which he both craved and resented.", choices: ["lucid", "impartial", "ambivalent", "explicit"], answer: 2, why: "Both craving and resenting fame means his feelings were divided." }
  ]},
  { word: "corroborate", pos: "verb", def: "to confirm or support with additional evidence", questions: [
    { s: "Satellite images ______ the farmers' reports, showing that the lake had indeed shrunk by nearly half in a decade.", choices: ["exaggerated", "corroborated", "refuted", "disseminated"], answer: 1, why: "The images showed the reports were indeed true, so they confirmed them." },
    { s: "Because no other witness could ______ his account, the historian treated the soldier's diary as a single, unverified source.", choices: ["corroborate", "allude", "embellish", "discern"], answer: 0, why: "An unverified source is one that no one else has confirmed." },
    { s: "A second laboratory using different equipment ______ the original findings, strengthening confidence in the drug's effectiveness.", choices: ["corroborated", "supplanted", "disregarded", "undermined"], answer: 0, why: "Independent confirmation is what strengthens confidence in results." }
  ]},
  { word: "novel", pos: "adjective", def: "new and original; unlike anything seen before", questions: [
    { s: "The engineers' ______ method for purifying water relied on graphene sheets, a material no one had tried for this purpose.", choices: ["conventional", "novel", "redundant", "obsolete"], answer: 1, why: "A material no one had tried before makes the method new." },
    { s: "Reviewers praised the poet's ______ use of scientific vocabulary, which gave familiar themes of loss an unexpected freshness.", choices: ["trivial", "tentative", "novel", "conventional"], answer: 2, why: "Unexpected freshness signals an original, new approach." },
    { s: "Because the virus was ______, doctors had no existing treatments specifically designed to combat it.", choices: ["negligible", "dormant", "prevalent", "novel"], answer: 3, why: "No treatments existed because the virus was new to medicine." }
  ]},
  { word: "arbitrary", pos: "adjective", def: "based on chance or personal whim rather than reason or a system", questions: [
    { s: "Students complained that the grading seemed ______, since nearly identical essays received very different scores.", choices: ["comprehensive", "arbitrary", "impartial", "rigorous"], answer: 1, why: "Different scores for identical work suggest no consistent reasoning." },
    { s: "The border between the two colonies was ______, drawn along a line of longitude with no regard for rivers, mountains, or existing communities.", choices: ["intricate", "inevitable", "arbitrary", "definitive"], answer: 2, why: "A line drawn without regard to geography or people was not based on reason." },
    { s: "The researchers stressed that the cutoff of fifty participants was not ______ but was calculated to give the study enough statistical power.", choices: ["arbitrary", "meticulous", "empirical", "deliberate"], answer: 0, why: "The contrast with 'calculated' requires a word meaning randomly chosen." }
  ]},
  { word: "mitigate", pos: "verb", def: "to make something less severe, harmful, or painful", questions: [
    { s: "Planting mangroves along the coastline can ______ the damage caused by storm surges.", choices: ["replicate", "perpetuate", "exacerbate", "mitigate"], answer: 3, why: "Mangroves absorb wave energy, reducing damage." },
    { s: "The judge noted that the defendant's cooperation with investigators ______ but did not excuse his role in the fraud.", choices: ["exacerbated", "vindicated", "mitigated", "corroborated"], answer: 2, why: "Cooperation lessened his guilt without erasing it." },
    { s: "To ______ the effects of the drought, the city offered rebates for replacing lawns with native plants.", choices: ["disseminate", "mitigate", "emulate", "exacerbate"], answer: 1, why: "Saving water lessens the drought's effects." }
  ]},
  { word: "substantiate", pos: "verb", def: "to provide evidence that proves something is true", questions: [
    { s: "The journalist refused to publish the allegation until she could ______ it with documents or on-record sources.", choices: ["substantiate", "embellish", "retract", "disregard"], answer: 0, why: "Documents and sources are evidence that support a claim." },
    { s: "Although the theory was intriguing, its author offered little data to ______ it.", choices: ["refute", "undermine", "dispel", "substantiate"], answer: 3, why: "Data is offered to support a theory; little data means weak support." },
    { s: "Later excavations ______ the legend of a thriving port city, uncovering docks and warehouses beneath the silt.", choices: ["substantiated", "dispelled", "refuted", "perpetuated"], answer: 0, why: "Finding real docks provided proof that the legend was true." }
  ]},
  { word: "tenuous", pos: "adjective", def: "very weak or slight; easily broken", questions: [
    { s: "The link between the two events was ______ at best, resting on a single ambiguous letter.", choices: ["robust", "tenuous", "explicit", "definitive"], answer: 1, why: "A connection based on one unclear letter is weak." },
    { s: "After losing two key allies, the prime minister's hold on power grew increasingly ______.", choices: ["formidable", "pervasive", "robust", "tenuous"], answer: 3, why: "Losing allies weakens a leader's grip on power." },
    { s: "The species survives in only three isolated valleys, so its foothold on the island remains ______.", choices: ["integral", "ubiquitous", "tenuous", "prominent"], answer: 2, why: "Surviving in only three spots is a fragile, weak foothold." }
  ]},
  { word: "bolster", pos: "verb", def: "to support or strengthen", questions: [
    { s: "To ______ her argument, the economist cited wage data from twelve countries.", choices: ["bolster", "undermine", "concede", "mitigate"], answer: 0, why: "Citing data is done to strengthen an argument." },
    { s: "The coach hoped an early victory would ______ the young team's confidence.", choices: ["undermine", "deplete", "bolster", "hinder"], answer: 2, why: "A win is expected to strengthen confidence." },
    { s: "Engineers added steel beams to ______ the aging bridge before heavy trucks were allowed across.", choices: ["deplete", "dismantle", "supplant", "bolster"], answer: 3, why: "Extra beams physically reinforce a structure." }
  ]},
  { word: "refute", pos: "verb", def: "to prove that a claim or argument is wrong", questions: [
    { s: "In a detailed rebuttal, the physicist ______ each of her rival's claims, showing that his instruments had been miscalibrated.", choices: ["endorsed", "refuted", "reiterated", "corroborated"], answer: 1, why: "Showing an error in the instruments proves the claims wrong." },
    { s: "The new fossil ______ the claim that feathers evolved only in birds, since it belonged to a ground-dwelling dinosaur.", choices: ["refuted", "substantiated", "bolstered", "corroborated"], answer: 0, why: "A feathered non-bird disproves the claim that only birds had feathers." },
    { s: "The historian ______ the popular myth that medieval scholars believed the earth was flat, citing many texts describing it as round.", choices: ["corroborated", "endorsed", "perpetuated", "refuted"], answer: 3, why: "Texts describing a round earth disprove the myth." }
  ]},
  { word: "ambiguous", pos: "adjective", def: "open to more than one interpretation; unclear", questions: [
    { s: "The treaty's wording was so ______ that both nations claimed it supported their territorial demands.", choices: ["lucid", "ambiguous", "definitive", "explicit"], answer: 1, why: "If both sides can read it their way, the wording allows multiple meanings." },
    { s: "Because the test results were ______, the doctor ordered a second scan to determine whether the shadow was a tumor.", choices: ["conclusive", "explicit", "ambiguous", "definitive"], answer: 2, why: "A second scan is needed only when the first result is unclear." },
    { s: "The story's ending is deliberately ______: readers cannot tell whether the narrator has woken up or is still dreaming.", choices: ["ambiguous", "redundant", "explicit", "conventional"], answer: 0, why: "An ending that supports two readings is ambiguous." }
  ]},
  { word: "advocate", pos: "verb", def: "to publicly support or argue for a cause or policy", questions: [
    { s: "Throughout her career, the physician ______ public investment in clean water as the best way to reduce childhood disease.", choices: ["lamented", "advocated", "undermined", "dismissed"], answer: 1, why: "She promoted clean water as the best solution, so she argued for it." },
    { s: "The committee ______ a gradual approach, arguing that sudden changes to the tax code would confuse small businesses.", choices: ["dismissed", "lamented", "refuted", "advocated"], answer: 3, why: "Arguing against sudden change means supporting the gradual approach." },
    { s: "Unlike earlier reformers who ______ violent revolution, the group insisted on peaceful petition and debate.", choices: ["dismissed", "condemned", "advocated", "lamented"], answer: 2, why: "'Unlike' sets up a contrast with peaceful methods, so earlier reformers supported violence." }
  ]},
  { word: "skeptical", pos: "adjective", def: "doubtful; not easily convinced", questions: [
    { s: "Many astronomers remained ______ of the announcement, noting that the signal had been detected by only one telescope.", choices: ["enamored", "appreciative", "convinced", "skeptical"], answer: 3, why: "Pointing out a weakness in the evidence shows doubt." },
    { s: "Initially ______ about online learning, the professor became a convert after seeing her students' improved test scores.", choices: ["complacent", "skeptical", "enthusiastic", "candid"], answer: 1, why: "Becoming a convert implies she started out doubtful." },
    { s: "Voters grew ______ of the mayor's promises after three years of delayed construction.", choices: ["skeptical", "tolerant", "appreciative", "enamored"], answer: 0, why: "Repeated delays make people doubt future promises." }
  ]},
  { word: "contend", pos: "verb", def: "to argue or claim; also, to struggle or deal with a difficulty", questions: [
    { s: "Some linguists ______ that the language arose from a blend of two older tongues, citing grammatical features shared with both.", choices: ["regret", "deny", "contend", "lament"], answer: 2, why: "Citing evidence for a blend means they argue that claim." },
    { s: "Early settlers in the valley had to ______ with harsh winters, poor soil, and frequent flooding.", choices: ["comply", "dispense", "contend", "concur"], answer: 2, why: "To contend with hardships is to struggle against them." },
    { s: "The critic ______ that the novel's hero is not admirable at all, pointing to his repeated betrayals.", choices: ["denies", "forgets", "doubts", "contends"], answer: 3, why: "Pointing to betrayals as evidence supports her claim, so she argues it." }
  ]},
  { word: "qualify", pos: "verb", def: "to limit or add conditions to a statement; also, to meet the requirements for something", questions: [
    { s: "The scientist later ______ her claim, noting that the drug worked only in patients under fifty.", choices: ["qualified", "corroborated", "reiterated", "exaggerated"], answer: 0, why: "Adding the age limit restricts the original claim." },
    { s: "To ______ for the scholarship, applicants must maintain a 3.5 grade point average.", choices: ["advocate", "qualify", "account", "compensate"], answer: 1, why: "Meeting a GPA requirement makes an applicant eligible." },
    { s: "Careful writers ______ broad generalizations with words like 'often' and 'usually' to avoid overstating their case.", choices: ["qualify", "embellish", "exaggerate", "reinforce"], answer: 0, why: "Words like 'often' soften and limit a general claim." }
  ]},
  { word: "assert", pos: "verb", def: "to state confidently and forcefully", questions: [
    { s: "The defendant firmly ______ his innocence throughout the trial.", choices: ["conceded", "questioned", "asserted", "retracted"], answer: 2, why: "'Firmly' signals a confident declaration." },
    { s: "Few historians now ______ that the empire fell from a single cause; most point to a combination of factors.", choices: ["deny", "lament", "doubt", "assert"], answer: 3, why: "Most cite many causes, so few still claim a single cause." },
    { s: "As the new nation's leaders sought to ______ their independence, they adopted a flag and minted their own coins.", choices: ["disguise", "assert", "concede", "relinquish"], answer: 1, why: "A flag and coins are ways of declaring independence forcefully." }
  ]},
  { word: "concede", pos: "verb", def: "to admit, often reluctantly, that something is true", questions: [
    { s: "Although she ______ that the sample size was small, the researcher maintained that the results were meaningful.", choices: ["disputed", "refuted", "conceded", "denied"], answer: 2, why: "'Although' signals she admitted a weakness before defending her work." },
    { s: "After the recount, the candidate ______ defeat and congratulated her opponent.", choices: ["conceded", "asserted", "disputed", "denied"], answer: 0, why: "Congratulating the winner means she admitted she lost." },
    { s: "Even the plan's fiercest critics ______ that it would lower costs, though they objected to its effect on workers.", choices: ["dispute", "concede", "deny", "doubt"], answer: 1, why: "'Even' critics grudgingly admit one strength before objecting." }
  ]},
  { word: "discern", pos: "verb", def: "to perceive or recognize something, often with difficulty", questions: [
    { s: "Through the thick fog, the sailors could barely ______ the outline of the lighthouse.", choices: ["obscure", "emulate", "evoke", "discern"], answer: 3, why: "'Barely' seeing an outline means perceiving it with difficulty." },
    { s: "Readers may struggle to ______ any clear moral in the fable, which ends without resolution.", choices: ["endorse", "deter", "discern", "contend"], answer: 2, why: "An unresolved ending makes a moral hard to detect." },
    { s: "Using spectroscopy, astronomers can ______ which elements are present in a distant star's atmosphere.", choices: ["deplete", "fabricate", "conceal", "discern"], answer: 3, why: "Spectroscopy lets scientists detect elements they cannot see directly." }
  ]},
  { word: "emulate", pos: "verb", def: "to imitate someone or something in an effort to equal it", questions: [
    { s: "Young painters in the region sought to ______ the master's bold brushwork, though few matched his skill.", choices: ["disparage", "emulate", "deter", "supplant"], answer: 1, why: "Trying to match his skill means imitating him." },
    { s: "Engineers designed the robot's gripper to ______ the flexible grasp of an octopus tentacle.", choices: ["emulate", "inhibit", "supplant", "undermine"], answer: 0, why: "The gripper is built to copy the tentacle's motion." },
    { s: "Other cities hoped to ______ the program's success by copying its approach to bike lanes.", choices: ["forfeit", "undermine", "disregard", "emulate"], answer: 3, why: "Copying an approach to achieve the same success is emulating." }
  ]},
  { word: "underscore", pos: "verb", def: "to emphasize or draw attention to", questions: [
    { s: "The sudden outbreak ______ the need for faster vaccine development.", choices: ["negated", "underscored", "obscured", "diminished"], answer: 1, why: "An outbreak makes the need more obvious and urgent." },
    { s: "In her conclusion, the author ______ her main point by repeating the striking statistic from her introduction.", choices: ["obscures", "dismisses", "underscores", "undermines"], answer: 2, why: "Repeating a key statistic emphasizes the point." },
    { s: "The flood damage ______ how vulnerable the low-lying neighborhoods had become.", choices: ["underscored", "diminished", "concealed", "mitigated"], answer: 0, why: "Damage made the vulnerability plain, highlighting it." }
  ]},
  { word: "preclude", pos: "verb", def: "to prevent something from happening; to make impossible", questions: [
    { s: "The patient's heart condition ______ her from participating in the clinical trial.", choices: ["encouraged", "facilitated", "precluded", "qualified"], answer: 2, why: "A health risk prevented her participation." },
    { s: "Admitting that the first experiment failed does not ______ the possibility that a revised version will succeed.", choices: ["preclude", "validate", "ensure", "guarantee"], answer: 0, why: "A failure does not rule out future success." },
    { s: "Ancient trade routes were long and dangerous, but these hardships did not ______ the exchange of ideas across continents.", choices: ["enhance", "preclude", "facilitate", "foster"], answer: 1, why: "'But' signals that hardships failed to prevent exchange." }
  ]},
  { word: "exacerbate", pos: "verb", def: "to make a problem or bad situation worse", questions: [
    { s: "Clearing the hillside forests ______ the flooding, since rain ran off bare soil much faster.", choices: ["tempered", "mitigated", "averted", "exacerbated"], answer: 3, why: "Faster runoff made the flooding worse." },
    { s: "Rather than calming the dispute, the manager's sarcastic email only ______ tensions between the two departments.", choices: ["reconciled", "tempered", "exacerbated", "mitigated"], answer: 2, why: "'Rather than calming' signals the email made things worse." },
    { s: "Some doctors worry that overusing antibiotics will ______ the problem of drug-resistant bacteria.", choices: ["mitigate", "exacerbate", "diminish", "resolve"], answer: 1, why: "Overuse breeds resistance, worsening the problem." }
  ]},
  { word: "pragmatic", pos: "adjective", def: "practical; focused on what works rather than on theory or ideals", questions: [
    { s: "Rather than holding out for an ideal treaty, the negotiators were ______, accepting a compromise both sides could live with.", choices: ["pragmatic", "ambivalent", "dogmatic", "idealistic"], answer: 0, why: "Accepting a workable compromise over an ideal is practical." },
    { s: "Her decision to study engineering was ______: she loved poetry but knew technical jobs were plentiful in her town.", choices: ["whimsical", "idealistic", "arbitrary", "pragmatic"], answer: 3, why: "Choosing based on job prospects is a practical decision." },
    { s: "The founders' ______ attitude toward design meant that every feature had to serve a clear practical purpose.", choices: ["whimsical", "ornate", "abstract", "pragmatic"], answer: 3, why: "Requiring every feature to be useful reflects practicality." }
  ]},
  { word: "inherent", pos: "adjective", def: "existing as a natural, permanent part of something", questions: [
    { s: "Some risk is ______ in any surgery, no matter how routine.", choices: ["extraneous", "inherent", "obsolete", "absent"], answer: 1, why: "'No matter how routine' means risk is built into all surgery." },
    { s: "The philosopher argued that humans have ______ dignity that does not depend on their usefulness to society.", choices: ["marginal", "superficial", "inherent", "transient"], answer: 2, why: "Dignity independent of usefulness belongs to people by nature." },
    { s: "Critics noted a contradiction ______ in the law, which promised both total privacy and complete transparency.", choices: ["inherent", "negligible", "obsolete", "extrinsic"], answer: 0, why: "The contradiction is built into the law's own promises." }
  ]},
  { word: "prevalent", pos: "adjective", def: "widespread; common in a particular place or time", questions: [
    { s: "Malaria was once ______ throughout the southern United States, but drainage projects nearly eliminated it.", choices: ["prevalent", "negligible", "dormant", "obscure"], answer: 0, why: "'Nearly eliminated' implies it had been widespread." },
    { s: "The belief in 'bad blood' was so ______ among eighteenth-century physicians that bloodletting remained a standard treatment.", choices: ["obscure", "tentative", "marginal", "prevalent"], answer: 3, why: "A belief that shaped standard practice was widely held." },
    { s: "Smartphones are now ______ even in remote villages, where they have changed how farmers check crop prices.", choices: ["negligible", "prevalent", "rare", "obsolete"], answer: 1, why: "'Even in remote villages' signals that they are widespread." }
  ]},
  { word: "robust", pos: "adjective", def: "strong, sturdy, and able to hold up under pressure or testing", questions: [
    { s: "The findings proved ______: they held up across five countries, three age groups, and two different measurement methods.", choices: ["tenuous", "fragile", "robust", "ambiguous"], answer: 2, why: "Results that survive many different tests are strong and reliable." },
    { s: "Despite the recession, consumer spending remained ______, surprising economists who had predicted a sharp decline.", choices: ["robust", "negligible", "stagnant", "precarious"], answer: 0, why: "'Surprising' those who predicted decline means spending stayed strong." },
    { s: "The new software is ______ enough to keep running even when several servers fail at once.", choices: ["erratic", "obsolete", "fragile", "robust"], answer: 3, why: "Working through multiple failures shows sturdiness." }
  ]},
  { word: "nuanced", pos: "adjective", def: "showing subtle distinctions or shades of meaning; not simplistic", questions: [
    { s: "Rather than labeling the general a hero or a villain, the biography offers a ______ portrait of a deeply flawed leader.", choices: ["superficial", "nuanced", "dismissive", "simplistic"], answer: 1, why: "Avoiding simple labels in favor of complexity is nuanced." },
    { s: "The debate over the policy deserves a more ______ discussion than the slogans both parties have offered.", choices: ["cursory", "partisan", "nuanced", "superficial"], answer: 2, why: "Slogans are simplistic; the alternative is subtle, careful discussion." },
    { s: "Her ______ reading of the poem traces how a single word shifts in meaning from the first stanza to the last.", choices: ["cursory", "crude", "nuanced", "arbitrary"], answer: 2, why: "Tracing subtle shifts in meaning is a nuanced interpretation." }
  ]},
  { word: "dismissive", pos: "adjective", def: "showing that something is unworthy of consideration", questions: [
    { s: "The established scientists were initially ______ of her theory, calling it a fringe idea unworthy of serious study.", choices: ["skeptical", "appreciative", "ambivalent", "dismissive"], answer: 3, why: "Calling an idea unworthy of study is dismissive, beyond mere doubt." },
    { s: "With a ______ wave of his hand, the critic brushed aside the question about his earlier, harsher review.", choices: ["tentative", "dismissive", "reverent", "candid"], answer: 1, why: "Brushing aside a question is a gesture of dismissal." },
    { s: "Some readers find the essay's tone ______ toward rural life, as if farming communities had nothing worth learning from.", choices: ["dismissive", "ambivalent", "nostalgic", "reverent"], answer: 0, why: "Treating communities as having nothing of value is dismissive." }
  ]},
  { word: "compelling", pos: "adjective", def: "convincing; powerfully attention-grabbing", questions: [
    { s: "The prosecutor presented ______ evidence, including fingerprints and video footage, and the jury quickly reached a verdict.", choices: ["ambiguous", "tenuous", "compelling", "dubious"], answer: 2, why: "Strong evidence leading to a quick verdict is convincing." },
    { s: "Although the film's plot is predictable, its lead performance is so ______ that audiences cannot look away.", choices: ["superficial", "tedious", "mundane", "compelling"], answer: 3, why: "'Cannot look away' describes something that grips attention." },
    { s: "The study offers ______ reasons to rethink how cities handle stormwater, backed by a decade of measurements.", choices: ["compelling", "tenuous", "trivial", "arbitrary"], answer: 0, why: "Reasons backed by a decade of data are persuasive." }
  ]},
  { word: "plausible", pos: "adjective", def: "seeming reasonable or likely to be true", questions: [
    { s: "The detective found the alibi ______ at first, but a parking receipt later placed the suspect across town.", choices: ["implausible", "plausible", "incoherent", "absurd"], answer: 1, why: "'At first' and 'but' show the alibi initially seemed believable." },
    { s: "Researchers considered several ______ explanations for the bird decline, including pesticides, habitat loss, and disease.", choices: ["arbitrary", "irrelevant", "plausible", "frivolous"], answer: 2, why: "Explanations worth considering are reasonable ones." },
    { s: "It is ______ that the two artists met in Paris, since both lived there in 1910, but no record of a meeting survives.", choices: ["indisputable", "plausible", "definitive", "certain"], answer: 1, why: "Without a record, the meeting is believable but unproven." }
  ]},
  { word: "conventional", pos: "adjective", def: "following accepted customs or standard practices", questions: [
    { s: "Unlike ______ batteries, which use liquid electrolytes, the new design uses a solid ceramic layer.", choices: ["experimental", "novel", "innovative", "conventional"], answer: 3, why: "'Unlike' contrasts the new design with standard batteries." },
    { s: "The playwright rejected ______ three-act structure, telling her story in dozens of brief, unordered scenes.", choices: ["conventional", "idiosyncratic", "novel", "innovative"], answer: 0, why: "Rejecting a standard form for an unusual one implies the form was conventional." },
    { s: "Although the treatment is less ______ than surgery, many patients prefer it because recovery is faster.", choices: ["conventional", "innovative", "novel", "experimental"], answer: 0, why: "'Although' sets up a tradeoff: the treatment is less standard yet preferred." }
  ]},
  { word: "innovative", pos: "adjective", def: "introducing new ideas or methods; original and creative", questions: [
    { s: "The architect's ______ use of recycled shipping containers made affordable housing possible on narrow city lots.", choices: ["conventional", "obsolete", "redundant", "innovative"], answer: 3, why: "Using shipping containers as housing is a new, creative idea." },
    { s: "The school's ______ curriculum, which replaced textbooks with field research, has been copied by districts nationwide.", choices: ["rudimentary", "conventional", "innovative", "mundane"], answer: 2, why: "A new approach that others copy is innovative." },
    { s: "Investors favored the startup because its ______ approach solved a problem that established firms had ignored for decades.", choices: ["conventional", "innovative", "stagnant", "obsolete"], answer: 1, why: "Solving a long-ignored problem in a new way is innovative." }
  ]},
  { word: "obsolete", pos: "adjective", def: "no longer used or useful; out of date", questions: [
    { s: "The invention of the telegraph made the Pony Express ______ almost overnight.", choices: ["prevalent", "obsolete", "indispensable", "innovative"], answer: 1, why: "A faster technology made the mail service no longer useful." },
    { s: "Many maps from the 1800s are now ______, since rivers have shifted and coastlines have eroded.", choices: ["obsolete", "definitive", "indispensable", "accurate"], answer: 0, why: "Changed geography makes old maps out of date." },
    { s: "Economists warned that workers whose skills became ______ would need retraining as factories automated.", choices: ["prevalent", "robust", "obsolete", "indispensable"], answer: 2, why: "Skills replaced by automation are no longer useful." }
  ]},
  { word: "resilient", pos: "adjective", def: "able to recover quickly from difficulty or damage", questions: [
    { s: "Coral reefs that host many species of algae tend to be more ______, bouncing back faster after heat waves.", choices: ["fragile", "stagnant", "susceptible", "resilient"], answer: 3, why: "'Bouncing back' defines resilience." },
    { s: "The local economy proved surprisingly ______, regaining all its lost jobs within two years of the factory closing.", choices: ["precarious", "resilient", "stagnant", "volatile"], answer: 1, why: "Quickly regaining lost jobs shows ability to recover." },
    { s: "Psychologists study why some children remain ______ despite growing up in difficult circumstances.", choices: ["reticent", "susceptible", "resilient", "complacent"], answer: 2, why: "Thriving despite hardship is the core of resilience." }
  ]},
  { word: "ubiquitous", pos: "adjective", def: "present or found everywhere", questions: [
    { s: "Plastic is now so ______ that researchers have found microscopic fragments in Arctic ice and deep-sea trenches.", choices: ["ubiquitous", "negligible", "scarce", "obscure"], answer: 0, why: "Found even in remote places means present everywhere." },
    { s: "By the 1950s, television antennas had become ______ on American rooftops.", choices: ["obsolete", "sporadic", "conspicuous", "ubiquitous"], answer: 3, why: "'Had become' common across rooftops implies they were everywhere." },
    { s: "The phrase was once rare, but after the campaign it became ______, appearing in news headlines, ads, and everyday conversation.", choices: ["esoteric", "ubiquitous", "obscure", "obsolete"], answer: 1, why: "Appearing in every kind of setting means it was everywhere." }
  ]},
  { word: "scrutinize", pos: "verb", def: "to examine closely and critically", questions: [
    { s: "Before approving the drug, regulators ______ every page of the clinical trial data.", choices: ["overlooked", "disregarded", "endorsed", "scrutinized"], answer: 3, why: "Reviewing every page carefully is close examination." },
    { s: "Historians ______ the handwriting in the letter to determine whether it was genuinely written by the president.", choices: ["disregarded", "fabricated", "scrutinized", "embellished"], answer: 2, why: "Determining authenticity requires careful examination." },
    { s: "Voters should ______ campaign promises rather than accepting them at face value.", choices: ["scrutinize", "tout", "endorse", "embrace"], answer: 0, why: "The contrast with 'accepting at face value' calls for close examination." }
  ]},
  { word: "speculate", pos: "verb", def: "to form a theory without firm evidence", questions: [
    { s: "With so few fossils available, scientists can only ______ about what color the dinosaur's feathers were.", choices: ["speculate", "verify", "ascertain", "confirm"], answer: 0, why: "'Can only' and limited fossils point to guessing without proof." },
    { s: "The article refused to ______ on the cause of the crash until investigators released their findings.", choices: ["comment", "elaborate", "speculate", "dwell"], answer: 2, why: "Waiting for evidence means declining to guess." },
    { s: "Some critics ______ that the painter's dark later works reflect his failing eyesight, though he never wrote about it.", choices: ["verify", "speculate", "establish", "demonstrate"], answer: 1, why: "Without his own testimony, the link is only a theory." }
  ]},
  { word: "tentative", pos: "adjective", def: "not certain or fixed; provisional", questions: [
    { s: "The two countries reached a ______ agreement, pending approval by both parliaments.", choices: ["definitive", "unanimous", "binding", "tentative"], answer: 3, why: "An agreement still awaiting approval is provisional." },
    { s: "The toddler took a few ______ steps before reaching for his mother's hand.", choices: ["robust", "tentative", "confident", "resolute"], answer: 1, why: "Reaching for support suggests the steps were hesitant." },
    { s: "The researchers' conclusions are ______, since the study has not yet been replicated.", choices: ["tentative", "irrefutable", "definitive", "conclusive"], answer: 0, why: "Unreplicated results are not yet certain." }
  ]},
  { word: "definitive", pos: "adjective", def: "conclusive and final; the most authoritative", questions: [
    { s: "Her three-volume biography is considered the ______ account of the poet's life, consulted by every later scholar.", choices: ["tentative", "speculative", "definitive", "cursory"], answer: 2, why: "A work every later scholar relies on is the most authoritative." },
    { s: "Without ______ proof, the committee declined to name the cause of the outbreak.", choices: ["tentative", "anecdotal", "ambiguous", "definitive"], answer: 3, why: "Declining to name a cause implies the proof was not conclusive." },
    { s: "The court's ruling offered a ______ answer to a question lawmakers had argued about for decades.", choices: ["partial", "tentative", "provisional", "definitive"], answer: 3, why: "A court ruling ending decades of debate is final." }
  ]},
  { word: "meticulous", pos: "adjective", def: "showing great attention to detail; very careful", questions: [
    { s: "The botanist kept ______ records, noting the exact time, temperature, and humidity for every observation.", choices: ["haphazard", "sporadic", "meticulous", "cursory"], answer: 2, why: "Noting every exact detail shows great care." },
    { s: "Restoring the medieval manuscript required ______ work, since one careless touch could flake off the gold leaf.", choices: ["hasty", "meticulous", "perfunctory", "cursory"], answer: 1, why: "The fragile material demanded extreme care." },
    { s: "The novelist was famously ______, revising each sentence dozens of times before she was satisfied.", choices: ["meticulous", "impulsive", "prolific", "careless"], answer: 0, why: "Revising sentences dozens of times shows attention to detail." }
  ]},
  { word: "negligible", pos: "adjective", def: "so small or unimportant that it is not worth considering", questions: [
    { s: "The drug's side effects were ______, affecting fewer than one patient in ten thousand.", choices: ["pervasive", "severe", "substantial", "negligible"], answer: 3, why: "One in ten thousand is too small to matter much." },
    { s: "Because air resistance is ______ for a small steel ball dropped a short distance, the physics students ignored it in their calculations.", choices: ["negligible", "inherent", "substantial", "considerable"], answer: 0, why: "Students ignore effects that are too small to matter." },
    { s: "The new tax raised a ______ amount of revenue, far less than its supporters had promised.", choices: ["substantial", "negligible", "staggering", "considerable"], answer: 1, why: "'Far less than promised' signals a trivially small amount." }
  ]},
  { word: "comprehensive", pos: "adjective", def: "complete; including all or nearly all elements", questions: [
    { s: "The report offers a ______ survey of the region's wildlife, cataloging every bird, mammal, and amphibian species.", choices: ["superficial", "cursory", "comprehensive", "partial"], answer: 2, why: "Cataloging every species makes the survey complete." },
    { s: "Rather than patching individual problems, the city adopted a ______ plan to rebuild its entire water system.", choices: ["cursory", "comprehensive", "piecemeal", "tentative"], answer: 1, why: "Rebuilding the entire system contrasts with patching pieces." },
    { s: "Students who want a ______ understanding of the war should read sources from both sides, not just one.", choices: ["partial", "superficial", "partisan", "comprehensive"], answer: 3, why: "Reading every side leads to a complete understanding." }
  ]},
  { word: "consensus", pos: "noun", def: "general agreement among a group", questions: [
    { s: "After months of debate, the committee finally reached ______ on the new safety guidelines.", choices: ["consensus", "stalemate", "discord", "impasse"], answer: 0, why: "'Finally reached' after debate implies agreement." },
    { s: "There is broad scientific ______ that smoking causes lung cancer, supported by thousands of studies.", choices: ["ambivalence", "controversy", "consensus", "skepticism"], answer: 2, why: "Thousands of supporting studies produce general agreement." },
    { s: "The historian challenged the ______ that the revolution was popular, arguing that most farmers opposed it.", choices: ["paradox", "hypothesis", "anomaly", "consensus"], answer: 3, why: "Challenging a widely shared view means challenging the consensus." }
  ]},
  { word: "disparate", pos: "adjective", def: "fundamentally different; not alike", questions: [
    { s: "The anthology brings together ______ voices, from medieval Persian poets to contemporary Nigerian novelists.", choices: ["identical", "uniform", "disparate", "homogeneous"], answer: 2, why: "Writers from very different times and places are disparate." },
    { s: "The museum's exhibit links ______ fields such as music and mathematics, showing their shared reliance on patterns.", choices: ["redundant", "disparate", "homogeneous", "identical"], answer: 1, why: "Linking fields that seem unrelated implies they are different." },
    { s: "The two reports reached ______ conclusions, even though they analyzed the same data.", choices: ["disparate", "identical", "consistent", "uniform"], answer: 0, why: "'Even though' the data were the same, the conclusions differed." }
  ]},
  { word: "divergent", pos: "adjective", def: "differing or moving apart from each other", questions: [
    { s: "The two species evolved along ______ paths after a mountain range separated their populations.", choices: ["identical", "divergent", "convergent", "parallel"], answer: 1, why: "Separated populations evolve in different directions." },
    { s: "Economists hold sharply ______ views on whether raising the minimum wage reduces employment.", choices: ["uniform", "identical", "divergent", "unanimous"], answer: 2, why: "'Sharply' different views signal disagreement." },
    { s: "The twins' careers took ______ courses: one became a surgeon, the other a jazz musician.", choices: ["divergent", "uniform", "identical", "parallel"], answer: 0, why: "A surgeon and a musician followed very different paths." }
  ]},
  { word: "anomaly", pos: "noun", def: "something that deviates from what is standard or expected", questions: [
    { s: "The two unusually warm winters were ______ in an otherwise cold decade, not evidence of a new trend.", choices: ["precedents", "mandates", "paradigms", "anomalies"], answer: 3, why: "Isolated unusual cases that are 'not a trend' are deviations from the norm." },
    { s: "Astronomers puzzled over the ______ in the planet's orbit, which could not be explained by the known planets' gravity.", choices: ["uniformity", "consensus", "anomaly", "precedent"], answer: 2, why: "An unexplained irregularity is an anomaly." },
    { s: "The researcher first dismissed the strange readings as ______, but when they kept appearing she realized they reflected a real effect.", choices: ["mandates", "anomalies", "precedents", "hypotheses"], answer: 1, why: "One-off oddities are first treated as deviations, not a pattern." }
  ]},
  { word: "paradox", pos: "noun", def: "a statement or situation that seems contradictory but may be true", questions: [
    { s: "It is one of the ______ of modern life that people have more ways to communicate than ever yet often report feeling lonelier.", choices: ["paradoxes", "mandates", "hypotheses", "precedents"], answer: 0, why: "More communication yet more loneliness seems self-contradictory." },
    { s: "The economist pointed to a curious ______: as fuel-efficient cars spread, total fuel use actually rose.", choices: ["mandate", "precedent", "consensus", "paradox"], answer: 3, why: "Efficiency increasing consumption seems contradictory." },
    { s: "The poet delights in ______, describing silence as deafening and darkness as a kind of light.", choices: ["redundancy", "paradox", "candor", "consensus"], answer: 1, why: "'Deafening silence' joins seeming opposites, a paradox." }
  ]},
  { word: "hypothesis", pos: "noun", def: "a proposed explanation that can be tested", questions: [
    { s: "To test her ______ that bees prefer blue flowers, the biologist set out dishes of sugar water in six colors.", choices: ["consensus", "anomaly", "hypothesis", "paradox"], answer: 2, why: "A testable proposed explanation is a hypothesis." },
    { s: "The data failed to support the team's ______, so they revised their model and designed a new experiment.", choices: ["mandate", "precedent", "consensus", "hypothesis"], answer: 3, why: "Data can fail to support a proposed explanation." },
    { s: "The leading ______ about the monument's purpose is that it served as a calendar, but no one has proven it.", choices: ["hypothesis", "consensus", "mandate", "certainty"], answer: 0, why: "An unproven proposed explanation is a hypothesis." }
  ]},
  { word: "empirical", pos: "adjective", def: "based on observation or experiment rather than theory alone", questions: [
    { s: "The philosopher's argument was elegant, but critics noted that it lacked ______ support from real-world data.", choices: ["abstract", "empirical", "hypothetical", "theoretical"], answer: 1, why: "'Real-world data' points to observation-based support." },
    { s: "Galileo insisted on ______ evidence, testing his ideas by rolling balls down ramps rather than relying on ancient authorities.", choices: ["empirical", "speculative", "anecdotal", "abstract"], answer: 0, why: "Testing through experiments is the empirical method." },
    { s: "The claim sounds reasonable, but no ______ study has ever measured whether it is true.", choices: ["hypothetical", "theoretical", "speculative", "empirical"], answer: 3, why: "A study that measures something is based on observation." }
  ]},
  { word: "subjective", pos: "adjective", def: "based on personal feelings or opinions rather than facts", questions: [
    { s: "Judging a painting's beauty is largely ______, since viewers bring different tastes and experiences.", choices: ["empirical", "objective", "subjective", "definitive"], answer: 2, why: "Varying personal tastes make the judgment opinion-based." },
    { s: "The scientists replaced ______ ratings of pain with measurements of heart rate and stress hormones.", choices: ["quantitative", "empirical", "subjective", "objective"], answer: 2, why: "Personal ratings are contrasted with physical measurements." },
    { s: "Critics argued that the hiring process was too ______, relying on interviewers' impressions rather than clear criteria.", choices: ["subjective", "impartial", "rigorous", "objective"], answer: 0, why: "Relying on personal impressions is subjective." }
  ]},
  { word: "objective", pos: "adjective", def: "not influenced by personal feelings or opinions; based on facts", questions: [
    { s: "Because the referee had coached one of the teams, fans doubted she could remain ______.", choices: ["biased", "partisan", "subjective", "objective"], answer: 3, why: "A past connection to a team raises doubts about fairness." },
    { s: "The study used a scale rather than self-reports so that its measurements of each participant's weight would be ______.", choices: ["anecdotal", "objective", "subjective", "arbitrary"], answer: 1, why: "A scale gives a fact-based measurement, unlike self-reports." },
    { s: "Journalists strive to be ______, presenting facts without letting their own political views shape the story.", choices: ["biased", "subjective", "objective", "partisan"], answer: 2, why: "Keeping personal views out of reporting is objectivity." }
  ]},
  { word: "bias", pos: "noun", def: "a tendency to favor one side unfairly", questions: [
    { s: "To avoid ______, the researchers did not know which patients received the real drug and which received the placebo.", choices: ["consensus", "rigor", "clarity", "bias"], answer: 3, why: "Blinding researchers prevents them from unfairly favoring a result." },
    { s: "The editor accused the reviewer of ______ against first-time authors, since he had panned every debut novel that year.", choices: ["bias", "reverence", "candor", "deference"], answer: 0, why: "Consistently panning one group suggests unfair prejudice." },
    { s: "Survey questions can introduce ______ if they are worded in ways that push respondents toward a particular answer.", choices: ["consensus", "bias", "nuance", "clarity"], answer: 1, why: "Wording that pushes toward one answer creates a slant." }
  ]},
  { word: "candid", pos: "adjective", def: "truthful and straightforward; frank", questions: [
    { s: "In a ______ interview, the athlete admitted that she had nearly quit the sport after her injury.", choices: ["reticent", "scripted", "candid", "guarded"], answer: 2, why: "Admitting a near-quit is frank and open." },
    { s: "The memoir is remarkably ______ about the author's failures, including the bankruptcy he had long kept secret.", choices: ["reticent", "ambiguous", "evasive", "candid"], answer: 3, why: "Revealing a long-kept secret shows frankness." },
    { s: "The doctor was ______ with the family, explaining plainly that the treatment had only a small chance of success.", choices: ["ambivalent", "candid", "evasive", "complacent"], answer: 1, why: "Plainly stating bad odds is straightforward honesty." }
  ]},
  { word: "diligent", pos: "adjective", def: "showing care and steady effort in one's work", questions: [
    { s: "Ever ______, the archivist spent years cataloging thousands of letters that others had ignored.", choices: ["diligent", "indifferent", "complacent", "negligent"], answer: 0, why: "Years of careful cataloging shows steady effort." },
    { s: "Only through ______ observation, recorded nightly for a decade, did the astronomer detect the star's tiny wobble.", choices: ["cursory", "diligent", "haphazard", "sporadic"], answer: 1, why: "Nightly records over a decade reflect persistent effort." },
    { s: "The inspector was praised for being ______, checking every weld even when deadlines pressed.", choices: ["negligent", "complacent", "diligent", "cursory"], answer: 2, why: "Checking everything despite pressure shows careful effort." }
  ]},
  { word: "elusive", pos: "adjective", def: "difficult to find, catch, or achieve", questions: [
    { s: "The snow leopard is so ______ that researchers relied on hidden cameras to confirm its presence.", choices: ["docile", "conspicuous", "ubiquitous", "elusive"], answer: 3, why: "Needing hidden cameras shows the animal is hard to find." },
    { s: "For decades, a cure for the common cold has remained ______, partly because so many different viruses cause it.", choices: ["elusive", "ubiquitous", "tangible", "inevitable"], answer: 0, why: "A cure that remains out of reach is elusive." },
    { s: "The poem's meaning is ______; each time the reader seems to grasp it, a new line complicates it.", choices: ["transparent", "elusive", "explicit", "mundane"], answer: 1, why: "Meaning that slips away when grasped is elusive." }
  ]},
  { word: "enhance", pos: "verb", def: "to improve the quality, value, or extent of something", questions: [
    { s: "Adding a pinch of salt can ______ the sweetness of fruit by balancing its acidity.", choices: ["enhance", "diminish", "mask", "deplete"], answer: 0, why: "Salt brings out sweetness, improving flavor." },
    { s: "The museum used interactive displays to ______ visitors' understanding of ancient Egyptian writing.", choices: ["obscure", "impede", "diminish", "enhance"], answer: 3, why: "Interactive displays are meant to improve understanding." },
    { s: "Researchers found that regular exercise can ______ memory in older adults.", choices: ["inhibit", "diminish", "enhance", "impair"], answer: 2, why: "A positive effect on memory is an improvement." }
  ]},
  { word: "facilitate", pos: "verb", def: "to make an action or process easier", questions: [
    { s: "The new railway ______ trade between the coastal ports and the inland farms.", choices: ["hindered", "facilitated", "impeded", "precluded"], answer: 1, why: "A railway makes moving goods easier." },
    { s: "Enzymes ______ chemical reactions in the body, allowing them to occur quickly at normal temperatures.", choices: ["inhibit", "preclude", "facilitate", "impede"], answer: 2, why: "Enzymes speed up and ease reactions." },
    { s: "A neutral mediator was brought in to ______ discussions between the striking workers and management.", choices: ["preclude", "obstruct", "hinder", "facilitate"], answer: 3, why: "A mediator helps conversations proceed smoothly." }
  ]},
  { word: "hinder", pos: "verb", def: "to create difficulties that delay or obstruct", questions: [
    { s: "Heavy rains ______ the rescue effort, washing out the only road into the village.", choices: ["hindered", "facilitated", "expedited", "bolstered"], answer: 0, why: "A washed-out road obstructs rescuers." },
    { s: "Some educators worry that relying on calculators too early may ______ students' grasp of basic arithmetic.", choices: ["enhance", "bolster", "facilitate", "hinder"], answer: 3, why: "The worry is that calculators get in the way of learning." },
    { s: "A shortage of trained translators ______ diplomatic negotiations for months.", choices: ["facilitated", "hindered", "expedited", "augmented"], answer: 1, why: "Lacking translators slows down negotiations." }
  ]},
  { word: "impede", pos: "verb", def: "to slow down or block progress", questions: [
    { s: "Fallen trees ______ the flow of the stream, creating small ponds behind them.", choices: ["augment", "facilitate", "impede", "accelerate"], answer: 2, why: "Trees blocking a stream slow its flow." },
    { s: "Strict travel restrictions ______ scientists' ability to collect samples during the outbreak.", choices: ["impeded", "bolstered", "enhanced", "facilitated"], answer: 0, why: "Restrictions block scientists from getting samples." },
    { s: "Inflammation in the airways can ______ breathing, which is why asthma patients use inhalers.", choices: ["impede", "regulate", "facilitate", "enhance"], answer: 0, why: "Inflamed airways obstruct airflow." }
  ]},
  { word: "incentive", pos: "noun", def: "something that motivates or encourages action", questions: [
    { s: "The government offered tax credits and rebates as ______ for homeowners to install solar panels.", choices: ["anomalies", "impediments", "incentives", "obstacles"], answer: 2, why: "Tax credits encourage homeowners to act." },
    { s: "With no financial ______ to develop drugs for rare diseases, many companies simply ignored them.", choices: ["bias", "incentive", "deterrent", "obstacle"], answer: 1, why: "Companies need a motivating reward; without it they ignore such drugs." },
    { s: "Economists argue that rewarding only short-term profits creates ______ for executives to neglect long-term planning.", choices: ["impediments", "deterrents", "anomalies", "incentives"], answer: 3, why: "Rewards that push toward neglect are incentives." }
  ]},
  { word: "implicit", pos: "adjective", def: "suggested or understood without being directly stated", questions: [
    { s: "Although the letter never mentions war, ______ in its anxious tone is the writer's fear of invasion.", choices: ["negligible", "absent", "implicit", "explicit"], answer: 2, why: "A fear conveyed through tone, not words, is implied." },
    { s: "The team had an ______ agreement that no one would leave until the project was finished, though no one had said so aloud.", choices: ["implicit", "ambivalent", "arbitrary", "explicit"], answer: 0, why: "An agreement never said aloud is understood without being stated." },
    { s: "The essay's ______ criticism of the government is never stated outright but is clear from its choice of examples.", choices: ["candid", "implicit", "overt", "explicit"], answer: 1, why: "Criticism never stated outright is implicit." }
  ]},
  { word: "explicit", pos: "adjective", def: "stated clearly and in detail, leaving no room for confusion", questions: [
    { s: "The instructions were ______: each step was numbered and illustrated with a diagram.", choices: ["vague", "implicit", "ambiguous", "explicit"], answer: 3, why: "Numbered, illustrated steps are clear and detailed." },
    { s: "The constitution makes ______ reference to freedom of the press, so judges need not infer that right from other clauses.", choices: ["implicit", "explicit", "tenuous", "ambiguous"], answer: 1, why: "Not needing to infer means the right is directly stated." },
    { s: "Although earlier drafts only hinted at it, the final version of the novel makes the hero's guilt ______.", choices: ["ambiguous", "implicit", "explicit", "elusive"], answer: 2, why: "Contrasted with 'hinted,' the final version states it clearly." }
  ]},
  { word: "integral", pos: "adjective", def: "necessary and important as part of a whole", questions: [
    { s: "Bees are ______ to many farms, since crops like almonds depend on them for pollination.", choices: ["integral", "detrimental", "incidental", "peripheral"], answer: 0, why: "Crops depending on bees makes bees essential." },
    { s: "Music was ______ to the ceremony; without it, the ritual was considered incomplete.", choices: ["superfluous", "peripheral", "incidental", "integral"], answer: 3, why: "Incomplete without music means music is an essential part." },
    { s: "Field trips are ______ to the course rather than optional extras, so attendance is required.", choices: ["marginal", "incidental", "integral", "superfluous"], answer: 2, why: "Required parts of a course are essential to it." }
  ]},
  { word: "intricate", pos: "adjective", def: "very complicated or detailed", questions: [
    { s: "The ______ carvings on the temple door include hundreds of tiny animals, each one unique.", choices: ["rudimentary", "intricate", "crude", "plain"], answer: 1, why: "Hundreds of unique tiny figures are highly detailed." },
    { s: "The plot of the mystery is so ______ that readers often draw diagrams to keep track of its characters.", choices: ["mundane", "rudimentary", "transparent", "intricate"], answer: 3, why: "Needing diagrams to follow it means the plot is complicated." },
    { s: "Spiders weave ______ webs whose geometry engineers have studied for designing lightweight structures.", choices: ["intricate", "crude", "rudimentary", "haphazard"], answer: 0, why: "Webs worth studying for engineering are complex and detailed." }
  ]},
  { word: "inevitable", pos: "adjective", def: "certain to happen; unavoidable", questions: [
    { s: "Given the rising sea levels, some flooding of the coastal town seemed ______.", choices: ["negligible", "preventable", "unlikely", "inevitable"], answer: 3, why: "Rising seas make flooding unavoidable." },
    { s: "The author rejects the idea that the war was ______, arguing that several diplomatic choices could have prevented it.", choices: ["inevitable", "arbitrary", "avoidable", "preventable"], answer: 0, why: "Arguing it could have been prevented rejects the idea that it was unavoidable." },
    { s: "Some errors are ______ in any large survey, so researchers build in methods to detect and correct them.", choices: ["negligible", "deliberate", "inevitable", "avoidable"], answer: 2, why: "Errors that must be planned for are unavoidable." }
  ]},
  { word: "marginal", pos: "adjective", def: "small and not very important; at the edge", questions: [
    { s: "The new fertilizer produced only ______ improvements in crop yield, not enough to justify its cost.", choices: ["profound", "marginal", "dramatic", "substantial"], answer: 1, why: "Improvements not worth the cost are small." },
    { s: "Once ______ in the art world, the painter became famous after a retrospective at a major museum.", choices: ["marginal", "influential", "eminent", "prominent"], answer: 0, why: "Becoming famous implies she was once on the edges." },
    { s: "Farmers on ______ land, where the soil is thin and rocky, were hit hardest by the drought.", choices: ["fertile", "abundant", "productive", "marginal"], answer: 3, why: "Thin, rocky soil is barely usable, at the edge of productivity." }
  ]},
  { word: "mundane", pos: "adjective", def: "ordinary and unexciting", questions: [
    { s: "The diary is filled with ______ details, such as what the writer ate and when she did laundry.", choices: ["profound", "extraordinary", "mundane", "sensational"], answer: 2, why: "Meals and laundry are ordinary details." },
    { s: "Historians value such ______ records as grocery receipts because they reveal how ordinary people lived.", choices: ["extraordinary", "mundane", "exotic", "sensational"], answer: 1, why: "Grocery receipts are ordinary, everyday records." },
    { s: "The novelist transforms ______ events, like waiting for a bus, into moments of quiet drama.", choices: ["extraordinary", "momentous", "mundane", "exotic"], answer: 2, why: "Waiting for a bus is everyday and unremarkable." }
  ]},
  { word: "obscure", pos: "adjective", def: "not well known; or unclear and hard to understand", questions: [
    { s: "The quote comes from an eighteenth-century pamphlet so ______ that only a handful of scholars have read it.", choices: ["eminent", "obscure", "prominent", "celebrated"], answer: 1, why: "Read by only a handful means little known." },
    { s: "The legal document is full of ______ jargon that most readers find impossible to follow.", choices: ["explicit", "lucid", "transparent", "obscure"], answer: 3, why: "Impossible-to-follow jargon is unclear." },
    { s: "Although the composer died ______, her music was rediscovered and celebrated a century later.", choices: ["obscure", "celebrated", "eminent", "prominent"], answer: 0, why: "Rediscovery later implies she was little known at death." }
  ]},
  { word: "profound", pos: "adjective", def: "very great or intense; showing deep insight", questions: [
    { s: "The invention of the printing press had a ______ effect on European society, spreading literacy and new ideas.", choices: ["superficial", "profound", "negligible", "marginal"], answer: 1, why: "Spreading literacy across a continent is a deep, far-reaching effect." },
    { s: "The essay offers ______ insights into grief, which many readers say helped them understand their own losses.", choices: ["cursory", "superficial", "trivial", "profound"], answer: 3, why: "Insights that help readers understand loss are deep." },
    { s: "After the earthquake, the survivors felt a ______ sense of gratitude simply to be alive.", choices: ["tenuous", "negligible", "profound", "superficial"], answer: 2, why: "Gratitude for survival is intense and deep." }
  ]},
  { word: "prominent", pos: "adjective", def: "important and well known; or standing out", questions: [
    { s: "As one of the nation's most ______ scientists, she advised three presidents on climate policy.", choices: ["prominent", "anonymous", "obscure", "marginal"], answer: 0, why: "Advising presidents implies importance and fame." },
    { s: "The statue occupies a ______ place in the town square, visible from every street that leads into it.", choices: ["marginal", "hidden", "peripheral", "prominent"], answer: 3, why: "Visible from every street means it stands out." },
    { s: "Women played a ______ role in the movement, though many history textbooks overlooked them.", choices: ["trivial", "negligible", "prominent", "marginal"], answer: 2, why: "'Though overlooked' contrasts with their important role." }
  ]},
  { word: "reconcile", pos: "verb", def: "to make compatible; or to restore friendly relations", questions: [
    { s: "Physicists have long struggled to ______ quantum mechanics with general relativity, since the two theories seem to conflict.", choices: ["reconcile", "differentiate", "supplant", "juxtapose"], answer: 0, why: "Making two conflicting theories fit together is reconciling them." },
    { s: "After years of estrangement, the two brothers finally ______ at their mother's birthday party.", choices: ["quarreled", "reconciled", "diverged", "deviated"], answer: 1, why: "Ending estrangement means restoring friendship." },
    { s: "The historian tried to ______ the two accounts of the battle, which disagreed on how many soldiers were present.", choices: ["polarize", "exacerbate", "reconcile", "fabricate"], answer: 2, why: "Bringing disagreeing accounts into agreement is reconciling them." }
  ]},
  { word: "redundant", pos: "adjective", def: "unnecessary because it repeats something; or extra as a backup", questions: [
    { s: "The editor cut the ______ final paragraph, which simply restated the introduction.", choices: ["redundant", "novel", "integral", "indispensable"], answer: 0, why: "A paragraph that repeats the introduction is unnecessary." },
    { s: "Spacecraft carry ______ systems, so that if one computer fails another can take over.", choices: ["obsolete", "redundant", "erratic", "rudimentary"], answer: 1, why: "Backup systems duplicate main systems on purpose." },
    { s: "Once the new software automated the reports, the old manual checks became ______.", choices: ["integral", "intricate", "indispensable", "redundant"], answer: 3, why: "Automation made the manual checks repetitive and unnecessary." }
  ]},
  { word: "reluctant", pos: "adjective", def: "unwilling and hesitant", questions: [
    { s: "Many patients are ______ to report side effects, fearing that their doctors will stop a treatment that is otherwise helping.", choices: ["reluctant", "inclined", "eager", "compelled"], answer: 0, why: "Fearing consequences makes them hesitant." },
    { s: "The museum was ______ to lend the fragile painting, agreeing only after the borrower installed special climate controls.", choices: ["delighted", "eager", "quick", "reluctant"], answer: 3, why: "Agreeing only after conditions were met shows hesitation." },
    { s: "Though ______ at first to accept the role, the scientist eventually led the agency for a decade.", choices: ["delighted", "reluctant", "resolute", "eager"], answer: 1, why: "'Though... eventually' signals initial unwillingness." }
  ]},
  { word: "sustain", pos: "verb", def: "to keep something going over time; or to suffer an injury or loss", questions: [
    { s: "The fishery cannot ______ its current harvest levels, since the fish are caught faster than they reproduce.", choices: ["abandon", "deplete", "sustain", "curtail"], answer: 2, why: "Keeping a harvest going long-term requires replenishment." },
    { s: "The building ______ only minor damage during the earthquake, thanks to its flexible foundation.", choices: ["averted", "mitigated", "sustained", "inflicted"], answer: 2, why: "To sustain damage is to suffer it." },
    { s: "Few authors can ______ suspense across a 900-page novel, but this one keeps readers guessing until the end.", choices: ["dispel", "forfeit", "diminish", "sustain"], answer: 3, why: "Keeping suspense going throughout is sustaining it." }
  ]},
  { word: "trivial", pos: "adjective", def: "of little value or importance", questions: [
    { s: "The two editions differ only in ______ ways, such as the font and the color of the cover.", choices: ["fundamental", "trivial", "substantial", "profound"], answer: 1, why: "Font and cover color are unimportant differences." },
    { s: "What seemed a ______ detail, a scratch on the vase, turned out to be the key to dating it.", choices: ["trivial", "paramount", "crucial", "profound"], answer: 0, why: "'Seemed' minor sets up a surprise reversal." },
    { s: "The committee spent hours on ______ matters, such as seating charts, and never discussed the budget.", choices: ["paramount", "trivial", "profound", "pressing"], answer: 1, why: "Seating charts are minor compared with the budget." }
  ]},
  { word: "unprecedented", pos: "adjective", def: "never done or known before", questions: [
    { s: "The heat wave was ______: no temperature that high had ever been recorded in the region.", choices: ["predictable", "conventional", "unprecedented", "routine"], answer: 2, why: "Never recorded before means without precedent." },
    { s: "The treaty marked ______ cooperation between the rival nations, who had never before shared military intelligence.", choices: ["conventional", "habitual", "customary", "unprecedented"], answer: 3, why: "'Never before' signals something new to history." },
    { s: "The company's growth was ______ in its industry; no competitor had ever tripled its revenue in a single year.", choices: ["unprecedented", "typical", "marginal", "modest"], answer: 0, why: "No one had ever done it, so it was unprecedented." }
  ]},
  { word: "validate", pos: "verb", def: "to confirm that something is accurate, correct, or justified", questions: [
    { s: "Before the new test could be used in hospitals, researchers had to ______ it against established diagnostic methods.", choices: ["validate", "undermine", "supplant", "disregard"], answer: 0, why: "Checking a test against established methods confirms its accuracy." },
    { s: "The archaeologists' discovery of a second inscription ______ their reading of the first one.", choices: ["obscured", "refuted", "undermined", "validated"], answer: 3, why: "A matching second inscription confirms the reading." },
    { s: "Some psychologists argue that simply ______ a child's feelings, by acknowledging them as real, can calm a tantrum.", choices: ["exacerbating", "validating", "dismissing", "suppressing"], answer: 1, why: "Acknowledging feelings as real affirms them as justified." }
  ]},
  { word: "vindicate", pos: "verb", def: "to clear of blame or suspicion; to prove right", questions: [
    { s: "New DNA evidence ______ the man, who had spent twenty years in prison for a crime he did not commit.", choices: ["incriminated", "implicated", "vindicated", "condemned"], answer: 2, why: "Evidence proving innocence clears him of blame." },
    { s: "The engineer's warnings, once ignored, were ______ when the dam developed exactly the cracks she had predicted.", choices: ["vindicated", "undermined", "discredited", "refuted"], answer: 0, why: "Events proving her predictions right vindicate her warnings." },
    { s: "Decades after his theory was mocked, the geologist was ______ by the discovery of plate tectonics.", choices: ["discredited", "vindicated", "refuted", "undermined"], answer: 1, why: "Being proved right after mockery is vindication." }
  ]},
  { word: "volatile", pos: "adjective", def: "likely to change suddenly and unpredictably, often for the worse", questions: [
    { s: "Prices for the cryptocurrency were extremely ______, sometimes rising or falling by a third in a single day.", choices: ["static", "stable", "stagnant", "volatile"], answer: 3, why: "Large, sudden price swings show volatility." },
    { s: "The situation along the border remained ______, and diplomats feared that a single incident could spark war.", choices: ["stable", "tranquil", "volatile", "static"], answer: 2, why: "A situation that could explode at any moment is volatile." },
    { s: "Gasoline is a ______ liquid, evaporating quickly and igniting easily.", choices: ["volatile", "stable", "dormant", "sluggish"], answer: 0, why: "Quick evaporation and easy ignition describe a volatile substance." }
  ]},
  { word: "warrant", pos: "verb", def: "to justify or make necessary", questions: [
    { s: "The minor error did not ______ a full recall of the product, the company argued.", choices: ["deter", "preclude", "warrant", "diminish"], answer: 2, why: "The company argued the error did not justify a recall." },
    { s: "Further study is ______ before the treatment is approved for children.", choices: ["deterred", "warranted", "forfeited", "precluded"], answer: 1, why: "More study is justified, even needed, before approval." },
    { s: "The unusual readings were striking enough to ______ a second expedition to the site.", choices: ["deter", "forestall", "preclude", "warrant"], answer: 3, why: "Striking results justify returning to investigate." }
  ]},
  { word: "adverse", pos: "adjective", def: "harmful or unfavorable", questions: [
    { s: "The trial was halted after several participants experienced ______ reactions to the medication.", choices: ["beneficial", "adverse", "negligible", "favorable"], answer: 1, why: "Halting a trial implies harmful reactions." },
    { s: "______ weather conditions forced the climbers to turn back just short of the summit.", choices: ["Benign", "Favorable", "Temperate", "Adverse"], answer: 3, why: "Weather that forces climbers to retreat is unfavorable." },
    { s: "Economists warned that the tariffs would have ______ effects on farmers who depended on exports.", choices: ["salutary", "negligible", "adverse", "beneficial"], answer: 2, why: "Tariffs hurting exporters is a harmful effect." }
  ]},
  { word: "allude", pos: "verb", def: "to refer to something indirectly", questions: [
    { s: "The poem's title ______ to a Greek myth, though the myth itself is never mentioned in the text.", choices: ["alludes", "conforms", "adheres", "defers"], answer: 0, why: "An indirect reference without naming it is an allusion." },
    { s: "In her speech, the senator ______ to 'certain recent events' without naming the scandal directly.", choices: ["adhered", "alluded", "consented", "deferred"], answer: 1, why: "Speaking of the scandal only indirectly is alluding to it." },
    { s: "Many of the novel's chapter titles ______ to Shakespeare's plays, rewarding readers who recognize them.", choices: ["allude", "defer", "object", "adhere"], answer: 0, why: "Titles that indirectly reference plays allude to them." }
  ]},
  { word: "anticipate", pos: "verb", def: "to expect or predict, and often to prepare for", questions: [
    { s: "Planners failed to ______ how many visitors the festival would attract, and parking ran out by noon.", choices: ["exaggerate", "diminish", "regulate", "anticipate"], answer: 3, why: "Failing to predict attendance led to the shortage." },
    { s: "Skilled chess players ______ their opponents' moves several turns in advance.", choices: ["concede", "imitate", "anticipate", "dismiss"], answer: 2, why: "Predicting moves ahead of time is anticipating them." },
    { s: "The author ______ objections to her argument and answers them before readers can raise them.", choices: ["overlooks", "fabricates", "anticipates", "dismisses"], answer: 2, why: "Answering objections in advance requires predicting them." }
  ]},
  { word: "assess", pos: "verb", def: "to evaluate or judge the nature, value, or quality of something", questions: [
    { s: "Inspectors arrived to ______ the damage to the bridge after the earthquake.", choices: ["exacerbate", "conceal", "inflict", "assess"], answer: 3, why: "Inspectors evaluate the extent of damage." },
    { s: "The study ______ students' reading skills before and after the tutoring program.", choices: ["assessed", "diminished", "fabricated", "ignored"], answer: 0, why: "Measuring skills before and after is evaluating them." },
    { s: "Historians continue to ______ the president's legacy, weighing his economic successes against his failures abroad.", choices: ["vindicate", "assess", "embellish", "glorify"], answer: 1, why: "Weighing successes against failures is evaluation." }
  ]},
  { word: "augment", pos: "verb", def: "to make larger or add to", questions: [
    { s: "To ______ her modest salary, the young teacher tutored students on weekends.", choices: ["squander", "augment", "diminish", "deplete"], answer: 1, why: "Tutoring adds to her income." },
    { s: "The orchestra ______ its string section with players from the local university for the large symphony.", choices: ["curtailed", "depleted", "augmented", "diminished"], answer: 2, why: "Adding players enlarges the section." },
    { s: "Rather than replacing human doctors, the software is meant to ______ their judgment with additional data.", choices: ["preclude", "undermine", "supplant", "augment"], answer: 3, why: "'Rather than replacing' signals adding to, not substituting." }
  ]},
  { word: "benevolent", pos: "adjective", def: "kind and well-meaning; generous", questions: [
    { s: "The ______ landowner forgave his tenants' rent during the famine.", choices: ["benevolent", "malicious", "indifferent", "frugal"], answer: 0, why: "Forgiving rent during hardship is kind and generous." },
    { s: "Some historians challenge the image of the colonial governor as ______, pointing to the harsh laws he enforced.", choices: ["ruthless", "benevolent", "tyrannical", "indifferent"], answer: 1, why: "Harsh laws challenge an image of kindness." },
    { s: "The fairy tale's ______ grandmother contrasts sharply with the cruel stepmother who appears in the next chapter.", choices: ["benevolent", "spiteful", "malicious", "hostile"], answer: 0, why: "Contrast with 'cruel' calls for a kind character." }
  ]},
  { word: "coherent", pos: "adjective", def: "logical, consistent, and clearly organized", questions: [
    { s: "After the long fever, the patient was finally ______ enough to answer the doctor's questions.", choices: ["incoherent", "erratic", "coherent", "delirious"], answer: 2, why: "Answering questions sensibly requires clear thinking." },
    { s: "The essay lacks a ______ argument; its paragraphs jump between unrelated points.", choices: ["rambling", "fragmented", "disjointed", "coherent"], answer: 3, why: "Jumping between unrelated points shows a lack of logical connection." },
    { s: "The committee struggled to form a ______ policy from dozens of conflicting proposals.", choices: ["haphazard", "coherent", "disparate", "contradictory"], answer: 1, why: "Making one consistent policy from conflict requires coherence." }
  ]},
  { word: "complacent", pos: "adjective", def: "overly satisfied with oneself, so that one fails to see dangers", questions: [
    { s: "After a decade without a major flood, the town grew ______ and stopped maintaining its levees.", choices: ["complacent", "diligent", "vigilant", "wary"], answer: 0, why: "Neglecting levees after long safety shows false security." },
    { s: "The coach warned that the team could not afford to become ______ just because it had won the first three games.", choices: ["vigilant", "diligent", "complacent", "resilient"], answer: 2, why: "Early success risks overconfidence." },
    { s: "Public health officials worry that people have grown ______ about measles, since few remember how dangerous it once was.", choices: ["skeptical", "vigilant", "wary", "complacent"], answer: 3, why: "Forgetting a danger leads to careless satisfaction." }
  ]},
  { word: "comprise", pos: "verb", def: "to consist of; to be made up of", questions: [
    { s: "The national park ______ three distinct ecosystems: desert, grassland, and alpine forest.", choices: ["comprises", "excludes", "precludes", "eliminates"], answer: 0, why: "The park consists of these three ecosystems." },
    { s: "The committee ______ scientists, lawyers, and community members chosen by lottery.", choices: ["excluded", "recruited", "comprised", "resembled"], answer: 2, why: "Listing members shows what the committee was made of." },
    { s: "The collection ______ more than four thousand letters written over six decades.", choices: ["precludes", "lacks", "excludes", "comprises"], answer: 3, why: "The collection is made up of the letters." }
  ]},
  { word: "conceive", pos: "verb", def: "to form an idea or plan in the mind; to imagine", questions: [
    { s: "The inventor first ______ of the device while watching birds adjust their wings in flight.", choices: ["deprived", "conceived", "despaired", "disposed"], answer: 1, why: "The idea formed in his mind while watching birds." },
    { s: "It is difficult to ______ how vast the universe is, even with the help of scale models.", choices: ["constrain", "diminish", "depict", "conceive"], answer: 3, why: "Struggling to grasp vastness is struggling to imagine it." },
    { s: "The novel was ______ as a short story but grew to six hundred pages over ten years.", choices: ["conceived", "condensed", "abandoned", "revised"], answer: 0, why: "The work was originally imagined as a short story." }
  ]},
  { word: "constrain", pos: "verb", def: "to limit or restrict", questions: [
    { s: "A tight budget ______ the museum's plans, forcing it to postpone the new wing.", choices: ["bolstered", "constrained", "facilitated", "augmented"], answer: 1, why: "A tight budget limits what can be done." },
    { s: "The poet deliberately ______ herself to fourteen-line sonnets, finding freedom within strict rules.", choices: ["bolstered", "liberated", "constrained", "augmented"], answer: 2, why: "Restricting herself to one form is constraint." },
    { s: "Steep mountains ______ the city's growth, so it expanded along the narrow river valley instead.", choices: ["constrained", "accelerated", "facilitated", "fostered"], answer: 0, why: "Mountains limit where a city can expand." }
  ]},
  { word: "contemplate", pos: "verb", def: "to think about deeply; or to consider doing", questions: [
    { s: "The philosopher spent years ______ the nature of time, filling notebooks with questions.", choices: ["neglecting", "dismissing", "contemplating", "disregarding"], answer: 2, why: "Filling notebooks with questions shows deep thought." },
    { s: "The company is ______ moving its headquarters overseas but has not yet made a decision.", choices: ["completing", "precluding", "deterring", "contemplating"], answer: 3, why: "Considering a move without deciding is contemplating it." },
    { s: "Standing before the ancient ruins, visitors often pause to ______ the passage of centuries.", choices: ["disregard", "contemplate", "undermine", "accelerate"], answer: 1, why: "Pausing at ruins invites reflection." }
  ]},
  { word: "cultivate", pos: "verb", def: "to develop or encourage through effort; to grow crops", questions: [
    { s: "The teacher ______ a love of reading in her students by letting them choose their own books.", choices: ["suppressed", "cultivated", "deterred", "stifled"], answer: 1, why: "Encouraging a love of reading over time is cultivating it." },
    { s: "Ancient farmers in the Andes ______ hundreds of varieties of potatoes on steep terraces.", choices: ["depleted", "discarded", "harvested", "cultivated"], answer: 3, why: "Growing crops on terraces is cultivating them." },
    { s: "Diplomats spent years ______ relationships with local leaders before the treaty was signed.", choices: ["cultivating", "undermining", "neglecting", "severing"], answer: 0, why: "Developing relationships gradually is cultivating them." }
  ]},
  { word: "deficient", pos: "adjective", def: "lacking something necessary; inadequate", questions: [
    { s: "Patients whose diets are ______ in vitamin D may develop weak bones.", choices: ["rich", "plentiful", "deficient", "abundant"], answer: 2, why: "Weak bones result from too little vitamin D." },
    { s: "The inspectors found the building's fire exits ______, with two of the four blocked by storage boxes.", choices: ["deficient", "exemplary", "adequate", "robust"], answer: 0, why: "Blocked exits are inadequate." },
    { s: "Critics called the report ______ in evidence, since it relied mostly on interviews with a few officials.", choices: ["comprehensive", "deficient", "exhaustive", "abundant"], answer: 1, why: "Relying on few interviews means too little evidence." }
  ]},
  { word: "deplete", pos: "verb", def: "to use up the supply of", questions: [
    { s: "Decades of intensive farming ______ the soil of nutrients, leaving it unable to support crops.", choices: ["enriched", "replenished", "augmented", "depleted"], answer: 3, why: "Soil unable to support crops has had its nutrients used up." },
    { s: "Long-distance runners must eat during races so they do not ______ their energy reserves.", choices: ["bolster", "augment", "deplete", "replenish"], answer: 2, why: "Eating prevents running out of energy." },
    { s: "Overfishing has severely ______ cod populations in the North Atlantic.", choices: ["bolstered", "sustained", "augmented", "depleted"], answer: 3, why: "Overfishing reduces fish stocks." }
  ]},
  { word: "deter", pos: "verb", def: "to discourage someone from doing something", questions: [
    { s: "Bright lights and motion sensors are meant to ______ burglars from approaching the house.", choices: ["invite", "encourage", "deter", "entice"], answer: 2, why: "Security measures discourage burglars." },
    { s: "The steep entrance fee ______ many families from visiting the museum.", choices: ["deterred", "qualified", "enticed", "encouraged"], answer: 0, why: "A high fee discourages visits." },
    { s: "Some poison frogs' bright colors ______ predators, signaling that the frogs are toxic to eat.", choices: ["attract", "deter", "invite", "entice"], answer: 1, why: "Warning colors discourage predators." }
  ]},
  { word: "deviate", pos: "verb", def: "to depart from an established course or standard", questions: [
    { s: "The pilot had to ______ from the planned route to avoid a thunderstorm.", choices: ["abstain", "deviate", "desist", "benefit"], answer: 1, why: "Changing route means departing from the plan." },
    { s: "Results that ______ sharply from the predicted values may signal an error in the experiment.", choices: ["derive", "emanate", "deviate", "benefit"], answer: 2, why: "Values that differ from predictions depart from the expected." },
    { s: "The director refused to ______ from the original script, insisting that every line be performed as written.", choices: ["deviate", "derive", "emanate", "benefit"], answer: 0, why: "Insisting on every line means refusing to depart from it." }
  ]},
  { word: "differentiate", pos: "verb", def: "to recognize or show the difference between things", questions: [
    { s: "Young children often cannot ______ between fantasy and reality.", choices: ["reconcile", "equate", "correlate", "differentiate"], answer: 3, why: "Telling fantasy from reality means distinguishing them." },
    { s: "Bright plumage ______ the males of the species from the drab brown females.", choices: ["differentiates", "conflates", "reconciles", "unites"], answer: 0, why: "Plumage distinguishes males from females." },
    { s: "The company tried to ______ its phone from competitors by offering a longer battery life.", choices: ["equate", "differentiate", "reconcile", "conflate"], answer: 1, why: "Making a product stand out from rivals is differentiating it." }
  ]},
  { word: "diminish", pos: "verb", def: "to make or become smaller or less important", questions: [
    { s: "As the storm moved inland, its winds gradually ______.", choices: ["augmented", "intensified", "escalated", "diminished"], answer: 3, why: "Storms weaken as they move over land." },
    { s: "Critics argued that the new biography ______ the role of the scientist's assistants, who did much of the work.", choices: ["underscores", "augments", "diminishes", "exaggerates"], answer: 2, why: "Downplaying assistants' role makes it seem smaller." },
    { s: "The singer's fame did not ______ after she retired; if anything, it grew.", choices: ["flourish", "escalate", "proliferate", "diminish"], answer: 3, why: "'If anything, it grew' contrasts with shrinking." }
  ]},
  { word: "discrepancy", pos: "noun", def: "a difference between things that should match", questions: [
    { s: "Auditors noticed troubling ______ between the company's reported profits and its bank records.", choices: ["discrepancies", "consensuses", "precedents", "redundancies"], answer: 0, why: "Numbers that should match but differ reveal a discrepancy." },
    { s: "The two eyewitness accounts contained several ______, including different descriptions of the car's color.", choices: ["consensuses", "similarities", "discrepancies", "redundancies"], answer: 2, why: "Different car colors are inconsistencies between accounts." },
    { s: "Scientists traced the ______ between predicted and observed temperatures to a faulty sensor.", choices: ["similarity", "discrepancy", "consensus", "correlation"], answer: 1, why: "A gap between predicted and observed values is a discrepancy." }
  ]},
  { word: "disseminate", pos: "verb", def: "to spread information or ideas widely", questions: [
    { s: "The printing press allowed reformers to ______ their ideas across Europe within months.", choices: ["withhold", "conceal", "suppress", "disseminate"], answer: 3, why: "Printing spread ideas widely and quickly." },
    { s: "Public health officials ______ guidelines through radio broadcasts so they would reach rural areas.", choices: ["suppressed", "disseminated", "withheld", "retracted"], answer: 1, why: "Broadcasting guidelines spreads them widely." },
    { s: "Scientists have a responsibility not only to make discoveries but to ______ them to the public.", choices: ["disseminate", "withhold", "fabricate", "conceal"], answer: 0, why: "Sharing discoveries widely is disseminating them." }
  ]},
  { word: "distinctive", pos: "adjective", def: "characteristic of one thing and making it stand out from others", questions: [
    { s: "The bird's ______ call, a rising whistle followed by three clicks, makes it easy to identify.", choices: ["generic", "uniform", "distinctive", "mundane"], answer: 2, why: "A unique call that identifies the bird is distinctive." },
    { s: "The architect's buildings share a ______ style, with curved walls and no right angles.", choices: ["distinctive", "generic", "uniform", "conventional"], answer: 0, why: "Recognizable features unique to one architect are distinctive." },
    { s: "Each region of Italy has its own ______ pasta shapes, which locals defend fiercely.", choices: ["homogeneous", "generic", "uniform", "distinctive"], answer: 3, why: "Shapes unique to each region distinguish it from others." }
  ]},
  { word: "dormant", pos: "adjective", def: "temporarily inactive but able to become active again", questions: [
    { s: "The volcano had been ______ for three centuries before it erupted without warning.", choices: ["active", "dormant", "turbulent", "volatile"], answer: 1, why: "Inactive for centuries but able to erupt is dormant." },
    { s: "Some seeds remain ______ in the soil for decades, sprouting only after a fire clears the forest floor.", choices: ["prolific", "robust", "dormant", "volatile"], answer: 2, why: "Seeds waiting years to sprout are inactive but alive." },
    { s: "The debate over the statue lay ______ for years until a new mayor revived it.", choices: ["ubiquitous", "dormant", "incessant", "volatile"], answer: 1, why: "An issue inactive until revived was dormant." }
  ]},
  { word: "elaborate", pos: "adjective", def: "detailed and complicated in design or planning", questions: [
    { s: "The festival featured ______ costumes made from thousands of hand-sewn feathers.", choices: ["elaborate", "austere", "plain", "rudimentary"], answer: 0, why: "Thousands of hand-sewn feathers indicate great detail." },
    { s: "The thieves devised an ______ scheme involving forged documents, fake identities, and a hidden tunnel.", choices: ["unadorned", "austere", "elaborate", "impromptu"], answer: 2, why: "Many intricate parts make the scheme complicated." },
    { s: "Compared with the ______ gardens of the palace, the monks' plain vegetable plots seemed humble.", choices: ["rudimentary", "austere", "modest", "elaborate"], answer: 3, why: "Contrast with 'plain' calls for highly detailed gardens." }
  ]},
  { word: "eminent", pos: "adjective", def: "famous and respected within a particular field", questions: [
    { s: "The conference opened with a lecture by ______ astronomers who had discovered the first planets beyond our solar system.", choices: ["anonymous", "eminent", "marginal", "obscure"], answer: 1, why: "Discoverers of the first exoplanets are distinguished figures." },
    { s: "Even ______ scientists can be wrong, as the long resistance to continental drift shows.", choices: ["eminent", "obscure", "marginal", "novice"], answer: 0, why: "'Even' implies respected experts, who are expected to be right." },
    { s: "She was the most ______ jurist of her generation, and her opinions are still cited in courts today.", choices: ["marginal", "ambivalent", "obscure", "eminent"], answer: 3, why: "Still being cited shows she was highly respected." }
  ]},
  { word: "endorse", pos: "verb", def: "to declare public support or approval", questions: [
    { s: "The medical association ______ the new guidelines, urging all doctors to adopt them.", choices: ["undermined", "rejected", "endorsed", "refuted"], answer: 2, why: "Urging adoption shows official approval." },
    { s: "Several famous athletes agreed to ______ the brand of running shoes.", choices: ["disparage", "endorse", "boycott", "denounce"], answer: 1, why: "Athletes publicly supporting a product endorse it." },
    { s: "Although she ______ the bill's goals, the senator voted against it because of its cost.", choices: ["denounced", "opposed", "endorsed", "disparaged"], answer: 2, why: "'Although' sets up support for goals versus a vote against." }
  ]},
  { word: "enigmatic", pos: "adjective", def: "mysterious and difficult to understand", questions: [
    { s: "The Mona Lisa's ______ smile has puzzled viewers for centuries.", choices: ["enigmatic", "explicit", "transparent", "candid"], answer: 0, why: "A smile that puzzles viewers is mysterious." },
    { s: "The general's ______ final message, 'The river remembers,' has never been fully explained.", choices: ["lucid", "explicit", "mundane", "enigmatic"], answer: 3, why: "A cryptic, unexplained message is enigmatic." },
    { s: "Little is known about the ______ civilization that built the stone spheres, since it left no written records.", choices: ["prominent", "lucid", "conspicuous", "enigmatic"], answer: 3, why: "No records leave the civilization mysterious." }
  ]},
  { word: "ephemeral", pos: "adjective", def: "lasting for a very short time", questions: [
    { s: "Mayflies are famously ______: many adults live for less than a single day.", choices: ["ephemeral", "perennial", "enduring", "resilient"], answer: 0, why: "Living less than a day is extremely short-lived." },
    { s: "Fashion trends on social media are often ______, popular one week and forgotten the next.", choices: ["inherent", "ephemeral", "perennial", "enduring"], answer: 1, why: "Popular one week, forgotten the next is fleeting." },
    { s: "The artist builds ______ sculptures from sand and ice, knowing they will vanish within hours.", choices: ["permanent", "monumental", "ephemeral", "durable"], answer: 2, why: "Sculptures that vanish within hours are fleeting." }
  ]},
  { word: "erratic", pos: "adjective", def: "unpredictable and irregular", questions: [
    { s: "The patient's ______ heartbeat, which sped up and slowed without warning, alarmed the doctors.", choices: ["uniform", "erratic", "steady", "regular"], answer: 1, why: "Speeding up and slowing without warning is irregular." },
    { s: "Rainfall in the region is ______, with drought one year and floods the next.", choices: ["consistent", "predictable", "uniform", "erratic"], answer: 3, why: "Swinging between extremes is unpredictable." },
    { s: "The once-reliable machine became ______ as it aged, sometimes working perfectly and sometimes not at all.", choices: ["erratic", "robust", "consistent", "static"], answer: 0, why: "Working unpredictably shows irregular behavior." }
  ]},
  { word: "evoke", pos: "verb", def: "to bring a feeling, memory, or image to mind", questions: [
    { s: "The smell of cinnamon ______ memories of her grandmother's kitchen.", choices: ["obscured", "suppressed", "evoked", "erased"], answer: 2, why: "Smells call up memories." },
    { s: "The composer used slow, low notes to ______ the vast emptiness of the desert.", choices: ["refute", "evoke", "suppress", "conceal"], answer: 1, why: "Music can call to mind an image or mood." },
    { s: "Her photographs ______ a sense of loneliness, showing empty streets at dawn.", choices: ["negate", "refute", "dispel", "evoke"], answer: 3, why: "Empty streets call up feelings of loneliness." }
  ]},
  { word: "exemplify", pos: "verb", def: "to be a typical example of", questions: [
    { s: "The cathedral ______ Gothic architecture, with its pointed arches and flying buttresses.", choices: ["exemplifies", "supplants", "contradicts", "obscures"], answer: 0, why: "Typical Gothic features make it a model example." },
    { s: "The author chose three case studies that ______ the problems facing small farmers.", choices: ["obscure", "undermine", "exemplify", "negate"], answer: 2, why: "Case studies are chosen as typical examples." },
    { s: "Her career ______ the opportunities that opened to women scientists after the war.", choices: ["exemplifies", "undermines", "precludes", "contradicts"], answer: 0, why: "Her career is a representative example of those opportunities." }
  ]},
  { word: "extol", pos: "verb", def: "to praise enthusiastically", questions: [
    { s: "Travel writers ______ the island's beaches, calling them the most beautiful in the world.", choices: ["lament", "extol", "dismiss", "disparage"], answer: 1, why: "Calling them the most beautiful is high praise." },
    { s: "The speech ______ the virtues of hard work and thrift.", choices: ["lamented", "disparaged", "extolled", "scrutinized"], answer: 2, why: "A speech celebrating virtues praises them." },
    { s: "Although critics ______ the film's visual effects, many found its story thin.", choices: ["disregarded", "lamented", "disparaged", "extolled"], answer: 3, why: "'Although' contrasts praise for effects with criticism of the story." }
  ]},
  { word: "feasible", pos: "adjective", def: "possible to do easily or conveniently; practical", questions: [
    { s: "Engineers concluded that a tunnel under the strait was technically ______ but far too expensive.", choices: ["impossible", "obsolete", "feasible", "redundant"], answer: 2, why: "'But too expensive' implies it could be done." },
    { s: "With only three weeks left, finishing the entire survey no longer seemed ______.", choices: ["arbitrary", "feasible", "inevitable", "redundant"], answer: 1, why: "Running out of time makes the task impractical." },
    { s: "The study tested whether it was ______ to grow vegetables on rooftops without adding extra structural support.", choices: ["arbitrary", "redundant", "obsolete", "feasible"], answer: 3, why: "Testing whether something can practically be done tests feasibility." }
  ]},
  { word: "fluctuate", pos: "verb", def: "to rise and fall irregularly", questions: [
    { s: "Temperatures in the desert ______ wildly, from scorching days to freezing nights.", choices: ["fluctuate", "stabilize", "persist", "stagnate"], answer: 0, why: "Swinging between hot and cold is fluctuation." },
    { s: "The company's stock price ______ throughout the day as investors reacted to rumors.", choices: ["persisted", "stagnated", "stabilized", "fluctuated"], answer: 3, why: "Rising and falling with rumors is fluctuating." },
    { s: "Her mood seemed to ______ with the weather, brightening on sunny days and darkening on gray ones.", choices: ["stabilize", "persist", "fluctuate", "stagnate"], answer: 2, why: "Moods rising and falling with weather fluctuate." }
  ]},
  { word: "foster", pos: "verb", def: "to encourage the development of", questions: [
    { s: "The program aims to ______ curiosity in young students by letting them design their own experiments.", choices: ["deter", "foster", "suppress", "stifle"], answer: 1, why: "Encouraging curiosity helps it grow." },
    { s: "Shared hardships during the war ______ a strong sense of community among the villagers.", choices: ["fostered", "deterred", "eroded", "undermined"], answer: 0, why: "Hardships shared together encouraged community." },
    { s: "Critics argued that the policy would ______ dependence rather than independence.", choices: ["foster", "inhibit", "discourage", "deter"], answer: 0, why: "The worry is that the policy encourages dependence." }
  ]},
  { word: "frugal", pos: "adjective", def: "careful with money; economical", questions: [
    { s: "Despite her wealth, the philanthropist lived a ______ life, driving an old car and rarely eating out.", choices: ["profligate", "lavish", "luxurious", "frugal"], answer: 3, why: "An old car and rare dining out show thrift." },
    { s: "The ______ settlers reused every scrap of fabric and saved seeds from each harvest.", choices: ["wasteful", "frugal", "extravagant", "lavish"], answer: 1, why: "Reusing scraps and saving seeds is economical." },
    { s: "Economists noted that households became more ______ during the recession, saving more and spending less.", choices: ["profligate", "indulgent", "frugal", "extravagant"], answer: 2, why: "Saving more and spending less is thrifty." }
  ]},
  { word: "hamper", pos: "verb", def: "to hinder or impede movement or progress", questions: [
    { s: "Thick ice ______ the ship's progress toward the pole.", choices: ["facilitated", "expedited", "bolstered", "hampered"], answer: 3, why: "Ice blocks a ship's movement." },
    { s: "A lack of reliable data ______ efforts to track the disease's spread.", choices: ["enhanced", "hampered", "augmented", "facilitated"], answer: 1, why: "Missing data hinders tracking." },
    { s: "Bulky equipment can ______ firefighters as they climb narrow stairwells.", choices: ["facilitate", "bolster", "hamper", "enhance"], answer: 2, why: "Heavy gear slows movement in tight spaces." }
  ]},
  { word: "heterogeneous", pos: "adjective", def: "made up of different or varied parts", questions: [
    { s: "The city's population is highly ______, including immigrants from more than eighty countries.", choices: ["heterogeneous", "homogeneous", "insular", "uniform"], answer: 0, why: "People from eighty countries make a diverse population." },
    { s: "The rock sample was ______, containing grains of quartz, feldspar, and mica.", choices: ["homogeneous", "pristine", "heterogeneous", "uniform"], answer: 2, why: "Several different minerals make the sample varied." },
    { s: "Because the study's participants were so ______, the results may apply to many different groups.", choices: ["heterogeneous", "insular", "uniform", "homogeneous"], answer: 0, why: "Diverse participants make results broadly applicable." }
  ]},
  { word: "homogeneous", pos: "adjective", def: "of the same kind; uniform throughout", questions: [
    { s: "Milk is ______ after processing, so the cream no longer separates and rises to the top.", choices: ["disparate", "homogeneous", "heterogeneous", "erratic"], answer: 1, why: "Mixed so the cream doesn't separate means uniform throughout." },
    { s: "The small town was culturally ______, with nearly every family sharing the same religion and ancestry.", choices: ["disparate", "eclectic", "heterogeneous", "homogeneous"], answer: 3, why: "Shared religion and ancestry make the town uniform." },
    { s: "Critics warned that the study's ______ sample, made up entirely of college students, limited its conclusions.", choices: ["homogeneous", "heterogeneous", "disparate", "diverse"], answer: 0, why: "A sample of only college students lacks variety." }
  ]},
  { word: "hostile", pos: "adjective", def: "unfriendly or opposed; or harsh and unfavorable", questions: [
    { s: "The proposal received a ______ reception from residents, who packed the meeting to oppose it.", choices: ["gracious", "cordial", "benevolent", "hostile"], answer: 3, why: "Packing a meeting to oppose it is an unfriendly response." },
    { s: "Few plants can survive in such ______ conditions, with salty soil and almost no rain.", choices: ["temperate", "hostile", "benign", "hospitable"], answer: 1, why: "Salty soil and drought are harsh conditions." },
    { s: "The critic was openly ______ toward modern art, calling it a fraud.", choices: ["deferential", "receptive", "hostile", "indifferent"], answer: 2, why: "Calling it a fraud is openly antagonistic." }
  ]},
  { word: "illuminate", pos: "verb", def: "to light up; or to help explain or clarify", questions: [
    { s: "Letters discovered in the attic ______ the poet's early years, about which little had been known.", choices: ["distort", "illuminate", "obscure", "conceal"], answer: 1, why: "New letters shed light on a little-known period." },
    { s: "Lanterns ______ the narrow streets during the festival.", choices: ["darkened", "concealed", "illuminated", "obscured"], answer: 2, why: "Lanterns light up streets." },
    { s: "The professor used a simple analogy to ______ the complex theory for her students.", choices: ["illuminate", "obscure", "undermine", "complicate"], answer: 0, why: "An analogy helps clarify a theory." }
  ]},
  { word: "impartial", pos: "adjective", def: "treating all sides equally; fair", questions: [
    { s: "Judges must remain ______, setting aside personal opinions about the people involved.", choices: ["biased", "partisan", "subjective", "impartial"], answer: 3, why: "Setting aside personal opinions is fairness." },
    { s: "The dispute was settled by an ______ panel, none of whose members had ties to either company.", choices: ["ambivalent", "interested", "indulgent", "impartial"], answer: 3, why: "Members without ties to either side are unbiased." },
    { s: "Historians try to give ______ accounts, but their own backgrounds inevitably shape what they notice.", choices: ["biased", "subjective", "impartial", "partisan"], answer: 2, why: "The goal is fairness, even though backgrounds interfere." }
  ]},
  { word: "indifferent", pos: "adjective", def: "having no interest or concern; unconcerned", questions: [
    { s: "The cat remained ______ to the new toy, ignoring it completely.", choices: ["indifferent", "hostile", "receptive", "attentive"], answer: 0, why: "Ignoring something shows lack of interest." },
    { s: "Many voters were ______ about the local election, and turnout fell to a historic low.", choices: ["ambivalent", "indifferent", "zealous", "passionate"], answer: 1, why: "Low turnout reflects lack of concern." },
    { s: "The novel's narrator seems strangely ______ to the suffering around him, describing tragedies in a flat, bored tone.", choices: ["indifferent", "hostile", "sympathetic", "attentive"], answer: 0, why: "A flat, bored tone toward tragedy shows lack of concern." }
  ]},
  { word: "indispensable", pos: "adjective", def: "absolutely necessary", questions: [
    { s: "Water is ______ to life as we know it.", choices: ["incidental", "peripheral", "superfluous", "indispensable"], answer: 3, why: "Life cannot exist without water." },
    { s: "The guide's knowledge of the mountain passes proved ______; without her, the expedition would have been lost.", choices: ["superfluous", "indispensable", "negligible", "redundant"], answer: 1, why: "Being lost without her means she was essential." },
    { s: "Translators were ______ to the treaty talks, since none of the delegates spoke each other's language.", choices: ["incidental", "superfluous", "indispensable", "redundant"], answer: 2, why: "Talks could not happen without translators." }
  ]},
  { word: "infer", pos: "verb", def: "to conclude from evidence and reasoning rather than direct statement", questions: [
    { s: "From the wear on the stone steps, archaeologists ______ that the temple had been heavily visited for centuries.", choices: ["recited", "dictated", "inferred", "fabricated"], answer: 2, why: "Concluding heavy use from worn steps is inferring." },
    { s: "Readers can ______ the narrator's age from her references to events she remembers.", choices: ["infer", "dictate", "conceal", "assert"], answer: 0, why: "Working out age from clues is inference." },
    { s: "Because the letter was unsigned, scholars had to ______ its author from the handwriting and paper.", choices: ["proclaim", "infer", "dictate", "stipulate"], answer: 1, why: "Deducing authorship from clues is inferring." }
  ]},
  { word: "inhibit", pos: "verb", def: "to hold back, restrain, or slow down", questions: [
    { s: "Cold temperatures ______ the growth of bacteria, which is why refrigeration keeps food fresh longer.", choices: ["facilitate", "foster", "accelerate", "inhibit"], answer: 3, why: "Slowing bacterial growth keeps food fresh." },
    { s: "Fear of making mistakes can ______ language learners from speaking in class.", choices: ["compel", "encourage", "inhibit", "motivate"], answer: 2, why: "Fear holds learners back from speaking." },
    { s: "The drug works by ______ an enzyme that tumors need in order to grow.", choices: ["activating", "augmenting", "stimulating", "inhibiting"], answer: 3, why: "Blocking an enzyme tumors need stops their growth." }
  ]},
  { word: "initiate", pos: "verb", def: "to begin or set in motion", questions: [
    { s: "The governor ______ an investigation into the factory explosion the morning after it happened.", choices: ["abandoned", "initiated", "suspended", "concluded"], answer: 1, why: "Starting an investigation right after an event is initiating it." },
    { s: "A single spark can ______ a chain reaction in dry grass.", choices: ["initiate", "halt", "curtail", "extinguish"], answer: 0, why: "A spark sets a reaction in motion." },
    { s: "It was the smaller nation that ______ peace talks, sending envoys before the larger power had responded.", choices: ["rejected", "initiated", "concluded", "stalled"], answer: 1, why: "Sending envoys first shows it began the talks." }
  ]},
  { word: "intrinsic", pos: "adjective", def: "belonging naturally to something; essential", questions: [
    { s: "The philosopher argued that nature has ______ value, apart from its usefulness to humans.", choices: ["intrinsic", "extrinsic", "marginal", "superficial"], answer: 0, why: "Value apart from usefulness belongs to nature itself." },
    { s: "Students who find ______ motivation in learning, rather than working only for grades, tend to remember more.", choices: ["arbitrary", "extrinsic", "superficial", "intrinsic"], answer: 3, why: "Motivation from learning itself, not grades, is internal." },
    { s: "Gold has little ______ use, so its high price reflects mainly what people believe it is worth.", choices: ["perceived", "apparent", "intrinsic", "extrinsic"], answer: 2, why: "Contrast with belief-based value points to value inside gold itself." }
  ]},
  { word: "lucid", pos: "adjective", def: "clearly expressed and easy to understand; or thinking clearly", questions: [
    { s: "The textbook's ______ explanations make difficult topics accessible to beginners.", choices: ["obscure", "convoluted", "ambiguous", "lucid"], answer: 3, why: "Explanations that beginners can follow are clear." },
    { s: "Despite her illness, the elderly poet remained ______, dictating new verses until her final week.", choices: ["incoherent", "delirious", "lucid", "erratic"], answer: 2, why: "Dictating poetry shows a clear mind." },
    { s: "The judge's ______ ruling left no doubt about how the law should be applied in future cases.", choices: ["lucid", "ambiguous", "obscure", "tentative"], answer: 0, why: "A ruling that leaves no doubt is clearly expressed." }
  ]},
  { word: "mandate", pos: "noun", def: "an official order or authority to act, often given by voters", questions: [
    { s: "After winning by a landslide, the new president argued that voters had given him the ______ to reform the tax system.", choices: ["anomaly", "mandate", "pretext", "paradox"], answer: 1, why: "A landslide win gives authority to act." },
    { s: "A federal ______ required all new cars to include seat belts.", choices: ["paradox", "mandate", "anomaly", "suggestion"], answer: 1, why: "A requirement from the government is a mandate." },
    { s: "The agency's ______ is to protect endangered species, not to promote tourism.", choices: ["mandate", "anomaly", "paradox", "hypothesis"], answer: 0, why: "An agency's official assigned duty is its mandate." }
  ]},
  { word: "manifest", pos: "verb", def: "to show or display clearly; to become evident", questions: [
    { s: "The disease may not ______ itself until years after infection.", choices: ["suppress", "conceal", "manifest", "disguise"], answer: 2, why: "Symptoms appearing later means the disease shows itself then." },
    { s: "Her talent for mathematics ______ itself early, when she taught herself algebra at age eight.", choices: ["suppressed", "concealed", "diminished", "manifested"], answer: 3, why: "Teaching herself algebra clearly displayed her talent." },
    { s: "Tensions between the two groups ______ in a series of heated public debates.", choices: ["abated", "dissipated", "subsided", "manifested"], answer: 3, why: "Heated debates are visible signs of tension." }
  ]},
  { word: "mediate", pos: "verb", def: "to intervene to help settle a dispute", questions: [
    { s: "A retired judge agreed to ______ between the two companies to avoid a lengthy lawsuit.", choices: ["mediate", "retaliate", "compete", "litigate"], answer: 0, why: "Helping disputing sides settle outside court is mediating." },
    { s: "The neighboring country offered to ______ the border dispute, hosting talks at its capital.", choices: ["instigate", "mediate", "exacerbate", "escalate"], answer: 1, why: "Hosting talks to settle a dispute is mediation." },
    { s: "Teachers were trained to ______ conflicts among students before they turned into fights.", choices: ["incite", "provoke", "mediate", "escalate"], answer: 2, why: "Helping students resolve conflicts is mediating." }
  ]},
  { word: "modest", pos: "adjective", def: "limited in size or amount; or not boastful", questions: [
    { s: "The tax cut produced only ______ economic growth, far below what its supporters had promised.", choices: ["robust", "explosive", "dramatic", "modest"], answer: 3, why: "Far below promises means limited growth." },
    { s: "Despite winning the prize, the scientist remained ______, crediting her students for the discovery.", choices: ["arrogant", "presumptuous", "modest", "boastful"], answer: 2, why: "Crediting others shows humility." },
    { s: "The family lived in a ______ house, with two small bedrooms and a tiny garden.", choices: ["lavish", "modest", "palatial", "sprawling"], answer: 1, why: "A small house with a tiny garden is modest." }
  ]},
  { word: "notion", pos: "noun", def: "an idea, belief, or concept", questions: [
    { s: "The ______ that the sun revolves around the earth was widely accepted for centuries.", choices: ["notion", "mandate", "certainty", "consensus"], answer: 0, why: "An accepted but mistaken idea is a notion." },
    { s: "The essay challenges the ______ that creativity declines with age, citing artists who did their best work after sixty.", choices: ["anomaly", "mandate", "notion", "precedent"], answer: 2, why: "Challenging a belief means challenging a notion." },
    { s: "Early settlers had little ______ of how harsh the winters would be.", choices: ["mandate", "incentive", "bias", "notion"], answer: 3, why: "Having little idea of something means little notion." }
  ]},
  { word: "ostensible", pos: "adjective", def: "stated or appearing to be true, but not necessarily so", questions: [
    { s: "The ______ purpose of the trip was to study birds, but the diplomat was actually negotiating a secret treaty.", choices: ["genuine", "ostensible", "intrinsic", "actual"], answer: 1, why: "A stated purpose that hides the real one is ostensible." },
    { s: "Although the law's ______ goal was public safety, critics argued it was really meant to silence protesters.", choices: ["ostensible", "intrinsic", "genuine", "explicit"], answer: 0, why: "A claimed goal masking a hidden one is ostensible." },
    { s: "The company's ______ reason for closing the plant was rising costs, though the plant had been profitable.", choices: ["ostensible", "definitive", "inherent", "genuine"], answer: 0, why: "A profitable plant suggests the stated reason was not the real one." }
  ]},
  { word: "paramount", pos: "adjective", def: "more important than anything else; supreme", questions: [
    { s: "For the engineers designing the bridge, safety was ______; cost and appearance came second.", choices: ["marginal", "paramount", "negligible", "incidental"], answer: 1, why: "Coming before everything else means supremely important." },
    { s: "The general considered secrecy ______ and refused to share plans even with his officers.", choices: ["superfluous", "trivial", "paramount", "negligible"], answer: 2, why: "Refusing to share plans shows secrecy mattered most." },
    { s: "In a crisis, clear communication is ______, since confusion can cost lives.", choices: ["trivial", "superfluous", "marginal", "paramount"], answer: 3, why: "When lives depend on it, communication is most important." }
  ]},
  { word: "partisan", pos: "adjective", def: "strongly supporting one party or side, often without fair judgment", questions: [
    { s: "The vote split along ______ lines, with every member of each party voting with their colleagues.", choices: ["impartial", "arbitrary", "neutral", "partisan"], answer: 3, why: "Voting strictly by party is partisan." },
    { s: "Critics dismissed the report as ______, noting that it was funded by one of the campaigns.", choices: ["impartial", "partisan", "objective", "neutral"], answer: 1, why: "Funding by a campaign suggests a one-sided report." },
    { s: "The historian warned that ______ accounts of the war, written by supporters of each side, must be read with care.", choices: ["partisan", "comprehensive", "impartial", "objective"], answer: 0, why: "Accounts by each side's supporters are biased." }
  ]},
  { word: "perpetuate", pos: "verb", def: "to make something continue indefinitely", questions: [
    { s: "Critics argue that the film ______ harmful stereotypes about rural communities.", choices: ["refutes", "dispels", "perpetuates", "undermines"], answer: 2, why: "Repeating stereotypes keeps them alive." },
    { s: "Without new laws, the unfair system would simply ______ itself from one generation to the next.", choices: ["terminate", "perpetuate", "undermine", "dismantle"], answer: 1, why: "A system continuing across generations perpetuates itself." },
    { s: "Myths about the explorer were ______ by textbooks that copied each other's mistakes.", choices: ["refuted", "dispelled", "debunked", "perpetuated"], answer: 3, why: "Copying mistakes kept the myths alive." }
  ]},
  { word: "persistent", pos: "adjective", def: "continuing firmly or for a long time despite difficulty", questions: [
    { s: "Her ______ efforts to contact the agency finally paid off after six months of letters and calls.", choices: ["sporadic", "tentative", "persistent", "halfhearted"], answer: 2, why: "Six months of continuous effort is persistence." },
    { s: "A ______ cough lasting more than three weeks should be checked by a doctor.", choices: ["persistent", "sporadic", "transient", "fleeting"], answer: 0, why: "A cough lasting weeks continues for a long time." },
    { s: "Despite decades of effort, the gap in test scores between the two districts has proven ______.", choices: ["negligible", "persistent", "transient", "ephemeral"], answer: 1, why: "A gap lasting decades is persistent." }
  ]},
  { word: "pervasive", pos: "adjective", def: "spreading widely throughout an area or group", questions: [
    { s: "The smell of smoke was ______, seeping into every room of the house.", choices: ["faint", "negligible", "pervasive", "sporadic"], answer: 2, why: "Reaching every room means spread throughout." },
    { s: "Corruption had become so ______ in the agency that even junior clerks demanded bribes.", choices: ["pervasive", "marginal", "negligible", "sporadic"], answer: 0, why: "Even junior clerks involved shows corruption spread everywhere." },
    { s: "Themes of loss are ______ in the poet's work, appearing in nearly every poem she wrote.", choices: ["absent", "marginal", "sporadic", "pervasive"], answer: 3, why: "Appearing in nearly every poem means widespread." }
  ]},
  { word: "poignant", pos: "adjective", def: "evoking a strong sense of sadness or regret", questions: [
    { s: "The film's most ______ scene shows the elderly soldier reading letters from friends who died in the war.", choices: ["mundane", "comical", "poignant", "trivial"], answer: 2, why: "Letters from dead friends evoke deep sadness." },
    { s: "The museum displays ______ reminders of the shipwreck, including a child's shoe found on the ocean floor.", choices: ["mundane", "poignant", "trivial", "whimsical"], answer: 1, why: "A child's shoe from a wreck is deeply moving." },
    { s: "Her farewell speech was so ______ that many in the audience were moved to tears.", choices: ["poignant", "perfunctory", "whimsical", "mundane"], answer: 0, why: "Moving people to tears shows emotional power." }
  ]},
  { word: "precarious", pos: "adjective", def: "not securely held; dangerously unstable", questions: [
    { s: "The climbers made camp on a ______ ledge barely wide enough for their tents.", choices: ["secure", "spacious", "stable", "precarious"], answer: 3, why: "A barely wide enough ledge is dangerously unstable." },
    { s: "Many gig workers live in ______ financial situations, unsure whether they will earn enough each month.", choices: ["robust", "stable", "precarious", "secure"], answer: 2, why: "Uncertainty about income is a precarious position." },
    { s: "The coalition's majority was ______, depending on the votes of two unpredictable members.", choices: ["robust", "substantial", "secure", "precarious"], answer: 3, why: "Depending on two unpredictable votes is unstable." }
  ]},
  { word: "precedent", pos: "noun", def: "an earlier event or decision used as an example for later ones", questions: [
    { s: "The court's ruling set the ______ that lower courts would follow for decades.", choices: ["precedent", "anomaly", "paradox", "hypothesis"], answer: 0, why: "A ruling that later courts follow sets a precedent." },
    { s: "There is no ______ for such a large migration of the species; nothing like it has ever been recorded.", choices: ["incentive", "precedent", "consensus", "mandate"], answer: 1, why: "Nothing like it before means no earlier example." },
    { s: "Officials worried that granting one exception would become the ______ cited in hundreds of similar requests.", choices: ["precedent", "discrepancy", "anomaly", "paradox"], answer: 0, why: "One exception can become an example others cite." }
  ]},
  { word: "predominant", pos: "adjective", def: "present as the strongest or main element", questions: [
    { s: "Oak is the ______ tree in the forest, making up nearly two-thirds of its canopy.", choices: ["marginal", "obscure", "predominant", "negligible"], answer: 2, why: "Two-thirds of the canopy makes oak the main tree." },
    { s: "Fear was the ______ emotion among the townspeople as the floodwaters rose.", choices: ["marginal", "predominant", "negligible", "incidental"], answer: 1, why: "The main feeling as floods rose was fear." },
    { s: "Although several languages are spoken in the region, Spanish remains ______ in schools and government.", choices: ["negligible", "marginal", "obscure", "predominant"], answer: 3, why: "'Although' others exist, Spanish is the main language." }
  ]},
  { word: "presumptuous", pos: "adjective", def: "failing to observe limits; overly bold or assuming", questions: [
    { s: "It would be ______ to announce victory before all the votes have been counted.", choices: ["tentative", "prudent", "presumptuous", "modest"], answer: 2, why: "Claiming victory too early oversteps limits." },
    { s: "The new employee's ______ suggestion that the company's founder retire offended many of his colleagues.", choices: ["deferential", "tentative", "modest", "presumptuous"], answer: 3, why: "A newcomer telling the founder to retire is overly bold." },
    { s: "The scientist thought it ______ to name the species after herself before her findings were reviewed.", choices: ["modest", "presumptuous", "deferential", "prudent"], answer: 1, why: "Honoring oneself prematurely is overly bold." }
  ]},
  { word: "proliferate", pos: "verb", def: "to increase rapidly in number", questions: [
    { s: "After the law changed, coffee shops ______ across the city, with dozens opening in a single year.", choices: ["proliferated", "dwindled", "stagnated", "diminished"], answer: 0, why: "Dozens opening in a year is rapid growth." },
    { s: "Cancer cells ______ uncontrollably, crowding out healthy tissue.", choices: ["diminish", "stagnate", "proliferate", "atrophy"], answer: 2, why: "Uncontrolled multiplication is proliferation." },
    { s: "Misinformation can ______ quickly on social media, where false claims are shared millions of times.", choices: ["proliferate", "dwindle", "stagnate", "abate"], answer: 0, why: "Claims shared millions of times spread rapidly." }
  ]},
  { word: "prudent", pos: "adjective", def: "acting with care and thought for the future", questions: [
    { s: "It would be ______ to save some of the bonus rather than spending it all at once.", choices: ["frivolous", "impetuous", "reckless", "prudent"], answer: 3, why: "Saving for the future is careful and wise." },
    { s: "Given the storm warnings, the captain made the ______ decision to stay in port.", choices: ["impulsive", "prudent", "reckless", "rash"], answer: 1, why: "Staying safe in port during a storm is wise caution." },
    { s: "Investors who had been ______ during the boom suffered far less when the market crashed.", choices: ["complacent", "prudent", "extravagant", "reckless"], answer: 1, why: "Being careful in good times protects against crashes." }
  ]},
  { word: "rudimentary", pos: "adjective", def: "basic or undeveloped; involving only the simplest elements", questions: [
    { s: "The early airplane had only ______ controls: a lever, two pedals, and no instruments.", choices: ["rudimentary", "sophisticated", "intricate", "elaborate"], answer: 0, why: "A lever and pedals with no instruments are basic controls." },
    { s: "Although she had only a ______ knowledge of French, the traveler managed to find her way around Paris.", choices: ["thorough", "comprehensive", "profound", "rudimentary"], answer: 3, why: "'Although... managed' implies her knowledge was basic." },
    { s: "Some snakes have ______ hind legs, tiny remnants inherited from their four-legged ancestors.", choices: ["robust", "functional", "rudimentary", "elaborate"], answer: 2, why: "Tiny remnants are undeveloped structures." }
  ]},
  { word: "reticent", pos: "adjective", def: "not revealing one's thoughts or feelings readily; reserved", questions: [
    { s: "The famously ______ author rarely gave interviews and never discussed her private life.", choices: ["garrulous", "reticent", "candid", "forthcoming"], answer: 1, why: "Rarely speaking about herself shows reserve." },
    { s: "Witnesses were ______ about what they had seen, fearing retaliation from the gang.", choices: ["reticent", "candid", "voluble", "forthcoming"], answer: 0, why: "Fear of retaliation makes witnesses reluctant to speak." },
    { s: "Though usually ______ in meetings, the engineer spoke at length when the safety of the bridge was questioned.", choices: ["garrulous", "talkative", "reticent", "candid"], answer: 2, why: "'Though usually' sets up contrast with speaking at length." }
  ]},
  { word: "revere", pos: "verb", def: "to feel deep respect or admiration for", questions: [
    { s: "Many musicians ______ the composer, calling her the greatest of her generation.", choices: ["disdain", "disparage", "dismiss", "revere"], answer: 3, why: "Calling her the greatest shows deep respect." },
    { s: "In many cultures, ancestors are ______ and honored with yearly ceremonies.", choices: ["scorned", "disparaged", "neglected", "revered"], answer: 3, why: "Being honored with ceremonies reflects deep respect." },
    { s: "Although he is now ______ as a national hero, the general was widely criticized during his lifetime.", choices: ["denounced", "revered", "disparaged", "scorned"], answer: 1, why: "'Although... criticized' contrasts with present admiration." }
  ]},
  { word: "scrupulous", pos: "adjective", def: "very careful to do things correctly and honestly", questions: [
    { s: "The accountant was ______ in her work, double-checking every figure before submitting a report.", choices: ["scrupulous", "careless", "negligent", "cursory"], answer: 0, why: "Double-checking every figure shows extreme care." },
    { s: "Known for ______ honesty, the shopkeeper once chased a customer down the street to return extra change.", choices: ["dubious", "selective", "scrupulous", "questionable"], answer: 2, why: "Returning extra change shows strict honesty." },
    { s: "The editor's ______ attention to sources meant that every quotation in the book was verified.", choices: ["scrupulous", "haphazard", "cursory", "perfunctory"], answer: 0, why: "Verifying every quotation is very careful work." }
  ]},
  { word: "sporadic", pos: "adjective", def: "occurring at irregular intervals or only in a few places", questions: [
    { s: "Fighting along the border was ______, with weeks of calm broken by sudden skirmishes.", choices: ["pervasive", "sporadic", "incessant", "constant"], answer: 1, why: "Weeks of calm between skirmishes means irregular fighting." },
    { s: "The village received only ______ mail delivery during the winter, when snow often closed the roads.", choices: ["constant", "reliable", "regular", "sporadic"], answer: 3, why: "Closed roads make deliveries irregular." },
    { s: "Records from the period are ______, so historians must piece together events from scattered documents.", choices: ["exhaustive", "continuous", "sporadic", "comprehensive"], answer: 2, why: "Scattered documents mean records are patchy." }
  ]},
  { word: "stagnant", pos: "adjective", def: "not flowing or moving; showing no activity or growth", questions: [
    { s: "Mosquitoes breed in ______ water, such as puddles and abandoned tires.", choices: ["turbulent", "volatile", "stagnant", "flowing"], answer: 2, why: "Puddles hold still, unmoving water." },
    { s: "Wages remained ______ for a decade even as prices rose steadily.", choices: ["volatile", "stagnant", "erratic", "robust"], answer: 1, why: "Wages not growing while prices rise were stagnant." },
    { s: "The once-lively art scene had grown ______, with the same few artists showing the same kind of work year after year.", choices: ["innovative", "volatile", "dynamic", "stagnant"], answer: 3, why: "Nothing new year after year shows lack of growth." }
  ]},
  { word: "static", pos: "adjective", def: "lacking movement, action, or change", questions: [
    { s: "Critics complained that the play was too ______, with characters who sat and talked but never changed.", choices: ["static", "volatile", "dynamic", "erratic"], answer: 0, why: "Characters who never change make a play static." },
    { s: "The population of the island remained ______ for centuries, neither growing nor shrinking.", choices: ["fluctuating", "erratic", "static", "volatile"], answer: 2, why: "Neither growing nor shrinking means unchanging." },
    { s: "Rather than treating culture as ______, the anthropologist emphasizes how traditions constantly evolve.", choices: ["fluid", "static", "dynamic", "evolving"], answer: 1, why: "Contrast with constant evolution calls for unchanging." }
  ]},
  { word: "subordinate", pos: "adjective", def: "lower in rank or importance", questions: [
    { s: "In the old army, junior officers were strictly ______ to their colonels and could not question orders.", choices: ["equivalent", "superior", "indifferent", "subordinate"], answer: 3, why: "Being unable to question orders shows lower rank." },
    { s: "For the novelist, plot was ______ to character; she cared more about who people were than what happened to them.", choices: ["subordinate", "superior", "paramount", "integral"], answer: 0, why: "Caring more about character makes plot less important." },
    { s: "The court ruled that local laws are ______ to the national constitution and cannot contradict it.", choices: ["superior", "indifferent", "impervious", "subordinate"], answer: 3, why: "Laws that cannot contradict the constitution rank below it." }
  ]},
  { word: "subtle", pos: "adjective", def: "so slight or delicate as to be difficult to notice; or clever and indirect", questions: [
    { s: "The differences between the two paintings are ______, visible only under a magnifying glass.", choices: ["overt", "glaring", "subtle", "conspicuous"], answer: 2, why: "Visible only under magnification means hard to notice." },
    { s: "The author's criticism of the king is ______, hidden in jokes that seem harmless at first.", choices: ["blatant", "subtle", "explicit", "overt"], answer: 1, why: "Criticism hidden in harmless jokes is indirect." },
    { s: "Wine experts claim to detect ______ flavors, such as hints of vanilla and leather, that most drinkers miss.", choices: ["subtle", "overpowering", "conspicuous", "glaring"], answer: 0, why: "Flavors most people miss are faint." }
  ]},
  { word: "superficial", pos: "adjective", def: "existing only on the surface; not thorough or deep", questions: [
    { s: "Fortunately, the cut was ______ and healed within a few days.", choices: ["severe", "chronic", "superficial", "profound"], answer: 2, why: "A cut that heals quickly is shallow." },
    { s: "The review offered only a ______ analysis, summarizing the plot without examining its themes.", choices: ["superficial", "profound", "nuanced", "comprehensive"], answer: 0, why: "Summarizing without examining is surface-level." },
    { s: "Despite ______ similarities, such as their size and color, the two beetles belong to different families.", choices: ["intrinsic", "superficial", "fundamental", "profound"], answer: 1, why: "Size and color are surface traits, unlike deep classification." }
  ]},
  { word: "supplant", pos: "verb", def: "to take the place of; to replace", questions: [
    { s: "Streaming services have largely ______ video rental stores.", choices: ["bolstered", "augmented", "emulated", "supplanted"], answer: 3, why: "Streaming replaced rental stores." },
    { s: "The new governor feared that her ambitious deputy was plotting to ______ her.", choices: ["endorse", "supplant", "emulate", "bolster"], answer: 1, why: "An ambitious rival plots to replace her." },
    { s: "Some ecologists fear that the invasive grass will ______ native plants across the prairie.", choices: ["nourish", "bolster", "emulate", "supplant"], answer: 3, why: "Invasive species replace native ones." }
  ]},
  { word: "susceptible", pos: "adjective", def: "likely to be affected or harmed by something", questions: [
    { s: "Infants are especially ______ to dehydration because their bodies contain a high percentage of water.", choices: ["susceptible", "immune", "impervious", "resistant"], answer: 0, why: "High water content makes infants vulnerable." },
    { s: "The old wooden bridge was ______ to rot, so it required frequent inspection.", choices: ["immune", "impervious", "susceptible", "resistant"], answer: 2, why: "Requiring inspection implies vulnerability to rot." },
    { s: "Researchers found that tired people are more ______ to persuasion by misleading advertisements.", choices: ["averse", "resistant", "susceptible", "impervious"], answer: 2, why: "Being easily influenced is being susceptible." }
  ]},
  { word: "tangible", pos: "adjective", def: "real and able to be seen or measured; concrete", questions: [
    { s: "The program produced ______ results: test scores rose by twenty percent in two years.", choices: ["tangible", "abstract", "elusive", "hypothetical"], answer: 0, why: "Measurable score increases are concrete results." },
    { s: "Investors wanted ______ evidence of progress, not just optimistic promises.", choices: ["speculative", "abstract", "hypothetical", "tangible"], answer: 3, why: "Contrast with promises calls for concrete evidence." },
    { s: "Unlike ______ property such as land, ideas can be shared without being used up.", choices: ["intangible", "tangible", "hypothetical", "abstract"], answer: 1, why: "Land is physical, concrete property." }
  ]},
  { word: "temper", pos: "verb", def: "to moderate or soften something", questions: [
    { s: "The editor urged the author to ______ her harsh criticism of the mayor so the article would seem fair.", choices: ["exacerbate", "augment", "temper", "intensify"], answer: 2, why: "Seeming fair requires softening harsh criticism." },
    { s: "Their excitement about the discovery was ______ by the realization that the results might not be repeatable.", choices: ["heightened", "tempered", "augmented", "bolstered"], answer: 1, why: "Doubts about results moderate excitement." },
    { s: "Ocean breezes ______ the island's climate, keeping summers cooler than on the mainland.", choices: ["exacerbate", "intensify", "augment", "temper"], answer: 3, why: "Breezes moderate extreme heat." }
  ]},
  { word: "transient", pos: "adjective", def: "lasting only a short time; temporary", questions: [
    { s: "The drug's side effects are usually ______, fading within a few hours.", choices: ["transient", "permanent", "chronic", "persistent"], answer: 0, why: "Fading within hours means temporary." },
    { s: "The town's ______ population of seasonal workers doubles in summer and disappears by October.", choices: ["transient", "static", "permanent", "indigenous"], answer: 0, why: "Workers who leave by October are temporary residents." },
    { s: "The economist argued that the rise in unemployment was ______, caused by a brief disruption rather than a lasting change.", choices: ["chronic", "structural", "transient", "permanent"], answer: 2, why: "Contrast with a lasting change calls for temporary." }
  ]},
  { word: "uniform", pos: "adjective", def: "the same in all cases; not varying", questions: [
    { s: "The factory's bricks are ______ in size, so builders can lay them quickly without adjusting.", choices: ["disparate", "irregular", "erratic", "uniform"], answer: 3, why: "Bricks of identical size are uniform." },
    { s: "Rather than applying ______ rules to every school, the state let each district set its own policies.", choices: ["disparate", "uniform", "divergent", "idiosyncratic"], answer: 1, why: "Contrast with district-by-district rules calls for identical ones." },
    { s: "The temperature inside the cave remains nearly ______ throughout the year.", choices: ["sporadic", "uniform", "volatile", "erratic"], answer: 1, why: "A steady year-round temperature is unvarying." }
  ]},
  { word: "unwarranted", pos: "adjective", def: "not justified or authorized", questions: [
    { s: "The scientist argued that public fears about the new crops were ______, since years of testing had found no harm.", choices: ["justified", "legitimate", "unwarranted", "warranted"], answer: 2, why: "Years of testing showing no harm makes the fears unjustified." },
    { s: "Civil liberties groups protested the ______ searches of homes without court approval.", choices: ["unwarranted", "legitimate", "sanctioned", "authorized"], answer: 0, why: "Searches without court approval are unauthorized." },
    { s: "The editor removed several ______ assumptions from the article, such as the claim that all teenagers dislike reading.", choices: ["substantiated", "plausible", "justified", "unwarranted"], answer: 3, why: "A sweeping unsupported claim is unjustified." }
  ]},
  { word: "verify", pos: "verb", def: "to make sure or demonstrate that something is true or accurate", questions: [
    { s: "Before publishing the photograph, the newspaper hired an expert to ______ that it had not been altered.", choices: ["speculate", "allege", "assume", "verify"], answer: 3, why: "Hiring an expert confirms the truth." },
    { s: "Scientists in three countries ______ the results by repeating the experiment independently.", choices: ["embellished", "verified", "disregarded", "fabricated"], answer: 1, why: "Repeating an experiment confirms its results." },
    { s: "Election officials must ______ each voter's identity before issuing a ballot.", choices: ["conceal", "presume", "verify", "disregard"], answer: 2, why: "Checking identity confirms it is accurate." }
  ]},
  { word: "viable", pos: "adjective", def: "capable of working successfully; workable", questions: [
    { s: "Wind power has become an economically ______ alternative to coal in many regions.", choices: ["viable", "precarious", "arbitrary", "obsolete"], answer: 0, why: "An alternative that works economically is viable." },
    { s: "The frozen seeds were still ______ after fifty years and sprouted when planted.", choices: ["dormant", "viable", "defunct", "barren"], answer: 1, why: "Seeds that sprout are capable of living." },
    { s: "Without new investors, the struggling newspaper was no longer ______.", choices: ["prominent", "lucrative", "viable", "robust"], answer: 2, why: "Lacking funding, the paper could not survive." }
  ]},
  { word: "wary", pos: "adjective", def: "cautious about possible dangers or problems", questions: [
    { s: "Having been cheated before, the farmers were ______ of traveling salesmen.", choices: ["enamored", "trusting", "reliant", "wary"], answer: 3, why: "Past cheating makes them cautious." },
    { s: "Deer remain ______ even while grazing, lifting their heads at every sound.", choices: ["wary", "oblivious", "complacent", "indifferent"], answer: 0, why: "Watching for every sound shows caution." },
    { s: "Scientists are ______ of drawing conclusions from a single study, preferring to wait for replication.", choices: ["confident", "fond", "wary", "enamored"], answer: 2, why: "Preferring to wait shows caution." }
  ]},
  { word: "yield", pos: "verb", def: "to produce or provide; or to give way", questions: [
    { s: "The new variety of rice ______ twice as much grain per acre as older types.", choices: ["consumes", "yields", "withholds", "depletes"], answer: 1, why: "A crop produces grain; that is its yield." },
    { s: "After weeks of protest, the government ______ to demands for an independent inquiry.", choices: ["yielded", "retaliated", "adhered", "objected"], answer: 0, why: "Giving in to demands is yielding." },
    { s: "The excavation ______ hundreds of artifacts, including coins, tools, and pottery.", choices: ["withheld", "depleted", "concealed", "yielded"], answer: 3, why: "The dig produced artifacts." }
  ]},
  { word: "check", pos: "verb", def: "to restrain or limit; or to examine for accuracy", questions: [
    { s: "The framers of the constitution designed each branch of government to ______ the power of the others.", choices: ["bolster", "augment", "check", "emulate"], answer: 2, why: "Branches limit one another's power." },
    { s: "Introducing ladybugs helped ______ the spread of aphids in the greenhouse.", choices: ["facilitate", "check", "accelerate", "foster"], answer: 1, why: "Ladybugs restrain aphids by eating them." },
    { s: "Before submitting the essay, she asked a friend to ______ her citations for errors.", choices: ["check", "embellish", "fabricate", "obscure"], answer: 0, why: "Looking for errors means examining for accuracy." }
  ]},
  { word: "sanction", pos: "verb", def: "to give official permission or approval; or to impose a penalty on", questions: [
    { s: "The league refused to ______ the match because the field did not meet safety standards.", choices: ["postpone", "contest", "forfeit", "sanction"], answer: 3, why: "The league declined to officially approve the match." },
    { s: "The United Nations voted to ______ the country for violating the arms treaty, restricting its trade.", choices: ["reward", "sanction", "endorse", "commend"], answer: 1, why: "Restricting trade as punishment is a sanction." },
    { s: "The church never officially ______ the festival, though many priests quietly attended.", choices: ["sanctioned", "denounced", "prohibited", "condemned"], answer: 0, why: "'Though priests attended' contrasts with lack of official approval." }
  ]},
  { word: "abstract", pos: "adjective", def: "existing as an idea rather than a physical or concrete thing", questions: [
    { s: "Justice is an ______ concept, but courts must apply it to concrete cases.", choices: ["evident", "explicit", "abstract", "empirical"], answer: 2, why: "'But... concrete cases' contrasts with an idea-based concept." },
    { s: "Young children often struggle with ______ reasoning, so teachers use blocks to illustrate numbers.", choices: ["tangible", "concrete", "empirical", "abstract"], answer: 3, why: "Blocks make non-physical ideas concrete." },
    { s: "The philosopher's argument was so ______ that students asked for real-life examples.", choices: ["abstract", "pragmatic", "concrete", "tangible"], answer: 0, why: "Asking for real-life examples implies the argument was theoretical." }
  ]},
  { word: "acute", pos: "adjective", def: "severe or intense; or sharp and perceptive", questions: [
    { s: "The drought caused ______ water shortages, forcing the city to ration supplies.", choices: ["marginal", "modest", "acute", "negligible"], answer: 2, why: "Rationing implies severe shortages." },
    { s: "Owls have ______ hearing, allowing them to locate mice beneath the snow.", choices: ["negligible", "deficient", "rudimentary", "acute"], answer: 3, why: "Finding prey under snow requires sharp hearing." },
    { s: "The novelist is an ______ observer of human behavior, capturing small gestures that reveal character.", choices: ["obtuse", "acute", "oblivious", "indifferent"], answer: 1, why: "Noticing small revealing gestures shows keen perception." }
  ]},
  { word: "address", pos: "verb", def: "to deal with or attempt to solve a problem; or to speak to", questions: [
    { s: "The new law aims to ______ the shortage of affordable housing by funding construction.", choices: ["exacerbate", "address", "perpetuate", "ignore"], answer: 1, why: "Funding construction tackles the shortage." },
    { s: "The report fails to ______ the most obvious objection: that the data were collected only in summer.", choices: ["address", "raise", "anticipate", "overlook"], answer: 0, why: "A report fails by not dealing with an objection." },
    { s: "The president will ______ the nation tonight to explain the new policy.", choices: ["avoid", "dismiss", "evade", "address"], answer: 3, why: "Speaking to the nation is addressing it." }
  ]},
  { word: "appreciate", pos: "verb", def: "to recognize the full worth of; or to increase in value", questions: [
    { s: "Only after studying physics did she ______ how difficult the moon landing had been.", choices: ["disregard", "diminish", "appreciate", "exaggerate"], answer: 2, why: "Studying physics helped her fully understand the difficulty." },
    { s: "Homes near the new train station ______ rapidly, gaining a third of their value in two years.", choices: ["stagnated", "depreciated", "appreciated", "deteriorated"], answer: 2, why: "Gaining value means appreciating." },
    { s: "Critics did not ______ the poet's experimental style until decades after her death.", choices: ["appreciate", "disparage", "dismiss", "imitate"], answer: 0, why: "Recognizing worth only later is coming to appreciate it." }
  ]},
  { word: "capitalize", pos: "verb", def: "to take advantage of an opportunity", questions: [
    { s: "The startup quickly ______ on the trend, releasing an app that matched the new demand.", choices: ["frowned", "capitalized", "reflected", "faltered"], answer: 1, why: "Releasing an app to meet demand takes advantage of a trend." },
    { s: "The underdog team ______ on every mistake its opponent made and won by two goals.", choices: ["dwelled", "frowned", "faltered", "capitalized"], answer: 3, why: "Turning opponent mistakes into goals is taking advantage." },
    { s: "To ______ on the region's natural beauty, the town invested in hiking trails and lodges.", choices: ["capitalize", "falter", "dwell", "frown"], answer: 0, why: "Investing in trails takes advantage of natural assets." }
  ]},
  { word: "champion", pos: "verb", def: "to fight for or vigorously support a cause or person", questions: [
    { s: "For forty years, the lawyer ______ the rights of migrant farmworkers, taking their cases for free.", choices: ["undermined", "championed", "disregarded", "disparaged"], answer: 1, why: "Taking cases for free shows vigorous support." },
    { s: "Early feminists ______ women's right to attend university, organizing petitions and public lectures.", choices: ["disparaged", "opposed", "championed", "lamented"], answer: 2, why: "Organizing petitions supports the cause." },
    { s: "The critic ______ the young novelist's work at a time when most reviewers ignored it.", choices: ["dismissed", "overlooked", "disparaged", "championed"], answer: 3, why: "'At a time when most ignored it' contrasts with strong support." }
  ]},
  { word: "compromise", pos: "verb", def: "to weaken or put at risk; or to settle by mutual concession", questions: [
    { s: "A single leaked password could ______ the security of the entire network.", choices: ["fortify", "bolster", "compromise", "reinforce"], answer: 2, why: "A leaked password puts security at risk." },
    { s: "Unable to agree on a full week of vacation, the two sides ______ on three extra days.", choices: ["retaliated", "compromised", "insisted", "deviated"], answer: 1, why: "Settling in the middle is a mutual concession." },
    { s: "The scientist refused to ______ her integrity by altering data to please the study's funders.", choices: ["compromise", "bolster", "uphold", "validate"], answer: 0, why: "Altering data would weaken her integrity." }
  ]},
  { word: "conspicuous", pos: "adjective", def: "standing out so as to be clearly visible; attracting notice", questions: [
    { s: "Her bright red coat made her ______ among the crowd of gray suits.", choices: ["obscure", "inconspicuous", "indistinguishable", "conspicuous"], answer: 3, why: "A red coat among gray stands out." },
    { s: "The new skyscraper is ______ from miles away, dominating the city skyline.", choices: ["conspicuous", "subtle", "obscure", "negligible"], answer: 0, why: "Visible from miles away means highly noticeable." },
    { s: "The report's ______ omission of the accident, which everyone knew about, raised suspicions.", choices: ["trivial", "negligible", "conspicuous", "subtle"], answer: 2, why: "Leaving out something everyone knew attracts notice." }
  ]},
  { word: "credible", pos: "adjective", def: "able to be believed; convincing", questions: [
    { s: "The jury found the witness ______, since her account matched the security footage exactly.", choices: ["implausible", "evasive", "dubious", "credible"], answer: 3, why: "Matching the footage makes her believable." },
    { s: "Without ______ sources, the article's claims were impossible to verify.", choices: ["partisan", "credible", "dubious", "anonymous"], answer: 1, why: "Believable sources are needed to verify claims." },
    { s: "For deterrence to work, a threat must be ______: the opponent must believe it will actually be carried out.", choices: ["credible", "tentative", "implausible", "hollow"], answer: 0, why: "The threat must be believable to deter." }
  ]},
  { word: "cursory", pos: "adjective", def: "hasty and therefore not thorough or detailed", questions: [
    { s: "A ______ glance at the contract missed the clause that later cost the company millions.", choices: ["painstaking", "meticulous", "thorough", "cursory"], answer: 3, why: "A quick look missed an important clause." },
    { s: "The inspector's ______ examination took only five minutes and overlooked several cracks.", choices: ["scrupulous", "meticulous", "cursory", "exhaustive"], answer: 2, why: "Five minutes and missed cracks means hasty." },
    { s: "Even a ______ reading of the novel reveals its debt to earlier ghost stories.", choices: ["rigorous", "cursory", "thorough", "painstaking"], answer: 1, why: "'Even' a quick reading reveals it, so the debt is obvious." }
  ]},
  { word: "dubious", pos: "adjective", def: "hesitant or doubtful; or not to be relied upon", questions: [
    { s: "The company's ______ claim that its supplement cures all diseases drew warnings from regulators.", choices: ["dubious", "plausible", "substantiated", "credible"], answer: 0, why: "A claim to cure everything is highly doubtful." },
    { s: "Many scientists were ______ about the cold fusion results, which no other lab could reproduce.", choices: ["enamored", "dubious", "confident", "convinced"], answer: 1, why: "Results no one could reproduce cause doubt." },
    { s: "The painting's origins are ______; its provenance records contain several gaps and forgeries.", choices: ["indisputable", "credible", "definitive", "dubious"], answer: 3, why: "Gaps and forgeries make its history unreliable." }
  ]},
  { word: "dispel", pos: "verb", def: "to make a doubt, feeling, or belief disappear", questions: [
    { s: "The doctor's calm explanation helped ______ the patient's fears about surgery.", choices: ["intensify", "provoke", "dispel", "exacerbate"], answer: 2, why: "A calm explanation makes fears go away." },
    { s: "The new study should ______ the myth that cracking knuckles causes arthritis.", choices: ["perpetuate", "corroborate", "substantiate", "dispel"], answer: 3, why: "Evidence against a myth makes it disappear." },
    { s: "The bright morning sun soon ______ the fog that had settled over the harbor.", choices: ["thickened", "dispelled", "concealed", "intensified"], answer: 1, why: "Sun burns off and clears fog." }
  ]},
  { word: "entail", pos: "verb", def: "to involve something as a necessary part or consequence", questions: [
    { s: "Becoming a surgeon ______ years of training after medical school.", choices: ["forfeits", "precludes", "entails", "deters"], answer: 2, why: "Years of training are a necessary part of the path." },
    { s: "The architect explained what the renovation would ______: removing two walls and replacing the roof.", choices: ["entail", "deter", "preclude", "forgo"], answer: 0, why: "Listing required steps describes what the project involves." },
    { s: "Few voters understood what the treaty would ______ for local fishing rights.", choices: ["preclude", "deter", "foster", "entail"], answer: 3, why: "What a treaty involves as a consequence is what it entails." }
  ]},
  { word: "exhaustive", pos: "adjective", def: "including all elements or aspects; fully comprehensive", questions: [
    { s: "After an ______ search of the archive, the historian concluded that the letter had been destroyed.", choices: ["abbreviated", "exhaustive", "offhand", "incomplete"], answer: 1, why: "Concluding it was destroyed requires a complete search." },
    { s: "The guidebook provides an ______ list of the city's restaurants, including tiny street stalls.", choices: ["incomplete", "abridged", "exhaustive", "arbitrary"], answer: 2, why: "Including even tiny stalls makes the list complete." },
    { s: "Rather than offering ______ coverage of the war, the documentary focuses on a single village.", choices: ["exhaustive", "superficial", "partial", "cursory"], answer: 0, why: "Contrast with focusing on one village calls for complete coverage." }
  ]},
  { word: "fortuitous", pos: "adjective", def: "happening by chance, especially in a lucky way", questions: [
    { s: "The discovery of penicillin was ______: Fleming noticed mold killing bacteria in a dish he had left out by accident.", choices: ["calculated", "fortuitous", "deliberate", "premeditated"], answer: 1, why: "An accident leading to discovery is lucky chance." },
    { s: "Their meeting was ______, as both had missed the same train and ended up sharing a taxi.", choices: ["fortuitous", "deliberate", "arranged", "inevitable"], answer: 0, why: "A missed train leading to a meeting is chance." },
    { s: "The timing of the rainstorm was ______ for the firefighters, arriving just as the blaze threatened the town.", choices: ["deliberate", "disastrous", "detrimental", "fortuitous"], answer: 3, why: "Rain arriving just in time is a lucky chance." }
  ]},
  { word: "hypothetical", pos: "adjective", def: "based on a suggested idea or theory rather than fact", questions: [
    { s: "The professor posed a ______ question: what would happen if the moon suddenly disappeared?", choices: ["historical", "factual", "hypothetical", "trivial"], answer: 2, why: "A 'what if' question imagines a situation that hasn't happened." },
    { s: "The risks are no longer ______; three bridges of the same design have already collapsed.", choices: ["empirical", "evident", "hypothetical", "tangible"], answer: 2, why: "'No longer' imagined, since collapses have actually occurred." },
    { s: "Economists use ______ scenarios to estimate how a policy might affect prices before it is enacted.", choices: ["historical", "hypothetical", "tangible", "empirical"], answer: 1, why: "Imagined scenarios predict effects before they happen." }
  ]},
  { word: "idiosyncratic", pos: "adjective", def: "peculiar to an individual; distinctive and unusual", questions: [
    { s: "The poet's ______ punctuation, using dashes instead of periods, makes her work instantly recognizable.", choices: ["idiosyncratic", "uniform", "standard", "conventional"], answer: 0, why: "Unusual, personal punctuation is idiosyncratic." },
    { s: "The professor had several ______ habits, such as lecturing while walking backward around the room.", choices: ["mundane", "conventional", "customary", "idiosyncratic"], answer: 3, why: "Walking backward while lecturing is peculiar to him." },
    { s: "Because each patient's response was so ______, doctors could not predict how the drug would work for any one person.", choices: ["predictable", "uniform", "idiosyncratic", "homogeneous"], answer: 2, why: "Individual responses that differ unpredictably are idiosyncratic." }
  ]},
  { word: "impetus", pos: "noun", def: "something that drives or encourages a process or action", questions: [
    { s: "The flood provided the ______ for the town to finally build a new levee.", choices: ["deterrent", "impediment", "obstacle", "impetus"], answer: 3, why: "The flood drove the town to act." },
    { s: "The space race gave new ______ to science education in American schools.", choices: ["impetus", "impediment", "deterrent", "bias"], answer: 0, why: "Competition encouraged more science education." },
    { s: "The ______ for the novel came from a newspaper article the author read about a lost hiker.", choices: ["paradox", "impetus", "consensus", "impediment"], answer: 1, why: "The article prompted the novel's creation." }
  ]},
  { word: "indiscriminate", pos: "adjective", def: "done at random or without careful judgment", questions: [
    { s: "The ______ use of pesticides killed not only pests but also bees and birds.", choices: ["judicious", "indiscriminate", "targeted", "selective"], answer: 1, why: "Killing everything shows lack of careful judgment." },
    { s: "Critics condemned the ______ logging of the forest, which cleared rare trees along with common ones.", choices: ["meticulous", "sustainable", "indiscriminate", "selective"], answer: 2, why: "Cutting rare and common trees alike shows no selection." },
    { s: "The library's ______ collecting policy, accepting any book donated, left its shelves crowded with outdated manuals.", choices: ["scrupulous", "selective", "discerning", "indiscriminate"], answer: 3, why: "Accepting any book shows no careful choice." }
  ]},
  { word: "insular", pos: "adjective", def: "isolated and uninterested in ideas or people outside one's own group", questions: [
    { s: "The village was so ______ that newcomers were viewed with suspicion for decades.", choices: ["insular", "cosmopolitan", "heterogeneous", "hospitable"], answer: 0, why: "Suspicion of outsiders shows isolation from them." },
    { s: "Critics accused the research field of being ______, citing only its own journals and ignoring work from other disciplines.", choices: ["insular", "interdisciplinary", "expansive", "eclectic"], answer: 0, why: "Ignoring outside work is insular." },
    { s: "Unlike his ______ predecessors, the new king invited scholars and merchants from across the world to his court.", choices: ["cosmopolitan", "benevolent", "eminent", "insular"], answer: 3, why: "'Unlike' contrasts with openness to the world." }
  ]},
  { word: "juxtapose", pos: "verb", def: "to place close together for contrasting effect", questions: [
    { s: "The exhibit ______ photographs of the city in 1900 and today, highlighting how much has changed.", choices: ["conceals", "juxtaposes", "conflates", "supplants"], answer: 1, why: "Placing old and new photos side by side highlights contrast." },
    { s: "The novelist ______ scenes of luxury with scenes of poverty to criticize inequality.", choices: ["replaces", "conflates", "juxtaposes", "reconciles"], answer: 2, why: "Placing contrasting scenes side by side is juxtaposition." },
    { s: "By ______ the two speeches, the historian reveals how the senator's views shifted over time.", choices: ["concealing", "juxtaposing", "supplanting", "conflating"], answer: 1, why: "Placing speeches side by side shows the contrast." }
  ]},
  { word: "lament", pos: "verb", def: "to express sorrow or regret about something", questions: [
    { s: "Many older residents ______ the loss of the neighborhood's small family shops.", choices: ["tout", "extol", "celebrate", "lament"], answer: 3, why: "Regret over a loss is lamenting." },
    { s: "In his final letters, the explorer ______ that he would never see his family again.", choices: ["boasted", "rejoiced", "lamented", "asserted"], answer: 2, why: "Never seeing family again is cause for sorrow." },
    { s: "Conservationists ______ the disappearance of the songbird, which was once common across the valley.", choices: ["lament", "celebrate", "extol", "tout"], answer: 0, why: "Losing a once-common bird is cause for grief." }
  ]},
  { word: "overt", pos: "adjective", def: "done or shown openly; plainly apparent", questions: [
    { s: "Although the officials showed no ______ hostility, their silence made the visitors feel unwelcome.", choices: ["latent", "implicit", "subtle", "overt"], answer: 3, why: "'Although... silence' contrasts with open hostility." },
    { s: "The poem's political message is ______, naming the dictator and calling for his overthrow.", choices: ["overt", "implicit", "ambiguous", "subtle"], answer: 0, why: "Naming the dictator openly makes the message obvious." },
    { s: "Researchers measured both ______ behaviors, such as shouting, and hidden ones, such as quiet resentment.", choices: ["subtle", "latent", "overt", "covert"], answer: 2, why: "Contrast with hidden ones calls for open behaviors." }
  ]},
  { word: "parochial", pos: "adjective", def: "having a limited or narrow outlook focused on local concerns", questions: [
    { s: "The newspaper's coverage was ______, reporting on town council meetings but ignoring national news.", choices: ["comprehensive", "parochial", "cosmopolitan", "global"], answer: 1, why: "Focusing only on local matters is narrow." },
    { s: "The senator was criticized for ______ thinking, opposing a national highway simply because it bypassed her district.", choices: ["impartial", "parochial", "visionary", "cosmopolitan"], answer: 1, why: "Judging by local effect alone is narrow-minded." },
    { s: "Travel helped the young writer escape the ______ attitudes of her small hometown.", choices: ["tolerant", "liberal", "parochial", "cosmopolitan"], answer: 2, why: "Escaping through travel implies her hometown's views were narrow." }
  ]},
  { word: "polarize", pos: "verb", def: "to divide into two sharply contrasting groups", questions: [
    { s: "The debate over the new stadium ______ the city, with neighbors refusing to speak to one another.", choices: ["polarized", "reconciled", "pacified", "unified"], answer: 0, why: "Neighbors refusing to speak shows a sharp split." },
    { s: "Some researchers argue that social media ______ voters by showing them only views they already hold.", choices: ["unites", "reconciles", "moderates", "polarizes"], answer: 3, why: "Reinforcing existing views drives groups apart." },
    { s: "The film ______ critics: some called it a masterpiece, others a disaster.", choices: ["pacified", "polarized", "appeased", "unified"], answer: 1, why: "Opposite reactions show a sharp division." }
  ]},
  { word: "reinforce", pos: "verb", def: "to strengthen or support, especially with additional material or evidence", questions: [
    { s: "Later studies ______ the original findings, showing the same effect in larger groups.", choices: ["dispelled", "refuted", "reinforced", "undermined"], answer: 2, why: "Repeating the effect strengthens the findings." },
    { s: "Builders ______ the walls with steel rods to withstand earthquakes.", choices: ["dismantled", "undermined", "weakened", "reinforced"], answer: 3, why: "Steel rods strengthen walls." },
    { s: "Critics worried that the ad campaign would ______ outdated stereotypes rather than challenge them.", choices: ["reinforce", "refute", "dispel", "undermine"], answer: 0, why: "'Rather than challenge' calls for strengthen." }
  ]},
  { word: "replicate", pos: "verb", def: "to reproduce or repeat, especially an experiment or result", questions: [
    { s: "Other labs were unable to ______ the startling result, casting doubt on the original study.", choices: ["fabricate", "dismiss", "publicize", "replicate"], answer: 3, why: "Failure to reproduce results casts doubt." },
    { s: "The museum built a full-size model to ______ the conditions inside a medieval ship.", choices: ["disregard", "replicate", "supplant", "obscure"], answer: 1, why: "A model reproduces the original conditions." },
    { s: "Engineers hope to ______ the strength of spider silk in a synthetic fiber.", choices: ["replicate", "undermine", "deplete", "disregard"], answer: 0, why: "Making synthetic silk equally strong reproduces it." }
  ]},
  { word: "stipulate", pos: "verb", def: "to demand or specify as part of an agreement", questions: [
    { s: "The contract ______ that the building must be completed by June.", choices: ["insinuates", "speculates", "stipulates", "implies"], answer: 2, why: "A contract formally specifies deadlines." },
    { s: "Her will ______ that the house be turned into a public library after her death.", choices: ["lamented", "stipulated", "doubted", "speculated"], answer: 1, why: "A will specifies what must happen." },
    { s: "The grant ______ that all data from the project be made publicly available.", choices: ["laments", "speculates", "stipulates", "doubts"], answer: 2, why: "Grant conditions specify requirements." }
  ]},
  { word: "synthesize", pos: "verb", def: "to combine different ideas or elements into a coherent whole", questions: [
    { s: "Her book ______ research from biology, psychology, and economics to explain why people cooperate.", choices: ["fragments", "disregards", "refutes", "synthesizes"], answer: 3, why: "Combining several fields into one explanation is synthesis." },
    { s: "Students must ______ information from multiple sources rather than simply summarizing each one separately.", choices: ["synthesize", "isolate", "fragment", "disregard"], answer: 0, why: "Combining sources contrasts with treating each separately." },
    { s: "Plants ______ sugars from sunlight, water, and carbon dioxide.", choices: ["dissolve", "deplete", "synthesize", "discard"], answer: 2, why: "Plants combine simple ingredients into sugar." }
  ]},
  { word: "tout", pos: "verb", def: "to promote or praise something, often boastfully", questions: [
    { s: "The company ______ its new phone as the fastest ever made, though tests showed otherwise.", choices: ["lamented", "touted", "concealed", "disparaged"], answer: 1, why: "Promoting a product as the fastest is touting it." },
    { s: "Supporters ______ the policy as a cure for unemployment, but jobs grew only slightly.", choices: ["touted", "dismissed", "lamented", "disparaged"], answer: 0, why: "Promoting a policy boastfully is touting it." },
    { s: "Although the diet was widely ______ as a miracle cure, scientists found little evidence for it.", choices: ["disparaged", "concealed", "lamented", "touted"], answer: 3, why: "'Although... little evidence' contrasts with heavy promotion." }
  ]}
];
