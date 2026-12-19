// Integrationen und Fehlerbehebung für jedes Script (DE + EN).
// Grüner Punkt = auf unserem Testserver im Einsatz, grauer Punkt = wird unterstützt.
// Muss nach content.js und content-en.js geladen werden.
(function () {
  const D = window.DOCS;
  const ESCROW = '!> Beim Hochladen auf den Server **alle Dateien** übertragen, auch die versteckte `.fxap`. Fehlt sie, startet das Script nicht.';
  const ESCROW_EN = '!> Upload **all files** to your server, including the hidden `.fxap`. Without it the script does not start.';

  // schlabber_bridge: gemeinsame Grundlage, steht direkt nach Erste Schritte
  D.groups.splice(1, 0, { id: 'bridge', title: 'schlabber_bridge', titleEn: 'schlabber_bridge', section: 'Grundlagen', sectionEn: 'Basics', pages: [
    { id: 'installation', title: 'Installation', titleEn: 'Installation', lead: 'Die Grundlage für alle Schlabber.Dev Scripts. Kostenlos, komplett offen und Pflicht.', leadEn: 'The base for every Schlabber.Dev script. Free, fully open and required.', md: `## Warum es sie gibt

Jedes unserer Scripts braucht schlabber_bridge. Sie erkennt dein Framework (ESX Legacy, QBCore oder Qbox) und die Systeme auf deinem Server, also Inventar, Bank, Meldungen, Schlüssel und so weiter. Die Scripts fragen dann einfach die Bridge, statt das jedes Mal selbst zu machen. Ohne sie startet kein Schlabber Script.

Die Bridge kostet nichts und ist komplett offen. Du kannst jede Datei lesen und anpassen.

## Herunterladen

1. Hol dir die Bridge kostenlos in unserem Shop. Kaufst du ein Script, ist sie automatisch mit dabei.
2. Melde dich auf [portal.cfx.re](https://portal.cfx.re) mit dem Cfx Account an, mit dem du gekauft hast.
3. Unter **Granted Assets** findest du \`schlabber_bridge\`. Lade sie herunter und entpacke die ZIP.

## Einbau

1. Den Ordner \`schlabber_bridge\` in deinen \`resources\` Ordner legen. Er darf auch in einem Unterordner wie \`[schlabber]\` liegen.
2. Den Ordnernamen nicht ändern. Er muss genau \`schlabber_bridge\` heißen.
3. In der \`server.cfg\` die Bridge **nach** deinem Framework und **vor** deinen Schlabber Scripts starten. Danach kannst du jedes Schlabber Script starten, das du hast, egal welches und in welcher Reihenfolge:

\`\`\`cfg
ensure oxmysql
ensure es_extended

ensure schlabber_bridge

# danach deine Schlabber Scripts, zum Beispiel
ensure schlabber_core
ensure schlabber_hud
ensure schlabber_sit
\`\`\`

4. Server starten. In der Konsole steht dann zum Beispiel \`[schlabber_bridge] 1.2.0, framework: esx\`. Steht da dein Framework, passt alles.

!> Die Bridge muss nicht ganz oben in der \`server.cfg\` stehen. Wichtig ist nur: nach dem Framework (es_extended, qb-core oder qbx_core) und vor dem ersten Schlabber Script. Startest du einen ganzen Ordner wie \`ensure [schlabber]\`, setz \`ensure schlabber_bridge\` trotzdem einzeln davor.

## Bei QBCore oder Qbox

Statt \`es_extended\` startest du \`qb-core\` oder \`qbx_core\`. Die Bridge erkennt das selbst. Schau nur in die [Konfiguration](#/bridge/konfiguration) bei \`BridgeConfig.BlackMoneyItem\` und \`BridgeConfig.Garage\`.

## Typische Fehler

• Ordner heißt \`schlabber_bridge-main\` oder \`schlabber_bridge (1)\`: zurück auf \`schlabber_bridge\` umbenennen.
• Ordner liegt doppelt drin, etwa \`schlabber_bridge/schlabber_bridge\`: die innere Ebene nach oben holen, die \`fxmanifest.lua\` muss direkt im Ordner liegen.
• \`ensure schlabber_bridge\` steht unter einem Schlabber Script: nach oben schieben.
• Ältere Scripts haben noch einen eigenen Ordner \`bridge\` mit \`framework.lua\` drin: das neue Update vom Script laden, dann ist er weg.

!!> Die Scripts prüfen beim Start, ob schlabber_bridge läuft und ob ihr eigener Ordner noch so heißt wie geliefert. Sonst stoppen sie sich selbst und schreiben das in die Konsole.

!> Nach einem Update der Bridge einmal den ganzen Server neu starten, nicht nur die Bridge. Sonst arbeiten die Scripts noch mit der alten Fassung.`, en: `## Why it exists

Every one of our scripts needs schlabber_bridge. It detects your framework (ESX Legacy, QBCore or Qbox) and the systems on your server, like inventory, bank, notifications, keys and so on. The scripts simply ask the bridge instead of doing that on their own. No Schlabber script starts without it.

The bridge is free and fully open. You can read and change every file.

## Download

1. Get the bridge for free in our shop. When you buy a script it comes with it automatically.
2. Log in on [portal.cfx.re](https://portal.cfx.re) with the Cfx account you bought with.
3. Under **Granted Assets** you find \`schlabber_bridge\`. Download it and unpack the ZIP.

## Install

1. Put the folder \`schlabber_bridge\` into your \`resources\` folder. A subfolder like \`[schlabber]\` is fine too.
2. Keep the folder name. It has to be exactly \`schlabber_bridge\`.
3. In your \`server.cfg\` start the bridge **after** your framework and **before** your Schlabber scripts. After that you can start any Schlabber script you own, whichever and in any order:

\`\`\`cfg
ensure oxmysql
ensure es_extended

ensure schlabber_bridge

# then your Schlabber scripts, for example
ensure schlabber_core
ensure schlabber_hud
ensure schlabber_sit
\`\`\`

4. Start the server. The console then shows something like \`[schlabber_bridge] 1.2.0, framework: esx\`. If it names your framework, you are good.

!> The bridge does not have to be at the very top of your \`server.cfg\`. It only has to come after your framework (es_extended, qb-core or qbx_core) and before the first Schlabber script. If you start a whole folder like \`ensure [schlabber]\`, still put \`ensure schlabber_bridge\` on its own line above it.

## With QBCore or Qbox

Start \`qb-core\` or \`qbx_core\` instead of \`es_extended\`. The bridge detects it on its own. Just check \`BridgeConfig.BlackMoneyItem\` and \`BridgeConfig.Garage\` in the [configuration](#/bridge/konfiguration).

## Common mistakes

• Folder is called \`schlabber_bridge-main\` or \`schlabber_bridge (1)\`: rename it back to \`schlabber_bridge\`.
• Folder is nested, like \`schlabber_bridge/schlabber_bridge\`: move the inner one up, the \`fxmanifest.lua\` has to sit directly in the folder.
• \`ensure schlabber_bridge\` sits below a Schlabber script: move it up.
• Older scripts still have their own \`bridge\` folder with a \`framework.lua\` inside: download the new update of that script, then it is gone.

!!> On start the scripts check that schlabber_bridge is running and that their own folder still has its original name. Otherwise they stop themselves and say so in the console.

!> After a bridge update restart the whole server once, not just the bridge. Otherwise the scripts keep working with the old version.` },
    { id: 'konfiguration', title: 'Konfiguration', titleEn: 'Configuration', md: `## config.lua

Alles für alle Scripts steht in \`schlabber_bridge/config.lua\`. Meist reicht \`'auto'\`, dann sucht die Bridge selbst, was läuft. Wählt ein Script in seiner eigenen \`config.lua\` etwas anderes, gilt das für dieses Script.

| Einstellung | Wofür |
|---|---|
| \`BridgeConfig.Framework\` | ESX Legacy, QBCore oder Qbox |
| \`BridgeConfig.Inventory\` | ox_inventory, qb-inventory, qs-inventory, codem-inventory, core_inventory, origen_inventory, tgiann-inventory oder ESX |
| \`BridgeConfig.Money\` | Firmenkassen: Renewed-Banking, okokBanking, qs-banking, wasabi_banking, tgg-banking, fd_banking, kartik-banking, tgiann-bank, qb-banking, codem-bank oder esx_addonaccount |
| \`BridgeConfig.Billing\` | Rechnungen: codem-billing, okokBilling, billing_ui, cs_billing |
| \`BridgeConfig.Fuel\` | x-fuel, LegacyFuel, ox_fuel, cdn-fuel, ps-fuel, okokGasStation, qs-fuelstations |
| \`BridgeConfig.Notify\` | Meldungen: schlabber_hud, Framework, ox_lib, okokNotify, mythic_notify, pNotify, t-notify, wasabi_notify, lation_ui, brutal_notify, r_notify |
| \`BridgeConfig.TextUI\` | Tastenhinweise: schlabber_hud, esx_textui, QBCore und Qbox, okokTextUI, cd_drawtextui, jg-textui, lation_ui, ox_lib |
| \`BridgeConfig.Keys\` | Fahrzeugschlüssel: Renewed-Vehiclekeys, qs-vehiclekeys, wasabi_carlock, MrNewbVehicleKeys, jg-vehiclekeys, qb-vehiclekeys, cd_garage, okokGarage |
| \`BridgeConfig.PoliceJobs\` | Welche Jobs als Polizei zählen |
| \`BridgeConfig.BlackMoneyItem\` | QBCore und Qbox: Item für Schwarzgeld, oft \`markedbills\` |
| \`BridgeConfig.Garage\` | QBCore und Qbox: Garage für gekaufte Autos |

## Eigenes System

Fehlt dein Inventar oder deine Bank, trägst du in \`systems.lua\` oben bei \`Systems.custom\` deine eigenen Funktionen ein und wählst in der config \`'custom'\`. Die Bridge ist komplett offen.

## Tot oder bewusstlos

Fällt ein Spieler um, schließen alle Schlabber Scripts ihre Fenster, nur das HUD bleibt. Erkannt werden GTA selbst, das Framework, visn_are, wasabi, osp_ambulance und ars_ambulancejob.`, en: `## config.lua

Everything for every script sits in \`schlabber_bridge/config.lua\`. Usually \`'auto'\` is enough, then the bridge looks for what is running. If a script picks something else in its own \`config.lua\`, that wins for that script.

| Setting | What for |
|---|---|
| \`BridgeConfig.Framework\` | ESX Legacy, QBCore or Qbox |
| \`BridgeConfig.Inventory\` | ox_inventory, qb-inventory, qs-inventory, codem-inventory, core_inventory, origen_inventory, tgiann-inventory or ESX |
| \`BridgeConfig.Money\` | Society accounts: Renewed-Banking, okokBanking, qs-banking, wasabi_banking, tgg-banking, fd_banking, kartik-banking, tgiann-bank, qb-banking, codem-bank or esx_addonaccount |
| \`BridgeConfig.Billing\` | Billing: codem-billing, okokBilling, billing_ui, cs_billing |
| \`BridgeConfig.Fuel\` | x-fuel, LegacyFuel, ox_fuel, cdn-fuel, ps-fuel, okokGasStation, qs-fuelstations |
| \`BridgeConfig.Notify\` | Notifications: schlabber_hud, framework, ox_lib, okokNotify, mythic_notify, pNotify, t-notify, wasabi_notify, lation_ui, brutal_notify, r_notify |
| \`BridgeConfig.TextUI\` | Key hints: schlabber_hud, esx_textui, QBCore and Qbox, okokTextUI, cd_drawtextui, jg-textui, lation_ui, ox_lib |
| \`BridgeConfig.Keys\` | Vehicle keys: Renewed-Vehiclekeys, qs-vehiclekeys, wasabi_carlock, MrNewbVehicleKeys, jg-vehiclekeys, qb-vehiclekeys, cd_garage, okokGarage |
| \`BridgeConfig.PoliceJobs\` | Which jobs count as police |
| \`BridgeConfig.BlackMoneyItem\` | QBCore and Qbox: item used as black money, often \`markedbills\` |
| \`BridgeConfig.Garage\` | QBCore and Qbox: garage for bought vehicles |

## Your own system

Missing your inventory or bank? Add your own functions at \`Systems.custom\` at the top of \`systems.lua\` and pick \`'custom'\` in the config. The bridge is fully open.

## Dead or knocked out

When a player goes down, every Schlabber script closes its windows, only the HUD stays. Detected are GTA itself, the framework, visn_are, wasabi, osp_ambulance and ars_ambulancejob.` }
  ] });
  D.groups.push({ id: 'admin', title: 'Admin Menü', titleEn: 'Admin menu', pages: [
    { id: 'installation', title: 'Installation', titleEn: 'Installation', lead: 'Ränge, Rechte, Akten, Bans und Server Werkzeuge. Alles im Spiel per Klick.', leadEn: 'Ranks, permissions, records, bans and server tools. Everything in game with a click.', md: `1. Ordner \`schlabber_admin\` in \`resources\` legen.
2. In die \`server.cfg\` eintragen. Die \`add_ace\` Zeilen braucht das Menü, damit es Script Rechte der Ränge vergeben und Resourcen neu starten darf:

\`\`\`cfg
ensure schlabber_bridge
ensure schlabber_admin

add_ace resource.schlabber_admin command.add_ace allow
add_ace resource.schlabber_admin command.remove_ace allow
add_ace resource.schlabber_admin command.add_principal allow
add_ace resource.schlabber_admin command.remove_principal allow
add_ace resource.schlabber_admin command.ensure allow
add_ace resource.schlabber_admin command.start allow
add_ace resource.schlabber_admin command.stop allow
add_ace resource.schlabber_admin command.restart allow
add_ace resource.schlabber_admin command.quit allow
\`\`\`

3. \`esx_adminmenu\` nicht mehr starten. Seine Bans werden beim ersten Start einmal übernommen.
4. In der \`config_server.lua\` bei \`Config.Owners\` deine Lizenz eintragen. Das ist dein Notfall Zugang, du bist damit immer der höchste Rang und kannst dich nicht aussperren.
5. Server starten. Die Tabellen legt das Script selbst an.

!> Deine Lizenz findest du in txAdmin in der Spielerliste oder später im Menü in der Akte unter Kennungen.

${ESCROW}`, en: `1. Put the folder \`schlabber_admin\` into \`resources\`.
2. Add it to \`server.cfg\`. The menu needs the \`add_ace\` lines to give script permissions to ranks and to restart resources:

\`\`\`cfg
ensure schlabber_bridge
ensure schlabber_admin

add_ace resource.schlabber_admin command.add_ace allow
add_ace resource.schlabber_admin command.remove_ace allow
add_ace resource.schlabber_admin command.add_principal allow
add_ace resource.schlabber_admin command.remove_principal allow
add_ace resource.schlabber_admin command.ensure allow
add_ace resource.schlabber_admin command.start allow
add_ace resource.schlabber_admin command.stop allow
add_ace resource.schlabber_admin command.restart allow
add_ace resource.schlabber_admin command.quit allow
\`\`\`

3. Stop starting \`esx_adminmenu\`. Its bans are taken over once on the first start.
4. Put your license into \`Config.Owners\` in \`config_server.lua\`. That is your emergency access, you are always the highest rank and cannot lock yourself out.
5. Start the server. The script creates its tables on its own.

!> You find your license in the txAdmin player list or later in the menu in the record under identifiers.

${ESCROW_EN}` },
    { id: 'ueberblick', title: 'Überblick', titleEn: 'Overview', md: `## Was es kann

Das Admin Menü ersetzt esx_adminmenu. Alles läuft im Spiel per Klick, auch neue Ränge und Rechte. Geöffnet wird es mit \`/aduty\`. Dabei gehst du in den Admin Dienst und trägst die Kleidung deines Rangs. Bei Dienstende bekommst du deine alte Kleidung zurück.

<p class="shot"><img src="img/admin/de/wirtschaft.jpg?v=9" alt="Wirtschaft im Admin Menü" loading="lazy"></p>

## Bereiche

• **Community:** Übersicht mit Live Zahlen, Spielerliste mit Akte, Reports, Bans und Whitelist.
• **Welt:** Wirtschaft mit Verlauf und Ranglisten, Fahrzeuge mit Bildern, Server Werkzeuge.
• **Team:** Ränge und Rechte, Logs mit Discord Logs und Live Konsole, Einstellungen.

<p class="shot"><img src="img/admin/de/fahrzeuge.jpg?v=9" alt="Fahrzeuge im Admin Menü" loading="lazy"></p>

## Server

Restart ankündigen, Fahrzeuge mit Countdown aufräumen und den Server sauber neu starten. Vor dem Neustart wird alles gespeichert, danach startet txAdmin den Server wieder.

<p class="shot"><img src="img/admin/de/server.jpg?v=9" alt="Server Werkzeuge im Admin Menü" loading="lazy"></p>

## Discord Logs

Webhooks trägst du im Spiel unter Logs, Discord Logs ein. Jede Logart lässt sich dort einzeln an und aus schalten.`, en: `## What it does

The admin menu replaces esx_adminmenu. Everything works in game with a click, including new ranks and permissions. Open it with \`/aduty\`. You go on admin duty and wear the outfit of your rank. When you go off duty you get your own clothes back.

<p class="shot"><img src="img/admin/en/wirtschaft.jpg?v=9" alt="Economy in the admin menu" loading="lazy"></p>

## Areas

• **Community:** overview with live numbers, player list with records, reports, bans and whitelist.
• **World:** economy with history and leaderboards, vehicles with pictures, server tools.
• **Team:** ranks and permissions, logs with Discord logs and live console, settings.

<p class="shot"><img src="img/admin/en/fahrzeuge.jpg?v=9" alt="Vehicles in the admin menu" loading="lazy"></p>

## Server

Announce a restart, clean up vehicles with a countdown and restart the server safely. Everything is saved first, then txAdmin starts the server again.

<p class="shot"><img src="img/admin/en/server.jpg?v=9" alt="Server tools in the admin menu" loading="lazy"></p>

## Discord logs

Add webhooks in game under Logs, Discord logs. Every log type can be turned on and off there.` },
    { id: 'raenge', title: 'Ränge und Rechte', titleEn: 'Ranks and permissions', md: `## Ränge

Standard sind Whitelister, Supporter, Moderator, Administrator, Entwickler und Projektleitung. Neue Ränge legst du unter Team, Ränge an. Ein Rang darf nur niedrigere Ränge kicken, bannen oder bearbeiten.

<p class="shot"><img src="img/admin/de/raenge.jpg?v=9" alt="Ränge und Rechte im Admin Menü" loading="lazy"></p>

## Rechte

Jedes Recht ist pro Rang einzeln an und aus. Pro Rang stellst du auch ein, ob Admin Dienst nötig ist, ob der Rang über dem Kopf steht und welche Farbe er hat. Script Rechte (ACE) vergibst du ebenfalls im Menü, pro Rang oder für einzelne Personen.

## Einstellungen

Verwarnstufen mit automatischer Folge, Ban Dauern, Report Kategorien und Sichtweiten stellst du unter Einstellungen ein.

<p class="shot"><img src="img/admin/de/einstellungen.jpg?v=9" alt="Einstellungen im Admin Menü" loading="lazy"></p>`, en: `## Ranks

The defaults are Whitelister, Supporter, Moderator, Administrator, Developer and Project lead. Create new ranks under Team, Ranks. A rank can only kick, ban or edit lower ranks.

<p class="shot"><img src="img/admin/en/raenge.jpg?v=9" alt="Ranks and permissions in the admin menu" loading="lazy"></p>

## Permissions

Every permission can be turned on and off per rank. Per rank you also set whether admin duty is needed, whether the rank shows above the head and its colour. Script permissions (ACE) are given in the menu too, per rank or for single people.

## Settings

Warning levels with automatic follow up, ban durations, report categories and view distances are set under Settings.

<p class="shot"><img src="img/admin/en/einstellungen.jpg?v=9" alt="Settings in the admin menu" loading="lazy"></p>` },
    { id: 'spieler', title: 'Spieler, Bans und Reports', titleEn: 'Players, bans and reports', md: `## Spieler und Akte

Unter Spieler siehst du alle, die online sind. Ein Klick öffnet die Akte: Notizen, Verwarnungen, Bans, Kicks, alte Namen und Spielzeit. Über die Suche findest du auch Spieler, die offline sind, nach Name, Discord ID oder Lizenz.

Aus der Akte heraus kannst du je nach Rang teleportieren, wiederbeleben, Inventar ansehen und Items geben, Geld, Job und Zweitjob setzen, den Charakter Editor öffnen und die Handynummer ändern.

## Verwarnungen

Verwarnungen zählen eine Zeit lang (\`warnExpireDays\`). Ab einer bestimmten Zahl folgt automatisch ein Ban, zum Beispiel ab 3 Verwarnungen 24 Stunden. Die Stufen stellst du unter Einstellungen ein.

## Bans

Bans gehen mit Vorlage (Grund und Dauer) oder frei. Wer gebannt ist, sieht beim Verbinden ein Fenster mit Grund, Ende und deinem Discord Link für einen Entbannungsantrag. Bans aus txAdmin werden beim Verbinden mit geprüft.

## Reports

Spieler schreiben einen Report über einen Knopf, zum Beispiel im ESC Menü. Dein Team sieht ihn sofort unter Reports und kann ihn übernehmen und schließen. Kategorien und Wartezeit stellst du unter Einstellungen ein.

## Whitelist

Ist die Whitelist an, kommen nur freigeschaltete Spieler auf den Server. Whitelister schalten neue Spieler im Menü frei.

<p class="shot"><img src="img/admin/de/einstellungen.jpg?v=9" alt="Einstellungen für Verwarnungen und Bans" loading="lazy"></p>`, en: `## Players and records

Under Players you see everyone online. One click opens the record: notes, warnings, bans, kicks, old names and playtime. The search also finds offline players by name, Discord ID or license.

From the record you can, depending on your rank, teleport, revive, view the inventory and give items, set money, job and second job, open the character editor and change the phone number.

## Warnings

Warnings count for a while (\`warnExpireDays\`). From a certain number a ban follows on its own, for example 24 hours from 3 warnings. Set the steps under Settings.

## Bans

Bans work with a template (reason and duration) or freely. Banned players see a window on connect with the reason, the end and your Discord link for an unban request. txAdmin bans are checked on connect too.

## Reports

Players send a report with a button, for example in the pause menu. Your team sees it right away under Reports and can take and close it. Set categories and cooldown under Settings.

## Whitelist

With the whitelist on, only approved players can join. Whitelisters approve new players in the menu.

<p class="shot"><img src="img/admin/en/einstellungen.jpg?v=9" alt="Settings for warnings and bans" loading="lazy"></p>` },
    { id: 'logs', title: 'Discord Logs', titleEn: 'Discord logs', md: `## Webhooks im Spiel

Unter Logs, Discord Logs trägst du die Webhooks ein, testest sie und entfernst sie wieder. Das Menü zeigt danach nur noch die letzten Zeichen der Adresse. Was du dort speicherst, gilt vor der \`config_server.lua\`.

| Bereich | Was dort landet |
| --- | --- |
| \`default\` | Alles, wofür kein eigener Webhook gesetzt ist |
| \`punish\` | Kicks, Verwarnungen, Bans, Whitelist |
| \`economy\` | Geld, Firmenkassen, Items |
| \`vehicles\` | Fahrzeuge spawnen, vergeben, löschen |
| \`team\` | Ränge, Einstellungen, Admin Dienst |
| \`actions\` | Wiederbeleben, Teleport, Noclip, Jobs |
| \`server\` | Ankündigungen, Wetter, Neustart, Reports |

Jede Logart schaltest du dort einzeln an und aus.

## Im Menü ansehen

Der Reiter Verlauf zeigt alle Aktionen im Menü. Pro Rang stellst du ein, ob jemand alle Logs oder nur die eigenen sieht. Die Live Konsole zeigt die Serverkonsole zum Mitlesen, dafür braucht der Rang das Recht \`console_view\`.`, en: `## Webhooks in game

Under Logs, Discord logs you add webhooks, test them and remove them again. Afterwards the menu only shows the last characters of the address. What you save there overrides \`config_server.lua\`.

| Area | What goes there |
| --- | --- |
| \`default\` | Everything without its own webhook |
| \`punish\` | Kicks, warnings, bans, whitelist |
| \`economy\` | Money, society accounts, items |
| \`vehicles\` | Spawning, giving and deleting vehicles |
| \`team\` | Ranks, settings, admin duty |
| \`actions\` | Revive, teleport, noclip, jobs |
| \`server\` | Announcements, weather, restart, reports |

Every log type can be turned on and off there.

## View in the menu

The History tab shows every action in the menu. Per rank you set whether someone sees all logs or only their own. The live console lets you read the server console, the rank needs the permission \`console_view\` for it.` },
    { id: 'konfiguration', title: 'Konfiguration', titleEn: 'Configuration', md: `| Datei | Inhalt |
| --- | --- |
| \`config.lua\` | Befehl, Meldungen, Admin Outfit, Startwerte für Ränge und Einstellungen, Fahrzeugliste |
| \`config_server.lua\` | Notfall Zugang (\`Config.Owners\`) und Webhooks. Bleibt auf dem Server |
| \`bridge/*.lua\` | Anbindung an Inventar, Bank, Garagen, Handy, Wetter und eigene Systeme |
| \`locales/*.lua\` | Alle Texte |

Fast alles aus der \`config.lua\` lässt sich im Spiel ändern. Was im Spiel gespeichert ist, gilt vor der Datei.

## Wichtige Werte

| Einstellung | Bedeutung |
| --- | --- |
| \`Config.Command\` | Befehl zum Öffnen, Standard \`aduty\` |
| \`Config.DefaultKey\` | Taste, leer heißt keine. Jeder Spieler kann sie in FiveM selbst belegen |
| \`Config.UseOutfit\` | Im Dienst die Kleidung des Rangs tragen |
| \`Config.Settings.discordLink\` | Link im Ban Fenster |
| \`Config.Settings.serverName\` | Name im Menü, leer nimmt \`sv_projectName\` |
| \`Config.VehicleImage\` | Woher die Fahrzeugbilder kommen |`, en: `| File | Contents |
| --- | --- |
| \`config.lua\` | Command, notifications, admin outfit, start values for ranks and settings, vehicle list |
| \`config_server.lua\` | Emergency access (\`Config.Owners\`) and webhooks. Stays on the server |
| \`bridge/*.lua\` | Bridges to inventory, bank, garages, phone, weather and your own systems |
| \`locales/*.lua\` | All texts |

Almost everything in \`config.lua\` can be changed in game. What is saved in game overrides the file.

## Important values

| Setting | Meaning |
| --- | --- |
| \`Config.Command\` | Command to open, default \`aduty\` |
| \`Config.DefaultKey\` | Key, empty means none. Every player can bind it in FiveM |
| \`Config.UseOutfit\` | Wear the rank outfit while on duty |
| \`Config.Settings.discordLink\` | Link in the ban window |
| \`Config.Settings.serverName\` | Name in the menu, empty uses \`sv_projectName\` |
| \`Config.VehicleImage\` | Where vehicle pictures come from |` },
    { id: 'exports', title: 'Exports', titleEn: 'Exports', md: `## Server

\`\`\`lua
exports.schlabber_admin:IsOnDuty(source) -- true, wenn der Spieler im Admin Dienst ist
Player(source).state.aduty               -- gleiche Info als Statebag, auch auf dem Client lesbar
\`\`\`

## Client

\`\`\`lua
exports.schlabber_admin:Toggle()         -- Menü öffnen oder schließen
exports.schlabber_admin:OpenReport()     -- Report Fenster für Spieler
TriggerEvent('schlabber_admin:openReport')
\`\`\`

## ESC Menü

Läuft ein ESC Menü mit eigenen Aktionen, trägst du dort eine Aktion ein, die \`aduty\` ausführt, und für Spieler einen Knopf, der \`OpenReport\` aufruft.`, en: `## Server

\`\`\`lua
exports.schlabber_admin:IsOnDuty(source) -- true if the player is on admin duty
Player(source).state.aduty               -- same info as a statebag, readable on the client too
\`\`\`

## Client

\`\`\`lua
exports.schlabber_admin:Toggle()         -- open or close the menu
exports.schlabber_admin:OpenReport()     -- report window for players
TriggerEvent('schlabber_admin:openReport')
\`\`\`

## Pause menu

If your pause menu supports custom actions, add one that runs \`aduty\`, and a button for players that calls \`OpenReport\`.` },
    { id: 'changelog', title: 'Changelog', titleEn: 'Changelog', md: `## <span class="ver">1.1.0</span> Neues Design und mehr im Spiel

• Neues Menü mit Navigation in Gruppen und Kennzahlen oben.
• Eigenes Fotostudio für Fahrzeuge, fehlende Fotos per Knopf.
• Discord Webhooks im Spiel eintragen und testen.
• Live Konsole zum Mitlesen.
• Sauberer Server Neustart mit Countdown und Speichern.
• Rechte pro Rang auch außerhalb vom Dienst nutzbar.

## <span class="ver">1.0.0</span> Erste Version

• Ränge, Rechte, Akte, Bans, Verwarnungen, Reports, Wirtschaft und Server Werkzeuge.`, en: `## <span class="ver">1.1.0</span> New design and more in game

• New menu with grouped navigation and key numbers on top.
• Own photo studio for vehicles, missing photos with one button.
• Add and test Discord webhooks in game.
• Live console to read along.
• Clean server restart with countdown and saving.
• Permissions per rank can also work off duty.

## <span class="ver">1.0.0</span> First version

• Ranks, permissions, records, bans, warnings, reports, economy and server tools.` }
  ] });
  const TESTED = ['es_extended', 'oxmysql', 'ox_lib', 'ox_inventory', 'ox_target', 'esx_notify', 'schlabber_hud', 'mHud',
    'visn_are', 'emergencydispatch', 'codem-bank', 'codem-billing', 'esx_banking', 'esx_addonaccount', 'esx_society',
    'RxGarages', 'Renewed-Vehiclekeys', 'x-fuel', 'pma-voice', 'schlabber_minigames', 'schlabber_core', 'OneSync', 'roadphone', 'cd_easytime', 'esx_skin', 'txAdmin'];

  const S = {
    inventory: ['Inventar', 'Inventory', ['ox_inventory', 'qs-inventory', 'codem-inventory', 'core_inventory', 'origen_inventory', 'tgiann-inventory', 'esx_inventory']],
    bank: ['Bank und Firmenkonten', 'Bank and society accounts', ['codem-bank', 'Renewed-Banking', 'okokBanking', 'qs-banking', 'wasabi_banking', 'tgg-banking', 'fd_banking', 'kartik-banking', 'tgiann-bank', 'esx_addonaccount']],
    billing: ['Rechnungen', 'Billing', ['codem-billing', 'okokBilling', 'billing_ui', 'cs_billing', 'esx_billing', 'Eigene Rechnung|Built in']],
    dispatch: ['Dispatch', 'Dispatch', ['emergencydispatch', 'cd_dispatch3d', 'cd_dispatch', 'ps-dispatch', 'qs-dispatch', 'rcore_dispatch', 'core_dispatch', 'tk_dispatch', 'origen_police', 'linden_outlawalert', 'lb-tablet', 'Eigene Meldung|Built in']],
    police: ['Polizei', 'Police', ['esx_policejob', 'wasabi_police_v2', 'wasabi_police']],
    medic: ['Medic', 'Medic', ['visn_are', 'wasabi_ambulance_v2', 'wasabi_ambulance', 'osp_ambulance', 'ars_ambulancejob', 'esx_ambulancejob']],
    garage: ['Garagen', 'Garages', ['RxGarages', 'jg-advancedgarages', 'cd_garage', 'okokGarage', 'esx_garage']],
    keys: ['Fahrzeugschlüssel', 'Vehicle keys', ['Renewed-Vehiclekeys', 'qs-vehiclekeys', 'wasabi_carlock', 'MrNewbVehicleKeys', 'jg-vehiclekeys', 'cd_garage', 'okokGarage']],
    fuel: ['Tank', 'Fuel', ['x-fuel', 'LegacyFuel', 'ox_fuel', 'cdn-fuel', 'ps-fuel', 'okokGasStation', 'qs-fuelstations']],
    notify: ['Meldungen', 'Notifications', ['schlabber_hud', 'esx_notify', 'okokNotify', 'wasabi_notify', 'brutal_notify', 'r_notify', 'mythic_notify', 'pNotify', 't-notify', 'lation_ui', 'ox_lib']],
    target: ['Target', 'Target', ['ox_target', 'qb-target', 'Taste E|Key E']],
    minigame: ['Minispiele', 'Minigames', ['schlabber_minigames', 'eye_minigames', 'bl_ui', 'ps-ui', 'ps_lib', 'qb-minigames', 'rm_minigames', 'nn_minigames', 'fa_minigames', 'glow_minigames', 't3_lockpick', 'ox_lib']],
    voice: ['Voice', 'Voice', ['pma-voice', 'saltychat', 'yaca-voice']],
    hud: ['Anderes HUD', 'Other HUD', ['mHud']],
    phone: ['Handy', 'Phone', ['roadphone', 'lb-phone']],
    weather: ['Wetter und Zeit', 'Weather and time', ['cd_easytime', 'Eingebaut|Built in']],
    skin: ['Charakter Editor', 'Character editor', ['esx_skin', 'illenium-appearance', 'fivem-appearance']],
    multijob: ['Zweitjobs', 'Second jobs', ['wasabi_multijob']],
    admgarage: ['Garagen', 'Garages', ['RxGarages', 'jg-advancedgarages', 'cd_garage', 'okokGarage']],
    bans: ['Bans', 'Bans', ['txAdmin', 'esx_adminmenu']]
  };

  // req: [name, de, en]
  const R = {
    es: ['es_extended', 'ESX Legacy, getestet mit 1.16.4', 'ESX Legacy, tested with 1.16.4'],
    sql: ['oxmysql', 'Datenbank', 'Database'],
    lib: ['ox_lib', 'Pflicht', 'Required'],
    oxinv: ['ox_inventory', 'Pflicht', 'Required'],
    one: ['OneSync', 'muss an sein', 'must be on'],
    soc: ['esx_society', 'Firmen', 'Societies'],
    acc: ['esx_addonaccount', 'Firmenkonten', 'Society accounts'],
    core: ['schlabber_core', 'optional, gratis', 'optional, free']
  };

  const X = {
    core: { req: ['es', 'sql'], art: '5181', sys: Object.keys(S).filter(k => k !== 'voice' && k !== 'hud'),
      noteDe: 'Im Core wählst du unter **Globale Systeme** einmal aus, was dein Server nutzt. Alle Scripts übernehmen das.',
      noteEn: 'In the core you pick once under **Global systems** what your server uses. Every script takes it over.' },
    atm: { req: ['es', 'one', 'core'], art: '5181', sys: ['inventory', 'notify', 'target', 'dispatch', 'police', 'medic', 'minigame'], extra: [['esx_banking', 'Banksperre während des Raubs', 'Bank lock during the robbery']] },
    autohaus: { req: ['es', 'lib', 'sql', 'soc', 'acc', 'core'], sys: ['inventory', 'bank', 'billing', 'garage', 'keys', 'fuel', 'notify'] },
    casino: { req: ['es', 'lib', 'sql', 'core'], sys: ['inventory', 'bank', 'notify', 'target'] },
    hud: { req: ['es', 'sql', 'one'], sys: ['voice', 'fuel', 'hud'] },
    backpack: { req: ['es', 'sql', 'oxinv', 'one', 'core'], art: '6116', sys: ['notify', 'target'] },
    gps: { req: [], standalone: true, sys: ['hud'] },
    minigames: { req: [], standalone: true, sys: [] },
    admin: { req: ['es', 'sql'], sys: ['inventory', 'bank', 'notify', 'medic', 'admgarage', 'keys', 'phone', 'weather', 'skin', 'multijob', 'bans'],
      noteDe: 'Bei roadphone lässt sich die Handynummer im Menü ändern, bei lb-phone nur ansehen. Bans aus esx_adminmenu werden beim ersten Start übernommen, Bans aus txAdmin beim Verbinden geprüft.',
      noteEn: 'With roadphone the phone number can be changed in the menu, with lb-phone only viewed. Bans from esx_adminmenu are taken over on the first start, txAdmin bans are checked on connect.' },
    dealer: { req: ['es', 'sql', 'oxinv', 'one', 'core'], art: '6116', sys: ['notify', 'target'], extra: [['robberies_creator', 'Beute aus Raubüberfällen', 'Loot from robberies']] },
    bridge: { req: [], sys: [] },
    sit: { req: ['es', 'sql'], sys: ['notify', 'target'], extra: [['mHud', 'Hinweise (Config.Hints)', 'Hints (Config.Hints)'], ['okokTextUI', 'Hinweise', 'Hints'], ['cd_drawtextui', 'Hinweise', 'Hints'], ['jg-textui', 'Hinweise', 'Hints'], ['esx_textui', 'Hinweise', 'Hints']] }
  };

  // schlabber_bridge: eigene Liste, Werte wie in BridgeConfig
  const BR = [
    ['Inventory', 'Inventar', 'Inventory', ['ox_inventory', 'qb-inventory', 'qs-inventory', 'codem-inventory', 'core_inventory', 'origen_inventory', 'tgiann-inventory', 'esx_inventory|esx']],
    ['Money', 'Firmenkassen', 'Society accounts', ['codem-bank', 'Renewed-Banking', 'okokBanking', 'qs-banking', 'wasabi_banking', 'tgg-banking', 'fd_banking', 'kartik-banking', 'tgiann-bank', 'qb-banking', 'esx_addonaccount|esx']],
    ['Billing', 'Rechnungen', 'Billing', ['codem-billing', 'okokBilling', 'billing_ui', 'cs_billing']],
    ['Fuel', 'Tank', 'Fuel', ['x-fuel', 'LegacyFuel', 'ox_fuel', 'cdn-fuel', 'ps-fuel', 'okokGasStation', 'qs-fuelstations']],
    ['Keys', 'Fahrzeugschlüssel', 'Vehicle keys', ['Renewed-Vehiclekeys', 'qs-vehiclekeys', 'wasabi_carlock', 'MrNewbVehicleKeys', 'jg-vehiclekeys', 'qb-vehiclekeys', 'cd_garage', 'okokGarage']],
    ['Notify', 'Meldungen', 'Notifications', ['schlabber_hud', 'esx_notify|esx', 'ox_lib', 'okokNotify', 'mythic_notify', 'pNotify', 't-notify', 'wasabi_notify', 'lation_ui', 'brutal_notify', 'r_notify']],
    ['TextUI', 'Tastenhinweise', 'Key hints', ['schlabber_hud', 'esx_textui|esx', 'qb-core|qb', 'okokTextUI', 'cd_drawtextui', 'jg-textui', 'lation_ui', 'ox_lib']],
    [null, 'Tot oder bewusstlos', 'Dead or knocked out', ['visn_are', 'wasabi_ambulance_v2', 'wasabi_ambulance', 'osp_ambulance', 'ars_ambulancejob']]
  ];
  function integBridge(en) {
    let o = `<div class="integ-key"><div><b>${status(true, en)}</b><p>${en ? 'Running on our test server, verified without code changes' : 'Läuft auf unserem Testserver, geprüft und ohne Anpassung'}</p></div><div><b>${status(false, en)}</b><p>${en ? 'Supported by the bridge, but not tested by us' : 'Wird über die Bridge unterstützt, aber nicht bei uns getestet'}</p></div></div>\n\n`;
    o += `## Framework\n\n` + (en ? 'One of these has to run, and it has to start before the bridge.' : 'Eins davon muss laufen und vor der Bridge starten.') + '\n\n';
    o += table(['Script', 'Status', en ? 'Notes' : 'Hinweis'], [
      ['es_extended', 'ESX Legacy', 'ESX Legacy'], ['qb-core', 'QBCore', 'QBCore'], ['qbx_core', 'Qbox', 'Qbox']
    ].map(r => [`<code>${r[0]}</code>`, status(TESTED.includes(r[0]), en), `<code>BridgeConfig.Framework = '${r[0] === 'es_extended' ? 'esx' : r[0] === 'qb-core' ? 'qbcore' : 'qbox'}'</code>`])) + '\n\n';
    o += `## ${en ? 'Schlabber scripts' : 'Schlabber Scripts'}\n\n` + (en
      ? 'After the bridge you can start any Schlabber script, whichever you own and in any order. Every one of them uses the bridge, the free ones too.'
      : 'Nach der Bridge startest du jedes Schlabber Script, das du hast, egal welches und in welcher Reihenfolge. Alle nutzen die Bridge, auch die kostenlosen.') + '\n\n';
    o += (en ? 'With `auto` the bridge finds these on its own. If several are running, set yours as shown in the notes.'
             : 'Mit `auto` findet die Bridge sie von selbst. Laufen mehrere, stellst du deins so ein, wie es im Hinweis steht.') + '\n\n';
    BR.forEach(([key, de, enT, list]) => {
      o += `## ${en ? enT : de}\n\n`;
      o += table(['Script', 'Status', en ? 'Notes' : 'Hinweis'], list.map(n => {
        const [res, val] = n.split('|');
        const hint = key ? `<code>BridgeConfig.${key} = '${esc(val || res)}'</code>` : (en ? 'Detected automatically' : 'Wird automatisch erkannt');
        return [`<code>${esc(res)}</code>`, status(TESTED.includes(res) && res !== 'ox_lib', en), hint];
      })) + '\n\n';
    });
    o += '!> ' + (en ? 'Your system is missing? Add it yourself at `Systems.custom` in `systems.lua`, or open a ticket in our Discord. We often add it within a few days.'
                     : 'Dein System fehlt? Trag es selbst in der `systems.lua` bei `Systems.custom` ein oder mach ein Ticket in unserem Discord auf. Oft bauen wir es in ein paar Tagen ein.');
    return o;
  }

  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  // Wert für die Config je Eintrag
  const VAL = { esx_inventory: 'esx', esx_notify: 'esx', esx_addonaccount: 'esx', esx_garage: 'standard', okokGarage: 'standard',
    'Eigene Rechnung|Built in': 'own', 'Eigene Meldung|Built in': 'default', 'Taste E|Key E': 'off', 'mHud': null };
  // Config Schlüssel je Script und System
  const KEY = {
    atm: { inventory: null, notify: 'Notify', target: 'Target', dispatch: 'Dispatch', minigame: 'Minigame.system' },
    autohaus: { inventory: 'InventorySystem', bank: 'BankSystem', billing: 'BillingSystem', garage: 'GarageSystem', keys: 'KeySystem', fuel: 'FuelSystem', notify: 'NotifySystem' },
    casino: { inventory: 'InventorySystem', bank: 'BankSystem', notify: 'NotifySystem', target: 'Target' },
    backpack: { notify: 'Notify', target: 'Target' },
    dealer: { notify: 'Notify', target: 'Target' },
    sit: { notify: 'Notify', target: 'Interact' },
    hud: { voice: 'Voice', fuel: 'Fuel' },
    admin: { notify: 'NotifySystem' }
  };
  const name = (n, en) => { const [d, e] = n.split('|'); return en && e ? e : d; };
  const status = (ok, en) => `<span class="st${ok ? ' ok' : ''}"><i></i>${ok ? (en ? 'Tested' : 'Getestet') : (en ? 'Supported' : 'Unterstützt')}</span>`;
  const table = (heads, rows) => `<div class="tbl integ-t"><table><thead><tr>${heads.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  function note(id, sys, n, en) {
    if (n === 'mHud') return en ? 'Every player picks HUD 1 or HUD 2' : 'Jeder Spieler wählt HUD 1 oder HUD 2';
    if (id === 'core') return en ? 'Pick in /schlabber, Global systems' : 'In /schlabber unter Globale Systeme';
    const k = (KEY[id] || {})[sys];
    if (!k) return en ? 'Detected automatically' : 'Wird automatisch erkannt';
    const v = n in VAL ? VAL[n] : name(n);
    return `<code>Config.${k} = '${esc(v)}'</code>`;
  }

  function integ(id, lang) {
    if (id === 'bridge') return integBridge(lang === 'en');
    const x = X[id], en = lang === 'en';
    let o = `<div class="integ-key"><div><b>${status(true, en)}</b><p>${en ? 'Running on our test server, verified without code changes' : 'Läuft auf unserem Testserver, geprüft und ohne Anpassung'}</p></div><div><b>${status(false, en)}</b><p>${en ? 'Supported by the bridge, but not tested by us' : 'Wird über die Bridge unterstützt, aber nicht bei uns getestet'}</p></div></div>\n\n`;
    o += `## ${en ? 'Requirements' : 'Voraussetzungen'}\n\n`;
    if (x.standalone) {
      o += (en ? 'None. The script runs on its own, without a framework and without a database.' : 'Keine. Das Script läuft für sich, ohne Framework und ohne Datenbank.') + '\n\n';
    } else {
      const rows = x.req.map(k => [`<code>${R[k][0]}</code>`, status(TESTED.includes(R[k][0]), en), esc(en ? R[k][2] : R[k][1])]);
      if (x.art) rows.push([`<code>Server Build ${x.art}+</code>`, status(true, en), en ? 'FXServer artifact' : 'FXServer Artifact']);
      o += table(['Script', 'Status', en ? 'Notes' : 'Hinweis'], rows) + '\n\n';
    }
    if (x.sys.length) o += (en ? 'The script finds these on its own with `auto`. If several are running, set yours as shown in the notes.'
                               : 'Mit `auto` erkennt das Script sie von selbst. Laufen mehrere, stellst du deins so ein, wie es im Hinweis steht.') + '\n\n';
    x.sys.forEach(k => {
      const c = S[k];
      o += `## ${en ? c[1] : c[0]}\n\n`;
      o += table(['Script', 'Status', en ? 'Notes' : 'Hinweis'], c[2].map(n => [`<code>${esc(name(n, en))}</code>`, status(TESTED.includes(name(n)) && name(n) !== 'ox_lib', en), note(id, k, n, en)])) + '\n\n';
    });
    if (x.extra) {
      o += `## ${en ? 'Also' : 'Außerdem'}\n\n`;
      o += table(['Script', 'Status', en ? 'Notes' : 'Hinweis'], x.extra.map(e => [`<code>${e[0]}</code>`, status(TESTED.includes(e[0]), en), esc(en ? e[2] : e[1])])) + '\n\n';
    }
    if (x.noteDe) o += '!> ' + (en ? x.noteEn : x.noteDe) + '\n\n';
    o += '!> ' + (en ? 'Your system is missing? Open a ticket in our Discord. We often add a bridge within a few days.'
            : 'Dein System fehlt? Mach ein Ticket in unserem Discord auf. Oft bauen wir die Anbindung in ein paar Tagen ein.');
    return o;
  }

  // Fehlerbehebung: [Problem, Lösung] je Sprache
  const COMMON = {
    de: [
      ['Script stoppt direkt nach dem Start', 'Die kostenlose [schlabber_bridge](#/bridge/installation) fehlt, startet zu spät oder ein Ordner wurde umbenannt. Trag \`ensure schlabber_bridge\` in der \`server.cfg\` **vor** allen Schlabber Scripts ein und lass die Ordnernamen so, wie sie geliefert werden.'],
      ['Script startet nicht, in der Konsole steht etwas von Escrow oder „You lack the required entitlement“', 'Das Script gehört nicht zum Lizenzschlüssel deines Servers. Prüfe im [Cfx Portal](https://portal.cfx.re), ob das Script auf dem Account liegt, zu dem der `sv_licenseKey` gehört. Danach den Server komplett neu starten. Mehr dazu unter [Script startet nicht](#/start/escrow).'],
      ['„Failed to verify protected resource“', 'Beim Hochladen fehlt die versteckte Datei `.fxap`. Lade den Ordner noch einmal komplett hoch, am besten als ZIP und erst auf dem Server entpacken.'],
      ['„Could not find dependency …“ beim Start', 'Eine Voraussetzung fehlt oder startet später. Trag in der `server.cfg` alle Voraussetzungen von oben **vor** dem Script ein.'],
    ],
    en: [
      ['Script stops right after starting', 'The free [schlabber_bridge](#/bridge/installation) is missing, starts too late or a folder was renamed. Add \`ensure schlabber_bridge\` to your \`server.cfg\` **before** every Schlabber script and keep the folder names as delivered.'],
      ['Script does not start, the console mentions escrow or “You lack the required entitlement”', 'The script does not belong to your server key. Check in the [Cfx Portal](https://portal.cfx.re) that the script sits on the account that owns your `sv_licenseKey`. Then restart the whole server. More under [Script does not start](#/start/escrow).'],
      ['“Failed to verify protected resource”', 'The hidden `.fxap` file is missing after the upload. Upload the whole folder again, best as a ZIP that you unpack on the server.'],
      ['“Could not find dependency …” on start', 'A requirement is missing or starts later. Put every requirement from above **before** the script in your `server.cfg`.'],
    ]
  };
  const ONESYNC = {
    de: ['„OneSync is required“ oder das Script lädt nur halb', 'OneSync ist aus. In txAdmin unter Einstellungen, FXServer, OneSync auf **On** stellen, oder `set onesync on` in die Startzeile.'],
    en: ['“OneSync is required” or the script only half loads', 'OneSync is off. Turn it **On** in txAdmin under Settings, FXServer, OneSync, or add `set onesync on` to your start line.']
  };
  const ART = b => ({
    de: [`„Server build ${b} or higher required“`, `Dein Artifact ist zu alt. Lade ein neues FXServer Artifact (mindestens ${b}) und ersetze den Ordner. Deine \`server-data\` bleibt wie sie ist.`],
    en: [`“Server build ${b} or higher required”`, `Your artifact is too old. Download a newer FXServer artifact (at least ${b}) and replace the folder. Your \`server-data\` stays as it is.`]
  });
  const PERM = cmd => ({
    de: [`\`${cmd}\` macht nichts oder sagt „Keine Rechte“`, `Das geht nur als Admin. Gib dir das Recht in der \`server.cfg\`, zum Beispiel \`add_ace group.admin command.schlabber allow\` und \`add_principal identifier.license:DEINE_LIZENZ group.admin\`. Danach neu verbinden. Siehe [Rechte für Admins](#/start/rechte).`],
    en: [`\`${cmd}\` does nothing or says “No permission”`, `This only works for admins. Give yourself the permission in \`server.cfg\`, for example \`add_ace group.admin command.schlabber allow\` and \`add_principal identifier.license:YOUR_LICENSE group.admin\`. Then reconnect. See [Permissions for admins](#/start/rechte).`]
  });
  const NOTIFY = {
    de: ['Meldungen erscheinen nicht oder im falschen Stil', 'Das falsche Meldungssystem ist gewählt. Stell es in der Config bei `Notify` fest ein oder wähle es in Schlabber_Core unter Globale Systeme.'],
    en: ['Notifications do not show or look wrong', 'The wrong notification system is picked. Set it in the config under `Notify` or choose it in Schlabber_Core under Global systems.']
  };
  const TARGET = {
    de: ['Kein Auge oder keine Interaktion an Objekten und NPCs', 'ox_target startet nach dem Script oder fehlt. `ensure ox_target` vor das Script setzen. Ohne Target geht es über Tasten. Dafür `Target` in der Config auf `off` stellen (bei Dealer und Rucksäcken `Interact` auf `key`).'],
    en: ['No eye or no interaction on objects and NPCs', 'ox_target starts after the script or is missing. Put `ensure ox_target` before the script. Without target it works with keys. Set `Target` to `off` in the config (for dealer and backpacks set `Interact` to `key`).']
  };
  const HOOK = {
    de: ['Discord Logs kommen nicht an', 'Prüfe, ob die Webhook Adresse in der `config_server.lua` steht (nicht in der `config.lua`) und ob die Meldungsart im Panel an ist. Im Panel gibt es einen Test Knopf. Kommt dort nichts, wurde der Webhook in Discord gelöscht.'],
    en: ['Discord logs do not arrive', 'Check that the webhook address is in `config_server.lua` (not `config.lua`) and that the message type is turned on in the panel. The panel has a test button. If nothing arrives there, the webhook was deleted in Discord.']
  };
  const UI = {
    de: ['Menü bleibt leer, schwarz oder alt nach einem Update', 'Im FiveM Client den Cache leeren (`%localappdata%\\FiveM\\FiveM.app\\data\\cache`, Ordner `priv` behalten) und neu verbinden. Auf dem Server den Ordner `cache` löschen und neu starten.'],
    en: ['Menu stays empty, black or old after an update', 'Clear the FiveM client cache (`%localappdata%\\FiveM\\FiveM.app\\data\\cache`, keep the `priv` folder) and reconnect. On the server delete the `cache` folder and restart.']
  };
  const ITEMS = name => ({
    de: ['Items fehlen oder heißen „undefined“', `Die Items aus der Installation fehlen in \`ox_inventory/data/items.lua\`. Dort eintragen, die Bilder nach \`ox_inventory/web/images\` kopieren und ox_inventory neu starten. Siehe [Installation](#/${name}/installation).`],
    en: ['Items are missing or show “undefined”', `The items from the installation are missing in \`ox_inventory/data/items.lua\`. Add them there, copy the images to \`ox_inventory/web/images\` and restart ox_inventory. See [Installation](#/${name}/installation).`]
  });
  const SQL = {
    de: ['Fehler mit „Table … doesn\'t exist“', 'Das Script legt seine Tabellen beim ersten Start selbst an. Prüfe, ob oxmysql verbunden ist (`mysql_connection_string`) und der Datenbank Nutzer Tabellen anlegen darf. Danach das Script neu starten.'],
    en: ['Errors with “Table … doesn\'t exist”', 'The script creates its tables on the first start. Check that oxmysql is connected (`mysql_connection_string`) and that the database user may create tables. Then restart the script.']
  };

  const T = {
    bridge: [
      { de: ['Alle Schlabber Scripts stoppen direkt nach dem Start', 'Die Bridge läuft nicht oder startet zu spät. \`ensure schlabber_bridge\` in der \`server.cfg\` nach dem Framework und vor allen Schlabber Scripts eintragen.'],
        en: ['Every Schlabber script stops right after starting', 'The bridge is not running or starts too late. Put \`ensure schlabber_bridge\` into \`server.cfg\` after your framework and before every Schlabber script.'] },
      { de: ['In der Konsole steht „framework: none“', 'Dein Framework startet nach der Bridge oder heißt anders. es_extended, qb-core oder qbx_core muss **vor** der Bridge stehen. Hat dein Framework einen anderen Ordnernamen, stell \`BridgeConfig.Framework\` fest ein.'],
        en: ['The console says “framework: none”', 'Your framework starts after the bridge or has another name. es_extended, qb-core or qbx_core has to come **before** the bridge. If your framework folder has another name, set \`BridgeConfig.Framework\` by hand.'] },
      { de: ['„Couldn\'t find resource schlabber_bridge“', 'Der Ordner heißt anders oder liegt eine Ebene zu tief. Die \`fxmanifest.lua\` muss direkt in \`schlabber_bridge\` liegen.'],
        en: ['“Couldn\'t find resource schlabber_bridge”', 'The folder has another name or sits one level too deep. The \`fxmanifest.lua\` has to be directly inside \`schlabber_bridge\`.'] },
      { de: ['Ein Script nimmt das falsche Inventar oder die falsche Bank', 'Laufen mehrere Systeme gleichzeitig, nimmt \`auto\` das erste. Stell dein System in der \`config.lua\` der Bridge fest ein, siehe [Integrationen](#/bridge/integrationen).'],
        en: ['A script uses the wrong inventory or bank', 'If several systems run at the same time, \`auto\` takes the first one. Set yours by hand in the bridge \`config.lua\`, see [Integrations](#/bridge/integrationen).'] },
      { de: ['Nach einem Update der Bridge spinnen die Scripts', 'Einmal den ganzen Server neu starten. Ein \`restart schlabber_bridge\` allein reicht nicht, die Scripts haben die alte Fassung noch geladen.'],
        en: ['Scripts act up after a bridge update', 'Restart the whole server once. A \`restart schlabber_bridge\` alone is not enough, the scripts still hold the old version.'] }],
    core: [ART(5181), PERM('/schlabber'), HOOK, UI,
      { de: ['Ein Script taucht im Panel nicht auf', 'Das Script muss **nach** schlabber_core starten. Steht es davor, einmal das Script neu starten oder die Reihenfolge in der `server.cfg` tauschen.'],
        en: ['A script does not show in the panel', 'The script has to start **after** schlabber_core. If it starts before, restart the script once or swap the order in `server.cfg`.'] }],
    atm: [ONESYNC, ART(5181), NOTIFY, TARGET, HOOK,
      { de: ['Polizei bekommt keine Meldung', 'Den richtigen Dispatch in der Config bei `Dispatch` wählen und die Jobs in `PoliceJobs` prüfen. Es müssen genug Polizisten im Dienst sein, wenn `MinPolice` gesetzt ist.'],
        en: ['Police get no alert', 'Pick the right dispatch under `Dispatch` in the config and check the jobs in `PoliceJobs`. Enough officers must be on duty if `MinPolice` is set.'] },
      { de: ['Raub startet nicht, es passiert nichts am Automaten', 'Meist fehlt das Werkzeug (Brecheisen oder Seil) im Inventar oder der Automat hat noch Abklingzeit. Das Minispiel braucht ein laufendes Minispiel Script, sonst nimmt das Script das eigene.'],
        en: ['Robbery does not start, nothing happens at the ATM', 'Usually the tool (crowbar or rope) is missing in the inventory or the ATM is still on cooldown. The minigame needs a running minigame script, otherwise the built in one is used.'] },
      { de: ['Bank lässt sich während des Raubs trotzdem nutzen', '`BankLock` muss auf das Banking Script zeigen, das du nutzt (Standard `esx_banking`).'],
        en: ['Bank can still be used during the robbery', '`BankLock` has to point to the banking script you use (default `esx_banking`).'] }],
    autohaus: [SQL, NOTIFY, HOOK, UI,
      { de: ['Gekauftes Auto ist nicht in der Garage', 'Das falsche Garagensystem ist gewählt. `GarageSystem` in der Config setzen oder in Schlabber_Core unter Globale Systeme.'],
        en: ['Bought car is not in the garage', 'The wrong garage system is picked. Set `GarageSystem` in the config or in Schlabber_Core under Global systems.'] },
      { de: ['Nach dem Kauf keine Schlüssel', '`KeySystem` auf dein Schlüssel Script stellen (zum Beispiel Renewed-Vehiclekeys).'],
        en: ['No keys after buying', 'Set `KeySystem` to your key script (for example Renewed-Vehiclekeys).'] },
      { de: ['Geld landet nicht in der Firmenkasse', 'esx_society und esx_addonaccount müssen **vor** dem Autohaus starten und der Job braucht einen Eintrag in `addon_account` (`society_JOBNAME`).'],
        en: ['Money does not reach the society account', 'esx_society and esx_addonaccount must start **before** the dealership and the job needs an entry in `addon_account` (`society_JOBNAME`).'] },
      { de: ['Fahrzeugfotos fehlen im Katalog', 'Im Admin Menü unter Fahrzeuge das Fotostudio öffnen und fehlende Fotos machen lassen.'],
        en: ['Vehicle photos are missing in the catalogue', 'Open the photo studio in the admin menu under vehicles and let it take the missing photos.'] }],
    casino: [SQL, NOTIFY, TARGET, UI,
      { de: ['Chips lassen sich nicht kaufen oder auszahlen', 'Prüfe `Config.ChipPayFrom` und `Config.ChipPayoutTo` (Bar oder Bank) und ob `InventorySystem` auf dein Inventar zeigt.'],
        en: ['Chips cannot be bought or cashed out', 'Check `Config.ChipPayFrom` and `Config.ChipPayoutTo` (cash or bank) and that `InventorySystem` points to your inventory.'] },
      { de: ['Spieltische fehlen im Casino', 'Das Diamond Casino Interieur muss geladen sein. Lass `Config.LoadInterior` an, außer eine Map oder bob74_ipl lädt es schon. Mit einer eigenen Map die Positionen im Admin Menü neu setzen.'],
        en: ['Game tables are missing in the casino', 'The Diamond Casino interior has to be loaded. Keep `Config.LoadInterior` on unless a map or bob74_ipl already loads it. With a custom map set the positions again in the admin menu.'] }],
    hud: [ONESYNC, UI,
      { de: ['Zwei HUDs gleichzeitig zu sehen', 'Läuft mHud, wählt jeder Spieler in `/hudsettings` zwischen HUD 1 und HUD 2. Andere HUDs (zum Beispiel esx_hud) stoppen.'],
        en: ['Two HUDs at once', 'If mHud runs, every player picks HUD 1 or HUD 2 in `/hudsettings`. Stop other HUDs (for example esx_hud).'] },
      { de: ['Sprachanzeige bewegt sich nicht', 'Das HUD erkennt pma-voice, SaltyChat und YaCA. Das Voice Script muss vor dem HUD starten.'],
        en: ['Voice indicator does not move', 'The HUD detects pma-voice, SaltyChat and YaCA. The voice script has to start before the HUD.'] },
      { de: ['Tankanzeige steht immer auf voll', '`Config.Fuel` auf dein Tank Script stellen oder auf `auto` lassen und das Tank Script vor dem HUD starten.'],
        en: ['Fuel gauge always shows full', 'Set `Config.Fuel` to your fuel script or leave it on `auto` and start the fuel script before the HUD.'] }],
    backpack: [ONESYNC, ART(6116), ITEMS('backpack'), NOTIFY, HOOK,
      { de: ['Rucksack lässt sich nicht öffnen oder Inhalt ist weg', 'Die Datei `schlabber_split.js` aus `install/ox_inventory` wurde nicht eingebaut. Siehe [Installation](#/backpack/installation), danach ox_inventory neu starten.'],
        en: ['Backpack does not open or contents are gone', 'The file `schlabber_split.js` from `install/ox_inventory` was not added. See [Installation](#/backpack/installation), then restart ox_inventory.'] },
      { de: ['Rucksack ist nicht am Rücken zu sehen', 'Die Modelle fehlen oder streamen nicht. Prüfe, ob der Ordner `stream` vollständig hochgeladen ist.'],
        en: ['Backpack is not visible on the back', 'The models are missing or not streaming. Check that the `stream` folder was uploaded completely.'] }],
    gps: [PERM('/gpsadmin'),
      { de: ['Keine Linie zu sehen', 'Die Linie gibt es nur im Auto mit gesetztem Wegpunkt und erst ab etwas Tempo. Im Stand blendet sie aus. Prüfe auch, ob der Spieler sie im HUD abgeschaltet hat.'],
        en: ['No line visible', 'The line only shows in a car with a waypoint set and once you move. It hides when you stand still. Also check that the player did not turn it off in the HUD.'] },
      { de: ['Linie liegt im Asphalt oder neben der Spur', 'In `/gpsadmin` `Höhe über der Straße` erhöhen oder `Seitlich verschieben` anpassen. Siehe [Einstellen](#/gps/einstellen).'],
        en: ['Line sinks into the road or sits beside the lane', 'In `/gpsadmin` raise `Height above road` or adjust `Shift sideways`. See [Setup](#/gps/einstellen).'] }, UI],
    minigames: [
      { de: ['`exports.schlabber_minigames` gibt es nicht', 'schlabber_minigames muss **vor** deinem Script starten. Der Name des Ordners darf nicht geändert werden.'],
        en: ['`exports.schlabber_minigames` does not exist', 'schlabber_minigames has to start **before** your script. Do not rename the folder.'] },
      { de: ['Minispiel öffnet sich, reagiert aber nicht auf Tasten', 'Ein anderes Menü hält noch den Fokus. Schließe offene Menüs vor dem Aufruf oder ruf das Spiel erst nach `SetNuiFocus(false, false)` auf.'],
        en: ['Minigame opens but ignores keys', 'Another menu still holds the focus. Close open menus first or start the game after `SetNuiFocus(false, false)`.'] }, UI],
    admin: [SQL, HOOK, UI,
      { de: ['`/aduty` macht nichts', 'Du hast noch keinen Rang. Trag deine Lizenz in der `config_server.lua` bei `Config.Owners` ein und starte das Script neu. Danach vergibst du Ränge im Spiel unter Team.'],
        en: ['`/aduty` does nothing', 'You have no rank yet. Put your license into `Config.Owners` in `config_server.lua` and restart the script. Then give ranks in game under Team.'] },
      { de: ['Script Rechte (ACE) oder Resourcen Neustart gehen nicht', 'Die `add_ace resource.schlabber_admin ...` Zeilen aus der [Installation](#/admin/installation) fehlen in der `server.cfg`.'],
        en: ['Script permissions (ACE) or resource restarts do not work', 'The `add_ace resource.schlabber_admin ...` lines from the [installation](#/admin/installation) are missing in `server.cfg`.'] },
      { de: ['Server startet nach „Server neu starten“ nicht wieder', 'Der Neustart beendet den Server, txAdmin startet ihn danach neu. Ohne txAdmin musst du ihn selbst starten. Außerdem braucht es `add_ace resource.schlabber_admin command.quit allow`.'],
        en: ['Server does not come back after “Restart server”', 'The restart stops the server, txAdmin starts it again. Without txAdmin you have to start it yourself. It also needs `add_ace resource.schlabber_admin command.quit allow`.'] },
      { de: ['Fremde Scripts sehen dich nicht als Admin', 'Viele Scripts prüfen nur die ESX Gruppe. Setz beim Rang den Haken „ESX Gruppe admin“ oder vergib das Script Recht (ACE) beim Rang.'],
        en: ['Other scripts do not see you as admin', 'Many scripts only check the ESX group. Tick “ESX group admin” on the rank or give the script permission (ACE) to the rank.'] },
      { de: ['Fahrzeugbilder fehlen', 'Unter Fahrzeuge auf „Fehlende Fotos machen“ klicken. Das Menü fotografiert dann nur die Autos ohne Bild.'],
        en: ['Vehicle pictures are missing', 'Click “Take missing photos” under Vehicles. The menu only photographs cars without a picture.'] },
      { de: ['Anticheat bannt Admins bei Noclip oder Unsichtbar', 'Gib dem Rang die Ausnahme Rechte deines Anticheats als Script Recht (ACE) und stell sie auf „nur im Dienst“.'],
        en: ['Anticheat bans admins for noclip or invisible', 'Give the rank your anticheat exception permissions as script permission (ACE) and set them to “on duty only”.'] }],
    dealer: [ONESYNC, ART(6116), ITEMS('dealer'), NOTIFY, TARGET, HOOK,
      { de: ['Dealer ist nicht zu finden', 'Das ist Absicht: Er steht nie auf der Karte und zieht alle `Config.MoveEvery` Minuten um. Admins sehen alle Plätze in `/dealeradmin` und können sich hinteleportieren.'],
        en: ['Dealer cannot be found', 'That is on purpose: he never shows on the map and moves every `Config.MoveEvery` minutes. Admins see every spot in `/dealeradmin` and can teleport there.'] },
      PERM('/dealeradmin')],
    sit: [SQL, NOTIFY, UI, PERM('/sitzadmin'),
      { de: ['Hinweis „E zum Hinsetzen“ fehlt', 'Stell \`Config.Hints\` fest auf dein System, zum Beispiel \`esx\` oder \`ox_lib\`. Bei \`auto\` nimmt das Script, was es findet. Eigene Hinweise kommen in die \`custom/client.lua\`.'],
        en: ['Hint “E to sit” does not show', 'Set \`Config.Hints\` to your system, for example \`esx\` or \`ox_lib\`. With \`auto\` the script takes what it finds. Your own hints go into \`custom/client.lua\`.'] },
      { de: ['Ein Stuhl oder Sitz in einem Gebäude geht nicht', 'Mit \`/sitzadmin\` das Objekt anklicken und eine Kategorie geben. Trifft der Klick kein Objekt, ist der Sitz Teil des MLOs. Dann einen festen Platz auf die Fläche legen.'],
        en: ['A chair or a seat inside a building does not work', 'Click the object with \`/sitzadmin\` and give it a category. If the click hits no object, the seat is part of the MLO. Then place a fixed seat on the surface.'] },
      { de: ['Man sitzt zu hoch, zu tief oder neben dem Stuhl', 'Im Editor beim Modell die Höhe anpassen und mit Probesitzen prüfen. Bei einzelnen Haltungen geht das im Reiter Haltungen.'],
        en: ['You sit too high, too low or beside the chair', 'Adjust the height for that model in the editor and check it with test sit. For single postures use the postures tab.'] },
      { de: ['Möbel rutschen oder kippen beim Hinsetzen', 'Das Modell im Editor festhalten, oder \`Config.FreezeAll = true\` für alle.'],
        en: ['Furniture slides or tips over when sitting', 'Freeze the model in the editor, or set \`Config.FreezeAll = true\` for all of them.'] }]
  };

  function trouble(id, lang) {
    const list = (T[id] || []).slice();
    const x = X[id];
    const common = id === 'bridge' ? [] : x && !x.standalone ? COMMON[lang] : COMMON[lang].slice(0, 3);
    const rows = common.concat(list.map(e => e[lang]));
    let o = (lang === 'en' ? 'The most common problems and how to fix them. Always look at the server console first, the first red line usually says what is wrong.'
                          : 'Die häufigsten Probleme und wie du sie löst. Schau immer zuerst in die Serverkonsole, die erste rote Zeile sagt meist schon, was fehlt.') + '\n\n';
    rows.forEach(r => { o += `### ${r[0]}\n\n${r[1]}\n\n`; });
    o += lang === 'en' ? '!> Still stuck? Open a ticket in our Discord and send the red lines from the console.'
                       : '!> Kommst du nicht weiter? Mach ein Ticket in unserem Discord auf und schick die roten Zeilen aus der Konsole mit.';
    return o;
  }

  D.groups.forEach(g => {
    if (!X[g.id]) return;
    const at = g.pages.findIndex(p => p.id === 'changelog');
    const pages = [
      { id: 'integrationen', title: 'Integrationen', titleEn: 'Integrations', md: integ(g.id, 'de'), en: integ(g.id, 'en') },
      { id: 'fehlerbehebung', title: 'Fehlerbehebung', titleEn: 'Troubleshooting', md: trouble(g.id, 'de'), en: trouble(g.id, 'en') }
    ];
    g.pages.splice(at < 0 ? g.pages.length : at, 0, ...pages);
  });
})();
