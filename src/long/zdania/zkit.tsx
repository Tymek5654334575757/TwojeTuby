// Zestaw filmu „5 zdań, po których trudno powiedzieć nie” (Psychorożek, seria „manipulacje”).
// Bazuje na pkit (płacisz więcej): tu nazwy i ikony zdań, plansze, nagłówek shortu, zaproszenie i kilka rekwizytów.
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Sequence, delayRender, continueRender, useCurrentFrame} from 'remotion';
import {C, Rough, Txt, Paper} from '../../kit/sketch';
import {G, prog, pk, endOf, FPS, HW, HH, VW, VH, GREY, LIGHT, SC, Stage, Padlock, Gift, Other} from '../manip/mkit';
import {LINES as CTA_LINES} from './nzcta.gen';

import {shots as shots0, type Shot as Shot0} from '../manip/mkit';
export * from '../placisz/pkit';
// 28.12: przejazdy między ujęciami o 45% krótsze.
export const shots = (v: boolean, list: Shot0[]) => shots0(v, list.map(([f, i, h, vv, d = 14]) => [f, i, h, vv, Math.max(6, Math.round(d * 0.55))] as Shot0));

export const NAMES = ['„bo”', '„ale nie musisz”', '„nawet grosz pomoże”', '„300 groszy, to okazja”', '„ale to nie wszystko”'];

// --- rekwizyty -----------------------------------------------------------------------------------
// Moneta; (0,0) = środek.
export const Coin: React.FC<{d?: number; text?: string; seed?: number; draw?: number; fill?: string}> = ({d = 120, text = '1 gr', seed = 5000, draw = 1, fill = '#D9A441'}) => (
	<g>
		<Rough shape={{t: 'circle', cx: 0, cy: 0, d}} o={{fill, fillStyle: 'solid', strokeWidth: 6}} draw={draw} seed={seed} />
		<Rough shape={{t: 'circle', cx: 0, cy: 0, d: d * 0.74}} o={{strokeWidth: 3}} draw={draw} seed={seed + 1} />
		<Txt text={text} x={0} y={d * 0.13} size={d * 0.34} draw={draw} seed={seed + 2} />
	</g>
);
// Kserokopiarka; (0,0) = środek dołu.
export const Copier: React.FC<{w?: number; flash?: number; seed?: number; draw?: number}> = ({w = 360, flash = 0, seed = 5010, draw = 1}) => {
	const h = w * 0.9;
	return (
		<g>
			<Rough shape={{t: 'rect', x: -w / 2, y: -h, w, h}} o={{fill: LIGHT, fillStyle: 'solid', strokeWidth: 7}} draw={draw} seed={seed} />
			<Rough shape={{t: 'rect', x: -w / 2 - 10, y: -h - 40, w: w + 20, h: 40}} o={{fill: GREY, fillStyle: 'solid', strokeWidth: 6}} draw={draw} seed={seed + 1} />
			<Rough shape={{t: 'rect', x: -w * 0.36, y: -h * 0.62, w: w * 0.72, h: h * 0.18}} o={{fill: C.paper, fillStyle: 'solid', strokeWidth: 5}} draw={draw} seed={seed + 2} />
			<Rough shape={{t: 'rect', x: w * 0.18, y: -h * 0.92, w: w * 0.22, h: h * 0.12}} o={{fill: SC[3], fillStyle: 'solid', strokeWidth: 4}} draw={draw} seed={seed + 3} />
			{flash > 0 && <rect x={-w / 2 - 10} y={-h - 8} width={w + 20} height={14} fill="#FFF7C2" opacity={flash} />}
		</g>
	);
};
// Kartka papieru (kopia); (0,0) = środek.
export const Sheet: React.FC<{w?: number; seed?: number; draw?: number; lines?: number}> = ({w = 120, seed = 5020, draw = 1, lines = 3}) => (
	<g>
		<Rough shape={{t: 'rect', x: -w / 2, y: -w * 0.7, w, h: w * 1.4}} o={{fill: C.paper, fillStyle: 'solid', strokeWidth: 5}} draw={draw} seed={seed} />
		{Array.from({length: lines}, (_, k) => (
			<Rough key={k} shape={{t: 'line', x1: -w * 0.32, y1: -w * 0.35 + k * w * 0.28, x2: w * 0.32, y2: -w * 0.35 + k * w * 0.28}} o={{strokeWidth: 3, stroke: GREY}} draw={draw} seed={seed + 1 + k} />
		))}
	</g>
);
// Puszka na datki; (0,0) = środek dołu.
export const CanBox: React.FC<{w?: number; label?: string; seed?: number; draw?: number}> = ({w = 200, label = 'datki', seed = 5030, draw = 1}) => (
	<g>
		<Rough shape={{t: 'rect', x: -w / 2, y: -w * 1.2, w, h: w * 1.2}} o={{fill: SC[0], fillStyle: 'hachure', hachureGap: 9, strokeWidth: 6}} draw={draw} seed={seed} />
		<Rough shape={{t: 'line', x1: -w * 0.2, y1: -w * 1.2, x2: w * 0.2, y2: -w * 1.2}} o={{strokeWidth: 10}} draw={draw} seed={seed + 1} />
		<Rough shape={{t: 'rect', x: -w * 0.42, y: -w * 0.75, w: w * 0.84, h: w * 0.34}} o={{fill: C.paper, fillStyle: 'solid', strokeWidth: 4}} draw={draw} seed={seed + 2} />
		<Txt text={label} x={0} y={-w * 0.5} size={w * 0.22} draw={draw} seed={seed + 3} />
	</g>
);
// Babeczka; (0,0) = środek dołu.
export const Cupcake: React.FC<{s?: number; seed?: number; draw?: number}> = ({s = 1, seed = 5040, draw = 1}) => (
	<g transform={`scale(${s})`}>
		<Rough shape={{t: 'path', d: 'M -60 0 L -74 -80 L 74 -80 L 60 0 Z'}} o={{fill: SC[1], fillStyle: 'hachure', hachureGap: 8, strokeWidth: 6}} draw={draw} seed={seed} />
		<Rough shape={{t: 'path', d: 'M -84 -80 C -90 -150 -30 -170 0 -150 C 30 -175 92 -150 84 -80 Z'}} o={{fill: '#F3B8C8', fillStyle: 'solid', strokeWidth: 6}} draw={draw} seed={seed + 1} />
		<Rough shape={{t: 'circle', cx: 0, cy: -168, d: 34}} o={{fill: C.red, fillStyle: 'solid', strokeWidth: 4}} draw={draw} seed={seed + 2} />
	</g>
);
// Ciasteczko; (0,0) = środek.
export const Biscuit: React.FC<{d?: number; seed?: number; draw?: number}> = ({d = 90, seed = 5050, draw = 1}) => (
	<g>
		<Rough shape={{t: 'circle', cx: 0, cy: 0, d}} o={{fill: '#D9A45E', fillStyle: 'solid', strokeWidth: 5}} draw={draw} seed={seed} />
		{[[-14, -10], [12, 8], [-4, 18], [16, -16]].map(([x, y], k) => (
			<circle key={k} cx={(x * d) / 90} cy={(y * d) / 90} r={d * 0.06} fill={C.ink} opacity={draw} />
		))}
	</g>
);
// Paczka kartek świątecznych; (0,0) = środek.
export const CardPack: React.FC<{w?: number; seed?: number; draw?: number}> = ({w = 240, seed = 5060, draw = 1}) => (
	<g>
		{[2, 1, 0].map((k) => (
			<Rough key={k} shape={{t: 'rect', x: -w / 2 + k * 14, y: -w * 0.36 - k * 12, w, h: w * 0.72}} o={{fill: k === 0 ? '#BFE3B4' : C.paper, fillStyle: 'solid', strokeWidth: 5}} draw={draw} seed={seed + k} />
		))}
		<Rough shape={{t: 'path', d: `M 0 ${-w * 0.26} L ${w * 0.14} ${w * 0.08} L ${-w * 0.14} ${w * 0.08} Z`}} o={{fill: SC[3], fillStyle: 'solid', strokeWidth: 4}} draw={draw} seed={seed + 5} />
		<Rough shape={{t: 'circle', cx: 0, cy: -w * 0.28, d: w * 0.07}} o={{fill: C.yellow, fillStyle: 'solid', strokeWidth: 3}} draw={draw} seed={seed + 6} />
	</g>
);
// Spirala zamieszania („zbija z tropu”); p = 0–1 rysowania, (0,0) = środek.
export const Swirl: React.FC<{r?: number; p?: number; rot?: number; color?: string; seed?: number}> = ({r = 120, p = 1, rot = 0, color = C.blue, seed = 5070}) => {
	const pts: [number, number][] = Array.from({length: 40}, (_, k) => {
		const a = (k / 39) * Math.PI * 5;
		const rr = (k / 39) * r;
		return [Math.cos(a) * rr, Math.sin(a) * rr];
	});
	return (
		<g transform={`rotate(${rot})`}>
			<Rough shape={{t: 'lpath', pts}} o={{stroke: color, strokeWidth: 8}} draw={p} seed={seed} />
		</g>
	);
};

// --- ikony zdań (kratka 150×150) ------------------------------------------------------------
export const Icon: React.FC<{i: number; seed?: number}> = ({i, seed = 600}) => {
	const c = SC[i];
	if (i === 0)
		return (
			<g transform="translate(75 70)">
				<Rough shape={{t: 'path', d: 'M -56 -40 L 56 -40 L 56 26 L 0 26 L -26 52 L -22 26 L -56 26 Z'}} o={{fill: c, fillStyle: 'hachure', hachureGap: 8, strokeWidth: 6}} seed={seed} />
				<Txt text="bo" x={0} y={8} size={56} seed={seed + 1} />
			</g>
		);
	if (i === 1)
		return (
			<g transform="translate(66 104)">
				<Padlock open={0.6} s={0.62} />
			</g>
		);
	if (i === 2)
		return (
			<g transform="translate(75 75)">
				<Coin d={104} text="1 gr" seed={seed} />
			</g>
		);
	if (i === 3)
		return (
			<g transform="translate(75 75)">
				<Swirl r={52} color={c} seed={seed} />
			</g>
		);
	return (
		<g transform="translate(75 116) scale(0.62)">
			<Gift w={150} color={c} />
			<Txt text="+" x={86} y={-150} size={110} color={C.red} seed={seed + 1} />
		</g>
	);
};
export const IconBox: React.FC<{i: number; done?: number}> = ({i, done = 0}) => (
	<g>
		<Rough shape={{t: 'rect', x: 0, y: 0, w: 150, h: 150}} o={{fill: C.paper, fillStyle: 'solid', strokeWidth: 7}} seed={610 + i} />
		<Icon i={i} seed={620 + i * 5} />
		{done > 0 && <Rough shape={{t: 'lpath', pts: [[20, 76], [62, 126], [156, -10]]}} o={{stroke: C.red, strokeWidth: 12}} draw={done} seed={650 + i} />}
	</g>
);

// --- nagłówek shortu i plansza rozdziału ------------------------------------------------------------
export const VHead: React.FC<{i: number}> = ({i}) => {
	const name = NAMES[i];
	const size = Math.min(96, Math.round(1700 / name.length));
	return (
		<svg width={VW} height={VH} viewBox={`0 0 ${VW} ${VH}`} style={{position: 'absolute', inset: 0}}>
			<rect x={0} y={0} width={VW} height={236} fill={C.paper} />
			<Rough shape={{t: 'line', x1: 40, y1: 236, x2: 1040, y2: 236}} o={{strokeWidth: 5, stroke: GREY}} seed={3} />
			<G x={70} y={52}>
				<IconBox i={i} />
			</G>
			<Txt text={`zdanie ${i + 1} z 5`} x={244} y={104} size={56} color={GREY} anchor="start" seed={5} />
			<Txt text={name} x={244} y={194} size={size} color={C.red} anchor="start" seed={6} />
		</svg>
	);
};
export const TrickCard: React.FC<{i: number}> = ({i}) => {
	const f = useCurrentFrame();
	const [handle] = useState(() => delayRender('Ładowanie fontu Caveat'));
	useEffect(() => {
		document.fonts.load('700 80px Caveat', 'ąćęłńóśźżĄĆĘŁŃÓŚŹŻ„”').then(() => continueRender(handle));
	}, [handle]);
	const name = NAMES[i];
	const size = Math.min(190, Math.round(2900 / name.length));
	return (
		<AbsoluteFill style={{backgroundColor: C.paper}}>
			<svg width={HW} height={HH} viewBox={`0 0 ${HW} ${HH}`}>
				<Paper w={HW} h={HH} />
				<G x={960} y={290} s={1.35 * pk(f, 0)}>
					<G x={-75} y={-75}>
						<IconBox i={i} />
					</G>
				</G>
				<Txt text={`zdanie ${i + 1}`} x={960} y={560} size={96} draw={prog(f, 4, 10)} seed={11} />
				<Txt text={name} x={960} y={760} size={size} color={C.red} draw={prog(f, 8, 16)} seed={12} />
				<Rough shape={{t: 'line', x1: 960 - name.length * size * 0.22, y1: 800, x2: 960 + name.length * size * 0.22, y2: 800}} o={{stroke: SC[i], strokeWidth: 10}} draw={prog(f, 18, 12)} seed={13} />
			</svg>
		</AbsoluteFill>
	);
};

// --- zaproszenie do filmu (lektor nzcta: „To jedno z pięciu zdań…”) ------------------------------------
export const CTA_FRAMES = endOf(CTA_LINES) + 30;
export const CtaScene: React.FC<{i: number}> = ({i}) => (
	<Stage v lines={CTA_LINES} vo="nzcta_vo.wav" keys={[{f: 0, x: 540, y: 700, z: 1.04}, {f: CTA_FRAMES, x: 540, y: 700, z: 1}]}>
		{(f) => (
			<g>
				{[0, 1, 2, 3, 4].map((k) => (
					<G key={k} x={140 + k * 200} y={420} s={0.8 * pk(f, 4 + k * 3)}>
						<G x={-75} y={-75}>
							<IconBox i={k} done={k === i ? prog(f, 26, 10) : 0} />
						</G>
					</G>
				))}
				<Txt text="cały film" x={540} y={760} size={170} color={C.red} draw={prog(f, Math.round(CTA_LINES[1].words[4].s * FPS) - 4, 12)} seed={1031} />
				<G x={540} y={960} s={pk(f, Math.round(CTA_LINES[1].words[6].s * FPS))}>
					<Rough shape={{t: 'rect', x: -380, y: -60, w: 760, h: 120}} o={{fill: C.ink, fillStyle: 'solid', strokeWidth: 6}} seed={1032} />
					<Txt text="▶  na kanale Psychorożek" x={0} y={24} size={72} color={C.paper} seed={1033} />
				</G>
			</g>
		)}
	</Stage>
);
export const ShortWithCta: React.FC<{sceneFrames: number; i: number; children: React.ReactNode}> = ({sceneFrames, i, children}) => (
	<AbsoluteFill>
		<Sequence durationInFrames={sceneFrames} layout="none">
			{children}
		</Sequence>
		<Sequence from={sceneFrames} layout="none">
			<CtaScene i={i} />
			<VHead i={i} />
		</Sequence>
	</AbsoluteFill>
);

// 27.12: krótsza plansza zdania (1 s zamiast 1,6 s) dla lepszego tempa.
export const CARD = 30;
export const WithCard: React.FC<{card: React.ReactNode; children: React.ReactNode}> = ({card, children}) => (
	<AbsoluteFill>
		<Sequence durationInFrames={CARD} layout="none">
			{card}
		</Sequence>
		<Sequence from={CARD} layout="none">
			{children}
		</Sequence>
	</AbsoluteFill>
);

// --- 28.12 (tempo): kadr zajęty od pierwszej klatki sceny ------------------------------------------------
// Osoba, która prosi, stoi w miejscu słupka i „zamienia się” w niego, gdy pada liczba. y = linia podłogi.
export const Asker: React.FC<{f: number; from: number; to: number; x: number; y: number; s?: number; seed?: number; hair?: 'long' | 'bun'; coat?: boolean; children?: React.ReactNode}> = ({f, from, to, x, y, s = 1.15, seed = 5900, hair, coat, children}) => {
	if (f < from || f > to + 8) return null;
	const out = 1 - prog(f, to, 7);
	return (
		<g transform={`translate(${x} ${y}) scale(${s * pk(f, from) * (0.4 + 0.6 * out)} ${s * pk(f, from) * out})`}>
			<Other x={0} y={0} s={1} seed={seed} arms="reach" mood="smile" hair={hair} coat={coat} look={Math.sin(f / 9)}>
				{children}
			</Other>
		</g>
	);
};
// Napis „jak to rozpoznać?” obok metamorfozy.
export const RecTitle: React.FC<{f: number; a: number; b: number; v: boolean}> = ({f, a, b, v}) => {
	if (f < a || f > b) return null;
	return (
		<G x={v ? 960 : 1230} y={v ? 330 : 520} s={pk(f, a) * (v ? 0.8 : 1)} r={-3}>
			<Txt text="jak to" x={0} y={-30} size={130} seed={5920} />
			<Txt text="rozpoznać?" x={0} y={110} size={150} color={C.blue} seed={5921} />
		</G>
	);
};
// Karty badań wpadające jedna po drugiej; (0,0) = środek.
export const StudyCards: React.FC<{f: number; a: number; n?: number}> = ({f, a, n = 6}) => (
	<g>
		{Array.from({length: n}, (_, k) => (
			<G key={k} x={((k % 3) - 1) * 330} y={(Math.floor(k / 3) - 0.5) * 250} s={pk(f, a + k * 5)} r={((k * 7) % 5) - 2 + Math.sin(f / 12 + k) * 1.5}>
				<Rough shape={{t: 'rect', x: -135, y: -95, w: 270, h: 190}} o={{fill: C.paper, fillStyle: 'solid', strokeWidth: 6}} seed={5930 + k} />
				<Txt text="badanie" x={0} y={-25} size={56} color={GREY} seed={5940 + k} />
				<Rough shape={{t: 'line', x1: -90, y1: 15, x2: 90, y2: 15}} o={{strokeWidth: 4, stroke: GREY}} seed={5950 + k} />
				<Rough shape={{t: 'line', x1: -90, y1: 50, x2: 40, y2: 50}} o={{strokeWidth: 4, stroke: SC[k % 5]}} seed={5960 + k} />
			</G>
		))}
	</g>
);
