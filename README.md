# W11 — Seriële communicatie tussen Node.js en Arduino

Deze demo stuurt vanuit een webformulier een servohoek naar een Arduino en toont het antwoord van de Arduino in de terminal. Node.js draait op een pc, Mac of Raspberry Pi. De communicatie met de Arduino loopt via de USB-seriële poort.

## Inhoud

- `arduino/ServoSerial/ServoSerial.ino`: uitgewerkte Arduino-sketch.
- `arduino/ServoSerialStarter/ServoSerialStarter.ino`: startcode voor de les.
- `interface/app.js`: uitgewerkte Express-app.
- `interface/starter.js`: startcode voor de les.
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

5. Open [http://localhost:3000](http://localhost:3000). Kies een hoek van 0 tot 180 graden en klik op **Draaien**. In de terminal verschijnt `Arduino: OK <hoek>`.

## Samen coderen vanuit de startcode

Upload `arduino/ServoSerialStarter/ServoSerialStarter.ino` en start op de host de startapp. Gebruik op macOS/Linux/Raspberry Pi bijvoorbeeld `SERIAL_PORT=/dev/cu.usbmodemXXXX npm run start:starter`; op Windows PowerShell zet je eerst `$env:SERIAL_PORT = "COM3"` en voer je daarna `npm run start:starter` uit. De startcode opent de seriële verbinding en toont `READY`. De TODO's in beide bestanden begeleiden deze stappen:

1. Valideer de hoek in de HTTP-route.
2. Stuur de hoek als tekst met een afsluitende newline, bijvoorbeeld met `arduinoPort.write(...)`.
3. Lees op Arduino een volledige regel, controleer 0–180 en draai de servo.
4. Stuur een bevestiging terug met `Serial.println()` en lees die met `ReadlineParser`.

De uitgewerkte bestanden zijn beschikbaar om na het tinkeren te vergelijken.

## Serieel protocol

Beide kanten gebruiken **9600 baud**. Elk bericht is één tekstregel, afgesloten met `\n`:

```text
Node.js  → Arduino: 90\n
Arduino → Node.js: OK 90\n
```

De Arduino accepteert alleen gehele getallen van 0 tot 180. Bij ongeldige invoer antwoordt hij `ERR angle`. De browserroute valideert ook, zodat een handmatig HTTP-verzoek geen ongeldige hoek doorstuurt.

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
