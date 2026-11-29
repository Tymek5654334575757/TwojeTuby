import React from 'react';
import {Composition, Still} from 'remotion';
import {CARD, CTA_FRAMES} from './skit';
import {SkS1, SkS1S, S1_FRAMES, S1S_SCENE} from './SkS1';
import {SkS2, SkS2S, S2_FRAMES, S2S_SCENE} from './SkS2';
import {SkS3, SkS3S, S3_FRAMES, S3S_SCENE} from './SkS3';
import {SkS4, SkS4S, S4_FRAMES, S4S_SCENE} from './SkS4';
import {SkS5, SkS5S, S5_FRAMES, S5S_SCENE} from './SkS5';
import {SkThumbA, SkThumbB, SkThumbC} from './SkThumb';
import {SkHak, HAK_FRAMES, SkZ, Z_FRAMES, SkFinal, FINAL_FRAMES} from './SkEnds';

const H = {width: 1920, height: 1080, fps: 30};
const V = {width: 1080, height: 1920, fps: 30};

export const SkRoot: React.FC = () => (
	<>
		<Composition id="SkHak" component={SkHak} durationInFrames={HAK_FRAMES} {...H} />
		<Composition id="SkZ" component={SkZ} durationInFrames={Z_FRAMES} {...H} />
		<Composition id="SkFinal" component={SkFinal} durationInFrames={FINAL_FRAMES} {...H} />
		<Composition id="SkS1" component={SkS1} durationInFrames={CARD + S1_FRAMES} {...H} />
		<Composition id="SkS1S" component={SkS1S} durationInFrames={S1S_SCENE + CTA_FRAMES} {...V} />
		<Composition id="SkS2" component={SkS2} durationInFrames={CARD + S2_FRAMES} {...H} />
		<Composition id="SkS2S" component={SkS2S} durationInFrames={S2S_SCENE + CTA_FRAMES} {...V} />
		<Composition id="SkS3" component={SkS3} durationInFrames={CARD + S3_FRAMES} {...H} />
		<Composition id="SkS3S" component={SkS3S} durationInFrames={S3S_SCENE + CTA_FRAMES} {...V} />
		<Composition id="SkS4" component={SkS4} durationInFrames={CARD + S4_FRAMES} {...H} />
		<Composition id="SkS4S" component={SkS4S} durationInFrames={S4S_SCENE + CTA_FRAMES} {...V} />
		<Composition id="SkS5" component={SkS5} durationInFrames={CARD + S5_FRAMES} {...H} />
		<Composition id="SkS5S" component={SkS5S} durationInFrames={S5S_SCENE + CTA_FRAMES} {...V} />
		<Still id="SkThumbA" component={SkThumbA} width={1280} height={720} />
		<Still id="SkThumbB" component={SkThumbB} width={1280} height={720} />
		<Still id="SkThumbC" component={SkThumbC} width={1280} height={720} />
	</>
);
