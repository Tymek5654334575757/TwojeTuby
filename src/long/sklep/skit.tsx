// Zestaw filmu „5 sztuczek, przez które w sklepie wydajesz więcej” (Psychorożek, seria „manipulacje”).
// Bazuje na src/long/manip/mkit.tsx (scena, kamera, marionetka, rekwizyty); tu: nazwy i ikony sztuczek,
// plansze, nagłówek shortu, zaproszenie do filmu i nowe rekwizyty sklepowe (katalog, sukienka, kubki, czekoladki, wino, głośnik).
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Sequence, delayRender, continueRender, useCurrentFrame} from 'remotion';
import {C, Rough, Txt, Paper, clamp01} from '../../kit/sketch';
import {G, prog, pk, endOf, FPS, HW, HH, VW, VH, GREY, LIGHT, SC, Stage} from '../manip/mkit';
import {LINES as CTA_LINES} from '../manip/mpcta.gen';

export * from '../manip/mkit';

export const NAMES = ['efekt dziewiątki', 'wabik', 'efekt zera', 'muzyka w sklepie', 'efekt posiadania'];

// --- ikony sztuczek (kratka 150×150) ------------------------------------------------------------
export const Icon: React.FC<{i: number; seed?: number}> = ({i, seed = 600}) => {
	const c = SC[i];
	if (i === 0)
		return (
			<g transform="translate(75 78) rotate(-10)">
				<Rough shape={{t: 'poly', pts: [[-62, -16], [-44, -38], [62, -38], [62, 38], [-44, 38], [-62, 16]]}} o={{fill: c, fillStyle: 'hachure', hachureGap: 8, strokeWidth: 6}} seed={seed} />
				<Rough shape={{t: 'circle', cx: -42, cy: 0, d: 12}} o={{strokeWidth: 4}} seed={seed + 1} />
				<Txt text="9,99" x={12} y={16} size={44} seed={seed + 2} />
			</g>
		);
	if (i === 1)
		return (
			<g transform="translate(78 92)">
				<Duck c={c} seed={seed} />
			</g>
		);
	if (i === 2)
		return (
			<g>
				<Rough shape={{t: 'circle', cx: 66, cy: 74, d: 96}} o={{fill: c, fillStyle: 'hachure', hachureGap: 8, strokeWidth: 7}} seed={seed} />
				<Rough shape={{t: 'ellipse', cx: 66, cy: 74, w: 40, h: 64}} o={{fill: C.paper, fillStyle: 'solid', strokeWidth: 6}} seed={seed + 1} />
				<Txt text="zł" x={120} y={130} size={40} seed={seed + 2} />
			</g>
		);
	if (i === 3)
		return (
			<g transform="translate(75 75)">
				<Note c={c} seed={seed} />
			</g>
		);
	return (
		<g transform="translate(70 80) scale(0.9)">
			<Mug c={c} seed={seed} />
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

// --- zaproszenie do filmu (ten sam lektor co w „5 manipulacjach”) ------------------------------------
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

// --- rekwizyty sklepowe ---------------------------------------------------------------------------------
// Kaczka-wabik (drewniana), (0,0) = środek dołu.
export const Duck: React.FC<{c?: string; seed?: number; draw?: number; s?: number}> = ({c = SC[1], seed = 1300, draw = 1, s = 1}) => (
	<g transform={`scale(${s})`}>
		<Rough shape={{t: 'path', d: 'M -62 0 C -70 -30 -50 -52 -10 -50 C 0 -74 20 -88 40 -78 C 58 -70 58 -50 44 -42 L 66 -36 L 44 -28 C 56 -14 50 0 30 0 Z'}} o={{fill: c, fillStyle: 'hachure', hachureGap: 8, strokeWidth: 6}} draw={draw} seed={seed} />
		<Rough shape={{t: 'circle', cx: 34, cy: -64, d: 9}} o={{fill: C.ink, fillStyle: 'solid', strokeWidth: 3}} draw={draw} seed={seed + 1} />
		<Rough shape={{t: 'path', d: 'M -40 -24 C -20 -34 0 -30 10 -18'}} o={{strokeWidth: 5}} draw={draw} seed={seed + 2} />
		<Rough shape={{t: 'line', x1: -70, y1: 4, x2: 70, y2: 4}} o={{strokeWidth: 5, stroke: GREY}} draw={draw} seed={seed + 3} />
	</g>
);
// Nuty, (0,0) = środek.
export const Note: React.FC<{c?: string; seed?: number; draw?: number; s?: number}> = ({c = SC[3], seed = 1310, draw = 1, s = 1}) => (
	<g transform={`scale(${s})`}>
		<Rough shape={{t: 'ellipse', cx: -30, cy: 34, w: 40, h: 30}} o={{fill: c, fillStyle: 'solid', strokeWidth: 5}} draw={draw} seed={seed} />
		<Rough shape={{t: 'ellipse', cx: 36, cy: 22, w: 40, h: 30}} o={{fill: c, fillStyle: 'solid', strokeWidth: 5}} draw={draw} seed={seed + 1} />
		<Rough shape={{t: 'lpath', pts: [[-12, 32], [-12, -46], [54, -58], [54, 20]]}} o={{strokeWidth: 7}} draw={draw} seed={seed + 2} />
		<Rough shape={{t: 'line', x1: -12, y1: -26, x2: 54, y2: -38}} o={{strokeWidth: 7}} draw={draw} seed={seed + 3} />
	</g>
);
// Kubek z herbem, (0,0) = środek dołu.
export const Mug: React.FC<{c?: string; seed?: number; draw?: number; s?: number; crest?: boolean}> = ({c = SC[4], seed = 1320, draw = 1, s = 1, crest = true}) => (
	<g transform={`scale(${s})`}>
		<Rough shape={{t: 'path', d: 'M 40 -78 C 86 -82 86 -18 40 -22'}} o={{strokeWidth: 8}} draw={draw} seed={seed + 1} />
		<Rough shape={{t: 'rect', x: -48, y: -100, w: 92, h: 100}} o={{fill: c, fillStyle: 'hachure', hachureGap: 8, strokeWidth: 6}} draw={draw} seed={seed} />
		{crest && <Rough shape={{t: 'path', d: 'M -18 -76 L 14 -76 L 14 -50 C 14 -36 -2 -30 -2 -30 C -2 -30 -18 -36 -18 -50 Z'}} o={{fill: C.paper, fillStyle: 'solid', strokeWidth: 4}} draw={draw} seed={seed + 2} />}
	</g>
);
// Katalog z sukienką; (0,0) = środek. label = wersja, price = cena na metce.
export const Catalog: React.FC<{w?: number; label?: string; price?: string; priceDraw?: number; seed?: number; draw?: number; fill?: string}> = ({w = 260, label, price, priceDraw = 1, seed = 1330, draw = 1, fill = C.paper}) => {
	const h = w * 1.3;
	return (
		<g>
			<Rough shape={{t: 'rect', x: -w / 2 + 10, y: -h / 2 + 10, w, h}} o={{fill: LIGHT, fillStyle: 'solid', strokeWidth: 5}} draw={draw} seed={seed + 9} />
			<Rough shape={{t: 'rect', x: -w / 2, y: -h / 2, w, h}} o={{fill, fillStyle: 'solid', strokeWidth: 6}} draw={draw} seed={seed} />
			{label && <Txt text={label} x={0} y={-h / 2 + w * 0.2} size={w * 0.16} color={GREY} draw={draw} seed={seed + 1} />}
			<G x={0} y={h * 0.12} s={w / 260}>
				<Dress draw={draw} seed={seed + 2} />
			</G>
			{price && priceDraw > 0 && (
				<G x={w * 0.3} y={h * 0.34} s={w / 260} r={-8}>
					<g opacity={clamp01(priceDraw * 3)} transform={`scale(${0.4 + 0.6 * clamp01(priceDraw)})`}>
						<Rough shape={{t: 'poly', pts: [[-70, -12], [-52, -34], [70, -34], [70, 34], [-52, 34], [-70, 12]]}} o={{fill: C.yellow, fillStyle: 'solid', strokeWidth: 5}} seed={seed + 3} />
						<Txt text={price} x={8} y={16} size={46} seed={seed + 4} />
					</g>
				</G>
			)}
		</g>
	);
};
// Sukienka, (0,0) = środek.
export const Dress: React.FC<{c?: string; seed?: number; draw?: number}> = ({c = SC[0], seed = 1340, draw = 1}) => (
	<g>
		<Rough shape={{t: 'path', d: 'M -26 -96 L 26 -96 L 34 -56 L 78 74 L -78 74 L -34 -56 Z'}} o={{fill: c, fillStyle: 'hachure', hachureGap: 9, strokeWidth: 6}} draw={draw} seed={seed} />
		<Rough shape={{t: 'line', x1: -34, y1: -56, x2: 34, y2: -56}} o={{strokeWidth: 5}} draw={draw} seed={seed + 1} />
		<Rough shape={{t: 'lpath', pts: [[-20, -96], [-14, -120]]}} o={{strokeWidth: 4}} draw={draw} seed={seed + 2} />
		<Rough shape={{t: 'lpath', pts: [[20, -96], [14, -120]]}} o={{strokeWidth: 4}} draw={draw} seed={seed + 3} />
	</g>
);
// Kubek kawy na wynos, rozmiar s (0,0) = środek dołu.
export const Cup: React.FC<{h?: number; seed?: number; draw?: number; fill?: string; label?: string}> = ({h = 160, seed = 1350, draw = 1, fill = C.paper, label}) => {
	const w = h * 0.62;
	return (
		<g>
			<Rough shape={{t: 'poly', pts: [[-w / 2, -h], [w / 2, -h], [w * 0.38, 0], [-w * 0.38, 0]]}} o={{fill, fillStyle: 'hachure', hachureGap: 9, strokeWidth: 6}} draw={draw} seed={seed} />
			<Rough shape={{t: 'rect', x: -w / 2 - 8, y: -h - 22, w: w + 16, h: 24}} o={{fill: C.paper, fillStyle: 'solid', strokeWidth: 5}} draw={draw} seed={seed + 1} />
			<Rough shape={{t: 'rect', x: -w * 0.46, y: -h * 0.66, w: w * 0.92, h: h * 0.3}} o={{fill: '#C98A4B', fillStyle: 'solid', strokeWidth: 4}} draw={draw} seed={seed + 2} />
			{label && <Txt text={label} x={0} y={-h * 0.43} size={Math.min(54, h * 0.24)} color={C.paper} draw={draw} seed={seed + 3} />}
		</g>
	);
};
// Czekoladka „Kiss” (kropla w folii) i pralinka (kula w złotku); (0,0) = środek dołu.
export const Kiss: React.FC<{s?: number; seed?: number; draw?: number}> = ({s = 1, seed = 1360, draw = 1}) => (
	<g transform={`scale(${s})`}>
		<Rough shape={{t: 'path', d: 'M 0 -96 C 10 -60 56 -36 56 -10 C 56 4 40 6 0 6 C -40 6 -56 4 -56 -10 C -56 -36 -10 -60 0 -96 Z'}} o={{fill: '#B9B9B9', fillStyle: 'hachure', hachureGap: 8, strokeWidth: 6}} draw={draw} seed={seed} />
		<Rough shape={{t: 'path', d: 'M 0 -96 C 6 -110 16 -118 30 -122'}} o={{strokeWidth: 4, stroke: GREY}} draw={draw} seed={seed + 1} />
	</g>
);
export const Truffle: React.FC<{s?: number; seed?: number; draw?: number}> = ({s = 1, seed = 1365, draw = 1}) => (
	<g transform={`scale(${s})`}>
		<Rough shape={{t: 'circle', cx: 0, cy: -52, d: 104}} o={{fill: '#B4342C', fillStyle: 'hachure', hachureGap: 8, strokeWidth: 6}} draw={draw} seed={seed} />
		<Rough shape={{t: 'path', d: 'M -52 -52 L -86 -72 L -82 -32 Z M 52 -52 L 86 -72 L 82 -32 Z'}} o={{fill: C.yellow, fillStyle: 'solid', strokeWidth: 5}} draw={draw} seed={seed + 1} />
	</g>
);
// Butelka wina z etykietą; (0,0) = środek dołu.
export const Wine: React.FC<{s?: number; fill?: string; label?: string; seed?: number; draw?: number}> = ({s = 1, fill = '#7A2E3A', label, seed = 1370, draw = 1}) => (
	<g transform={`scale(${s})`}>
		<Rough shape={{t: 'path', d: 'M -12 -230 L 12 -230 L 12 -170 C 36 -150 40 -130 40 -110 L 40 0 L -40 0 L -40 -110 C -40 -130 -36 -150 -12 -170 Z'}} o={{fill, fillStyle: 'hachure', hachureGap: 8, strokeWidth: 6}} draw={draw} seed={seed} />
		<Rough shape={{t: 'rect', x: -32, y: -96, w: 64, h: 56}} o={{fill: C.paper, fillStyle: 'solid', strokeWidth: 4}} draw={draw} seed={seed + 1} />
		{label && <Txt text={label} x={0} y={-58} size={34} draw={draw} seed={seed + 2} />}
	</g>
);
// Flaga (szkic), (0,0) = środek; fr = pionowe pasy Francji, de = poziome pasy Niemiec.
export const Flag: React.FC<{k: 'fr' | 'de'; w?: number; seed?: number; draw?: number; wave?: number}> = ({k, w = 120, seed = 1380, draw = 1, wave = 0}) => {
	const h = w * 0.66;
	const cols = k === 'fr' ? ['#3A5BA8', C.paper, '#D94A3A'] : ['#2A2522', '#D94A3A', '#F2C230'];
	return (
		<g transform={`skewY(${wave * 4})`}>
			{cols.map((c, j) =>
				k === 'fr' ? (
					<rect key={j} x={-w / 2 + (j * w) / 3} y={-h / 2} width={w / 3 + 1} height={h} fill={c} opacity={draw} />
				) : (
					<rect key={j} x={-w / 2} y={-h / 2 + (j * h) / 3} width={w} height={h / 3 + 1} fill={c} opacity={draw} />
				),
			)}
			<Rough shape={{t: 'rect', x: -w / 2, y: -h / 2, w, h}} o={{strokeWidth: 5}} draw={draw} seed={seed} />
		</g>
	);
};
// Głośnik z falami (p = głośność 0–1); (0,0) = środek.
export const Speaker: React.FC<{f: number; p?: number; seed?: number; draw?: number}> = ({f, p = 1, seed = 1390, draw = 1}) => (
	<g>
		<Rough shape={{t: 'poly', pts: [[-50, -26], [-20, -26], [16, -60], [16, 60], [-20, 26], [-50, 26]]}} o={{fill: GREY, fillStyle: 'solid', strokeWidth: 6}} draw={draw} seed={seed} />
		{p > 0 &&
			[0, 1, 2].map((k) => {
				const ph = ((f / 6 + k / 3) % 1) * p;
				return <path key={k} d={`M ${36 + k * 26} ${-30 - k * 16} Q ${52 + k * 30} 0 ${36 + k * 26} ${30 + k * 16}`} stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" opacity={(1 - ph) * p} />;
			})}
	</g>
);
// Półka sklepowa (deska + wspornik), (0,0) = lewy koniec deski.
export const Shelf: React.FC<{w: number; seed?: number; draw?: number}> = ({w, seed = 1395, draw = 1}) => (
	<g>
		<Rough shape={{t: 'rect', x: 0, y: 0, w, h: 26}} o={{fill: '#C9A47A', fillStyle: 'solid', strokeWidth: 6}} draw={draw} seed={seed} />
		<Rough shape={{t: 'lpath', pts: [[30, 26], [30, 70], [70, 26]]}} o={{strokeWidth: 5}} draw={draw} seed={seed + 1} />
		<Rough shape={{t: 'lpath', pts: [[w - 30, 26], [w - 30, 70], [w - 70, 26]]}} o={{strokeWidth: 5}} draw={draw} seed={seed + 2} />
	</g>
);
// Koszyk na zakupy, (0,0) = środek dołu.
export const Basket: React.FC<{w?: number; seed?: number; draw?: number; children?: React.ReactNode}> = ({w = 260, seed = 1400, draw = 1, children}) => (
	<g>
		<Rough shape={{t: 'path', d: `M ${-w * 0.36} ${-w * 0.36} C ${-w * 0.3} ${-w * 0.72} ${w * 0.3} ${-w * 0.72} ${w * 0.36} ${-w * 0.36}`}} o={{strokeWidth: 7}} draw={draw} seed={seed + 1} />
		{children}
		<Rough shape={{t: 'poly', pts: [[-w / 2, -w * 0.38], [w / 2, -w * 0.38], [w * 0.4, 0], [-w * 0.4, 0]]}} o={{fill: SC[1], fillStyle: 'hachure', hachureGap: 10, strokeWidth: 6}} draw={draw} seed={seed} />
	</g>
);
// Gazeta / tygodnik, (0,0) = środek.
export const Magazine: React.FC<{w?: number; title?: string; seed?: number; draw?: number}> = ({w = 200, title = 'tygodnik', seed = 1410, draw = 1}) => {
	const h = w * 1.3;
	return (
		<g>
			<Rough shape={{t: 'rect', x: -w / 2, y: -h / 2, w, h}} o={{fill: C.paper, fillStyle: 'solid', strokeWidth: 6}} draw={draw} seed={seed} />
			<Rough shape={{t: 'rect', x: -w / 2, y: -h / 2, w, h: h * 0.2}} o={{fill: C.red, fillStyle: 'solid', strokeWidth: 5}} draw={draw} seed={seed + 1} />
			<Txt text={title} x={0} y={-h / 2 + h * 0.15} size={w * 0.17} color={C.paper} draw={draw} seed={seed + 2} />
			{[0, 1, 2, 3].map((k) => (
				<Rough key={k} shape={{t: 'line', x1: -w / 2 + 20, y1: -h * 0.12 + k * h * 0.15, x2: w / 2 - 20 - (k % 2) * 30, y2: -h * 0.12 + k * h * 0.15}} o={{strokeWidth: 4, stroke: GREY}} draw={draw} seed={seed + 3 + k} />
			))}
		</g>
	);
};
// Monitor z „www”, (0,0) = środek.
export const Screen: React.FC<{w?: number; seed?: number; draw?: number}> = ({w = 220, seed = 1420, draw = 1}) => (
	<g>
		<Rough shape={{t: 'rect', x: -w / 2, y: -w * 0.36, w, h: w * 0.62}} o={{fill: '#EEF4FF', fillStyle: 'solid', strokeWidth: 6}} draw={draw} seed={seed} />
		<Rough shape={{t: 'lpath', pts: [[-30, w * 0.26], [-40, w * 0.4], [40, w * 0.4], [30, w * 0.26]]}} o={{strokeWidth: 5}} draw={draw} seed={seed + 1} />
		<Txt text="www" x={0} y={w * 0.04} size={w * 0.24} color={C.blue} draw={draw} seed={seed + 2} />
	</g>
);
// Tabliczka z napisem (np. „OKAZJA!”), (0,0) = środek.
export const Sign: React.FC<{text: string; w?: number; size?: number; fill?: string; color?: string; seed?: number; draw?: number}> = ({text, w, size = 70, fill = C.red, color = C.paper, seed = 1430, draw = 1}) => {
	const ww = w ?? text.length * size * 0.5 + 60;
	return (
		<g>
			<Rough shape={{t: 'rect', x: -ww / 2, y: -size * 0.72, w: ww, h: size * 1.2}} o={{fill, fillStyle: 'solid', strokeWidth: 6}} draw={draw} seed={seed} />
			<Txt text={text} x={0} y={size * 0.12} size={size} color={color} draw={draw} seed={seed + 1} />
		</g>
	);
};
// Siatka kropek-ludzi (zwykłe SVG, żeby 100 sztuk nie obciążało renderu); col(i) = kolor i-tej kropki.
export const Dots: React.FC<{n?: number; cols?: number; gap?: number; r?: number; col: (i: number) => string; draw?: number}> = ({n = 100, cols = 10, gap = 40, r = 14, col, draw = 1}) => (
	<g>
		{Array.from({length: n}, (_, i) => {
			const shown = clamp01(draw * n * 1.2 - i * 1.2 + 1);
			if (shown <= 0) return null;
			return <circle key={i} cx={(i % cols) * gap} cy={Math.floor(i / cols) * gap} r={r * shown} fill={col(i)} stroke={C.ink} strokeWidth={3} />;
		})}
	</g>
);
// Karta oferty (prenumerata): ikona + podpis + cena, (0,0) = środek.
export const Offer: React.FC<{w?: number; title: string; price: string; icon: React.ReactNode; seed?: number; draw?: number; fill?: string; priceColor?: string}> = ({w = 300, title, price, icon, seed = 1440, draw = 1, fill = C.paper, priceColor = C.red}) => {
	const h = w * 1.25;
	return (
		<g>
			<Rough shape={{t: 'rect', x: -w / 2, y: -h / 2, w, h}} o={{fill, fillStyle: 'solid', strokeWidth: 6}} draw={draw} seed={seed} />
			<g transform={`translate(0 ${-h * 0.14})`}>{icon}</g>
			<Txt text={title} x={0} y={h * 0.2} size={w * 0.15} color={GREY} draw={draw} seed={seed + 1} />
			<Txt text={price} x={0} y={h * 0.42} size={w * 0.23} color={priceColor} draw={draw} seed={seed + 2} />
		</g>
	);
};
