// Rozdział 3: Wiedźmin 3 i wycena wyższa niż Ubisoft (2011–2020). Film 16:9 z planszą + short 9:16 (bez zdań 4–5).
// Politycy tylko jako napisy i flagi, bez postaci.
import React from 'react';
import {LINES} from './cd3.gen';
import {
	Stage, WithCard, makeT, endOf, ip, pk, live, swing, EIO, EOUT, EIN, hsh, type CK, type Hit,
	P, G, FText, clamp01, prog, Room, LAY, kk, FloorDeco, type Lay, Calendar, Columns,
	Sign, Book, Scale, Tag, Stamp, FlatBurst, Coin,
	CARD, CutShort, keepFrom, keepLen, ShortWithCta, CdCard, Disc, GameBox, StockChart, Lock, Gamepad, MapSheet, PirateFlag, Mic, num, Stall,
} from './cdkit';
import {Plane} from '../../kit-flat/flat';

const T = makeT(LINES);
const END = endOf(LINES) + 30;
export const C3_FRAMES = CARD + END;
const KEEP = keepFrom(LINES, [4, 5], null, END);
export const C3S_SCENE = keepLen(KEEP);

const K = {
	l0: T(0), y11: T(0, '2011'), l1: T(1), dni10: T(1, '10 dni'), warszawy: T(1, 'Warszawy'), prez: T(1, 'prezydent'),
	l2: T(2), premier: T(2, 'Premier'), prezencie: T(2, 'prezencie'), l3: T(3), dypl: T(3, 'dyplomatycznym'),
	l4: T(4), trzy: T(4, 'trzy'), przem: T(4, 'przemówieniu'), l5: T(5), dobry: T(5, 'dobry'),
	l6: T(6), w3: T(6, 'Wiedźmin 3'), swiat: T(6, 'świat'), zadan: T(6, 'zadań'), m81: T(6, '81 mln dolarów'),
	l7: T(7), zatopic: T(7, 'zatopić'), l8: T(8), lekcje: T(8, 'lekcję'),
	l9: T(9), gog: T(9, 'GOG'), zabezp: T(9, 'zabezpieczeń'), l10: T(10), blokada: T(10, 'blokadą'), oferta: T(10, 'ofertą'),
	l11: T(11), pelne: T(11, 'pełne'), l12: T(12), mapa: T(12, 'Mapa'), plyta: T(12, 'płyta'), komp: T(12, 'kompendium'), nakl: T(12, 'naklejki'),
	l13: T(13), y15: T(13, '2015'), l14: T(14), t6: T(14, '6 tygodni'), m6: T(14, '6 milionach'), l15: T(15), m65: T(15, '65 milionów'),
	l16: T(16), wycene: T(16, 'wycenę'), l17: T(17), y20: T(17, '2020'), mld8: T(17, '8 mld dolarów'), l18: T(18), ubi: T(18, 'Ubisoft'),
	l19: T(19), najcen: T(19, 'najcenniejszym'), europie: T(19, 'Europie'), l20: T(20), wieksza: T(20, 'większą'),
	end: END,
};

const keysFor = (v: boolean): CK[] => [
	kk(v, 0, 0, [0, -40, 1.06], [0, -60, 1.06]),
	kk(v, K.l1 + 4, 0, [300, -60, 1.08], [0, -80, 1.06]),
	kk(v, K.l2 + 4, 0, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.dypl + 6, 0, [0, -100, 1.12], [0, -120, 1.1]),
	kk(v, K.l4 - 12, 0, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l4 + 14, 1, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.l6 - 12, 1, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l6 + 14, 2, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.m81 + 6, 2, [200, -60, 1.1], [0, -80, 1.08]),
	kk(v, K.l7 + 10, 2, [-100, -40, 1.12], [0, -60, 1.1]),
	kk(v, K.l8 - 12, 2, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l8 + 14, 3, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.oferta + 10, 3, [0, -80, 1.1], [0, -100, 1.08]),
	kk(v, K.l11 - 12, 3, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l11 + 14, 4, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.l12 + 20, 4, [0, -100, 1.12], [0, -120, 1.1]),
	kk(v, K.l13 - 12, 4, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l13 + 14, 5, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.m65 + 10, 5, [100, -80, 1.08], [0, -100, 1.06]),
	kk(v, K.l16 - 12, 5, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l16 + 14, 6, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.ubi + 10, 6, [200, -60, 1.08], [0, -80, 1.06]),
	kk(v, K.l20 - 12, 6, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l20 + 14, 7, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.end, 7, [0, -80, 1.12], [0, -100, 1.1]),
];
const DIPS: [number, number, number][] = [K.l4, K.l6, K.l8, K.l11, K.l13, K.l16, K.l20].map((b) => [b - 12, b + 14, 0.1]);
const s = (fr: number) => fr / 30;
const HITS: Hit[] = [
	{t: s(K.prezencie), kind: 'punch', amp: 0.5},
	{t: s(K.m81), kind: 'punch', amp: 0.5},
	{t: s(K.zatopic), kind: 'shake', amp: 0.4},
	{t: s(K.oferta), kind: 'punch', amp: 0.4},
	{t: s(K.m6), kind: 'both', amp: 0.6},
	{t: s(K.m65), kind: 'punch', amp: 0.6},
	{t: s(K.ubi), kind: 'punch', amp: 0.5},
	{t: s(K.najcen), kind: 'both', amp: 0.6},
];
type R = React.FC<{f: number; l: Lay}>;

const FlagPL: React.FC<{w?: number}> = ({w = 160}) => (
	<g>
		<rect x={-w / 2} y={-w * 0.33} width={w} height={w * 0.33} fill={P.white} stroke={P.navy} strokeWidth={5} />
		<rect x={-w / 2} y={0} width={w} height={w * 0.33} fill="#C8323C" stroke={P.navy} strokeWidth={5} />
	</g>
);
const FlagUS: React.FC<{w?: number}> = ({w = 160}) => (
	<g>
		<rect x={-w / 2} y={-w * 0.33} width={w} height={w * 0.66} fill={P.white} stroke={P.navy} strokeWidth={5} />
		{[0, 2, 4].map((k) => (
			<rect key={k} x={-w / 2} y={-w * 0.33 + (k * w * 0.66) / 6} width={w} height={(w * 0.66) / 6} fill="#B5323C" />
		))}
		<rect x={-w / 2} y={-w * 0.33} width={w * 0.42} height={w * 0.33} fill="#2E3B6E" />
		<rect x={-w / 2} y={-w * 0.33} width={w} height={w * 0.66} fill="none" stroke={P.navy} strokeWidth={5} />
	</g>
);
// Prezent (pudełko z kokardą), środek dołu w 0,0.
const Gift: React.FC<{w?: number; open?: number}> = ({w = 260, open = 0}) => (
	<g>
		<rect x={-w / 2} y={-w * 0.7} width={w} height={w * 0.7} fill={P.red} stroke={P.navy} strokeWidth={7} />
		<rect x={-w * 0.07} y={-w * 0.7} width={w * 0.14} height={w * 0.7} fill={P.gold} stroke={P.navy} strokeWidth={4} />
		<g transform={`translate(0 ${-w * 0.7 - open * 120}) rotate(${-open * 20})`}>
			<rect x={-w * 0.55} y={-w * 0.16} width={w * 1.1} height={w * 0.16} fill={P.red} stroke={P.navy} strokeWidth={7} />
			<path d={`M 0 ${-w * 0.16} C ${-w * 0.3} ${-w * 0.5} ${-w * 0.3} ${-w * 0.1} 0 ${-w * 0.16} C ${w * 0.3} ${-w * 0.5} ${w * 0.3} ${-w * 0.1} 0 ${-w * 0.16}`} fill={P.gold} stroke={P.navy} strokeWidth={5} />
		</g>
	</g>
);

// 0: Wiedźmin 2 (maj 2011); samolot do Warszawy; prezent od premiera dla prezydenta USA; dar dyplomatyczny
const R0: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	const plane = ip(f, K.l1 + 4, K.warszawy + 20, 0, 1, EIO);
	const gift = prog(f, K.l2 - 4, 12);
	const open = ip(f, K.prezencie - 4, K.prezencie + 14, 0, 1, EOUT);
	const ph0 = 1 - prog(f, K.l2 - 6, 10);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E6DCCB" />
			<FloorDeco l={l} />
			{ph0 > 0 && (
				<g opacity={ph0}>
					<G x={v ? 300 : 520} y={FL} s={(v ? 0.95 : 1.25) * pk(f, 2)}>
						<GameBox w={220} title="Wiedźmin 2" color="#3B4A42" accent="#B5503A" />
					</G>
					<G x={v ? 300 : 520} y={v ? 360 : 180} s={pk(f, K.y11 - 4) * (v ? 0.7 : 0.9)}>
						<Calendar text="2011" top="maj" w={200} />
					</G>
					{f >= K.l1 && (
						<G x={(v ? -200 : -300) + plane * (v ? 1040 : 1700)} y={(v ? 420 : 300) + plane * 120 - Math.sin(plane * Math.PI) * 60} s={v ? 0.7 : 0.9} r={8 * plane}>
							<Plane w={420} label="USA" prop={f} />
						</G>
					)}
					{f >= K.dni10 && (
						<G x={v ? 780 : 1500} y={v ? 600 : 560} s={pk(f, K.dni10) * (v ? 0.8 : 1)}>
							<Sign text="+10 dni: Warszawa" w={440} fill={P.white} />
						</G>
					)}
				</g>
			)}
			{gift > 0 && (
				<g opacity={gift}>
					<G x={cx - (v ? 260 : 420)} y={v ? 420 : 300} s={v ? 0.8 : 1}>
						<FlagPL w={180} />
						<FText text="premier Polski" x={0} y={110} size={v ? 44 : 50} fill={P.navy} />
					</G>
					<G x={cx + (v ? 260 : 420)} y={v ? 420 : 300} s={pk(f, K.l2 + 6) * (v ? 0.8 : 1)}>
						<FlagUS w={180} />
						<FText text="prezydent USA" x={0} y={110} size={v ? 44 : 50} fill={P.navy} />
					</G>
					<G x={cx - (v ? 200 : 300) * (1 - open)} y={FL} s={v ? 0.75 : 1}>
						<Gift w={240} open={open} />
						{open > 0.3 && (
							<G x={0} y={-180 - 100 * open} s={0.55 * open}>
								<GameBox w={220} title="Wiedźmin 2" color="#3B4A42" accent="#B5503A" />
							</G>
						)}
					</G>
				</g>
			)}
			{f >= K.dypl - 4 && (
				<G x={cx} y={v ? 300 : 140} s={pk(f, K.dypl - 4) * (v ? 0.75 : 1)} r={-6}>
					<Stamp lines={['dar dyplomatyczny']} w={560} color={P.green} />
				</G>
			)}
		</g>
	);
};

// 1 [tylko film]: 2014, przemówienie w Warszawie, „nie jestem dobry w gry wideo”
const R1: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	const bub = prog(f, K.dobry - 6, 10);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E2D6C2" />
			<FloorDeco l={l} />
			<G x={v ? 260 : 400} y={v ? 380 : 220} s={pk(f, K.trzy - 2) * (v ? 0.7 : 0.9)}>
				<Calendar text="2014" w={200} />
			</G>
			<G x={cx} y={FL} s={v ? 0.8 : 1}>
				<path d="M -160 0 L -120 -260 L 120 -260 L 160 0 Z" fill="#7A5A3E" stroke={P.navy} strokeWidth={7} />
				<G x={0} y={-190} s={0.8}>
					<FlagUS w={160} />
				</G>
				<G x={60} y={-260} s={0.5}>
					<Mic h={160} />
				</G>
			</G>
			{f >= K.przem - 6 && <FText text="przemówienie w Warszawie" x={cx} y={v ? 300 : 160} size={v ? 54 : 66} fill={P.navy} opacity={prog(f, K.przem - 6, 10)} />}
			{bub > 0 && (
				<G x={cx + (v ? 200 : 380)} y={v ? 560 : 380} s={bub * (v ? 0.8 : 1)}>
					<ellipse rx={230} ry={120} fill={P.white} stroke={P.navy} strokeWidth={6} />
					<path d="M -120 90 L -200 170 L -60 110 Z" fill={P.white} stroke={P.navy} strokeWidth={6} />
					<G x={-50} y={10} s={0.6}>
						<Gamepad w={260} />
					</G>
					<FText text="?" x={120} y={40} size={110} fill={P.red} />
				</G>
			)}
		</g>
	);
};

// 2: Wiedźmin 3 — otwarty świat, setki zadań, budżet ok. 81 mln $; porażka mogła zatopić firmę
const R2: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	const world = prog(f, K.swiat - 8, 18);
	const pins = (k: number) => pk(f, K.zadan - 4 + k * 3);
	const sink = prog(f, K.zatopic - 6, 30);
	const ph = 1 - prog(f, K.l7 - 6, 10);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E8DCC6" />
			<FloorDeco l={l} />
			{ph > 0 && (
				<g opacity={ph}>
					<G x={v ? 540 : 700} y={FL} s={(v ? 0.8 : 1.1) * pk(f, K.w3 - 6)}>
						<GameBox w={220} title="Wiedźmin 3" color="#2E3B4E" accent="#B5503A" />
					</G>
					{world > 0 && (
						<G x={v ? 540 : 1240} y={v ? 420 : 380} s={world * (v ? 0.75 : 1)}>
							<path d="M -400 120 L -280 -40 L -180 60 L -40 -140 L 80 20 L 200 -80 L 400 120 Z" fill={P.grass} stroke={P.navy} strokeWidth={6} strokeLinejoin="round" />
							<path d="M -420 120 L 420 120 L 420 170 L -420 170 Z" fill="#6E8CA0" stroke={P.navy} strokeWidth={6} />
							{Array.from({length: 9}).map((_, k) => (
								<G key={k} x={-330 + k * 82} y={-30 + Math.sin(k * 1.7) * 60} s={pins(k) * 0.9}>
									<path d="M 0 0 C -24 -30 -24 -56 0 -56 C 24 -56 24 -30 0 0 Z" fill={P.red} stroke={P.navy} strokeWidth={4} />
								</G>
							))}
							<FText text="setki zadań" x={0} y={240} size={56} fill={P.navy} opacity={pins(0)} />
						</G>
					)}
					{f >= K.m81 - 4 && (
						<G x={v ? 780 : 1500} y={v ? 260 : 90} s={pk(f, K.m81 - 4) * (v ? 0.9 : 1.2)}>
							<Tag text="81 mln $" w={280} swing={Math.sin((f - K.m81) / 5) * 8 * Math.exp(-(f - K.m81) / 40)} />
						</G>
					)}
				</g>
			)}
			{f >= K.l7 - 6 && (
				<g opacity={prog(f, K.l7 - 6, 10)}>
					<rect x={0} y={FL - (v ? 220 : 200)} width={W} height={v ? 220 : 200} fill="#6E8CA0" />
					{[0, 1, 2, 3, 4, 5, 6].map((k) => (
						<path key={k} d={`M ${k * (W / 6) - 80} ${FL - (v ? 220 : 200)} q 40 -30 80 0 t 80 0`} fill="none" stroke={P.white} strokeWidth={6} transform={`translate(${Math.sin(f / 10 + k) * 20} 0)`} />
					))}
					<G x={cx} y={FL - (v ? 210 : 190) + sink * 120} r={sink * 18 + Math.sin(f / 8) * 3} s={v ? 0.8 : 1}>
						<path d="M -220 0 L 220 0 L 170 90 L -170 90 Z" fill="#7A5A3E" stroke={P.navy} strokeWidth={7} />
						<rect x={-10} y={-260} width={20} height={260} fill={P.slate} stroke={P.navy} strokeWidth={5} />
						<path d="M 10 -250 L 170 -60 L 10 -60 Z" fill={P.white} stroke={P.navy} strokeWidth={5} />
						<FText text="CD Projekt" x={0} y={60} size={44} fill={P.white} />
					</G>
					<FText text="ryzyko" x={cx} y={v ? 320 : 170} size={v ? 70 : 84} fill={P.red} opacity={prog(f, K.zatopic - 4, 8)} />
				</g>
			)}
		</g>
	);
};

// 3: lekcja z giełdy: GOG bez zabezpieczeń; z piratem wygrywa oferta, nie blokada
const R3: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	const lock = prog(f, K.zabezp - 4, 10);
	const sc = prog(f, K.l10 - 4, 12);
	const tilt = -0.9 * prog(f, K.oferta - 4, 14);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E4DACB" />
			<FloorDeco l={l} />
			{f >= K.l8 && <FText text="lekcja z giełdy" x={cx} y={v ? 300 : 140} size={v ? 64 : 76} fill={P.navy} opacity={prog(f, K.l8, 10) * (1 - sc)} />}
			{f >= K.l8 && f < K.gog + 10 && (
				<G x={cx} y={FL} s={(v ? 0.6 : 0.8) * pk(f, K.l8 + 4)} o={1 - prog(f, K.gog - 6, 10)}>
					<Stall w={620}>
						{Array.from({length: 5}).map((_, k) => (
							<G key={k} x={-240 + k * 120} y={-30} s={0.5 * pk(f, K.l8 + 10 + k * 3)}>
								<Disc r={90} pirate text="GRA" />
							</G>
						))}
					</Stall>
					<G x={330} y={-330} s={0.7}>
						<PirateFlag f={f} w={200} />
					</G>
				</G>
			)}
			<g opacity={1 - sc}>
				<G x={v ? 380 : 620} y={FL} s={pk(f, K.gog - 4) * (v ? 0.75 : 1)}>
					<rect x={-260} y={-380} width={520} height={380} fill={P.white} stroke={P.navy} strokeWidth={7} />
					<G x={0} y={-330}>
						<Sign text="GOG" w={260} fill={P.navy} color={P.goldLight} />
					</G>
					{[0, 1, 2].map((k) => (
						<G key={k} x={-150 + k * 150} y={-170} s={0.5}>
							<Disc r={110} spin={f * 2 + k * 40} labelColor={[P.gold, P.red, P.green][k]} />
						</G>
					))}
				</G>
				<G x={v ? 800 : 1300} y={v ? 600 : 520} s={(v ? 0.8 : 1.2) * pk(f, K.zabezp - 8)}>
					<Lock w={140} open={lock} />
					<line x1={-110} y1={-200} x2={110} y2={20} stroke={P.red} strokeWidth={16} strokeLinecap="round" opacity={lock} />
					<FText text="bez blokad" x={0} y={90} size={50} fill={P.red} opacity={lock} />
				</G>
			</g>
			{sc > 0 && (
				<g opacity={sc}>
					<G x={cx} y={FL} s={v ? 0.95 : 1.15}>
						<Scale
							w={600}
							tilt={tilt}
							left={
								<G y={-10} s={0.4}>
									<GameBox w={220} title="oferta" color={P.green} />
								</G>
							}
							right={
								<G y={-20} s={0.4}>
									<Lock w={140} />
								</G>
							}
						/>
					</G>
					<FText text="blokada" x={cx + (v ? 300 : 340)} y={v ? 560 : 360} size={50} fill={P.slate} opacity={prog(f, K.blokada - 4, 8)} />
					<FText text="lepsza oferta" x={cx - (v ? 300 : 340)} y={v ? 560 : 360} size={50} fill={P.green} opacity={prog(f, K.oferta - 4, 8)} />
				</g>
			)}
		</g>
	);
};

// 4: pudełko z Wiedźminem 3 znów pełne: mapa, płyta z muzyką, kompendium, naklejki
const R4: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	const open = prog(f, K.pelne - 6, 16);
	const it = (a: number) => pk(f, a - 4);
	const xs = v ? [260, 540, 820, 540] : [640, 960, 1280, 1600];
	const ys = v ? [380, 330, 380, 560] : [300, 260, 300, 330];
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E8DCC6" />
			<FloorDeco l={l} />
			<G x={v ? 540 : 300} y={FL} s={pk(f, K.l11 - 4) * (v ? 0.9 : 1.2)}>
				<GameBox w={220} title="Wiedźmin 3" color="#2E3B4E" accent="#B5503A" open={open} />
			</G>
			<G x={xs[0]} y={ys[0]} s={it(K.mapa) * (v ? 0.6 : 0.8)}>
				<MapSheet w={300} />
				<FText text="mapa świata" x={0} y={170} size={50} fill={P.navy} />
			</G>
			<G x={xs[1]} y={ys[1]} s={it(K.plyta) * (v ? 0.6 : 0.8)}>
				<Disc r={120} spin={f * 3} labelColor={P.gold} />
				<FText text="muzyka" x={0} y={190} size={50} fill={P.navy} />
			</G>
			<G x={xs[2]} y={ys[2] + 140} s={it(K.komp) * (v ? 0.6 : 0.8)}>
				<Book w={150} color={P.slate} title="kompendium" />
			</G>
			<G x={xs[3]} y={ys[3]} s={it(K.nakl) * (v ? 0.6 : 0.8)}>
				{[0, 1, 2].map((k) => (
					<circle key={k} cx={-70 + k * 70} cy={(k % 2) * 30} r={44} fill={[P.gold, P.red, P.green][k]} stroke={P.navy} strokeWidth={5} />
				))}
				<FText text="naklejki" x={0} y={110} size={50} fill={P.navy} />
			</G>
		</g>
	);
};

// 5: premiera maj 2015, 6 mln w 6 tygodni, dziś ponad 65 mln
const R5: R = ({f, l}) => {
	const {v, W, FL} = l;
	const chX = v ? 300 : 720;
	const chH = v ? 500 : 500;
	const mx = 8 + 62 * ip(f, K.m65 - 8, K.m65 + 16, 0, 1, EIO);
	const v6 = 6 * ip(f, K.m6 - 10, K.m6 + 14, 0, 1, EOUT);
	const v65 = 65 * ip(f, K.m65 - 6, K.m65 + 26, 0, 1, EOUT);
	const h = (x: number) => (x / mx) * chH;
	const bw = v ? 170 : 220;
	const BY = FL - (v ? 70 : 100);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E6DCCB" />
			<FloorDeco l={l} />
			<G x={v ? 200 : 360} y={v ? 380 : 220} s={pk(f, K.y15 - 4) * (v ? 0.7 : 0.9)}>
				<Calendar text="2015" top="maj" w={200} />
			</G>
			{f >= K.l13 - 4 && f < K.l14 + 10 && (
				<G x={v ? 600 : 1100} y={FL} s={pk(f, K.l13 - 4) * (v ? 1 : 1.3)} o={1 - prog(f, K.l14 - 8, 12)}>
					<GameBox w={220} title="Wiedźmin 3" color="#2E3B4E" accent="#B5503A" />
					<FText text="premiera" x={0} y={-360} size={60} fill={P.navy} opacity={prog(f, K.l13 + 6, 8)} />
				</G>
			)}
			<line x1={chX - 40} y1={BY} x2={chX + (v ? 600 : 900)} y2={BY} stroke={P.navy} strokeWidth={6} opacity={prog(f, K.l14 - 6, 8)} />
			{f >= K.l14 - 6 && (
				<g>
					<rect x={chX + 40} y={BY - h(v6)} width={bw} height={h(v6)} fill={P.gold} stroke={P.navy} strokeWidth={6} />
					<FText text={`${v6.toFixed(v6 < 5.95 ? 1 : 0).replace('.', ',')} mln`} x={chX + 40 + bw / 2} y={BY - h(v6) - 20} size={v ? 54 : 64} fill={P.navy} />
					<FText text="6 tygodni" x={chX + 40 + bw / 2} y={BY + 50} size={40} fill={P.slate} />
				</g>
			)}
			{v65 > 1 && (
				<g>
					<rect x={chX + (v ? 290 : 420)} y={BY - h(v65)} width={bw} height={h(v65)} fill={P.green} stroke={P.navy} strokeWidth={6} />
					<FText text={`ponad ${Math.round(v65)} mln`} x={chX + (v ? 290 : 420) + bw / 2} y={BY - h(v65) - 20} size={v ? 50 : 64} fill={P.navy} />
					<FText text="dziś" x={chX + (v ? 290 : 420) + bw / 2} y={BY + 50} size={40} fill={P.slate} />
				</g>
			)}
			{f >= K.m6 && <FlatBurst x={chX + 40 + bw / 2} y={BY - h(6) - 70} at={K.m6 + 12} r={80} />}
		</g>
	);
};

// 6: wycena rośnie; maj 2020: ponad 8 mld $; więcej niż Ubisoft; najcenniejszy producent gier w Europie
const R6: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	const p = ip(f, K.l16 - 4, K.mld8 + 10, 0, 1, EIO);
	const cmp = prog(f, K.l18 - 4, 14);
	const crown = pk(f, K.najcen - 4);
	const PTS = [0.05, 0.08, 0.07, 0.15, 0.22, 0.3, 0.28, 0.45, 0.6, 0.55, 0.8, 0.95];
	const BY = FL - (v ? 70 : 100);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E4DACB" />
			<FloorDeco l={l} />
			<g opacity={1 - cmp}>
				<G x={v ? 140 : 300} y={FL - 40}>
					<StockChart w={v ? 760 : 1200} h={v ? 520 : 560} pts={PTS} p={p} color={P.green} />
				</G>
				<FText text="wartość firmy" x={v ? 160 : 320} y={v ? 300 : 160} size={50} fill={P.slate} anchor="start" />
				{f >= K.mld8 - 4 && (
					<G x={v ? 700 : 1400} y={v ? 380 : 150} s={pk(f, K.mld8 - 4) * (v ? 0.85 : 1.1)}>
						<Tag text="8 mld $" w={260} />
						<FText text="maj 2020" x={0} y={170} size={44} fill={P.slate} />
					</G>
				)}
			</g>
			{cmp > 0 && (
				<g opacity={cmp}>
					{[
						['CD Projekt', 1, P.red],
						['Ubisoft', 0.88, P.slate],
					].map(([n, k, c], i) => {
						const bx = cx + (i ? 1 : -1) * (v ? 200 : 260);
						const bh = (v ? 480 : 520) * (k as number) * prog(f, K.l18 - 4 + i * 6, 16);
						return (
							<g key={i}>
								<rect x={bx - (v ? 100 : 120)} y={BY - bh} width={v ? 200 : 240} height={bh} fill={c as string} stroke={P.navy} strokeWidth={6} />
								<FText text={n as string} x={bx} y={BY + 56} size={v ? 46 : 54} fill={P.navy} />
							</g>
						);
					})}
					{crown > 0 && (
						<G x={cx - (v ? 200 : 260)} y={BY - (v ? 540 : 590)} s={crown * (v ? 0.8 : 1)}>
							<path d="M -80 0 L -90 -90 L -40 -40 L 0 -110 L 40 -40 L 90 -90 L 80 0 Z" fill={P.gold} stroke={P.navy} strokeWidth={6} strokeLinejoin="round" />
						</G>
					)}
					{f >= K.europie - 4 && (
						<G x={cx - (v ? 0 : 640)} y={v ? 300 : 150} s={pk(f, K.europie - 4) * (v ? 0.8 : 1)}>
							<Sign text="nr 1 w Europie" w={460} fill={P.gold} />
						</G>
					)}
				</g>
			)}
		</g>
	);
};

// 7: kolejna gra, jeszcze większa — zapowiedź (ciemne pudełko ze znakiem zapytania i neonowe miasto)
const R7: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	const grow = ip(f, K.l20, K.wieksza + 20, 0.6, 1.4, EIO);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} dark />
			{Array.from({length: 9}).map((_, k) => {
				const bw = v ? 110 : 190;
				const bh = 200 + hsh(k + 11) * (v ? 380 : 420);
				return <rect key={k} x={k * (bw + 10)} y={FL - bh} width={bw} height={bh} fill="#26354A" stroke={['#4FD1FF', '#FF4FA0', '#F2E94E'][k % 3]} strokeWidth={4} opacity={0.6 + 0.4 * Math.sin(f / 8 + k)} />;
			})}
			<G x={cx} y={FL} s={grow * (v ? 0.8 : 1)}>
				<GameBox w={220} title="?" color="#1F2B3D" accent="#F2E94E" />
			</G>
			<FText text="jeszcze większa" x={cx} y={v ? 300 : 150} size={v ? 70 : 84} fill="#F2E94E" opacity={prog(f, K.wieksza - 4, 10)} />
		</g>
	);
};

const ROOMS = [R0, R1, R2, R3, R4, R5, R6, R7];
const KEYS_H = keysFor(false);
const KEYS_V = keysFor(true);

const Scene: React.FC<{v?: boolean}> = ({v = false}) => {
	const l = LAY(v);
	return (
		<Stage v={v} lines={LINES} vo="cd3_vo.wav" keys={v ? KEYS_V : KEYS_H} dips={DIPS} hits={HITS} defs={<clipPath id={`cd3c${v ? 'v' : 'h'}`}><rect x={0} y={0} width={l.W} height={l.H} /></clipPath>}>
			{(f, cam) => (
				<g>
					<rect x={-3000} y={-2000} width={ROOMS.length * l.W + 6000} height={l.H + 4000} fill={P.navy} />
					{ROOMS.map((Rm, i) =>
						Math.abs(cam.x - (i * l.W + l.W / 2)) < l.W / 2 / cam.z + l.W * 0.6 ? (
							<g key={i} transform={`translate(${i * l.W} 0)`}>
								<g clipPath={`url(#cd3c${v ? 'v' : 'h'})`}>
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

export const Cd3: React.FC = () => (
	<WithCard cardFrames={CARD} card={<CdCard num={3} name="Wiedźmin 3" year="2015" />}>
		<Scene />
	</WithCard>
);
export const Cd3S: React.FC = () => (
	<ShortWithCta sceneFrames={C3S_SCENE}>
		<CutShort keep={KEEP}>
			<Scene v />
		</CutShort>
	</ShortWithCta>
);
