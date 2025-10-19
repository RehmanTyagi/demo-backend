import redis from 'redis';

const client = redis.createClient();

client.on('error', (err) => {
  console.error('error in redis', err);
});

await client.connect();

console.log('Connected to Redis');

export default client;
