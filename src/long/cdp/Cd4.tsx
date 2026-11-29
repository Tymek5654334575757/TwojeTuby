// Rozdział 4: Cyberpunk — obietnice, premiera i upadek (2012–2020). Film 16:9 z planszą + short 9:16 (bez zdań 14–16).
// Aktor tylko jako napis; marki tylko jako napisy.
import React from 'react';
import {LINES} from './cd4.gen';
import {
	Stage, WithCard, makeT, endOf, ip, pk, live, swing, EIO, EOUT, EIN, hsh, type CK, type Hit,
	P, G, Adult, FText, clamp01, prog, Room, LAY, kk, FloorDeco, type Lay, Calendar,
	Sign, Scale, Tag, Stamp, FlatBurst, Coin, Banknote,
	CARD, CutShort, keepFrom, keepLen, ShortWithCta, CdCard, Disc, GameBox, StockChart, Tv, Gamepad, num,
} from './cdkit';

const T = makeT(LINES);
const END = endOf(LINES) + 30;
export const C4_FRAMES = CARD + END;
const KEEP = keepFrom(LINES, [14, 15, 16], null, END);
export const C4S_SCENE = keepLen(KEEP);
const NEON = ['#4FD1FF', '#FF4FA0', '#F2E94E'];
const CP = {title: 'Cyberpunk', title2: '2077', color: '#2A2F45', accent: '#F2E94E'};
const FAN = [
	{suit: '#5C6B7A', hair: '#2B2420', hairStyle: 'short' as const},
	{suit: '#8C5A4A', hair: '#A07850', hairStyle: 'long' as const},
	{suit: '#6E7D61', hair: '#3B2A20', hairStyle: 'side' as const},
	{suit: '#4F6A7A', hair: '#6B4A2E', hairStyle: 'short' as const, glasses: true},
];

const K = {
	l0: T(0), y12: T(0, '2012'), l1: T(1), obiet: T(1, 'obietnice'), miasto: T(1, 'miasto'), wolnosc: T(1, 'wolność'),
	l2: T(2), y19: T(2, '2019'), la: T(2, 'Los'), keanu: T(2, 'Keanu'), rol: T(2, 'ról'),
	l3: T(3), razy3: T(3, '3 razy'), l4: T(4), m8: T(4, '8 milionów'), l5: T(5), pokryly: T(5, 'pokryły'),
	l6: T(6), mld46: T(6, '46 mld zł'), l7: T(7), d10: T(7, '10 grudnia'), sprz: T(7, 'sprzedaży'),
	l8: T(8), dobrze: T(8, 'dobrze'), l9: T(9), konsolach: T(9, 'konsolach'), bledow: T(9, 'błędów'),
	l10: T(10), zawisnac: T(10, 'zawisnąć'), l11: T(11), mld20: T(11, '20 mld zł'),
	l12: T(12), d18: T(12, '18 grudnia'), cios: T(12, 'cios'), l13: T(13), usunelo: T(13, 'usunęło'), pieniadze: T(13, 'pieniądze'),
	l14: T(14), przepr: T(14, 'przeprosił'), l15: T(15), pozew: T(15, 'pozew'), l16: T(16), ugoda: T(16, 'ugodą'),
	l17: T(17), m14: T(17, '14 milionach'), l18: T(18), l19: T(19), zauf: T(19, 'Zaufanie'),
	end: END,
};

const keysFor = (v: boolean): CK[] => [
	kk(v, 0, 0, [0, -40, 1.06], [0, -60, 1.06]),
	kk(v, K.obiet + 6, 0, [0, -100, 1.12], [0, -120, 1.1]),
	kk(v, K.l2 - 12, 0, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l2 + 14, 1, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.keanu + 6, 1, [0, -100, 1.14], [0, -120, 1.12]),
	kk(v, K.l3 - 12, 1, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l3 + 14, 2, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.m8 + 6, 2, [200, -60, 1.1], [0, -80, 1.08]),
	kk(v, K.l6 - 12, 2, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l6 + 14, 3, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.sprz + 6, 3, [200, -80, 1.1], [0, -100, 1.08]),
	kk(v, K.l8 - 12, 3, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l8 + 14, 4, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.bledow + 6, 4, [240, -60, 1.12], [0, -80, 1.1]),
	kk(v, K.l11 - 12, 4, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l11 + 14, 5, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.mld20 + 10, 5, [200, -40, 1.1], [0, -60, 1.08]),
	kk(v, K.l12 - 12, 5, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l12 + 14, 6, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.pieniadze + 6, 6, [0, -100, 1.1], [0, -120, 1.08]),
	kk(v, K.l14 - 12, 6, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l14 + 14, 7, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.l17 - 12, 7, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l17 + 14, 8, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.zauf + 10, 8, [0, -100, 1.14], [0, -120, 1.12]),
	kk(v, K.end, 8, [0, -100, 1.16], [0, -120, 1.14]),
];
const DIPS: [number, number, number][] = [K.l2, K.l3, K.l6, K.l8, K.l11, K.l12, K.l14, K.l17].map((b) => [b - 12, b + 14, 0.1]);
const s = (fr: number) => fr / 30;
const HITS: Hit[] = [
	{t: s(K.keanu), kind: 'punch', amp: 0.5},
	{t: s(K.razy3), kind: 'punch', amp: 0.4},
	{t: s(K.m8), kind: 'punch', amp: 0.5},
	{t: s(K.mld46), kind: 'punch', amp: 0.5},
	{t: s(K.bledow), kind: 'shake', amp: 0.6},
	{t: s(K.mld20), kind: 'both', amp: 0.8},
	{t: s(K.cios), kind: 'both', amp: 0.7},
	{t: s(K.zauf), kind: 'punch', amp: 0.6},
];
type R = React.FC<{f: number; l: Lay}>;

const Skyline: React.FC<{f: number; l: Lay; lit?: number}> = ({f, l, lit = 1}) => (
	<g>
		{Array.from({length: l.v ? 9 : 12}).map((_, k) => {
			const bw = l.v ? 110 : 150;
			const bh = 220 + hsh(k + 21) * (l.v ? 420 : 460);
			return (
				<g key={k}>
					<rect x={k * (bw + 10)} y={l.FL - bh} width={bw} height={bh} fill="#26354A" stroke={NEON[k % 3]} strokeWidth={4} opacity={(0.5 + 0.5 * Math.sin(f / 9 + k)) * lit + 0.2} />
					{Array.from({length: 4}).map((__, j) => (
						<rect key={j} x={k * (bw + 10) + 20 + (j % 2) * 50} y={l.FL - bh + 30 + Math.floor(j / 2) * 60} width={30} height={30} fill={NEON[(k + j) % 3]} opacity={0.35 * lit} />
					))}
				</g>
			);
		})}
	</g>
);
// Kartka „obietnica” (balonik z napisem), (0,0) = dół sznurka.
const Promise_: React.FC<{text: string; r: number}> = ({text, r}) => {
	const size = 56;
	const rx = Math.max(r * 1.3, text.length * size * 0.3 + 40);
	return (
		<g>
			<line x1={0} y1={0} x2={0} y2={-120} stroke={P.bg} strokeWidth={3} />
			<ellipse cx={0} cy={-120 - r} rx={rx} ry={r} fill="#FF4FA0" stroke={P.bg} strokeWidth={5} opacity={0.92} />
			<FText text={text} x={0} y={-120 - r + size * 0.35} size={size} fill={P.white} />
		</g>
	);
};
// Błędy na ekranie (prostokąty „glitch”), środek w 0,0.
const Glitch: React.FC<{f: number; w: number; h: number}> = ({f, w, h}) => (
	<g>
		{Array.from({length: 7}).map((_, k) => {
			const ph = Math.floor(f / 3) + k * 7;
			return <rect key={k} x={-w / 2 + hsh(ph) * w * 0.7} y={-h / 2 + hsh(ph + 3) * h * 0.85} width={w * (0.15 + hsh(ph + 5) * 0.3)} height={h * 0.06} fill={NEON[k % 3]} opacity={0.85} />;
		})}
	</g>
);

// 0: zapowiedź 2012, neonowe miasto, obietnice rosną
const R0: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	const grow = ip(f, K.obiet - 6, K.l2, 0.5, 1.15, EIO);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} dark />
			<Skyline f={f} l={l} lit={prog(f, 0, 20)} />
			<G x={cx} y={FL} s={(v ? 0.9 : 1.1) * pk(f, 4)}>
				<GameBox w={220} {...CP} />
			</G>
			<G x={v ? 230 : 330} y={v ? 380 : 200} s={pk(f, K.y12 - 4) * (v ? 0.7 : 0.9)}>
				<Calendar text="2012" w={200} />
			</G>
			{f >= K.obiet - 6 &&
				[
					['ogromne miasto', K.miasto, v ? 300 : 520, v ? 700 : 560],
					['wolność wyboru', K.wolnosc, v ? 780 : 1420, v ? 620 : 520],
					['obietnice', K.obiet, v ? 540 : 960, v ? 460 : 330],
				].map(([t, a, x, y], k) => (
					<G key={k} x={x as number} y={(y as number) + Math.sin(f / 12 + k) * 10} s={pk(f, (a as number) - 4) * grow * (v ? 0.75 : 1)}>
						<Promise_ text={t as string} r={70} />
					</G>
				))}
		</g>
	);
};

// 1: 2019, pokaz w Los Angeles, gwiazda kina na scenie (tylko napis), tłum wiwatuje
const R1: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	const spot = prog(f, K.keanu - 6, 10);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} dark />
			<rect x={cx - (v ? 380 : 560)} y={FL - (v ? 260 : 220)} width={v ? 760 : 1120} height={v ? 260 : 220} fill="#2E3B4E" stroke="#0E1520" strokeWidth={6} />
			{spot > 0 && <path d={`M ${cx} -50 L ${cx - 200} ${FL - (v ? 260 : 220)} L ${cx + 200} ${FL - (v ? 260 : 220)} Z`} fill="#F2E94E" opacity={0.25 * spot} />}
			<G x={cx} y={v ? 320 : 150} s={pk(f, K.la - 4) * (v ? 0.8 : 1)}>
				<Sign text="pokaz, Los Angeles 2019" w={600} fill={P.white} />
			</G>
			{spot > 0 && (
				<G x={cx} y={FL - (v ? 420 : 380)} s={spot * (v ? 0.8 : 1)}>
					<Sign text="Keanu Reeves" w={420} fill="#F2E94E" />
				</G>
			)}
			{FAN.map((b, k) => (
				<G key={k} x={(v ? 210 : 360) + k * (v ? 220 : 400)} y={FL + 6} s={v ? 0.46 : 0.52}>
					<Adult look={b} seed={k + 2} armL={f >= K.keanu ? 150 + Math.sin(f / 4 + k) * 15 : 10} armR={f >= K.keanu ? 150 + Math.cos(f / 4 + k) * 15 : 10} mood={f >= K.keanu ? 'laugh' : 'smile'} />
				</G>
			))}
			{f >= K.rol - 6 && <FText text="jedna z głównych ról" x={cx} y={v ? 560 : 330} size={v ? 50 : 56} fill={P.bg} opacity={prog(f, K.rol - 6, 10)} />}
		</g>
	);
};

// 2: 2020 — trzy przesunięcia premiery; 8 mln zamówień; koszty pokryte
const DATES = ['16 kwietnia', '17 września', '19 listopada', '10 grudnia'];
const R2: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	const ph = 1 - prog(f, K.l4 - 6, 10);
	const m8 = 8 * ip(f, K.l4, K.m8 + 16, 0, 1, EOUT);
	const sc = prog(f, K.l5 - 6, 12);
	const tilt = 0.6 * prog(f, K.pokryly - 4, 14);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#DCD3C4" />
			<FloorDeco l={l} />
			{ph > 0 && (
				<g opacity={ph}>
					<G x={cx} y={v ? 300 : 150} s={pk(f, K.l3 - 2) * (v ? 0.8 : 1)}>
						<Sign text="premiera w 2020" w={460} fill={P.white} />
					</G>
					{DATES.map((d, k) => {
						const a = K.l3 + 6 + k * 18;
						const x = v ? 540 : 360 + k * 400;
						const y = v ? 430 + k * 140 : 480;
						const cross = k < 3 ? prog(f, a + 14, 8) : 0;
						return (
							<G key={k} x={x} y={y} s={pk(f, a) * (v ? 0.8 : 1)}>
								<rect x={-170} y={-60} width={340} height={110} rx={12} fill={k === 3 ? P.goldLight : P.white} stroke={P.navy} strokeWidth={6} />
								<FText text={d} x={0} y={16} size={50} fill={P.navy} />
								{cross > 0 && <line x1={-150} y1={-40} x2={-150 + 300 * cross} y2={30} stroke={P.red} strokeWidth={12} strokeLinecap="round" />}
							</G>
						);
					})}
					{f >= K.razy3 && <FText text="× 3" x={v ? 860 : 1700} y={v ? 380 : 300} size={v ? 90 : 120} fill={P.red} opacity={prog(f, K.razy3, 6)} />}
				</g>
			)}
			{f >= K.l4 - 6 && (
				<g opacity={1 - sc}>
					<FText text={`${m8.toFixed(m8 < 7.95 ? 1 : 0).replace('.', ',')} mln`} x={cx} y={v ? 600 : 480} size={v ? 140 : 200} fill={P.goldDark} stroke={P.navy} sw={8} opacity={prog(f, K.l4 - 6, 6)} />
					<FText text="zamówień przedpremierowych" x={cx} y={v ? 700 : 600} size={v ? 50 : 60} fill={P.navy} opacity={prog(f, K.l4, 8)} />
				</g>
			)}
			{sc > 0 && (
				<g opacity={sc}>
					<G x={cx} y={FL} s={v ? 0.95 : 1.1}>
						<Scale
							w={600}
							tilt={-tilt}
							left={
								<G y={-10} s={0.5}>
									{[0, 1, 2].map((k) => (
										<G key={k} x={(k - 1) * 70} y={-50} s={0.9}>
											<Coin r={44} />
										</G>
									))}
									<FText text="przedsprzedaż" x={0} y={-140} size={84} fill={P.navy} />
								</G>
							}
							right={
								<G y={-10} s={0.5}>
									<rect x={-90} y={-110} width={180} height={100} rx={8} fill={P.white} stroke={P.navy} strokeWidth={6} />
									<line x1={-60} y1={-80} x2={60} y2={-80} stroke={P.navy} strokeWidth={6} />
									<line x1={-60} y1={-50} x2={40} y2={-50} stroke={P.navy} strokeWidth={6} />
									<FText text="koszty" x={0} y={-150} size={84} fill={P.navy} />
								</G>
							}
						/>
					</G>
					{tilt > 0.3 && (
						<G x={cx} y={v ? 320 : 150} s={pk(f, K.pokryly + 4) * (v ? 0.75 : 1)} r={-5}>
							<Stamp lines={['koszty pokryte']} w={480} color={P.green} />
						</G>
					)}
				</g>
			)}
		</g>
	);
};

// 3: grudzień 2020 — wycena ponad 46 mld zł; 10 grudnia premiera
const PEAK = [0.2, 0.26, 0.3, 0.42, 0.5, 0.62, 0.7, 0.86, 0.95];
const R3: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	const p = ip(f, K.l6 - 4, K.mld46 + 8, 0, 1, EIO);
	const launch = f >= K.d10 - 4;
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E4DACB" />
			<FloorDeco l={l} />
			<g opacity={launch ? 1 - prog(f, K.d10 - 4, 10) * 0.85 : 1}>
				<G x={v ? 140 : 280} y={FL - 40}>
					<StockChart w={v ? 760 : 1260} h={v ? 520 : 580} pts={PEAK} p={p} color={P.green} />
				</G>
				<FText text="wartość CD Projektu" x={v ? 160 : 300} y={v ? 300 : 150} size={48} fill={P.slate} anchor="start" />
				{f >= K.mld46 - 4 && (
					<G x={v ? 720 : 1500} y={v ? 330 : 110} s={pk(f, K.mld46 - 4) * (v ? 0.85 : 1.1)} o={launch ? 1 - prog(f, K.d10 - 4, 10) : 1}>
						<Tag text="46 mld zł" w={280} />
					</G>
				)}
			</g>
			{launch && (
				<g>
					<G x={cx} y={FL} s={pk(f, K.d10 - 4) * (v ? 1.0 : 1.3)}>
						<GameBox w={220} {...CP} />
					</G>
					<G x={v ? 830 : 1300} y={v ? 380 : 260} s={pk(f, K.d10) * (v ? 0.7 : 0.9)}>
						<Calendar text="10 XII" top="2020" w={200} />
					</G>
					<FlatBurst x={cx} y={FL - (v ? 200 : 260)} at={K.sprz} r={v ? 160 : 220} color={NEON[1]} />
				</g>
			)}
		</g>
	);
};

// 4: na mocnych komputerach dobrze, na starszych konsolach pełno błędów; postacie wiszą w powietrzu
const R4: R = ({f, l}) => {
	const {v, W, FL} = l;
	const pc = pk(f, K.l8 - 2);
	const con = pk(f, K.konsolach - 4);
	const bug = prog(f, K.bledow - 6, 10);
	const fl = prog(f, K.zawisnac - 6, 14);
	const left = v ? 540 : 520;
	const right = v ? 540 : 1400;
	const ly = v ? 640 : FL;
	const ry = v ? FL : FL;
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#DCD3C4" />
			<FloorDeco l={l} />
			<G x={left} y={ly} s={pc * (v ? 0.8 : 1.1)} o={v ? 1 - prog(f, K.konsolach - 4, 8) : 1}>
				<Tv w={480}>
					<rect x={-200} y={-110} width={400} height={220} fill="#26354A" />
					{[0, 1, 2].map((k) => (
						<rect key={k} x={-180 + k * 130} y={-60 - k * 20} width={100} height={150 + k * 20} fill="#26354A" stroke={NEON[k]} strokeWidth={4} />
					))}
				</Tv>
				<FText text="mocny komputer" x={0} y={-330} size={48} fill={P.navy} />
				{f >= K.dobrze - 2 && <path d="M 250 -250 L 290 -210 L 370 -300" fill="none" stroke={P.green} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" opacity={prog(f, K.dobrze - 2, 8)} />}
			</G>
			{con > 0 && (
				<G x={right} y={ry} s={con * (v ? 0.85 : 1.1)} r={bug > 0 ? Math.sin(f * 1.7) * 1.5 * bug : 0}>
					<Tv w={480} glow="#1F2B3D">
						<rect x={-200} y={-110} width={400} height={220} fill="#26354A" />
						{bug > 0 && <Glitch f={f} w={400} h={220} />}
						{fl > 0 && (
							<G x={0} y={60 - fl * 80} s={0.28} r={Math.sin(f / 10) * 6}>
								<Adult look={FAN[2]} seed={4} armL={90} armR={90} mood="shock" />
							</G>
						)}
					</Tv>
					<G x={-330} y={-50} s={0.45}>
						<Gamepad w={260} />
					</G>
					<FText text="starsze konsole" x={0} y={-330} size={48} fill={P.navy} />
					{bug > 0 && <FText text="błędy!" x={250} y={-420} size={80} fill={P.red} opacity={bug} />}
				</G>
			)}
			{f >= K.l9 + 30 && <FText text="miliony graczy" x={v ? 540 : 1400} y={v ? 300 : 150} size={v ? 56 : 64} fill={P.slate} opacity={prog(f, K.l9 + 30, 10)} />}
		</g>
	);
};

// 5: tydzień po premierze: −20 mld zł
const FALL = [0.95, 0.9, 0.8, 0.62, 0.55, 0.58];
const R5: R = ({f, l}) => {
	const {v, W, FL} = l;
	const p = ip(f, K.l11 - 2, K.mld20 + 10, 0, 1, EIN);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#D6CDBE" />
			<FloorDeco l={l} />
			<G x={v ? 140 : 280} y={FL - 40}>
				<StockChart w={v ? 760 : 1260} h={v ? 520 : 580} pts={FALL} p={p} color={P.red} />
			</G>
			<FText text="tydzień po premierze" x={v ? 160 : 300} y={v ? 300 : 150} size={48} fill={P.slate} anchor="start" />
			{f >= K.mld20 - 4 && (
				<G x={v ? 700 : 1480} y={v ? 420 : 200} s={pk(f, K.mld20 - 4) * (v ? 0.95 : 1.3)}>
					<Tag text="−20 mld zł" w={320} color={P.red} swing={Math.sin((f - K.mld20) / 4) * 10 * Math.exp(-(f - K.mld20) / 40)} />
				</G>
			)}
		</g>
	);
};

// 6: 18 grudnia — sklep Sony usuwa grę i zwraca pieniądze
const R6: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	const out = ip(f, K.usunelo - 2, K.usunelo + 20, 0, 1, EIN);
	const refund = prog(f, K.pieniadze - 6, 30);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E2D6C2" />
			<FloorDeco l={l} />
			<G x={v ? 220 : 340} y={v ? 380 : 220} s={pk(f, K.d18 - 4) * (v ? 0.7 : 0.9)}>
				<Calendar text="18 XII" top="2020" w={200} />
			</G>
			{f >= K.cios - 2 && <FText text="kolejny cios" x={v ? 680 : 1240} y={v ? 380 : 220} size={v ? 64 : 80} fill={P.red} opacity={prog(f, K.cios - 2, 8)} />}
			<G x={cx} y={FL} s={(v ? 0.8 : 1.05) * pk(f, K.l12 + 12)}>
				<rect x={-320} y={-480} width={640} height={480} fill={P.white} stroke={P.navy} strokeWidth={7} />
				<rect x={-280} y={-380} width={560} height={300} fill="#C8DCE6" stroke={P.navy} strokeWidth={5} />
				<G x={0} y={-430}>
					<Sign text="sklep Sony" w={360} fill={P.navy} color={P.white} />
				</G>
				<G x={out * 700} y={-90 - out * 200} s={0.55} r={out * 40} o={1 - out}>
					<GameBox w={220} {...CP} />
				</G>
				{out > 0.6 && <FText text="usunięta" x={0} y={-200} size={70} fill={P.red} opacity={prog(f, K.usunelo + 14, 8)} />}
			</G>
			{refund > 0 &&
				[0, 1, 2, 3].map((k) => {
					const t = clamp01(refund * 1.5 - k * 0.15);
					const x0 = cx;
					const x1 = (v ? 160 : 300) + k * (v ? 250 : 440);
					return (
						<G key={k} x={x0 + (x1 - x0) * t} y={FL - 300 + t * 200 - Math.sin(t * Math.PI) * 160} s={0.5} o={t > 0 ? 1 : 0}>
							<Coin r={50} />
						</G>
					);
				})}
			{refund > 0.5 && <FText text="zwrot pieniędzy" x={cx} y={v ? 300 : 120} size={v ? 60 : 70} fill={P.green} opacity={refund} />}
		</g>
	);
};

// 7 [tylko film]: przeprosiny w nagraniu; pozew zbiorowy w USA; ugoda < 2 mln $
const R7: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	const tv = pk(f, K.przepr - 6);
	const gavel = prog(f, K.l15 + 2, 10);
	const hit = f >= K.ugoda - 4 ? Math.max(0, 1 - (f - K.ugoda + 4) / 8) : 0;
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E4DACB" />
			<FloorDeco l={l} />
			<G x={v ? 540 : 560} y={v ? 600 : FL} s={tv * (v ? 0.7 : 1)}>
				<Tv w={460}>
					<rect x={-190} y={-110} width={380} height={220} fill="#3A4A5E" />
					<circle cx={0} cy={-20} r={40} fill={P.skin} stroke={P.navy} strokeWidth={4} />
					<rect x={-70} y={20} width={140} height={90} rx={30} fill={P.slate} />
				</Tv>
				<FText text="przeprosiny w nagraniu" x={0} y={-310} size={46} fill={P.navy} />
			</G>
			{gavel > 0 && (
				<G x={v ? 540 : 1340} y={v ? FL : FL} s={gavel * (v ? 0.7 : 1)}>
					<rect x={-160} y={-40} width={320} height={40} rx={8} fill="#7A5A3E" stroke={P.navy} strokeWidth={6} />
					<g transform={`rotate(${-30 + hit * 25} 120 -160)`}>
						<rect x={-60} y={-200} width={160} height={70} rx={14} fill="#8C6A4A" stroke={P.navy} strokeWidth={6} />
						<rect x={90} y={-175} width={180} height={22} rx={8} fill="#8C6A4A" stroke={P.navy} strokeWidth={5} />
					</g>
					<FText text="pozew zbiorowy (USA)" x={0} y={-260} size={46} fill={P.navy} />
				</G>
			)}
			{f >= K.ugoda - 4 && (
				<G x={cx} y={v ? 320 : 170} s={pk(f, K.ugoda - 4) * (v ? 0.7 : 1)} r={-5}>
					<Stamp lines={['ugoda: niecałe 2 mln $']} w={620} color={P.red} />
				</G>
			)}
		</g>
	);
};

// 8: do końca roku prawie 14 mln egzemplarzy; pieniądze się zgadzały, zaufanie nie
const R8: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	const m14 = 13.7 * ip(f, K.l17, K.m14 + 20, 0, 1, EOUT);
	const sc = prog(f, K.l18 - 6, 12);
	const crack = prog(f, K.zauf - 2, 10);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E6DCCB" />
			<FloorDeco l={l} />
			<g opacity={1 - sc}>
				<FText text={m14 >= 13.6 ? 'prawie 14 mln' : `${Math.round(m14)} mln`} x={cx} y={v ? 600 : 480} size={v ? 120 : 180} fill={P.goldDark} stroke={P.navy} sw={8} opacity={prog(f, K.l17, 8)} />
				<FText text="egzemplarzy do końca 2020" x={cx} y={v ? 690 : 590} size={v ? 46 : 58} fill={P.navy} opacity={prog(f, K.m14, 8)} />
			</g>
			{sc > 0 && (
				<g opacity={sc}>
					<G x={v ? 290 : 560} y={v ? 600 : FL - 40} s={v ? 0.75 : 1}>
						{[0, 1, 2, 3].map((k) => (
							<G key={k} x={(k % 2) * 70 - 35} y={-k * 40} s={0.8}>
								<Coin r={60} />
							</G>
						))}
						<FText text="pieniądze: tak" x={0} y={-230} size={56} fill={P.green} />
					</G>
					{f >= K.l19 - 6 && (
						<G x={v ? 790 : 1360} y={v ? 600 : FL - 120} s={pk(f, K.l19 - 6) * (v ? 0.75 : 1)}>
							<g transform={`translate(${-crack * 22} 0) rotate(${-crack * 10})`}>
								<path d="M 0 -60 C -40 -130 -150 -100 -130 -10 C -120 40 -50 90 0 130 L 20 60 L -20 20 L 20 -20 Z" fill={P.red} stroke={P.navy} strokeWidth={6} />
							</g>
							<g transform={`translate(${crack * 22} 0) rotate(${crack * 10})`}>
								<path d="M 0 -60 C 40 -130 150 -100 130 -10 C 120 40 50 90 0 130 L 20 60 L -20 20 L 20 -20 Z" fill={P.red} stroke={P.navy} strokeWidth={6} />
							</g>
							<FText text="zaufanie: nie" x={0} y={-180} size={56} fill={P.red} />
						</G>
					)}
				</g>
			)}
		</g>
	);
};

const ROOMS = [R0, R1, R2, R3, R4, R5, R6, R7, R8];
const KEYS_H = keysFor(false);
const KEYS_V = keysFor(true);

const Scene: React.FC<{v?: boolean}> = ({v = false}) => {
	const l = LAY(v);
	return (
		<Stage v={v} lines={LINES} vo="cd4_vo.wav" keys={v ? KEYS_V : KEYS_H} dips={DIPS} hits={HITS} defs={<clipPath id={`cd4c${v ? 'v' : 'h'}`}><rect x={0} y={0} width={l.W} height={l.H} /></clipPath>}>
			{(f, cam) => (
				<g>
					<rect x={-3000} y={-2000} width={ROOMS.length * l.W + 6000} height={l.H + 4000} fill={P.navy} />
					{ROOMS.map((Rm, i) =>
						Math.abs(cam.x - (i * l.W + l.W / 2)) < l.W / 2 / cam.z + l.W * 0.6 ? (
							<g key={i} transform={`translate(${i * l.W} 0)`}>
								<g clipPath={`url(#cd4c${v ? 'v' : 'h'})`}>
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

export const Cd4: React.FC = () => (
	<WithCard cardFrames={CARD} card={<CdCard num={4} name="Cyberpunk: upadek" year="2020" />}>
		<Scene />
	</WithCard>
);
export const Cd4S: React.FC = () => (
	<ShortWithCta sceneFrames={C4S_SCENE}>
		<CutShort keep={KEEP}>
			<Scene v />
		</CutShort>
	</ShortWithCta>
);
