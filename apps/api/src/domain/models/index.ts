import mongoose from 'mongoose';

export * from './User.js';
export * from './Conversation.js';
export * from './Message.js';
export * from './Attachment.js';
export * from './DeviceKeys.js';
export * from './PushSubscription.js';

/**
 * Wait until every index declared on a schema exists. Mongoose builds them in the background
 * after connecting, so without this a fresh database takes writes before its unique indexes
 * (usernames, emails, per-conversation sequence numbers) are there to reject duplicates.
 */
export async function ensureIndexes(): Promise<void> {
  await Promise.all(mongoose.modelNames().map((name) => mongoose.model(name).init()));
}
