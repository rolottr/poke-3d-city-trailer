import React from 'react';
import { Composition } from 'remotion';
import { Trailer, TOTAL } from './Trailer';
import { Trailer2, Scene2 } from './Trailer2';
import { Vertical, verticalOf } from './Vertical';

const Vertical2 = verticalOf(Scene2);

export const Root: React.FC = () => (
  <>
    {/* cut 1 (kept as delivered) */}
    <Composition id="Trailer" component={Trailer} durationInFrames={TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="TrailerVertical" component={Vertical} durationInFrames={TOTAL} fps={30} width={1080} height={1920} />
    {/* cut 2 */}
    <Composition id="Trailer2" component={Trailer2} durationInFrames={TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="Trailer2Vertical" component={Vertical2} durationInFrames={TOTAL} fps={30} width={1080} height={1920} />
  </>
);
