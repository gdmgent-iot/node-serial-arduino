#include <Servo.h>

Servo servo;
const byte servoPin = 9;

void setup() {
  Serial.begin(9600);
  Serial.setTimeout(100);
  servo.attach(servoPin);
  Serial.println("READY");
}

void loop() {
  if (Serial.available() == 0) {
    return;
  }

  // Het regeleinde markeert het einde van één opdracht.
  String line = Serial.readStringUntil('\n');
  line.trim(); // Verwijder eventueel \r of spaties.

  if (line.length() == 0 || line.length() > 3) {
    Serial.println("ERR angle");
    return;
  }
  for (unsigned int i = 0; i < line.length(); i++) {
    if (!isDigit(line[i])) {
      Serial.println("ERR angle");
      return;
    }
  }

  int angle = line.toInt();
  if (angle > 180) {
    Serial.println("ERR angle");
    return;
  }

  servo.write(angle);
  Serial.print("OK ");
  Serial.println(angle);
}
