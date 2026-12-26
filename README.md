# Ten Past Ten: a watch shop

**[Open the shop](https://abdelrahman-hazem-anu.github.io/ten-past-ten/)**. It runs in your browser, for free. You get a copy of your own, so order what you like and change what you like. For the dashboard press "Sign in" and then "Owner"; there is no password.

[![The front page of Ten Past Ten](website/client/public/share.jpg)](https://abdelrahman-hazem-anu.github.io/ten-past-ten/)

An online watch shop with accounts, orders and its own admin dashboard. It sells 48 real watches, one for every half hour of the day, and each comes with a short, a regular or a long strap. Prices are in EGP and orders go to cities in Egypt. It is a class project: everything works, but nothing is really sold, sent or charged.

- **Colours.** A dark room in the evening: blue-black, warm paper for the words, and gold only where your eyes should go. Each of the six parts of the day has a black of its own.
- **Effect.** Gold that catches the light. The name, the times and the buttons are polished metal, and the light on them follows your pointer. The first screen is one photograph that stands still. Pages, photographs, buttons and the bag open the way a clock hand goes round, and the bag is the crown on the right edge of the screen.
- Why it looks the way it does is in [`website/DESIGN.md`](website/DESIGN.md).

## Run it

You need **Node.js 22.13 or newer** (the LTS version from https://nodejs.org). No database program has to be installed: the shop keeps everything in one SQLite file, and SQLite is part of Node.js.

```
git clone https://github.com/abdelrahman-hazem-anu/ten-past-ten.git
cd ten-past-ten/website
npm install
npm start
```

The shop is then at http://localhost:3074 and its dashboard at http://localhost:3074/admin.

**Logins.** There are no passwords in this repository. The first start invents them and writes them to `website/logins.json` on your computer: one for each role (owner, manager, staff) and one for all sample customers.

For changing the code, `npm run dev` shows every change at once at http://localhost:5274.

## What customers can do

- Every watch has three ordinary photographs that stand still. The last picture is a 3D model: drag to turn it, look at the side and the back, put out the lights to see it glow, or let it show your own time.
- Each watch has a half hour of its own, so the shop reads like a day: six parts of four hours, with a ruler whose hand walks along while you scroll.
- Slide in the size of your wrist: the shop picks the strap, says whether the watch fits, and lays it on your arm. A bank card held against the screen sets the true size.
- Words for the engraving appear on the back of the model while you type them.
- The shop can be searched by name, maker, colour or a time, and filtered by kind, size, dial, what it runs on and what fits your wrist.
- Buy as a guest or with an account, with extras for each item and a promo code, and pay at the door or by card. Card numbers are checked but never stored: only the brand and the last four digits are kept.
- Follow an order with its number and a phone number. With an account they can also cancel it until it is packed, save favourites, and change their details and password.
- Use the shop on a phone, with the keyboard only, or with less movement (the "reduced motion" setting of the device).

## What the team can do

The admin has its own look: a menu on the right, where the crown of a watch is ("Workshop"; on a phone a bar under your thumb). Each person gets one of three roles, and the server checks the role on every request:

| Page | Staff | Manager | Owner |
|---|---|---|---|
| Overview: a gold watch whose marks are the orders of every hour, sales added up day by day, what waits to be packed with its photos, the power reserve (how many days the stock lasts), best sellers, kinds, strap lengths, extras, and a map of Egypt with a light for every city | yes | yes | yes |
| Orders: filter, search, move on, cancel or take back, print a packing slip | yes | yes | yes |
| Stock: what is low, count and restock, every movement | yes | yes | yes |
| Products: words, prices, photos, colours and sizes | look only | yes | yes |
| Orders as a CSV file for Excel | | yes | yes |
| Customers, promo codes, and the log of who did what | | yes | yes |
| Team: add people, change roles, block, new passwords | | | yes |
| Settings: delivery price, free delivery from, the line at the top | | | yes |

The overview covers 7 days, 30 days, 90 days or a year, always compared with the time before. Every chart can also be read as a table.

## The database

`website/data/store.db` is one SQLite file with 15 tables, 3 views and 11 triggers. It is made from [`website/server/db/schema.sql`](website/server/db/schema.sql) the first time the shop starts. To look inside, open the file with [DB Browser for SQLite](https://sqlitebrowser.org).

| Tables | What they hold |
|---|---|
| `account`, `session` | Customers and the team in one table with a role, and who is signed in. Passwords are stored as salted scrypt hashes. |
| `category`, `product`, `product_image`, `variant`, `extra` | What is sold. A variant is one colour in one size, with its own code (TP001-01) and stock. |
| `orders`, `order_item`, `order_event` | What was bought at which price, and every step of the way to the door. |
| `stock_move` | Every change of the stock, with its reason. |
| `promo`, `saved`, `setting`, `admin_log` | Promo codes, favourites, settings, and what the team did. |

The important rules are kept by the database itself, so no part of the website can forget them:

- Nobody can buy more than there is: a trigger takes the stock with each order line, and an order that asks for too much is refused as a whole.
- Cancelling or taking back an order puts the stock back, once, and writes it down.
- The amounts of an order have to add up, and cannot be changed afterwards. Orders cannot be deleted.
- A finished order cannot be moved again, and there is always at least one active owner.

**Sample data:** 5 categories, 48 watches, 144 strap lengths in stock, 5 extras (engraving, oak box, second strap), 5 promo codes, 70 customers and 320 orders over the 120 days before the shop was first opened, and one login for each role.

## Folders

| Path | What is in it |
|---|---|
| `website/client/src/shop/` | The pages and the effect of this shop |
| `website/client/src/skin/` | The look of its admin |
| `website/client/src/admin/`, `common/`, `core/` | The admin pages, the bag, checkout and account, and the small tools they share |
| `website/client/public/` | Photos and fonts |
| `website/server/` | The API (Express). What it promises is written in [`server/CONTRACT.md`](website/server/CONTRACT.md) |
| `website/server/seed/catalog.js` | The products, the promo codes and the sample team |
| `website/online/` | The free copy for GitHub Pages ([how it works](website/online/README.md)) |
| `website/shared/` | Rules for names, emails, phones and cards, used by the pages and by the server |
| `website/shop.config.js` | Name, order prefix and ports |
| `website/data/` | The database and uploaded photos (made on the first start) |
| `website/logins.json` | The sample logins (made on the first start). It is private and never goes to GitHub |

## Commands

Run these inside `website/`:

| Command | What it does |
|---|---|
| `npm start` | Builds the pages and starts the shop |
| `npm run dev` | Starts the shop for changing the code |
| `npm test` | 19 tests of the server: checkout, stock, roles, sign-in, reports |
| `npm run build:online` | Makes the free copy in `website/dist-online` |
| `npm run test:online` | The same tests on the free copy, and 3 more (needs Node.js 22.15) |
| `npm run reset-data` | Fresh sample data (asks first) |

`PORT` changes the port and `DATA_DIR` the place of the database. If you ever put the shop online, set `NODE_ENV=production`: the logins of the sample team are refused there until their passwords are changed.

## Credits

- **The photos** come from [Unsplash](https://unsplash.com/license) and are free to use. They were cut to size and nothing else. Thank you to Andrey Strizhkov, Atelier by Vineeth, Bruno van der Kraan, César O’Neill, Dennis Mettler, Divyang Parmar, Dwij Mistry, Eric van Dijk, Ethan Rougon, Gazdag Zalán, Hans Gaber, Horology Hands, Ilias Gainutdinov, Jack Carter, Joshua Katt, King Buwa, Klim Musalimov, Laura Chouette, Lewis Hayden, Lola Rose, Lucas Santos, Maxim Simonov, N1CE, Nayyer Younas, Patrick Langwallner, Paul Cuoco, Puneet Kaul, Puru Raj, Quentin Mahe, Raindrops Photography, Rishabh Mathew, Robert Torres, Sohaim Siddiquee, Stephen Olmo, Suhas Hanjar, The Design Lady, Thibault Lam Tran, Tim Offermans, Tim Schmidbauer, Venkatesan P, VVS, Yash Parashar, YASH18 and YearOne. Who took which watch is on the shop's About page.
- **The 3D models** were built for this shop after the photographs. They are likenesses, not copies. The gold back for the engraving is our own picture as well.
- The watches are real, and their names belong to their makers, who have nothing to do with this project. Prices, stock and the hour of each watch are made up. The measures are the makers' figures as far as we know them.
- **Typefaces:** the large letters, Ten Past Ten, were drawn for this shop. The text is set in Instrument Sans by Rodrigo Fuenzalida and Jordan Egstad, SIL Open Font Licence 1.1 (`website/client/public/fonts/instrument-sans-license.txt`).
- **Tools:** Node.js with SQLite, Express, React, Vite and three.js.
