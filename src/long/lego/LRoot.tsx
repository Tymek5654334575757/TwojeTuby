import React from 'react';
import {Composition, Still} from 'remotion';
import {CTA_FRAMES} from './lkit';
import {L1, L1S, L1V, L1_FRAMES, L1S_SCENE} from './L1';
import {L2, L2V, L2_FRAMES} from './L2';
import {L3, L3S, L3V, L3_FRAMES, L3S_SCENE} from './L3';
import {L4, L4V, L4_FRAMES} from './L4';
import {L5, L5S, L5V, L5_FRAMES, L5S_SCENE} from './L5';
import {L6, L6S, L6V, L6_FRAMES, L6S_SCENE} from './L6';
import {L7, L7S, L7V, L7_FRAMES, L7S_SCENE} from './L7';
import {LHak, HAK_FRAMES, LZb, Z_FRAMES, LFinal, FINAL_FRAMES} from './LEnds';
import {LThumbA, LThumbB, LThumbC} from './LThumb';

const H = {width: 1920, height: 1080, fps: 30};
const V = {width: 1080, height: 1920, fps: 30};
const P: [string, React.FC, React.FC, number][] = [
	['L1', L1, L1V, L1_FRAMES],
	['L2', L2, L2V, L2_FRAMES],
	['L3', L3, L3V, L3_FRAMES],
	['L4', L4, L4V, L4_FRAMES],
	['L5', L5, L5V, L5_FRAMES],
	['L6', L6, L6V, L6_FRAMES],
	['L7', L7, L7V, L7_FRAMES],
];
const S: [string, React.FC, number][] = [
	['L1S', L1S, L1S_SCENE],
	['L3S', L3S, L3S_SCENE],
	['L5S', L5S, L5S_SCENE],
	['L6S', L6S, L6S_SCENE],
	['L7S', L7S, L7S_SCENE],
];

export const LRoot: React.FC = () => (
	<>
		<Composition id="LHak" component={LHak} durationInFrames={HAK_FRAMES} {...H} />
		<Composition id="LZ" component={LZb} durationInFrames={Z_FRAMES} {...H} />
		<Composition id="LFinal" component={LFinal} durationInFrames={FINAL_FRAMES} {...H} />
		{P.map(([id, F, VV, fr]) => (
			<React.Fragment key={id}>
				<Composition id={id} component={F} durationInFrames={fr} {...H} />
				<Composition id={`${id}V`} component={VV} durationInFrames={fr} {...V} />
			</React.Fragment>
		))}
		{S.map(([id, C, sc]) => (
			<Composition key={id} id={id} component={C} durationInFrames={sc + CTA_FRAMES} {...V} />
		))}
		<Still id="LThumbA" component={LThumbA} width={1280} height={720} />
		<Still id="LThumbB" component={LThumbB} width={1280} height={720} />
		<Still id="LThumbC" component={LThumbC} width={1280} height={720} />
	</>
);
