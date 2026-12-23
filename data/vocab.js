// Une ligne = mot | traduction | phrase d'exemple. Une ligne "# Thème" ouvre un thème.
const VOCAB_SRC = `
# Recrutement et carrière
applicant|candidat, candidate|Each applicant must submit two references.
to hire|embaucher|We plan to hire three engineers this year.
résumé|CV|Please attach your résumé to the application form.
cover letter|lettre de motivation|Her cover letter was short and convincing.
qualified|qualifié|He is highly qualified for the position.
vacancy|poste à pourvoir|There is a vacancy in the accounting department.
to apply for|postuler à|She decided to apply for the manager position.
requirement|exigence, condition requise|A driver's license is a requirement for this job.
background|parcours, expérience|We are looking for someone with a background in sales.
to promote|promouvoir|Ms. Ito was promoted to regional director.
raise|augmentation de salaire|He asked for a raise after his annual review.
wage|salaire (souvent horaire)|The minimum wage will increase in January.
benefits|avantages sociaux|The benefits include health insurance and a pension.
to retire|prendre sa retraite|Mr. Novak will retire after thirty years of service.
to resign|démissionner|The director resigned for personal reasons.
to lay off|licencier (motif économique)|The factory had to lay off fifty workers.
probation period|période d'essai|The probation period lasts three months.
trainee|stagiaire, personne en formation|Every trainee is assigned a mentor.
workforce|effectifs, main-d'œuvre|The company doubled its workforce in two years.
performance review|entretien d'évaluation|Your performance review is scheduled for Monday.
skill|compétence|Communication is an essential skill in this role.
reference|référence, recommandation|Could you provide a reference from your last employer?
candidate|candidat retenu pour examen|Only one candidate was invited to a second interview.
to appoint|nommer|The board appointed a new chief executive.
to recruit|recruter|It is difficult to recruit experienced nurses.
headquarters|siège social|Our headquarters are located in Toronto.
branch|succursale, agence|The bank opened a new branch downtown.
subsidiary|filiale|The Spanish subsidiary reports to the Paris office.
shift|poste, équipe (horaires)|I am working the night shift this week.
overtime|heures supplémentaires|Employees are paid extra for overtime.
leave|congé|She is on leave until the end of the month.
colleague|collègue|A colleague will cover for me while I am away.
supervisor|responsable, supérieur hiérarchique|Report any problem to your supervisor.
to be in charge of|être responsable de|Who is in charge of the training program?
# Bureau et organisation
deadline|date limite|The deadline for the report is Friday.
schedule|emploi du temps, calendrier|The project is two weeks ahead of schedule.
to postpone|reporter|The meeting was postponed until next week.
to reschedule|reprogrammer|Could we reschedule our appointment?
agenda|ordre du jour|The first item on the agenda is the budget.
minutes|compte rendu de réunion|Ms. Lee will take the minutes of the meeting.
to attend|assister à|All managers must attend the workshop.
attendee|participant|Each attendee will receive a name badge.
memo|note de service|A memo about parking was sent to all staff.
to submit|soumettre, remettre|Please submit your expense report by noon.
to review|examiner, relire|The legal team will review the document.
to approve|approuver|The manager approved my vacation request.
approval|accord, approbation|You need written approval for this purchase.
to notify|informer, avertir|Please notify us of any change of address.
to remind|rappeler (à quelqu'un)|I would like to remind you to lock the door.
reminder|rappel|This is a reminder about tomorrow's inspection.
to handle|gérer, s'occuper de|She handles all customer inquiries.
to assign|attribuer, confier|The tasks were assigned to different teams.
task|tâche|Entering the data is a simple task.
to complete|terminer, remplir|Please complete the form in black ink.
form|formulaire|The registration form is available online.
file|dossier, fichier|The client's file is in the top drawer.
office supplies|fournitures de bureau|We order office supplies once a month.
stationery|papeterie|The stationery is kept in the storage room.
photocopier|photocopieuse|The photocopier on the second floor is broken.
drawer|tiroir|The keys are in the bottom drawer.
filing cabinet|classeur (meuble)|He put the contracts in the filing cabinet.
to sort|trier|Volunteers sorted the mail by department.
available|disponible|Are you available on Thursday afternoon?
to be out of order|être en panne|The elevator is out of order again.
policy|règlement, politique interne|The new travel policy takes effect in May.
procedure|procédure|Follow the safety procedure at all times.
on short notice|dans un délai très court|Thank you for coming on short notice.
ahead of time|en avance, à l'avance|The team finished the work ahead of time.
# Réunions et communication
to announce|annoncer|The company announced a merger yesterday.
announcement|annonce|An important announcement will be made at noon.
to reply|répondre|Please reply to this e-mail by Tuesday.
inquiry|demande de renseignements|We received an inquiry about our prices.
to request|demander|Several clients requested a refund.
to forward|transférer|I will forward you the invitation.
attachment|pièce jointe|The attachment was too large to open.
enclosed|ci-joint (courrier)|Please find enclosed a copy of the contract.
regarding|au sujet de|I am writing regarding your recent order.
to confirm|confirmer|I am calling to confirm your reservation.
feedback|retours, commentaires|We welcome feedback from our customers.
suggestion|suggestion|His suggestion was accepted by the team.
to agree on|se mettre d'accord sur|Both sides agreed on a price.
to disagree|ne pas être d'accord|Two members disagreed with the proposal.
proposal|proposition|The proposal will be discussed on Monday.
issue|problème, question|We need to discuss a technical issue.
to solve|résoudre|The technician solved the problem quickly.
to address|traiter, aborder (un problème)|The report addresses the issue of security.
to clarify|clarifier|Could you clarify the second point?
to emphasize|insister sur|The speaker emphasized the need for training.
speech|discours|The president gave a short speech.
audience|public, auditoire|The audience asked many questions.
keynote speaker|conférencier principal|The keynote speaker is a famous economist.
handout|document distribué|The handout summarizes the main points.
to take part in|participer à|Forty people took part in the survey.
to raise a question|soulever une question|She raised a question about the cost.
brief|bref|He gave a brief overview of the project.
thorough|approfondi, minutieux|A thorough analysis is needed.
to reach|joindre, atteindre|You can reach me at this number.
to get in touch with|prendre contact avec|Get in touch with our office for details.
in advance|à l'avance|Thank you in advance for your help.
on behalf of|au nom de|I am speaking on behalf of the whole team.
# Finance et comptabilité
budget|budget|The marketing budget was cut by ten percent.
revenue|chiffre d'affaires, recettes|Revenue rose sharply in the last quarter.
profit|bénéfice|The company made a small profit.
loss|perte|The airline reported a loss of two million dollars.
expense|dépense, frais|Travel expenses are paid by the company.
to reimburse|rembourser (des frais)|You will be reimbursed for the taxi.
income|revenu|Her income has doubled since 2020.
tax|impôt, taxe|The price does not include tax.
accountant|comptable|Our accountant prepares the tax forms.
accounting|comptabilité|She works in the accounting department.
invoice|facture|The invoice must be paid within thirty days.
balance|solde|The balance on your account is $250.
due|dû, à payer|Payment is due on the first of the month.
overdue|en retard (paiement)|Your electricity bill is overdue.
to owe|devoir (de l'argent)|The client still owes us $400.
debt|dette|The firm is trying to reduce its debt.
loan|prêt|They took out a loan to buy the building.
to borrow|emprunter|The company borrowed money to expand.
to lend|prêter|The bank refused to lend them more money.
interest rate|taux d'intérêt|The interest rate is fixed for five years.
to invest|investir|They invested heavily in new technology.
investment|investissement|Buying the land was a good investment.
shareholder|actionnaire|Shareholders will vote on the plan in June.
stock market|marché boursier|The stock market fell this morning.
to deposit|déposer (de l'argent)|He deposited the check on Monday.
to withdraw|retirer (de l'argent)|You can withdraw up to $500 a day.
to transfer|virer, transférer|The money was transferred this morning.
currency|devise, monnaie|You can exchange foreign currency at the airport.
figures|chiffres|The sales figures are better than expected.
quarter|trimestre|Sales improved in the third quarter.
fiscal year|exercice fiscal|Our fiscal year ends on March 31.
estimate|devis, estimation|The builder gave us an estimate for the repairs.
to exceed|dépasser|Costs must not exceed the budget.
bankruptcy|faillite|The retailer avoided bankruptcy last year.
to audit|contrôler (les comptes)|An outside firm audits our accounts every year.
affordable|abordable|The hotel offers affordable rooms.
# Achats et clients
customer|client|The customer complained about the delay.
to purchase|acheter|Tickets can be purchased online.
order|commande|Your order will arrive on Wednesday.
to place an order|passer une commande|I would like to place an order for ten chairs.
receipt|reçu, ticket de caisse|Keep your receipt in case of a return.
refund|remboursement|You are entitled to a full refund.
discount|remise|Members receive a 15 percent discount.
bargain|bonne affaire|This laptop is a real bargain.
retail|vente au détail|He has worked in retail for ten years.
retailer|détaillant|The shoes are sold by several online retailers.
wholesale|vente en gros|We buy coffee at wholesale prices.
supplier|fournisseur|Our main supplier is based in Vietnam.
vendor|vendeur, prestataire|The vendor agreed to lower the price.
warranty|garantie|The printer comes with a two-year warranty.
to return|retourner, rendre|Items may be returned within 30 days.
to exchange|échanger|I would like to exchange this shirt.
defective|défectueux|Defective products will be replaced free of charge.
complaint|réclamation|The hotel received a complaint about the noise.
to apologize|s'excuser|We apologize for the inconvenience.
inconvenience|désagrément|We are sorry for any inconvenience.
satisfied|satisfait|Most clients are satisfied with the service.
loyal|fidèle|The store rewards its loyal customers.
out of stock|en rupture de stock|The blue model is out of stock.
item|article|Each item is checked before shipping.
free of charge|gratuit, sans frais|Delivery is free of charge this week.
voucher|bon d'achat|The voucher is valid until December.
checkout|caisse|Please pay at the checkout.
cashier|caissier, caissière|The cashier forgot to scan one item.
cart|chariot, panier en ligne|Two books were left in the cart.
aisle|allée, rayon, couloir|Rice is in the third aisle.
on sale|en promotion|Winter coats are on sale this week.
subscription|abonnement|Your subscription expires next month.
to renew|renouveler|He forgot to renew his membership.
to expire|expirer|The offer expires at midnight.
valid|valable|The ticket is valid for one day only.
# Marketing et ventes
advertisement|publicité, annonce|The advertisement appeared in a local newspaper.
to advertise|faire de la publicité|They advertise mostly on social media.
campaign|campagne|The campaign targets young parents.
brand|marque|It is the most popular brand in Asia.
to launch|lancer|The new phone will be launched in April.
market share|part de marché|Our market share has grown steadily.
competitor|concurrent|A competitor is selling a similar product.
competitive|compétitif, concurrentiel|We offer quality at competitive prices.
survey|enquête, sondage|The survey was completed by 500 people.
trend|tendance|The report describes recent fashion trends.
demand|demande|Demand for electric cars is increasing.
to increase|augmenter|Sales increased by five percent.
to decrease|diminuer|The number of visitors decreased in winter.
growth|croissance|The region is experiencing rapid growth.
steady|régulier, stable|There has been a steady rise in exports.
significant|important, notable|We saw a significant improvement in quality.
slightly|légèrement|Prices are slightly higher this year.
to expand|se développer, agrandir|The chain plans to expand into Europe.
target|cible, objectif|The team reached its sales target.
to appeal to|plaire à, attirer|The design appeals to young buyers.
feature|caractéristique, fonctionnalité|The best feature of this camera is its zoom.
sample|échantillon|Free samples were given to shoppers.
brochure|brochure|The brochure lists all our services.
trade show|salon professionnel|We met several buyers at the trade show.
booth|stand|Visit our booth near the main entrance.
to display|exposer, afficher|New products are displayed in the window.
publicity|retombées médiatiques|The event generated a lot of publicity.
sales representative|commercial, commerciale|A sales representative will visit you on Monday.
strategy|stratégie|The board approved the new strategy.
reliable|fiable|They have a reputation for reliable service.
reputation|réputation|The firm has an excellent reputation.
forecast|prévision|The sales forecast is optimistic.
to improve|améliorer|We are working to improve our website.
# Voyages et transport
flight|vol|The flight to Berlin leaves at 6 A.M.
boarding pass|carte d'embarquement|Please show your boarding pass at the gate.
to board|embarquer|Passengers may now board the train.
luggage|bagages|You may bring one piece of hand luggage.
delay|retard|There will be a delay of forty minutes.
to cancel|annuler|The ferry was cancelled because of the storm.
departure|départ|Arrive two hours before departure.
arrival|arrivée|Upon arrival, go to the information desk.
destination|destination|Lisbon is a popular tourist destination.
itinerary|itinéraire, programme de voyage|I will e-mail you the itinerary tonight.
to book|réserver|We booked a table for six.
accommodation|hébergement|The price includes accommodation and breakfast.
fare|tarif (transport)|Bus fares will go up in September.
round trip|aller-retour|A round trip costs eighty dollars.
one-way ticket|aller simple|She bought a one-way ticket to Seoul.
layover|escale|We have a three-hour layover in Dubai.
customs|douane|It took an hour to go through customs.
to commute|faire la navette domicile-travail|He commutes to the city by train.
traffic jam|embouteillage|I was late because of a traffic jam.
detour|déviation|Drivers must take a detour around the bridge.
vehicle|véhicule|Company vehicles are parked behind the building.
to rent|louer|You can rent a car at the airport.
parking lot|parking|The parking lot is reserved for visitors.
pedestrian|piéton|The street is open to pedestrians only.
crosswalk|passage piéton|Several people are waiting at the crosswalk.
sidewalk|trottoir|Workers are repairing the sidewalk.
to check in|s'enregistrer|Guests can check in after 3 P.M.
to check out|quitter l'hôtel, régler|Please check out before eleven.
front desk|réception|Leave your key at the front desk.
currency exchange|bureau de change|The currency exchange is next to gate 12.
to depart|partir|The bus departs every twenty minutes.
travel agency|agence de voyages|The travel agency arranged everything.
sightseeing|visite touristique|The last day is free for sightseeing.
# Production et logistique
shipment|expédition, envoi|The shipment was damaged in transit.
to ship|expédier|Orders are shipped within 24 hours.
to deliver|livrer|The furniture will be delivered tomorrow.
delivery|livraison|Delivery takes three to five days.
warehouse|entrepôt|The goods are stored in a warehouse.
inventory|stock, inventaire|We do an inventory twice a year.
to track|suivre (un colis)|You can track your package online.
package|colis|A package arrived for you this morning.
freight|fret, marchandises|Freight costs have risen this year.
goods|marchandises|The goods were inspected at the port.
manufacturer|fabricant|Contact the manufacturer for spare parts.
to manufacture|fabriquer|The parts are manufactured in Poland.
plant|usine|The plant employs six hundred people.
assembly line|chaîne de montage|The assembly line was stopped for two hours.
equipment|équipement, matériel|All equipment must be cleaned after use.
device|appareil|This device measures air quality.
maintenance|entretien|The pool is closed for maintenance.
to repair|réparer|It will cost $90 to repair the screen.
to replace|remplacer|The old computers will be replaced soon.
to install|installer|A technician will install the software.
to operate|faire fonctionner|Only trained staff may operate the machine.
raw materials|matières premières|The price of raw materials is unstable.
quality control|contrôle qualité|Quality control rejected the whole batch.
output|production, rendement|Daily output reached 2,000 units.
efficient|efficace (sans gaspillage)|The new system is more efficient.
shortage|pénurie|There is a shortage of skilled workers.
to load|charger|Two men are loading boxes onto a truck.
to unload|décharger|The truck was unloaded in an hour.
fragile|fragile|Mark the box as fragile.
safety|sécurité|Safety is our top priority.
hazardous|dangereux|Hazardous waste is collected separately.
to inspect|inspecter|The elevators are inspected every year.
breakdown|panne|A breakdown delayed production.
tool|outil|Return each tool to its place.
# Contrats et droit
contract|contrat|The contract was signed by both parties.
agreement|accord|The two companies reached an agreement.
to sign|signer|Please sign at the bottom of the page.
signature|signature|The form is not valid without a signature.
terms|conditions, modalités|Read the terms carefully before signing.
clause|clause|This clause protects the tenant.
party|partie (à un contrat)|Either party may end the agreement.
to negotiate|négocier|They negotiated a better price.
to comply with|respecter, se conformer à|All products comply with European law.
regulation|réglementation|New regulations will apply from July.
law firm|cabinet d'avocats|She works for a large law firm.
lawyer|avocat|Ask a lawyer before you sign.
legal|juridique, légal|We need legal advice on this matter.
to sue|poursuivre en justice|The author sued the magazine.
liable|responsable (juridiquement)|The company is liable for the damage.
penalty|pénalité|There is a penalty for late payment.
fine|amende|He paid a fine for parking there.
confidential|confidentiel|This information is strictly confidential.
to breach|enfreindre, rompre (un contrat)|The supplier breached the contract.
to terminate|résilier, mettre fin à|Either side may terminate the lease.
mandatory|obligatoire|Safety training is mandatory for all staff.
to be entitled to|avoir droit à|You are entitled to five weeks of vacation.
to grant|accorder|The city granted permission to build.
permit|permis, autorisation|You need a permit to park here.
insurance|assurance|Does your insurance cover water damage?
claim|réclamation, déclaration de sinistre|He filed an insurance claim after the accident.
coverage|couverture (assurance)|The policy offers full coverage.
to merge|fusionner|The two banks will merge next year.
merger|fusion|The merger created 300 new jobs.
to acquire|acquérir|The group acquired a small start-up.
in accordance with|conformément à|Waste is handled in accordance with the law.
ownership|propriété (fait de posséder)|The restaurant is under new ownership.
# Immobilier et bâtiment
tenant|locataire|The tenant pays rent on the first of the month.
landlord|propriétaire (bailleur)|The landlord agreed to repair the heater.
lease|bail|The lease runs for two years.
rent|loyer|The rent includes water and heating.
real estate|immobilier|Real estate prices are falling.
property|propriété, bien immobilier|The property is close to the station.
apartment|appartement|The apartment has a view of the park.
furnished|meublé|They rented a furnished flat.
utilities|charges (eau, gaz, électricité)|Utilities are not included in the rent.
to renovate|rénover|The hotel was completely renovated.
construction site|chantier|Wear a helmet on the construction site.
architect|architecte|The architect presented two designs.
blueprint|plan (d'architecte)|The blueprint shows three exits.
contractor|entrepreneur, sous-traitant|The contractor promised to finish by May.
facility|établissement, installation|The new facility will open next spring.
premises|locaux|Smoking is forbidden on the premises.
floor|étage, sol|Our office is on the fifth floor.
ceiling|plafond|A lamp is hanging from the ceiling.
staircase|escalier|The staircase leads to the roof.
ladder|échelle|A man is climbing a ladder.
to lean against|être appuyé contre|A bicycle is leaning against the wall.
plumber|plombier|The plumber fixed the leak.
leak|fuite|There is a leak under the sink.
spacious|spacieux|The lobby is bright and spacious.
to be located in|être situé à|The museum is located in the old town.
nearby|à proximité|There are several restaurants nearby.
neighborhood|quartier|It is a quiet neighborhood.
to move|déménager|The company will move to a new building.
storage|stockage, rangement|The basement is used for storage.
appliance|appareil électroménager|All kitchen appliances are new.
# Événements et restauration
to host|accueillir, organiser|Our city will host the conference.
venue|lieu (d'un événement)|The venue can hold 300 guests.
banquet|banquet|The awards banquet starts at seven.
caterer|traiteur|The caterer needs the number of guests.
guest|invité, client d'hôtel|Each guest received a small gift.
to register|s'inscrire|You must register before June 1.
registration|inscription|Registration opens at 8 A.M.
fee|frais, droits|There is no fee for members.
award|prix, récompense|She won an award for her research.
ceremony|cérémonie|The ceremony will be held outdoors.
exhibition|exposition|The photo exhibition runs until May.
performance|représentation, performance|The evening performance is sold out.
sold out|complet, épuisé|Tickets were sold out in an hour.
charity|association caritative|The money will go to a local charity.
to donate|faire un don|The firm donated computers to the school.
volunteer|bénévole|Volunteers helped clean the beach.
refreshments|boissons et collations|Refreshments will be served at the break.
beverage|boisson|Hot beverages are available in the lobby.
meal|repas|The fee covers two meals a day.
to serve|servir|Lunch is served from noon to two.
ingredient|ingrédient|All our ingredients are organic.
recipe|recette|The chef never shares his recipe.
dietary restriction|restriction alimentaire|Tell us about any dietary restrictions.
to reserve|réserver|I would like to reserve a room for ten people.
sponsor|sponsor, parrain|The race has three main sponsors.
to celebrate|fêter|The firm is celebrating its tenth anniversary.
to look forward to|attendre avec impatience|We look forward to meeting you.
annual|annuel|The annual picnic is in August.
seating|places assises|Seating is limited, so arrive early.
raincoat|imperméable|He left his raincoat at the restaurant.
# Mots de liaison et faux amis
however|cependant|The price is high; however, the quality is excellent.
therefore|par conséquent|The road is closed; therefore, we will be late.
although|bien que|Although it was raining, the event continued.
despite|malgré|Despite the delay, we arrived on time.
unless|à moins que|You cannot enter unless you have a badge.
whereas|alors que, tandis que|He likes meetings, whereas I prefer e-mail.
furthermore|de plus|The room is small. Furthermore, it is noisy.
instead of|au lieu de|Take the stairs instead of the elevator.
as well as|ainsi que|She speaks Korean as well as English.
due to|en raison de|The shop is closed due to illness.
in spite of|en dépit de|In spite of the cost, they bought it.
according to|selon|According to the report, sales are up.
otherwise|sinon|Leave now; otherwise, you will miss your train.
meanwhile|pendant ce temps|The hall is being painted. Meanwhile, use the back door.
provided that|à condition que|You may leave early, provided that the work is done.
as soon as|dès que|Call me as soon as you arrive.
nevertheless|néanmoins|It was risky; nevertheless, they invested.
eventually|finalement (pas « éventuellement »)|They eventually found a solution.
actually|en fait (pas « actuellement »)|He looks young, but he is actually fifty.
currently|actuellement|We are currently looking for a new office.
sensible|raisonnable (pas « sensible »)|Saving money was a sensible decision.
library|bibliothèque (pas « librairie »)|I borrowed this book from the library.
to assist|aider (pas « assister à »)|A nurse assisted the doctor.
to achieve|atteindre, réaliser (pas « achever »)|We achieved all our goals.
to realize|se rendre compte|I did not realize it was so late.
to resume|reprendre (pas « résumer »)|The meeting will resume at two.
to demand|exiger (pas « demander »)|The client demanded an explanation.
comprehensive|complet (pas « compréhensif »)|The guide offers comprehensive information.
prior to|avant|Read the manual prior to installation.
likely|probable|It is likely to rain this evening.
to afford|avoir les moyens de|We cannot afford a bigger office.
to rely on|compter sur|You can rely on our support team.
to deal with|traiter, s'occuper de|I deal with international clients.
to carry out|réaliser, effectuer|The study was carried out in Japan.
to turn down|refuser|He turned down the job offer.
to put off|remettre à plus tard|They put off the decision until May.
to fill out|remplir (un formulaire)|Fill out this form, please.
to run out of|être à court de|The printer has run out of paper.
`;
const VOCAB = []; const THEMES = [];
for (const l of VOCAB_SRC.trim().split('\n')) {
  if (l[0] === '#') { THEMES.push(l.slice(2)); continue; }
  const [en, fr, ex] = l.split('|');
  VOCAB.push({ id: 'v:' + en, type: 'v', en, fr, ex, theme: THEMES[THEMES.length - 1] });
}
if (typeof module !== 'undefined') module.exports = { VOCAB, THEMES };
