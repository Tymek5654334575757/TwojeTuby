// Miniatury „Historia Nokii” (1280×720), trzy koncepcje do testu A/B.
// A: pęknięta korona nad telefonem-cegłą, „KRÓL UPADŁ”. B: kalosz → telefon → maszt, „OD KALOSZY…”. C: płonąca platforma, „PŁONĄCA PLATFORMA”.
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, delayRender, continueRender} from 'remotion';
import {P, G, Boot, Brick, Mast, Rig, NBLUE} from './nkit';

const useFont = () => {
	const [h] = useState(() => delayRender('font'));
	useEffect(() => {
		document.fonts.load("800 80px 'Baloo 2'", 'ĄĆĘŁŃÓŚŹŻąćęłńóśźż?!…').then(() => continueRender(h));
	}, [h]);
};
const Frame: React.FC<{bg?: string; children: React.ReactNode}> = ({bg = P.navy, children}) => {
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

export const NkThumbA: React.FC = () => (
	<Frame>
		<rect x={0} y={560} width={1280} height={160} fill="#162130" />
		<G x={330} y={420} s={1.1} r={-8}>
			<Brick w={200} shell={NBLUE} antenna />
		</G>
		<G x={330} y={150} s={1.4} r={18}>
			<path d="M -80 0 L -90 -90 L -40 -40 L 0 -110 L 40 -40 L 90 -90 L 80 0 Z" fill={P.gold} stroke={P.navy} strokeWidth={6} strokeLinejoin="round" />
			<path d="M 0 -110 L -10 -50 L 10 -30 L -6 0" stroke={P.navy} strokeWidth={6} fill="none" />
		</G>
		<Big text="KRÓL" x={900} y={310} size={170} fill={P.gold} />
		<Big text="UPADŁ" x={900} y={480} size={170} fill={P.bg} />
	</Frame>
);

export const NkThumbB: React.FC = () => (
	<Frame bg={P.bg}>
		<G x={170} y={560} s={1.6}>
			<Boot w={120} />
		</G>
		<text x={330} y={470} fontSize={120} fontWeight={800} fill={P.navy}>→</text>
		<G x={560} y={400} s={0.8}>
			<Brick w={200} shell={NBLUE} />
		</G>
		<text x={680} y={470} fontSize={120} fontWeight={800} fill={P.navy}>→</text>
		<G x={890} y={620} s={0.9}>
			<Mast h={460} f={10} />
		</G>
		<Big text="OD KALOSZY" x={640} y={130} size={110} fill={P.red} />
		<Big text="DO 5G" x={1110} y={440} size={96} fill={NBLUE} />
	</Frame>
);

export const NkThumbC: React.FC = () => (
	<Frame>
		<G x={280} y={640} s={0.95}>
			<Rig w={420} f={7} fire={1.3} />
		</G>
		<Big text="PŁONĄCA" x={930} y={300} size={140} fill={P.red} />
		<Big text="PLATFORMA" x={930} y={450} size={120} fill={P.bg} />
	</Frame>
);
