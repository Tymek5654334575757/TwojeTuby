import React from 'react';
import {Composition} from 'remotion';
import {CARD, CTA_FRAMES} from './zkit';
import {Z1, Z1S, Z1V, Z1_FRAMES, Z1S_SCENE} from './Z1';
import {Z2, Z2S, Z2V, Z2_FRAMES, Z2S_SCENE} from './Z2';
import {Z3, Z3S, Z3V, Z3_FRAMES, Z3S_SCENE} from './Z3';
import {Z4, Z4S, Z4V, Z4_FRAMES, Z4S_SCENE} from './Z4';
import {Z5, Z5S, Z5V, Z5_FRAMES, Z5S_SCENE} from './Z5';
import {ZHak, HAK_FRAMES, ZZ, Z_FRAMES, ZFinal, FINAL_FRAMES} from './ZEnds';
import {ZThumbA, ZThumbB, ZThumbC} from './ZThumb';
import {Still} from 'remotion';

const H = {width: 1920, height: 1080, fps: 30};
const V = {width: 1080, height: 1920, fps: 30};
const P: [string, React.FC, React.FC, React.FC, number, number][] = [
	['Z1', Z1, Z1S, Z1V, Z1_FRAMES, Z1S_SCENE],
	['Z2', Z2, Z2S, Z2V, Z2_FRAMES, Z2S_SCENE],
	['Z3', Z3, Z3S, Z3V, Z3_FRAMES, Z3S_SCENE],
	['Z4', Z4, Z4S, Z4V, Z4_FRAMES, Z4S_SCENE],
	['Z5', Z5, Z5S, Z5V, Z5_FRAMES, Z5S_SCENE],
];

export const ZRoot: React.FC = () => (
	<>
		<Composition id="ZHak" component={ZHak} durationInFrames={HAK_FRAMES} {...H} />
		<Composition id="ZZ" component={ZZ} durationInFrames={Z_FRAMES} {...H} />
		<Composition id="ZFinal" component={ZFinal} durationInFrames={FINAL_FRAMES} {...H} />
		{P.map(([id, F, S, VV, fr, sc]) => (
			<React.Fragment key={id}>
				<Composition id={id} component={F} durationInFrames={CARD + fr} {...H} />
				<Composition id={`${id}V`} component={VV} durationInFrames={fr} {...V} />
				<Composition id={`${id}S`} component={S} durationInFrames={sc + CTA_FRAMES} {...V} />
			</React.Fragment>
		))}
		<Still id="ZThumbA" component={ZThumbA} width={1280} height={720} />
		<Still id="ZThumbB" component={ZThumbB} width={1280} height={720} />
		<Still id="ZThumbC" component={ZThumbC} width={1280} height={720} />
	</>
);
