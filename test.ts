const worker = new Worker(
  new URL('livekit-client/e2ee-worker', 'https://meet.gopalnd.cloud/app/rooms'),
);

console.log(worker);