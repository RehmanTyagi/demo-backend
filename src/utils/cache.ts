import mongoose from 'mongoose';
import redis from '@/db/redis';

const exec = mongoose.Query.prototype.exec;

mongoose.Query.prototype.cache = function (options = {}) {
  this.isCaching = true;
  this.hashKey = options.key || 'default';
  return this;
};

mongoose.Query.prototype.exec = async function () {
  console.log('I am about to run a query');

  if (!this.isCaching) {
    return exec.apply(this, arguments as any);
  }

  const key = JSON.stringify(Object.assign({}, this.getQuery(), { collection: this.model.collection.name }));

  // check we have cached
  const cache = await redis.hGet(this.hashKey, key);

  // if we do return
  if (cache) {
    console.log('from cached');
    const doc = JSON.parse(cache);
    return Array.isArray(doc) ? doc.map((d) => new this.model(d)) : new this.model(doc);
  }

  // if not cache the results
  const result = await exec.apply(this, arguments as any);

  await redis.hSetEx(this.hashKey, { [key]: JSON.stringify(result) }, { expiration: { type: 'EX', value: 60 } });

  console.log('from mongodb');
  return result;
};

export async function clearHash(hashKey: string) {
  await redis.del(hashKey);
}
