# W11 — Seriële communicatie tussen Node.js en Arduino

We bouwen een webformulier waarmee Node.js een servohoek naar een Arduino stuurt en de Arduino een antwoord teruggeeft. Node.js draait op een pc, Mac of Raspberry Pi; de Arduino is via USB aangesloten. De startcode opent de seriële poort en toont de webpagina, maar verstuurt of verwerkt de hoek nog niet.

## Inhoud

- `arduino/ServoSerial/ServoSerial.ino`: Arduino-startcode met TODO's.
- `interface/app.js`: Express-startcode met TODO's.
- `interface/ports.js`: beschikbare seriële poorten tonen.

## Benodigdheden en aansluiting

Arduino met USB-kabel, computer of Raspberry Pi met Node.js 18+, Arduino IDE en optioneel een kleine servo. Verbind het stuursignaal van de servo met **D9**, voeding met **5V** en massa met **GND**. Controleer de pinout en het stroomverbruik van jouw servo. Gebruik bij een servo die meer stroom vraagt een aparte geschikte 5V-voeding en verbind de massa's. Zonder servo kun je de seriële berichten en bevestigingen nog steeds testen.

De Raspberry Pi is hier de **host**: daarop draait dezelfde Node.js-app en de Arduino is via USB aangesloten. Gebruik geen directe GPIO-UART-verbinding zonder eerst de spanningsniveaus en bekabeling te controleren.

## Voorbereiden

1. Clone deze repository:

   ```bash
   git clone https://github.com/gdmgent-iot/node-serial-arduino.git
   cd node-serial-arduino
   ```

   Open `arduino/ServoSerial/ServoSerial.ino` in de Arduino IDE. Kies het juiste bord en de juiste poort, upload de sketch en sluit daarna de seriële monitor.
2. Installeer de Node-afhankelijkheden:

   ```bash
   cd interface
   npm ci
   npm run ports
   ```

3. Neem de poortnaam van de Arduino over. Op macOS is dat vaak `/dev/cu.usbmodem...`, op Linux/Raspberry Pi `/dev/ttyACM0` of `/dev/ttyUSB0`, en op Windows `COM3` of een ander COM-nummer. De naam kan na opnieuw aansluiten veranderen.
4. Start de app vanuit de map `interface`:

   macOS, Linux of Raspberry Pi:
   ```bash
   SERIAL_PORT=/dev/cu.usbmodemXXXX npm start
   ```

   Windows PowerShell:
   ```powershell
   $env:SERIAL_PORT = "COM3"
   npm start
   ```

5. Open [http://localhost:3000](http://localhost:3000). Na het openen of resetten van het bord kan `Arduino: READY` in de terminal verschijnen. Druk op de resetknop als het bord bij het openen van de poort niet herstart. Bij **Draaien** logt de app voorlopig alleen `Nog niet verzonden: <hoek>`; dat is de code die we samen aanvullen.

## TODO's voor de les

1. Controleer in `interface/app.js` dat de gekozen hoek een geheel getal van 0 tot 180 is en dat de poort open is.
2. Verstuur de hoek als tekst met een afsluitende newline (`\n`).
3. Lees in `arduino/ServoSerial/ServoSerial.ino` een volledige regel, valideer de hoek en stuur de servo aan.
4. Stuur met `Serial.println()` een bevestiging terug. De `ReadlineParser` in Node.js leest die regel en toont hem in de terminal.

## Serieel protocol

Het beoogde protocol gebruikt aan beide kanten **9600 baud**. Elk bericht is één tekstregel, afgesloten met `\n`:

```text
Node.js  → Arduino: 90\n
Arduino → Node.js: OK 90\n
```

Na het invullen van de TODO's accepteert de Arduino alleen gehele getallen van 0 tot 180. Bij ongeldige invoer antwoordt hij `ERR angle`. De browserroute moet dezelfde grenzen controleren.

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
