import type { Message } from './plural'
import type { MessageKey } from './index'

/**
 * Deutsche Texte.
 *
 * Der Typ ist `Record<MessageKey, Message>`, sodass ein fehlender Schlüssel zu einem
 * Kompilierfehler führt und nicht stillschweigend auf Tschechisch in der App bleibt.
 */
export const de: Record<MessageKey, Message> = {
  // --- shared -------------------------------------------------------------
  'common.back': 'Zurück',
  'common.close': 'Schließen',
  'common.done': 'Fertig',
  'common.edit': 'Bearbeiten',
  'common.version': 'Version {version}',
  'common.player': 'Spieler {number}',
  'common.strokes': '{count} Schläge',
  'common.points': '{count} Pkt.',
  'common.holePoints': 'Punkte für das Loch',
  'common.dash': '–',

  // --- home screen and menu ------------------------------------------------
  'home.openMenu': 'Menü',
  'home.newRound': 'Neue Runde',
  'home.recentRounds': 'Letzte Runden',
  'home.seeArchive': 'Archiv',
  'home.favoritePlayers': 'Favorisierte Spieler',
  'home.favoriteCourses': 'Favorisierte Plätze',
  'menu.title': 'Menü',
  'menu.courses': 'Plätze',
  'menu.coursesCount': {
    one: '{count} gespeichert',
    other: '{count} gespeichert',
  },
  'menu.players': 'Spieler',
  'menu.playersCount': {
    one: '{count} Mitspieler',
    other: '{count} Mitspieler',
  },
  'menu.archive': 'Archiv',
  'menu.archiveCount': {
    one: '{count} gespielt',
    other: '{count} gespielt',
  },
  'menu.backup': 'Datensicherung',
  'menu.account': 'Konto',
  'menu.appearance': 'Darstellung',
  'menu.themeDark': 'Dunkel',
  'menu.themeLight': 'Hell',

  // --- players (roster management) -----------------------------------------
  'players.title': 'Spieler',
  'players.empty': 'Noch keine gespeicherten Spieler',
  'players.count': {
    one: '{count} gespeicherter Spieler',
    other: '{count} gespeicherte Spieler',
  },
  'players.emptyHint':
    'Mitspieler werden automatisch gespeichert, wenn du eine Runde startest, oder du fügst sie direkt hier hinzu.',
  'players.namePlaceholder': 'Name',
  'players.hcpPlaceholder': 'HCP',
  'players.hcpFor': 'Handicap-Index für {name}',
  'players.add': 'Hinzufügen',
  'players.remove': '{name} entfernen',
  'players.removeConfirm': '{name} aus der Liste entfernen?',
  'players.addFavorite': '{name} auf dem Startbildschirm hervorheben',
  'players.removeFavorite': '{name} nicht mehr auf dem Startbildschirm hervorheben',
  'players.teeFor': 'Standard-Abschlag für {name}',
  'players.defaultTee': 'Standard-Abschlag',
  'players.noTeePreference': 'Kein Standard-Abschlag',

  // --- setup --------------------------------------------------------------
  'setup.subtitle': 'Neue Runde',
  'setup.next': 'Weiter',
  'setup.stepTeeTitle': 'Abschläge und Löcher',
  'setup.stepGameTitle': 'Spielform und Teams',
  'setup.teeIndividualHint':
    'Individuelle Abschläge pro Spieler können im nächsten Schritt festgelegt werden.',
  'setup.noBet': 'Ohne Einsatz spielen',
  'setup.noBetHint': 'Die App berechnet nur das Spielergebnis, ohne Geld.',
  'setup.game': 'Spielform',
  'setup.gameSettings': 'Wertungseinstellungen',
  'setup.gameSettingsFor': 'Wertungseinstellungen für {name}',
  'setup.players': 'Spieler',
  'setup.fixedPlayers': 'Dieses Spiel wird immer von {count} Spielern gespielt.',
  'setup.savedPlayers': 'Gespeicherte Spieler',
  'setup.removePlayer': '{name} aus der Liste entfernen',
  'setup.addPlayer': '{name} zur Runde hinzufügen',
  'setup.allPlayersUsed': 'Alle gespeicherten Spieler sind bereits in der Runde.',
  'setup.pairs': 'Paarungen',
  'setup.pairsChoose': 'Paarungen wählen',
  'setup.pairsHint':
    'Paarungen können während der Runde geändert werden; die Ergebnisse werden neu berechnet.',
  'setup.opponentsHint':
    'Wer gegen wen spielt, kann während der Runde geändert werden; beide Matches werden neu berechnet.',
  'setup.pairsEditHint':
    'Die Änderung gilt sofort und die Runde wird ab Loch 1 neu berechnet. Eingetragene Scores bleiben erhalten.',
  'setup.editRoundSubtitle': 'Rundeneinstellungen',
  'setup.backToRound': 'Zurück zur Runde',
  'setup.versus': 'gegen',
  'setup.stake': 'Einsatz',
  'setup.pointValue': 'Punktwert',
  'setup.pointValueLabel': 'Wert eines Punktes',
  'setup.stakeHint':
    'Am Ende der Runde wird die Punktedifferenz in Geld umgerechnet; die verlierende Seite zahlt an die gewinnende.',
  'setup.holeCount': 'Anzahl der Löcher',
  'setup.holeCountHint': 'Das Par jedes Lochs legst du während des Spielens fest.',
  'setup.holeCountFromCourse': 'Der gewählte Platz gibt die Anzahl der Löcher vor.',
  'setup.holesAll': '18 Löcher',
  'setup.holesFront': '1–9',
  'setup.holesBack': '10–18',
  'setup.holeRangeHint':
    'Ein 18-Loch-Platz kann komplett oder nur als Front Nine bzw. Back Nine gespielt werden. Par, Vorgaben (SI) und Handicaps richten sich nach den gewählten Löchern.',
  'setup.loops': 'Platzschleifen',
  'setup.loopOrder': 'gespielt {order}',
  'setup.loopSelection': {
    one: 'Gespielt wird {loops} – {count} Loch',
    other: 'Gespielt wird {loops} – {count} Löcher',
  },
  'setup.loopsHint':
    'Dieser Platz hat mehr als eine 9-Loch-Schleife, und welche du spielst – sowie in welcher Reihenfolge – ist entscheidend: Jede Kombination hat eigene Par-Werte, Vorgaben und Ratings. Tippe auf eine Schleife zum Hinzufügen oder erneut auf die letzte zum Entfernen. Eine Schleife, die nicht mehr in 18 Löcher passt, startet eine neue Auswahl.',

  // Courses and handicaps
  'setup.course': 'Platz',
  'setup.courseChoice': 'Platz',
  'setup.noCourse': 'Ohne Platz',
  'setup.chooseCourse': 'Platz wählen',
  'setup.newCourse': 'Neuer Platz',
  'setup.editCourse': 'Platz bearbeiten',
  'setup.tee': 'Abschlag',
  'setup.teeForAll': 'Abschlag für alle',
  'setup.playerTee': 'Abschlag für {name}',
  'setup.secondNine': 'Zweite 9 Löcher',
  'setup.secondNineHint':
    'Eine 9-Loch-Schleife kann zweimal hintereinander oder kombiniert mit einer anderen gespielt werden; die Reihenfolge zählt.',
  'setup.sameNineTwice': '{name} erneut',
  'setup.courseHint': 'Par und Vorgaben (SI) stammen vom Platz ({count} Löcher).',
  'setup.noCourseHint':
    'Ohne Platz bleibt alles flexibel: Par wird während des Spielens festgelegt und Handicaps werden nicht verwendet.',
  'setup.handicaps': 'Handicaps',
  'setup.netScoring': 'Mit Vorgabeschlägen spielen (Netto)',
  'setup.handicapIndex': 'Index',
  'setup.handicapStrokes': 'Schläge',
  'setup.handicapShort': 'HCP',
  'setup.handicapFor': 'Handicap für {name}',
  'setup.noHandicap': 'kein HCP',
  'setup.strokesGiven': { one: '{count} Schlag', other: '{count} Schläge' },
  'setup.handicapHintRated':
    'Die Spielvorgabe wird aus dem Rating des Abschlags {tee} berechnet (CR {cr}, SR {sr}).',
  'setup.handicapHintPlain':
    'Der Abschlag hat kein Rating, daher wird die eingegebene Zahl direkt als Vorgabeschläge verwendet.',
  'setup.archive': 'Archiv gespielter Runden',
  'setup.archiveWithCount': 'Archiv gespielter Runden ({count})',
  'setup.backup': 'Datensicherung',
  'setup.signIn': 'Anmelden und sichern',
  'setup.account': 'Konto und Synchronisierung',
  'pwa.installApp': 'Fairsome zum Startbildschirm hinzufügen',
  'pwa.installAppBenefit':
    'Öffne die App mit einem Tipp ohne Adressleiste. Die Score-Erfassung funktioniert auch ohne Empfang.',
  'pwa.installIosTitle': 'Zum Home-Bildschirm hinzufügen',
  'pwa.installIosHint': 'Tippe in Safari auf Teilen und wähle Zum Home-Bildschirm.',
  'pwa.installBrowserTitle': 'App installieren',
  'pwa.installBrowserHint':
    'Öffne das Browser-Menü und wähle App installieren oder Zum Startbildschirm hinzufügen.',
  'pwa.installClose': 'Anleitung schließen',
  'setup.start': 'Runde starten',
  'setup.language': 'Sprache',
  'setup.syncedShort': 'gesichert',
  'setup.syncingShort': 'synchronisiert',
  'setup.offlineShort': 'offline',

  // --- playing ------------------------------------------------------------
  'play.backToSetup': 'Zurück zu den Rundeneinstellungen',
  'play.previousHole': 'Vorheriges Loch',
  'play.nextHole': 'Nächstes Loch',
  'play.hole': 'Loch {number}',
  'play.par': 'Par',
  'play.noScore': 'noch kein Score',
  'play.total': '{strokes} Schläge · {toPar}',
  'play.bonusesFor': '{name}: Extrapunkte',
  'play.minus': '{name}: ein Schlag weniger, Birdie bei leerem Feld',
  'play.score': '{name}: Par eintragen, gedrückt halten zum Löschen',
  'play.plus': '{name}: ein Schlag mehr, Bogey bei leerem Feld',
  'play.hint':
    'Tippe in die Mitte für Par ({par}), auf − für ein Birdie und auf + für ein Bogey. Halte die Zahl gedrückt, um sie zu löschen.',
  'play.strokesReceivedPair': {
    one: 'Die Paarung erhält an diesem Loch 1 Schlag vor',
    other: 'Die Paarung erhält an diesem Loch {count} Schläge vor',
  },
  'play.strokesReceived': {
    one: 'Erhält an diesem Loch {count} Schlag vor',
    other: 'Erhält an diesem Loch {count} Schläge vor',
  },
  'play.standings': 'Zwischenstand',
  'play.finish': 'Beenden',
  'play.account': 'Konto',
  'play.next': 'Nächstes Loch',
  'play.skip': 'Überspringen',
  'play.finishAndSave': 'Runde beenden und speichern',
  'play.saveEdits': 'Fertig, zurück zum Archiv',
  'play.incompleteTitle': 'Die Runde ist nicht vollständig.',
  'play.incompleteConceded':
    'Fehlende Scores an den Löchern {holes} – sie gelten als geschenkt.',
  'play.incompleteUnplayed':
    'Nicht gespielte Löcher {holes} fließen nicht in das Ergebnis ein.',
  'play.incompleteConfirm': 'Runde trotzdem speichern?',

  // --- extra points -------------------------------------------------------
  'bonus.sheetTitle': 'Extrapunkte',
  'bonus.sheetSubtitle': '{name} · Loch {hole}',
  'bonus.none':
    'Für dieses Loch sind keine Extrapunkte verfügbar. Du aktivierst sie vor der Runde in den Spieleinstellungen; Longest gibt es nur auf Par-5-Löchern und Nearest nur auf Par 3.',
  'bonus.footer':
    'Ein Extrapunkt zählt für die gesamte Paarung. Der Wert gilt bei Par, ein besseres Ergebnis vervielfacht ihn gemäß den Spieleinstellungen; bei Bogey oder schlechter gibt es keine Punkte.',
  'bonus.footerPlayer':
    'Ein Extrapunkt zählt für den Spieler, der ihn eingetragen hat. Der Wert gilt bei Par, ein besseres Ergebnis vervielfacht ihn gemäß den Spieleinstellungen; bei Bogey oder schlechter gibt es keine Punkte.',
  'bonus.double.name': 'Doppelter Einsatz',
  'bonus.double.description': 'Ermöglicht das Verdoppeln des Einsatzes auf dem Loch.',
  'bonus.longest.name': 'Longest',
  'bonus.longest.description':
    'Longest Drive; nur auf Par-5-Löchern, für einen einzelnen Spieler.',
  'bonus.nearest.name': 'Nearest',
  'bonus.nearest.description':
    'Nearest to the Pin; nur auf Par 3, für einen einzelnen Spieler.',
  'bonus.bunker.name': 'Bunker (Sandie)',
  'bonus.bunker.description':
    'Aus dem Bunker gespielt und trotzdem ein gutes Ergebnis erzielt.',
  'bonus.doubleBunker.name': 'Doppelbunker',
  'bonus.doubleBunker.description': 'Zwei Bunker auf einem einzigen Loch.',
  'bonus.water.name': 'Wasser',
  'bonus.water.description': 'Ball im Wasser und trotzdem ein gutes Ergebnis erzielt.',
  'bonus.barkie.name': 'Barkie',
  'bonus.barkie.description':
    'Einen Baum getroffen und trotzdem ein gutes Ergebnis erzielt.',
  'bonus.arnie.name': 'Arnie',
  'bonus.arnie.description':
    'Ein gutes Ergebnis erzielt, ohne jemals auf dem Fairway gewesen zu sein.',

  // --- scoring settings ---------------------------------------------------
  'gameSettings.title': 'Wertung',
  'gameSettings.intro':
    'Null bedeutet aus – ein solcher Extrapunkt wird gar nicht angeboten.',
  'gameSettings.introTeam':
    'Null bedeutet aus – ein solcher Extrapunkt wird gar nicht angeboten. Der Wert gilt bei Par, ein besseres Ergebnis vervielfacht ihn gemäß den Einstellungen unten; bei Bogey oder schlechter gibt es keine Punkte. Ein Bonus zählt immer für die gesamte Paarung.',
  'gameSettings.introPlayer':
    'Null bedeutet aus – ein solcher Extrapunkt wird gar nicht angeboten. Der Wert gilt bei Par, ein besseres Ergebnis vervielfacht ihn gemäß den Einstellungen unten; bei Bogey oder schlechter gibt es keine Punkte. Ein Bonus zählt für den Spieler, der ihn eingetragen hat.',
  'gameSettings.recalculateConfirm':
    'Die Wertungseinstellungen wurden geändert. Aktuelle Runde ebenfalls damit neu berechnen? Eingetragene Scores bleiben erhalten, nur Punkte und Geld ändern sich.',
  'gameSettings.noOptions': 'Diese Spielform hat keine weiteren Wertungsoptionen.',
  'gameSettings.extraPoints': 'Extrapunkte',
  'gameSettings.bonusValue': 'Wert des {name} Bonus',
  'gameSettings.decreaseValue': 'Wert verringern: {name}',
  'gameSettings.increaseValue': 'Wert erhöhen: {name}',
  'gameSettings.pointsSuffix': 'Pkt.',
  'gameSettings.multipliers': 'Ergebnis-Multiplikatoren',
  'gameSettings.multipliersHint':
    'Wie oft der Extrapunkt zählt, wenn das Loch unter Par gespielt wird. Par zählt immer einfach.',
  'gameSettings.multipliersWithHandicap': 'Handicap anwenden',
  'gameSettings.multipliersWithHandicapNote':
    'Deaktiviert richtet sich der Multiplikator nach dem tatsächlichen Score – ein Birdie bedeutet eins unter Platz-Par. Aktiviert gilt in einer Nettorunde das persönliche Par, sodass einem Spieler mit einem Vorgabeschlag an diesem Loch bereits ein Par reicht.',
  'gameSettings.multiplierFor': 'Multiplikator für {name}',
  'gameSettings.otherOptions': 'Weitere Optionen',
  'gameSettings.doubleClosing': 'Löcher 9 und 18 zählen doppelt',
  'gameSettings.doubleClosingNote': 'bei einer 9-Loch-Runde nur das letzte Loch',
  'gameSettings.noDoubleBonuses': 'Extrapunkte nicht verdoppeln',
  'gameSettings.noDoubleBonusesNote':
    'weder ein doppeltes Loch noch „Doppelter Einsatz“ vervielfacht Extrapunkte',
  'gameSettings.confirmLongest': 'Longest bestätigen',
  'gameSettings.confirmNearest': 'Nearest bestätigen',
  'gameSettings.confirmNote':
    'bei einem Ergebnis schlechter als PAR geht der Punkt an die Gegner',
  'gameSettings.confirmPlayerNote': 'schlechter als Par bringt der Bonus keine Punkte',
  'gameSettings.confirmByPersonalPar': 'Longest gegen persönliches Par bestätigen',
  'gameSettings.confirmByPersonalParNote':
    'in einer Handicap-Runde wird Longest gegen das Loch-Par zuzüglich der Vorgabeschläge des Spielers bestätigt; Nearest wird immer gegen Brutto-Par bestätigt und eine Bruttorunde bleibt unberührt',
  'gameSettings.confirmSkinsByPar': 'Mit Par bestätigen',
  'gameSettings.confirmSkinsByParNote':
    'Der Lochgewinner muss am nächsten Loch mindestens Par spielen, sonst wandert der Skin in den Pot.',
  'gameSettings.dotVariant': 'Variante',
  'gameSettings.dotVariantNine': 'Nine Dot · 9 Pkt.',
  'gameSettings.dotVariantSix': 'Six Dot · 6 Pkt.',
  'gameSettings.dotVariantNote':
    'Nine Dot verteilt 9 Punkte (5-3-1), Six Dot verteilt 6 Punkte (4-2-0). Die Runde speichert ihre Variante, sodass spätere Änderungen abgeschlossene Runden nicht neu bewerten.',
  'gameSettings.sweepOnTwoStrokes': 'Sieg mit 2 Schlägen bringt alle {count} Punkte',
  'gameSettings.sweepOnTwoStrokesNote':
    'Gewinnst du das Loch mit zwei oder mehr Schlägen Vorsprung, erhältst du alle Punkte des Lochs. Der Abstand wird gegen einen eingetragenen zweiten Score gemessen.',
  'gameSettings.doubleSweepOnBirdie': 'Ein Birdie verdoppelt auf {count}',
  'gameSettings.doubleSweepOnBirdieNote':
    'Ein Sieg mit zwei Schlägen Vorsprung und Birdie oder besser verdoppelt die Punkte. Nur verfügbar, wenn die Option oben aktiviert ist.',
  'gameSettings.doubleBest': 'Double Best',
  'gameSettings.doubleBestNote':
    'Ein Extrapunkt, wenn beide Partner besser gespielt haben als beide Gegner.',
  'gameSettings.doubleBestValue': 'Wert für Double Best',

  // --- results ------------------------------------------------------------
  'results.archived': 'Archivierte Runde',
  'results.final': 'Ergebnisse',
  'results.live': 'Zwischenstand',
  'results.onlyPlayed':
    'Es werden nur Löcher gezählt, für die bereits ein Score vorliegt.',
  'results.conceded':
    'Geschenkte Löcher: {holes} – die Paarung hat dort das Gesamtergebnis verloren.',
  'results.unplayed':
    'Die Runde wurde vorzeitig beendet, die Löcher {holes} wurden nicht gespielt.',
  'results.settlement': 'Abrechnung',
  'results.totalWinnings': 'Gesamtgewinne',
  'results.optimizedPayments': 'Optimierte Zahlungen',
  'results.detailedPayments': 'Einzelzahlungen',
  'results.pointWorth': 'Ein Punkt entspricht {money}.',
  'results.doubleClosingNote': 'Die Löcher 9 und 18 zählten doppelt.',
  'results.configuration': 'Rundenwertung',
  'results.configDoubleClosing': 'Löcher 9 und 18 doppelt',
  'results.configDoubleBest': 'Double Best {count} Pkt.',
  'results.configNoDoubleBonuses': 'Extrapunkte werden nicht verdoppelt',
  'results.configConfirmSkinsByPar': 'gewonnene Skins werden mit Par bestätigt',
  'results.backToArchive': 'Zurück zum Archiv',
  'results.editScores': 'Scores bearbeiten',
  'results.backToPlay': 'Zurück zur Runde',
  'results.newRound': 'Neue Runde',
  'results.discardRound': 'Laufende Runde verwerfen',
  'results.discardConfirm':
    'Die laufende Runde wird gelöscht und kann nicht wiederhergestellt werden. Wirklich verwerfen?',

  // --- scorecard ----------------------------------------------------------
  'scorecard.hole': 'Loch',
  'scorecard.holeShort': 'L',
  'scorecard.par': 'Par',
  'scorecard.total': 'Gesamt',
  'scorecard.gameTotal': 'P',

  // --- archive ------------------------------------------------------------
  'archive.title': 'Archiv',
  'archive.empty': 'Noch keine Runden gespielt',
  'archive.count': { one: '{count} gespielte Runde', other: '{count} gespielte Runden' },
  'archive.emptyHint':
    'Beendete Runden werden hier automatisch gespeichert, sobald du am letzten Loch auf „Runde beenden und speichern“ tippst.',
  'archive.noResult': 'kein Ergebnis',
  'archive.draw': 'Unentschieden: {names}',
  'archive.holes': { one: '{count} Loch', other: '{count} Löcher' },
  'archive.holesPartial': '{done} von {total} Löchern',
  'archive.netScoring': 'Netto HCP',
  'archive.grossScoring': 'Brutto',
  'archive.deleteConfirm': 'Runde vom {date} aus dem Archiv löschen?',
  'archive.deleteLabel': 'Runde vom {date} löschen',

  // --- file backup --------------------------------------------------------
  'backup.title': 'Datensicherung',
  'backup.subtitle': 'Exportieren und Wiederherstellen',
  'backup.intro':
    'Runden, Spieler und Einstellungen werden nur auf diesem Gerät gespeichert. Eine Sicherung exportiert sie in eine Datei – vor einem Gerätewechsel oder einfach zur Sicherheit.',
  'backup.exportTitle': 'Sichern',
  'backup.download': 'Sicherung herunterladen',
  'backup.downloadHint':
    'Eine JSON-Datei mit allem: der laufenden Runde, dem Archiv, der Spielerliste und den Wertungseinstellungen. Auf dem iPhone wird die Datei über das Teilen-Menü angeboten – speichere sie unter Dateien oder sende sie dir per E-Mail.',
  'backup.downloaded': 'Die Sicherung wurde heruntergeladen.',
  'backup.importTitle': 'Aus Sicherung wiederherstellen',
  'backup.merge': 'Zusammenführen',
  'backup.replace': 'Alles ersetzen',
  'backup.mergeHint':
    'Runden aus der Sicherung werden zu den vorhandenen hinzugefügt und nichts wird gelöscht. Die laufende Runde bleibt unverändert.',
  'backup.replaceHint':
    'Alle aktuellen Daten werden verworfen und durch die Sicherung ersetzt. Nützlich auf einem neuen Gerät.',
  'backup.choose': 'Sicherungsdatei auswählen',
  'backup.mergeConfirm':
    'Sicherung vom {date} mit den aktuellen Daten zusammenführen? Es wird nichts gelöscht, die Sicherung enthält {count} Runden.',
  'backup.replaceConfirm':
    'Alle Daten durch die Sicherung vom {date} ersetzen? Aktuelle Runden werden gelöscht. Die Sicherung enthält {count} Runden.',
  'backup.summary': 'Das Archiv enthält {count} Runden',
  'backup.summaryAdded': 'davon {count} neu',
  'backup.summaryCurrent': 'die laufende Runde wurde ebenfalls wiederhergestellt',
  'backup.errorInvalid':
    'Diese Datei ist keine Fairsome-Sicherung oder sie ist beschädigt.',
  'backup.errorTooNew':
    'Die Sicherung stammt aus einer neueren Version der App. Aktualisiere die App und versuche es erneut.',

  // --- account and sync ---------------------------------------------------
  'account.title': 'Konto',
  'account.subtitle': 'Cloud-Sicherung',
  'account.disabledNotice':
    'Für diese Version ist keine Cloud-Verbindung eingerichtet, daher ist keine Anmeldung möglich. Sichere deine Daten vorerst über den Bildschirm „Datensicherung“.',
  'account.missingTitle': 'Was fehlt',
  'account.missingHint':
    'Dieser Build hat diese Werte nicht erhalten – füge sie dem Repository als GitHub Secrets hinzu (Settings → Secrets and variables → Actions) und starte das Deployment erneut:',
  'account.missingFooter':
    'Der Ablauf ist in docs/sync.md beschrieben. Die App-Version ist {version} – prüfe, ob dies die bereitgestellte Version ist.',
  'account.signedIn': 'Angemeldet',
  'account.lastSync': 'Letzte Synchronisierung {time}.',
  'account.syncNow': 'Jetzt synchronisieren',
  'account.signOutTitle': 'Abmelden',
  'account.signOutHint':
    'Nach dem Abmelden bleiben die Runden auf diesem Gerät, werden aber nicht mehr gesichert. Daten in der Cloud werden nicht gelöscht – sie erscheinen wieder, sobald du dich erneut anmeldest. Bei der nächsten Anmeldung kannst du ein anderes Google-Konto wählen.',
  'account.signOut': 'Abmelden',
  'account.deleteTitle': 'Konto löschen',
  'account.deleteHint':
    'Löscht das Konto und alle Daten in der Cloud. Runden auf diesem Smartphone bleiben erhalten – wenn du sie mitnehmen möchtest, erstelle vorher eine Dateisicherung.',
  'account.delete': 'Konto und Cloud-Daten löschen',
  'account.deleteConfirm':
    'Konto und alle Daten in der Cloud löschen?\n\nAuf diesem Smartphone gespeicherte Runden bleiben erhalten. Du verlierst die Sicherung und den Zugriff von anderen Geräten. Dies kann nicht rückgängig gemacht werden.',
  'account.intro':
    'Ohne Anmeldung werden Runden nur auf diesem Gerät gespeichert. Durch die Anmeldung mit einem Google-Konto werden sie gesichert und sind überall verfügbar – auf Smartphone, Tablet oder Computer.',
  'account.signIn': 'Mit Google anmelden',
  'account.signingIn': 'Anmeldung läuft…',
  'account.preparing': 'Anmeldung wird vorbereitet…',
  'account.optional':
    'Nichts ist verpflichtend – die App funktioniert ohne Anmeldung genau gleich. Eine Dateisicherung findest du unter „Datensicherung“.',
  'account.storedTitle': 'Was gespeichert wird',
  'account.storedHint':
    'Gespielte Runden, die Liste der Mitspieler und die Wertungseinstellungen. Vom Google-Konto nur E-Mail-Adresse und Name, damit die Daten dir zugeordnet werden können. Sonst wird nichts erfasst und nichts weitergegeben.',
  'account.privacy': 'Datenschutzerklärung',

  // sync status
  'sync.disabled': 'Synchronisierung ist in dieser Version nicht verfügbar.',
  'sync.anonymous': 'Nicht angemeldet – Daten befinden sich nur auf diesem Gerät.',
  'sync.syncing': 'Synchronisierung läuft…',
  'sync.synced': 'Daten sind gesichert.',
  'sync.offline': 'Offline. Änderungen werden gesendet, sobald wieder Empfang besteht.',
  'sync.error':
    'Synchronisierung fehlgeschlagen. Beim nächsten Start wird es erneut versucht.',

  // sign-in errors
  'signIn.network':
    'Anmeldung wegen Verbindungsproblemen fehlgeschlagen. Bitte versuche es erneut.',
  'signIn.unavailable': 'Anmeldung fehlgeschlagen. Bitte versuche es erneut.',
  'signIn.notReady':
    'Die Anmeldung wird noch vorbereitet, bitte versuche es gleich noch einmal.',
  'signIn.unknown': 'Etwas ist schiefgelaufen. Bitte versuche es erneut.',

  // sync errors
  'syncError.permissionDenied':
    'Die Datenbank hat den Zugriff verweigert. Die Regeln sind wahrscheinlich nicht bereitgestellt – Firebase Console → Firestore Database → Rules.',
  'syncError.notFound':
    'Die Firestore-Datenbank existiert nicht. Erstelle sie: Firebase Console → Build → Firestore Database → Create database.',
  'syncError.unavailable':
    'Die Datenbank ist nicht verfügbar. Sie wurde entweder nicht erstellt oder ist nicht erreichbar.',
  'syncError.unauthenticated':
    'Deine Anmeldung ist abgelaufen. Melde dich ab und erneut an.',
  'syncError.failedPrecondition':
    'Firestore meldet, dass das Projekt nicht bereit ist – prüfe, ob die Datenbank existiert.',
  'syncError.other': 'Fehler {code}.',
  'syncError.unknown': 'Unbekannter Synchronisierungsfehler.',

  // --- privacy policy -----------------------------------------------------
  'privacy.title': 'Datenschutz',
  'privacy.offlineTitle': 'Ohne Anmeldung',
  'privacy.offline':
    'Ohne Anmeldung sendet die App keinerlei Daten nach außen. Alle Daten – gespielte Runden, Spielernamen und Einstellungen – verbleiben im Browser-Speicher auf deinem Gerät. Es gibt kein Konto und keinen Server, der davon weiß.',
  'privacy.cloudTitle': 'Mit Anmeldung',
  'privacy.cloud':
    'Wenn du dich mit einem Google-Konto anmeldest, werden diese Daten in Google Firebase (Firestore) gespeichert, damit sie gesichert und auf anderen Geräten verfügbar sind:',
  'privacy.itemRounds':
    'gespielte und laufende Runden inklusive Scores, Spielern und Wertungseinstellungen',
  'privacy.itemRoster': 'die Liste der gespeicherten Mitspieler',
  'privacy.itemSettings': 'Einsatz- und Wertungseinstellungen',
  'privacy.itemAccount':
    'E-Mail-Adresse und Name aus dem Google-Konto, damit die Daten dir zugeordnet werden können',
  'privacy.accessTitle': 'Wer auf die Daten zugreifen kann',
  'privacy.access':
    'Nur du. Die Datenbankregeln sind so eingestellt, dass nur der angemeldete Eigentümer auf seine Daten zugreifen kann. Nichts wird weitergegeben, für Werbung oder Profiling verwendet. Auftragsverarbeiter für die Speicherung ist Google Ireland Limited als Betreiber von Firebase.',
  'privacy.retentionTitle': 'Speicherdauer',
  'privacy.retention':
    'Bis du sie löschst. Du löschst das Konto und alle Cloud-Daten über die Schaltfläche „Konto und Cloud-Daten löschen“ auf dem Konto-Bildschirm. Die Löschung erfolgt sofort und kann nicht rückgängig gemacht werden.',
  'privacy.rightsTitle': 'Deine Rechte',
  'privacy.rights':
    'Du hast das Recht auf Auskunft, Berichtigung, Löschung und Übertragbarkeit deiner Daten. Auskunft und Datenübertragbarkeit werden durch die Schaltfläche „Sicherung herunterladen“ unter Datensicherung abgedeckt, die alles im offenen JSON-Format exportiert. Du kannst Daten direkt in der App berichtigen und über die obige Schaltfläche löschen.',
  'privacy.contactTitle': 'Kontakt',
  'privacy.contact':
    'Verantwortlicher für die Datenverarbeitung ist der Betreiber der App. Bei Fragen zur Verarbeitung schreibe an',
  'privacy.publicVersion': 'Eine öffentliche Version dieser Seite findest du unter',

  // --- hole results -------------------------------------------------------
  'score.eagle': 'Eagle oder besser',
  'score.birdie': 'Birdie',
  'score.par': 'Par',
  'score.bogey': 'Bogey',
  'score.double': 'Doppelbogey',
  'score.triple': 'Triplebogey oder schlechter',

  // --- result multipliers -------------------------------------------------
  'tee.sheetTitle': 'Abschlag – {name}',
  'tee.useForAll': 'Für alle Spieler verwenden',
  'tee.notRated': 'nicht geratet',
  'tee.rating': 'CR {cr} / SR {sr}',
  'tier.birdie.name': 'Birdie',
  'tier.birdie.note': 'eins unter Par',
  'tier.eagle.name': 'Eagle',
  'tier.eagle.note': 'zwei unter Par',
  'tier.albatross.name': 'Albatros',
  'tier.albatross.note': 'drei unter Par',
  'tier.condor.name': 'Kondor',
  'tier.condor.note': 'vier oder mehr unter Par',

  // --- games --------------------------------------------------------------
  'games.best-aggregate.name': 'Best Aggregate',
  'games.best-aggregate.tagline':
    'Zwei Paarungen, Punkte für Ergebnisse und optionale Boni',
  'games.best-aggregate.rules':
    'Immer vier Spieler in zwei Paarungen. An jedem Loch werden der bessere Ball und das Gesamtergebnis (Aggregate) beider Partner verglichen. Zusatzpunkte und Multiplikatoren richten sich nach den Spieleinstellungen. Die Paarung mit den meisten Punkten gewinnt.',
  'games.left-right.name': 'Left-Right',
  'games.left-right.tagline':
    '(Edges-Centers) · Paarungen nach den Abschlägen, neue Paarungen an jedem Loch',
  'games.left-right.rules':
    'Immer vier Spieler. Vor jedem Loch werden die beiden Paarungen anhand der ersten Schläge gebildet. Die Wertung entspricht Best Aggregate, aber die Punkte werden für jeden Spieler einzeln entsprechend seiner Paarung an diesem Loch verbucht.',
  'games.skins.name': 'Skins',
  'games.skins.tagline': 'Jedes Loch ist ein Skin, bei Gleichstand wandert er weiter',
  'games.skins.rules':
    'Wird im Einzel gespielt, 2 bis 4 Spieler. Jedes Loch ist ein Skin und geht an den Spieler mit dem niedrigsten Score. Bei Gleichstand wird der Skin nicht vergeben und auf das nächste Loch übertragen. Der Spieler mit den meisten Skins gewinnt.',
  'games.match-play.name': 'Lochwettspiel',
  'games.match-play.tagline': 'Ein Match nach Löchern, nicht nach Schlägen',
  'games.match-play.rules':
    'Ein Match zwischen zwei Seiten – entweder zwei Einzelspieler oder zwei Paarungen, bei denen der bessere Ball zählt. Wer das Loch besser spielt, geht 1 auf; ein unentschiedenes Loch wird geteilt. Das Match endet, sobald der Vorsprung größer ist als die Anzahl der verbleibenden Löcher.',
  'games.foursome.name': 'Vierer (Foursome)',
  'games.foursome.tagline': 'Ein Ball pro Paarung, gespielt nach Löchern',
  'games.foursome.rules':
    'Lochwettspiel zwischen zwei Paarungen mit jeweils einem gemeinsamen Ball: Die Paarung schlägt einmal ab und spielt danach abwechselnd, hat also einen Score pro Loch. Wer das Loch besser spielt, geht 1 auf; ein unentschiedenes Loch wird geteilt. Pro Paarung wird ein Score eingetragen. Bei Nettowertung erhält die Paarung die Hälfte der Summe der Spielvorgaben beider Partner.',
  'games.singles-matches.name': 'Zwei Einzel-Matches',
  'games.singles-matches.tagline': 'Vier Spieler in einem Flight, zwei getrennte Matches',
  'games.singles-matches.rules':
    'Vier Spieler gehen gemeinsam in einem Flight auf die Runde, spielen aber zwei getrennte Einzel-Matches – lege unter „Gegner“ fest, wer gegen wen spielt. Jedes Match wird eigenständig gewertet, einschließlich Geld: Das Ergebnis des einen hat keinen Einfluss auf das andere. Wer das Loch besser spielt, geht 1 auf; ein unentschiedenes Loch wird geteilt.',
  'games.stableford.name': 'Stableford',
  'games.stableford.tagline':
    'Punkte pro Loch, ein schlechtes Loch ruiniert nicht die Runde',
  'games.stableford.rules':
    'Wird im Einzel gespielt, 1 bis 4 Spieler. Jedes Loch bringt Punkte im Verhältnis zum Par: Par 2 Punkte, Birdie 3, Eagle 4, Bogey 1, Doppelbogey oder schlechter 0 Punkte. Bei aktiver Nettowertung zählt das Ergebnis nach Abzug der Vorgabeschläge, die ein Spieler an dem Loch gemäß Vorgabeindex (SI) erhält. Der Spieler mit den meisten Punkten gewinnt.',
  'games.dots.name': 'Dots',
  'games.dots.tagline':
    'Nine Dot oder Six Dot · Punkte nach Platzierung am Loch, drei Spieler',
  'games.dots.rules':
    'Ein Spiel für drei Spieler. An jedem Loch steht eine feste Punktzahl auf dem Spiel und wird nach Platzierung aufgeteilt. Nine Dot vergibt 9 Punkte: 5-3-1, 4-4-1 bei Gleichstand der beiden Besten, 5-2-2 bei Gleichstand der beiden Schlechtesten und 3-3-3 bei Gleichstand aller drei. Six Dot vergibt 6 Punkte: 4-2-0, 3-3-0, 4-1-1 und 2-2-2. Die Variante und beide Zusatzregeln werden in den Wertungseinstellungen festgelegt.',

  // Best Aggregate
  // --- hole points breakdown ----------------------------------------------
  'breakdown.title': 'Punkteaufschlüsselung',
  'breakdown.subtitle': '{name} · Loch {hole}',
  'breakdown.open': 'Punkteaufschlüsselung: {name}',
  'breakdown.versus': '{own} gegen {other}',
  'breakdown.net': 'Netto {value}',
  'breakdown.gross': 'Brutto {value}',
  'breakdown.total': 'Punkte für das Loch',
  'breakdown.empty': 'An diesem Loch gibt es noch nichts aufzuschlüsseln.',
  'breakdown.doubled': 'Dieses Loch zählt doppelt.',
  'breakdown.pending': 'eingetragen von {name} – noch nicht bestätigt',
  'breakdown.forfeited': 'verfallen, eingetragen von {name}',
  'breakdown.handicapOn': 'Birdies und Eagles werden netto bewertet (Handicap anwenden).',
  'breakdown.handicapOff': 'Birdies und Eagles werden nach Bruttoschlägen bewertet.',
  'best.doubleBest': 'Double Best',
  'best.doubleBestNote': 'beide Bälle besser als die Gegner',
  'best.points': 'Punkte',
  'best.headerNote': 'Aktueller Stand',
  'best.pointsDescription':
    'Pro Loch: Punkte für den besten Ball, niedrigeres Gesamtergebnis und weitere Boni gemäß den Spieleinstellungen.',
  'best.best': 'Best',
  'best.aggregate': 'Gesamt',
  'best.holePoints': 'Punkte',
  'best.detailBest': 'BEST {count}',
  'best.detailAggregate': 'Gesamt {count}',
  'best.detailDoubleBest': '2×BEST {count}',
  'best.detailBonus': 'Bonus {count}',
  'best.detailExtra': 'Extra {count}',
  'best.conceded': 'geschenkt',

  // Left-Right
  'leftRight.left': 'Links',
  'leftRight.right': 'Rechts',
  'leftRight.setupTitle': 'Paarungen',
  'leftRight.setupHint': 'Wähle die Paarungen anhand der ersten Abschläge.',
  'leftRight.setupReady': 'Paarungen sind bereit.',
  'leftRight.title': 'Spielerpunkte',
  'leftRight.description':
    'Die Paarungspunkte an jedem Loch werden beiden Spielern gutgeschrieben.',
  'leftRight.detail': 'Paarungspunkte an den einzelnen Löchern',
  'leftRight.headerNote': 'Einzelpunkte gesamt',
  'leftRight.pairing': 'Paarungen',
  'leftRight.notReady': 'zuerst Paarungen festlegen',
  'leftRight.scorecardPair': 'Paarung: {pair}',
  'leftRight.column': 'P',

  // Skins
  'skins.title': 'Skins',
  'skins.pending': '{count} Skins sind noch im Pot.',
  'skins.description':
    'Ein geteiltes Loch vergibt keinen Skin und überträgt ihn auf das nächste.',
  'skins.noHole': 'noch kein Loch',
  'skins.wonHoles': '{count} Löcher gewonnen: {holes}',
  'skins.scoreDetail': 'Skins {skins} · Extra {extra} Pkt.',
  'skins.scorecardSkin': {
    one: '{name}: 1 Skin',
    other: '{name}: {count} Skins',
  },
  'skins.scorecardSkinCarried':
    '{name}: Skin von diesem Loch wurde übertragen und später gewonnen',
  'skins.scorecardExtra': {
    one: '{name}: +1 Extrapunkt',
    other: '{name}: +{count} Extrapunkte',
  },
  'skins.scorecardTotal': '{name}: {skins} Skins +{extra} Extrapunkte = {total} gesamt',
  'skins.headerNote': 'Skins + Extrapunkte',
  'skins.atStake': 'Im Pot',
  'skins.reservedBy': 'Reserviert von',
  'skins.takes': 'Gewinnt',

  // Stableford
  'stableford.title': 'Punkte',
  'stableford.description': 'Par 2 Punkte, Birdie 3, Eagle 4, Bogey 1, schlechter 0.',
  'stableford.netDescription':
    'Netto: Schläge werden gemäß dem Vorgabeindex (SI) des Lochs abgezogen. Par 2 Punkte, Birdie 3, Eagle 4, Bogey 1, schlechter 0.',
  'stableford.grossDetail': 'Brutto',
  'stableford.netDetail': 'Netto, HCP {handicap}',
  'stableford.column': 'P',
  'stableford.received': 'Vorgabe',
  'stableford.relativeStrokes': {
    one: '{name}: {count} Schlag vor vom besten HCP',
    other: '{name}: {count} Schläge vor vom besten HCP',
  },
  'stableford.headerNote': 'Punkte pro Loch: Par 2, Birdie 3, Eagle 4, Bogey 1.',
  'stableford.headerNetNote':
    'Nettopunkte basierend auf dem Vorgabeindex (SI) des Lochs.',

  // Dots (Nine Dot / Six Dot)
  'dot.nineName': 'Nine Dot',
  'dot.sixName': 'Six Dot',
  'dot.title': 'Punkte',
  'dot.description': '{variant}: Jedes Loch verteilt {count} Punkte unter drei Spielern.',
  'dot.headerNote': '{variant} · {count} Punkte pro Loch',
  'dot.column': 'P',
  'dot.columnAria': '{name}: Punkte für das Loch',

  // Course editor
  'scorecard.turnShort': 'OUT',
  'scorecard.turn': 'Zwischensumme Front Nine',
  'scorecard.strokeIndex': 'Vorgabeindex des Lochs',
  'scorecard.strokeIndexShort': 'SI',
  'scorecard.title': 'Scorekarte',
  'scorecard.dotsCourse': 'Platz',
  'scorecard.dotsBestPlayer': 'Bester Spieler',
  'scorecard.dotsCourseAria': {
    one: '{name}: {count} Schlag aus der Spielvorgabe',
    other: '{name}: {count} Schläge aus der Spielvorgabe',
  },
  'scorecard.dotsBestPlayerAria': {
    one: '{name}: {count} Schlag vor vom besten HCP',
    other: '{name}: {count} Schläge vor vom besten HCP',
  },

  // Course picker
  'picker.title': 'Platz wählen',
  'picker.startTitle': 'Wo spielst du?',
  'picker.browseTitle': 'Plätze',
  'picker.skipCourse': 'Ohne Platz spielen',
  'picker.count': '{stored} auf diesem Smartphone, {total} verfügbar',
  'picker.loading': 'Platzkatalog wird geladen…',
  'picker.inCatalog': 'im Katalog',
  'picker.downloaded': 'heruntergeladen',
  'picker.privateCourse': 'privat',
  'picker.downloading': 'wird heruntergeladen…',
  'picker.rated': 'geratet',
  'picker.notRated': 'nicht geratet',
  'picker.errorOffline':
    'Der Katalog konnte nicht geladen werden, wahrscheinlich besteht keine Verbindung. Auf diesem Smartphone gespeicherte Plätze funktionieren weiterhin.',
  'picker.errorMissing':
    'Der Katalog antwortet nicht unter seiner Adresse. Auf diesem Smartphone gespeicherte Plätze funktionieren weiterhin.',
  'picker.errorBroken':
    'Der Katalog hat etwas zurückgegeben, das die App nicht versteht. Auf diesem Smartphone gespeicherte Plätze funktionieren weiterhin.',
  'picker.search': 'Nach Name oder Club suchen',
  'picker.sortNearest': 'Nach Entfernung von meinem Standort sortieren',
  'picker.sortGrouped': 'Nach Gruppen und alphabetisch sortieren',
  'picker.country': 'Land',
  'picker.allCountries': 'Alle Länder',
  'picker.locationUnavailable':
    'Standort ist nicht verfügbar. Plätze werden nach Gruppen und alphabetisch angezeigt.',
  'picker.addFavorite': '{name} zu Favoriten hinzufügen',
  'picker.removeFavorite': '{name} aus Favoriten entfernen',
  'picker.noCourseMeta':
    'Par wird während des Spielens festgelegt, Handicaps werden nicht verwendet.',
  'picker.credit': 'Plätze aus dem offenen Fairsome-Katalog, unter ODbL lizenziert.',
  'picker.creditLink': 'Quelle und Korrekturen',
  'picker.holes': { one: '{count} Loch', other: '{count} Löcher' },
  'picker.loops': { one: '{count} Schleife', other: '{count} Schleifen' },
  'picker.tees': { one: '{count} Abschlag', other: '{count} Abschläge' },
  'picker.noTees': 'keine Abschläge',
  'picker.nothingFound':
    'Nichts gefunden. Versuche einen anderen Namen oder füge den Platz manuell hinzu.',

  'course.newTitle': 'Neuer Platz',
  'course.editTitle': 'Platz bearbeiten',
  'course.name': 'Name',
  'course.namePlaceholder': 'z. B. St Andrews',
  'course.nameRequired': 'Der Platz benötigt einen Namen.',
  'course.parTotal': 'Platz-Par: {count}',
  'course.attribution': 'Datenquelle: {source}',
  'course.holes': 'Löcher',
  'course.holesHint':
    'Lege Par und Schwierigkeit jedes Lochs fest. Der Vorgabeindex (SI) wird mit den Schaltflächen verschoben, damit die Rangfolge ohne Duplikate erhalten bleibt.',
  'course.loopName': 'Name der Schleife {number}',
  'course.loopsHint':
    'Ein Platz mit mehr als 18 Löchern wird in 9-Loch-Schleifen unterteilt. Daraus stellst du beim Einrichten eines Spiels eine Runde zusammen, wobei die Reihenfolge zählt.',
  'course.parForHole': 'Par {par} an Loch {hole}',
  'course.siShort': 'SI {si}',
  'course.harder': 'Loch {hole} ist schwerer',
  'course.easier': 'Loch {hole} ist leichter',
  'course.tees': 'Abschläge',
  'course.teesHint':
    'Course Rating und Slope Rating werden nur benötigt, um einen Handicap-Index in Spielvorgabeschläge umzurechnen. Der Platz funktioniert auch ohne sie. Gib für einen 9-Loch-Platz das 9-Loch-Rating ein, sonst fällt das Handicap etwa doppelt so hoch aus.',
  'course.teeName': 'Name des Abschlags',
  'course.teeNamePlaceholder': 'z. B. Gelb',
  'course.tee.black': 'Schwarz',
  'course.tee.blue': 'Blau',
  'course.tee.bronze': 'Bronze',
  'course.tee.darkGreen': 'Dunkelgrün',
  'course.tee.gold': 'Gold',
  'course.tee.green': 'Grün',
  'course.tee.jade': 'Jade',
  'course.tee.members': 'Mitglieder',
  'course.tee.men': 'Herren',
  'course.tee.middle': 'Mitte',
  'course.tee.orange': 'Orange',
  'course.tee.players': 'Spieler',
  'course.tee.purple': 'Violett',
  'course.tee.red': 'Rot',
  'course.tee.silver': 'Silber',
  'course.tee.tournament': 'Turnier',
  'course.tee.white': 'Weiß',
  'course.tee.yellow': 'Gelb',
  'course.tee.number': 'Abschlag {number}',
  'course.courseRating': 'CR',
  'course.slopeRating': 'SR',
  'course.courseRatingFor': 'Course Rating des Abschlags {tee}',
  'course.slopeRatingFor': 'Slope Rating des Abschlags {tee}',
  'course.addTee': 'Abschlag hinzufügen',
  'course.removeTee': 'Abschlag entfernen',
  'course.delete': 'Platz löschen',
  'course.save': 'Platz speichern',

  // Match play
  'match.title': 'Match-Status',
  'match.notStarted': 'Das Match hat noch nicht begonnen',
  'match.allSquareRemaining': 'All Square, noch {count} Löcher zu spielen',
  'match.wins': '{name} gewinnt {lead}&{remaining}',
  'match.winsFinal': '{name} gewinnt {lead} AUF',
  'match.allSquareFinished': 'All Square nach dem letzten Loch',
  'match.dormie': '{name} liegt {lead} AUF (dormie), noch {remaining} Löcher zu spielen',
  'match.leads': '{name} liegt {lead} AUF, noch {remaining} Löcher zu spielen',
  'match.allSquare': 'AS',
  'match.up': '{count} AUF',
  'match.down': '{count} DOWN',
  'match.detail': '{won} Löcher gewonnen · {halved} geteilt',
  'match.takesHole': 'Loch geht an',
  'match.scorecardWonHole': '{name}: Loch gewonnen',
  'match.outOfPlayShort': 'Entschieden',
  'match.remainingShort': { one: 'noch {count} Loch', other: 'noch {count} Löcher' },
  'match.dormieShort': {
    one: 'dormie · noch {count} Loch',
    other: 'dormie · noch {count} Löcher',
  },
  'match.dormieOnly': 'dormie',
  'match.resultShort': '{lead}&{remaining}',
  'match.finalShort': 'Ende · {lead} AUF',
  'match.finishedShort': 'beendet',
  'match.halved': 'geteilt',
  'match.takes': 'gewinnt',
  'match.loses': 'verliert',
  'match.bestBall': 'Bestball',
  'match.hole': 'Loch',
  'match.outOfPlay': 'Entschieden – das Match ist bereits vorbei',

  // Foursome and two singles matches in one flight
  'foursome.net': 'Paarung Netto',
  'foursome.pairHandicap': 'Paarungs-HCP {handicap}',
  'singles.title': 'Matches im Flight',
  'singles.versusJoin': ' gegen ',
  'singles.versusDetail': 'gegen {name} · gewonnen {won} · geteilt {halved}',
  'singles.opponents': 'Gegner',

  // --- money settlement ---------------------------------------------------
  // --- extra points as a side bet -----------------------------------------
  'sideBets.title': 'Extrapunkte',
  'sideBets.description':
    'Eine Nebenwette außerhalb der Spielregeln; die Punkte werden zur Rundenabrechnung addiert.',
  'sideBets.settingsHint':
    'Extrapunkte sind eine Nebenwette: Sie starten bei null und zählen erst, wenn du einen Wert festlegst.',

  'money.perGroup': 'Jedes Match wird eigenständig abgerechnet.',
  'money.nobodyOwes': 'Niemand schuldet jemandem etwas.',
  'money.eachOpponent': 'Jeder Extrapunkt wird von jedem Gegner einzeln gezahlt.',
  'money.optimizedSettlement':
    'Zahlungen werden zu möglichst wenigen Überweisungen zusammengefasst.',
  'money.draw': 'Unentschieden, niemand schuldet jemandem etwas.',
  'money.transfers':
    'Differenz von {units} Pkt. × {value} = {amount}, von jedem Spieler einzeln zu zahlen.',
}
