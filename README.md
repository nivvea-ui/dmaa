# DMAA Bot

Darmowy bot Discord (Discord.js v14) z komendami slash, moderacją i wiadomościami welcome/goodbye. Gotowy do uruchomienia na Replit.

## Konfiguracja (raz, na start)

1. Wypełnij plik `.env`:
   - `BOT_TOKEN` – token z https://discord.com/developers/applications
   - `GUILD_ID` – ID twojego serwera
   - `WELCOME_CHANNEL_ID` / `GOODBYE_CHANNEL_ID` – ID kanałów (możesz je ustawić później; bot działa też bez nich)

2. Zainstaluj zależności:
   ```bash
   npm install
   ```

3. Zarejestruj komendy slash:
   ```bash
   npm run deploy
   ```

4. Uruchom bota:
   ```bash
   npm start
   ```

## Komendy

- `/ping` – opóźnienie (latencja) bota
- `/help` – lista komend
- `/info` – informacje o bocie i serwerze
- `/avatar [użytkownik]` – pokazuje awatar
- `/kick <użytkownik> [powód]` – wyrzuca użytkownika (uprawnienie Kick Members)
- `/ban <użytkownik> [powód] [dni]` – banuje użytkownika (uprawnienie Ban Members)
- `/timeout <użytkownik> <czas w minutach> [powód]` – wycisza (uprawnienie Moderate Members)
- `/clear <ilość> [kanał]` – czyszczenie wiadomości (uprawnienie Manage Messages)
- `/mute` – alias wyciszenia (60 minut)

## System ticketów

- `/ticketpanel` – tworzy panel z przyciskami (kategorie: Wsparcie techniczne, Zgłoszenie/skarga, Współpraca, Inne). Kliknięcie otwiera prywatny kanał `ticket-<nazwa>`.
- `/ticket-close` – zamyka (usuwa) aktualny kanał ticketa (uprawnienie Manage Channels).
- `/ticket-add <osoba>` – dodaje osobę do kanału ticketa (uprawnienie Manage Channels).
- W kanale ticketa dostępne są przyciski: **Zamknij ticket** 🔒 i **Dodaj osobę** ➕.

## Produkty

- `/products` – pokazuje cennik / katalog produktów (edytowalny w `commands/products.js`).

## Welcome / Goodbye

Osobno dla każdego przypadku można ustawić kanał:
- `/setwelcome <kanał>` – ustaw kanał powitań
- `/setgoodbye <kanał>` – ustaw kanał pożegnań

Gdy kanał nie jest ustawiony, bot pomija wiadomości welcome/goodbye (nie wysyła do domyślnego kanału).

## Replit (darmowy hosting)

1. Na stronie Replit: **Create Repl → Import from GitHub** (lub wgraj pliki ręcznie: Package = Node.js).
2. Dodaj zmienne środowiskowe w zakładce **Secrets** (klucz-wartość, zamiast pliku `.env`): `BOT_TOKEN`, `GUILD_ID`, `WELCOME_CHANNEL_ID`, `GOODBYE_CHANNEL_ID`.
3. Uruchom przez **Run**. Bot działa.
4. Żeby bot nie "zasypiał" po ~30 min bezczynności, użyj serwisu typu **UptimeRobot** – pinguj adres URL web servera bota (bot sam serwuje jeden na `process.env.PORT`), co 5 minut.

> Uwaga: Replit bez subskrypcji ma limit godzin (ok. 50 h/mies.). Dla pełnego 24/7 rozważ Render lub VPS.
