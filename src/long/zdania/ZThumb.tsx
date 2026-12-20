// Miniatury „5 zdań, po których trudno powiedzieć nie” (1280×720), trzy koncepcje do testu A/B.
// A: wielki dymek „bo”, „1 SŁOWO I MÓWISZ TAK”. B: marionetka i „ale nie musisz…”, „TRUDNO ODMÓWIĆ”. C: metka „300 groszy” i spirala, „CZEMU KUPIŁEŚ?”.
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, delayRender, continueRender} from 'remotion';
import '@fontsource/caveat/700.css';
import {C, Paper, Rough, Txt} from '../../kit/sketch';
import {Hero, G, SC, PriceTag, Say} from '../manip/mkit';
import {Swirl} from './zkit';

const useFont = () => {
	const [h] = useState(() => delayRender('font'));
	useEffect(() => {
		document.fonts.load('700 80px Caveat', 'ĄĆĘŁŃÓŚŹŻąćęłńóśźż?!0123456789,+„”').then(() => continueRender(h));
	}, [h]);
};
const Frame: React.FC<{children: React.ReactNode}> = ({children}) => {
	useFont();
	return (
		<AbsoluteFill style={{background: C.paper}}>
			<svg width={1280} height={720} viewBox="0 0 1280 720">
				<Paper w={1280} h={720} />
				{children}
			</svg>
		</AbsoluteFill>
	);
};
const Big: React.FC<{text: string; x: number; y: number; size: number; fill: string; rot?: number}> = ({text, x, y, size, fill, rot = 0}) => (
	<g transform={`rotate(${rot} ${x} ${y})`}>
		<text x={x} y={y} fontFamily="Caveat" fontWeight={700} fontSize={size} textAnchor="middle" fill={fill} stroke={C.ink} strokeWidth={size * 0.12} strokeLinejoin="round" paintOrder="stroke">
			{text}
		</text>
	</g>
);

export const ZThumbA: React.FC = () => (
	<Frame>
		<G x={330} y={330} s={1.45} r={-6}>
			<Rough shape={{t: 'path', d: 'M -200 -150 L 200 -150 L 200 90 L 20 90 L -70 170 L -60 90 L -200 90 Z'}} o={{fill: SC[0], fillStyle: 'solid', strokeWidth: 10}} seed={5101} />
			<Txt text="bo" x={0} y={44} size={230} color={C.red} seed={5102} />
		</G>
		<Big text="1 SŁOWO" x={930} y={300} size={160} fill={C.paper} rot={-4} />
		<Big text="I MÓWISZ TAK" x={900} y={470} size={118} fill={C.red} rot={-4} />
	</Frame>
);

export const ZThumbB: React.FC = () => (
	<Frame>
		<Rough shape={{t: 'line', x1: 130, y1: 40, x2: 530, y2: 40}} o={{strokeWidth: 16, stroke: '#8A5A2B'}} seed={3} />
		<Rough shape={{t: 'line', x1: 330, y1: -40, x2: 330, y2: 110}} o={{strokeWidth: 16, stroke: '#8A5A2B'}} seed={4} />
		<Hero x={300} y={690} s={1.65} seed={540} mood="smile" arms="down" top={40} strings={(['head', 'l', 'r', 'lf', 'rf'] as const).map((at, k) => ({c: SC[k], at, p: 1, dx: [0, -40, 40, -30, 30][k]}))} />
		<Say x={620} y={200} text="ale nie musisz…" size={64} tx={-120} ty={100} color={C.red} />
		<Big text="TRUDNO" x={960} y={430} size={160} fill={C.paper} rot={-4} />
		<Big text="ODMÓWIĆ" x={960} y={590} size={150} fill={C.red} rot={-4} />
	</Frame>
);

export const ZThumbC: React.FC = () => (
	<Frame>
		<G x={330} y={330} s={1.9} r={-8}>
			<PriceTag text="300 groszy" w={300} size={66} />
		</G>
		<G x={560} y={560} s={1}>
			<Swirl r={110} rot={30} />
		</G>
		<Big text="CZEMU" x={960} y={300} size={170} fill={C.paper} rot={-4} />
		<Big text="KUPIŁEŚ?" x={960} y={480} size={150} fill={C.red} rot={-4} />
	</Frame>
);
