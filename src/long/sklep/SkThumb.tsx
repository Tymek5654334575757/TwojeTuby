// Miniatury filmu „5 sztuczek, przez które w sklepie wydajesz więcej” (1280×720), trzy koncepcje do testu A/B w YouTube Studio.
// A: metka 39,99 z zakreśloną dziewiątką, „TO JUŻ 40 ZŁ”. B: marionetka z koszykiem na pięciu sznurkach, „KTO TU WYBIERA?”.
// C: trzy kubki kawy 9 / 12 / 13 zł, środkowy zakreślony, „ŚREDNIA TO PUŁAPKA”.
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, delayRender, continueRender} from 'remotion';
import '@fontsource/caveat/700.css';
import {C, Paper, Rough} from '../../kit/sketch';
import {Hero, G, PriceTag, SC} from '../manip/mkit';
import {Basket, Cup, Dress, Duck} from './skit';

const useFont = () => {
	const [h] = useState(() => delayRender('font'));
	useEffect(() => {
		document.fonts.load('700 80px Caveat', 'ĄĆĘŁŃÓŚŹŻąćęłńóśźż?!0123456789,').then(() => continueRender(h));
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

export const SkThumbA: React.FC = () => (
	<Frame>
		<G x={360} y={380} s={2.1} r={-8}>
			<PriceTag text="39,99" w={300} size={96} />
		</G>
		<Rough shape={{t: 'ellipse', cx: 515, cy: 360, w: 270, h: 190}} o={{strokeWidth: 12, stroke: C.red}} seed={21} />
		<Big text="TO JUŻ" x={960} y={300} size={160} fill={C.paper} rot={-4} />
		<Big text="40 ZŁ" x={960} y={480} size={200} fill={C.red} rot={-4} />
	</Frame>
);

export const SkThumbB: React.FC = () => (
	<Frame>
		<Rough shape={{t: 'line', x1: 170, y1: 40, x2: 570, y2: 40}} o={{strokeWidth: 16, stroke: '#8A5A2B'}} seed={3} />
		<Rough shape={{t: 'line', x1: 370, y1: -40, x2: 370, y2: 110}} o={{strokeWidth: 16, stroke: '#8A5A2B'}} seed={4} />
		<Hero x={330} y={690} s={1.65} seed={540} mood="worry" arms="shrug" top={40} strings={(['head', 'l', 'r', 'lf', 'rf'] as const).map((at, k) => ({c: SC[k], at, p: 1, dx: [0, -40, 40, -30, 30][k]}))} />
		<G x={560} y={600} s={1.05}>
			<Basket w={260}>
				<G x={-60} y={-110} s={0.7}>
					<Duck />
				</G>
				<G x={50} y={-100} s={0.55}>
					<Dress />
				</G>
			</Basket>
		</G>
		<Big text="KTO TU" x={960} y={300} size={170} fill={C.paper} rot={-4} />
		<Big text="WYBIERA?" x={960} y={470} size={150} fill={C.red} rot={-4} />
	</Frame>
);

export const SkThumbC: React.FC = () => (
	<Frame>
		{[
			[130, 150, '9 zł'],
			[330, 230, '12 zł'],
			[550, 280, '13 zł'],
		].map(([x, h, t], k) => (
			<G key={k} x={x as number} y={640} s={1.25}>
				<Cup h={h as number} label={t as string} seed={1350 + k * 7} />
			</G>
		))}
		<Rough shape={{t: 'ellipse', cx: 330, cy: 470, w: 260, h: 420}} o={{strokeWidth: 12, stroke: C.red}} seed={33} />
		<Big text="ŚREDNIA" x={960} y={300} size={150} fill={C.paper} rot={-4} />
		<Big text="TO PUŁAPKA" x={955} y={450} size={112} fill={C.red} rot={-4} />
	</Frame>
);
