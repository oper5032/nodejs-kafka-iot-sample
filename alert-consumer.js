const kafka = require('./kafka');

const consumer = kafka.consumer({
  groupId: 'iot-alert-group',
});

async function main() {
  await consumer.connect();

  await consumer.subscribe({
    topic: 'iot.alert',
    fromBeginning: true,
  });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      const alert = JSON.parse(message.value.toString());

      console.log('[위험 알림 수신]', {
        topic,
        partition,
        key: message.key?.toString(),
        alert,
      });
    },
  });
}

main().catch(console.error);