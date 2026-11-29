// Miniatury filmu „Historia CD Projektu” (1280×720), trzy koncepcje do testu A/B w YouTube Studio.
// A: wykres wartości firmy z pikiem i spadkiem, metka „−20 MLD ZŁ”, napis „W TYDZIEŃ”.
// B: pirackie płyty na straganie → korona, „OD PIRATÓW DO MILIARDÓW”. C: pudełko gry z pękniętym i sklejonym sercem, „UPADEK I POWRÓT”.
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, delayRender, continueRender} from 'remotion';
import '@fontsource/baloo-2/800.css';
import {P, G, FText, Tag} from '../garaze/gkit';
import {Disc, GameBox, StockChart, Stall} from './cdkit';

const useFont = () => {
	const [h] = useState(() => delayRender('font'));
	useEffect(() => {
		document.fonts.load("800 80px 'Baloo 2'", 'ąćęłńóśźżĄĆĘŁŃÓŚŹŻ0123456789$?−').then(() => continueRender(h));
	}, [h]);
};
const Frame: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => {
	useFont();
	return (
		<AbsoluteFill style={{background: bg}}>
			<svg width={1280} height={720} viewBox="0 0 1280 720">
				{children}
			</svg>
		</AbsoluteFill>
	);
};
const Big: React.FC<{text: string; x: number; y: number; size: number; fill: string; rot?: number}> = ({text, x, y, size, fill, rot = 0}) => (
	<g transform={`rotate(${rot} ${x} ${y})`}>
		<FText text={text} x={x} y={y} size={size} fill={fill} stroke={P.navy} sw={size * 0.16} />
	</g>
);
const NEON = ['#4FD1FF', '#FF4FA0', '#F2E94E'];
const City: React.FC<{seed?: number}> = ({seed = 3}) => (
	<g>
		{Array.from({length: 10}).map((_, k) => {
			const h = 200 + ((k * 73 + seed * 37) % 260);
			return <rect key={k} x={k * 130} y={720 - h} width={120} height={h} fill="#26354A" stroke={NEON[k % 3]} strokeWidth={4} opacity={0.75} />;
		})}
	</g>
);
const Crown: React.FC = () => <path d="M -80 0 L -90 -90 L -40 -40 L 0 -110 L 40 -40 L 90 -90 L 80 0 Z" fill={P.gold} stroke={P.navy} strokeWidth={8} strokeLinejoin="round" />;

export const CdThumbA: React.FC = () => (
	<Frame bg="#1B2433">
		<City />
		<G x={70} y={640}>
			<StockChart w={760} h={480} pts={[0.1, 0.18, 0.3, 0.45, 0.62, 0.85, 1, 0.42, 0.3]} p={1} color={P.red} />
		</G>
		<G x={630} y={130}>
			<Crown />
		</G>
		<G x={760} y={300} s={1.7} r={-10}>
			<Tag text="−20 mld zł" w={300} color={P.red} />
		</G>
		<Big text="W TYDZIEŃ" x={950} y={600} size={120} fill="#F2E94E" rot={-3} />
	</Frame>
);

export const CdThumbB: React.FC = () => (
	<Frame bg="#E6DCCB">
		<rect x={0} y={620} width={1280} height={100} fill="#CFC4B0" />
		<G x={330} y={640} s={0.78}>
			<Stall w={640}>
				{Array.from({length: 5}).map((_, k) => (
					<G key={k} x={-240 + k * 120} y={-30} s={0.5}>
						<Disc r={90} pirate text="GRA" />
					</G>
				))}
			</Stall>
		</G>
		<path d="M 640 470 Q 760 380 880 430" fill="none" stroke={P.navy} strokeWidth={14} strokeLinecap="round" />
		<path d="M 850 395 L 895 435 L 840 460" fill="none" stroke={P.navy} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
		<G x={1050} y={560} s={1.6}>
			<Crown />
		</G>
		<Big text="OD PIRATÓW" x={640} y={140} size={118} fill={P.white} rot={-2} />
		<Big text="DO MILIARDÓW" x={640} y={270} size={118} fill={P.gold} rot={-2} />
	</Frame>
);

export const CdThumbC: React.FC = () => (
	<Frame bg="#1B2433">
		<City seed={7} />
		<G x={330} y={650} s={1.55} r={-4}>
			<GameBox w={220} title="Cyberpunk" title2="2077" color="#2A2F45" accent="#F2E94E" />
		</G>
		<G x={330} y={170} s={1.3}>
			<path d="M 0 40 C -70 -10 -110 -60 -70 -100 C -40 -130 -10 -110 0 -85 C 10 -110 40 -130 70 -100 C 110 -60 70 -10 0 40 Z" fill={P.red} stroke={P.navy} strokeWidth={7} />
			<path d="M 0 -85 L -14 -55 L 10 -35 L -8 -10 L 6 20" fill="none" stroke={P.navy} strokeWidth={7} strokeLinejoin="round" />
			<path d="M -20 -60 L 22 -40 M -20 -30 L 20 -14" stroke={P.white} strokeWidth={8} strokeLinecap="round" />
		</G>
		<Big text="UPADEK" x={890} y={300} size={150} fill={P.red} rot={-3} />
		<Big text="I POWRÓT" x={890} y={470} size={150} fill="#F2E94E" rot={-3} />
	</Frame>
);
