// phrase | bonne réponse | 3 mauvaises | explication. L'ordre des choix est mélangé à l'affichage.
// Ne pas réordonner les lignes : ajouter les nouvelles à la fin de leur bloc change les identifiants (g:thème:numéro).
const GRAMMAR_SRC = `
# Nature des mots
The new software is ___ easier to use than the old one.|considerably|considerable|consider|consideration|Il faut un adverbe pour modifier le comparatif « easier ».
Ms. Park gave a very ___ presentation on market trends.|informative|inform|information|informatively|Entre « very » et un nom, il faut un adjectif.
The ___ of the new bridge took three years.|construction|construct|constructive|constructively|Après « the » et avant « of », il faut un nom.
Please read the instructions ___ before using the machine.|carefully|careful|care|caring|L'adverbe modifie le verbe « read ».
The committee will make a final ___ on Friday.|decision|decide|decisive|decisively|« Make a decision » : après un adjectif, il faut un nom.
All employees are ___ for their own equipment.|responsible|responsibility|responsibly|responsibilities|Après « are », il faut un adjectif : responsible for.
The hotel is ___ located near the airport.|conveniently|convenient|convenience|conveniences|L'adverbe modifie le participe « located ».
The company has shown strong ___ this year.|growth|grow|grown|growing up|Après l'adjectif « strong », il faut un nom.
Mr. Diaz responded ___ to every question.|politely|polite|politeness|politest|L'adverbe modifie le verbe « responded ».
We need a more ___ way of storing data.|efficient|efficiently|efficiency|efficiencies|Avant le nom « way », il faut un adjectif.
The ___ of the survey will be published soon.|results|resulting|resulted|resultant|« The ___ of » demande un nom.
Customer ___ is our highest priority.|satisfaction|satisfy|satisfied|satisfactorily|« Customer satisfaction » est un nom composé.
The ___ speaker had to cancel at the last minute.|scheduled|schedules|scheduling|schedule|Le participe passé sert d'adjectif : le conférencier prévu.
Sales have risen ___ since January.|steadily|steady|steadiness|steadied|L'adverbe modifie le verbe « have risen ».
The manager was ___ with the team's progress.|impressed|impressive|impressing|impression|-ed décrit ce que ressent la personne ; -ive décrit ce qui provoque l'effet.
# Temps et formes verbales
Mr. Chen ___ for this company since 2015.|has worked|works|is working|will work|« Since » avec un point de départ appelle le present perfect.
The shipment ___ yesterday afternoon.|arrived|has arrived|arrives|will arrive|« Yesterday » impose le prétérit.
By the time you arrive, the meeting ___.|will have ended|has ended|ended|ends|« By the time » + présent : action achevée dans le futur, donc futur antérieur.
We will call you as soon as the results ___ ready.|are|will be|were|would be|Pas de « will » après « as soon as », même avec un sens futur.
The report ___ by Ms. Kim last week.|was written|wrote|has written|is writing|Voix passive au passé : was + participe passé.
Employees ___ to wear a badge at all times.|are required|require|requiring|are requiring|Passif : ils sont tenus de le faire.
The conference room ___ at the moment, so please use Room B.|is being cleaned|cleans|is cleaning|has cleaned|Action en cours subie par la salle : passif continu.
Before the store opened, the staff ___ all the shelves.|had filled|has filled|fills|will fill|Action antérieure à une autre action passée : past perfect.
The company is considering ___ a second factory.|opening|to open|opened|open|« Consider » est suivi de la forme en -ing.
They decided ___ the launch until spring.|to postpone|postponing|postpone|postponed|« Decide » est suivi de to + verbe.
We look forward to ___ from you.|hearing|hear|heard|be heard|Ici « to » est une préposition, donc -ing.
The manager suggested ___ a survey.|conducting|to conduct|conducts|conducted to|« Suggest » est suivi de la forme en -ing.
Please avoid ___ your phone during the performance.|using|to use|use|used|« Avoid » est suivi de la forme en -ing.
The director had the contract ___ by a lawyer.|reviewed|review|reviewing|to review|« Have something done » : faire faire quelque chose, avec un participe passé.
Ms. Lopez made the team ___ the report again.|write|to write|writing|written|« Make someone do » : base verbale sans « to ».
The committee recommends that he ___ the training.|attend|attends|attended|attending|Après « recommend that », on emploie la base verbale (subjonctif).
# Hypothèse
If we leave now, we ___ the train.|will catch|would catch|caught|had caught|If + présent, puis « will » : condition réalisable.
If I ___ more time, I would learn Spanish.|had|have|will have|would have|If + prétérit, puis « would » : situation imaginaire.
If they had called earlier, we ___ a table for them.|would have reserved|will reserve|would reserve|had reserved|If + past perfect, puis « would have » + participe passé : regret sur le passé.
Your order will be cancelled ___ you pay by Friday.|unless|if|because|so that|« Unless » = sauf si vous payez.
___ you have any questions, please contact the front desk.|Should|Would|Had|Could|« Should you have » équivaut à « If you have », tournure formelle fréquente au TOEIC.
# Prépositions
The meeting will take place ___ Monday morning.|on|in|at|by|Jour ou jour + moment : on.
The invoice must be paid ___ thirty days.|within|until|since|between|« Within » + durée : dans un délai de.
Please return the form ___ June 15 at the latest.|by|until|during|within|« By » = au plus tard à cette date.
The store will stay open ___ midnight.|until|by|within|since|« Until » = une situation dure jusqu'à ce moment.
The price depends ___ the size of the order.|on|of|from|to|« Depend on ».
She is responsible ___ training new staff.|for|of|to|with|« Responsible for ».
The new policy applies ___ all departments.|to|for|at|with|« Apply to » = concerner.
Mr. Reed has been interested ___ design for years.|in|on|for|at|« Interested in ».
All products comply ___ safety standards.|with|to|by|at|« Comply with ».
The package was delivered ___ mistake.|by|in|on|with|« By mistake » = par erreur.
Fewer customers came ___ the summer months.|during|while|when|since when|« During » + nom ; « while » + proposition.
The bank is ___ the post office and the pharmacy.|between|among|through|along|« Between » pour deux éléments.
Ms. Adams is ___ vacation this week.|on|in|at|for|« On vacation ».
Profits increased ___ 12 percent last year.|by|of|with|at|« Increase by » + valeur de l'écart.
# Liaisons
___ the weather was bad, the event was a success.|Although|Despite|Because|However|« Although » + sujet + verbe ; « despite » + nom.
___ the heavy traffic, she arrived on time.|Despite|Although|Because|Even|« Despite » + groupe nominal.
The flight was delayed ___ fog.|because of|because|although|so|« Because of » + nom ; « because » + proposition.
The office was closed; ___, we came back the next day.|therefore|because|although|despite|Conséquence : therefore.
Please arrive early ___ we can start on time.|so that|in order to|because of|despite|« So that » + sujet + verbe exprime le but.
Neither the manager ___ the assistant was available.|nor|or|and|but|« Neither… nor ».
Both the design ___ the price were approved.|and|or|nor|but|« Both… and ».
You can pay either by card ___ in cash.|or|and|nor|but|« Either… or ».
The product is not only cheap ___ also reliable.|but|and|so|or|« Not only… but also ».
___ he was on vacation, his colleague answered his e-mails.|While|During|Despite|Due to|« While » + sujet + verbe.
Bring an umbrella ___ it rains.|in case|unless|in case of|due to|« In case » + proposition ; « in case of » + nom.
We have not met ___ the conference in Rome.|since|for|during|ago|« Since » + point de départ ; « for » + durée.
# Pronoms et relatives
The person ___ called this morning left no message.|who|which|whose|whom|Sujet et personne : who.
The report ___ you requested is on your desk.|that|who|whose|what|Pour une chose, « that » ou « which » ; jamais « what » après un nom.
The company ___ logo is a lion was founded in 1950.|whose|which|that|who|« Whose » exprime la possession.
The city ___ I was born has changed a lot.|where|which|who|what|Lieu où se passe l'action : where.
Ms. Ortiz prepared the slides by ___.|herself|her|hers|she|« By herself » = toute seule.
Mr. Khan will present ___ report tomorrow.|his|him|he|himself|Devant un nom, il faut un possessif.
This seat is mine, and that one is ___.|yours|your|you|yourself|Pronom possessif sans nom derrière : yours.
Please send the documents to Ms. Hall and ___.|me|I|my|mine|Après une préposition, on emploie le pronom complément.
Customers ___ wish to cancel must call before noon.|who|which|whose|they|Sujet de « wish », personnes : who.
# Quantité et accord
There is ___ information on the website.|little|few|many|several|« Information » est indénombrable : little, much, some.
___ employees have completed the training.|Several|Much|Every|Each|« Employees » est au pluriel : several.
___ participant will receive a certificate.|Each|All|Most|Several|« Each » + nom singulier.
We received ___ complaints this month than last month.|fewer|less|little|fewest|« Fewer » avec un nom dénombrable pluriel, et « than » impose un comparatif.
The number of visitors ___ increasing.|is|are|have|were|« The number of » + verbe au singulier.
A number of guests ___ already arrived.|have|has|is|was|« A number of » = plusieurs, donc verbe au pluriel.
The equipment ___ checked every month.|is|are|have been|were|« Equipment » est indénombrable, donc singulier.
Most of the ___ was sold in one day.|merchandise|products|items|articles|« Was » est au singulier, il faut donc un indénombrable.
Do you have ___ questions about the schedule?|any|much|every|a little|« Any » dans une question avec un nom pluriel.
He has too ___ work to take a day off.|much|many|few|several|« Work » est indénombrable : much.
# Comparaison
This model is ___ than the previous one.|lighter|light|more light|lightest|Adjectif court : -er + than.
It is the ___ hotel in the city.|most expensive|more expensive|expensive|most expensively|Superlatif d'un adjectif long : the most.
The second test was as ___ as the first.|difficult|more difficult|difficulty|most difficult|« As… as » entoure l'adjectif simple.
The sooner you book, the ___ you will pay.|less|least|little|fewer than|« The + comparatif, the + comparatif ».
Our new office is ___ bigger than the old one.|much|very|more|too|« Much » renforce un comparatif, « very » ne le peut pas.
Of the two proposals, the first is the ___.|better|best|good|well|Entre deux éléments seulement : the + comparatif.
# Vocabulaire en contexte
Please ___ your seat belt before takeoff.|fasten|attach to|close up|join|« Fasten your seat belt » est l'expression fixe.
The company plans to ___ a new product in May.|launch|throw|send off|drop|« Launch a product » = lancer un produit.
We ___ an agreement after two days of talks.|reached|arrived|touched|came|« Reach an agreement ».
Ms. Bell will ___ the opening ceremony.|attend|assist|present to|participate|« Attend » = assister à ; « participate » exige « in ».
Could you ___ me a favor?|do|make|give to|take|« Do someone a favor ».
The new rule will take ___ on July 1.|effect|affect|place in|force of|« Take effect » = entrer en vigueur.
You must ___ a complaint within ten days.|file|do|put|say|« File a complaint » = déposer une réclamation.
The manager ___ the staff that the office would close early.|told|said|explained|announced|« Tell somebody that » ; les autres verbes exigent « to » devant la personne.
Rooms are ___ to availability.|subject|object|likely|due|« Subject to availability » = sous réserve de disponibilité.
Tickets are available ___ a first-come, first-served basis.|on|in|at|by|« On a … basis ».
`;
const GRAMMAR = []; const GTHEMES = [];
{ let t = '', n = 0;
  for (const l of GRAMMAR_SRC.trim().split('\n')) {
    if (l[0] === '#') { t = l.slice(2); GTHEMES.push(t); n = 0; continue; }
    const p = l.split('|');
    GRAMMAR.push({ id: `g:${t}:${++n}`, type: 'g', q: p[0], a: p[1], bad: p.slice(2, 5), why: p[5], theme: t });
  } }
if (typeof module !== 'undefined') module.exports = { GRAMMAR, GTHEMES };
