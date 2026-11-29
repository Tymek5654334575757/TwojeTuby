// Zestaw filmu „Historia CD Projektu” (Szczęście Pieniędzy Nie Daje). Bazuje na src/long/garaze/gkit
// (scena, kamera kk, pokoje, napisy, CutShort). Tu: motyw płyty CD (plansze rozdziałów), pudełka gier
// (tytuły tylko jako napisy, bez logo), stragan z giełdy, wykres kursu, konsola, telewizor i rekwizyty.
// Prawdziwe osoby tylko jako ogólne postacie i napisy, bez podobieństwa.
import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {AmberStage, ip, pk, EIO, P, G, FText, clamp01, prog, endOf, Room, VW, HW, HH} from '../amber/kit';
import {LINES as CTA_LINES} from './cdcta.gen';

export * from '../garaze/gkit';

// --- płyta CD (środek w 0,0) ---------------------------------------------------------------------------------
export const Disc: React.FC<{r?: number; spin?: number; label?: string; labelColor?: string; pirate?: boolean; text?: string}> = ({r = 120, spin = 0, label, labelColor = P.gold, pirate = false, text}) => (
	<g transform={`rotate(${spin})`}>
		<circle r={r} fill="#D5DBE0" stroke={P.navy} strokeWidth={Math.max(4, r * 0.05)} />
		{['#E6C8D8', '#C8DCE6', '#E6E0B8'].map((c, k) => (
			<path key={k} d={`M ${Math.cos(-0.9 + k * 0.5) * r * 0.9} ${Math.sin(-0.9 + k * 0.5) * r * 0.9} A ${r * 0.9} ${r * 0.9} 0 0 1 ${Math.cos(-0.5 + k * 0.5) * r * 0.9} ${Math.sin(-0.5 + k * 0.5) * r * 0.9}`} stroke={c} strokeWidth={r * 0.32} fill="none" opacity={0.8} />
		))}
		<circle r={r * 0.44} fill={pirate ? P.white : labelColor} stroke={P.navy} strokeWidth={Math.max(3, r * 0.03)} />
		{label && !pirate && <FText text={label} x={0} y={-r * 0.16} size={r * 0.16} fill={P.navy} />}
		{pirate && <FText text={text ?? 'GRA'} x={0} y={-r * 0.12} size={r * 0.16} fill={P.navy} weight={600} rotate={-8} />}
		<circle r={r * 0.12} fill={P.bg} stroke={P.navy} strokeWidth={Math.max(3, r * 0.03)} />
	</g>
);

// --- pudełko gry (środek dołu w 0,0): tytuł w dwóch liniach, grubość z boku --------------------------------------
export const GameBox: React.FC<{w?: number; title: string; title2?: string; color?: string; accent?: string; open?: number; children?: React.ReactNode}> = ({w = 240, title, title2, color = P.blue, accent = P.gold, open = 0, children}) => {
	const h = w * 1.3;
	const d = w * 0.22;
	return (
		<g>
			<path d={`M ${w / 2} ${-h} L ${w / 2 + d} ${-h - d * 0.6} L ${w / 2 + d} ${-d * 0.6} L ${w / 2} 0 Z`} fill={color} stroke={P.navy} strokeWidth={6} strokeLinejoin="round" opacity={0.85} />
			<path d={`M ${-w / 2} ${-h} L ${-w / 2 + d} ${-h - d * 0.6} L ${w / 2 + d} ${-h - d * 0.6} L ${w / 2} ${-h} Z`} fill={color} stroke={P.navy} strokeWidth={6} strokeLinejoin="round" />
			{open > 0 && <g transform={`translate(0 ${-h * 0.62})`}>{children}</g>}
			<g transform={`translate(0 ${-h}) rotate(${-open * 18} ${-w / 2} 0) translate(0 ${h})`}>
				<rect x={-w / 2} y={-h} width={w} height={h} rx={6} fill={color} stroke={P.navy} strokeWidth={7} />
				<rect x={-w / 2 + w * 0.08} y={-h + w * 0.1} width={w * 0.84} height={h * 0.5} rx={6} fill={P.navy} opacity={0.3} />
				<circle cx={0} cy={-h + w * 0.1 + h * 0.25} r={w * 0.2} fill={accent} opacity={0.85} />
				<FText text={title} x={0} y={-h * 0.3} size={Math.min(w * 0.16, (w * 0.9) / (0.56 * title.length))} fill={P.white} stroke={P.navy} sw={w * 0.03} />
				{title2 && <FText text={title2} x={0} y={-h * 0.3 + w * 0.17} size={Math.min(w * 0.14, (w * 0.9) / (0.56 * title2.length))} fill={accent} stroke={P.navy} sw={w * 0.03} />}
			</g>
		</g>
	);
};

// --- stragan z giełdy komputerowej (środek dołu w 0,0) -------------------------------------------------------
export const Stall: React.FC<{w?: number; cloth?: string; tarp?: string; children?: React.ReactNode}> = ({w = 640, cloth = P.slate, tarp = '#8C5A4A', children}) => (
	<g>
		<rect x={-w / 2 + 20} y={-420} width={14} height={420} fill="#7A5A3E" stroke={P.navy} strokeWidth={4} />
		<rect x={w / 2 - 34} y={-420} width={14} height={420} fill="#7A5A3E" stroke={P.navy} strokeWidth={4} />
		<path d={`M ${-w / 2 - 30} -400 L ${w / 2 + 30} -400 L ${w / 2 + 10} -470 L ${-w / 2 - 10} -470 Z`} fill={tarp} stroke={P.navy} strokeWidth={6} strokeLinejoin="round" />
		{Array.from({length: 7}).map((_, k) => (
			<path key={k} d={`M ${-w / 2 - 30 + (k * (w + 60)) / 7} -400 q ${(w + 60) / 14} 36 ${(w + 60) / 7} 0`} fill={k % 2 ? P.white : tarp} stroke={P.navy} strokeWidth={4} />
		))}
		<rect x={-w / 2} y={-170} width={w} height={26} rx={6} fill="#A87B4A" stroke={P.navy} strokeWidth={6} />
		<path d={`M ${-w / 2} -150 L ${w / 2} -150 L ${w / 2 - 10} 0 L ${-w / 2 + 10} 0 Z`} fill={cloth} stroke={P.navy} strokeWidth={6} strokeLinejoin="round" />
		<g transform="translate(0 -170)">{children}</g>
	</g>
);

// --- wykres kursu: pts w [0..1] (0 = dół), p = ile narysowane, (0,0) = lewy dolny róg -----------------------------
export const StockChart: React.FC<{w: number; h: number; pts: number[]; p: number; color?: string; area?: boolean; dot?: boolean}> = ({w, h, pts, p, color = P.green, area = true, dot = true}) => {
	const n = pts.length - 1;
	const upto = clamp01(p) * n;
	const xy = (i: number): [number, number] => {
		const k = Math.min(n, Math.floor(i));
		const t = i - k;
		const a = pts[k];
		const b = pts[Math.min(n, k + 1)];
		return [(i / n) * w, -h * (a + (b - a) * t)];
	};
	const path: [number, number][] = [];
	for (let i = 0; i <= Math.floor(upto); i++) path.push(xy(i));
	path.push(xy(upto));
	const d = path.map(([x, y], i) => `${i ? 'L' : 'M'} ${x} ${y}`).join(' ');
	const last = path[path.length - 1];
	return (
		<g>
			<line x1={0} y1={0} x2={w} y2={0} stroke={P.navy} strokeWidth={5} />
			<line x1={0} y1={0} x2={0} y2={-h} stroke={P.navy} strokeWidth={5} />
			{area && p > 0 && <path d={`${d} L ${last[0]} 0 L 0 0 Z`} fill={color} opacity={0.18} />}
			{p > 0 && <path d={d} fill="none" stroke={color} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />}
			{dot && p > 0 && <circle cx={last[0]} cy={last[1]} r={14} fill={color} stroke={P.navy} strokeWidth={5} />}
		</g>
	);
};

// --- pad do gier (środek w 0,0) ---------------------------------------------------------------------------------
export const Gamepad: React.FC<{w?: number; color?: string}> = ({w = 260, color = P.slate}) => (
	<g>
		<path d={`M ${-w * 0.42} ${-w * 0.16} Q ${-w * 0.5} ${w * 0.3} ${-w * 0.3} ${w * 0.26} L ${-w * 0.16} ${w * 0.1} L ${w * 0.16} ${w * 0.1} L ${w * 0.3} ${w * 0.26} Q ${w * 0.5} ${w * 0.3} ${w * 0.42} ${-w * 0.16} Q ${w * 0.36} ${-w * 0.3} ${w * 0.2} ${-w * 0.26} L ${-w * 0.2} ${-w * 0.26} Q ${-w * 0.36} ${-w * 0.3} ${-w * 0.42} ${-w * 0.16} Z`} fill={color} stroke={P.navy} strokeWidth={6} strokeLinejoin="round" />
		<path d={`M ${-w * 0.27} ${-w * 0.08} h ${w * 0.1} M ${-w * 0.22} ${-w * 0.13} v ${w * 0.1}`} stroke={P.white} strokeWidth={w * 0.035} strokeLinecap="round" />
		{[[0.2, -0.12, P.gold], [0.28, -0.04, P.red], [0.12, -0.04, P.green]].map(([x, y, c], k) => (
			<circle key={k} cx={w * (x as number)} cy={w * (y as number)} r={w * 0.035} fill={c as string} stroke={P.navy} strokeWidth={3} />
		))}
	</g>
);

// --- telewizor / monitor płaski (środek dołu w 0,0); screen w układzie (-w/2..w/2, -h..0) -----------------------------
export const Tv: React.FC<{w?: number; children?: React.ReactNode; glow?: string}> = ({w = 420, children, glow = '#1F2B3D'}) => {
	const h = w * 0.58;
	return (
		<g>
			<rect x={-w * 0.06} y={-30} width={w * 0.12} height={30} fill={P.slate} stroke={P.navy} strokeWidth={5} />
			<rect x={-w * 0.22} y={-8} width={w * 0.44} height={14} rx={6} fill={P.slate} stroke={P.navy} strokeWidth={5} />
			<rect x={-w / 2} y={-30 - h} width={w} height={h} rx={12} fill={P.navy} stroke={P.navy} strokeWidth={7} />
			<rect x={-w / 2 + 14} y={-30 - h + 14} width={w - 28} height={h - 28} rx={6} fill={glow} />
			<g transform={`translate(0 ${-30 - h / 2})`}>{children}</g>
		</g>
	);
};

// --- mikrofon studyjny (podstawa w 0,0) ---------------------------------------------------------------------------
export const Mic: React.FC<{h?: number}> = ({h = 360}) => (
	<g>
		<rect x={-60} y={-14} width={120} height={14} rx={6} fill={P.slate} stroke={P.navy} strokeWidth={5} />
		<rect x={-6} y={-h} width={12} height={h} fill={P.slate} stroke={P.navy} strokeWidth={4} />
		<rect x={-40} y={-h - 110} width={80} height={130} rx={40} fill="#7D8A97" stroke={P.navy} strokeWidth={6} />
		{[0, 1, 2, 3].map((k) => (
			<line key={k} x1={-30} x2={30} y1={-h - 90 + k * 24} y2={-h - 90 + k * 24} stroke={P.navy} strokeWidth={3} opacity={0.5} />
		))}
	</g>
);

// --- flaga piratów (drzewce, stopa w 0,0) -------------------------------------------------------------------------
export const PirateFlag: React.FC<{f: number; w?: number}> = ({f, w = 220}) => {
	const wave = Math.sin(f / 6) * 10;
	return (
		<g>
			<rect x={-6} y={-w * 1.8} width={12} height={w * 1.8} fill="#7A5A3E" stroke={P.navy} strokeWidth={4} />
			<path d={`M 6 ${-w * 1.8} Q ${w * 0.5} ${-w * 1.8 + wave} ${w} ${-w * 1.8} L ${w} ${-w * 1.2} Q ${w * 0.5} ${-w * 1.2 + wave} 6 ${-w * 1.2} Z`} fill={P.navy} stroke={P.navy} strokeWidth={5} />
			<circle cx={w * 0.52} cy={-w * 1.54} r={w * 0.13} fill={P.white} />
			<path d={`M ${w * 0.3} ${-w * 1.34} L ${w * 0.74} ${-w * 1.26} M ${w * 0.74} ${-w * 1.34} L ${w * 0.3} ${-w * 1.26}`} stroke={P.white} strokeWidth={w * 0.05} strokeLinecap="round" />
		</g>
	);
};

// --- kłódka (zabezpieczenie), środek dołu w 0,0 ----------------------------------------------------------------------
export const Lock: React.FC<{w?: number; open?: number}> = ({w = 140, open = 0}) => (
	<g>
		<path d={`M ${-w * 0.3} ${-w * 0.7} L ${-w * 0.3} ${-w * 0.95} Q ${-w * 0.3} ${-w * 1.3} 0 ${-w * 1.3} Q ${w * 0.3} ${-w * 1.3} ${w * 0.3} ${-w * 0.95} L ${w * 0.3} ${-w * (0.7 + open * 0.3)}`} fill="none" stroke={P.slate} strokeWidth={w * 0.12} transform={`translate(0 ${-open * w * 0.3})`} />
		<rect x={-w / 2} y={-w * 0.75} width={w} height={w * 0.75} rx={10} fill={P.gold} stroke={P.navy} strokeWidth={6} />
		<circle cx={0} cy={-w * 0.42} r={w * 0.08} fill={P.navy} />
	</g>
);

// --- mapa krainy (rulon), środek w 0,0 ------------------------------------------------------------------------------
export const MapSheet: React.FC<{w?: number}> = ({w = 260}) => (
	<g>
		<rect x={-w / 2} y={-w * 0.36} width={w} height={w * 0.72} rx={8} fill="#E6D3A1" stroke={P.navy} strokeWidth={5} />
		<path d={`M ${-w * 0.36} ${w * 0.2} Q ${-w * 0.1} ${-w * 0.2} ${w * 0.1} ${w * 0.05} T ${w * 0.38} ${-w * 0.2}`} fill="none" stroke={P.red} strokeWidth={5} strokeDasharray="12 10" />
		<path d={`M ${-w * 0.3} ${-w * 0.2} l 20 -26 l 20 26 Z M ${w * 0.12} ${-w * 0.25} l 16 -22 l 16 22 Z`} fill={P.grassDark} stroke={P.navy} strokeWidth={3} />
		<circle cx={w * 0.38} cy={-w * 0.2} r={10} fill={P.red} stroke={P.navy} strokeWidth={3} />
	</g>
);

// --- licznik (liczba zaokrąglona, spacje tysięcy) -------------------------------------------------------------------
export const num = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

// --- plansza rozdziału: płyta wjeżdża i kręci się, na etykiecie rok ---------------------------------------------------
export const CdCard: React.FC<{num: number; name: string; year: string}> = ({num: n, name, year}) => {
	const f = useCurrentFrame();
	const slide = ip(f, 0, 22, -700, 0, EIO);
	return (
		<AbsoluteFill style={{backgroundColor: P.navy}}>
			<svg width={HW} height={HH} viewBox={`0 0 ${HW} ${HH}`}>
				<rect x={0} y={760} width={HW} height={320} fill="#162130" />
				<G x={640 + slide} y={500} s={1.0 + ip(f, 0, 54, 0, 0.06, EIO)}>
					<Disc r={300} spin={f * 6} label="" labelColor={P.gold} />
					<FText text={year} x={0} y={-62} size={72} fill={P.navy} opacity={prog(f, 12, 8)} />
				</G>
				<FText text={`${n}`} x={1100} y={420} size={180} fill={P.gold} opacity={prog(f, 4, 8)} anchor="start" />
				<FText text={name} x={1100} y={560} size={name.length > 22 ? 64 : name.length > 16 ? 76 : 96} fill={P.bg} opacity={prog(f, 8, 8)} anchor="start" />
			</svg>
		</AbsoluteFill>
	);
};

// --- zaproszenie do całego filmu (short) ------------------------------------------------------------------------------
export const CTA_FRAMES = endOf(CTA_LINES) + 30;
export const CtaScene: React.FC = () => (
	<AmberStage v lines={CTA_LINES} vo="cdcta_vo.wav" keys={[{f: 0, x: 540, y: 760, z: 1.06}, {f: CTA_FRAMES, x: 540, y: 760, z: 1}]}>
		{(f) => (
			<g>
				<Room w={VW} h={1920} floor={1120} dark />
				{[0, 1, 2, 3, 4].map((i) => (
					<G key={i} x={150 + i * 195} y={1000} s={pk(f, i * 3)}>
						<Disc r={80} spin={f * 4 + i * 30} labelColor={[P.gold, P.red, P.green, P.blue, P.goldLight][i]} />
					</G>
				))}
				<G x={540} y={620} s={pk(f, 22)}>
					<circle r={130} fill={P.gold} stroke={P.bg} strokeWidth={8} />
					<path d="M -40 -64 L 70 0 L -40 64 Z" fill={P.navy} />
				</G>
				<FText text="cały film" x={540} y={330} size={120} fill={P.gold} stroke={P.navy} sw={12} opacity={prog(f, 6, 8)} />
				<FText text="na kanale" x={540} y={860} size={70} fill={P.bg} opacity={prog(f, 26, 8)} />
			</g>
		)}
	</AmberStage>
);
export const ShortWithCta: React.FC<{sceneFrames: number; children: React.ReactNode}> = ({sceneFrames, children}) => (
	<AbsoluteFill>
		<Sequence durationInFrames={sceneFrames} layout="none">
			{children}
		</Sequence>
		<Sequence from={sceneFrames} layout="none">
			<CtaScene />
		</Sequence>
	</AbsoluteFill>
);
export {clamp01 as cl};
