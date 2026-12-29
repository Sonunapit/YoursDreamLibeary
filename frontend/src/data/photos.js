export const photos = [
  ['building', 'Library building'],
  ['entrance', 'Main entrance'],
  ['boys-day', 'Boys hall, din me'],
  ['boys-night', 'Boys hall, raat me'],
  ['girls-hall', 'Girls hall'],
  ['washroom', 'Boys aur girls washroom'],
  ['parking', 'Parking'],
  ['event', 'Library event'],
].map(([file, title]) => ({ src: `/gallery/${file}.jpg`, title }));
