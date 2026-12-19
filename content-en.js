// English pages. Same ids as content.js, merged on load.
(function () {
  const D = window.DOCS;
  const ESC = '!> When uploading to your server, upload **every file**, including the hidden `.fxap`. Without it the script will not start.';
  const logs = (path, extra) => `## Discord logs

1. In Discord, open the channel settings, **Integrations**, create a webhook and copy its URL.
2. Put the URL into \`config_server.lua\` as \`Config.DiscordWebhook\` and restart the script. Or in game: \`/schlabber\`, ${path}, Discord logs. A test message arrives right away.

!!> Never put the URL into \`config.lua\`. Players receive that file too. The panel hides the URL once saved.

${extra || ''}
Pick what gets reported in the panel, or list it in \`Config.DiscordLogEvents\`. Custom messages go into \`bridge/logevents.lua\`, which explains how.`;

  D.home.en = `<div class="crumb">Schlabber.Dev Docs</div>

<h1>Guides for every <mark>script</mark>.</h1>

<p class="lead">From installation to the latest update. Pick your script or start with the basics. Stuck somewhere? Just open a ticket in our Discord.</p>

## Common questions

[[cards]]
Purchase and download || Where to find your script after buying. || #/start/download || Start
Script does not start || Escrow errors, missing .fxap and the wrong key. || #/start/escrow || Help
Admin permissions || Who may open /schlabber and the admin menus. || #/start/rechte || Setup
Discord logs || Add a webhook and choose what gets reported. || #/start/logs || Setup
[[/cards]]

## Scripts

[[cards]]
schlabber_bridge || The base for every script. Free and required. || #/bridge/installation || Free
Schlabber_Core || One in game panel for all our scripts. Free. || #/core/installation || Free
ATM Robbery || Pry it open or rip it out of the wall with a rope and a car. || #/atm/installation || Heist
Dealership || NPC dealership and player run dealerships in one script. || #/autohaus/installation || Vehicles
Casino || Slots, roulette, blackjack and the lucky wheel. || #/casino/installation || Job
HUD || Every player builds their own HUD. || #/hud/installation || Utility
Backpacks || Wear, drop and search together. || #/backpack/installation || Utility
GPS Line || The route sits right on your lane. || #/gps/installation || Utility
Minigames || 70 minigames with one line of code. || #/minigames/installation || Utility
Dealer || Dealers who keep moving around. || #/dealer/installation || Crime
Schlabber Sit || Sit and lie on almost anything. Free. || #/sit/installation || Free
[[/cards]]

## Support

Every customer gets support through a ticket in our [Discord](https://discord.gg/RxB3f6Wr5X). Tell us the script, the version and what the server console says. A screenshot often saves half the time.`;

  const EN = {
    start: { title: 'Getting Started', section: 'Basics', pages: {
      willkommen: { title: 'Welcome', h1: 'Glad you are ==here==.', lead: 'Everything that works the same in all our scripts. Read it once and every script goes much faster.', md: `## How our scripts are built

• **ESX Legacy** is the base. QBCore and Qbox will follow.
• **Everything adjustable in game.** Every script has its own admin menu. With the free [Schlabber_Core](#/core/installation) you can also do it all in one place with \`/schlabber\`.
• **Open settings.** \`config.lua\`, language files, the connectors in \`bridge/\` and the shared [schlabber_bridge](#/bridge/installation) stay open. The rest is protected by Cfx Asset Escrow.
• **German and English** included. More languages: copy a file in \`locales/\` and translate it.
• **Discord logs**, every message type on or off.
• **Tables are created automatically.** No SQL file to import.

## Order in server.cfg

The free [schlabber_bridge](#/bridge/installation) starts first, no Schlabber script runs without it. Schlabber_Core starts next, before all other Schlabber scripts, the minigames before the scripts that use them. After that the order does not matter.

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

## Next steps

1. [Download the script](#/start/download)
2. Put the folder into \`resources\` and add it to \`server.cfg\`
3. [Grant permissions](#/start/rechte)
4. Set it up in game` },
      download: { title: 'Purchase and download', lead: 'After buying, your script lands in your Cfx account automatically.', md: `## Download

1. Log in at [portal.cfx.re](https://portal.cfx.re) with the Cfx account you bought with.
2. Go to **Assets**, then **Granted Assets**.
3. Click **Download** next to the script and unzip it.
4. Put the folder (for example \`schlabber_atmraub\`) into your \`resources\`.

!> The script only runs on servers whose license key belongs to **the same Cfx account** you bought with.

## Updates

New versions show up in the same entry under Granted Assets, and we announce them in [#changelog](https://discord.gg/RxB3f6Wr5X). Back up your \`config.lua\` first. Everything you changed in game is stored in the database and stays.

## Free scripts

Schlabber_Core and the other free releases work the same way: add them to the basket for 0 €, check out, done.

## Discord role

Link your Discord at checkout and you automatically get the customer role and access to your script's customer channel.` },
      escrow: { title: 'Script does not start', lead: 'It is almost always one of three things. Go through them in order.', md: `## 1. The .fxap is missing

Every protected script has a hidden \`.fxap\` file. Many FTP clients and Windows Explorer hide it and skip it on upload.

• Show hidden files in your FTP client and upload the whole folder again.
• The console usually says **Failed to verify protected resource**.

## 2. Wrong Cfx account

The license key in \`server.cfg\` (\`sv_licenseKey\`) must belong to the Cfx account you bought with. A key from another account does not work, not even your second account.

## 3. Server build too old

Escrow needs a reasonably recent server. Get the latest artifacts from [runtime.fivem.net](https://runtime.fivem.net/artifacts/fivem/) and restart.

## Still stuck?

Open a ticket in our [Discord](https://discord.gg/RxB3f6Wr5X) and send us the red lines from the server console.` },
      rechte: { title: 'Admin permissions', lead: 'Admin menus only open for people with the right ace. Add it once to server.cfg.', md: `## Schlabber_Core

\`\`\`cfg
add_ace group.admin command.schlabber allow
\`\`\`

Groups that already have \`command allow\` need nothing. For a single player:

\`\`\`cfg
add_ace identifier.license:abc123 command.schlabber allow
\`\`\`

## Script admin menus

Every script has its own menu that works without Schlabber_Core. The required ace is \`Config.AdminAce\` in its \`config.lua\`.

| Script | Command |
| --- | --- |
| Dealership | \`/autohausadmin\` (ESX group admin or owner, or ace \`schlabber.autohaus\`) |
| Casino | \`/casinoadmin\` |
| Dealer | \`/dealeradmin\` |
| GPS Line | \`/gpsadmin\` |
| Schlabber Sit | \`/sitzadmin\` |
| All | \`/schlabber\` with Schlabber_Core |

!> If a bad value breaks a script, reset it to \`config.lua\` from the server console: \`schlabber_reset schlabber_atmraub\`` },
      'globale-systeme': { title: 'Global systems', lead: 'Pick inventory, bank, dispatch and more once in Schlabber_Core, and every script follows.', md: `## How it works

At the top of the \`/schlabber\` panel you choose inventory, bank, invoices, dispatch, police, EMS, garage, keys, notifications, target and minigames. Every script whose own setting is **Automatic** uses that choice, and the panel lists which scripts do.

<p class="shot"><img src="img/core/en/globale-systeme.jpg?v=9" alt="Global systems in the panel" loading="lazy"></p>

<p class="shot"><img src="img/core/en/erkennung.jpg?v=9" alt="The panel shows what is installed" loading="lazy"></p>

Without Schlabber_Core every script detects what runs on your server. You can also set it in the script's \`config.lua\`.

## Supported

| Area | Systems |
| --- | --- |
| Inventory | ox_inventory, Quasar, CodeM, Core, Origen, TGIANN, ESX |
| Bank for company accounts | Renewed Banking, okokBanking, Quasar, Wasabi, TGG, FD, Kartik, TGIANN, CodeM, ESX |
| Invoices | CodeM mBilling, okokBilling, jaksam Billing UI, CodeStudio, esx_billing or built in |
| Dispatch | Codesign, Project Sloth, Quasar, rcore, Core, TK, Origen Police, linden_outlawalert, LB Tablet, Emergency Dispatch or built in |
| Notifications | schlabber_hud, ESX, ox_lib, okokNotify, mythic_notify, pNotify, \`t-notify\`, wasabi_notify, lation_ui, brutal_notify, r_notify |
| Target | ox_target, \`qb-target\` or keys |

!!> Switching banks does not move balances. Every job needs an account in the new bank.

## Your own system

Not listed? Set it to \`custom\` and fill in the function in the script's \`custom/client.lua\` or \`custom/server.lua\`.` },
      logs: { title: 'Discord logs', lead: 'Every script can report to your Discord. Each message type on or off.', md: `## Create a webhook

1. In Discord, open the channel settings, **Integrations**, **Webhooks**, **New Webhook**.
2. **Copy Webhook URL**.

## Add it

• **In game:** \`/schlabber\`, pick the script, Discord logs. A test message arrives after saving.
• **In the file:** \`config_server.lua\` of the script, \`Config.DiscordWebhook = '...'\`, then restart the script.

!!> The URL never goes into \`config.lua\`. Players receive that file, and anyone with the URL can post in your channel.

## What gets reported

Tick what you want to see in the panel. Many scripts also have an **Optional** section with rare events like suspicious actions or a daily report. Job, money, position and Discord ID can be added to every message.

Discord only accepts about 30 messages per minute, so our scripts bundle bursts.` },
      support: { title: 'Support and FAQ', md: `## Support

Open a ticket in our [Discord](https://discord.gg/RxB3f6Wr5X). Please include:

• which script and version (see \`fxmanifest.lua\`)
• what the server console and F8 say
• a screenshot or short video

## FAQ

### Do I need Schlabber_Core?

No. Every script runs on its own and has its own admin menu. Schlabber_Core is a free extra to set everything up in one place.

### Does it work with QBCore or Qbox?

ESX Legacy is the base right now. QBCore and Qbox will follow. GPS Line and Minigames need no framework at all.

### Can I edit the code?

\`config.lua\`, language files and everything in \`bridge/\` and \`custom/\` are open. Missing a setting? Tell us, we often add it.

### I have an idea for a script

Post it in [#suggestions](https://discord.gg/RxB3f6Wr5X). We read everything.` }
    } },

    core: { title: 'Schlabber_Core', pages: {
      installation: { title: 'Installation', lead: 'One in game panel for all Schlabber.Dev scripts. Free.', md: `## Requirements

• [schlabber_bridge](#/bridge/installation), free and required
• \`es_extended\` (ESX Legacy)
• \`oxmysql\`

## Setup

1. Put the folder \`schlabber_core\` into \`resources\`.
2. Add it to \`server.cfg\` **before** the other Schlabber scripts:

\`\`\`cfg
ensure schlabber_bridge
ensure schlabber_core
\`\`\`

3. Grant access, also in \`server.cfg\`:

\`\`\`cfg
add_ace group.admin command.schlabber allow
\`\`\`

4. Start the server and type \`/schlabber\` in game.

Without the ace the command is blocked and does not show up in chat. The table \`schlabber_core_config\` is created automatically.

${ESC}` },
      panel: { title: 'The panel', md: `## Layout

<p class="shot"><img src="img/core/en/autohaus.jpg?v=9" alt="The Schlabber_Core panel with the dealership settings" loading="lazy"></p>

On the left you see every Schlabber script running on your server, on the right its settings grouped by topic, each with a short explanation.

• Most changes apply **instantly**.
• If a script needs a restart, the panel shows a button for it.
• Item fields open a searchable list with images from your inventory.

<p class="shot"><img src="img/core/en/hud.jpg?v=9" alt="Pick with one click in the panel" loading="lazy"></p>

## Priority

Values saved in the panel override \`config.lua\`. Without Schlabber_Core every script uses its \`config.lua\` again.

## Reset

If a value breaks a script, reset it from the server console:

\`\`\`cfg
schlabber_reset schlabber_atmraub
\`\`\`

## Different command

Change \`Config.Command\` in \`config.lua\`. The ace follows the name, so \`scripts\` needs \`command.scripts\`.

## Global systems

See [Global systems](#/start/globale-systeme).` },
      logs: { title: 'Discord logs', md: `Under **Admin panel** enter a webhook and pick what gets reported, for example who changed which setting, with the old and new value.

You can also put the URL into \`config_server.lua\`, never into \`config.lua\`. More: [Discord logs](#/start/logs).` },
      changelog: { title: 'Changelog', md: `## <span class="ver">1.6.0</span> Fuel script

• New under global systems: the fuel script. Scripts that hand out vehicles fill the tank through it. Supports \`x-fuel\`, \`LegacyFuel\`, \`ox_fuel\`, \`cdn-fuel\`, \`ps-fuel\`, \`okokGasStation\` and Quasar Fuel Stations.

## <span class="ver">1.5.2</span> Item picker with images

• Item fields open a searchable list with your inventory images instead of typing names.

## <span class="ver">1.5.1</span> Emergency Dispatch

• Emergency Dispatch can be picked under global systems.

## <span class="ver">1.4.0</span> Global systems

• Pick inventory, bank, dispatch and more once, every script follows.` }
    } },

    atm: { title: 'ATM Robbery', pages: {
      installation: { title: 'Installation', lead: 'No robbery where you just hold a key.', md: `## Requirements

• [schlabber_bridge](#/bridge/installation), free and required
• \`es_extended\` (ESX Legacy)
• OneSync

## Setup

1. Put the folder \`schlabber_atmraub\` into \`resources\`.
2. Add it to \`server.cfg\` after \`es_extended\`:

\`\`\`cfg
ensure schlabber_bridge
ensure schlabber_atmraub
\`\`\`

3. Check \`Config.MinPolice\` in \`config.lua\`: that many police officers must be on duty. With 0 the robbery works without police.
4. Start the server. With the ESX inventory the items are added automatically. For other inventories see [Items](#/atm/items).

${ESC}` },
      items: { title: 'Items', md: `The robbery needs \`brecheisen\` (crowbar) and \`abschleppseil\` (tow rope). Other names work too, change \`Config.Items\`.

Supported: ESX inventory, \`ox_inventory\`, \`qs-inventory\`, \`codem-inventory\`, \`core_inventory\`, \`origen_inventory\` and \`tgiann-inventory\`. Nothing to do with the ESX inventory.

## ox_inventory

Add to \`ox_inventory/data/items.lua\` and restart:

\`\`\`lua
['brecheisen'] = { label = 'Crowbar', weight = 2000, stack = true, close = true },
['abschleppseil'] = { label = 'Tow rope', weight = 2000, stack = true, close = true },
\`\`\`

## Older ESX

If the console reports a missing item, add it to the database and restart:

\`\`\`sql
INSERT IGNORE INTO \`items\` (\`name\`, \`label\`, \`weight\`) VALUES ('brecheisen', 'Crowbar', 2), ('abschleppseil', 'Tow rope', 2);
\`\`\`` },
      ablauf: { title: 'How a robbery works', md: `## With the crowbar

Use the crowbar on the ATM and beat the minigame. The money comes out bundle by bundle straight into your pockets, and you can see how much is left in the cassettes.

## With rope and car

1. Attach the rope to the ATM (**G**), now you hold the other end.
2. Walk to the back of a car and attach it there (**G**).
3. Take a run until the ATM breaks out of the wall. Anyone can pick up the cash in the rubble (**H**).
4. Drive far enough, stop, open the ATM (**H**) and grab each bundle with the left mouse button. Anyone can continue later, one at a time.
5. Detach the empty ATM (**G**). It stays for \`Config.Tow.lieTime\` seconds.

Ripped out ATMs come back after a server restart, see \`Config.AtmRespawn\`.

## Dye pack

Every mistake in the minigame can trigger a dye pack (\`Config.Ink.chance\`). Red smoke rises and part of the money is worthless (\`Config.Ink.share\`).

## Minigame

A minigame is built in. If one of these runs, the first one found is used: \`schlabber_minigames\`, \`eye_minigames\`, \`bl_ui\`, \`ps-ui\`, \`ps_lib\`, \`qb-minigames\`, \`rm_minigames\`, \`nn_minigames\`, \`fa_minigames\`, \`glow_minigames\`, \`t3_lockpick\`, \`ox_lib\`.

Set it with \`Config.Minigame.system\` and \`Config.Minigame.games\`. Your own minigame goes into \`custom/client.lua\`.` },
      konfiguration: { title: 'Configuration', md: `## Open files

| File | Contents |
| --- | --- |
| \`config.lua\` | Police, ATMs, items, loot, cooldowns, minigame, rope, keys |
| \`config_server.lua\` | Discord webhook. Stays on the server |
| \`bridge/logevents.lua\`, \`bridge/logs.lua\` | Discord messages |
| \`custom/client.lua\` | Your own notifications and minigame |
| \`custom/server.lua\` | Your own dispatch and inventory |
| \`locales/*.lua\` | All texts |

About 57 settings can be changed in game with [Schlabber_Core](#/core/panel).

## Target, notifications and dispatch

| Setting | Options |
| --- | --- |
| \`Config.Target\` | \`off\` (keys), \`auto\`, \`ox_target\`, \`qb-target\` |
| \`Config.Notify\` | \`auto\`, \`schlabber_hud\`, \`esx\`, \`ox_lib\`, \`okokNotify\`, \`mythic_notify\`, \`pNotify\`, \`t-notify\`, \`wasabi_notify\`, \`lation_ui\`, \`brutal_notify\`, \`r_notify\`, \`custom\` |
| \`Config.Dispatch\` | \`auto\`, \`default\`, \`cd_dispatch\`, \`cd_dispatch3d\`, \`ps-dispatch\`, \`qs-dispatch\`, \`rcore_dispatch\`, \`core_dispatch\`, \`tk_dispatch\`, \`origen_police\`, \`linden_outlawalert\`, \`lb-tablet\`, \`emergencydispatch\`, \`none\`, \`custom\` |

The jobs in \`Config.PoliceJobs\` must also be enabled in your dispatch script. The original \`ps-dispatch\` needs QBCore or Qbox.

## Bank scripts

| Bank script | What to do |
| --- | --- |
| \`esx_banking\` | Nothing, \`Config.BankLock\` already handles it |
| Other script with a key | Put its key and the client event that closes its menu into \`Config.BankLock\` |
| Target script | \`Config.BankLock = false\` and add the check below to \`canInteract\` |

\`\`\`lua
canInteract = function(entity)
    return not exports.schlabber_atmraub:isBrokenAtm(entity)
end
\`\`\`

${logs('ATM robbery', 'Messages cover everything from the first pry to the empty ATM, plus suspicious and rejected attempts.')}` },
      exports: { title: 'Exports', md: `## Client

\`\`\`lua
-- true if this ATM is currently broken open or ripped out
exports.schlabber_atmraub:isBrokenAtm(entity)
\`\`\`

Handy for bank and target scripts, see [Bank scripts](#/atm/konfiguration#bank-scripts).` },
      changelog: { title: 'Changelog', md: `## <span class="ver">2.1.1</span> Dispatch and HUD

• Emergency Dispatch support with a proper call including code, street and location.
• Notifications and progress bars follow the HUD the player uses.

## <span class="ver">1.9.0</span> Rope and car

• Rip ATMs out of the wall with a rope and a car and crack them later.
• Dye pack and cassette display.` }
    } },

    autohaus: { title: 'Dealership', pages: {
      installation: { title: 'Installation', lead: 'NPC dealership and player run dealerships in one script.', md: `## Requirements

• [schlabber_bridge](#/bridge/installation), free and required
• \`es_extended\`, \`ox_lib\`, \`oxmysql\`
• \`esx_addonaccount\`, \`esx_society\`
• OneSync

## Setup

1. Put the folder \`schlabber_autohaus\` into \`resources\`.
2. Add it to \`server.cfg\` after its dependencies:

\`\`\`cfg
ensure schlabber_bridge
ensure schlabber_autohaus
\`\`\`

3. Set \`Config.Locale = 'en'\` and start the server. Missing tables, jobs, grades, accounts and vehicles are added automatically.
4. Set everything up in game with \`/autohausadmin\` (ESX group \`admin\` or \`owner\`, or ace \`schlabber.autohaus\`).

${ESC}

## Items

Both items are created automatically (\`Config.Items\`). With ox_inventory also add them to \`data/items.lua\`:

\`\`\`lua
['dealer_papers'] = { label = 'Dealership papers', weight = 0, stack = true, close = true },
['bill_of_sale'] = { label = 'Bill of sale', weight = 0, stack = true, close = true },
\`\`\`

Images are in \`item-images\` and go into \`ox_inventory/web/images\`.` },
      einrichten: { title: 'Setup', md: `Everything is set up in \`/autohausadmin\`. Once saved there, it overrides \`config.lua\`. **Reset to config.lua** in the editor brings it back.

## NPC dealership

<p class="shot"><img src="img/autohaus/en/editor.jpg?v=11" alt="Dealership editor" loading="lazy"></p>
<p class="shot"><img src="img/autohaus/en/ausstellung.jpg?v=11" alt="Showroom" loading="lazy"></p>

• Place location, salesperson and delivery spots.
• **3D preview spot** sets where the car stands while viewing. It must be closer than \`Config.PreviewDistance\`.
• **Test drives** (\`Config.TestDrive\`) happen alone in a separate world.
• **Walk up cars:** pick a category and place a car. Pressing E in front of it shows only that category. **No salesperson** removes the NPC.
• **Offer** defines whether a category is offered fully or only with single cars.

## Player dealerships

<p class="shot"><img src="img/autohaus/en/katalog.jpg?v=11" alt="Order vehicles" loading="lazy"></p>
<p class="shot"><img src="img/autohaus/en/buchhaltung.jpg?v=11" alt="Accounting" loading="lazy"></p>

• Each one runs on its own job with its own account and staff.
• Up to 10 PCs per dealership, optionally as a real laptop or monitor (\`Config.PcObjects\`).
• Owner and boss see the books, the boss (\`Config.BossGrade\`) also the account, staff, grades and salaries.
• **Bring customer:** seller and customer see the same car in 3D and pick the color together.

## Vehicle catalog

<p class="shot"><img src="img/autohaus/en/modding.jpg?v=11" alt="Modded vehicles" loading="lazy"></p>

• Over 500 GTA vehicles with prices included. \`Config.PriceLevel\`: \`'low'\`, \`'esx'\` or \`'keep'\`.
• **Add missing GTA vehicles** adds newer cars.
• **Search modded vehicles:** pick a folder like \`[autos]\` and get suggestions for name, category and price. Run \`refresh\` first after adding files.
• **Take photos for cars without image:** the script shoots, removes the background and stores the image. No other resource needed.
• Flying, armed and military models are blocked in \`Config.BlockedVehicles\`.

## Emergency vehicles

Factions buy from their own account under **Emergency vehicles**. Liveries, light bars and extras are set per car under **Equipment**. Faction cars go into the faction garage of RX, JG and Codesign, otherwise the built in one (\`Config.FactionGarageSystem\`).` },
      verkauf: { title: 'Sales, financing and trade in', md: `For player run dealerships.

<p class="shot"><img src="img/autohaus/en/verkauf.jpg?v=11" alt="New sale" loading="lazy"></p>

## Trade in

\`Config.TradeIn\`. The old car must belong to the customer and be parked at the dealership. Ownership changes on payment, then it is in stock as a used car with paint and tuning. You never get more than the price, so no cash is paid out. Set **Trade in parking spots** to define where it must stand.

## Financing

\`Config.Finance\`. Installments are taken from the bank account from handover. Offline players pay on their next visit. After several missed payments owner or boss may repossess the car. With the **Dealership papers** customers see invoices and installments and can pay early.

## Delivery run

<p class="shot"><img src="img/autohaus/en/lieferfahrt.jpg?v=11" alt="Delivery run" loading="lazy"></p>

\`Config.DeliveryRun\`. Choose **Pick up yourself** when ordering, then start the run under **Stock**. Pickup point and truck spot are set in \`/autohausadmin\`.

## Used cars

Bought and repossessed cars are at the top of **Showroom** on the PC. They keep paint, tuning and damage, the price tag says USED.

## Custom plates

\`Config.WishPlate\`. Up to 8 characters, availability is shown below the field.

## Bill of sale

Players sell cars to each other: use the item at the car, pick buyer and price. The buyer pays cash or bank, then money, car and keys change hands. Cars with open installments and faction cars are excluded.` },
      konfiguration: { title: 'Configuration', md: `## Open files

| File | Contents |
| --- | --- |
| \`config.lua\` | Dealerships, prices, factions, controls, key system |
| \`config_server.lua\` | Discord webhook. Stays on the server |
| \`bridge/connect.lua\` | Keys and garages via \`Config.KeySystem\` and \`Config.GarageSystem\` |
| \`bridge/server.lua\` | Garage, keys, accounts, staff, notifications, own logs |
| \`bridge/client.lua\` | Notifications, hint text, price tag |
| \`data/vehicles.lua\` | Default vehicles with normal and low prices |
| \`locales/*.lua\` | All texts |
| \`web/\` | Interface |

## Garages and keys

RxGarages and Renewed Vehiclekeys are detected automatically. Both must start before the dealership, \`esx_garage\` must not run. Create a shared garage per faction with \`/garages:admin\`, named like in \`Config.FactionGarageNames\` (default: the job name).

Need something to happen when a player hands over a car? Use \`Bridge.onVehicleTaken\` in \`bridge/server.lua\`.

## Trunk

With ox_inventory the overview shows trunk and glovebox size from \`ox_inventory/data/vehicles.lua\` (\`Config.ShowStorage\`).

${logs('Dealership', 'Optional covers test drives, catalog, PC, keys, cash book, job changes, suspicious actions, a daily report and more. Turn everything off with `Config.DiscordLogs = false`.')}` },
      changelog: { title: 'Changelog', md: `## <span class="ver">1.31.0</span> Boats, aircraft, bikes and fuel

• New categories for boats, planes, helicopters and bicycles. Build your own shops with them, like a boat shop at the harbor.
• Sold boats, helis and planes go into the matching garage instead of the car garage.
• New cars are delivered with a full tank, using the fuel script from global systems.
• If an NPC dealership has display cars, the seller only offers their categories.
• Admin mode in the shop: remove vehicles from the catalog with two clicks.
• Emergency and modding vehicle equipment is previewed on the showroom spot of the nearest dealership.

## <span class="ver">1.30</span> Multiple player dealerships

• Several player dealerships with their own job.
• Up to 10 PCs each, optionally a real laptop or monitor instead of a marker.

## <span class="ver">1.8.0</span> Trade in, financing, delivery run

• Trade in, financing and delivery runs for player dealerships.

## <span class="ver">1.3.0</span> Cash book

• Orders, deposits and withdrawals appear in the cash book.` }
    } },

    casino: { title: 'Casino', pages: {
      installation: { title: 'Installation', lead: 'Multiple casinos, NPC run or a player job. Everything is placed in game.', md: `## Requirements

• [schlabber_bridge](#/bridge/installation), free and required
• \`es_extended\`, \`oxmysql\`, \`ox_lib\`
• Recommended: \`ox_inventory\`, \`ox_target\`
• Game build with the Diamond Casino (2060 or newer)

## Setup

1. Put the folder \`schlabber_casino\` into \`resources\`.
2. Add it to \`server.cfg\` after ESX, oxmysql and ox_lib:

\`\`\`cfg
ensure schlabber_bridge
ensure schlabber_casino
\`\`\`

3. Add the items to \`ox_inventory/data/items.lua\`:

\`\`\`lua
['casino_chips'] = {
    label = 'Casino chips',
    weight = 0,
    stack = true,
    close = true,
    description = 'Used to play in the casino. Cash out at the cashier.',
},
['casino_card'] = {
    label = 'Membership card',
    weight = 10,
    stack = false,
    close = true,
    description = 'Casino membership.',
},
\`\`\`

4. Copy the images from \`item-images\` to \`ox_inventory/web/images\`.

Tables are created on first start (\`Config.AutoInstall\`). With the ESX inventory the items are added too.

${ESC}` },
      einrichten: { title: 'First casino', md: `1. Open \`/casinoadmin\`, click **New casino**.
2. Pick name, operation (NPC or players) and opening hours, **Create casino**.
3. Under **Machines and tables** place:
• **Diamond Casino entrance** (ready made door into the lobby)
• **Cashier** for chips and membership cards
• Slots, roulette and blackjack tables, lucky wheel, podium and bar
4. Per object under **Settings**: stakes, chips or cash, win chance, VIP only and more.

## Placing in game

| Key | Action |
| --- | --- |
| Mouse | position |
| Mouse wheel | rotate |
| Shift | fine |
| E | place |
| Backspace | cancel |

!> Just one slot machine in a bar? Create its own casino (for example Yellow Jack), place only the machine and set **Play with** to cash, chips or both.

## Align the roulette layout

Stand at the table and click the grid icon in the editor. Arrows move, Shift and arrows resize, Q and E rotate, Page up and down change height, Enter saves. It applies to all roulette tables.` },
      spieler: { title: 'Player run', md: `• Creating a casino creates the job (default \`casino\`) with grades and account if missing.
• Chip purchases, card sales and cash stakes go to the company account. Cash outs and cash wins are paid from it. If it runs dry, stakes are refused.
• Staff from the set grade hand out cards at the cashier, the customer confirms and pays.
• With nobody on duty, the NPC cashier sells cards.
• The boss sees the **report** at the cashier.

## Playing

Played right at the table like GTA Online. No player commands. Interaction via ox_target and E, each can be turned off.

| Game | Keys |
| --- | --- |
| Slots | Space spin, up and down stake, left and right chips or cash, Backspace stand up |
| Roulette | Mouse pick field, left click bet, right click remove, up and down chip value, V view |
| Blackjack | Up and down stake, Enter bet, on your turn Space hit, Enter stand, X double |` },
      konfiguration: { title: 'Configuration', md: `## Open files

\`config.lua\`, \`config_server.lua\`, \`panel.lua\`, \`locales/\`, \`bridge/\` and \`web/\` stay open. \`bridge/\` connects other inventories, banks, notifications, target systems and garages (for the lucky wheel car).

${logs('Casino')}` },
      changelog: { title: 'Changelog', md: `## <span class="ver">1.0</span> First release

• Slots, roulette, blackjack and a lucky wheel with a car as top prize.
• NPC or player job, chips, membership cards and bar.` }
    } },

    hud: { title: 'HUD', pages: {
      installation: { title: 'Installation', lead: 'Every player builds their own HUD with /hud. Replaces esx_hud and esx_notify.', md: `## Requirements

• [schlabber_bridge](#/bridge/installation), free and required
• \`es_extended\`, \`oxmysql\`, OneSync
• Optional: \`esx_status\` (hunger, thirst), a voice system, \`esx_cruisecontrol\` (seatbelt)

## Setup

1. Put the folder \`schlabber_hud\` into \`resources\`.
2. Add to \`server.cfg\` after the ESX resources, in exactly this order:

\`\`\`cfg
stop esx_hud
stop esx_notify
ensure schlabber_bridge
ensure schlabber_hud
\`\`\`

3. Start the server. Tables are created automatically.

!!> Both \`stop\` lines must come **before** \`ensure schlabber_hud\`. Afterwards they would stop the new HUD, because it takes over the old names.

On a running server, players should reconnect once, because \`esx_hud\` ships its own minimap files.

${ESC}` },
      bedienung: { title: 'Usage', md: `<p class="shot"><img src="img/hud/en/fertig.jpg?v=9" alt="The HUD in game with notifications, minimap and speedometer" loading="lazy"></p>

## Commands

| Command | Action |
| --- | --- |
| \`/hud\` | Customize: drag, size, style, colors. Also ends photo mode |
| \`/meldungen\` | Recent notifications |
| \`/hudmap\` | Minimap state for debugging |

Indicators (arrow left and right), hazards (arrow up) and engine (N) can be rebound in the GTA settings under FiveM.

<p class="shot"><img src="img/hud/en/editor.jpg?v=9" alt="Type /hud to open the editor. Move everything right in game" loading="lazy"></p>

<p class="shot"><img src="img/hud/en/element.jpg?v=9" alt="Every element has its own settings for size, style and colors" loading="lazy"></p>

<p class="shot"><img src="img/hud/en/minimap.jpg?v=9" alt="The minimap can be moved and reshaped too" loading="lazy"></p>

## Presets, sharing, photo mode

Under \`/hud\` and **Settings** you find presets (\`Config.Presets\`), a code to share your HUD with friends, and photo mode, which hides the whole HUD until the next \`/hud\`.

## Colors and fonts

Every player picks fonts in \`/hud\`. The **Colors** tab sets buttons, prices, text, background and more for **all Schlabber.Dev scripts**. Legal activities like the dealership are listed separately, everything else uses **General**. Turn off with \`Config.PlayerTheme.enabled\`.

<p class="shot"><img src="img/hud/en/farben.jpg?v=9" alt="In the Colors tab every player picks their own colors" loading="lazy"></p>

## Voice

\`Config.Voice = 'auto'\` detects \`pma-voice\`, SaltyChat and YACA. Other systems go into \`bridge/voice.lua\`.

## Next to another HUD

If \`mHud\` runs too, every player picks HUD 1 (mHud) or HUD 2 (this HUD) in \`/hudsettings\`. Without a choice they see mHud (\`Config.OtherHud\`).` },
      exports: { title: 'Exports', md: `## Client

\`\`\`lua
exports.schlabber_hud:Notify('success', 5000, 'Text', 'Title')   -- success, error, warning, info
exports.schlabber_hud:SetSuppressed(true)                         -- hide HUD, false shows it
exports.schlabber_hud:Progress({ text = 'Eating', ms = 5000, cancel = 'X', countdown = true })
exports.schlabber_hud:Progress({ done = true })
exports.schlabber_hud:GetMinimap()                               -- { x, y, w, h, shape, hidden }
\`\`\`

## Key hints

\`\`\`lua
local shown = exports.schlabber_hud:ShowHint('[E] Open door')
if not shown then
    -- the HUD is not showing it right now, draw your own
end
exports.schlabber_hud:HideHint()
\`\`\`

\`[E]\` and \`~INPUT_CONTEXT~\` are drawn as keys. Interfaces can call \`https://schlabber_hud/hint\` with \`{ text }\` or \`{ hide = true }\`.

## Server

\`GetMileage(plate)\` and \`GetMileages({ plate, ... })\`, both in miles like \`esx_hud\`.` },
      konfiguration: { title: 'Configuration', md: `## Open files

| File | Contents |
| --- | --- |
| \`config.lua\` | Elements, default colors and positions, presets, fonts |
| \`bridge/client.lua\` | Your own fuel or seatbelt system |
| \`bridge/voice.lua\` | Voice system |
| \`locales/\` | All texts |

## Discord logs

Put the webhook into \`config_server.lua\` or set it in game under \`/schlabber\`, HUD, Discord logs, where you also pick what is reported.` },
      changelog: { title: 'Changelog', md: `## <span class="ver">1.9</span> One look everywhere

• Notifications, progress bars and key hints share one look.
• Runs next to your current HUD, players choose.

## <span class="ver">1.8.0</span> Key hints

• New key hint element with \`ShowHint\` and \`HideHint\`.

## <span class="ver">1.6.1</span> GPS hints

• GPS turn hints follow the player's own minimap position.` }
    } },

    backpack: { title: 'Backpacks', pages: {
      installation: { title: 'Installation', lead: 'Buy, wear, take off and drop with everything inside.', md: `## Requirements

• [schlabber_bridge](#/bridge/installation), free and required
• \`es_extended\`, \`ox_inventory\`, \`oxmysql\`, OneSync
• Optional: \`ox_target\` or \`qb-target\`

## Setup

1. Put the folder \`schlabber_backpack\` into \`resources\`.
2. Add it to \`server.cfg\` after \`ox_inventory\`:

\`\`\`cfg
ensure schlabber_bridge
ensure schlabber_backpack
\`\`\`

3. Add the items below to \`ox_inventory/data/items.lua\` before the last bracket. Translate the labels if you like.
4. Restart. Tables are created automatically.

${ESC}

## Items

{{ITEMS}}

More backpacks: add an item and list it in \`Config.Backpacks\`. Colors are in \`Config.Colors\`, each with its own image in \`web/images\`.` },
      bedienung: { title: 'Usage', md: `• **Buy** at the shop, cash or card.
• **Open:** use the backpack in your inventory.
• **Wear and take off:** right click in the inventory. Only one at a time. Worn, you carry as much more as fits inside (\`Config.WornBonus\`).
• **Drop:** right click or drag it onto the ground. It stays after a restart.
• **Pick up and look inside:** E and G or the target. Only one of them: \`Config.Interact\`.
• **On the ground** several players can look inside at once. Owner only: \`Config.World.ownerOnly\`.

## Dupe protection

Every backpack has a unique number and its contents are stored exactly once. Picking it up gives it a new number and the old one becomes invalid. If a backpack with an old number shows up after a crash, the script removes it and logs it.

!!> The table \`schlabber_backpacks_gone\` holds invalid numbers and must never be emptied.

\`ox_inventory\` deletes stashes untouched for 6 months, including backpack contents. Change with \`set inventory:clearstashes "6 MONTH"\`, empty turns it off.` },
      exports: { title: 'Exports', md: `For other scripts, for example a dealer. **Server only**.

\`\`\`lua
local bag = exports.schlabber_backpack:GetBackpack(source)        -- nil: not wearing one
local items = exports.schlabber_backpack:GetBackpackItems(source) -- { { slot, name, label, count, metadata }, ... }

-- All or nothing. Pay afterwards, and only for what is in removed.
local ok, removed = exports.schlabber_backpack:RemoveBackpackItems(source, { { slot = 1, name = 'water', count = 2 } }, 'Dealer')
if ok then
    for _, item in ipairs(removed) do print(item.name, item.count) end
else
    print(removed) -- 'no_backpack', 'busy' or 'invalid_items'
end

-- Move items from the pockets into the worn backpack
exports.schlabber_backpack:PackItems(source, { water = true })
\`\`\`

The worn backpack always counts. The server event \`schlabber_backpack:changed\` (player, item, number) fires on wearing and taking off, without item and number when taken off.` },
      konfiguration: { title: 'Configuration', md: `| File | Contents |
| --- | --- |
| \`config.lua\` | Backpacks, prices, sizes, shops, dropping, target, notifications |
| \`config_server.lua\` | Discord webhook. Stays on the server |
| \`custom/client.lua\` | Your own notifications |
| \`bridge/systems.lua\` | Uses the global systems from Schlabber_Core |
| \`locales/*.lua\` | All texts |

${logs('Backpacks', 'Messages for purchases, drops, pickups, contents, confiscated backpacks and more.')}` },
      changelog: { title: 'Changelog', md: `## <span class="ver">1.5.3</span> Sorting and illegal goods

• Illegal goods only fit into the backpack. Without one they drop to the ground.
• Police can search a player's worn backpack.
• Every item stays exactly where you drag it while searching.
• You can now rearrange items in a backpack on the ground.
• Split view: at a trunk or on the ground you see the worn backpack too (needs the file from \`install/ox_inventory\`, see installation).
• Fixed items sometimes showing twice while searching.` }
    } },

    gps: { title: 'GPS Line', pages: {
      installation: { title: 'Installation', lead: 'The route as a racing line right on the road. No framework, no database.', md: `1. Put the folder \`schlabber_gps\` into \`resources\`.
2. Add it to \`server.cfg\`:

\`\`\`cfg
ensure schlabber_bridge
ensure schlabber_gps
\`\`\`

3. Set \`Config.Locale = 'en'\` and restart, or run \`refresh\` and \`ensure schlabber_gps\` in the console.

${ESC}` },
      einstellen: { title: 'Settings', md: `## What players see

<p class="shot"><img src="img/gps/en/linie.jpg?v=9" alt="The GPS line on the road" loading="lazy"></p>

With a waypoint set, the line sits on your own lane. It turns yellow and red before corners you are too fast for. Off the line, it curves back to the route. Driving the wrong way, it leads you around the block instead of a U turn (\`Detour\`). It fades out while standing still.

<p class="shot"><img src="img/gps/en/kurve.jpg?v=9" alt="The line turns yellow and red before a corner" loading="lazy"></p>

Before turns a hint with arrow and distance appears at the minimap (\`Hints\`, \`HintDistance\`). No command, no key.

## /gpsadmin

\`/gpsadmin\` (\`Config.AdminCommand\`, ace \`Config.AdminAce\`) opens the settings. Best used in a car with a waypoint, every change shows on the road instantly. Saved values apply to everyone and override \`config.lua\`, **Reset** restores it.

!!> \`/gpsadmin\` only works for admins. The permission comes from \`Config.AdminAce\` (default \`command.schlabber\`), see [Permissions for admins](#/start/rechte).

<p class="shot"><img src="img/gps/en/admin.jpg?v=9" alt="The /gpsadmin menu" loading="lazy"></p>

<p class="shot"><img src="img/gps/en/farben.jpg?v=9" alt="Colours and corners in /gpsadmin" loading="lazy"></p>

## Troubleshooting

| Problem | Setting |
| --- | --- |
| Line sinks into the road | raise \`Height\` |
| Wrong lane on multi lane roads | toggle \`RightLane\` |
| Slightly off the lane | \`LaneShift\`: plus right, minus left |
| Turns red too early | raise \`CornerGrip\` and \`BrakePower\` |

<p class="shot"><img src="img/gps/en/spieler.jpg?v=9" alt="Own settings in the HUD" loading="lazy"></p>

With the [HUD](#/hud/bedienung) every player can pick colors, length and width within the server's limits.` },
      exports: { title: 'Exports', md: `## Client

\`\`\`lua
exports.schlabber_gps:setEnabled(false)              -- line and hints off for this player, true turns them on
exports.schlabber_gps:isEnabled()
exports.schlabber_gps:setPlayerOption('line', false) -- 'line' or 'hints', saved
exports.schlabber_gps:getPlayerOptions()             -- { line, hints, lineAllowed, hintsAllowed }
exports.schlabber_gps:getPlayerSettings()            -- own values for Style, Length, Width, Opacity, HintDistance
exports.schlabber_gps:setPlayerSetting('Width', 2.0) -- own value, nil uses the server value again
\`\`\`` },
      changelog: { title: 'Changelog', md: `## <span class="ver">1.6</span> Turn hints

• Hints with arrow and distance at the minimap.
• Wrong way? The line leads around the block instead of a U turn.` }
    } },

    minigames: { title: 'Minigames', pages: {
      installation: { title: 'Installation', lead: '70 minigames for all your scripts. No framework.', md: `1. Put the folder \`schlabber_minigames\` into \`resources\`.
2. Add it to \`server.cfg\` **before** the scripts that use it:

\`\`\`cfg
ensure schlabber_bridge
ensure schlabber_minigames
\`\`\`

3. Set \`Config.Locale = 'en'\`.

\`/minigame\` opens an overview to try every game, \`/minigame lockpick 3\` starts one directly. There is nothing to win. Turn off with \`Config.Command = ''\`.

${ESC}` },
      benutzen: { title: 'In your script', md: `## Start a minigame

On the client. The call waits until the game ends:

\`\`\`lua
local success, missed = exports.schlabber_minigames:Play('lockpick', { difficulty = 3 })

if success then
    TriggerServerEvent('my_script:done')
end
\`\`\`

\`missed\` is the number of mistakes. Pass a list to pick one at random: \`Play({ 'lockpick', 'hotwire' })\`, or \`'random'\` for any.

## Options

| Option | Meaning |
| --- | --- |
| \`difficulty\` | 1 (easy) to 5 (very hard) |
| \`time\` | time limit in seconds |
| \`misses\` | mistakes allowed |
| \`title\`, \`hint\` | your own title and hint. \`[E]\` is drawn as a key |
| \`allowCancel\` | \`false\`: Escape does not cancel |
| \`sound\`, \`volume\` | sound off, or volume from 0 to 1 |

\`skillcheck\` also takes \`hits\`, \`zone\` (width in percent) and \`speed\`.

## More exports

\`Stop()\`, \`IsPlaying()\` and \`Categories()\`. Only one game runs at a time. If the player dies or the calling script stops, it counts as lost.

!!> Minigames run on the client, so a cheater can fake the result. Always give rewards on the server and check there that it is really the player's turn, that they are close enough and were not done too fast.` },
      liste: { title: 'All minigames', md: `| Category | Games |
| --- | --- |
| Basics | \`skillcheck\`, \`lockpick\`, \`keypad\`, \`quicktime\`, \`mash\`, \`reaction\`, \`stacker\`, \`targets\` |
| Hacking | \`ghostsignal\`, \`decrypt\`, \`breachmatrix\`, \`daemonrun\`, \`intrusion\`, \`override\`, \`eaglevision\`, \`jammer\`, \`dataheist\` |
| Puzzles | \`livewire\`, \`cuttheright\`, \`vaultspin\`, \`bluff\`, \`gaslight\`, \`overflow\`, \`hottrace\`, \`cascade\`, \`lightsout\`, \`slidepuzzle\`, \`resonance\`, \`animus\`, \`constellation\`, \`thermite\` |
| Action | \`deadcalm\`, \`pulse\`, \`parry\`, \`archery\`, \`getaway\`, \`tripwire\`, \`lasergrid\`, \`diving\` |
| Jobs | \`fishing\`, \`mining\`, \`cooking\`, \`harvest\`, \`crafting\`, \`crane\`, \`forge\`, \`packing\`, \`beltsort\`, \`partsort\` |
| Workshop | \`welding\`, \`drilling\`, \`locksmith\`, \`hotwire\`, \`lugnuts\`, \`paintspray\`, \`toolbox\`, \`chopshop\`, \`vaultdrill\` |
| Crime | \`pickpocket\`, \`cashcount\`, \`counterfeit\`, \`titration\`, \`pillpress\` |
| Medical and police | \`flatline\`, \`steadydose\`, \`suture\`, \`bonepin\`, \`vitals\`, \`fingerprint\`, \`breathalyzer\` |

## Open files

\`config.lua\`, \`panel.lua\`, \`games.lua\` and \`locales/*.json\`. With the [HUD](#/hud/bedienung) the player's colors and font apply.` },
      changelog: { title: 'Changelog', md: `## <span class="ver">1.0</span> First release

• 70 minigames in 8 categories, added with one line.` }
    } },

    dealer: { title: 'Dealer', pages: {
      installation: { title: 'Installation', lead: 'Dealers and fences who keep moving. Sell from the bag you are wearing.', md: `## Requirements

• [schlabber_bridge](#/bridge/installation), free and required
• \`es_extended\`, \`ox_inventory\`, \`oxmysql\`, OneSync
• Recommended: [Backpacks](#/backpack/installation) for selling from the bag. Without it dealers buy from the pockets.
• Optional: \`ox_target\` or \`qb-target\`

## Setup

1. Put the folder \`schlabber_dealer\` into \`resources\`.
2. Add it to \`server.cfg\` after \`ox_inventory\` and \`schlabber_backpack\`:

\`\`\`cfg
ensure schlabber_bridge
ensure schlabber_dealer
\`\`\`

3. Restart. The table is created and filled from \`config_server.lua\` on first start.

${ESC}` },
      verkaufen: { title: 'Selling', md: `Talk to a dealer with E or the target. Bottom right shows what all your goods are worth: sell all, pick, or leave.

• **Everyone buys everything.** You set what each dealer pays per item. Without a price he pays a random \`Config.OtherMin\` to \`Config.OtherMax\` percent (40 to 60 by default) of the best price elsewhere. Want more? Spread your goods over several dealers.
• **With a bag** new goods go straight in while there is room (\`Config.AutoPack\`).
• **Without a bag** goods go to the pockets. Selling needs a worn bag, can be turned off per dealer.
• **Dirty money** always stays in the pockets. The money launderer pays the full rate.` },
      verwalten: { title: 'Manage dealers', md: `With \`/dealeradmin\` (\`Config.AdminCommand\`) or \`/schlabber\`. Needs \`Config.AdminAce\`. Every change applies instantly.

• **Goods:** what this dealer pays per item. Grey prices are automatic, a set price is fixed, 0 means he does not buy it. All \`ox_inventory\` items are listed on the right.
• **Spots:** every dealer moves about every \`Config.MoveEvery\` minutes and never shows on the map. If someone is with him, he waits up to 10 minutes. Add your position with a click and teleport to any spot.
• **Settings:** name, ped, payment in dirty money, cash or bank.
• **General:** random prices, spot changes, price for new items and packing.` },
      konfiguration: { title: 'Configuration', md: `| File | Contents |
| --- | --- |
| \`config.lua\` | Categories, keys, target, notifications, permissions |
| \`config_server.lua\` | Discord webhook and the dealers for the first start. Stays on the server |
| \`custom/client.lua\` | Your own notifications |
| \`bridge/systems.lua\` | Uses the global systems from Schlabber_Core |
| \`locales/*.lua\` | All texts |

${logs('Dealer', 'Messages for sales, dealer changes, spot changes, refused sales and more.')}` },
      changelog: { title: 'Changelog', md: `## <span class="ver">1.6.3</span> Loot into the bag

• Loot from robberies goes straight into the worn bag, even if no dealer buys it. Can be turned off in game under General.
• Add more robbery scripts to \`Config.LootFrom\`.
• Money and black money always stay in the pockets.` }
    } },
    sit: { title: 'Schlabber Sit', pages: {
      installation: { title: 'Installation', lead: 'Sit and lie on almost anything. Free, with seat picker, postures and an in game editor.', md: `## Requirements

• [schlabber_bridge](#/bridge/installation), free and required
• \`es_extended\` and \`oxmysql\`
• Optional: \`ox_target\`, a HUD or TextUI for the hints

## Setup

1. Get the free package in the [shop](https://schlabberdev-webstore.tebex.io). The script shows up in your [Cfx Portal](https://portal.cfx.re) under Granted Assets.
2. Put the \`schlabber_sit\` folder into \`resources\`.
3. Add it to \`server.cfg\` after \`oxmysql\` and \`es_extended\`:

\`\`\`cfg
ensure schlabber_bridge
ensure schlabber_sit
\`\`\`

4. Restart the server. The script creates the \`schlabber_sit\` table on the first start.

${ESC}

## Open files

\`config.lua\`, \`config_poses.lua\`, \`config_seats.lua\`, \`config_server.lua\`, the language files in \`locales\` and \`custom/client.lua\` are yours to change.` },
      spieler: { title: 'For players', lead: 'How your players sit down.', md: `<p class="shot"><img src="img/sit/en/handy.jpg?v=13" alt="Sitting with the phone" loading="lazy"></p>

## Sitting down

• Walk up to a chair, bench, sofa or bed and press **E**. With \`ox_target\` the eye works too.
• On benches and sofas **arrow left and right** picks the seat. A marker shows where you will land.
• While seated, arrow left and right moves you to the next seat if it is free.
• Press **E** again to stand up. Taking damage makes you stand up (\`Config.StandOnDamage\`).

## Postures and actions

<p class="shot"><img src="img/sit/en/haltung.jpg?v=13" alt="Picking a posture" loading="lazy"></p>

• **Arrow up and down** changes the posture. Out of the box there are 15 sitting postures and 3 for lying.
• **G** cycles through actions like beer, coffee, food, smoking and phone. Changing the posture ends the action.

<p class="shot"><img src="img/sit/en/aktion.jpg?v=13" alt="Action while seated" loading="lazy"></p>

!> Taken seats are blocked. Two players never end up on the same seat.` },
      einrichten: { title: 'Setup in game', lead: 'Set everything up in game with /sitzadmin.', md: `<p class="shot"><img src="img/sit/en/editor.jpg?v=13" alt="In game editor" loading="lazy"></p>

## Who can use it?

\`/sitzadmin\` (\`Config.AdminCommand\`) opens the editor. It needs the permission from \`Config.AdminAce\` (default \`command.schlabber\`) or one of the ESX groups in \`Config.AdminGroups\` (default admin and superadmin).

## Seats

• More than 150 furniture models work out of the box.
• In pick mode click any object and give it a category like chair, bench, sofa or bed. The script works out height and width itself, but you can adjust them.
• **Test sit** tries the seat right away.
• Seats are saved per model. Set up a chair once and it works for every chair of that model on the map.

## Fixed seats for MLOs

Some seats inside buildings are not an object of their own, waiting benches in police stations for example. In pick mode just click the surface and create a fixed seat there. “Add another seat” places the next one right beside it. While the editor is open, see through figures sit on every fixed seat so you can check the spacing.

## Freeze

Light furniture likes to tip over in GTA. In the editor you freeze a model, or all of them at once with \`Config.FreezeAll\`.

## Postures and settings

The postures tab turns single postures on or off and sets their height. Settings holds keys, seat spacing and more. Whatever you save in game wins over \`config.lua\`.

## Discord logs

Enter the webhook in the editor or in \`config_server.lua\` as \`Config.Webhook\`. \`Config.LogEvents\` decides which messages are sent.

!!> Never put the webhook address into \`config.lua\`. Players receive that file too.` },
      konfiguration: { title: 'Configuration', md: `<p class="shot"><img src="img/sit/en/config.png?v=13" alt="config.lua" loading="lazy"></p>

| File | Contents |
| --- | --- |
| \`config.lua\` | Language, permissions, keys, spacing, hints, notifications, colour |
| \`config_poses.lua\` | Every posture and action |
| \`config_seats.lua\` | Categories and the default furniture |
| \`config_server.lua\` | Discord webhook and message types. Stays on the server |
| \`custom/client.lua\` | Your own hints and notifications |
| \`locales/*.lua\` | All texts |

## Key values

| Value | Default | Meaning |
| --- | --- | --- |
| \`Config.Interact\` | \`both\` | \`key\`, \`target\` or both |
| \`Config.Key\` | \`38\` (E) | Key to sit down |
| \`Config.ActionKey\` | \`47\` (G) | Key for actions |
| \`Config.Distance\` | \`1.8\` | How close you have to be |
| \`Config.SeatGap\` | \`0.6\` | Space between seats on benches and sofas |
| \`Config.StandOnDamage\` | \`true\` | Stand up when hurt |
| \`Config.FreezeAll\` | \`false\` | Freeze all seat furniture |
| \`Config.Hints\` | \`auto\` | Hints through your HUD or TextUI |
| \`Config.Notify\` | \`auto\` | Messages through your notify |

!> \`setr schlabber_sit_debug 1\` in the server console prints extra output for troubleshooting.` },
      changelog: { title: 'Changelog', md: `## <span class="ver">1.0.0</span> First version

• Sit and lie on more than 150 furniture models, seat picker on benches and sofas.
• 15 sitting postures, 3 for lying and actions like beer, coffee or smoking.
• In game editor with mouse picking, fixed seats for MLOs and freeze.
• Saves to the database, the table creates itself.` }
    } }
  };

  D.groups.forEach(g => {
    const e = EN[g.id]; if (!e) return;
    g.titleEn = e.title; if (e.section) g.sectionEn = e.section;
    if (!e.section && g.section) g.sectionEn = 'Scripts';
    g.pages.forEach(p => {
      const x = e.pages[p.id]; if (!x) return;
      p.titleEn = x.title; p.en = x.md.replace('{{ITEMS}}', () => (p.md.match(/```lua\n\['rucksack_klein'\][\s\S]*?```/) || [''])[0]);
      if (x.lead) p.leadEn = x.lead;
      if (x.h1) p.h1En = x.h1;
    });
  });
})();
