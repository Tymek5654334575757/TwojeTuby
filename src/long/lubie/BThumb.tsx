// Miniatury „5 sztuczek, po których lubisz obcego” (1280×720), trzy koncepcje do testu A/B.
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, delayRender, continueRender} from 'remotion';
import '@fontsource/caveat/700.css';
import {C, Paper, Rough} from '../../kit/sketch';
import {Hero, Other, G, Say, Heart} from '../manip/mkit';

const Frame: React.FC<{children: React.ReactNode}> = ({children}) => {
	const [h] = useState(() => delayRender('font'));
	useEffect(() => {
		document.fonts.load('700 80px Caveat', 'ĄĆĘŁŃÓŚŹŻąćęłńóśźż?!0123456789,„”').then(() => continueRender(h));
	}, [h]);
	return (
		<AbsoluteFill style={{background: C.paper}}>
			<svg width={1280} height={720} viewBox="0 0 1280 720"><Paper w={1280} h={720} />{children}</svg>
		</AbsoluteFill>
	);
};
const Big: React.FC<{text: string; x: number; y: number; size: number; fill: string}> = ({text, x, y, size, fill}) => (
	<g transform={`rotate(-4 ${x} ${y})`}>
		<text x={x} y={y} fontFamily="Caveat" fontWeight={700} fontSize={size} textAnchor="middle" fill={fill} stroke={C.ink} strokeWidth={size * 0.12} strokeLinejoin="round" paintOrder="stroke">{text}</text>
	</g>
);
export const BThumbA: React.FC = () => (
	<Frame>
		<Other x={270} y={690} s={1.75} seed={7701} hair="long" mood="grin" arms="reach" />
		<Say x={370} y={105} text="ja też!" size={110} h={170} tx={-60} ty={130} color={C.red} />
		<G x={560} y={420} s={0.9}><Heart /></G>
		<Big text="CZEMU" x={930} y={330} size={170} fill={C.paper} />
		<Big text="JĄ LUBISZ?" x={920} y={510} size={145} fill={C.red} />
	</Frame>
);
export const BThumbB: React.FC = () => (
	<Frame>
		<Rough shape={{t: 'line', x1: 330, y1: -10, x2: 330, y2: 330}} o={{strokeWidth: 10}} seed={31} />
		<G x={330} y={400} s={2.7} r={-6}><Heart /></G>
		<Rough shape={{t: 'path', d: 'M 330 300 L 330 560 C 330 690 480 690 480 560 M 480 560 L 440 600 M 480 560 L 505 605'}} o={{strokeWidth: 18}} seed={32} />
		<Big text="NIE UFAJ" x={930} y={310} size={150} fill={C.paper} />
		<Big text="SYMPATII" x={930} y={480} size={160} fill={C.red} />
	</Frame>
);
export const BThumbC: React.FC = () => (
	<Frame>
		<Hero x={280} y={690} s={1.75} seed={540} mood="smile" arms="down" top={20} strings={(['head', 'l', 'r'] as const).map((at, k) => ({c: C.red, at, p: 1, dx: [0, -50, 50][k]}))} />
		<G x={280} y={70} s={1.1}><Heart /></G>
		<Big text="OBCY" x={930} y={310} size={190} fill={C.paper} />
		<Big text="STERUJE TOBĄ" x={900} y={480} size={120} fill={C.red} />
	</Frame>
);
