# W11 — Seriële communicatie tussen Node.js en Arduino

Deze demo stuurt vanuit een webformulier een servohoek naar een Arduino en toont het antwoord van de Arduino in de terminal. Node.js draait op een pc, Mac of Raspberry Pi; de Arduino is via USB aangesloten.

## Inhoud

- `arduino/ServoSerial/ServoSerial.ino`: Arduino-sketch.
- `interface/app.js`: Express-app.
- `interface/ports.js`: beschikbare seriële poorten tonen.
- `interface/.env.example`: voorbeeld voor jouw lokale `.env`.

## Benodigdheden en aansluiting

Arduino met USB-kabel, computer of Raspberry Pi met Node.js 18+, Arduino IDE en optioneel een kleine servo. Verbind het stuursignaal van de servo met **D9**, voeding met **5V** en massa met **GND**. Controleer de pinout en het stroomverbruik van jouw servo. Gebruik bij een servo die meer stroom vraagt een aparte geschikte 5V-voeding en verbind de massa's. Zonder servo kun je de seriële berichten en bevestigingen nog steeds testen.

De Raspberry Pi is hier de **host**: daarop draait dezelfde Node.js-app en de Arduino is via USB aangesloten. Gebruik geen directe GPIO-UART-verbinding zonder eerst de spanningsniveaus en bekabeling te controleren.

## Voorbereiden

1. Open deze projectmap en upload `arduino/ServoSerial/ServoSerial.ino` met de Arduino IDE. Kies het juiste bord en de juiste USB-poort. Sluit na het uploaden de seriële monitor.

2. Open een terminal in `interface`, installeer de bibliotheken en zoek de Arduino-poort:

   ```bash
   npm ci
   npm run ports
   ```

   `npm ci` installeert de Node-bibliotheken uit `package.json`. De `.env` is alleen voor instellingen zoals jouw poortnaam; zet daar geen bibliotheken in.

3. Maak in de map `interface` een kopie van `.env.example` en noem die `.env`. Vul daarin de poort in die `npm run ports` toont. Bijvoorbeeld:

   ```dotenv
   SERIAL_PORT=/dev/cu.usbmodem101
   ```

   Op Linux/Raspberry Pi kan dat bijvoorbeeld `/dev/ttyACM0` zijn; op Windows `COM3`. Neem altijd de naam van jouw eigen bord over. Het stukje achter `=` is het enige dat je hier moet aanpassen.

4. Start de app op elk platform met hetzelfde commando:

   ```bash
   npm start
   ```

5. Open [http://localhost:3000](http://localhost:3000). Na het openen of resetten van het bord kan `Arduino: READY` in de terminal verschijnen. Druk op de resetknop als het bord bij het openen van de poort niet herstart. Kies een hoek en klik op **Draaien**. In de terminal verschijnt bijvoorbeeld `Arduino: OK 90`.

## Wat we samen coderen

1. Controleer in `interface/app.js` dat de gekozen hoek een geheel getal van 0 tot 180 is en dat de poort open is.
2. Verstuur de hoek als tekst met een afsluitende newline (`\n`).
3. Lees in `arduino/ServoSerial/ServoSerial.ino` een volledige regel, valideer de hoek en stuur de servo aan.
4. Stuur met `Serial.println()` een bevestiging terug. De `ReadlineParser` in Node.js leest die regel en toont hem in de terminal.

## Serieel protocol

Het protocol gebruikt aan beide kanten **9600 baud**. Elk bericht is één tekstregel, afgesloten met `\n`:

```text
Node.js  → Arduino: 90\n
Arduino → Node.js: OK 90\n
```

De Arduino accepteert alleen gehele getallen van 0 tot 180. Bij ongeldige invoer antwoordt hij `ERR angle`. De browserroute controleert dezelfde grenzen.

## Problemen oplossen

- **Poort niet gevonden:** voer `npm run ports` opnieuw uit en controleer USB-kabel, bord en poort. Een laadkabel zonder datadraden werkt niet.
- **Poort bezet:** sluit de Arduino seriële monitor of een andere app die dezelfde poort gebruikt.
- **Geen reactie:** controleer dat beide kanten 9600 baud gebruiken en dat elk bericht op `\n` eindigt. Sommige borden resetten wanneer de poort geopend wordt; wacht op `READY`.
- **Servo beweegt niet:** controleer D9, voeding, massa en servo-pinout. Test eerst of `OK <hoek>` terugkomt.
- **Linux/Raspberry Pi permission denied:** controleer de rechten op de seriële poort en de passende systeemgroep; meld je opnieuw aan na een groepswijziging.

## Bronnen

- [Node SerialPort documentatie](https://serialport.io/docs/)
- [Arduino Serial referentie](https://docs.arduino.cc/language-reference/en/functions/communication/serial/)
- [Arduino Servo bibliotheek](https://docs.arduino.cc/libraries/servo/)
