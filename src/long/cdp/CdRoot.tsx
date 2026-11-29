import React from 'react';
import {Composition, Still} from 'remotion';
import {CdThumbA, CdThumbB, CdThumbC} from './CdThumb';
import {CTA_FRAMES} from './cdkit';
import {Cd1, Cd1S, C1_FRAMES, C1S_SCENE} from './Cd1';
import {Cd2, Cd2S, C2_FRAMES, C2S_SCENE} from './Cd2';
import {Cd3, Cd3S, C3_FRAMES, C3S_SCENE} from './Cd3';
import {Cd4, Cd4S, C4_FRAMES, C4S_SCENE} from './Cd4';
import {Cd5, Cd5S, C5_FRAMES, C5S_SCENE} from './Cd5';
import {CdHak, CdZ, CdFinal, HAK_FRAMES, Z_FRAMES, FINAL_FRAMES} from './CdEnds';

const H = {width: 1920, height: 1080, fps: 30};
const V = {width: 1080, height: 1920, fps: 30};

export const CdRoot: React.FC = () => (
	<>
		<Composition id="CdHak" component={CdHak} durationInFrames={HAK_FRAMES} {...H} />
		<Composition id="Cd1" component={Cd1} durationInFrames={C1_FRAMES} {...H} />
		<Composition id="Cd2" component={Cd2} durationInFrames={C2_FRAMES} {...H} />
		<Composition id="Cd3" component={Cd3} durationInFrames={C3_FRAMES} {...H} />
		<Composition id="CdZ" component={CdZ} durationInFrames={Z_FRAMES} {...H} />
		<Composition id="Cd4" component={Cd4} durationInFrames={C4_FRAMES} {...H} />
		<Composition id="Cd5" component={Cd5} durationInFrames={C5_FRAMES} {...H} />
		<Composition id="CdFinal" component={CdFinal} durationInFrames={FINAL_FRAMES} {...H} />
		<Composition id="Cd1S" component={Cd1S} durationInFrames={C1S_SCENE + CTA_FRAMES} {...V} />
		<Composition id="Cd2S" component={Cd2S} durationInFrames={C2S_SCENE + CTA_FRAMES} {...V} />
		<Composition id="Cd3S" component={Cd3S} durationInFrames={C3S_SCENE + CTA_FRAMES} {...V} />
		<Composition id="Cd4S" component={Cd4S} durationInFrames={C4S_SCENE + CTA_FRAMES} {...V} />
		<Composition id="Cd5S" component={Cd5S} durationInFrames={C5S_SCENE + CTA_FRAMES} {...V} />
		<Still id="CdThumbA" component={CdThumbA} width={1280} height={720} />
		<Still id="CdThumbB" component={CdThumbB} width={1280} height={720} />
		<Still id="CdThumbC" component={CdThumbC} width={1280} height={720} />
	</>
);
