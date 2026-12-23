// Deuxième série. Identifiants h:thème:numéro : ajouter les nouvelles lignes à la fin de leur bloc.
const GRAMMAR2_SRC = `
# Nature des mots
The instructions were ___ written and easy to follow.|clearly|clear|clarity|clearer|L'adverbe modifie le participe « written ».
We offer a wide ___ of services.|variety|various|vary|variously|« A wide variety of » : il faut un nom.
The new manager is highly ___.|respected|respect|respects|respectfully|Après « highly », un adjectif : « respected » = respecté.
Her ___ to detail impressed the clients.|attention|attentive|attend|attentively|Après le possessif « her », il faut un nom.
The repairs were ___ expensive.|surprisingly|surprising|surprise|surprised|L'adverbe modifie l'adjectif « expensive ».
Please keep this information ___.|confidential|confidentially|confidentiality|confidence|« Keep something + adjectif ».
The board is looking for a ___ solution.|permanent|permanently|permanence|permanency|Un adjectif devant le nom « solution ».
The ___ of the building was delayed by rain.|completion|complete|completely|completed|« The ___ of » demande un nom.
# Temps et formes verbales
The company ___ its new website next week.|is launching|launched|has launched|was launching|« Next week » : présent continu à sens futur.
Mr. Ito was reading a report when the phone ___.|rang|rings|has rung|was rung|Action brève qui interrompt : prétérit.
We ___ in this building for ten years, and we have no plans to move.|have been|are|were|will be|« For ten years » avec une situation toujours vraie : present perfect.
All orders must ___ by the end of the day.|be processed|process|processed|be processing|Après un modal, passif : be + participe passé.
She is used to ___ long hours.|working|work|worked|works|« Be used to » + -ing = avoir l'habitude de.
We cannot afford ___ this opportunity.|to miss|missing|miss|missed|« Afford » est suivi de to + verbe.
He apologized for ___ late.|being|be|to be|been|Après une préposition, -ing.
The clients have not replied ___.|yet|already|still|since|« Not… yet » = pas encore.
You ___ have seen the memo; it was sent to everyone.|must|can|should to|need|« Must have » + participe passé : forte probabilité dans le passé.
Visitors are not allowed ___ photographs.|to take|taking|take|taken|« Be allowed to » + verbe.
# Hypothèse
If I were you, I ___ the offer.|would accept|will accept|accept|accepted|« If I were you » appelle « would ».
You may leave early as ___ as the work is finished.|long|soon that|far|much|« As long as » = du moment que.
If the package ___ by noon, please call the courier.|has not arrived|will not arrive|would not arrive|not arrived|Pas de « will » après « if » dans une condition.
We should take an umbrella in case it ___.|rains|will rain|would rain|raining|« In case » + présent, même avec un sens futur.
# Prépositions
The new branch opened ___ 2019.|in|on|at|by the|Une année : in.
Congratulations ___ your promotion!|on|for|to|with|« Congratulations on ».
The training is divided ___ three parts.|into|in to|by|at|« Divide into ».
Ms. Roy apologized ___ the client for the error.|to|at|with|on|« Apologize to someone for something ».
Our prices are similar ___ those of our competitors.|to|with|as|than|« Similar to ».
The office is ___ walking distance of the station.|within|among|by|on|« Within walking distance » = accessible à pied.
We succeeded ___ reducing our costs.|in|to|at to|for|« Succeed in » + -ing.
The hotel is famous ___ its gardens.|for|of|by|with|« Famous for ».
This offer is not available ___ public holidays.|on|in|to|into|Un jour : on.
Ms. Chen replaced Mr. Hall ___ director.|as|like|for|than|« As » indique la fonction occupée.
# Liaisons
The room was small; ___, everyone had a seat.|nevertheless|therefore|because|despite|Opposition entre deux phrases : nevertheless.
___ of the rain, the picnic was moved indoors.|Because|Despite|Although|Due|« Because of » ; « despite » s'emploie sans « of ».
Call me ___ you need any help.|if|whether|unless|that|Condition simple : if.
The software is easy to use, ___ it is rather slow.|but|so|because|or|Opposition : but.
We stayed late ___ finish the report.|in order to|so that|because of|in case|« In order to » + verbe exprime le but.
I do not know ___ the meeting has been cancelled.|whether|unless|although|despite|« Whether » = si (oui ou non).
___ arriving at the hotel, guests should show their passport.|Upon|While at|During|Until|« Upon » + -ing = dès l'arrivée.
# Pronoms et relatives
The candidates, all of ___ had experience, were interviewed.|whom|who|them|which|Après une préposition et pour des personnes : whom.
The reason ___ he resigned is unknown.|why|which|because|what|« The reason why ».
The two partners rarely see each ___.|other|another|others|one|« Each other » = l'un l'autre.
___ who arrive late will have to wait.|Those|They|These ones|Them|« Those who » = ceux qui.
If this pen does not work, take ___.|another|other|others|the another|« Another » = un autre, au singulier.
The managers introduced ___ to the new team.|themselves|them|their|theirs|Le sujet et le complément sont identiques : pronom réfléchi.
# Quantité et accord
Neither of the answers ___ correct.|is|are|have|be|« Neither of » + verbe au singulier dans l'usage formel.
Ten dollars ___ not enough for a taxi.|is|are|have|were|Une somme est vue comme un tout : singulier.
Only a ___ seats are still available.|few|little|less|much|« A few » + nom dénombrable pluriel.
The news ___ very encouraging.|is|are|were|have been|« News » est indénombrable, donc singulier.
Almost ___ of the employees come by train.|half|every|much|each|« Almost half of the » + nom pluriel.
# Comparaison
Sales were higher this month ___ last month.|than|as|that|then|« Higher… than ».
This printer is not as fast ___ the old one.|as|than|like|that|« Not as… as ».
Ms. Vega works ___ than anyone else on the team.|harder|hardly|hardest|more hard|Comparatif de l'adverbe « hard » ; « hardly » = à peine.
That was the ___ presentation I have ever seen.|worst|worse|bad|badly|Superlatif irrégulier de « bad ».
# Vocabulaire en contexte
We need to ___ a decision by Thursday.|make|do|have done|put|« Make a decision ».
The flight was fully ___, so we took the train.|booked|full|ordered|filled up on|« Fully booked » = complet.
Please ___ attention to the safety instructions.|pay|give up|make|do|« Pay attention to ».
The company is ___ financial difficulties.|experiencing|doing|making|passing|« Experience difficulties » = rencontrer des difficultés.
The meeting was called ___ because the director was ill.|off|out|in|up to|« Call off » = annuler.
Ms. Lee will ___ over as manager in May.|take|make|bring|give|« Take over » = prendre la relève.
`;
{ let t = '', n = 0;
  for (const l of GRAMMAR2_SRC.trim().split('\n')) {
    if (l[0] === '#') { t = l.slice(2); n = 0; continue; }
    const p = l.split('|');
    GRAMMAR.push({ id: `h:${t}:${++n}`, type: 'g', q: p[0], a: p[1], bad: p.slice(2, 5), why: p[5], theme: t });
  } }
