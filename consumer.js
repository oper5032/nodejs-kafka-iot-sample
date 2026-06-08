const kafka = require('./kafka');

const consumer = kafka.consumer({
  groupId: 'iot-db-group',
});

const alertProducer = kafka.producer();

async function main() {
  await consumer.connect();
  await alertProducer.connect();

  await consumer.subscribe({
    topic: 'iot.meter.data',
    fromBeginning: true,
  });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      const event = JSON.parse(message.value.toString());

      console.log('[Kafka 수신]', {
        topic,
        partition,
        key: message.key?.toString(),
        event,
      });

      if (event.gasPercent >= 80) {
        const alertEvent = {
          type: 'GAS_HIGH',
          level: 'WARNING',
          message: '가스 잔량/수치가 기준값 이상입니다.',
          deviceId: event.deviceId,
          serialNo: event.serialNo,
          gasPercent: event.gasPercent,
          battery: event.battery,
          tranDttm: event.tranDttm,
          alertDttm: new Date().toISOString(),
        };

        await alertProducer.send({
          topic: 'iot.alert',
          messages: [
            {
              key: event.deviceId,
              value: JSON.stringify(alertEvent),
            },
          ],
        });

        console.log('[알림 발행]', alertEvent);
      }
    },
  });
}

main().catch(console.error);