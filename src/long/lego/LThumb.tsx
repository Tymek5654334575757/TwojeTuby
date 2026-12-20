// Miniatury „Historia LEGO” (1280×720), trzy koncepcje do testu A/B.
// A: pęknięty klocek, „LEGO / PRAWIE ZBANKRUTOWAŁO”. B: drewniana kaczka i wieża klocków, „OD STOLARZA DO NR 1”. C: płonąca platforma i klocek, „1 MLN $ STRATY DZIENNIE”.
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, delayRender, continueRender} from 'remotion';
import {P, G, Rig} from './lkit';
import {Brick2, Stack, Duck, LRED, LYEL} from './lkit';

const useFont = () => {
	const [h] = useState(() => delayRender('font'));
	useEffect(() => {
		document.fonts.load("800 80px 'Baloo 2'", 'ĄĆĘŁŃÓŚŹŻąćęłńóśźż?!…$').then(() => continueRender(h));
	}, [h]);
};
const Frame: React.FC<{bg?: string; children: React.ReactNode}> = ({bg = '#1B2636', children}) => {
	useFont();
	return (
		<AbsoluteFill style={{background: bg}}>
			<svg width={1280} height={720} viewBox="0 0 1280 720">
				{children}
			</svg>
		</AbsoluteFill>
	);
};
const Big: React.FC<{text: string; x: number; y: number; size: number; fill: string}> = ({text, x, y, size, fill}) => (
	<text x={x} y={y} fontFamily="'Baloo 2'" fontWeight={800} fontSize={size} textAnchor="middle" fill={fill} stroke={P.navy} strokeWidth={size * 0.1} strokeLinejoin="round" paintOrder="stroke">
		{text}
	</text>
);

export const LThumbA: React.FC = () => (
	<Frame>
		<circle cx={320} cy={400} r={280} fill={LRED} opacity={0.35} />
		<G x={330} y={520} s={1.7} r={-8}>
			<Brick2 w={240} color={LRED} />
			<path d="M -40 -118 L -5 -80 L -30 -50 L 10 -20 L -10 0" stroke={P.white} strokeWidth={8} fill="none" strokeLinejoin="round" />
		</G>
		<Big text="LEGO" x={880} y={310} size={210} fill={LYEL} />
		<Big text="PRAWIE" x={880} y={450} size={100} fill={P.white} />
		<Big text="ZBANKRUTOWAŁO" x={880} y={560} size={86} fill={P.white} />
	</Frame>
);

export const LThumbB: React.FC = () => (
	<Frame>
		<G x={250} y={640} s={1.4}>
			<Duck w={220} />
		</G>
		<G x={500} y={660} s={0.85}>
			<Stack n={6} w={200} />
		</G>
		<Big text="LEGO" x={930} y={300} size={200} fill={LYEL} />
		<Big text="OD STOLARZA" x={930} y={440} size={92} fill={P.white} />
		<Big text="DO NR 1" x={930} y={550} size={92} fill={P.white} />
	</Frame>
);

export const LThumbC: React.FC = () => (
	<Frame>
		<G x={330} y={560} s={0.95}>
			<Rig w={420} f={10} fire={1.3} />
		</G>
		<G x={330} y={250} s={0.9} r={10}>
			<Brick2 w={240} color={LYEL} />
		</G>
		<Big text="PRAWIE" x={900} y={190} size={80} fill={P.white} />
		<Big text="−1 MLN $" x={900} y={340} size={160} fill={LRED} />
		<Big text="STRATY DZIENNIE" x={900} y={460} size={84} fill={P.white} />
		<Big text="historia LEGO" x={900} y={590} size={80} fill={LYEL} />
	</Frame>
);
