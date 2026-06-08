const { Kafka } = require('kafkajs');

const kafka = new Kafka({
  clientId: 'iot-node-app',
  brokers: ['localhost:9092'],
});

module.exports = kafka;