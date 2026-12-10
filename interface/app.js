import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { config } from "dotenv";
import { SerialPort } from "serialport";
import { ReadlineParser } from "@serialport/parser-readline";

const folder = path.dirname(fileURLToPath(import.meta.url));
config({ path: path.join(folder, ".env") });
const portPath = process.env.SERIAL_PORT?.trim();
if (!portPath) {
  console.error("Vul SERIAL_PORT in interface/.env in. Zoek de poort met: npm run ports");
  process.exit(1);
}

const arduinoPort = new SerialPort({
  path: portPath,
  baudRate: 9600,
  autoOpen: false,
});

// Een regel van Arduino verschijnt als één bericht.
const lines = arduinoPort.pipe(new ReadlineParser({ delimiter: "\n" }));
lines.on("data", (line) => console.log("Arduino:", line.trim()));
arduinoPort.on("error", (error) => console.error("Seriële fout:", error.message));

const app = express();
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(folder, "public")));

app.get("/", (_req, res) => {
  res.sendFile(path.join(folder, "templates", "home.html"));
});

app.post("/draaien", (req, res) => {
  const angle = req.body.degrees;
  // TODO 1: controleer dat angle een geheel getal van 0 t/m 180 is.
  // TODO 2: controleer of arduinoPort.isOpen waar is.
  // TODO 3: verstuur angle als tekst met een newline (\n).
  console.log("Nog niet verzonden:", angle);
  res.redirect(303, "/");
});

arduinoPort.open((error) => {
  if (error) {
    console.error(`Kan ${portPath} niet openen:`, error.message);
    process.exitCode = 1;
    return;
  }
  app.listen(3000, () => {
    console.log("Webinterface: http://localhost:3000");
    console.log(`Seriële poort: ${portPath} (9600 baud)`);
  });
});
