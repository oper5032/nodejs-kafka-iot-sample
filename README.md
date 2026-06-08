Kafka 기반 IoT 이벤트 처리 샘플 프로젝트입니다.

Node.js + KafkaJS + Docker를 활용하여
실시간 IoT 데이터 수집, 이벤트 분기, 알림 처리 구조를 구성하였습니다.

POST /send
    ↓
Producer Server
    ↓
Kafka Topic (iot.meter.data)
    ↓
Consumer
    ↓ gas >= 80
Kafka Topic (iot.alert)
    ↓
Alert Consumer

## Tech Stack
- Node.js
- KafkaJS
- Apache Kafka
- Docker
- Kafka UI