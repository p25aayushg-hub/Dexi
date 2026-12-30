# Dexi Aufgaben-Datenbank: die EINZIGE Quelle für alle Aufgaben.
# Ausführen:  python3 tools/taskdb.py
# Schreibt:   app/tasks.json (zum Prüfen / für die Review-Tabelle)
#             app/tasks.js   (wird von der App geladen)
#
# Felder: id, kat, ic, t=[de,en], d=[de,en], min, minL, nutzen, sup, diag, hitze, ruhe, co,
#         proto, quelle, game (App-Spiel), ak (App-Aktion), tal (Tal, in dem ein Spiel frei wird),
#         steps=[[de..],[en..]] mit {n}, reps=[leicht, normal, schwer], tr=[de,en] (was es trainiert),
#         safe (Sicherheitshinweis zeigen), sensor (Idee, noch von Ergotherapie zu prüfen), track
import json, os
A = 'alle'
T = []
def add(**k):
    k.setdefault('co', []); k.setdefault('hitze', 'ja'); k.setdefault('ruhe', 'ja'); k.setdefault('diag', A)
    T.append(k)

# ---------- Spiele (Quelle: Dexi_Mini_Games.docx) ----------
# (key, icon, Titel, Beschreibung, min, minL, nutzen, sup, proto, tal, trainiert)
G = [
 ('piano','music',['Fingerklavier','Finger Piano'],['Dexi spielt eine Melodie auf vier Tasten. Spiel sie nach, in der letzten Runde rückwärts.','Dexi plays a melody on four keys. Play it back, the last round backwards.'],5,3,'Fingerkoordination, Gedächtnis',['hand'],'spielbar',1,['Fingerkoordination, Gedächtnis','Finger coordination, memory']),
 ('marmot','zap',['Murmeltier-Alarm','Marmot Pop'],['Tippe nur die orangen Murmeltiere an und lass die grauen in Ruhe.','Tap only the orange marmots and leave the grey ones alone.'],4,2,'Reaktion, Fokus',['fat','hand'],'spielbar',1,['Reaktion, Fokus','Reaction, focus']),
 ('bells','bell-ring',['Kuhglocken','Cow Bells'],['Jede Glocke gehört zu einem Finger. Tippe die Glocke, die gerade läutet.','Each bell belongs to one finger. Tap the bell that is ringing.'],4,2,'Fingerkontrolle',['hand'],'spielbar',1,['Fingerkontrolle','Finger control']),
 ('tilt','compass',['Kugelpfad','Tilt Trail'],['Neig das Handy und roll die Kugel den Bergpfad entlang. Ohne Bewegungssensor steuerst du mit dem Finger.','Tilt the phone to roll the ball along the mountain path. Without a motion sensor you steer with your finger.'],3,2,'Handgelenkskontrolle',['hand'],'spielbar',1,['Handgelenk, ruhige Kontrolle','Wrist, steady control']),
 ('cable','cable-car',['Seilbahn','Cable Car'],['Halte den Finger gleichmäßig auf dem Bildschirm, damit die Gondel ruhig fährt.','Hold your finger steadily on the screen so the cabin moves smoothly.'],4,3,'Ruhige, gleichmäßige Kontrolle',['str','fat'],'spielbar',2,['Ruhige, gleichmäßige Kontrolle','Calm, steady control']),
 ('skater','snowflake',['Eiskunstlauf','Ice Skater'],['Fahr mit einem Finger die Acht auf dem Eis nach, ohne die Spur zu verlassen.','Trace the figure 8 on the ice with one finger without leaving the track.'],5,3,'Präzision, Kontrolle',['hand','str'],'spielbar',2,['Präzision, Kontrolle','Precision, control']),
 ('yodel','music',['Jodel-Echo','Yodel Echo'],['Dexi tippt einen Rhythmus vor, du tippst ihn nach.','Dexi taps a rhythm, you tap it back.'],3,2,'Gedächtnis, Rhythmus',['hand','fat'],'spielbar',2,['Rhythmus, Gedächtnis','Rhythm, memory']),
 ('pack','backpack',['Rucksack packen','Pack the Backpack'],['Merk dir die Reihenfolge der Sachen und pack sie dann nacheinander ein.','Remember the order of the items, then pack them one after another.'],6,4,'Arbeitsgedächtnis',['org','fat'],'spielbar',3,['Arbeitsgedächtnis','Working memory']),
 ('bloom','flower-2',['Edelweiß aufblühen','Pinch & Bloom'],['Zieh das Edelweiß mit zwei Fingern auseinander, bis es blüht, und halte es kurz.','Spread the edelweiss with two fingers until it blooms, then hold it briefly.'],3,2,'Präzise Fingerbewegung',['hand'],'spielbar',3,['Präzise Fingerbewegung','Precise finger movement']),
 ('twohand','hand',['Zwei-Hand-Rennen','Two-Hand Race'],['Linke und rechte Hand tippen abwechselnd auf ihre Bildschirmseite.','Left and right hand take turns tapping their side of the screen.'],3,2,'Koordination beider Hände',['hand'],'spielbar',4,['Koordination beider Hände','Two-hand coordination']),
 ('climb','mountain',['Felswand klettern','Rope Climb'],['Wisch abwechselnd mit zwei Fingern nach oben und kletter die Wand hinauf.','Swipe up with two fingers in turns to climb the cliff.'],3,2,'Koordination zweier Finger',['hand'],'geplant',0,None),
 ('puzzle','map',['Alpen-Puzzle','Map Puzzle'],['Dreh und schieb die Teile einer Alpenkarte mit zwei Fingern an ihren Platz.','Rotate and move the pieces of an Alps map into place with two fingers.'],4,3,'Räumliches Denken',['org','hand'],'geplant',0,None),
 ('typing','pen-line',['Gipfel-Tippen','Speed Typing'],['Tipp kurze Bergwörter so schnell und genau wie möglich.','Type short mountain words as fast and accurately as you can.'],3,2,'Tippgeschwindigkeit',['hand'],'geplant',0,None),
 ('avalanche','snowflake',['Lawine ausweichen','Avalanche Dodge'],['Neig das Handy nach links und rechts und weich den Schneebällen aus.','Tilt left and right to dodge the snowballs.'],3,2,'Reaktion, Handgelenk',['fat','hand'],'spielbar',1,['Reaktion, Handgelenk','Reaction, wrist']),
 ('shake','snowflake',['Schneegestöber','Snow Shake'],['Schüttel das Handy im Takt, damit es schneit.','Shake the phone in rhythm to make it snow.'],2,1,'Rhythmus, Handgelenk',['hand'],'geplant (Bewegungssensor)',0,None),
 ('cocoa','coffee',['Ruhige Hand','Steady Hand'],['Balancier eine Tasse Kakao auf dem Handy, ohne etwas zu verschütten.','Balance a cup of cocoa on the phone without spilling.'],2,1,'Ruhe in der Hand',['str','hand'],'spielbar',2,['Ruhige Hand, Handgelenk','Steady hand, wrist']),
 ('lakeflat','waves',['Stiller Bergsee','Mountain Lake'],['Halte das Handy flach, damit der See 5 bis 15 Sekunden ruhig bleibt.','Keep the phone flat so the lake stays calm for 5 to 15 seconds.'],2,1,'Ruhe, ruhige Hände',['str','hand'],'spielbar',3,['Ruhe, ruhige Hände','Calm, steady hands']),
 ('pinball','circle-dot',['Alpen-Flipper','Alpine Pinball'],['Tippe links oder rechts für die Flipper, neig das Handy zum Lenken und schüttle es für einen Schubs.','Tap left or right to flip, tilt the phone to steer and shake it for a nudge.'],3,2,'Reaktion, Tippen, Handgelenk',['hand','fat'],'spielbar',1,['Reaktion, Tippen, Handgelenk','Reaction, tapping, wrist']),
]
for i,(k,ic,t,d,mn,ml,nu,sup,pr,tal,tr) in enumerate(G,1):
    add(id=f'S{i:02d}',kat='Spiel',ic=ic,t=t,d=d,min=mn,minL=ml,nutzen=nu,sup=sup,ruhe='nein',proto=pr,
        quelle='Dexi_Mini_Games.docx',game=k if pr=='spielbar' else '',tal=tal,tr=tr)

# ---------- Handübungen mit Alltagsgegenständen (Kapitel 3/4, Peer Review) ----------
def hand(id,ic,t,tr,steps,reps,sup=['hand'],min=4,minL=2,sensor=False,quelle='Team, bitte mit Ergotherapie abstimmen'):
    add(id=id,kat='Handübung',ic=ic,t=t,d=[steps[0][0].replace('{n}',str(reps[1])),steps[1][0].replace('{n}',str(reps[1]))],
        steps=steps,reps=reps,tr=tr,min=min,minL=minL,nutzen=tr[0],sup=sup,ruhe='nein',proto='Anleitung',quelle=quelle,safe=True,sensor=sensor)
hand('H01','circle-dot',['Münzturm','Coin tower'],['Pinzettengriff, Fingerspitzen','Pinch grip, fingertips'],
 [['Leg {n} Münzen vor dich auf den Tisch.','Stapel sie einzeln zu einem Turm, nur mit Daumen und Zeigefinger.','Bau den Turm wieder ab, jetzt mit der anderen Hand.'],
  ['Put {n} coins on the table in front of you.','Stack them one by one into a tower, using only thumb and index finger.','Take the tower down again, now with the other hand.']],[5,10,15])
hand('H02','shirt',['Knopf für Knopf','Button by button'],['Fingerkoordination, beide Hände','Finger coordination, both hands'],
 [['Nimm ein Hemd, eine Bluse oder eine Strickjacke mit Knöpfen.','Knöpf {n} Knöpfe auf und wieder zu.','Langsam ist gut. Genau zählt mehr als schnell.'],
  ['Take a shirt, blouse or cardigan with buttons.','Undo {n} buttons and do them up again.','Slow is fine. Accuracy counts more than speed.']],[3,5,8])
hand('H03','link',['Knoten lösen','Untie the knot'],['Fingerspitzen, Feingefühl','Fingertips, fine control'],
 [['Mach {n} lockere Knoten in einen Schnürsenkel oder ein Band.','Löse sie wieder, nur mit den Fingerspitzen.','Zum Schluss eine Schleife binden, wie beim Schuh.'],
  ['Tie {n} loose knots in a shoelace or a ribbon.','Undo them again, using only your fingertips.','Finish by tying a bow, like on a shoe.']],[2,3,5])
hand('H04','key',['Schlüssel drehen','Turn the key'],['Drehbewegung, Griffkraft','Turning movement, grip'],
 [['Halte einen Schlüssel zwischen Daumen und Zeigefinger.','Dreh ihn {n}-mal hin und her, wie beim Aufschließen.','Dann das Gleiche mit der anderen Hand.'],
  ['Hold a key between thumb and index finger.','Turn it back and forth {n} times, as if unlocking a door.','Then do the same with the other hand.']],[5,10,15])
hand('H05','paperclip',['Wäscheklammern','Clothes pegs'],['Fingerkraft, jeder Finger einzeln','Finger strength, each finger'],
 [['Steck {n} Wäscheklammern an den Rand einer Schüssel oder eines Kartons.','Nimm sie wieder ab. Drück jede Klammer mit einem anderen Finger gegen den Daumen.','Wechsel nach der Hälfte die Hand.'],
  ['Clip {n} clothes pegs onto the rim of a bowl or a box.','Take them off again. Press each peg with a different finger against your thumb.','Switch hands halfway through.']],[4,8,12])
hand('H06','apple',['Bohnen sortieren','Sort the beans'],['Präzision, Hand-Auge-Koordination','Precision, hand-eye coordination'],
 [['Misch eine Handvoll trockene Bohnen und Nudeln in einer Schale.','Sortier {n} Stück mit zwei Fingern in zwei kleine Schälchen.','Wer mag: mit der anderen Hand weitermachen.'],
  ['Mix a handful of dried beans and pasta in a bowl.','Sort {n} pieces into two small bowls using two fingers.','If you like: carry on with the other hand.']],[10,20,30],sup=['hand','str'])
hand('H07','backpack',['Fühlbeutel','Feel bag'],['Tastsinn','Sense of touch'],
 [['Leg {n} verschiedene kleine Dinge in einen Beutel, z. B. Münze, Knopf, Büroklammer, Schlüssel.','Greif hinein, ohne zu schauen, und such nur durch Tasten einen bestimmten Gegenstand.','Erst dann rausnehmen und prüfen, ob es der richtige war.'],
  ['Put {n} different small things in a bag, e.g. a coin, a button, a paper clip, a key.','Reach in without looking and find one chosen item by touch alone.','Only then take it out and check whether it was the right one.']],[3,4,6],sensor=True,quelle='Idee, noch von Ergotherapie zu prüfen (Kapitel 3)')
hand('H08','pen-line',['Von Hand schreiben','Write by hand'],['Schreiben, Stifthaltung','Handwriting, pen grip'],
 [['Nimm Stift und Papier.','Schreib deine Einkaufsliste oder einen kurzen Satz von Hand, {n}-mal.','Achte auf ruhige, gleichmäßige Buchstaben, nicht aufs Tempo.'],
  ['Take a pen and paper.','Write your shopping list or a short sentence by hand, {n} times.','Aim for calm, even letters, not speed.']],[1,2,3],sup=['hand','org'])

# ---------- Bewegung ----------
add(id='B01',kat='Bewegung',ic='person-standing',t=['Kurzer Spaziergang','Short walk outside'],d=['Fünf Minuten draußen oder durch die Wohnung, in deinem Tempo. Umdrehen ist jederzeit erlaubt.','Five minutes outside or around your home at your own pace. Turning back is always fine.'],min=5,minL=3,nutzen='Ausdauer, frische Luft',sup=['fat','str'],hitze='nein',ruhe='nein',co=['bp','dia','lip','dep'],proto='als Text',quelle='Team',ak='walk',safe=True)
add(id='B02',kat='Bewegung',ic='person-standing',t=['Spaziergang im Schatten','Walk in the shade'],d=['Lieber am kühlen Abend oder im Schatten gehen und eine Flasche Wasser mitnehmen.','Go in the cool evening or in the shade and take a bottle of water.'],min=5,minL=3,nutzen='Ausdauer ohne Überhitzung',sup=['fat'],hitze='nur bei Hitze',ruhe='nein',co=['bp','dia','lip'],proto='als Text',quelle='Team',ak='walkheat',safe=True)
add(id='B03',kat='Bewegung',ic='hand',t=['Finger dehnen','Finger stretch'],d=['Spreiz die Finger zehnmal weit auseinander und mach dann zehnmal eine lockere Faust. Danach jeden Finger einmal zum Daumen führen.','Spread your fingers wide ten times, then make a loose fist ten times. Then touch each finger to your thumb once.'],min=3,minL=2,nutzen='Beweglichkeit der Finger',sup=['hand'],proto='als Text',quelle='Team, bitte mit Physio abstimmen',safe=True)
add(id='B04',kat='Bewegung',ic='activity',t=['Aufstehen und strecken','Stand up and stretch'],d=['Steh einmal pro Stunde auf, streck die Arme nach oben und roll die Schultern fünfmal nach hinten.','Once an hour stand up, stretch your arms up and roll your shoulders back five times.'],min=3,minL=2,nutzen='Kreislauf, Haltung',sup=['fat'],ruhe='nein',co=['bp','dia'],proto='als Text',quelle='Team',safe=True)

# ---------- Entspannung ----------
add(id='E01',kat='Entspannung',ic='wind',t=['Atmen mit dem Tal','Breathe with the valley'],d=['Vier Minuten ruhig ein- und ausatmen, der Kreis auf dem Bildschirm gibt das Tempo vor.','Four minutes of calm breathing, the circle on screen sets the pace.'],min=4,minL=2,nutzen='Entspannung',sup=['str','fat'],co=['dep','anx'],proto='spielbar',quelle='Team',ak='breathe')
add(id='E02',kat='Entspannung',ic='hand',t=['Hände entspannen','Relax your hands'],d=['Drück die Hände fünf Sekunden fest zusammen und lass dann ganz locker. Das Ganze fünfmal.','Press your hands together firmly for five seconds, then let go completely. Do this five times.'],min=3,minL=2,nutzen='Anspannung lösen',sup=['str','hand'],co=['anx'],proto='als Text',quelle='angelehnt an Progressive Muskelentspannung')
add(id='E03',kat='Entspannung',ic='sun',t=['Drei gute Dinge','Three good things'],d=['Denk an drei Dinge, die heute gut waren. Aufschreiben musst du nichts.','Think of three things that went well today. No need to write anything down.'],min=2,minL=1,nutzen='Stimmung',sup=['str','alone'],co=['dep'],proto='als Text',quelle='Team')
add(id='E04',kat='Entspannung',ic='moon',t=['Bewusste Pause','Planned break'],d=['Leg dich fünf Minuten hin oder setz dich bequem, ohne Handy und ohne Bildschirm.','Lie down or sit comfortably for five minutes, without phone or screen.'],min=5,minL=3,nutzen='Energie einteilen',sup=['fat'],co=['dep'],proto='als Text',quelle='Team')

# ---------- Organisation (Tracks aus Kapitel 11) ----------
add(id='O01',kat='Organisation',ic='list-checks',t=['Termin-Check','Appointment check'],d=['Schau, ob dein nächster Termin im Kalender steht und wie du hinkommst.','Check that your next appointment is in your calendar and how you get there.'],min=3,minL=2,nutzen='Überblick',sup=['org'],ruhe='nein',co=['thy','bp','dia','lip','mig','lung','ced','pso','bla'],proto='als Text',quelle='Team',ak='org')
add(id='O02',kat='Organisation',ic='pill',t=['Medikamente auffüllen','Restock medication'],d=['Zähl kurz nach, ob deine Medikamente noch zwei Wochen reichen. Wenn nicht, gleich ein Rezept bestellen.','Check whether your medication lasts two more weeks. If not, order a prescription now.'],min=3,minL=2,nutzen='Keine Lücken bei Medikamenten',sup=['org'],ruhe='nein',co=['thy','bp','dia','lip','dep'],proto='als Text',quelle='Team')
add(id='O03',kat='Organisation',ic='clipboard-list',t=['Drei Fragen für die Neurologin','Three questions for your neurologist'],d=['Überleg dir drei Fragen für deinen nächsten Termin. Notier sie dir im Handy.','Think of three questions for your next appointment. Note them on your phone.'],min=4,minL=2,nutzen='Termin vorbereiten',sup=['org'],diag=['lt1','m15'],ruhe='nein',proto='als Text',quelle='Team',track='new')
add(id='O04',kat='Organisation',ic='battery-low',t=['Energie einteilen','Plan your energy'],d=['Such dir die drei wichtigsten Dinge für heute aus. Alles andere darf warten.','Pick the three most important things for today. Everything else can wait.'],min=3,minL=2,nutzen='Fatigue-Management',sup=['fat','org'],co=['dep'],proto='als Text',quelle='Team')
add(id='O05',kat='Organisation',ic='file-text',t=['Eine Mappe für Befunde','A folder for your reports'],d=['Leg einen Ordner oder eine Mappe im Handy an, in die alle Arztbriefe und Befunde kommen. Ein Schritt reicht für heute.','Create a folder, paper or on your phone, for all doctor’s letters and results. One step is enough for today.'],min=3,minL=2,nutzen='Überblick am Anfang',sup=['org'],diag=['lt1'],ruhe='nein',proto='als Text',quelle='Team',track='new')
add(id='O06',kat='Organisation',ic='users',t=['Wer ist für was zuständig?','Who does what?'],d=['Schreib dir auf, wer deine Neurologin ist, wer deine Hausärztin ist und wie du beide erreichst.','Write down who your neurologist is, who your GP is and how to reach both.'],min=3,minL=2,nutzen='Überblick am Anfang',sup=['org'],diag=['lt1'],ruhe='nein',proto='als Text',quelle='Team',track='new')
add(id='O07',kat='Organisation',ic='calendar-days',t=['Monats-Check','Monthly check'],d=['Einmal im Monat: Reichen Rezepte und Medikamente? Stehen alle Termine für die nächsten vier Wochen im Kalender?','Once a month: are prescriptions and medication enough? Are all appointments for the next four weeks in your calendar?'],min=4,minL=2,nutzen='Routine für Langzeit-MS',sup=['org'],diag=['m15','gt5'],ruhe='nein',proto='als Text',quelle='Team',track='long')
add(id='O08',kat='Organisation',ic='scan',t=['Quartals-Check','Quarterly check'],d=['Ist ein Termin bei der Neurologin, ein MRT oder ein Blutbild in den nächsten drei Monaten fällig? Einmal kurz eintragen.','Is a neurology appointment, an MRI or a blood test due in the next three months? Add it to your calendar once.'],min=4,minL=2,nutzen='Routine für Langzeit-MS',sup=['org'],diag=['m15','gt5'],ruhe='nein',proto='als Text',quelle='Team',track='long')

# ---------- Wissen (kurz, allgemein) ----------
add(id='W01',kat='Wissen',ic='info',t=['Was ist ein Schub?','What is a relapse?'],d=['Von einem Schub spricht man, wenn neue oder deutlich stärkere Beschwerden mindestens 24 Stunden anhalten. Dann solltest du dich bei deiner Neurologin melden.','A relapse means new or clearly worse symptoms lasting at least 24 hours. If that happens, contact your neurologist.'],min=2,minL=2,nutzen='Wissen',sup=A,diag=['lt1'],proto='als Text',quelle='DMSG, Leitlinie MS (bitte prüfen)')
add(id='W02',kat='Wissen',ic='thermometer-sun',t=['Warum Hitze müde macht','Why heat makes you tired'],d=['Bei MS können Beschwerden bei Wärme kurz stärker werden, zum Beispiel nach dem Duschen oder bei Sommerhitze. Das heißt Uhthoff-Phänomen und geht beim Abkühlen wieder weg.','With MS, symptoms can briefly get worse in the heat, for example after a hot shower. This is called Uhthoff’s phenomenon and passes once you cool down.'],min=2,minL=2,nutzen='Wissen',sup=A,diag=['lt1','m15'],hitze='nur bei Hitze',proto='als Text',quelle='DMSG (bitte prüfen)')
add(id='W03',kat='Wissen',ic='battery-low',t=['Fatigue verstehen','Understanding fatigue'],d=['Fatigue ist eine starke Erschöpfung, die nicht vom Schlaf allein besser wird. Viele Menschen mit MS kennen sie. Pausen einplanen hilft oft mehr als durchhalten.','Fatigue is deep exhaustion that sleep alone does not fix. Many people with MS know it. Planning breaks often helps more than pushing through.'],min=2,minL=2,nutzen='Wissen',sup=['fat'],diag=['lt1','m15'],co=['dep'],proto='als Text',quelle='DMSG (bitte prüfen)')
add(id='W04',kat='Wissen',ic='syringe',t=['Impfstatus prüfen','Check your vaccinations'],d=['Manche MS-Therapien schwächen die Abwehr. Frag bei deinem nächsten Termin, ob deine Impfungen aktuell sind.','Some MS therapies weaken the immune system. Ask at your next appointment whether your vaccinations are up to date.'],min=2,minL=2,nutzen='Infektschutz',sup=['org'],proto='als Text',quelle='Fachinformation der Therapien (bitte prüfen)',med='immun')
add(id='W05',kat='Wissen',ic='scan',t=['Was beim MRT passiert','What happens in an MRI'],d=['Ein MRT dauert meist 20 bis 45 Minuten und ist laut, aber schmerzfrei. Nimm am besten Ohrstöpsel mit oder frag nach Kopfhörern.','An MRI usually takes 20 to 45 minutes and is loud but painless. Bring earplugs or ask for headphones.'],min=2,minL=2,nutzen='Weniger Unsicherheit',sup=['str'],diag=['lt1'],co=['anx'],proto='als Text',quelle='Team (bitte prüfen)')

# ---------- Austausch ----------
add(id='A01',kat='Austausch',ic='camera',t=['Schau bei MS-Kreisen vorbei','Drop by MS communities'],d=['Ein Blick in die Community genügt heute, zum Beispiel unter #multiplesklerose auf Instagram.','A look at the community is enough today, for example #multiplesklerose on Instagram.'],min=5,minL=3,nutzen='Nicht allein sein',sup=['alone'],co=['dep','anx'],proto='als Text mit Links',quelle='Lisa',ak='comm')
add(id='A02',kat='Austausch',ic='users',t=['Gruppe in deiner Nähe','A group near you'],d=['Schau auf dmsg.de nach einer Selbsthilfegruppe in deiner Nähe. Anschauen reicht, hingehen musst du nicht.','Look for a self-help group near you on dmsg.de. Just looking is enough.'],min=5,minL=3,nutzen='Kontakt vor Ort',sup=['alone'],diag=['lt1','m15'],co=['dep'],proto='als Text mit Link',quelle='DMSG',url='https://www.dmsg.de')
add(id='A03',kat='Austausch',ic='phone',t=['Nachricht an jemanden','Message someone'],d=['Schreib heute einer Person, die dir guttut. Ein kurzes Hallo genügt.','Send a message to someone who is good for you. A short hello is enough.'],min=2,minL=1,nutzen='Kontakt halten',sup=['alone','str'],co=['dep','anx'],proto='als Text',quelle='Team')
add(id='A04',kat='Austausch',ic='globe',t=['Im Forum lesen','Read in a forum'],d=['Lies im AMSEL-Forum, wie andere mit einem Thema umgehen, das dich gerade beschäftigt.','Read in the AMSEL forum how others deal with something that is on your mind.'],min=5,minL=3,nutzen='Erfahrungen anderer',sup=['alone'],proto='als Text mit Link',quelle='AMSEL e.V.',url='https://www.amsel.de')

# ---------- Besondere Tage (feste Regeln, keine Rotation) ----------
add(id='R01',kat='Behandlungstag',ic='syringe',t=['Heute ist Behandlungstag','Treatment day'],d=['Deine einzige Aufgabe ist der Termin. Danach ruh dich aus, der Tag zählt voll.','Your only task is the appointment. Rest afterwards, the day counts in full.'],min=0,minL=0,nutzen='Druck rausnehmen',sup=A,proto='spielbar',quelle='Team')
add(id='R02',kat='Ruhemodus',ic='moon',t=['Ausruhen zählt','Resting counts'],d=['Bei neuen oder stärkeren Beschwerden pausieren alle Aufgaben. Jeder Tag zählt trotzdem.','With new or worse symptoms all tasks pause. Every day still counts.'],min=0,minL=0,nutzen='Schutz bei Schub',sup=A,proto='spielbar',quelle='Team')

here = os.path.dirname(os.path.abspath(__file__))
app = os.path.join(here, '..')
json.dump(T, open(os.path.join(app, 'tasks.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
open(os.path.join(app, 'tasks.js'), 'w', encoding='utf-8').write(
    '/* Automatisch erzeugt von tools/taskdb.py. Nicht von Hand ändern. */\nwindow.DEXI_TASKS=' + json.dumps(T, ensure_ascii=False) + ';\n')
print(len(T), 'Aufgaben geschrieben')
