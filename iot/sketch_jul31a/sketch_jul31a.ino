void setup() {
  pinMode(43, OUTPUT);
}

void loop() {
  digitalWrite(43, HIGH);
  delay(500);

  digitalWrite(43, LOW);
  delay(500);
}
