// Inhalt der Docs. Jede Seite: id, title, lead (optional), md (Text).
// Format: ## Überschrift, ### Unterüberschrift, • Liste, 1. Schritte, | Tabelle |, ```lua Code ```,
// !> Hinweis, !!> Warnung, `code`, **fett**, [Link](#/gruppe/seite), ==Markierung==.
// Textregel: menschlich, keine Binde oder Gedankenstriche im Fließtext.

const SHOP = 'https://schlabberdev-webstore.tebex.io';
const ESCROW_NOTE = '!> Beim Hochladen auf den Server **alle Dateien** übertragen, auch die versteckte `.fxap`. Fehlt sie, startet das Script nicht.';

function logs(name, panelPath, extra) {
  return `## Discord Logs

1. In Discord beim gewünschten Kanal unter **Integrationen** einen Webhook anlegen und die Adresse kopieren.
2. Die Adresse in die \`config_server.lua\` bei \`Config.DiscordWebhook\` eintragen und das Script neu starten. Oder im Spiel über \`/schlabber\`, ${panelPath}, Discord Logs. Dann kommt gleich eine Testnachricht.

!!> Die Adresse nie in die \`config.lua\` schreiben. Die bekommen auch die Spieler. Das Panel zeigt sie nach dem Speichern nicht mehr an.

${extra || ''}
Was gemeldet wird, klickst du im Panel an und wieder aus, oder du trägst es in \`Config.DiscordLogEvents\` ein. Eigene Meldungen kommen in die \`bridge/logevents.lua\`, dort steht auch, wie das geht.`;
}

window.DOCS = {
  home: {
    de: `<div class="crumb">Schlabber.Dev Docs</div>

<h1>Anleitungen für alle <mark>Scripts</mark>.</h1>

<p class="lead">Von der Installation bis zum letzten Update. Such dir dein Script aus oder starte mit den Grundlagen. Hängst du irgendwo fest, mach einfach ein Ticket in unserem Discord auf.</p>

## Häufige Fragen

[[cards]]
Kauf und Download || Wo du dein Script nach dem Kauf findest. || #/start/download || Start
Script startet nicht || Escrow Fehler, fehlende .fxap und falscher Key. || #/start/escrow || Hilfe
Rechte für Admins || Wer /schlabber und die Admin Menüs öffnen darf. || #/start/rechte || Setup
Discord Logs || Webhook eintragen und Meldungen auswählen. || #/start/logs || Setup
[[/cards]]

## Scripts

[[cards]]
schlabber_bridge || Die Grundlage für alle Scripts. Kostenlos und Pflicht. || #/bridge/installation || Gratis
Schlabber_Core || Ein Panel im Spiel für alle unsere Scripts. Kostenlos. || #/core/installation || Gratis
ATM Raub || Aufbrechen oder mit Seil und Auto aus der Wand reißen. || #/atm/installation || Heist
Autohaus || NPC Autohaus und Spielerautohäuser in einem Script. || #/autohaus/installation || Fahrzeuge
Casino || Automaten, Roulette, Blackjack und Glücksrad. || #/casino/installation || Job
HUD || Jeder Spieler baut sich sein HUD selbst. || #/hud/installation || Utility
Rucksäcke || Anziehen, ablegen, gemeinsam durchsuchen. || #/backpack/installation || Utility
GPS Linie || Die Route liegt direkt auf deiner Spur. || #/gps/installation || Utility
Minispiele || 70 Minispiele mit einer Zeile Code. || #/minigames/installation || Utility
Dealer || Dealer, die ständig den Platz wechseln. || #/dealer/installation || Crime
Schlabber Sit || Sitzen und Liegen auf fast allem. Kostenlos. || #/sit/installation || Gratis
[[/cards]]

## Support

Support gibt es für alle Kunden über ein Ticket in unserem [Discord](https://discord.gg/RxB3f6Wr5X). Schreib dort kurz, welches Script, welche Version und was in der Server Konsole steht. Ein Screenshot spart oft die halbe Zeit.`
  },

  groups: [
    // ---------------------------------------------------------------- Start
    {
      id: 'start', title: 'Erste Schritte', section: 'Grundlagen',
      pages: [
        {
          id: 'willkommen', title: 'Willkommen', h1: 'Schön, dass du ==da== bist.',
          lead: 'Hier steht alles, was für jedes unserer Scripts gleich ist. Lies das einmal, dann gehen die einzelnen Scripts viel schneller.',
          md: `## So sind unsere Scripts gebaut

• **ESX Legacy** ist die Grundlage. QBCore und Qbox kommen später dazu.
• **Alles im Spiel einstellbar.** Jedes Script hat ein eigenes Admin Menü. Mit dem kostenlosen [Schlabber_Core](#/core/installation) geht alles zusätzlich zentral über \`/schlabber\`.
• **Offene Einstellungen.** \`config.lua\`, Sprachdateien, die Anbindungen in \`bridge/\` und die gemeinsame [schlabber_bridge](#/bridge/installation) bleiben offen. Der Rest ist über Cfx Asset Escrow geschützt.
• **Deutsch und Englisch** sind dabei. Weitere Sprachen: Datei in \`locales/\` kopieren und übersetzen.
• **Discord Logs** für jede Meldung einzeln an und aus.
• **Tabellen legt das Script selbst an.** Du musst keine SQL Datei einspielen.

## Reihenfolge in der server.cfg

Die kostenlose [schlabber_bridge](#/bridge/installation) startet als Erstes, ohne sie läuft kein Schlabber Script. Schlabber_Core startet danach vor allen anderen Schlabber Scripts, die Minispiele vor den Scripts, die sie nutzen. Danach ist die Reihenfolge egal.

\`\`\`cfg
ensure es_extended
ensure oxmysql
ensure ox_lib
ensure ox_inventory

ensure schlabber_bridge
ensure schlabber_core
ensure schlabber_minigames
ensure schlabber_hud

ensure schlabber_atmraub
ensure schlabber_autohaus
\`\`\`

## Wie geht es weiter?

1. [Script herunterladen](#/start/download)
2. Ordner in \`resources\` legen und in die \`server.cfg\` eintragen
3. [Rechte vergeben](#/start/rechte)
4. Im Spiel einrichten`
        },
        {
          id: 'download', title: 'Kauf und Download',
          lead: 'Nach dem Kauf landet dein Script automatisch in deinem Cfx Konto. Du musst nichts anfordern.',
          md: `## Script herunterladen

1. Auf [portal.cfx.re](https://portal.cfx.re) mit dem Cfx Konto einloggen, mit dem du gekauft hast.
2. Links auf **Assets** und dann **Granted Assets**.
3. Beim Script auf **Download** klicken und die ZIP entpacken.
4. Den Ordner (zum Beispiel \`schlabber_atmraub\`) in deinen \`resources\` Ordner legen.

!> Das Script läuft nur auf Servern, deren Lizenzschlüssel zu **demselben Cfx Konto** gehört, mit dem du gekauft hast.

## Updates

Neue Versionen erscheinen im selben Eintrag unter Granted Assets. Wir sagen in [#changelog](https://discord.gg/RxB3f6Wr5X) Bescheid. Vor dem Update am besten deine \`config.lua\` sichern. Was du im Spiel eingestellt hast, liegt in der Datenbank und bleibt erhalten.

## Kostenlose Scripts

Schlabber_Core und die anderen Free Releases bekommst du genauso: im Shop für 0 € in den Warenkorb, auschecken, fertig. Danach liegen sie unter Granted Assets.

## Discord Rolle

Verbindest du beim Kauf deinen Discord, bekommst du automatisch die Kundenrolle und Zugang zum Kundenkanal deines Scripts.`
        },
        {
          id: 'escrow', title: 'Script startet nicht',
          lead: 'Fast immer liegt es an einer von drei Sachen. Geh sie der Reihe nach durch.',
          md: `## 1. Die .fxap fehlt

Jedes geschützte Script hat eine versteckte Datei \`.fxap\`. Viele FTP Programme und Windows Explorer zeigen sie nicht an und laden sie nicht mit hoch.

• Versteckte Dateien im FTP Programm einblenden und den ganzen Ordner neu hochladen.
• In der Konsole steht dann meist **Failed to verify protected resource**.

## 2. Falsches Cfx Konto

Der Lizenzschlüssel in der \`server.cfg\` (\`sv_licenseKey\`) muss zum Cfx Konto gehören, mit dem du gekauft hast. Ein Key von einem anderen Konto geht nicht, auch nicht, wenn es dein Zweitkonto ist.

Kaufst du für einen Server, der jemand anderem gehört, kauf am besten mit dessen Cfx Konto.

## 3. Server Build zu alt

Escrow braucht einen halbwegs aktuellen Server. Lade die neuesten Artifacts von [runtime.fivem.net](https://runtime.fivem.net/artifacts/fivem/) und starte neu.

## Immer noch nicht?

Mach ein Ticket im [Discord](https://discord.gg/RxB3f6Wr5X) auf und schick uns die Zeilen aus der Server Konsole, die rot sind.`
        },
        {
          id: 'rechte', title: 'Rechte für Admins',
          lead: 'Die Admin Menüs öffnen nur Leute mit dem passenden Recht. Das trägst du einmal in die server.cfg ein.',
          md: `## Schlabber_Core

\`\`\`cfg
add_ace group.admin command.schlabber allow
\`\`\`

Hat die Gruppe schon \`command allow\`, ist nichts zu tun. Für einen einzelnen Spieler:

\`\`\`cfg
add_ace identifier.license:abc123 command.schlabber allow
\`\`\`

## Admin Menüs der Scripts

Jedes Script hat ein eigenes Menü, das auch ohne Schlabber_Core funktioniert. Welches Recht nötig ist, steht jeweils in \`Config.AdminAce\` in der \`config.lua\`.

| Script | Befehl |
| --- | --- |
| Autohaus | \`/autohausadmin\` (ESX Gruppe admin oder owner, oder Recht \`schlabber.autohaus\`) |
| Casino | \`/casinoadmin\` |
| Dealer | \`/dealeradmin\` |
| GPS Linie | \`/gpsadmin\` |
| Schlabber Sit | \`/sitzadmin\` |
| Alle | \`/schlabber\` mit Schlabber_Core |

!> Ändert jemand einen Wert falsch und das Script läuft nicht mehr, setzt dieser Befehl in der Server Konsole alles auf die \`config.lua\` zurück: \`schlabber_reset schlabber_atmraub\``
        },
        {
          id: 'globale-systeme', title: 'Globale Systeme',
          lead: 'Inventar, Bank, Dispatch und Co wählst du einmal in Schlabber_Core aus, und jedes Script weiß Bescheid.',
          md: `## So funktioniert es

Ganz oben im Panel von \`/schlabber\` stehen die Globalen Systeme: Inventar, Bank, Rechnungen, Dispatch, Polizei, Medic, Garage, Schlüssel, Meldungen, Target und Minispiele. Jedes Script, dessen eigene Einstellung auf **Automatisch** steht, nimmt diese Auswahl. Darunter siehst du, welche Scripts sie gerade benutzen.

<p class="shot"><img src="img/core/de/globale-systeme.jpg?v=9" alt="Globale Systeme im Panel" loading="lazy"></p>

<p class="shot"><img src="img/core/de/erkennung.jpg?v=9" alt="Das Panel zeigt, was installiert ist" loading="lazy"></p>

Ohne Schlabber_Core erkennt jedes Script selbst, was auf dem Server läuft. Fest einstellen kannst du es in der \`config.lua\` des Scripts.

## Was unterstützt wird

| Bereich | Systeme |
| --- | --- |
| Inventar | ox_inventory, Quasar, CodeM, Core, Origen, TGIANN, ESX |
| Bank für Firmenkassen | Renewed Banking, okokBanking, Quasar, Wasabi, TGG, FD, Kartik, TGIANN, CodeM, ESX |
| Rechnungen | CodeM mBilling, okokBilling, jaksam Billing UI, CodeStudio, esx_billing oder die eingebaute |
| Dispatch | Codesign, Project Sloth, Quasar, rcore, Core, TK, Origen Police, linden_outlawalert, LB Tablet, Emergency Dispatch oder die eingebaute Meldung |
| Meldungen | schlabber_hud, ESX, ox_lib, okokNotify, mythic_notify, pNotify, \`t-notify\`, wasabi_notify, lation_ui, brutal_notify, r_notify |
| Target | ox_target, \`qb-target\` oder Tasten |

!!> Beim Wechsel der Bank zieht kein Guthaben um. Jeder Job braucht in der neuen Bank ein eigenes Konto.

## Eigenes System

Fehlt dein Script in der Liste, stell auf \`custom\` und trag die Funktion in \`custom/client.lua\` oder \`custom/server.lua\` des Scripts ein. Dort steht, was hinein muss.`
        },
        {
          id: 'logs', title: 'Discord Logs',
          lead: 'Jedes Script meldet auf Wunsch in deinen Discord, was passiert. Jede Meldungsart einzeln an und aus.',
          md: `## Webhook anlegen

1. In Discord beim Kanal auf das Zahnrad, dann **Integrationen**, **Webhooks**, **Neuer Webhook**.
2. **Webhook URL kopieren**.

## Webhook eintragen

Du hast zwei Wege, beide gehen bei jedem Script:

• **Im Spiel:** \`/schlabber\`, Script auswählen, Discord Logs. Nach dem Speichern kommt eine Testnachricht.
• **In der Datei:** \`config_server.lua\` des Scripts, \`Config.DiscordWebhook = '...'\`, dann das Script neu starten.

!!> Die Adresse gehört nie in die \`config.lua\`. Die Datei bekommen auch die Spieler, und mit der Adresse kann jeder in deinen Kanal schreiben.

## Was gemeldet wird

Im Panel klickst du an, was du sehen willst. Viele Scripts haben zusätzlich einen Bereich **Optional** mit seltenen Meldungen wie verdächtigen Aktionen oder einem Tagesbericht. Auf Wunsch stehen Job, Geld, Position und Discord ID in jeder Meldung.

Discord nimmt nur etwa 30 Nachrichten pro Minute an. Kommen viele auf einmal, fassen unsere Scripts sie zusammen.`
        },
        {
          id: 'support', title: 'Support und FAQ',
          md: `## Support

Mach ein Ticket in unserem [Discord](https://discord.gg/RxB3f6Wr5X) unter **ticket erstellen** auf. Hilfreich sind:

• welches Script und welche Version (steht in der \`fxmanifest.lua\`)
• was in der Server Konsole und in F8 steht
• ein Screenshot oder kurzes Video

## FAQ

### Brauche ich Schlabber_Core?

Nein. Jedes Script läuft allein und hat ein eigenes Admin Menü. Schlabber_Core ist ein kostenloses Extra, mit dem du alles an einer Stelle einstellst.

### Läuft das auch mit QBCore oder Qbox?

Im Moment ist ESX Legacy die Grundlage. QBCore und Qbox kommen später. Die GPS Linie und die Minispiele brauchen gar kein Framework.

### Kann ich den Code anpassen?

\`config.lua\`, Sprachdateien und alles in \`bridge/\` und \`custom/\` sind offen. Der Rest ist geschützt. Fehlt dir eine Einstellung, sag Bescheid, oft bauen wir sie ein.

### Ich habe eine Idee für ein Script

Schreib sie in [#vorschläge](https://discord.gg/RxB3f6Wr5X). Wir lesen alles.`
        }
      ]
    },

    // ---------------------------------------------------------------- Core
    {
      id: 'core', title: 'Schlabber_Core', section: 'Scripts',
      pages: [
        {
          id: 'installation', title: 'Installation',
          lead: 'Ein Panel im Spiel für alle Schlabber.Dev Scripts. Kostenlos.',
          md: `## Voraussetzungen

• [schlabber_bridge](#/bridge/installation), kostenlos und Pflicht
• \`es_extended\` (ESX Legacy)
• \`oxmysql\`

## Einbau

1. Ordner \`schlabber_core\` in \`resources\` legen.
2. In die \`server.cfg\` **vor** den anderen Schlabber Scripts eintragen:

\`\`\`cfg
ensure schlabber_bridge
ensure schlabber_core
\`\`\`

3. Rechte vergeben, ebenfalls in der \`server.cfg\`:

\`\`\`cfg
add_ace group.admin command.schlabber allow
\`\`\`

4. Server starten und im Spiel \`/schlabber\` eingeben.

Ohne das Recht geht der Befehl nicht und taucht auch nicht im Chat auf. Die Tabelle \`schlabber_core_config\` legt das Script selbst an.

${ESCROW_NOTE}`
        },
        {
          id: 'panel', title: 'Das Panel',
          md: `## Aufbau

<p class="shot"><img src="img/core/de/autohaus.jpg?v=9" alt="Das Panel von Schlabber_Core mit den Einstellungen des Autohauses" loading="lazy"></p>

Links stehen alle Schlabber Scripts, die auf deinem Server laufen. Rechts ihre Einstellungen, sortiert nach Bereichen. Jede Einstellung hat eine kurze Erklärung.

• Die meisten Änderungen gelten **sofort**.
• Muss ein Script neu starten, zeigt das Panel einen Knopf dafür.
• Item Felder öffnen eine Liste mit Suche und Bildern aus deinem Inventar. Du musst keine Item Namen kennen.

<p class="shot"><img src="img/core/de/hud.jpg?v=9" alt="Auswahl per Klick im Panel" loading="lazy"></p>

## Vorrang

Was im Panel gespeichert ist, gilt vor der \`config.lua\`. Ohne Schlabber_Core nimmt jedes Script wieder nur seine \`config.lua\`.

## Zurücksetzen

Legt ein Wert ein Script lahm, setzt dieser Befehl in der Server Konsole alles zurück:

\`\`\`cfg
schlabber_reset schlabber_atmraub
\`\`\`

## Anderer Befehl

\`Config.Command\` in der \`config.lua\` ändern. Das Recht heißt dann genauso, bei \`scripts\` also \`command.scripts\`.

## Globale Systeme

Siehe [Globale Systeme](#/start/globale-systeme).`
        },
        {
          id: 'logs', title: 'Discord Logs',
          md: `Unter **Admin Panel** trägst du einen Webhook ein und wählst aus, was gemeldet wird, zum Beispiel wer welche Einstellung ändert, mit altem und neuem Wert.

Die Adresse geht auch in die \`config_server.lua\`, nie in die \`config.lua\`.

Mehr dazu: [Discord Logs](#/start/logs).`
        },
        {
          id: 'changelog', title: 'Changelog',
          md: `## <span class="ver">1.6.0</span> Tank Script

• Neu bei den Globalen Systemen: das Tank Script. Scripts, die Fahrzeuge ausgeben, füllen darüber den Tank. Dabei sind \`x-fuel\`, \`LegacyFuel\`, \`ox_fuel\`, \`cdn-fuel\`, \`ps-fuel\`, \`okokGasStation\` und Quasar Fuel Stations.

## <span class="ver">1.5.2</span> Item Auswahl mit Bildern

• Item Felder öffnen jetzt eine Liste mit Suche und den Bildern aus deinem Inventar, statt Namen abzutippen.

## <span class="ver">1.5.1</span> Emergency Dispatch

• Emergency Dispatch steht bei den Globalen Systemen zur Auswahl.

## <span class="ver">1.4.0</span> Globale Systeme

• Inventar, Bank, Dispatch und mehr einmal auswählen, alle Scripts übernehmen es.`
        }
      ]
    },

    // ---------------------------------------------------------------- ATM
    {
      id: 'atm', title: 'ATM Raub',
      pages: [
        {
          id: 'installation', title: 'Installation',
          lead: 'Kein Raub, bei dem man nur eine Taste gedrückt hält.',
          md: `## Voraussetzungen

• [schlabber_bridge](#/bridge/installation), kostenlos und Pflicht
• \`es_extended\` (ESX Legacy)
• OneSync

## Einbau

1. Ordner \`schlabber_atmraub\` in \`resources\` legen.
2. In die \`server.cfg\` nach \`es_extended\` eintragen:

\`\`\`cfg
ensure schlabber_bridge
ensure schlabber_atmraub
\`\`\`

3. \`Config.MinPolice\` in der \`config.lua\` prüfen: So viele Polizisten müssen im Dienst sein. Bei 0 geht der Raub auch ohne Polizei.
4. Server starten. Mit dem ESX Inventar trägt das Script die Items selbst ein. Für andere Inventare siehe [Items](#/atm/items).

${ESCROW_NOTE}`
        },
        {
          id: 'items', title: 'Items',
          md: `Gebraucht werden \`brecheisen\` und \`abschleppseil\`. Andere Namen gehen auch, dann \`Config.Items\` anpassen.

Unterstützt werden das ESX Inventar, \`ox_inventory\`, \`qs-inventory\`, \`codem-inventory\`, \`core_inventory\`, \`origen_inventory\` und \`tgiann-inventory\`. Mit dem ESX Inventar ist nichts zu tun.

## ox_inventory

In \`ox_inventory/data/items.lua\` eintragen und den Server neu starten:

\`\`\`lua
['brecheisen'] = { label = 'Brecheisen', weight = 2000, stack = true, close = true },
['abschleppseil'] = { label = 'Abschleppseil', weight = 2000, stack = true, close = true },
\`\`\`

## Ältere ESX Version

Meldet die Konsole ein fehlendes Item, in die Datenbank eintragen und neu starten:

\`\`\`sql
INSERT IGNORE INTO \`items\` (\`name\`, \`label\`, \`weight\`) VALUES ('brecheisen', 'Brecheisen', 2), ('abschleppseil', 'Abschleppseil', 2);
\`\`\``
        },
        {
          id: 'ablauf', title: 'So läuft ein Raub',
          md: `## Mit dem Brecheisen

Am Automaten das Brecheisen ansetzen und das Minispiel schaffen. Das Geld kommt Bündel für Bündel heraus und landet direkt in der Tasche. Man sieht dabei, wie viel noch in den Geldkassetten steckt.

## Mit Seil und Auto

1. Seil am Automaten festmachen (**G**), dann hat man das andere Ende in der Hand.
2. Zum Heck eines Autos gehen und das Seil dort festmachen (**G**).
3. Anlauf nehmen, bis der Automat aus der Wand bricht. Das Geld zwischen den Steinen kann jeder aufheben (**H**).
4. Weit genug wegfahren, anhalten, Automaten aufbrechen (**H**) und jedes Bündel mit der linken Maustaste einpacken. Wer aufhört, lässt den Rest drin. Jeder kann dort weitermachen, immer nur einer gleichzeitig.
5. Den leeren Automaten vom Auto lösen (**G**). Er bleibt \`Config.Tow.lieTime\` Sekunden liegen.

Herausgerissene Automaten kommen erst nach einem Neustart wieder, einstellbar mit \`Config.AtmRespawn\`.

## Farbpatrone

Jeder Fehler im Minispiel kann eine Farbpatrone auslösen (\`Config.Ink.chance\`). Platzt sie, steigt roter Rauch auf und ein Teil der Bündel ist wertlos (\`Config.Ink.share\`). Das gilt auch für jeden, der später weitermacht.

## Minispiel

Ein eigenes Minispiel ist dabei. Läuft eines dieser Scripts, nimmt der Raub automatisch das erste davon: \`schlabber_minigames\`, \`eye_minigames\`, \`bl_ui\`, \`ps-ui\`, \`ps_lib\`, \`qb-minigames\`, \`rm_minigames\`, \`nn_minigames\`, \`fa_minigames\`, \`glow_minigames\`, \`t3_lockpick\`, \`ox_lib\`.

Fest einstellen: \`Config.Minigame.system\` und das Spiel in \`Config.Minigame.games\`. Ein eigenes Minispiel kommt in die \`custom/client.lua\`.`
        },
        {
          id: 'konfiguration', title: 'Konfiguration',
          md: `## Offene Dateien

| Datei | Inhalt |
| --- | --- |
| \`config.lua\` | Polizei, Automaten, Items, Beute, Wartezeiten, Minispiel, Seil, Tasten |
| \`config_server.lua\` | Discord Webhook. Bleibt auf dem Server |
| \`bridge/logevents.lua\`, \`bridge/logs.lua\` | Discord Meldungen |
| \`custom/client.lua\` | Eigene Benachrichtigungen und eigenes Minispiel |
| \`custom/server.lua\` | Eigenes Dispatch und eigenes Inventar |
| \`locales/*.lua\` | Alle Texte |

Rund 57 Einstellungen lassen sich mit [Schlabber_Core](#/core/panel) im Spiel ändern.

## Target, Meldungen und Dispatch

| Einstellung | Möglich |
| --- | --- |
| \`Config.Target\` | \`off\` (Tasten), \`auto\`, \`ox_target\`, \`qb-target\` |
| \`Config.Notify\` | \`auto\`, \`schlabber_hud\`, \`esx\`, \`ox_lib\`, \`okokNotify\`, \`mythic_notify\`, \`pNotify\`, \`t-notify\`, \`wasabi_notify\`, \`lation_ui\`, \`brutal_notify\`, \`r_notify\`, \`custom\` |
| \`Config.Dispatch\` | \`auto\`, \`default\`, \`cd_dispatch\`, \`cd_dispatch3d\`, \`ps-dispatch\`, \`qs-dispatch\`, \`rcore_dispatch\`, \`core_dispatch\`, \`tk_dispatch\`, \`origen_police\`, \`linden_outlawalert\`, \`lb-tablet\`, \`emergencydispatch\`, \`none\`, \`custom\` |

\`auto\` nimmt das Script, das gerade läuft. Die Jobs in \`Config.PoliceJobs\` müssen auch im Dispatch Script freigeschaltet sein. \`ps-dispatch\` braucht im Original QBCore oder Qbox, für ESX muss es eine angepasste Version sein.

## Bankscripts

Damit niemand an einem aufgebrochenen Automaten Geld abhebt:

| Bankscript | Was ist zu tun? |
| --- | --- |
| \`esx_banking\` | Nichts, ist in \`Config.BankLock\` schon eingestellt |
| Anderes Script mit Taste | In \`Config.BankLock\` Taste und Client Event eintragen, das dessen Menü schließt |
| Target Script | \`Config.BankLock = false\` und die Abfrage unten in \`canInteract\` einbauen |

\`\`\`lua
canInteract = function(entity)
    return not exports.schlabber_atmraub:isBrokenAtm(entity)
end
\`\`\`

${logs('ATM Raub', 'ATM Raub', 'Es gibt Meldungen vom ersten Hebel bis zum leeren Automaten, dazu Verdachtsfälle und abgelehnte Versuche.')}`
        },
        {
          id: 'exports', title: 'Exports',
          md: `## Client

\`\`\`lua
-- true, wenn dieser Automat gerade aufgebrochen oder herausgerissen ist
exports.schlabber_atmraub:isBrokenAtm(entity)
\`\`\`

Praktisch für Bank und Target Scripts, siehe [Bankscripts](#/atm/konfiguration#bankscripts).`
        },
        {
          id: 'changelog', title: 'Changelog',
          md: `## <span class="ver">2.1.1</span> Dispatch und HUD

• Emergency Dispatch wird unterstützt. Die Polizei bekommt einen richtigen Einsatz mit Funkcode, Straße und Ort.
• Meldungen und Ladebalken richten sich nach dem HUD, das der Spieler nutzt.

## <span class="ver">1.9.0</span> Seil und Auto

• Automaten lassen sich mit Seil und Auto komplett aus der Wand reißen und später in Ruhe knacken.
• Farbpatrone und Anzeige der Geldkassetten.`
        }
      ]
    },

    // ---------------------------------------------------------------- Autohaus
    {
      id: 'autohaus', title: 'Autohaus',
      pages: [
        {
          id: 'installation', title: 'Installation',
          lead: 'Das normale Autohaus mit NPC und Autohäuser, die deine Spieler als Job führen. In einem Script.',
          md: `## Voraussetzungen

• [schlabber_bridge](#/bridge/installation), kostenlos und Pflicht
• \`es_extended\`, \`ox_lib\`, \`oxmysql\`
• \`esx_addonaccount\`, \`esx_society\`
• OneSync

## Einbau

1. Ordner \`schlabber_autohaus\` in \`resources\` legen.
2. In die \`server.cfg\` nach den Abhängigkeiten eintragen:

\`\`\`cfg
ensure schlabber_bridge
ensure schlabber_autohaus
\`\`\`

3. Server starten. Tabellen, Jobs, Ränge, Kassen und Fahrzeuge trägt das Script selbst ein, wenn sie fehlen.
4. Im Spiel mit \`/autohausadmin\` einrichten (ESX Gruppe \`admin\` oder \`owner\`, oder Recht \`schlabber.autohaus\`).

${ESCROW_NOTE}

## Items

Beide Items legt das Script beim Start selbst an (\`Config.Items\`). Bei ox_inventory zusätzlich in \`data/items.lua\` eintragen:

\`\`\`lua
['dealer_papers'] = { label = 'Autohaus Unterlagen', weight = 0, stack = true, close = true },
['bill_of_sale'] = { label = 'KFZ Kaufvertrag', weight = 0, stack = true, close = true },
\`\`\`

Die Bilder liegen in \`item-images\` und gehören nach \`ox_inventory/web/images\`.`
        },
        {
          id: 'einrichten', title: 'Einrichten',
          md: `Alles richtest du in \`/autohausadmin\` ein. Sobald dort etwas gespeichert ist, gilt es statt der \`config.lua\`. Zurück geht es im Editor mit **Auf config.lua zurücksetzen**.

## NPC Autohaus

<p class="shot"><img src="img/autohaus/de/editor.jpg?v=11" alt="Autohaus Editor" loading="lazy"></p>
<p class="shot"><img src="img/autohaus/de/ausstellung.jpg?v=11" alt="Ausstellung" loading="lazy"></p>

• Standort, Verkäufer und Auslieferungsplätze setzen.
• **Platz der 3D Ansicht** bestimmt, wo das Auto beim Ansehen steht. Er muss näher als \`Config.PreviewDistance\` am Verkäufer liegen.
• **Probefahrt** (\`Config.TestDrive\`): Der Spieler fährt allein in einer eigenen Welt, das Auto gibt es nur bei ihm.
• **Autos zum Hingehen:** eine Kategorie wählen und ein Auto hinstellen. Wer davor E drückt, sieht nur diese Kategorie. **Ohne Verkäufer** schaltet den NPC ab.
• Unter **Angebot** legst du fest, ob eine Kategorie ganz oder nur mit einzelnen Autos angeboten wird.

## Spielerautohäuser

<p class="shot"><img src="img/autohaus/de/katalog.jpg?v=11" alt="Fahrzeuge bestellen" loading="lazy"></p>
<p class="shot"><img src="img/autohaus/de/buchhaltung.jpg?v=11" alt="Buchhaltung" loading="lazy"></p>

• Jedes läuft über einen eigenen Job mit eigener Kasse und eigenen Mitarbeitern.
• Unter **PCs** setzt du bis zu 10 PCs, auf Wunsch als echter Laptop oder Monitor (\`Config.PcObjects\`).
• Am PC sehen Besitzer und Chef die Buchhaltung, der Chef (\`Config.BossGrade\`) auch Kasse, Mitarbeiter, Ränge und Gehälter.
• **Kunden dazuholen:** Verkäufer und Kunde sehen in der 3D Ansicht dasselbe Auto und wählen zusammen die Farbe.

## Fahrzeugkatalog

<p class="shot"><img src="img/autohaus/de/modding.jpg?v=11" alt="Modding Fahrzeuge" loading="lazy"></p>

• Über 500 GTA Fahrzeuge mit Preisen sind dabei. \`Config.PriceLevel\` wählt \`'low'\`, \`'esx'\` oder \`'keep'\`.
• **Fehlende GTA Fahrzeuge hinzufügen** trägt neuere Autos nach.
• **Modding Fahrzeuge suchen:** einen Ordner wählen, zum Beispiel \`[autos]\`. Die Liste zeigt alle Autos, die noch nicht im Katalog stehen, mit Vorschlägen für Name, Kategorie und Preis. Nach neuen Dateien zuerst \`refresh\` in der Konsole.
• **Fotos für Autos ohne Bild machen:** Das Script fotografiert selbst, entfernt den Hintergrund und speichert das Bild. Kein anderes Script nötig.
• Fliegende, bewaffnete und militärische Modelle sind in \`Config.BlockedVehicles\` gesperrt.

## Einsatzfahrzeuge

Unter **Einsatzfahrzeuge** kaufen Fraktionen aus ihrer Kasse, sortiert nach Fraktion. Beklebung, Lichtbalken und Teile stellst du je Auto unter **Ausstattung** ein. Fraktionsautos kommen bei RX, JG und Codesign in deren Fraktionsgarage, sonst in die eingebaute (\`Config.FactionGarageSystem\`).`
        },
        {
          id: 'verkauf', title: 'Verkauf, Raten und Inzahlungnahme',
          md: `Gilt für Autohäuser, die Spieler führen.

<p class="shot"><img src="img/autohaus/de/verkauf.jpg?v=11" alt="Neuer Verkauf" loading="lazy"></p>

## Inzahlungnahme

\`Config.TradeIn\`. Das alte Auto muss dem Kunden gehören und beim Autohaus stehen. Es wechselt erst beim Bezahlen den Besitzer und steht danach mit Lack und Tuning als Gebrauchtwagen im Lager. Mehr als den Kaufpreis gibt es nie, es wird also kein Geld ausgezahlt.

Unter **Stellplätze für die Inzahlungnahme** legst du fest, wo das Auto stehen muss. Ohne Stellplatz reicht es, nah genug am PC zu parken.

## Ratenzahlung

\`Config.Finance\`. Die Raten kommen ab der Übergabe vom Bankkonto. Wer offline ist, zahlt beim nächsten Besuch. Nach mehreren offenen Raten dürfen Besitzer oder Chef das Auto am PC einziehen. Mit den **Autohaus Unterlagen** sieht der Kunde Rechnungen und Raten und kann vorzeitig zahlen.

## Lieferfahrt

<p class="shot"><img src="img/autohaus/de/lieferfahrt.jpg?v=11" alt="Lieferfahrt" loading="lazy"></p>

\`Config.DeliveryRun\`. Beim Bestellen **Selbst abholen** wählen, dann unter **Lager** die Fahrt starten. Abholpunkt und Platz des Transporters setzt du in \`/autohausadmin\`.

## Gebrauchtwagen

Angekaufte und eingezogene Autos stehen am PC unter **Ausstellung** ganz oben. Sie behalten Lack, Tuning und Schäden, das Preisschild zeigt zusätzlich GEBRAUCHTWAGEN.

## Wunschkennzeichen

\`Config.WishPlate\`. Höchstens 8 Zeichen. Ob es frei ist, steht gleich unter dem Feld.

## Kaufvertrag

Mit dem **KFZ Kaufvertrag** verkaufen Spieler ihre Autos untereinander: am Auto benutzen, Käufer und Preis wählen. Der Käufer zahlt bar oder per Bank, dann wechseln Geld, Auto und Schlüssel. Autos mit offenen Raten und Fraktionsautos gehen nicht.`
        },
        {
          id: 'konfiguration', title: 'Konfiguration',
          md: `## Offene Dateien

| Datei | Inhalt |
| --- | --- |
| \`config.lua\` | Autohäuser, Preise, Fraktionen, Bedienung, Schlüsselsystem |
| \`config_server.lua\` | Discord Webhook. Bleibt auf dem Server |
| \`bridge/connect.lua\` | Schlüssel und Garagen, Auswahl über \`Config.KeySystem\` und \`Config.GarageSystem\` |
| \`bridge/server.lua\` | Garage, Schlüssel, Kassen, Mitarbeiter, Benachrichtigungen, eigene Logs |
| \`bridge/client.lua\` | Benachrichtigungen, Hinweistext, Preisschild |
| \`data/vehicles.lua\` | Standardfahrzeuge mit normalen und niedrigen Preisen |
| \`locales/*.lua\` | Alle Texte |
| \`web/\` | Oberfläche |

## Garagen und Schlüssel

RxGarages und Renewed Vehiclekeys werden von selbst erkannt. Beide müssen vor dem Autohaus starten, \`esx_garage\` darf nicht gleichzeitig laufen. Für jede Fraktion legst du mit \`/garages:admin\` eine geteilte Garage an, die so heißt wie in \`Config.FactionGarageNames\` (Vorgabe: der Jobname).

Muss bei dir etwas passieren, wenn ein Spieler sein Auto abgibt, gibt es \`Bridge.onVehicleTaken\` in \`bridge/server.lua\`.

## Kofferraum

Läuft ox_inventory, zeigt die Übersicht auch Kofferraum und Handschuhfach aus \`ox_inventory/data/vehicles.lua\` (\`Config.ShowStorage\`).

${logs('Autohaus', 'Autohaus', 'Unter Optional gibt es Probefahrten, Katalog, PC, Schlüssel, Kassenbuch, Jobwechsel, verdächtige Aktionen, einen Tagesbericht und mehr. Ganz ausschalten: `Config.DiscordLogs = false`.')}`
        },
        {
          id: 'changelog', title: 'Changelog',
          md: `## <span class="ver">1.31.0</span> Boote, Flieger, Fahrräder und Tank

• Neue Kategorien Boote, Flugzeuge, Helikopter und Fahrräder. Damit baust du eigene Läden, zum Beispiel einen Bootshop am Hafen.
• Verkaufte Boote, Helis und Flugzeuge landen in der passenden Garage statt bei den Autos.
• Neue Autos kommen vollgetankt, passend zum Tank Script aus den Globalen Systemen.
• Hat ein NPC Autohaus Ausstellungsautos, bietet der Verkäufer nur deren Kategorien an.
• Admin Modus im Shop: Fahrzeuge mit zwei Klicks aus dem Katalog nehmen.
• Die Ausstattung von Einsatzfahrzeugen und Modding Autos siehst du auf dem Schauplatz des nächsten Autohauses.

## <span class="ver">1.30</span> Mehrere Spielerautohäuser

• Mehrere Spielerautohäuser mit eigenem Job.
• Bis zu 10 PCs pro Haus, auf Wunsch als echter Laptop oder Monitor statt Marker.

## <span class="ver">1.8.0</span> Inzahlungnahme, Raten und Lieferfahrt

• Inzahlungnahme, Ratenzahlung und Lieferfahrten für Spielerautohäuser.

## <span class="ver">1.3.0</span> Kassenbuch

• Bestellungen, Ein und Auszahlungen stehen im Kassenbuch.`
        }
      ]
    },

    // ---------------------------------------------------------------- Casino
    {
      id: 'casino', title: 'Casino',
      pages: [
        {
          id: 'installation', title: 'Installation',
          lead: 'Mehrere Casinos, vom NPC betrieben oder von Spielern als Job. Alles wird im Spiel aufgestellt.',
          md: `## Voraussetzungen

• [schlabber_bridge](#/bridge/installation), kostenlos und Pflicht
• \`es_extended\`, \`oxmysql\`, \`ox_lib\`
• Empfohlen: \`ox_inventory\`, \`ox_target\`
• Spiel Build mit dem Diamond Casino (ab 2060)

## Einbau

1. Ordner \`schlabber_casino\` in \`resources\` legen.
2. In die \`server.cfg\` nach ESX, oxmysql und ox_lib:

\`\`\`cfg
ensure schlabber_bridge
ensure schlabber_casino
\`\`\`

3. Items für ox_inventory in \`ox_inventory/data/items.lua\` eintragen:

\`\`\`lua
['casino_chips'] = {
    label = 'Casino Chips',
    weight = 0,
    stack = true,
    close = true,
    description = 'Damit spielt man im Casino. An der Kasse einlösen.',
},
['casino_card'] = {
    label = 'Mitgliedskarte',
    weight = 10,
    stack = false,
    close = true,
    description = 'Ausweis für das Casino.',
},
\`\`\`

4. Die Bilder aus \`item-images\` nach \`ox_inventory/web/images\` kopieren.

Tabellen legt das Script beim ersten Start selbst an (\`Config.AutoInstall\`). Mit dem ESX Inventar trägt es auch die Items selbst ein.

${ESCROW_NOTE}`
        },
        {
          id: 'einrichten', title: 'Erstes Casino',
          md: `1. \`/casinoadmin\` öffnen, links **Neues Casino**.
2. Name, Betrieb (NPC oder Spieler) und Öffnungszeiten wählen, **Casino anlegen**.
3. Unter **Automaten und Tische** setzen:
• **Eingang Diamond Casino** (fertige Tür vom Haupteingang in die Halle)
• **Kasse**: hier gibt es Chips und Mitgliedskarten
• Automaten, Roulette und Blackjack Tische, Glücksrad, Podest und Bar
4. Bei jedem Objekt unter **Einstellen**: Einsätze, Chips oder Bargeld, Gewinnchance, nur VIP und mehr.

## Setzen im Spiel

| Taste | Wirkung |
| --- | --- |
| Maus | Platz |
| Mausrad | drehen |
| Shift | fein |
| E | setzen |
| Rücktaste | abbrechen |

!> Nur ein Automat in einer Bar? Eigenes Casino anlegen (zum Beispiel Yellow Jack), dort nur den Automaten setzen und **Spielen mit** auf Bargeld, Chips oder beides stellen.

## Roulette Spielfeld ausrichten

Am Tisch stehen und im Editor beim Roulette Tisch auf das Raster klicken. Pfeile verschieben, Shift und Pfeile ändern die Größe, Q und E drehen, Bild auf und ab ändern die Höhe, Enter speichert. Das gilt danach für alle Roulette Tische.`
        },
        {
          id: 'spieler', title: 'Von Spielern betrieben',
          md: `• Beim Anlegen wird der Job (Standard \`casino\`) mit Rängen und Kasse erstellt, falls er fehlt.
• Chipkäufe, Kartenverkäufe und Bareinsätze gehen in die Firmenkasse. Einlösen und Bargewinne zahlt die Kasse. Reicht sie nicht, wird der Einsatz abgelehnt.
• Mitarbeiter ab dem eingestellten Rang geben an der Kasse Karten aus. Der Kunde bestätigt und zahlt selbst.
• Ist niemand im Dienst, verkauft der NPC an der Kasse.
• Der Chef sieht an der Kasse die **Auswertung**.

## Spielen

Gespielt wird direkt am Tisch wie in GTA Online. Spieler brauchen keine Befehle. Ansprechen geht mit ox_target und mit E, beides einzeln abschaltbar.

| Spiel | Tasten |
| --- | --- |
| Automat | Leertaste drehen, Pfeil hoch und runter Einsatz, links und rechts Chips oder Bargeld, Rücktaste aufstehen |
| Roulette | Maus Feld wählen, Linksklick setzen, Rechtsklick zurücknehmen, Pfeil hoch und runter Chipwert, V Ansicht |
| Blackjack | Pfeil hoch und runter Einsatz, Enter setzen, im Zug Leertaste Karte, Enter stehen, X verdoppeln |`
        },
        {
          id: 'konfiguration', title: 'Konfiguration',
          md: `## Offene Dateien

\`config.lua\`, \`config_server.lua\`, \`panel.lua\`, \`locales/\`, \`bridge/\` und \`web/\` bleiben offen. In \`bridge/\` schließt du andere Inventare, Banken, Meldungen, Target Systeme und Garagen (für das Auto am Glücksrad) an.

${logs('Casino', 'Casino')}`
        },
        {
          id: 'changelog', title: 'Changelog',
          md: `## <span class="ver">1.0</span> Erste Version

• Spielautomaten, Roulette, Blackjack und Glücksrad mit Auto als Hauptgewinn.
• NPC Betrieb oder Spielerjob, Chips, Mitgliedskarten und Bar.`
        }
      ]
    },

    // ---------------------------------------------------------------- HUD
    {
      id: 'hud', title: 'HUD',
      pages: [
        {
          id: 'installation', title: 'Installation',
          lead: 'Jeder Spieler baut sich sein HUD mit /hud selbst. Ersetzt esx_hud und esx_notify.',
          md: `## Voraussetzungen

• [schlabber_bridge](#/bridge/installation), kostenlos und Pflicht
• \`es_extended\`, \`oxmysql\`, OneSync
• Optional: \`esx_status\` (Hunger, Durst), ein Voice System, \`esx_cruisecontrol\` (Gurt)

## Einbau

1. Ordner \`schlabber_hud\` in \`resources\` legen.
2. In die \`server.cfg\`, nach den ESX Resources, genau in dieser Reihenfolge:

\`\`\`cfg
stop esx_hud
stop esx_notify
ensure schlabber_bridge
ensure schlabber_hud
\`\`\`

3. Server starten. Die Tabellen legt das Script selbst an.

!!> Die beiden \`stop\` müssen **vor** \`ensure schlabber_hud\` stehen. Danach würden sie das neue HUD stoppen, weil es die alten Namen übernimmt.

Beim ersten Start auf einem laufenden Server sollten die Spieler einmal neu verbinden, weil \`esx_hud\` eigene Minimap Dateien mitbringt.

${ESCROW_NOTE}`
        },
        {
          id: 'bedienung', title: 'Bedienung',
          md: `<p class="shot"><img src="img/hud/de/fertig.jpg?v=9" alt="Das HUD im Spiel mit Meldungen, Minimap und Tacho" loading="lazy"></p>

## Befehle

| Befehl | Wirkung |
| --- | --- |
| \`/hud\` | HUD anpassen: ziehen, Größe, Stil, Farben. Beendet auch den Fotomodus |
| \`/meldungen\` | Letzte Meldungen |
| \`/hudmap\` | Zustand der Minimap für die Fehlersuche |

Blinker (Pfeil links und rechts), Warnblinker (Pfeil hoch) und Motor (N) lassen sich in den GTA Einstellungen unter FiveM umlegen.

<p class="shot"><img src="img/hud/de/editor.jpg?v=9" alt="Mit /hud öffnet sich der Editor. Alles lässt sich direkt im Spiel verschieben" loading="lazy"></p>

<p class="shot"><img src="img/hud/de/element.jpg?v=9" alt="Jedes Element hat eigene Einstellungen für Größe, Stil und Farben" loading="lazy"></p>

<p class="shot"><img src="img/hud/de/minimap.jpg?v=9" alt="Auch die Minimap lässt sich verschieben und in der Form ändern" loading="lazy"></p>

## Designs, Teilen, Fotomodus

Unter \`/hud\` und **Einstellungen** gibt es fertige Designs (\`Config.Presets\`), einen Code, mit dem Spieler ihr HUD an Freunde weitergeben, und den Fotomodus. Er blendet das ganze HUD aus, der nächste \`/hud\` holt es zurück.

## Farben und Schriften

Jeder Spieler wählt in \`/hud\` die Schrift des HUDs oder einzelner Elemente. Im Reiter **Farben** stellt er Knöpfe, Preise, Schrift, Hintergrund und mehr ein, und das gilt für **alle Schlabber.Dev Scripts**. Legale Sachen wie das Autohaus stehen dort einzeln, alles andere nimmt **Allgemein**. Ausschalten: \`Config.PlayerTheme.enabled\`.

<p class="shot"><img src="img/hud/de/farben.jpg?v=9" alt="Im Reiter Farben stellt jeder Spieler seine Farben selbst ein" loading="lazy"></p>

## Voice

\`Config.Voice = 'auto'\` erkennt \`pma-voice\`, SaltyChat und YACA. Eigene Systeme kommen in \`bridge/voice.lua\`.

## Neben einem anderen HUD

Läuft \`mHud\` mit, wählt jeder Spieler in \`/hudsettings\` selbst zwischen HUD 1 (mHud) und HUD 2 (dieses HUD). Wer nichts wählt, sieht mHud (\`Config.OtherHud\`).`
        },
        {
          id: 'exports', title: 'Exports',
          md: `## Client

\`\`\`lua
exports.schlabber_hud:Notify('success', 5000, 'Text', 'Titel')   -- success, error, warning, info
exports.schlabber_hud:SetSuppressed(true)                         -- HUD ausblenden, false blendet ein
exports.schlabber_hud:Progress({ text = 'Essen', ms = 5000, cancel = 'X', countdown = true })
exports.schlabber_hud:Progress({ done = true })
exports.schlabber_hud:GetMinimap()                               -- { x, y, w, h, shape, hidden }
\`\`\`

## Tastenhinweise

Hinweise wie "Drücke E" zeigt das HUD im Element **Tastenhinweis**.

\`\`\`lua
local shown = exports.schlabber_hud:ShowHint('[E] Tür öffnen')
if not shown then
    -- das HUD zeigt ihn gerade nicht, also selbst anzeigen
end
exports.schlabber_hud:HideHint()
\`\`\`

\`[E]\` und \`~INPUT_CONTEXT~\` werden als Taste gezeichnet. Oberflächen können \`https://schlabber_hud/hint\` mit \`{ text }\` oder \`{ hide = true }\` aufrufen.

## Server

\`GetMileage(kennzeichen)\` und \`GetMileages({ kennzeichen, ... })\`, beide in Meilen wie bei \`esx_hud\`.`
        },
        {
          id: 'konfiguration', title: 'Konfiguration',
          md: `## Offene Dateien

| Datei | Inhalt |
| --- | --- |
| \`config.lua\` | Elemente, Standardfarben und Positionen, Designs, Schriften |
| \`bridge/client.lua\` | Eigenes Tank oder Gurtsystem |
| \`bridge/voice.lua\` | Voice System |
| \`locales/\` | Alle Texte |

## Discord Logs

Webhook in die \`config_server.lua\` eintragen oder im Spiel unter \`/schlabber\`, HUD, Discord Logs. Dort klickst du auch an, was gemeldet wird.`
        },
        {
          id: 'changelog', title: 'Changelog',
          md: `## <span class="ver">1.9</span> Alles im gleichen Look

• Meldungen, Ladebalken und Tastenhinweise sehen gleich aus.
• Läuft neben deinem bisherigen HUD, die Spieler wählen selbst.

## <span class="ver">1.8.0</span> Tastenhinweise

• Neues Element Tastenhinweis mit \`ShowHint\` und \`HideHint\`.

## <span class="ver">1.6.1</span> GPS Hinweise

• Abbiegehinweise der GPS Linie sitzen an der Minimap, auch wenn der Spieler sie verschoben hat.`
        }
      ]
    },

    // ---------------------------------------------------------------- Backpack
    {
      id: 'backpack', title: 'Rucksäcke',
      pages: [
        {
          id: 'installation', title: 'Installation',
          lead: 'Kaufen, anziehen, ausziehen und samt Inhalt ablegen.',
          md: `## Voraussetzungen

• [schlabber_bridge](#/bridge/installation), kostenlos und Pflicht
• \`es_extended\`, \`ox_inventory\`, \`oxmysql\`, OneSync
• Optional: \`ox_target\` oder \`qb-target\`

## Einbau

1. Ordner \`schlabber_backpack\` in \`resources\` legen.
2. In die \`server.cfg\` nach \`ox_inventory\` eintragen:

\`\`\`cfg
ensure schlabber_bridge
ensure schlabber_backpack
\`\`\`

3. Die Items in \`ox_inventory/data/items.lua\` vor der letzten Klammer eintragen.
4. Server neu starten. Die Tabellen legt das Script selbst an.

${ESCROW_NOTE}

## Items

\`\`\`lua
['rucksack_klein'] = {
    label = 'Kleiner Rucksack', weight = 500, stack = false, close = false, consume = 0,
    client = { image = 'nui://schlabber_backpack/web/images/rucksack_klein.png' },
    buttons = {
        { label = 'Anziehen / Ausziehen', action = function(slot) exports.schlabber_backpack:wear(slot) end },
        { label = 'Ablegen', action = function(slot) exports.schlabber_backpack:place(slot) end },
    },
},
['rucksack'] = {
    label = 'Rucksack', weight = 1000, stack = false, close = false, consume = 0,
    client = { image = 'nui://schlabber_backpack/web/images/rucksack.png' },
    buttons = {
        { label = 'Anziehen / Ausziehen', action = function(slot) exports.schlabber_backpack:wear(slot) end },
        { label = 'Ablegen', action = function(slot) exports.schlabber_backpack:place(slot) end },
    },
},
['rucksack_gross'] = {
    label = 'Wanderrucksack', weight = 1800, stack = false, close = false, consume = 0,
    client = { image = 'nui://schlabber_backpack/web/images/rucksack_gross.png' },
    buttons = {
        { label = 'Anziehen / Ausziehen', action = function(slot) exports.schlabber_backpack:wear(slot) end },
        { label = 'Ablegen', action = function(slot) exports.schlabber_backpack:place(slot) end },
    },
},
['sporttasche'] = {
    label = 'Sporttasche', weight = 1200, stack = false, close = false, consume = 0,
    client = { image = 'nui://schlabber_backpack/web/images/sporttasche.png' },
    buttons = {
        { label = 'Anziehen / Ausziehen', action = function(slot) exports.schlabber_backpack:wear(slot) end },
        { label = 'Ablegen', action = function(slot) exports.schlabber_backpack:place(slot) end },
    },
},
\`\`\`

Weitere Rucksäcke: Item eintragen und in der \`config.lua\` bei \`Config.Backpacks\` ergänzen. Farben stehen in \`Config.Colors\`, jede mit eigenem Bild in \`web/images\`.`
        },
        {
          id: 'bedienung', title: 'Bedienung',
          md: `• **Kaufen:** beim Verkäufer, bar oder mit Karte.
• **Öffnen:** Rucksack im Inventar benutzen.
• **Anziehen und ausziehen:** Rechtsklick im Inventar. Es geht immer nur einer. Angezogen trägt man so viel mehr, wie hineinpasst (\`Config.WornBonus\`).
• **Ablegen:** Rechtsklick oder aus dem Inventar auf den Boden ziehen. Er bleibt auch nach einem Neustart liegen.
• **Aufheben und hineinschauen:** mit E und G oder über das Target. Nur eines von beiden: \`Config.Interact\`.
• **Am Boden** können mehrere Spieler gleichzeitig hineinschauen. Ob jeder darf oder nur der Besitzer, steht in \`Config.World.ownerOnly\`.

## Schutz gegen Duping

Jeder Rucksack hat eine eigene Nummer, sein Inhalt ist genau einmal gespeichert. Beim Aufheben bekommt er eine neue Nummer, die alte wird ungültig. Taucht nach einem Absturz noch ein Rucksack mit alter Nummer auf, entfernt ihn das Script und meldet es im Discord Log.

!!> Die Tabelle \`schlabber_backpacks_gone\` enthält die ungültigen Nummern und darf nicht geleert werden.

\`ox_inventory\` löscht Lager, die 6 Monate nicht verändert wurden, also auch Rucksackinhalte. Ändern mit \`set inventory:clearstashes "6 MONTH"\`, leer lassen schaltet es ab.`
        },
        {
          id: 'exports', title: 'Exports',
          md: `Für andere Scripts, zum Beispiel einen Dealer. Alles **nur Server**.

\`\`\`lua
local bag = exports.schlabber_backpack:GetBackpack(source)        -- nil: trägt keinen
local items = exports.schlabber_backpack:GetBackpackItems(source) -- { { slot, name, label, count, metadata }, ... }

-- Alles oder nichts. Erst danach bezahlen, und nur das, was in removed steht.
local ok, removed = exports.schlabber_backpack:RemoveBackpackItems(source, { { slot = 1, name = 'water', count = 2 } }, 'Dealer')
if ok then
    for _, item in ipairs(removed) do print(item.name, item.count) end
else
    print(removed) -- 'no_backpack', 'busy' oder 'invalid_items'
end

-- Items aus den Hosentaschen in den angezogenen Rucksack packen
exports.schlabber_backpack:PackItems(source, { water = true })
\`\`\`

Es zählt immer der angezogene Rucksack. Das Server Event \`schlabber_backpack:changed\` (Spieler, Item, Nummer) kommt beim An und Ausziehen, beim Ausziehen ohne Item und Nummer.`
        },
        {
          id: 'konfiguration', title: 'Konfiguration',
          md: `| Datei | Inhalt |
| --- | --- |
| \`config.lua\` | Rucksäcke, Preise, Größen, Läden, Ablegen, Target, Benachrichtigungen |
| \`config_server.lua\` | Discord Webhook. Bleibt auf dem Server |
| \`custom/client.lua\` | Eigene Benachrichtigungen |
| \`bridge/systems.lua\` | Übernimmt die Globalen Systeme aus Schlabber_Core |
| \`locales/*.lua\` | Alle Texte |

${logs('Rucksäcke', 'Rucksäcke', 'Es gibt Meldungen für Käufe, Ablegen, Aufheben, Inhalt, weggenommene Rucksäcke und mehr.')}`
        },
        {
          id: 'changelog', title: 'Changelog',
          md: `## <span class="ver">1.5.3</span> Sortieren und illegale Ware

• Illegale Ware passt nur noch in den Rucksack. Ohne Rucksack fällt sie auf den Boden.
• Die Polizei kann den getragenen Rucksack eines Spielers durchsuchen.
• Beim Durchsuchen bleibt jedes Item genau da, wo du es hinziehst.
• Im abgelegten Rucksack kannst du jetzt umsortieren.
• Geteiltes Fenster: Am Kofferraum oder Boden siehst du den getragenen Rucksack gleich mit (braucht die Datei aus \`install/ox_inventory\`, siehe Installation).
• Items wurden beim Durchsuchen manchmal doppelt angezeigt, behoben.`
        }
      ]
    },

    // ---------------------------------------------------------------- GPS
    {
      id: 'gps', title: 'GPS Linie',
      pages: [
        {
          id: 'installation', title: 'Installation',
          lead: 'Die Route liegt als Ideallinie direkt auf der Straße. Ohne Framework und ohne Datenbank.',
          md: `1. Ordner \`schlabber_gps\` in \`resources\` legen.
2. In die \`server.cfg\` eintragen:

\`\`\`cfg
ensure schlabber_bridge
ensure schlabber_gps
\`\`\`

3. Server neu starten, oder in der Konsole \`refresh\` und danach \`ensure schlabber_gps\`.

Außer der kostenlosen [schlabber_bridge](#/bridge/installation) wird kein anderes Script gebraucht. Englisch: \`Config.Locale = 'en'\`.

${ESCROW_NOTE}`
        },
        {
          id: 'einstellen', title: 'Einstellen',
          md: `## Was Spieler sehen

<p class="shot"><img src="img/gps/de/linie.jpg?v=9" alt="Die GPS Linie liegt auf der Straße" loading="lazy"></p>

Sobald im Auto ein Wegpunkt gesetzt ist, liegt die Linie auf der eigenen Spur. Vor Kurven wird sie gelb und rot, wenn man zu schnell ist. Wer danebenfährt, den führt sie im Bogen zurück. Wer falsch herum fährt, muss nicht wenden: Die Linie führt nach vorne über die nächsten Straßen zurück (\`Detour\`). Im Stand blendet sie aus.

<p class="shot"><img src="img/gps/de/kurve.jpg?v=9" alt="Vor der Kurve wird die Linie gelb und rot" loading="lazy"></p>

Vor Abzweigungen erscheint an der Minimap ein Hinweis mit Pfeil und Entfernung (\`Hints\`, \`HintDistance\`). Spieler brauchen keinen Befehl und keine Taste.

## /gpsadmin

\`/gpsadmin\` (\`Config.AdminCommand\`, Recht aus \`Config.AdminAce\`) öffnet die Verwaltung. Am besten im Auto mit Wegpunkt, dann siehst du jede Änderung sofort auf der Straße. Gespeicherte Werte gelten für alle und gehen der \`config.lua\` vor. **Zurücksetzen** holt die \`config.lua\` zurück.

!!> \`/gpsadmin\` geht nur als Admin. Das Recht kommt aus \`Config.AdminAce\` (Standard \`command.schlabber\`), siehe [Rechte für Admins](#/start/rechte).

<p class="shot"><img src="img/gps/de/admin.jpg?v=9" alt="Das Menü /gpsadmin" loading="lazy"></p>

<p class="shot"><img src="img/gps/de/farben.jpg?v=9" alt="Farben und Kurven in /gpsadmin" loading="lazy"></p>

## Probleme

| Problem | Einstellung |
| --- | --- |
| Linie verschwindet stellenweise im Asphalt | \`Height\` erhöhen |
| Linie liegt auf mehrspurigen Straßen in der falschen Spur | \`RightLane\` umschalten |
| Linie liegt etwas neben der Spur | \`LaneShift\`: plus nach rechts, minus nach links |
| Linie wird zu früh rot | \`CornerGrip\` und \`BrakePower\` erhöhen |

<p class="shot"><img src="img/gps/de/spieler.jpg?v=9" alt="Eigene Einstellungen im HUD" loading="lazy"></p>

Mit dem [HUD](#/hud/bedienung) kann jeder Spieler Farben, Länge und Breite selbst wählen, innerhalb der Grenzen des Servers.`
        },
        {
          id: 'exports', title: 'Exports',
          md: `## Client

\`\`\`lua
exports.schlabber_gps:setEnabled(false)              -- Linie und Hinweise bei diesem Spieler aus, true wieder an
exports.schlabber_gps:isEnabled()
exports.schlabber_gps:setPlayerOption('line', false) -- 'line' oder 'hints', bleibt gespeichert
exports.schlabber_gps:getPlayerOptions()             -- { line, hints, lineAllowed, hintsAllowed }
exports.schlabber_gps:getPlayerSettings()            -- eigene Werte für Style, Length, Width, Opacity, HintDistance
exports.schlabber_gps:setPlayerSetting('Width', 2.0) -- eigener Wert, nil nimmt wieder den des Servers
\`\`\``
        },
        {
          id: 'changelog', title: 'Changelog',
          md: `## <span class="ver">1.6</span> Abbiegehinweise

• Hinweise mit Pfeil und Entfernung an der Minimap.
• Falsch herum? Die Linie führt über die nächsten Straßen zurück, statt zu wenden.`
        }
      ]
    },

    // ---------------------------------------------------------------- Minigames
    {
      id: 'minigames', title: 'Minispiele',
      pages: [
        {
          id: 'installation', title: 'Installation',
          lead: '70 Minispiele für alle Scripts. Ohne Framework.',
          md: `1. Ordner \`schlabber_minigames\` in \`resources\` legen.
2. In die \`server.cfg\` **vor** den Scripts eintragen, die es benutzen:

\`\`\`cfg
ensure schlabber_bridge
ensure schlabber_minigames
\`\`\`

Mit \`/minigame\` öffnet sich im Spiel eine Übersicht mit allen Minispielen zum Ausprobieren. \`/minigame lockpick 3\` startet eins direkt. Zu gewinnen gibt es dabei nichts. Befehl abschalten: \`Config.Command = ''\`.

${ESCROW_NOTE}`
        },
        {
          id: 'benutzen', title: 'In deinem Script',
          md: `## Ein Minispiel starten

Im Client deines Scripts. Der Aufruf wartet, bis das Spiel vorbei ist:

\`\`\`lua
local success, missed = exports.schlabber_minigames:Play('lockpick', { difficulty = 3 })

if success then
    TriggerServerEvent('mein_script:geschafft')
end
\`\`\`

\`missed\` ist die Anzahl der Fehler. Statt eines Namens geht auch eine Liste, dann wird eins gezogen: \`Play({ 'lockpick', 'hotwire' })\`. \`'random'\` nimmt irgendeins.

## Optionen

| Angabe | Bedeutung |
| --- | --- |
| \`difficulty\` | 1 (leicht) bis 5 (sehr schwer) |
| \`time\` | Zeitlimit in Sekunden |
| \`misses\` | erlaubte Fehler |
| \`title\`, \`hint\` | eigener Titel und Hinweis. \`[E]\` wird als Taste gezeichnet |
| \`allowCancel\` | \`false\`: Escape bricht nicht ab |
| \`sound\`, \`volume\` | Ton aus oder Lautstärke von 0 bis 1 |

\`skillcheck\` kennt zusätzlich \`hits\` (nötige Treffer), \`zone\` (Breite des grünen Bereichs in Prozent) und \`speed\`.

## Weitere Exports

\`Stop()\` bricht ab, \`IsPlaying()\` sagt, ob gerade eins läuft, \`Categories()\` gibt die Liste aller Spiele. Es läuft immer nur ein Spiel. Stirbt der Spieler oder stoppt das aufrufende Script, zählt es als verloren.

!!> Minispiele laufen beim Spieler, ein Cheater kann das Ergebnis fälschen. Belohnungen immer auf dem Server vergeben und dort prüfen, ob der Spieler wirklich dran ist, nah genug steht und nicht zu schnell fertig war.`
        },
        {
          id: 'liste', title: 'Alle Minispiele',
          md: `| Kategorie | Spiele |
| --- | --- |
| Grundspiele | \`skillcheck\`, \`lockpick\`, \`keypad\`, \`quicktime\`, \`mash\`, \`reaction\`, \`stacker\`, \`targets\` |
| Hacken | \`ghostsignal\`, \`decrypt\`, \`breachmatrix\`, \`daemonrun\`, \`intrusion\`, \`override\`, \`eaglevision\`, \`jammer\`, \`dataheist\` |
| Rätsel | \`livewire\`, \`cuttheright\`, \`vaultspin\`, \`bluff\`, \`gaslight\`, \`overflow\`, \`hottrace\`, \`cascade\`, \`lightsout\`, \`slidepuzzle\`, \`resonance\`, \`animus\`, \`constellation\`, \`thermite\` |
| Action | \`deadcalm\`, \`pulse\`, \`parry\`, \`archery\`, \`getaway\`, \`tripwire\`, \`lasergrid\`, \`diving\` |
| Jobs | \`fishing\`, \`mining\`, \`cooking\`, \`harvest\`, \`crafting\`, \`crane\`, \`forge\`, \`packing\`, \`beltsort\`, \`partsort\` |
| Werkstatt | \`welding\`, \`drilling\`, \`locksmith\`, \`hotwire\`, \`lugnuts\`, \`paintspray\`, \`toolbox\`, \`chopshop\`, \`vaultdrill\` |
| Kriminell | \`pickpocket\`, \`cashcount\`, \`counterfeit\`, \`titration\`, \`pillpress\` |
| Medizin und Polizei | \`flatline\`, \`steadydose\`, \`suture\`, \`bonepin\`, \`vitals\`, \`fingerprint\`, \`breathalyzer\` |

## Offene Dateien

\`config.lua\`, \`panel.lua\`, \`games.lua\` (Liste der Spiele) und \`locales/*.json\` (alle Texte). Läuft das [HUD](#/hud/bedienung), gelten Farben und Schrift der Spieler.`
        },
        {
          id: 'changelog', title: 'Changelog',
          md: `## <span class="ver">1.0</span> Erste Version

• 70 Minispiele in 8 Kategorien, eingebaut mit einer Zeile.`
        }
      ]
    },

    // ---------------------------------------------------------------- Dealer
    {
      id: 'dealer', title: 'Dealer',
      pages: [
        {
          id: 'installation', title: 'Installation',
          lead: 'Dealer und Hehler, die ständig den Platz wechseln. Ware aus der getragenen Tasche verkaufen.',
          md: `## Voraussetzungen

• [schlabber_bridge](#/bridge/installation), kostenlos und Pflicht
• \`es_extended\`, \`ox_inventory\`, \`oxmysql\`, OneSync
• Empfohlen: [Rucksäcke](#/backpack/installation) für den Verkauf aus der Tasche. Ohne kaufen alle Dealer aus den Hosentaschen.
• Optional: \`ox_target\` oder \`qb-target\`

## Einbau

1. Ordner \`schlabber_dealer\` in \`resources\` legen.
2. In die \`server.cfg\` nach \`ox_inventory\` und \`schlabber_backpack\` eintragen:

\`\`\`cfg
ensure schlabber_bridge
ensure schlabber_dealer
\`\`\`

3. Server neu starten. Die Tabelle legt das Script selbst an und füllt sie beim ersten Start aus der \`config_server.lua\`.

${ESCROW_NOTE}`
        },
        {
          id: 'verkaufen', title: 'Verkaufen',
          md: `Mit E oder über das Target ansprechen. Unten rechts steht, was die ganze Ware wert ist: alles verkaufen, auswählen oder gehen.

• **Jeder kauft alles.** Was er pro Item zahlt, stellst du bei jedem Dealer ein. Ohne eigenen Preis zahlt er zufällig \`Config.OtherMin\` bis \`Config.OtherMax\` Prozent (ab Werk 40 bis 60) vom besten Preis der anderen. Wer mehr will, verteilt seine Ware auf mehrere Dealer.
• **Mit Tasche** kommt neue Ware direkt hinein, solange Platz ist (\`Config.AutoPack\`).
• **Ohne Tasche** landet Ware in den Hosentaschen. Verkaufen geht erst aus einer getragenen Tasche, pro Dealer abschaltbar.
• **Schwarzgeld** bleibt immer in den Hosentaschen. Beim Geldwäscher gibt es den vollen Kurs.`
        },
        {
          id: 'verwalten', title: 'Dealer verwalten',
          md: `Mit \`/dealeradmin\` (\`Config.AdminCommand\`) oder über \`/schlabber\`. Nötig ist das Recht aus \`Config.AdminAce\`. Jede Änderung gilt sofort.

• **Waren:** links steht, was dieser Dealer pro Item zahlt. Graue Preise sind automatisch, ein eingetragener Preis gilt fest, 0 heißt, er kauft es nicht. Rechts stehen alle Items aus \`ox_inventory\`, ein Klick fügt eins hinzu.
• **Standpunkte:** Jeder Dealer wechselt ungefähr alle \`Config.MoveEvery\` Minuten den Ort und ist nie auf der Karte. Steht jemand bei ihm, wartet er bis zu 10 Minuten. Du fügst deinen Standort per Klick hinzu und teleportierst dich zu jedem Ort.
• **Einstellungen:** Name, Figur, Bezahlung in Schwarzgeld, Bargeld oder aufs Konto.
• **Allgemein:** Zufallspreise, Wechsel der Standpunkte, Preis für neue Items und das Einpacken.`
        },
        {
          id: 'konfiguration', title: 'Konfiguration',
          md: `| Datei | Inhalt |
| --- | --- |
| \`config.lua\` | Kategorien, Tasten, Target, Benachrichtigungen, Rechte |
| \`config_server.lua\` | Discord Webhook und die Dealer für den ersten Start. Bleibt auf dem Server |
| \`custom/client.lua\` | Eigene Benachrichtigungen |
| \`bridge/systems.lua\` | Übernimmt die Globalen Systeme aus Schlabber_Core |
| \`locales/*.lua\` | Alle Texte |

${logs('Dealer', 'Dealer', 'Es gibt Meldungen für Verkäufe, Änderungen an Dealern, Standortwechsel, abgelehnte Verkäufe und mehr.')}`
        },
        {
          id: 'changelog', title: 'Changelog',
          md: `## <span class="ver">1.6.3</span> Beute in die Tasche

• Beute aus Raubüberfällen wandert direkt in die getragene Tasche, auch wenn kein Dealer sie ankauft. Im Spiel unter Allgemein abschaltbar.
• Weitere Raub Scripts trägst du in \`Config.LootFrom\` ein.
• Geld und Schwarzgeld bleiben dabei immer in der Hosentasche.`
        }
      ]
    },
    {
      id: 'sit', title: 'Schlabber Sit',
      pages: [
        {
          id: 'installation', title: 'Installation',
          lead: 'Sitzen und Liegen auf fast allem. Kostenlos, mit Platzwahl, Haltungen und Editor im Spiel.',
          md: `## Voraussetzungen

• [schlabber_bridge](#/bridge/installation), kostenlos und Pflicht
• \`es_extended\` und \`oxmysql\`
• Optional: \`ox_target\`, ein HUD oder TextUI für die Hinweise

## Einbau

1. Gratis Paket im [Shop](${SHOP}) holen. Das Script landet in deinem [Cfx Portal](https://portal.cfx.re) unter Granted Assets.
2. Ordner \`schlabber_sit\` in \`resources\` legen.
3. In die \`server.cfg\` nach \`oxmysql\` und \`es_extended\` eintragen:

\`\`\`cfg
ensure schlabber_bridge
ensure schlabber_sit
\`\`\`

4. Server neu starten. Die Tabelle \`schlabber_sit\` legt das Script beim ersten Start selbst an.

${ESCROW_NOTE}

## Offene Dateien

\`config.lua\`, \`config_poses.lua\`, \`config_seats.lua\`, \`config_server.lua\`, die Sprachdateien in \`locales\` und \`custom/client.lua\` kannst du frei anpassen.`
        },
        {
          id: 'spieler', title: 'Für Spieler',
          lead: 'So setzen sich deine Spieler hin.',
          md: `<p class="shot"><img src="img/sit/de/handy.jpg?v=13" alt="Sitzen mit Handy" loading="lazy"></p>

## Hinsetzen

• Zu einem Stuhl, einer Bank, einem Sofa oder Bett gehen und **E** drücken. Mit \`ox_target\` geht es auch über das Auge.
• Auf Bänken und Sofas wählst du mit **Pfeil links und rechts** den Platz. Ein Marker zeigt, wo du landest.
• Im Sitzen wechselst du mit Pfeil links und rechts auf den Nachbarplatz, wenn er frei ist.
• **E** noch einmal und du stehst auf. Bei Schaden steht man von selbst auf (\`Config.StandOnDamage\`).

## Haltung und Aktionen

<p class="shot"><img src="img/sit/de/haltung.jpg?v=13" alt="Haltung wählen" loading="lazy"></p>

• **Pfeil hoch und runter** wechselt die Haltung. Ab Werk gibt es 15 Sitzhaltungen und 3 zum Liegen.
• **G** schaltet durch Aktionen wie Bier, Kaffee, Essen, Rauchen und Handy. Ein Haltungswechsel beendet die Aktion.

<p class="shot"><img src="img/sit/de/aktion.jpg?v=13" alt="Aktion im Sitzen" loading="lazy"></p>

!> Besetzte Plätze sind gesperrt. Zwei Spieler landen nie auf demselben Platz.`
        },
        {
          id: 'einrichten', title: 'Einrichten',
          lead: 'Mit /sitzadmin richtest du alles im Spiel ein.',
          md: `<p class="shot"><img src="img/sit/de/editor.jpg?v=13" alt="Editor im Spiel" loading="lazy"></p>

## Wer darf das?

\`/sitzadmin\` (\`Config.AdminCommand\`) öffnet den Editor. Erlaubt ist er mit dem Recht aus \`Config.AdminAce\` (Standard \`command.schlabber\`) oder für die ESX Gruppen aus \`Config.AdminGroups\` (Standard admin und superadmin).

## Plätze

• Über 150 Möbelmodelle funktionieren schon ab Werk.
• Im Auswahlmodus klickst du ein beliebiges Objekt an und gibst ihm eine Kategorie wie Stuhl, Bank, Sofa oder Bett. Höhe und Breite rechnet das Script selbst aus, du kannst sie aber anpassen.
• Mit **Probesitzen** testest du den Platz sofort.
• Plätze gelten pro Modell. Stellst du einen Stuhl einmal ein, gilt das für alle gleichen Stühle auf der Karte.

## Feste Plätze für MLOs

Manche Sitze in Gebäuden sind kein eigenes Objekt, zum Beispiel Wartebänke in Polizeistationen. Dann klickst du im Auswahlmodus einfach auf die Fläche und legst dort einen festen Platz an. Mit „Weiteren Sitzplatz hinzufügen“ setzt du gleich den nächsten daneben. Solange der Editor offen ist, sitzen halb durchsichtige Figuren auf allen festen Plätzen, damit du die Abstände siehst.

## Festhalten

Leichte Möbel kippen in GTA gern um. Im Editor hältst du ein Modell fest, oder alle auf einmal mit \`Config.FreezeAll\`.

## Haltungen und Einstellungen

Im Reiter Haltungen schaltest du einzelne Haltungen an oder aus und stellst die Höhe ein. Unter Einstellungen findest du Tasten, Abstand der Plätze und mehr. Was du im Spiel speicherst, hat Vorrang vor der \`config.lua\`.

## Discord Logs

Den Webhook trägst du im Editor ein oder in der \`config_server.lua\` bei \`Config.Webhook\`. Welche Meldungen kommen, steht in \`Config.LogEvents\`.

!!> Die Webhook Adresse nie in die \`config.lua\` schreiben. Die bekommen auch die Spieler.`
        },
        {
          id: 'konfiguration', title: 'Konfiguration',
          md: `<p class="shot"><img src="img/sit/de/config.png?v=13" alt="config.lua" loading="lazy"></p>

| Datei | Inhalt |
| --- | --- |
| \`config.lua\` | Sprache, Rechte, Tasten, Abstand, Hinweise, Meldungen, Farbe |
| \`config_poses.lua\` | Alle Haltungen und Aktionen |
| \`config_seats.lua\` | Kategorien und die Möbel ab Werk |
| \`config_server.lua\` | Discord Webhook und Meldungsarten. Bleibt auf dem Server |
| \`custom/client.lua\` | Eigene Hinweise und Meldungen |
| \`locales/*.lua\` | Alle Texte |

## Wichtige Werte

| Wert | Standard | Bedeutung |
| --- | --- | --- |
| \`Config.Interact\` | \`both\` | \`key\`, \`target\` oder beides |
| \`Config.Key\` | \`38\` (E) | Taste zum Hinsetzen |
| \`Config.ActionKey\` | \`47\` (G) | Taste für Aktionen |
| \`Config.Distance\` | \`1.8\` | Wie nah man am Platz sein muss |
| \`Config.SeatGap\` | \`0.6\` | Abstand der Plätze auf Bänken und Sofas |
| \`Config.StandOnDamage\` | \`true\` | Bei Schaden aufstehen |
| \`Config.FreezeAll\` | \`false\` | Alle Sitzmöbel festhalten |
| \`Config.Hints\` | \`auto\` | Hinweise über dein HUD oder TextUI |
| \`Config.Notify\` | \`auto\` | Meldungen über dein Notify |

!> Mit \`setr schlabber_sit_debug 1\` in der Serverkonsole bekommst du zusätzliche Ausgaben zur Fehlersuche.`
        },
        {
          id: 'changelog', title: 'Changelog',
          md: `## <span class="ver">1.0.0</span> Erste Version

• Sitzen und Liegen auf über 150 Möbeln, Platzwahl auf Bänken und Sofas.
• 15 Sitzhaltungen, 3 zum Liegen und Aktionen wie Bier, Kaffee oder Rauchen.
• Editor im Spiel mit Objektwahl per Maus, festen Plätzen für MLOs und Festhalten.
• Speichert in der Datenbank, die Tabelle legt sich selbst an.`
        }
      ]
    }
  ]
};
