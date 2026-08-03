const int ledPin = 8;

void setup()
{
  Serial.begin(9600);
  pinMode(ledPin, OUTPUT);
}

void loop()
{
  int value1 = analogRead(A0);
  int value2 = analogRead(A2);

  Serial.print(value1);
  Serial.print(",");
  Serial.println(value2);

  int diff = value1 - value2;

  if (abs(diff) < 20)
  {
    Serial.println("🥳 Congrats! value is matched 🥳");
    digitalWrite(ledPin, HIGH);
  }
  else 
  {
    digitalWrite(ledPin, LOW); 
  }

  delay(200);
}
