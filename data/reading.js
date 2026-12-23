// Pour chaque question, la bonne réponse est toujours la première de la liste ; l'affichage mélange.
const READING = [
{id:'r1',part:7,kind:'E-mail',title:'Office move',text:`To: All staff
From: Dana Whitfield, Facilities
Subject: Move to Harbor Street

As you know, our lease on Mill Road ends on April 30. The move to 48 Harbor Street will take place over the weekend of April 25–26, and the new office will open on Monday, April 27.

Please pack your personal belongings by 4 P.M. on Friday, April 24. Boxes and labels can be collected from the mail room starting April 20. Do not pack your computer: the IT team will disconnect and transport all equipment.

Parking at the new building is limited. If you need a space, reply to this message before April 17.`,qs:[
['Why is the company moving?',['Its lease is ending','It is hiring more staff','The building is being renovated','The rent has increased'],'« Our lease on Mill Road ends on April 30. »'],
['What should employees NOT pack?',['Their computers','Their books','Their personal belongings','Their labels'],'« Do not pack your computer. »'],
['Who should reply before April 17?',['People who need a parking space','People who need boxes','Members of the IT team','People working on the weekend'],'« If you need a space, reply… before April 17 » : il s\'agit du parking.']]},
{id:'r2',part:7,kind:'Annonce',title:'Library hours',text:`RIVERSIDE PUBLIC LIBRARY
Temporary change of hours

From June 3 to June 28, the main reading room will be closed while new lighting is installed. During this period, the library will open at 11 A.M. instead of 9 A.M. Closing time remains 7 P.M.

Books may still be borrowed and returned at the front desk. Computers have been moved to the second floor, where users may reserve one for up to 45 minutes.

The children's story hour, normally held in the reading room, will take place in the garden, weather permitting.`,qs:[
['Why is the reading room closed?',['To improve the lighting','To hold a children\'s event','To repair computers','To move books'],'« While new lighting is installed. »'],
['At what time will the library open on June 10?',['11 A.M.','9 A.M.','7 P.M.','45 minutes later than usual'],'Le 10 juin tombe dans la période : ouverture à 11 h.'],
['What is suggested about the story hour?',['It may be affected by rain','It has been cancelled','It lasts 45 minutes','It is moving to the second floor'],'« Weather permitting » = si le temps le permet.']]},
{id:'r3',part:7,kind:'Lettre',title:'A late delivery',text:`Dear Mr. Okafor,

Thank you for your letter of September 9 concerning order 7714. We are sorry that the twelve desk lamps reached you eight days late and that two of them were damaged.

The delay was caused by a strike at the port, which was outside our control. The damage, however, was our responsibility. Two replacement lamps were shipped this morning at no cost to you. There is no need to return the damaged ones.

As an apology, we have enclosed a voucher for 20 percent off your next purchase. It is valid until December 31.

Sincerely,
Helen Marsh
Customer Relations, Brightway Lighting`,qs:[
['What is the main purpose of the letter?',['To respond to a complaint','To confirm a new order','To advertise a sale','To request a payment'],'La lettre répond au courrier de réclamation du 9 septembre.'],
['What caused the delay?',['A strike','Bad weather','A wrong address','A lack of stock'],'« The delay was caused by a strike at the port. »'],
['What should Mr. Okafor do with the damaged lamps?',['He does not have to send them back','Return them to the port','Exchange them in a store','Ship them to Ms. Marsh'],'« There is no need to return the damaged ones. »'],
['What was sent with the letter?',['A discount voucher','A catalog','Two lamps','A receipt'],'« We have enclosed a voucher. » Les lampes ont été expédiées à part.']]},
{id:'r4',part:7,kind:'Offre d\'emploi',title:'Event coordinator',text:`EVENT COORDINATOR – Lakeview Conference Center

We are seeking an organized and friendly person to join our team of six. The coordinator will meet clients, prepare estimates, and supervise staff on the day of each event.

Requirements:
• At least two years of experience in hospitality or event planning
• Fluent English; a second language is an advantage
• Willingness to work some evenings and weekends

We offer a competitive salary, free meals during shifts, and four weeks of paid vacation. Training on our booking software will be provided.

Send a résumé and cover letter to jobs@lakeview.example by March 12. Interviews will be held the following week.`,qs:[
['What is NOT a requirement for the job?',['Speaking a second language','Two years of experience','Working some weekends','Fluent English'],'La seconde langue est « an advantage », pas une obligation.'],
['What will the successful candidate learn after being hired?',['How to use the booking software','How to cook meals','A foreign language','How to write a résumé'],'« Training on our booking software will be provided. »'],
['When will interviews take place?',['The week after March 12','On March 12','Before March 12','Four weeks after March 12'],'« Interviews will be held the following week. »']]},
{id:'r5',part:7,kind:'Article',title:'Bakery expands',text:`LOCAL BAKERY TO OPEN THIRD SHOP

Corner Crumb, the family bakery known for its rye bread, will open a third shop in the former post office on Vine Street this autumn. Owner Lucia Ferrante said the location was chosen for its large kitchen space rather than for its foot traffic.

"Our first two shops share one small kitchen, and we simply cannot bake any more there," she explained. The new kitchen will supply all three shops and will allow the company to accept orders from restaurants for the first time.

The bakery currently employs 14 people. Ms. Ferrante expects to hire nine more before the opening.`,qs:[
['Why was the Vine Street building chosen?',['It has room for a large kitchen','It is on a busy street','The rent is low','It is close to the other shops'],'« For its large kitchen space rather than for its foot traffic. »'],
['What will the bakery be able to do for the first time?',['Sell to restaurants','Bake rye bread','Open on weekends','Deliver to homes'],'« Accept orders from restaurants for the first time. »'],
['How many employees will the bakery have if all goes as planned?',['23','14','9','17'],'14 employés actuels + 9 embauches = 23.']]},
{id:'r6',part:7,kind:'Messages',title:'A change of room',text:`Priya Nair (9:02 A.M.)
Hi Tom. The projector in Room 4 isn't working, and our clients arrive at 10.

Tom Becker (9:04 A.M.)
I can send a technician, but not before 11. Would another room work?

Priya Nair (9:05 A.M.)
We need space for twelve people.

Tom Becker (9:07 A.M.)
Room 9 is free all morning. It seats fifteen, and the screen was replaced last week.

Priya Nair (9:08 A.M.)
You're a lifesaver. I'll let everyone know.

Tom Becker (9:09 A.M.)
I'll put a sign on the door of Room 4, just in case.`,qs:[
['What problem does Ms. Nair have?',['Some equipment is broken','Her clients are late','She has lost a key','A room is too large'],'« The projector in Room 4 isn\'t working. »'],
['What does "You\'re a lifesaver" most likely mean?',['She is grateful for the solution','She needs medical help','She wants to wait for a technician','She prefers Room 4'],'Expression familière de remerciement.'],
['What will Ms. Nair probably do next?',['Inform people of the new room','Replace a screen','Put a sign on a door','Call a technician'],'« I\'ll let everyone know. » C\'est Tom qui posera le panneau.']]},
{id:'r7',part:7,kind:'Double document',title:'Gym membership',text:`PULSE FITNESS – Membership plans
Basic: $25 per month. Gym access on weekdays only.
Plus: $40 per month. Gym access every day, one group class per week.
Premium: $60 per month. Gym access every day, unlimited group classes, free towel service.
All plans: $30 registration fee, waived for students. Cancel with one month's notice.

———

To: info@pulsefitness.example
From: Marco Silva
Subject: Joining

Hello,
I would like to join from May 1. I work long hours during the week, so I would mainly come on Saturdays. I am also keen to try your Sunday yoga class, but no other classes. As a full-time student at the city university, do I need to send a copy of my student card?
Best regards,
Marco Silva`,qs:[
['Which plan best meets Mr. Silva\'s needs at the lowest price?',['Plus','Basic','Premium','None of them'],'Il lui faut le week-end et un seul cours par semaine : Plus suffit.'],
['How much will Mr. Silva probably pay as a registration fee?',['Nothing','$25','$30','$40'],'Les frais sont « waived for students » : supprimés pour les étudiants.'],
['In the notice, the word "waived" is closest in meaning to',['not charged','increased','delayed','repeated'],'« To waive a fee » = renoncer à faire payer.']]},
{id:'r8',part:7,kind:'Avis client',title:'Weekend at the Alder Inn',text:`★★★★☆ Weekend at the Alder Inn

My sister and I spent two nights here in October. The rooms are not large, but ours was spotless and the bed was extremely comfortable. Breakfast, served until 10:30, was the highlight: homemade jam, local cheese, and excellent coffee.

The inn is a 25-minute walk from the station, and there are no taxis on Sundays, so I would advise travelers with heavy luggage to call ahead. The owner offers to pick guests up for free, something we only discovered when we checked out!

I would happily return, though perhaps with a lighter suitcase.`,qs:[
['What did the reviewer like most?',['The breakfast','The size of the room','The location','The price'],'« Breakfast… was the highlight » = le meilleur moment.'],
['What does the reviewer recommend?',['Contacting the inn before arriving','Taking a taxi on Sunday','Arriving before 10:30','Booking a larger room'],'« I would advise travelers… to call ahead. »'],
['What is implied about the reviewer?',['She or he walked from the station','She or he traveled alone','She or he will not return','She or he was picked up by the owner'],'La navette gratuite n\'a été découverte qu\'au départ, et la valise était lourde.']]},
{id:'r9',part:6,kind:'Texte à trous',title:'Welcome to the team',text:`Dear Ms. Aubert,

We are delighted to ___(1) you the position of junior analyst. Your first day will be Monday, September 7. Please arrive at 9 A.M. and ask for Mr. Grant, ___(2) will show you around the office.

You will find two copies of your contract enclosed. ___(3) Finally, please bring an identity document, as we need it to ___(4) your security badge.`,qs:[
['(1)',['offer','offering','offered','be offered'],'« Delighted to » + base verbale ; Ms. Aubert reçoit l\'offre, donc voix active.'],
['(2)',['who','which','whose','what'],'Pronom relatif sujet qui remplace une personne : who.'],
['(3)',['Please sign both and return one to us.','The office is closed on Mondays.','We regret that the position is filled.','Mr. Grant left the company last year.'],'La phrase doit prolonger « two copies of your contract ».'],
['(4)',['issue','publish to','apply','attend'],'« Issue a badge » = délivrer un badge.']]},
{id:'r10',part:6,kind:'Texte à trous',title:'Water shutoff',text:`NOTICE TO ALL RESIDENTS

The water supply will be ___(1) on Thursday, May 14, from 8 A.M. to noon ___(2) urgent repairs to the main pipe. We recommend that you ___(3) enough water the evening before. ___(4) We apologize for the inconvenience.`,qs:[
['(1)',['interrupted','interrupting','interruption','interrupts'],'« Will be » + participe passé : voix passive.'],
['(2)',['due to','because','although','so that'],'Devant un groupe nominal : due to.'],
['(3)',['store','stores','stored','storing'],'Après « recommend that », base verbale.'],
['(4)',['Service should return to normal in the afternoon.','The pipe was installed by our gardener.','Rent is due on the first of the month.','Thank you for attending the meeting.'],'La phrase suit logiquement une coupure prévue jusqu\'à midi.']]},
{id:'r11',part:6,kind:'Texte à trous',title:'Survey invitation',text:`Dear customer,

Thank you for ___(1) shopping with Nordell Home. We are always looking for ways to improve, and your opinion matters to us. Our online survey takes ___(2) five minutes to complete. ___(3) The survey will remain open ___(4) November 30.`,qs:[
['(1)',['recently','recent','more recent','recency'],'L\'adverbe modifie « shopping ».'],
['(2)',['approximately','approximate','approximation','approximated'],'Devant un nombre, il faut un adverbe.'],
['(3)',['Everyone who takes part will receive a $5 voucher.','Our stores no longer sell furniture.','Please pay the invoice immediately.','The survey ended last week.'],'Seule cette phrase est cohérente avec une invitation à répondre.'],
['(4)',['until','by','within','since'],'« Remain open » est un état qui dure : until.']]}
];
if (typeof module !== 'undefined') module.exports = { READING };
