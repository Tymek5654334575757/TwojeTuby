// Zestaw filmu „Historia LEGO” (Szczęście Pieniędzy Nie Daje). Bazuje na nkit (Nokia): scena rozdziału, kamera kk, styl płaski.
// Tu: plansza rozdziału z klockiem, zaproszenie do filmu (lektor lgcta) i rekwizyty. Marka tylko jako napis, bez logo;
// klocki ogólne (bez napisu na wypustkach), bez minifigurek i bez postaci z licencji. Prawdziwe osoby jako ogólne postacie.
import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {Stage, ip, pk, prog, EIO, P, G, FText, Room, CutShort, keepLen, endOf, WithCard} from '../nokia/nkit';
import {LINES as CTA_LINES} from './lgcta.gen';

export * from '../nokia/nkit';
export const LRED = '#C8413A';
export const LYEL = '#E8B62E';
export const LBLUE = '#2F5D9A';
export const LGRN = '#4C8A55';
export const BRICKS = [LRED, LYEL, LBLUE, LGRN];
export const WOOD = '#C99A6B';
const HW = 1920;
const HH = 1080;
const VW = 1080;

// --- klocek (widok z boku), (0,0) = środek dołu; studs = liczba wypustek ------------------------------------
export const Brick2: React.FC<{w?: number; studs?: number; color?: string; h?: number}> = ({w = 240, studs = 4, color = LRED, h}) => {
	const hh = h ?? w * 0.42;
	const sw = (w / studs) * 0.56;
	return (
		<g>
			{Array.from({length: studs}, (_, k) => {
				const cx = -w / 2 + (w / studs) * (k + 0.5);
				return <rect key={k} x={cx - sw / 2} y={-hh - sw * 0.34} width={sw} height={sw * 0.4} rx={3} fill={color} stroke={P.navy} strokeWidth={5} />;
			})}
			<rect x={-w / 2} y={-hh} width={w} height={hh} rx={6} fill={color} stroke={P.navy} strokeWidth={6} />
			<rect x={-w / 2 + 10} y={-hh + 8} width={w * 0.18} height={hh * 0.3} rx={4} fill="#FFFFFF" opacity={0.25} />
		</g>
	);
};
// Klocek od spodu: ścianki i rurki (tubes = 0–1 rysowanie rurek), (0,0) = środek.
export const BrickUnder: React.FC<{w?: number; color?: string; tubes?: number; hollow?: boolean}> = ({w = 420, color = LRED, tubes = 1, hollow = true}) => {
	const h = w / 2;
	return (
		<g>
			<rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={color} stroke={P.navy} strokeWidth={7} />
			{hollow && <rect x={-w / 2 + 18} y={-h / 2 + 18} width={w - 36} height={h - 36} rx={6} fill="#7E2A24" stroke={P.navy} strokeWidth={4} />}
			{[-1, 0, 1].map((k) => (
				<g key={k} transform={`translate(${(k * w) / 4} 0) scale(${tubes})`} opacity={tubes}>
					<circle r={w * 0.085} fill={color} stroke={P.navy} strokeWidth={5} />
					<circle r={w * 0.05} fill="#7E2A24" stroke={P.navy} strokeWidth={3} />
				</g>
			))}
		</g>
	);
};
// Wieża z klocków; n = ile widać, (0,0) = środek dołu.
export const Stack: React.FC<{n: number; w?: number; seed?: number; shift?: number}> = ({n, w = 200, seed = 0, shift = 0}) => {
	const h = w * 0.42;
	return (
		<g>
			{Array.from({length: n}, (_, k) => (
				<G key={k} x={((k + seed) % 3 - 1) * w * 0.25 * (1 + shift)} y={-k * h - k * shift * 30}>
					<Brick2 w={w} color={BRICKS[(k + seed) % 4]} />
				</G>
			))}
		</g>
	);
};
// Drewniana kaczka na kółkach, (0,0) = środek dołu; coats = warstwy lakieru (połysk).
export const Duck: React.FC<{w?: number; roll?: number; gloss?: number; color?: string}> = ({w = 200, roll = 0, gloss = 1, color = LYEL}) => (
	<g>
		<path d={`M ${-w * 0.45} ${-w * 0.22} C ${-w * 0.45} ${-w * 0.55} ${w * 0.05} ${-w * 0.55} ${w * 0.1} ${-w * 0.35} C ${w * 0.1} ${-w * 0.7} ${w * 0.42} ${-w * 0.7} ${w * 0.4} ${-w * 0.45} C ${w * 0.4} ${-w * 0.3} ${w * 0.3} ${-w * 0.25} ${w * 0.3} ${-w * 0.22} Z`} fill={color} stroke={P.navy} strokeWidth={6} strokeLinejoin="round" />
		<path d={`M ${w * 0.38} ${-w * 0.52} L ${w * 0.58} ${-w * 0.46} L ${w * 0.38} ${-w * 0.4} Z`} fill={LRED} stroke={P.navy} strokeWidth={5} strokeLinejoin="round" />
		<circle cx={w * 0.27} cy={-w * 0.52} r={w * 0.03} fill={P.navy} />
		{gloss > 0 && <path d={`M ${-w * 0.3} ${-w * 0.42} Q ${-w * 0.15} ${-w * 0.5} ${0} ${-w * 0.42}`} stroke="#FFFFFF" strokeWidth={w * 0.03} fill="none" opacity={0.6 * gloss} strokeLinecap="round" />}
		<rect x={-w * 0.48} y={-w * 0.24} width={w * 0.82} height={w * 0.08} rx={w * 0.03} fill={WOOD} stroke={P.navy} strokeWidth={5} />
		{[-0.3, 0.2].map((k) => (
			<g key={k} transform={`translate(${w * k} ${-w * 0.09}) rotate(${roll})`}>
				<circle r={w * 0.09} fill={WOOD} stroke={P.navy} strokeWidth={5} />
				<line x1={-w * 0.06} y1={0} x2={w * 0.06} y2={0} stroke={P.navy} strokeWidth={4} />
			</g>
		))}
	</g>
);
// Drabina, (0,0) = środek dołu.
export const Ladder: React.FC<{h?: number}> = ({h = 380}) => (
	<g>
		<line x1={-50} y1={0} x2={-30} y2={-h} stroke="#8C5A3C" strokeWidth={14} strokeLinecap="round" />
		<line x1={50} y1={0} x2={30} y2={-h} stroke="#8C5A3C" strokeWidth={14} strokeLinecap="round" />
		{[0.15, 0.35, 0.55, 0.75, 0.92].map((k) => (
			<line key={k} x1={-48 + 18 * k} y1={-h * k} x2={48 - 18 * k} y2={-h * k} stroke="#8C5A3C" strokeWidth={10} strokeLinecap="round" />
		))}
	</g>
);
// Jo-jo, (0,0) = środek.
export const YoYo: React.FC<{r?: number; drop?: number}> = ({r = 50, drop = 0}) => (
	<g>
		<line x1={0} y1={-140} x2={0} y2={drop} stroke={P.navy} strokeWidth={4} />
		<circle cx={0} cy={drop} r={r} fill={LRED} stroke={P.navy} strokeWidth={6} />
		<circle cx={0} cy={drop} r={r * 0.3} fill={WOOD} stroke={P.navy} strokeWidth={4} />
	</g>
);
// Wtryskarka (maszyna do plastiku), (0,0) = środek dołu; out = klocek wysuwa się (0–1).
export const Press: React.FC<{w?: number; f?: number; out?: number; color?: string}> = ({w = 520, f = 0, out = 0, color = LRED}) => {
	const h = w * 0.55;
	const ram = Math.sin(f / 6) * 10;
	return (
		<g>
			<rect x={-w * 0.12} y={-h - w * 0.3} width={w * 0.24} height={w * 0.2} fill={P.grey} stroke={P.navy} strokeWidth={6} />
			<path d={`M ${-w * 0.2} ${-h - w * 0.3} L ${w * 0.2} ${-h - w * 0.3} L ${w * 0.08} ${-h - w * 0.45} L ${-w * 0.08} ${-h - w * 0.45} Z`} fill={P.slate} stroke={P.navy} strokeWidth={5} strokeLinejoin="round" transform={`translate(0 ${-w * 0.02})`} />
			<rect x={-w / 2} y={-h} width={w} height={h * 0.9} rx={14} fill={P.slate} stroke={P.navy} strokeWidth={7} />
			<rect x={-w * 0.36 + ram} y={-h * 0.72} width={w * 0.3} height={h * 0.3} fill={P.grey} stroke={P.navy} strokeWidth={5} />
			<rect x={w * 0.04} y={-h * 0.72} width={w * 0.3} height={h * 0.3} fill={P.grey} stroke={P.navy} strokeWidth={5} />
			<rect x={-w / 2 - 20} y={-h * 0.12} width={w + 40} height={h * 0.12} fill={P.navy} />
			{out > 0 && (
				<G x={w * 0.2 + out * w * 0.45} y={-h * 0.12} s={0.4 + 0.2 * out}>
					<Brick2 w={200} color={color} />
				</G>
			)}
		</g>
	);
};
// Płomienie, (0,0) = środek dołu.
export const Flames: React.FC<{w?: number; f?: number; p?: number}> = ({w = 400, f = 0, p = 1}) => (
	<g>
		{[0, 1, 2, 3, 4].map((k) => {
			const fl = Math.sin(f / 3 + k * 1.7) * 0.15 + 1;
			return (
				<path
					key={k}
					transform={`translate(${-w * 0.4 + k * w * 0.2} 0) scale(${p * fl * (w / 300)})`}
					d="M 0 0 C -40 -30 -20 -80 0 -120 C 10 -80 40 -60 30 -20 C 26 -8 14 0 0 0 Z"
					fill={k % 2 ? P.gold : P.red}
					stroke={P.navy}
					strokeWidth={4}
				/>
			);
		})}
	</g>
);
// Instrukcja budowy (książeczka), (0,0) = środek.
export const Manual: React.FC<{w?: number; step?: number}> = ({w = 260, step = 1}) => {
	const h = w * 1.3;
	return (
		<g>
			<rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={P.white} stroke={P.navy} strokeWidth={6} />
			<FText text={`${step}`} x={-w * 0.32} y={-h * 0.3} size={w * 0.2} fill={LBLUE} />
			<G x={0} y={h * 0.05} s={w / 520}>
				<Brick2 w={240} color={LYEL} />
			</G>
			<path d={`M 0 ${-h * 0.25} L 0 ${-h * 0.05}`} stroke={LRED} strokeWidth={8} markerEnd="" />
			<path d={`M -14 ${-h * 0.1} L 0 ${-h * 0.04} L 14 ${-h * 0.1}`} stroke={LRED} strokeWidth={8} fill="none" strokeLinejoin="round" />
			<G x={0} y={h * 0.33} s={w / 520}>
				<Brick2 w={240} color={LRED} />
			</G>
		</g>
	);
};
// Forma wtryskowa (droga), (0,0) = środek.
export const Mold: React.FC<{w?: number; color?: string}> = ({w = 140, color = P.slate}) => (
	<g>
		<rect x={-w / 2} y={-w * 0.4} width={w} height={w * 0.8} rx={8} fill={color} stroke={P.navy} strokeWidth={5} />
		<rect x={-w * 0.3} y={-w * 0.18} width={w * 0.6} height={w * 0.36} rx={4} fill="#3A4656" />
		<circle cx={-w * 0.38} cy={-w * 0.3} r={w * 0.05} fill={P.grey} />
		<circle cx={w * 0.38} cy={w * 0.3} r={w * 0.05} fill={P.grey} />
	</g>
);

// --- plansza rozdziału ----------------------------------------------------------------------------------
export const LCARD = 36;
export const LgCard: React.FC<{num: number; name: string; year: string}> = ({num, name, year}) => {
	const f = useCurrentFrame();
	const drop = ip(f, 0, 18, -500, 0, EIO);
	return (
		<AbsoluteFill style={{backgroundColor: P.navy}}>
			<svg width={HW} height={HH} viewBox={`0 0 ${HW} ${HH}`}>
				<rect x={0} y={760} width={HW} height={320} fill="#162130" />
				<G x={640} y={700} s={1.0 + ip(f, 0, 54, 0, 0.05, EIO)}>
					<Brick2 w={300} color={BRICKS[(num - 1) % 4]} />
					<G x={0} y={-126 + drop}>
						<Brick2 w={300} color={BRICKS[num % 4]} />
					</G>
					<FText text={year} x={0} y={-310 + drop} size={84} fill={P.gold} opacity={prog(f, 10, 8)} />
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
	<Stage v lines={CTA_LINES} vo="lgcta_vo.wav" keys={[{f: 0, x: 540, y: 760, z: 1.06}, {f: CTA_FRAMES, x: 540, y: 760, z: 1}]}>
		{(f) => (
			<g>
				<Room w={VW} h={1920} floor={1120} dark />
				<G x={540} y={1120} s={0.9}>
					<Stack n={Math.min(6, Math.floor(f / 4))} w={220} />
				</G>
				<G x={540} y={420} s={pk(f, 18)}>
					<circle r={110} fill={P.gold} stroke={P.bg} strokeWidth={8} />
					<path d="M -34 -54 L 60 0 L -34 54 Z" fill={P.navy} />
				</G>
				<FText text="cały film" x={540} y={230} size={110} fill={P.gold} stroke={P.navy} sw={12} opacity={prog(f, 6, 8)} />
				<FText text="link pod filmem" x={540} y={620} size={64} fill={P.bg} opacity={prog(f, Math.round(CTA_LINES[1].s * 30), 8)} />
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
export const ShortOf: React.FC<{keep: [number, number][]; children: React.ReactNode}> = ({keep, children}) => (
	<ShortWithCta sceneFrames={keepLen(keep)}>
		<CutShort keep={keep}>{children}</CutShort>
	</ShortWithCta>
);
export const OLE = {suit: '#7A5A3E', hair: '#B8B0A2', shirt: '#E4DBCB', hairStyle: 'side' as const};
export const GODT = {suit: '#3E5A7A', hair: '#5A4A3A', shirt: '#E4DBCB', tie: '#C8413A', hairStyle: 'short' as const};
export const KJELD = {suit: '#2F3B4E', hair: '#8A7A6A', shirt: '#E4DBCB', tie: '#E8B62E', hairStyle: 'side' as const, glasses: true};
export const CEO = {suit: '#2E3B4E', hair: '#3B2A20', shirt: '#E4DBCB', tie: '#4C8A55', hairStyle: 'short' as const, glasses: true};

// 27.12: krótsza plansza rozdziału (1,2 s zamiast 1,8 s) dla lepszego tempa.
export const Chapter: React.FC<{card: React.ReactNode; children: React.ReactNode}> = ({card, children}) => (
	<WithCard cardFrames={LCARD} card={card}>
		{children}
	</WithCard>
);
