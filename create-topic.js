const kafka = require('./kafka');

async function main() {
  const admin = kafka.admin();
  await admin.connect();

  await admin.createTopics({
    waitForLeaders: true,
    topics: [
      {
        topic: 'iot.meter.data',
        numPartitions: 3,
        replicationFactor: 1,
      },
      {
        topic: 'iot.alert',
        numPartitions: 3,
        replicationFactor: 1,
      },
    ],
  });

  console.log('topics created');
  await admin.disconnect();
}

main().catch(console.error);