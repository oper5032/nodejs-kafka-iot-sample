const express = require('express');
const kafka = require('./kafka');

const app = express();
app.use(express.json());

const producer = kafka.producer();

app.post('/send', async (req, res) => {
  const body = req.body || {};

  const event = {
    deviceId: body.deviceId || `DVC-${Math.floor(Math.random() * 10)}`,
    serialNo: body.serialNo || `FD-C300-${Math.floor(Math.random() * 9999)}`,
    gasPercent: body.gasPercent ?? Math.random() * 100,
    battery: body.battery ?? Math.floor(Math.random() * 100),
    tranDttm: new Date().toISOString(),
  };

  await producer.send({
    topic: 'iot.meter.data',
    messages: [
      {
        key: event.deviceId,
        value: JSON.stringify(event),
      },
    ],
  });

  res.json({
    message: 'Kafka 전송 완료',
    data: event,
  });
});

async function start() {
  await producer.connect();

  app.listen(3002, () => {
    console.log('producer server started: http://localhost:3002');
  });
}

start().catch(console.error);