// Miniatury „5 sztuczek, przez które płacisz więcej” (1280×720), trzy koncepcje do testu A/B.
// A: paragon z dopisanymi opłatami, „+46 ZŁ?”. B: marionetka przy przycisku „zapłać”, „KTO KLIKNĄŁ?”.
// C: okienko zaznaczone z góry, „NIE TY TO ZAZNACZYŁEŚ”.
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, delayRender, continueRender} from 'remotion';
import '@fontsource/caveat/700.css';
import {C, Paper, Rough} from '../../kit/sketch';
import {Hero, G, SC} from '../manip/mkit';
import {Receipt, Btn, Box, Card, Cursor} from './pkit';

const useFont = () => {
	const [h] = useState(() => delayRender('font'));
	useEffect(() => {
		document.fonts.load('700 80px Caveat', 'ĄĆĘŁŃÓŚŹŻąćęłńóśźż?!0123456789,+').then(() => continueRender(h));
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

export const PlThumbA: React.FC = () => (
	<Frame>
		<G x={330} y={60} s={1.35} r={-5}>
			<Receipt w={420} rows={[['bilet', '199 zł', 1], ['opłata', '+25 zł', 1, C.red], ['obsługa', '+9 zł', 1, C.red], ['dostawa', '+12 zł', 1, C.red]]} total="245 zł" totalP={1} />
		</G>
		<Big text="SKĄD" x={940} y={300} size={170} fill={C.paper} rot={-4} />
		<Big text="+46 ZŁ?" x={940} y={480} size={170} fill={C.red} rot={-4} />
	</Frame>
);

export const PlThumbB: React.FC = () => (
	<Frame>
		<Rough shape={{t: 'line', x1: 170, y1: 40, x2: 570, y2: 40}} o={{strokeWidth: 16, stroke: '#8A5A2B'}} seed={3} />
		<Rough shape={{t: 'line', x1: 370, y1: -40, x2: 370, y2: 110}} o={{strokeWidth: 16, stroke: '#8A5A2B'}} seed={4} />
		<Hero x={300} y={690} s={1.65} seed={540} mood="worry" arms="point" top={40} strings={(['head', 'l', 'r', 'lf', 'rf'] as const).map((at, k) => ({c: SC[k], at, p: 1, dx: [0, -40, 40, -30, 30][k]}))} />
		<G x={540} y={560} s={1.2}>
			<Btn text="zapłać" size={60} />
		</G>
		<Cursor x={580} y={570} s={1.4} />
		<Big text="KTO" x={1000} y={300} size={180} fill={C.paper} rot={-4} />
		<Big text="KLIKNĄŁ?" x={960} y={470} size={128} fill={C.red} rot={-4} />
	</Frame>
);

export const PlThumbC: React.FC = () => (
	<Frame>
		<G x={330} y={360} s={4.2} r={-6}>
			<Box d={80} p={1} />
		</G>
		<G x={520} y={600} s={1.2} r={-12}>
			<Card w={260} />
		</G>
		<Big text="NIE TY" x={930} y={280} size={170} fill={C.paper} rot={-4} />
		<Big text="TO ZAZNACZYŁEŚ" x={900} y={440} size={100} fill={C.red} rot={-4} />
	</Frame>
);
