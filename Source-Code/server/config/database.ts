export const MONGO_COLLECTIONS = {
  users: 'users',
  guides: 'guides',
  schemes: 'schemes',
  announcements: 'announcements',
  issueDrafts: 'issue_drafts',
  feedback: 'feedback',
  auditLogs: 'audit_logs',
} as const;

export interface MongoConnectionOptions {
  autoIndex: boolean;
  serverSelectionTimeoutMS: number;
  socketTimeoutMS: number;
  maxPoolSize: number;
}

const MONGO_URI_PATTERN = /^mongodb(\+srv)?:\/\/.+/i;

export function validateMongoUri(uri: string): boolean {
  return MONGO_URI_PATTERN.test(uri.trim());
}

export function buildMongoConnectionOptions(
  nodeEnv: 'development' | 'production' | 'test',
): MongoConnectionOptions {
  return {
    autoIndex: nodeEnv !== 'production',
    serverSelectionTimeoutMS: 8000,
    socketTimeoutMS: 15000,
    maxPoolSize: nodeEnv === 'production' ? 20 : 5,
  };
}
