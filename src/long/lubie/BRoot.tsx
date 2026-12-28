import React from 'react';
import {Composition, Still} from 'remotion';
import {CARD, CTA_FRAMES} from './lbkit';
import {B1} from './B1';
import {B2} from './B2';
import {B3} from './B3';
import {B4} from './B4';
import {B5} from './B5';
import {BHak, HAK_FRAMES, BZ, Z_FRAMES, BFinal, FINAL_FRAMES} from './BEnds';
import {BThumbA, BThumbB, BThumbC} from './BThumb';

const H = {width: 1920, height: 1080, fps: 30};
const V = {width: 1080, height: 1920, fps: 30};
export const BRoot: React.FC = () => (
	<>
		<Composition id="BHak" component={BHak} durationInFrames={HAK_FRAMES} {...H} />
		<Composition id="BZ" component={BZ} durationInFrames={Z_FRAMES} {...H} />
		<Composition id="BFinal" component={BFinal} durationInFrames={FINAL_FRAMES} {...H} />
		{[B1, B2, B3, B4, B5].map((b, k) => (
			<React.Fragment key={k}>
				<Composition id={`B${k + 1}`} component={b.Film} durationInFrames={CARD + b.frames} {...H} />
				<Composition id={`B${k + 1}V`} component={b.Vert} durationInFrames={b.frames} {...V} />
				<Composition id={`B${k + 1}S`} component={b.Short} durationInFrames={b.scene + CTA_FRAMES} {...V} />
			</React.Fragment>
		))}
		<Still id="BThumbA" component={BThumbA} width={1280} height={720} />
		<Still id="BThumbB" component={BThumbB} width={1280} height={720} />
		<Still id="BThumbC" component={BThumbC} width={1280} height={720} />
	</>
);
