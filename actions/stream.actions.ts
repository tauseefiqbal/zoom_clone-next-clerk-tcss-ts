'use server';

import { currentUser } from '@clerk/nextjs/server';
import { StreamClient } from '@stream-io/node-sdk';

const STREAM_API_KEY = process.env.NEXT_PUBLIC_STREAM_API_KEY;
const STREAM_API_SECRET = process.env.STREAM_SECRET_KEY;

export const tokenProvider = async () => {
  const user = await currentUser();

  if (!user) throw new Error('User is not authenticated');
  if (!STREAM_API_KEY) throw new Error('Stream API key secret is missing');
  if (!STREAM_API_SECRET) throw new Error('Stream API secret is missing');

  const streamClient = new StreamClient(STREAM_API_KEY, STREAM_API_SECRET);

  const expirationTime = Math.floor(Date.now() / 1000) + 3600;
  const issuedAt = Math.floor(Date.now() / 1000) - 60;

  const token = streamClient.createToken(user.id, expirationTime, issuedAt);

  return token;
};

export const deleteRecording = async ({
  callId,
  callType,
  filename,
}: {
  callId: string;
  callType: string;
  filename: string;
}) => {
  const user = await currentUser();

  if (!user) throw new Error('User is not authenticated');
  if (!STREAM_API_KEY) throw new Error('Stream API key secret is missing');
  if (!STREAM_API_SECRET) throw new Error('Stream API secret is missing');

  const streamClient = new StreamClient(STREAM_API_KEY, STREAM_API_SECRET);

  const call = streamClient.video.call(callType, callId);

  // The client-side CallRecording type has no `session` field, so look up
  // the session id on the server by matching the filename.
  const { recordings } = await call.listRecordings();

  const recording = recordings.find((item) => item.filename === filename);

  if (!recording) {
    throw new Error(`Recording not found: ${filename}`);
  }

  await call.deleteRecording({
    session: recording.session_id,
    filename: recording.filename,
  });
};
