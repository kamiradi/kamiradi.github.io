import { createHash } from 'node:crypto';
import { writeFile } from 'node:fs/promises';

const source = 'https://media.slid.es/videos/2436019/eQicRPXK/contact_fusion_new.mp4';
try {
  const response = await fetch(source, { signal: AbortSignal.timeout(90000) });
  if (!response.ok) throw new Error('HTTP ' + response.status);
  const video = Buffer.from(await response.arrayBuffer());
  if (createHash('sha256').update(video).digest('hex') !== '1166f6d8ec5f12b7ba57d3d2345b22306c7ffa6fa3dd83be4053d3f6d1a8e258') {
    throw new Error('Unexpected ContactFusion file');
  }
  await writeFile('dist/contact-fusion-new.mp4', video);
} catch (error) {
  console.warn('Using the Slides.com video fallback', error);
}
