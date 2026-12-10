#include <Servo.h>

Servo servo;
const byte servoPin = 9;

void setup() {
  Serial.begin(9600);
  servo.attach(servoPin);
  Serial.println("READY");
}

void loop() {
  // TODO 4: kijk met Serial.available() of er data is.
  // TODO 5: lees één regel met Serial.readStringUntil('\n') en trim die.
  // TODO 6: controleer of de hoek een geheel getal van 0 t/m 180 is.
  // TODO 7: draai de servo en bevestig met Serial.println().
}
