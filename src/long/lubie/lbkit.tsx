// Zestaw filmu „5 sztuczek, po których lubisz obcego” (Psychorożek, seria „manipulacje”).
// Bazuje na zkit; tu nazwy, ikony, plansze, zaproszenie i wspólne układy (słupki, „jak to rozpoznać?”, montaż sceny).
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Sequence, delayRender, continueRender, useCurrentFrame} from 'remotion';
import {C, Rough, Txt, Paper} from '../../kit/sketch';
import {
	G, prog, pk, pv, on, hitsAt, endOf, FPS, HW, HH, VW, VH, RW, GREY, LIGHT, SC, Stage, Hero, Other, Bar, Say, Floor, Stamp, Aha, Thought, Heart, keepLen, CutShort, keepFrom,
	type Shot, type VoLine,
} from '../manip/mkit';
import {shots, Asker} from '../zdania/zkit';
import {LINES as CTA_LINES} from './lbcta.gen';
export * from '../zdania/zkit';

export const NAMES = ['„ja też!”', 'twoje imię', 'echo', 'komplement', '„jak się pan czuje?”'];
export const FL = 900;
export const VFL = 1060;

// --- ikony (kratka 150×150) ------------------------------------------------------------------
export const Icon: React.FC<{i: number; seed?: number}> = ({i, seed = 600}) => {
	const c = SC[i];
	if (i === 0)
		return (
			<g transform="translate(75 75)">
				<Rough shape={{t: 'circle', cx: -24, cy: 0, d: 84}} o={{fill: c, fillStyle: 'hachure', hachureGap: 8, strokeWidth: 6}} seed={seed} />
				<Rough shape={{t: 'circle', cx: 24, cy: 0, d: 84}} o={{fill: c, fillStyle: 'hachure', hachureGap: 8, hachureAngle: 41, strokeWidth: 6}} seed={seed + 1} />
			</g>
		);
	if (i === 1) return <g transform="translate(75 78) scale(0.42)"><Badge name="Marek" seed={seed} /></g>;
	if (i === 2)
		return (
			<g transform="translate(75 75)">
				{[1, 0.66, 0.36].map((k, n) => (
					<Rough key={n} shape={{t: 'circle', cx: 0, cy: 0, d: 118 * k}} o={{strokeWidth: 7, stroke: n === 2 ? C.red : C.ink, fill: n === 2 ? C.red : undefined, fillStyle: 'solid'}} seed={seed + n} />
				))}
			</g>
		);
	if (i === 3) return <g transform="translate(75 80) scale(0.62)"><Heart /></g>;
	return (
		<g transform="translate(75 70)">
			<Rough shape={{t: 'path', d: 'M -56 -40 L 56 -40 L 56 26 L 0 26 L -26 52 L -22 26 L -56 26 Z'}} o={{fill: C.paper, fillStyle: 'solid', strokeWidth: 6}} seed={seed} />
			<Txt text="?" x={0} y={18} size={76} color={C.red} seed={seed + 1} />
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

// --- rekwizyty -----------------------------------------------------------------------------------
// Identyfikator z imieniem; (0,0) = środek.
export const Badge: React.FC<{name: string; w?: number; seed?: number; fill?: string}> = ({name, w = 300, seed = 6300, fill = SC[1]}) => (
	<g>
		<Rough shape={{t: 'rect', x: -w / 2, y: -w * 0.32, w, h: w * 0.64}} o={{fill: C.paper, fillStyle: 'solid', strokeWidth: 7}} seed={seed} />
		<Rough shape={{t: 'rect', x: -w / 2, y: -w * 0.32, w, h: w * 0.17}} o={{fill, fillStyle: 'solid', strokeWidth: 6}} seed={seed + 1} />
		<Txt text={name} x={0} y={w * 0.19} size={w * 0.34} seed={seed + 2} />
	</g>
);
// Odcisk palca; (0,0) = środek.
export const Finger: React.FC<{s?: number; draw?: number; color?: string; seed?: number}> = ({s = 1, draw = 1, color = C.ink, seed = 6320}) => (
	<g transform={`scale(${s})`}>
		<Rough shape={{t: 'ellipse', cx: 0, cy: 0, w: 230, h: 300}} o={{fill: C.paper, fillStyle: 'solid', strokeWidth: 6}} draw={draw} seed={seed} />
		{[0, 1, 2, 3, 4].map((k) => (
			<Rough key={k} shape={{t: 'path', d: `M ${-24 - k * 17} ${70 + k * 8} C ${-34 - k * 19} ${-40 - k * 18} ${34 + k * 19} ${-40 - k * 18} ${24 + k * 17} ${70 + k * 8}`}} o={{stroke: color, strokeWidth: 6}} draw={draw} seed={seed + 1 + k} />
		))}
	</g>
);
// Kameleon; c = kolor skóry, (0,0) = środek dołu.
export const Chameleon: React.FC<{c: string; f: number; s?: number}> = ({c, f, s = 1}) => (
	<g transform={`scale(${s})`}>
		<Rough shape={{t: 'line', x1: -330, y1: 0, x2: 330, y2: -10}} o={{strokeWidth: 16, stroke: '#8A5A2B'}} seed={6340} />
		<Rough shape={{t: 'path', d: 'M -130 -30 C -200 -30 -270 -10 -250 60 C -235 110 -170 100 -180 60 C -186 40 -214 44 -210 62'}} o={{strokeWidth: 16, stroke: c}} seed={6341} />
		<Rough shape={{t: 'path', d: 'M -150 -20 C -150 -170 40 -190 110 -110 C 170 -170 230 -120 226 -80 C 222 -40 150 -30 110 -30 Z'}} o={{fill: c, fillStyle: 'solid', strokeWidth: 7}} seed={6342} />
		{[-70, 60].map((x, k) => (
			<Rough key={k} shape={{t: 'lpath', pts: [[x, -30], [x - 16, -6], [x + 14, -4]]}} o={{strokeWidth: 9}} seed={6343 + k} />
		))}
		<Rough shape={{t: 'circle', cx: 160, cy: -104, d: 52}} o={{fill: C.paper, fillStyle: 'solid', strokeWidth: 6}} seed={6346} />
		<circle cx={160 + Math.sin(f / 9) * 10} cy={-104 + Math.cos(f / 13) * 6} r={9} fill={C.ink} />
		<Rough shape={{t: 'path', d: 'M 150 -56 Q 190 -44 222 -66'}} o={{strokeWidth: 6}} seed={6347} />
	</g>
);

// --- drobne skróty: napis i element wskakujący na słowie ------------------------------------------------
export const L: React.FC<{f: number; a: number; text: string; x: number; y: number; size?: number; color?: string; out?: number; anchor?: 'start' | 'middle' | 'end'; seed?: number}> = ({f, a, text, x, y, size = 70, color = C.ink, out = 1e9, anchor = 'middle', seed}) =>
	f < a - 4 || f > out + 6 ? null : (
		<g opacity={1 - prog(f, out, 6)}>
			<Txt text={text} x={x} y={y} size={size} color={color} anchor={anchor} draw={prog(f, a - 4, 10)} seed={seed ?? 6400 + text.length * 7} />
		</g>
	);
export const P: React.FC<{f: number; a: number; x: number; y: number; s?: number; r?: number; out?: number; children: React.ReactNode}> = ({f, a, x, y, s = 1, r = 0, out = 1e9, children}) =>
	f < a - 5 || f > out + 6 ? null : (
		<G x={x} y={y} s={s * pk(f, a - 5) * (1 - prog(f, out, 6))} r={r}>
			{children}
		</G>
	);

// Słupki: najpierw stoi osoba, która prosi, potem zamienia się w słupek na słowie z liczbą.
export type BarIt = {v: number; label?: string; t: number; from: number; under: string; color?: string; say?: string; hair?: 'long' | 'bun'; coat?: boolean; prop?: React.ReactNode};
export const Bars: React.FC<{f: number; v: boolean; items: BarIt[]; stamp?: {text: string; t: number}}> = ({f, v, items, stamp}) => {
	const base = pv(v, 890, 950);
	const n = items.length;
	const gap = n === 2 ? pv(v, 640, 480) : pv(v, 470, 330);
	const sx = 960 - ((n - 1) * gap) / 2;
	const hMax = (pv(v, 540, 640) / Math.max(...items.map((i) => i.v))) * 100; // najwyższy słupek zawsze wypełnia kadr
	return (
		<g>
			<Rough shape={{t: 'line', x1: pv(v, 260, 450), y1: base, x2: pv(v, 1660, 1470), y2: base}} o={{strokeWidth: 6}} seed={6450} />
			{items.map((it, k) => {
				const x = sx + k * gap;
				return (
					<g key={k}>
						<Asker f={f} from={items[0].from + k * 5} to={it.t - 8} x={x} y={base} s={pv(v, 1.5, 1.35)} seed={6460 + k * 13} hair={it.hair} coat={it.coat}>
							{it.prop && <g transform="translate(104 -150)">{it.prop}</g>}
						</Asker>
						{it.say && (
							<P f={f} a={it.from + 6} out={it.t - 8} x={x} y={pv(v, 290, 380)}>
								<Say x={0} y={0} text={it.say} size={pv(v, 72, n === 2 ? 72 : 56)} tx={0} ty={110} seed={6500 + k * 5} />
							</P>
						)}
						<Bar x={x} base={base} v={it.v} label={it.label} f={f} a={it.t - 4} hMax={hMax} w={pv(v, 190, 190)} color={it.color ?? SC[k]} seed={6520 + k * 5} />
						<L f={f} a={it.t} text={it.under} x={x} y={base + 82} size={n === 2 ? pv(v, 80, 72) : pv(v, 74, 62)} color={GREY} seed={6540 + k} />
					</g>
				);
			})}
			{stamp && (
				<P f={f} a={stamp.t} x={pv(v, 780, 780)} y={pv(v, 210, 190)}>
					<Stamp text={stamp.text} rot={-8} s={pv(v, 1.1, 1.05)} />
				</P>
			)}
		</g>
	);
};

// „Jak to rozpoznać?”: metamorfoza, bohater i pytanie w chmurce; dalej dzieci (elementy własne).
export const Rec: React.FC<{f: number; v: boolean; a: number; q: number; b: number; ask: number; lead?: string; lines: string[]; out?: number; mood?: 'smile' | 'flat'; children?: React.ReactNode}> = ({f, v, a, q, b, ask, lead, lines, out = 1e9, mood = 'flat', children}) => {
	const hx = pv(v, 480, 960);
	const hy = pv(v, FL, VFL);
	const end = Math.max(b + 14, ask - 4);
	const ts = pv(v, 78, 76);
	const w = Math.max(...lines.map((l) => l.length)) * ts * 0.42 + 200;
	return (
		<g>
			<Floor x0={pv(v, 200, 440)} x1={pv(v, 1720, 1480)} y={hy} />
			{(f < q - 2 || f > end) && <Hero x={hx} y={hy} s={pv(v, 1.45, 1.3)} seed={540} mood={mood} arms={f >= ask ? 'point' : 'down'} />}
			{f >= a - 6 && f < b && (
				<G x={v ? 960 : 1200} y={v ? 250 : 500} s={pk(f, a - 6)} r={-3}>
					<Txt text="jak to" x={0} y={-30} size={130} seed={5920} />
					<Txt text="rozpoznać?" x={0} y={110} size={150} color={C.blue} seed={5921} />
				</G>
			)}
			{lead && <L f={f} a={b + 2} out={ask - 8} text={lead} x={pv(v, 1180, 960)} y={pv(v, 460, 300)} size={Math.min(pv(v, 170, 130), Math.round(1800 / lead.length))} color={C.red} />}
			<Aha x={hx} y={hy} s={pv(v, 1.45, 1.3)} a={q} b={b} until={end} />
			<P f={f} a={ask} out={out} x={pv(v, 1160, 960)} y={pv(v, 330, 290)}>
				<Thought w={w} h={lines.length > 1 ? 300 : 220} tail={pv(v, [-0.7, 1], [0, 1])}>
					{lines.map((l, k) => (
						<Txt key={k} text={l} x={0} y={26 + (k - (lines.length - 1) / 2) * ts * 1.1} size={ts} color={k === lines.length - 1 ? C.red : C.ink} draw={prog(f, ask + k * 8, 12)} seed={6560 + k} />
					))}
				</Thought>
			</P>
			{children}
		</g>
	);
};

// --- montaż rozdziału ----------------------------------------------------------------------------
export type Room = [number, React.FC<{f: number; v: boolean}>];
export const chapter = (o: {lines: VoLine[]; vo: string; i: number; rooms: Room[]; hits: number[]; cut: number[]; pans?: Shot[]}) => {
	const frames = Math.round((o.lines[o.lines.length - 1].e + 1.0) * FPS);
	const SH = [...o.rooms.map(([a], i) => [i === 0 ? 0 : a + 2, i, [0, 0, 1], [0, 0, 1], 14] as Shot), ...(o.pans ?? [])].sort((x, y) => x[0] - y[0]);
	const Scene: React.FC<{v?: boolean}> = ({v = false}) => (
		<Stage beat v={v} lines={o.lines} vo={o.vo} keys={shots(v, SH)} hits={hitsAt(o.hits.map((t) => [t, 0.5] as [number, number]))} head={<VHead i={o.i} />}>
			{(f) => (
				<g>
					{o.rooms.map(([a, R], i) => {
						const b = o.rooms[i + 1]?.[0] ?? 99999;
						return on(f, i === 0 ? 0 : a - 14, b) ? (
							<g key={i} transform={`translate(${i * RW} 0)`}>
								<R f={f} v={v} />
							</g>
						) : null;
					})}
				</g>
			)}
		</Stage>
	);
	const keep = keepFrom(o.lines, o.cut, null, frames);
	const scene = keepLen(keep);
	const Film: React.FC = () => (
		<WithCard card={<TrickCard i={o.i} />}>
			<Scene />
		</WithCard>
	);
	const Short: React.FC = () => (
		<ShortWithCta sceneFrames={scene} i={o.i}>
			<CutShort keep={keep}>
				<Scene v />
			</CutShort>
		</ShortWithCta>
	);
	const Vert: React.FC = () => <Scene v />;
	return {Film, Short, Vert, frames, scene};
};

// --- nagłówek shortu i plansza rozdziału ------------------------------------------------------------
export const VHead: React.FC<{i: number}> = ({i}) => {
	const name = NAMES[i];
	const size = Math.min(110, Math.round(1500 / name.length));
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
				<Txt text={`sztuczka ${i + 1}`} x={960} y={560} size={96} draw={prog(f, 4, 10)} seed={11} />
				<Txt text={name} x={960} y={760} size={size} color={C.red} draw={prog(f, 8, 16)} seed={12} />
				<Rough shape={{t: 'line', x1: 960 - name.length * size * 0.22, y1: 800, x2: 960 + name.length * size * 0.22, y2: 800}} o={{stroke: SC[i], strokeWidth: 10}} draw={prog(f, 18, 12)} seed={13} />
			</svg>
		</AbsoluteFill>
	);
};

// --- zaproszenie do filmu (lektor lbcta) ------------------------------------
export const CTA_FRAMES = endOf(CTA_LINES) + 30;
export const CtaScene: React.FC<{i: number}> = ({i}) => (
	<Stage v lines={CTA_LINES} vo="lbcta_vo.wav" keys={[{f: 0, x: 540, y: 700, z: 1.04}, {f: CTA_FRAMES, x: 540, y: 700, z: 1}]}>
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

