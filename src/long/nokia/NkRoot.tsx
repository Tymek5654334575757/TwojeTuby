import React from 'react';
import {Composition, Still} from 'remotion';
import {NkThumbA, NkThumbB, NkThumbC, NkThumbD, NkThumbE} from './NkThumb';
import {CTA_FRAMES} from './nkit';
import {Nk1, N1_FRAMES} from './Nk1';
import {Nk2, Nk2S, N2_FRAMES, N2S_SCENE} from './Nk2';
import {Nk3, Nk3S, N3_FRAMES, N3S_SCENE} from './Nk3';
import {Nk3b, Nk3bS, N3B_FRAMES, N3BS_SCENE} from './Nk3b';
import {Nk4, Nk4S, N4_FRAMES, N4S_SCENE} from './Nk4';
import {Nk5, Nk5S, N5_FRAMES, N5S_SCENE} from './Nk5';
import {Nk6, N6_FRAMES} from './Nk6';
import {NkHak, HAK_FRAMES, NkZ, Z_FRAMES, NkFinal, FINAL_FRAMES} from './NkEnds';

const H = {width: 1920, height: 1080, fps: 30};
const V = {width: 1080, height: 1920, fps: 30};

export const NkRoot: React.FC = () => (
	<>
		<Composition id="NkHak" component={NkHak} durationInFrames={HAK_FRAMES} {...H} />
		<Composition id="Nk1" component={Nk1} durationInFrames={N1_FRAMES} {...H} />
		<Composition id="Nk2" component={Nk2} durationInFrames={N2_FRAMES} {...H} />
		<Composition id="Nk3" component={Nk3} durationInFrames={N3_FRAMES} {...H} />
		<Composition id="Nk3b" component={Nk3b} durationInFrames={N3B_FRAMES} {...H} />
		<Composition id="NkZ" component={NkZ} durationInFrames={Z_FRAMES} {...H} />
		<Composition id="Nk4" component={Nk4} durationInFrames={N4_FRAMES} {...H} />
		<Composition id="Nk5" component={Nk5} durationInFrames={N5_FRAMES} {...H} />
		<Composition id="Nk6" component={Nk6} durationInFrames={N6_FRAMES} {...H} />
		<Composition id="NkFinal" component={NkFinal} durationInFrames={FINAL_FRAMES} {...H} />
		<Composition id="Nk2S" component={Nk2S} durationInFrames={N2S_SCENE + CTA_FRAMES} {...V} />
		<Composition id="Nk3S" component={Nk3S} durationInFrames={N3S_SCENE + CTA_FRAMES} {...V} />
		<Composition id="Nk3bS" component={Nk3bS} durationInFrames={N3BS_SCENE + CTA_FRAMES} {...V} />
		<Composition id="Nk4S" component={Nk4S} durationInFrames={N4S_SCENE + CTA_FRAMES} {...V} />
		<Composition id="Nk5S" component={Nk5S} durationInFrames={N5S_SCENE + CTA_FRAMES} {...V} />
		<Still id="NkThumbA" component={NkThumbA} width={1280} height={720} />
		<Still id="NkThumbB" component={NkThumbB} width={1280} height={720} />
		<Still id="NkThumbC" component={NkThumbC} width={1280} height={720} />
		<Still id="NkThumbD" component={NkThumbD} width={1280} height={720} />
		<Still id="NkThumbE" component={NkThumbE} width={1280} height={720} />
	</>
);
