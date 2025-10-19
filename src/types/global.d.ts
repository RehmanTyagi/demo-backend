interface CacheOptions {
  key?: string;
}

declare module 'mongoose' {
  interface Query {
    cache(options?: CacheOptions): this;
    isCaching?: boolean;
    hashKey: string;
  }
}

declare namespace Express {
  interface Request {
    user: { id: string };
  }
}
