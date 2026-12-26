// Zestaw filmu „Historia Nokii” (Szczęście Pieniędzy Nie Daje). Bazuje na cdkit/gkit (styl płaski, Baloo 2).
// Tu: plansza rozdziału, zaproszenie do filmu (lektor nkcta), wspólna scena rozdziału i rekwizyty Nokii.
import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {Stage, WithCard, ip, pk, prog, EIO, P, G, FText, Room, LAY, CutShort, keepLen, endOf, type CK, type Hit, type GLay} from '../cdp/cdkit';
import {LINES as CTA_LINES} from './nkcta.gen';
import type {VoLine} from '../amber/kit';

export * from '../cdp/cdkit';
export const NBLUE = '#2F4F86';
const HW = 1920;
const HH = 1080;
const VW = 1080;

// --- plansza rozdziału ----------------------------------------------------------------------------------
export const NCARD = 54;
export const NkCard: React.FC<{num: number; name: string; year: string}> = ({num, name, year}) => {
	const f = useCurrentFrame();
	const slide = ip(f, 0, 22, -700, 0, EIO);
	return (
		<AbsoluteFill style={{backgroundColor: P.navy}}>
			<svg width={HW} height={HH} viewBox={`0 0 ${HW} ${HH}`}>
				<rect x={0} y={760} width={HW} height={320} fill="#162130" />
				<G x={620 + slide} y={520} s={1.0 + ip(f, 0, 54, 0, 0.06, EIO)}>
					<Brick w={300} screen={<FText text={year} x={0} y={22} size={72} fill={P.navy} />} />
				</G>
				<FText text={`${num}`} x={1060} y={420} size={180} fill={P.gold} opacity={prog(f, 4, 8)} anchor="start" />
				<FText text={name} x={1060} y={560} size={name.length > 24 ? 60 : name.length > 16 ? 76 : 96} fill={P.bg} opacity={prog(f, 8, 8)} anchor="start" />
			</svg>
		</AbsoluteFill>
	);
};

// --- zaproszenie do filmu w shortach ----------------------------------------------------------------------
export const CTA_FRAMES = endOf(CTA_LINES) + 30;
export const CtaScene: React.FC = () => (
	<Stage v lines={CTA_LINES} vo="nkcta_vo.wav" keys={[{f: 0, x: 540, y: 760, z: 1.06}, {f: CTA_FRAMES, x: 540, y: 760, z: 1}]}>
		{(f) => (
			<g>
				<Room w={VW} h={1920} floor={1120} dark />
				{[0, 1, 2, 3, 4].map((i) => (
					<G key={i} x={150 + i * 195} y={1060} s={pk(f, i * 3) * 0.45}>
						<Brick w={220} shell={[P.gold, P.red, P.green, NBLUE, P.goldLight][i]} />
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
	</Stage>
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

// --- wspólna scena rozdziału: pokoje obok siebie, kamera z kluczy ------------------------------------------
export type NR = React.FC<{f: number; l: GLay}>;
export const NkScene: React.FC<{v?: boolean; id: string; lines: VoLine[]; vo: string; rooms: NR[]; keys: CK[]; hits?: Hit[]; dips?: [number, number, number][]; beat?: boolean}> = ({v = false, id, lines, vo, rooms, keys, hits = [], dips = [], beat = false}) => {
	const l = LAY(v);
	return (
		<Stage v={v} lines={lines} vo={vo} keys={keys} dips={dips} hits={hits} beat={beat} defs={<clipPath id={`${id}c${v ? 'v' : 'h'}`}><rect x={0} y={0} width={l.W} height={l.H} /></clipPath>}>
			{(f, cam) => (
				<g>
					<rect x={-3000} y={-2000} width={rooms.length * l.W + 6000} height={l.H + 4000} fill={P.navy} />
					{rooms.map((Rm, i) =>
						Math.abs(cam.x - (i * l.W + l.W / 2)) < l.W / 2 / cam.z + l.W * 0.6 ? (
							<g key={i} transform={`translate(${i * l.W} 0)`}>
								<g clipPath={`url(#${id}c${v ? 'v' : 'h'})`}>
									<Rm f={f} l={l} />
								</g>
							</g>
						) : null,
					)}
				</g>
			)}
		</Stage>
	);
};
export const Chapter: React.FC<{card: React.ReactNode; children: React.ReactNode}> = ({card, children}) => (
	<WithCard cardFrames={NCARD} card={card}>
		{children}
	</WithCard>
);
export const ShortOf: React.FC<{keep: [number, number][]; children: React.ReactNode}> = ({keep, children}) => (
	<ShortWithCta sceneFrames={keepLen(keep)}>
		<CutShort keep={keep}>{children}</CutShort>
	</ShortWithCta>
);

// --- rekwizyty ----------------------------------------------------------------------------------------------
// Telefon „cegła” (klawiszowy), (0,0) = środek; screen = zawartość ekranu (ok. w*0.62 × w*0.5).
export const Brick: React.FC<{w?: number; shell?: string; screen?: React.ReactNode; lit?: number; antenna?: boolean}> = ({w = 200, shell = NBLUE, screen, lit = 1, antenna = false}) => {
	const h = w * 2.1;
	return (
		<g>
			{antenna && <rect x={w * 0.22} y={-h / 2 - w * 0.4} width={w * 0.1} height={w * 0.5} rx={w * 0.05} fill={P.navy} />}
			<rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.22} fill={shell} stroke={P.navy} strokeWidth={6} />
			<rect x={-w * 0.36} y={-h * 0.36} width={w * 0.72} height={w * 0.6} rx={w * 0.06} fill={lit > 0.5 ? '#B7C98E' : '#7C8A66'} stroke={P.navy} strokeWidth={5} />
			<g transform={`translate(0 ${-h * 0.36 + w * 0.3})`}>{screen}</g>
			<rect x={-w * 0.16} y={-h * 0.04} width={w * 0.32} height={w * 0.12} rx={w * 0.06} fill={P.bg} stroke={P.navy} strokeWidth={4} />
			{[0, 1, 2, 3].map((r) =>
				[0, 1, 2].map((c) => <rect key={`${r}${c}`} x={-w * 0.32 + c * w * 0.23} y={h * 0.08 + r * w * 0.16} width={w * 0.18} height={w * 0.1} rx={w * 0.04} fill={P.bg} stroke={P.navy} strokeWidth={3} />),
			)}
		</g>
	);
};
// Smartfon dotykowy, (0,0) = środek.
export const Touch: React.FC<{w?: number; apps?: number; color?: string; children?: React.ReactNode}> = ({w = 200, apps = 1, color = P.navy, children}) => {
	const h = w * 2;
	return (
		<g>
			<rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.14} fill={color} stroke={P.navy} strokeWidth={6} />
			<rect x={-w * 0.42} y={-h * 0.44} width={w * 0.84} height={h * 0.86} rx={w * 0.06} fill="#DCE7F2" />
			{apps > 0 &&
				Array.from({length: 12}, (_, k) =>
					k / 12 < apps ? <rect key={k} x={-w * 0.34 + (k % 3) * w * 0.25} y={-h * 0.38 + Math.floor(k / 3) * w * 0.28} width={w * 0.18} height={w * 0.18} rx={w * 0.04} fill={[P.red, P.gold, P.green, P.blue][k % 4]} /> : null,
				)}
			{children}
		</g>
	);
};
// Fabryka z kominem (dym rusza się), (0,0) = środek dołu.
export const Mill: React.FC<{w?: number; f?: number; wall?: string; label?: string; smoke?: number}> = ({w = 420, f = 0, wall = '#B9A58A', label, smoke = 1}) => {
	const h = w * 0.55;
	return (
		<g>
			{smoke > 0 &&
				[0, 1, 2].map((k) => {
					const p = ((f / 50 + k / 3) % 1);
					return <circle key={k} cx={w * 0.3 + p * 60} cy={-h - w * 0.5 - p * 160} r={24 + p * 40} fill="#CFC7B8" opacity={(1 - p) * 0.8 * smoke} />;
				})}
			<rect x={w * 0.22} y={-h - w * 0.48} width={w * 0.14} height={w * 0.5} fill="#8C5A4A" stroke={P.navy} strokeWidth={5} />
			<path d={`M ${-w / 2} 0 L ${-w / 2} ${-h} L ${-w / 4} ${-h - w * 0.14} L 0 ${-h} L ${w / 4} ${-h - w * 0.14} L ${w / 2} ${-h} L ${w / 2} 0 Z`} fill={wall} stroke={P.navy} strokeWidth={6} strokeLinejoin="round" />
			{[0, 1, 2].map((k) => (
				<rect key={k} x={-w * 0.4 + k * w * 0.3} y={-h * 0.7} width={w * 0.18} height={h * 0.3} fill="#E6D3A1" stroke={P.navy} strokeWidth={4} />
			))}
			{label && <FText text={label} x={0} y={-h * 0.12} size={w * 0.1} fill={P.navy} />}
		</g>
	);
};
// Koło wodne (bystrze), (0,0) = oś.
export const WaterWheel: React.FC<{r?: number; rot?: number}> = ({r = 110, rot = 0}) => (
	<g>
		<g transform={`rotate(${rot})`}>
			<circle r={r} fill="none" stroke={P.navy} strokeWidth={10} />
			{Array.from({length: 8}, (_, k) => {
				const a = (k * Math.PI) / 4;
				return <line key={k} x1={0} y1={0} x2={Math.cos(a) * r} y2={Math.sin(a) * r} stroke={P.navy} strokeWidth={6} />;
			})}
			{Array.from({length: 8}, (_, k) => {
				const a = (k * Math.PI) / 4;
				return <rect key={k} x={Math.cos(a) * r - 16} y={Math.sin(a) * r - 16} width={32} height={32} fill="#8C5A4A" stroke={P.navy} strokeWidth={4} transform={`rotate(${(a * 180) / Math.PI} ${Math.cos(a) * r} ${Math.sin(a) * r})`} />;
			})}
		</g>
		<circle r={18} fill={P.navy} />
	</g>
);
// Kalosz, (0,0) = środek podeszwy.
export const Boot: React.FC<{w?: number; color?: string}> = ({w = 120, color = P.green}) => (
	<path transform={`scale(${w / 120})`} d="M -40 0 L -40 -150 L 10 -150 L 10 -50 C 40 -50 70 -40 70 -10 L 70 0 Z" fill={color} stroke={P.navy} strokeWidth={6} strokeLinejoin="round" />
);
// Opona, (0,0) = środek.
export const Tyre: React.FC<{r?: number; rot?: number}> = ({r = 70, rot = 0}) => (
	<g transform={`rotate(${rot})`}>
		<circle r={r} fill="#2B2F36" stroke={P.navy} strokeWidth={6} />
		<circle r={r * 0.45} fill={P.grey} stroke={P.navy} strokeWidth={5} />
		{Array.from({length: 10}, (_, k) => {
			const a = (k * Math.PI) / 5;
			return <line key={k} x1={Math.cos(a) * r * 0.62} y1={Math.sin(a) * r * 0.62} x2={Math.cos(a) * r * 0.92} y2={Math.sin(a) * r * 0.92} stroke="#555B66" strokeWidth={6} />;
		})}
	</g>
);
// Szpula kabla, (0,0) = środek.
export const Cable: React.FC<{r?: number; rot?: number}> = ({r = 70, rot = 0}) => (
	<g>
		<rect x={-r} y={-r * 0.8} width={r * 2} height={r * 1.6} rx={r * 0.3} fill="#B5503A" stroke={P.navy} strokeWidth={6} />
		{[0, 1, 2, 3].map((k) => (
			<line key={k} x1={-r + 10} y1={-r * 0.6 + k * r * 0.4} x2={r - 10} y2={-r * 0.6 + k * r * 0.4} stroke="#7E3626" strokeWidth={5} />
		))}
		<g transform={`rotate(${rot})`}>
			<circle cx={0} cy={0} r={r * 0.25} fill={P.gold} stroke={P.navy} strokeWidth={4} />
		</g>
	</g>
);
// Maszt antenowy z falami (p = siła fal), (0,0) = środek dołu.
export const Mast: React.FC<{h?: number; f?: number; p?: number; color?: string}> = ({h = 420, f = 0, p = 1, color = P.slate}) => (
	<g>
		<path d={`M -60 0 L 0 ${-h} L 60 0`} fill="none" stroke={color} strokeWidth={10} strokeLinejoin="round" />
		{[0.25, 0.5, 0.75].map((k) => (
			<line key={k} x1={-60 * (1 - k)} y1={-h * k} x2={60 * (1 - k)} y2={-h * k} stroke={color} strokeWidth={6} />
		))}
		<circle cx={0} cy={-h} r={14} fill={P.red} stroke={P.navy} strokeWidth={4} />
		{p > 0 &&
			[0, 1, 2].map((k) => {
				const q = ((f / 24 + k / 3) % 1);
				return (
					<g key={k} opacity={(1 - q) * p}>
						<path d={`M ${-40 - q * 120} ${-h - 40 - q * 60} Q ${-60 - q * 150} ${-h} ${-40 - q * 120} ${-h + 40 + q * 60}`} fill="none" stroke={P.gold} strokeWidth={7} strokeLinecap="round" />
						<path d={`M ${40 + q * 120} ${-h - 40 - q * 60} Q ${60 + q * 150} ${-h} ${40 + q * 120} ${-h + 40 + q * 60}`} fill="none" stroke={P.gold} strokeWidth={7} strokeLinecap="round" />
					</g>
				);
			})}
	</g>
);
// Flaga Finlandii, (0,0) = środek.
export const FinFlag: React.FC<{w?: number; wave?: number}> = ({w = 220, wave = 0}) => {
	const h = w * 0.61;
	return (
		<g transform={`skewY(${wave * 3})`}>
			<rect x={-w / 2} y={-h / 2} width={w} height={h} fill={P.white} stroke={P.navy} strokeWidth={5} />
			<rect x={-w / 2 + w * 0.28} y={-h / 2} width={w * 0.17} height={h} fill={NBLUE} />
			<rect x={-w / 2} y={-h * 0.14} width={w} height={h * 0.28} fill={NBLUE} />
		</g>
	);
};
// Platforma wiertnicza w ogniu (fire 0–1), (0,0) = poziom wody pod platformą.
export const Rig: React.FC<{w?: number; f?: number; fire?: number}> = ({w = 420, f = 0, fire = 1}) => (
	<g>
		{[-0.35, 0, 0.35].map((k) => (
			<rect key={k} x={w * k - 14} y={-w * 0.5} width={28} height={w * 0.6} fill={P.slate} stroke={P.navy} strokeWidth={4} />
		))}
		<rect x={-w / 2} y={-w * 0.62} width={w} height={w * 0.14} fill={P.grey} stroke={P.navy} strokeWidth={6} />
		<path d={`M ${w * 0.1} ${-w * 0.62} L ${w * 0.2} ${-w * 1.1} L ${w * 0.3} ${-w * 0.62}`} fill="none" stroke={P.navy} strokeWidth={8} />
		{fire > 0 &&
			[0, 1, 2, 3, 4].map((k) => {
				const fl = Math.sin(f / 3 + k * 1.7) * 0.15 + 1;
				return (
					<path
						key={k}
						transform={`translate(${-w * 0.36 + k * w * 0.18} ${-w * 0.62}) scale(${fire * fl})`}
						d="M 0 0 C -40 -30 -20 -80 0 -120 C 10 -80 40 -60 30 -20 C 26 -8 14 0 0 0 Z"
						fill={k % 2 ? P.gold : P.red}
						stroke={P.navy}
						strokeWidth={4}
					/>
				);
			})}
		<rect x={-w * 1.2} y={0} width={w * 2.4} height={w * 0.5} fill={NBLUE} opacity={0.85} />
	</g>
);
// Szkic ekranu z grą Snake, (0,0) = środek; t = klatka.
export const SnakeGame: React.FC<{w?: number; t: number}> = ({w = 180, t}) => {
	const n = 7;
	const step = Math.floor(t / 4);
	const cells = Array.from({length: n}, (_, k) => {
		const s = step - k;
		const x = ((s % 12) + 12) % 12;
		return [x * (w / 12) - w / 2 + 4, Math.sin(s / 3) * w * 0.12] as [number, number];
	});
	return (
		<g>
			{cells.map(([x, y], k) => (
				<rect key={k} x={x} y={y - 5} width={w / 13} height={w / 13} fill="#2E3A1E" />
			))}
			<rect x={w * 0.3} y={-w * 0.12} width={w / 14} height={w / 14} fill="#2E3A1E" />
		</g>
	);
};
export type {VoLine};
