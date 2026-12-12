// Zestaw filmu „5 sztuczek, przez które płacisz więcej, niż chciałeś” (Psychorożek, seria „manipulacje”).
// Bazuje na skit (sklep) i mkit; tu: nazwy i ikony sztuczek, plansze, nagłówek shortu i rekwizyty „zakupów online”.
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Sequence, delayRender, continueRender, useCurrentFrame} from 'remotion';
import {C, Rough, Txt, Paper, clamp01} from '../../kit/sketch';
import {G, prog, pk, endOf, FPS, HW, HH, VW, VH, GREY, LIGHT, SC, Stage} from '../manip/mkit';
import {LINES as CTA_LINES} from '../manip/mpcta.gen';

export * from '../sklep/skit';

export const NAMES = ['opcja domyślna', 'dowód społeczny', 'ukryte opłaty', 'płacenie kartą', 'pułapka subskrypcji'];

// --- rekwizyty -----------------------------------------------------------------------------------
// Okienko wyboru; p = zaznaczenie 0–1 (rysuje się ptaszek), (0,0) = środek.
export const Box: React.FC<{d?: number; p?: number; seed?: number; draw?: number; color?: string; fill?: string}> = ({d = 60, p = 0, seed = 3000, draw = 1, color = C.red, fill = C.paper}) => (
	<g>
		<Rough shape={{t: 'rect', x: -d / 2, y: -d / 2, w: d, h: d}} o={{fill, fillStyle: 'solid', strokeWidth: 6}} draw={draw} seed={seed} />
		{p > 0 && <Rough shape={{t: 'lpath', pts: [[-d * 0.32, 0], [-d * 0.06, d * 0.28], [d * 0.42, -d * 0.4]]}} o={{stroke: color, strokeWidth: 9}} draw={p} seed={seed + 1} />}
	</g>
);
// Wiersz formularza: okienko + podpis; (0,0) = środek okienka.
export const Row: React.FC<{text: string; p?: number; size?: number; seed?: number; draw?: number; color?: string; dim?: number}> = ({text, p = 0, size = 54, seed = 3010, draw = 1, color = C.ink, dim = 0}) => (
	<g opacity={1 - 0.6 * dim}>
		<Box d={size * 1.05} p={p} seed={seed} draw={draw} />
		<Txt text={text} x={size * 0.9} y={size * 0.3} size={size} color={color} anchor="start" draw={draw} seed={seed + 2} />
	</g>
);
// Okno przeglądarki/sklepu; (0,0) = środek; title na pasku.
export const Win: React.FC<{w: number; h: number; title?: string; seed?: number; draw?: number; fill?: string; children?: React.ReactNode}> = ({w, h, title, seed = 3020, draw = 1, fill = C.paper, children}) => (
	<g>
		<Rough shape={{t: 'rect', x: -w / 2 + 12, y: -h / 2 + 12, w, h}} o={{fill: LIGHT, fillStyle: 'solid', strokeWidth: 4}} draw={draw} seed={seed + 5} />
		<Rough shape={{t: 'rect', x: -w / 2, y: -h / 2, w, h}} o={{fill, fillStyle: 'solid', strokeWidth: 6}} draw={draw} seed={seed} />
		<Rough shape={{t: 'line', x1: -w / 2, y1: -h / 2 + 62, x2: w / 2, y2: -h / 2 + 62}} o={{strokeWidth: 5}} draw={draw} seed={seed + 1} />
		{[0, 1, 2].map((k) => (
			<circle key={k} cx={-w / 2 + 36 + k * 34} cy={-h / 2 + 31} r={9} fill={[C.red, C.yellow, SC[3]][k]} stroke={C.ink} strokeWidth={3} opacity={draw} />
		))}
		{title && <Txt text={title} x={-w / 2 + 150} y={-h / 2 + 46} size={40} color={GREY} anchor="start" draw={draw} seed={seed + 2} />}
		{children}
	</g>
);
// Przycisk; (0,0) = środek.
export const Btn: React.FC<{text: string; w?: number; size?: number; fill?: string; color?: string; seed?: number; draw?: number; press?: number}> = ({text, w, size = 56, fill = SC[3], color = C.paper, seed = 3030, draw = 1, press = 0}) => {
	const ww = w ?? text.length * size * 0.5 + 80;
	return (
		<g transform={`scale(${1 - 0.08 * press})`}>
			<Rough shape={{t: 'rect', x: -ww / 2, y: -size * 0.75, w: ww, h: size * 1.4}} o={{fill, fillStyle: 'solid', strokeWidth: 6}} draw={draw} seed={seed} />
			<Txt text={text} x={0} y={size * 0.3} size={size} color={color} draw={draw} seed={seed + 1} />
		</g>
	);
};
// Kursor myszy; (0,0) = czubek.
export const Cursor: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
		<path d="M 0 0 L 0 70 L 18 54 L 32 84 L 44 78 L 30 50 L 54 50 Z" fill={C.paper} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
	</g>
);
// Ręcznik na wieszaku; (0,0) = środek drążka.
export const Towel: React.FC<{w?: number; c?: string; seed?: number; draw?: number; sway?: number}> = ({w = 200, c = SC[1], seed = 3040, draw = 1, sway = 0}) => (
	<g>
		<Rough shape={{t: 'line', x1: -w * 0.62, y1: 0, x2: w * 0.62, y2: 0}} o={{strokeWidth: 8}} draw={draw} seed={seed} />
		<g transform={`skewX(${sway * 4})`}>
			<Rough shape={{t: 'path', d: `M ${-w / 2} 0 L ${w / 2} 0 L ${w / 2} ${w * 1.1} L ${-w / 2} ${w * 1.1} Z`}} o={{fill: c, fillStyle: 'hachure', hachureGap: 9, strokeWidth: 6}} draw={draw} seed={seed + 1} />
			<Rough shape={{t: 'line', x1: -w / 2, y1: w * 0.9, x2: w / 2, y2: w * 0.9}} o={{strokeWidth: 5, stroke: C.paper}} draw={draw} seed={seed + 2} />
		</g>
	</g>
);
// Kartka-zawieszka z napisem (hotel); (0,0) = środek.
export const Note: React.FC<{w?: number; lines: string[]; size?: number; seed?: number; draw?: number; fill?: string; color?: string}> = ({w = 420, lines, size = 50, seed = 3050, draw = 1, fill = C.paper, color = C.ink}) => {
	const h = lines.length * size * 1.15 + size * 1.2;
	return (
		<g>
			<Rough shape={{t: 'rect', x: -w / 2, y: -h / 2, w, h}} o={{fill, fillStyle: 'solid', strokeWidth: 6}} draw={draw} seed={seed} />
			{lines.map((l, k) => (
				<Txt key={k} text={l} x={0} y={-h / 2 + size * 1.2 + k * size * 1.15} size={size} color={color} draw={draw} seed={seed + 1 + k} />
			))}
		</g>
	);
};
// Bilet; (0,0) = środek.
export const Ticket: React.FC<{w?: number; text?: string; price?: string; fill?: string; seed?: number; draw?: number}> = ({w = 360, text = 'KONCERT', price, fill = C.yellow, seed = 3060, draw = 1}) => {
	const h = w * 0.48;
	const r = h * 0.18;
	return (
		<g>
			<Rough
				shape={{t: 'path', d: `M ${-w / 2} ${-h / 2} L ${w / 2} ${-h / 2} L ${w / 2} ${-r} A ${r} ${r} 0 0 0 ${w / 2} ${r} L ${w / 2} ${h / 2} L ${-w / 2} ${h / 2} L ${-w / 2} ${r} A ${r} ${r} 0 0 0 ${-w / 2} ${-r} Z`}}
				o={{fill, fillStyle: 'hachure', hachureGap: 9, strokeWidth: 6}}
				draw={draw}
				seed={seed}
			/>
			<Rough shape={{t: 'line', x1: w * 0.22, y1: -h / 2 + 10, x2: w * 0.22, y2: h / 2 - 10}} o={{strokeWidth: 4, strokeLineDash: [10, 10]}} draw={draw} seed={seed + 1} />
			<Txt text={text} x={-w * 0.12} y={price ? -h * 0.02 : h * 0.12} size={w * 0.13} draw={draw} seed={seed + 2} />
			{price && <Txt text={price} x={-w * 0.12} y={h * 0.32} size={w * 0.12} color={C.red} draw={draw} seed={seed + 3} />}
		</g>
	);
};
// Paragon z pozycjami i sumą; rows = [nazwa, kwota, p widoczności]; (0,0) = środek góry.
export const Receipt: React.FC<{w?: number; rows: [string, string, number, string?][]; total?: string; totalP?: number; seed?: number; draw?: number}> = ({w = 440, rows, total, totalP = 0, seed = 3070, draw = 1}) => {
	const rh = 70;
	const h = 60 + rows.length * rh + (total ? 110 : 20);
	const zig = Array.from({length: 11}, (_, k) => `L ${w / 2 - (k * w) / 10} ${h + (k % 2 ? 16 : 0)}`).join(' ');
	return (
		<g>
			<Rough shape={{t: 'path', d: `M ${-w / 2} 0 L ${w / 2} 0 ${zig} Z`}} o={{fill: C.paper, fillStyle: 'solid', strokeWidth: 6}} draw={draw} seed={seed} />
			{rows.map(([n, v, p, col], k) =>
				p > 0 ? (
					<g key={k} opacity={clamp01(p * 2)}>
						<Txt text={n} x={-w / 2 + 30} y={60 + k * rh} size={46} color={col ?? C.ink} anchor="start" draw={p} seed={seed + 2 + k * 2} />
						<Txt text={v} x={w / 2 - 30} y={60 + k * rh} size={46} color={col ?? C.ink} anchor="end" draw={p} seed={seed + 3 + k * 2} />
					</g>
				) : null,
			)}
			{total && totalP > 0 && (
				<g>
					<Rough shape={{t: 'line', x1: -w / 2 + 24, y1: 40 + rows.length * rh, x2: w / 2 - 24, y2: 40 + rows.length * rh}} o={{strokeWidth: 5}} draw={totalP} seed={seed + 40} />
					<Txt text="razem" x={-w / 2 + 30} y={110 + rows.length * rh} size={56} anchor="start" draw={totalP} seed={seed + 41} />
					<Txt text={total} x={w / 2 - 30} y={110 + rows.length * rh} size={60} color={C.red} anchor="end" draw={totalP} seed={seed + 42} />
				</g>
			)}
		</g>
	);
};
// Karta płatnicza; (0,0) = środek.
export const Card: React.FC<{w?: number; fill?: string; seed?: number; draw?: number}> = ({w = 300, fill = SC[1], seed = 3090, draw = 1}) => {
	const h = w * 0.63;
	return (
		<g>
			<Rough shape={{t: 'rect', x: -w / 2, y: -h / 2, w, h}} o={{fill, fillStyle: 'hachure', hachureGap: 8, strokeWidth: 6}} draw={draw} seed={seed} />
			<Rough shape={{t: 'rect', x: -w * 0.38, y: -h * 0.2, w: w * 0.18, h: h * 0.24}} o={{fill: C.yellow, fillStyle: 'solid', strokeWidth: 4}} draw={draw} seed={seed + 1} />
			<Rough shape={{t: 'line', x1: -w * 0.38, y1: h * 0.28, x2: w * 0.3, y2: h * 0.28}} o={{strokeWidth: 5, stroke: C.paper}} draw={draw} seed={seed + 2} />
		</g>
	);
};
// Banknot; (0,0) = środek.
export const Bill: React.FC<{w?: number; text?: string; seed?: number; draw?: number}> = ({w = 260, text = '50', seed = 3100, draw = 1}) => {
	const h = w * 0.48;
	return (
		<g>
			<Rough shape={{t: 'rect', x: -w / 2, y: -h / 2, w, h}} o={{fill: '#9CC79A', fillStyle: 'solid', strokeWidth: 6}} draw={draw} seed={seed} />
			<Rough shape={{t: 'circle', cx: 0, cy: 0, d: h * 0.7}} o={{strokeWidth: 4}} draw={draw} seed={seed + 1} />
			<Txt text={text} x={-w * 0.34} y={-h * 0.12} size={h * 0.32} draw={draw} seed={seed + 2} />
		</g>
	);
};
// Portfel z grubością g (0 = pusty, 1 = gruby); (0,0) = środek dołu.
export const Wallet: React.FC<{w?: number; g?: number; seed?: number; draw?: number}> = ({w = 280, g = 1, seed = 3110, draw = 1}) => {
	const h = w * (0.42 + 0.26 * g);
	return (
		<g>
			{g > 0.05 &&
				[0, 1, 2].map((k) => (
					<rect key={k} x={-w * 0.36 + k * 8} y={-h - 26 * g + k * 6} width={w * 0.6} height={40} fill="#9CC79A" stroke={C.ink} strokeWidth={3} opacity={clamp01(g * 3 - k)} />
				))}
			<Rough shape={{t: 'rect', x: -w / 2, y: -h, w, h}} o={{fill: '#8B5A3C', fillStyle: 'hachure', hachureGap: 9, strokeWidth: 6}} draw={draw} seed={seed} />
			<Rough shape={{t: 'rect', x: w * 0.18, y: -h * 0.66, w: w * 0.32, h: h * 0.32}} o={{fill: C.yellow, fillStyle: 'solid', strokeWidth: 4}} draw={draw} seed={seed + 1} />
		</g>
	);
};
// Terminal płatniczy; (0,0) = środek dołu; beep = 0–1 (fala zbliżeniowa).
export const Terminal: React.FC<{w?: number; beep?: number; ok?: number; seed?: number; draw?: number}> = ({w = 200, beep = 0, ok = 0, seed = 3120, draw = 1}) => (
	<g>
		<Rough shape={{t: 'rect', x: -w / 2, y: -w * 1.5, w, h: w * 1.5}} o={{fill: GREY, fillStyle: 'solid', strokeWidth: 6}} draw={draw} seed={seed} />
		<Rough shape={{t: 'rect', x: -w * 0.38, y: -w * 1.38, w: w * 0.76, h: w * 0.42}} o={{fill: ok > 0.5 ? '#BFE3B4' : '#EEF4FF', fillStyle: 'solid', strokeWidth: 4}} draw={draw} seed={seed + 1} />
		{ok > 0 && <Rough shape={{t: 'lpath', pts: [[-w * 0.15, -w * 1.17], [-w * 0.03, -w * 1.06], [w * 0.18, -w * 1.3]]}} o={{stroke: SC[3], strokeWidth: 8}} draw={ok} seed={seed + 2} />}
		{[0, 1, 2].map((r) =>
			[0, 1, 2].map((c) => <rect key={`${r}${c}`} x={-w * 0.3 + c * w * 0.22} y={-w * 0.82 + r * w * 0.22} width={w * 0.16} height={w * 0.14} rx={4} fill={C.paper} stroke={C.ink} strokeWidth={3} opacity={draw} />),
		)}
		{beep > 0 &&
			[0, 1, 2].map((k) => (
				<path key={k} d={`M ${w * 0.62 + k * 24} ${-w * 1.3 - k * 10} Q ${w * 0.8 + k * 28} ${-w * 1.0} ${w * 0.62 + k * 24} ${-w * 0.7 + k * 10}`} stroke={C.blue} strokeWidth={6} fill="none" strokeLinecap="round" opacity={beep * (1 - k * 0.25)} />
			))}
	</g>
);
// Hamulec / klocek „bólu płacenia”: czerwony klocek dociśnięty do koła (p = docisk).
export const Brake: React.FC<{p?: number; rot?: number; seed?: number}> = ({p = 1, rot = 0, seed = 3130}) => (
	<g>
		<g transform={`rotate(${rot})`}>
			<Rough shape={{t: 'circle', cx: 0, cy: 0, d: 220}} o={{fill: LIGHT, fillStyle: 'solid', strokeWidth: 7}} seed={seed} />
			{[0, 1, 2, 3, 4, 5].map((k) => (
				<Rough key={k} shape={{t: 'line', x1: 0, y1: 0, x2: Math.cos((k * Math.PI) / 3) * 100, y2: Math.sin((k * Math.PI) / 3) * 100}} o={{strokeWidth: 5}} seed={seed + 1 + k} />
			))}
		</g>
		<g transform={`translate(${130 + 40 * (1 - p)} 0)`}>
			<Rough shape={{t: 'rect', x: 0, y: -60, w: 50, h: 120}} o={{fill: C.red, fillStyle: 'solid', strokeWidth: 6}} seed={seed + 10} />
		</g>
	</g>
);
// Labirynt stron (anulowanie): n stron jedna za drugą; at = ile już przeklikano.
export const Pages: React.FC<{n?: number; at?: number; w?: number; labels?: string[]; seed?: number}> = ({n = 4, at = 0, w = 300, labels = [], seed = 3140}) => (
	<g>
		{Array.from({length: n}, (_, k) => n - 1 - k).map((k) => {
			const gone = clamp01(at - k);
			return (
				<g key={k} transform={`translate(${k * 34 - gone * 260} ${k * 26 + gone * 60}) rotate(${-gone * 18})`} opacity={1 - gone}>
					<Rough shape={{t: 'rect', x: -w / 2, y: -w * 0.65, w, h: w * 1.3}} o={{fill: k === n - 1 ? C.yellow : C.paper, fillStyle: 'solid', strokeWidth: 6}} seed={seed + k * 3} />
					<Txt text={labels[k] ?? `krok ${k + 1}`} x={0} y={-w * 0.32} size={w * 0.14} color={GREY} seed={seed + k * 3 + 1} />
					<Rough shape={{t: 'line', x1: -w * 0.32, y1: -w * 0.1, x2: w * 0.32, y2: -w * 0.1}} o={{strokeWidth: 4, stroke: GREY}} seed={seed + k * 3 + 2} />
					<Rough shape={{t: 'line', x1: -w * 0.32, y1: w * 0.06, x2: w * 0.2, y2: w * 0.06}} o={{strokeWidth: 4, stroke: GREY}} seed={seed + k * 3 + 2} />
				</g>
			);
		})}
	</g>
);

// --- ikony sztuczek (kratka 150×150) ------------------------------------------------------------
export const Icon: React.FC<{i: number; seed?: number}> = ({i, seed = 600}) => {
	const c = SC[i];
	if (i === 0)
		return (
			<g transform="translate(75 75)">
				<Rough shape={{t: 'rect', x: -44, y: -44, w: 88, h: 88}} o={{fill: c, fillStyle: 'hachure', hachureGap: 8, strokeWidth: 7}} seed={seed} />
				<Rough shape={{t: 'lpath', pts: [[-26, 0], [-6, 24], [34, -30]]}} o={{stroke: C.red, strokeWidth: 10}} seed={seed + 1} />
			</g>
		);
	if (i === 1)
		return (
			<g transform="translate(75 100)">
				{[-40, 0, 40].map((x, k) => (
					<g key={k}>
						<Rough shape={{t: 'circle', cx: x, cy: -54 - (k === 1 ? 10 : 0), d: 30}} o={{fill: k === 1 ? c : C.paper, fillStyle: 'solid', strokeWidth: 5}} seed={seed + k * 2} />
						<Rough shape={{t: 'path', d: `M ${x - 20} ${k === 1 ? -10 : 0} C ${x - 20} -36 ${x + 20} -36 ${x + 20} ${k === 1 ? -10 : 0}`}} o={{fill: k === 1 ? c : C.paper, fillStyle: 'solid', strokeWidth: 5}} seed={seed + k * 2 + 1} />
					</g>
				))}
			</g>
		);
	if (i === 2)
		return (
			<g transform="translate(75 75)">
				<Rough shape={{t: 'rect', x: -40, y: -56, w: 80, h: 112}} o={{fill: C.paper, fillStyle: 'solid', strokeWidth: 6}} seed={seed} />
				<Rough shape={{t: 'line', x1: -26, y1: -30, x2: 26, y2: -30}} o={{strokeWidth: 4}} seed={seed + 1} />
				<Rough shape={{t: 'line', x1: -26, y1: -8, x2: 26, y2: -8}} o={{strokeWidth: 4}} seed={seed + 2} />
				<Txt text="+" x={4} y={46} size={70} color={c} seed={seed + 3} />
			</g>
		);
	if (i === 3)
		return (
			<g transform="translate(75 75) rotate(-10)">
				<Card w={120} fill={c} seed={seed} />
			</g>
		);
	return (
		<g transform="translate(75 78)">
			<Rough shape={{t: 'path', d: 'M -40 -10 C -40 -40 40 -40 40 -10 L 40 40 L -40 40 Z'}} o={{fill: c, fillStyle: 'hachure', hachureGap: 8, strokeWidth: 6}} seed={seed} />
			<Rough shape={{t: 'path', d: 'M -26 -12 C -26 -58 26 -58 26 -12'}} o={{strokeWidth: 8}} seed={seed + 1} />
			<Rough shape={{t: 'circle', cx: 0, cy: 14, d: 16}} o={{fill: C.ink, fillStyle: 'solid', strokeWidth: 3}} seed={seed + 2} />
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
	const size = Math.min(100, Math.round(1800 / name.length));
	return (
		<svg width={VW} height={VH} viewBox={`0 0 ${VW} ${VH}`} style={{position: 'absolute', inset: 0}}>
			<rect x={0} y={0} width={VW} height={236} fill={C.paper} />
			<Rough shape={{t: 'line', x1: 40, y1: 236, x2: 1040, y2: 236}} o={{strokeWidth: 5, stroke: GREY}} seed={3} />
			<G x={70} y={52}>
				<IconBox i={i} />
			</G>
			<Txt text={`sztuczka ${i + 1} z 5`} x={244} y={104} size={56} color={GREY} anchor="start" seed={5} />
			<Txt text={name} x={244} y={194} size={size} color={C.red} anchor="start" seed={6} />
		</svg>
	);
};
export const TrickCard: React.FC<{i: number}> = ({i}) => {
	const f = useCurrentFrame();
	const [handle] = useState(() => delayRender('Ładowanie fontu Caveat'));
	useEffect(() => {
		document.fonts.load('700 80px Caveat', 'ąćęłńóśźżĄĆĘŁŃÓŚŹŻ').then(() => continueRender(handle));
	}, [handle]);
	const name = NAMES[i];
	const size = Math.min(210, Math.round(3000 / name.length));
	return (
		<AbsoluteFill style={{backgroundColor: C.paper}}>
			<svg width={HW} height={HH} viewBox={`0 0 ${HW} ${HH}`}>
				<Paper w={HW} h={HH} />
				<G x={960} y={290} s={1.35 * pk(f, 0)}>
					<G x={-75} y={-75}>
						<IconBox i={i} />
					</G>
				</G>
				<Txt text={`sztuczka ${i + 1}`} x={960} y={560} size={96} draw={prog(f, 4, 10)} seed={11} />
				<Txt text={name} x={960} y={760} size={size} color={C.red} draw={prog(f, 8, 16)} seed={12} />
				<Rough shape={{t: 'line', x1: 960 - name.length * size * 0.22, y1: 800, x2: 960 + name.length * size * 0.22, y2: 800}} o={{stroke: SC[i], strokeWidth: 10}} draw={prog(f, 18, 12)} seed={13} />
			</svg>
		</AbsoluteFill>
	);
};

// --- zaproszenie do filmu (lektor mpcta: „To jedna z pięciu sztuczek…”) ------------------------------------
export const CTA_FRAMES = endOf(CTA_LINES) + 30;
export const CtaScene: React.FC<{i: number}> = ({i}) => (
	<Stage v lines={CTA_LINES} vo="mpcta_vo.wav" keys={[{f: 0, x: 540, y: 620, z: 1.04}, {f: CTA_FRAMES, x: 540, y: 620, z: 1}]}>
		{(f) => (
			<g>
				{[0, 1, 2, 3, 4].map((k) => (
					<G key={k} x={140 + k * 200} y={330} s={0.8 * pk(f, 4 + k * 3)}>
						<G x={-75} y={-75}>
							<IconBox i={k} done={k === i ? prog(f, 26, 10) : 0} />
						</G>
					</G>
				))}
				<Txt text="cały film" x={540} y={650} size={170} color={C.red} draw={prog(f, Math.round(CTA_LINES[1].words[4].s * FPS) - 4, 12)} seed={1031} />
				<G x={540} y={830} s={pk(f, Math.round(CTA_LINES[1].words[6].s * FPS))}>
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
