import React from 'react';
import {Composition, Still} from 'remotion';
import {PlThumbA, PlThumbB, PlThumbC} from './PlThumb';
import {CARD, CTA_FRAMES} from './pkit';
import {Pl1, Pl1S, P1_FRAMES, P1S_SCENE} from './Pl1';
import {Pl2, Pl2S, P2_FRAMES, P2S_SCENE} from './Pl2';
import {Pl3, Pl3S, P3_FRAMES, P3S_SCENE} from './Pl3';
import {Pl4, Pl4S, P4_FRAMES, P4S_SCENE} from './Pl4';
import {Pl5, Pl5S, P5_FRAMES, P5S_SCENE} from './Pl5';
import {PlHak, HAK_FRAMES, PlZ, Z_FRAMES, PlFinal, FINAL_FRAMES} from './PlEnds';

const H = {width: 1920, height: 1080, fps: 30};
const V = {width: 1080, height: 1920, fps: 30};

export const PlRoot: React.FC = () => (
	<>
		<Composition id="PlHak" component={PlHak} durationInFrames={HAK_FRAMES} {...H} />
		<Composition id="PlZ" component={PlZ} durationInFrames={Z_FRAMES} {...H} />
		<Composition id="PlFinal" component={PlFinal} durationInFrames={FINAL_FRAMES} {...H} />
		<Composition id="Pl1" component={Pl1} durationInFrames={CARD + P1_FRAMES} {...H} />
		<Composition id="Pl1S" component={Pl1S} durationInFrames={P1S_SCENE + CTA_FRAMES} {...V} />
		<Composition id="Pl2" component={Pl2} durationInFrames={CARD + P2_FRAMES} {...H} />
		<Composition id="Pl2S" component={Pl2S} durationInFrames={P2S_SCENE + CTA_FRAMES} {...V} />
		<Composition id="Pl3" component={Pl3} durationInFrames={CARD + P3_FRAMES} {...H} />
		<Composition id="Pl3S" component={Pl3S} durationInFrames={P3S_SCENE + CTA_FRAMES} {...V} />
		<Composition id="Pl4" component={Pl4} durationInFrames={CARD + P4_FRAMES} {...H} />
		<Composition id="Pl4S" component={Pl4S} durationInFrames={P4S_SCENE + CTA_FRAMES} {...V} />
		<Composition id="Pl5" component={Pl5} durationInFrames={CARD + P5_FRAMES} {...H} />
		<Composition id="Pl5S" component={Pl5S} durationInFrames={P5S_SCENE + CTA_FRAMES} {...V} />
		<Still id="PlThumbA" component={PlThumbA} width={1280} height={720} />
		<Still id="PlThumbB" component={PlThumbB} width={1280} height={720} />
		<Still id="PlThumbC" component={PlThumbC} width={1280} height={720} />
	</>
);
