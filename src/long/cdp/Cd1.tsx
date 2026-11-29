// Rozdział 1: piraci i Baldur's Gate (1994–1999). Film 16:9 z planszą + short 9:16 (bez zdań 17–18).
import React from 'react';
import {LINES} from './cd1.gen';
import {
	Stage, WithCard, makeT, endOf, ip, pk, live, swing, EIO, EOUT, EIN, type CK, type Hit,
	P, G, Adult, FText, clamp01, prog, Room, LAY, kk, FloorDeco, type Lay, Calendar, YearFlip,
	Sign, Plaque, Receipt, Desk, Crt, Book, Box, Scale, Tag, Stamp, Banknote, FlatBurst, Coin,
	CARD, CutShort, keepFrom, keepLen, ShortWithCta, CdCard, Disc, GameBox, Stall, Mic, MapSheet, PirateFlag, num,
} from './cdkit';

const T = makeT(LINES);
const END = endOf(LINES) + 30;
export const C1_FRAMES = CARD + END;
const KEEP = keepFrom(LINES, [17, 18], null, END);
export const C1S_SCENE = keepLen(KEEP);

const MARCIN = {suit: '#4F6A7A', hair: '#3B2A20', shirt: '#E4DBCB', hairStyle: 'short' as const};
const MICHAL = {suit: '#7A5A3E', hair: '#6B4A2E', shirt: '#E4DBCB', hairStyle: 'side' as const, glasses: true};
const BUY = [
	{suit: '#5C6B7A', hair: '#2B2420', hairStyle: 'short' as const},
	{suit: '#8C5A4A', hair: '#A07850', hairStyle: 'long' as const},
	{suit: '#6E7D61', hair: '#3B2A20', hairStyle: 'side' as const},
];

const K = {
	l1: T(1), y94: T(1, '1994'), l2: T(2), dni: T(2, '2 dni'), premiera: T(2, 'premierze'),
	l3: T(3), dwoch: T(3, 'Dwóch'), marcin: T(3, 'Marcin'), michal: T(3, 'Michał'), l4: T(4), handl: T(4, 'handlowali'),
	l5: T(5), maj: T(5, '1994'), firme: T(5, 'firmę'), orig: T(5, 'oryginały'),
	l6: T(6), d2000: T(6, '2000 dolarów'), pokoj: T(6, 'pokój'), l7: T(7), nazwa: T(7, 'CD'),
	l8: T(8), kopia: T(8, 'kopia'), l9: T(9), wiecej: T(9, 'więcej'), pirat: T(9, 'pirat'),
	l10: T(10), y97: T(10, '1997'), londyn: T(10, 'Londynie'), bg: T(10, "Baldur's"),
	l11: T(11), polsku: T(11, 'polsku'), glosami: T(11, 'głosami'),
	l12: T(12), gwiazdy: T(12, 'gwiazdy'), piotr: T(12, 'Piotra'), wiktor: T(12, 'Wiktora'), krzysztof: T(12, 'Krzysztofa'), marian: T(12, 'Mariana'),
	l13: T(13), d3000: T(13, '3000'), l14: T(14), pudelku: T(14, 'pudełku'), mapa: T(14, 'mapą'), podr: T(14, 'podręcznikiem'),
	l15: T(15), d18: T(15, '18 000'), l16: T(16), d100: T(16, '100 000'),
	l17: T(17), d1990: T(17, '19,90 zł'), l18: T(18), piracka: T(18, 'piracka'),
	l19: T(19), cene: T(19, 'cenę'), l20: T(20), skop: T(20, 'skopiować'), pudelko: T(20, 'pudełko'), jezyku: T(20, 'języku'),
	l21: T(21), dwa: T(21, 'dwa'),
	end: END,
};

const keysFor = (v: boolean): CK[] => [
	kk(v, 0, 0, [0, -40, 1.06], [0, -60, 1.06]),
	kk(v, K.l1 - 10, 0, [0, -20, 1.0], [0, -40, 1.0]),
	kk(v, K.l2 + 10, 0, [300, -60, 1.12], [120, -80, 1.1]),
	kk(v, K.l3 - 12, 0, [200, -40, 1.04], [60, -40, 1.04]),
	kk(v, K.l3 + 14, 1, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.handl + 10, 1, [0, -100, 1.14], [0, -140, 1.12]),
	kk(v, K.l5 - 12, 1, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l5 + 14, 2, [0, -20, 1.0], [0, -40, 1.0]),
	kk(v, K.d2000 + 6, 2, [-160, -80, 1.12], [0, -120, 1.1]),
	kk(v, K.l7 + 4, 2, [120, -60, 1.1], [0, -100, 1.08]),
	kk(v, K.l8 - 12, 2, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l8 + 14, 3, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.wiecej + 10, 3, [-200, -60, 1.12], [0, -80, 1.1]),
	kk(v, K.l10 - 12, 3, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l10 + 14, 4, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.bg + 6, 4, [-240, -80, 1.14], [0, -120, 1.12]),
	kk(v, K.gwiazdy + 4, 4, [200, -40, 1.06], [0, -60, 1.04]),
	kk(v, K.l13 - 12, 4, [100, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l13 + 14, 5, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.d18 + 10, 5, [200, -80, 1.1], [0, -120, 1.08]),
	kk(v, K.l17 - 12, 5, [100, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l17 + 14, 6, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.l19 - 12, 6, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l19 + 14, 7, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.jezyku + 10, 7, [0, -100, 1.12], [0, -120, 1.1]),
	kk(v, K.l21 + 6, 7, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.end, 7, [0, -40, 1.08], [0, -60, 1.06]),
];
const DIPS: [number, number, number][] = [K.l3, K.l5, K.l8, K.l10, K.l13, K.l17, K.l19].map((b) => [b - 12, b + 14, 0.1]);
const s = (fr: number) => fr / 30;
const HITS: Hit[] = [
	{t: s(K.y94), kind: 'punch', amp: 0.5},
	{t: s(K.dni), kind: 'punch', amp: 0.5},
	{t: s(K.d2000), kind: 'punch', amp: 0.4},
	{t: s(K.pirat), kind: 'punch', amp: 0.5},
	{t: s(K.bg), kind: 'punch', amp: 0.4},
	{t: s(K.d18), kind: 'both', amp: 0.7},
	{t: s(K.d100), kind: 'punch', amp: 0.6},
	{t: s(K.jezyku), kind: 'punch', amp: 0.5},
];
type R = React.FC<{f: number; l: Lay}>;

// 0: sklep z oryginałem (pusto) kontra stragan z pirackimi płytami; ustawa 1994; kopia 2 dni po premierze
const R0: R = ({f, l}) => {
	const {v, W, FL} = l;
	const shopX = v ? 260 : 380;
	const stallX = v ? 720 : 1280;
	const book = ip(f, K.l1 + 4, K.l1 + 20, -600, 0, EIN);
	const cal = prog(f, K.l2 - 4, 12);
	const flip = ip(f, K.premiera - 6, K.premiera + 10, 0, 1);
	const pile = (k: number) => pk(f, K.dni + k * 3);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E6DCCB" />
			<FloorDeco l={l} />
			{/* sklep: pudełko z oryginałem, nikt nie podchodzi */}
			<G x={shopX} y={FL} s={v ? 0.68 : 1}>
				<rect x={-170} y={-420} width={340} height={420} fill={P.white} stroke={P.navy} strokeWidth={6} opacity={0.6} />
				<FText text="sklep" x={0} y={-440} size={52} fill={P.slate} />
				<G x={0} y={-80} s={pk(f, 4)}>
					<GameBox w={150} title="oryginał" color={P.blue} />
				</G>
				<path d="M -160 -410 L -100 -410 M -160 -410 L -160 -350 M -160 -410 L -110 -360" stroke={P.slate} strokeWidth={3} opacity={0.6} />
			</G>
			{/* stragan z kopiami i kupującymi */}
			<G x={stallX} y={FL} s={v ? 0.72 : 1}>
				<Stall w={600}>
					{Array.from({length: 10}).map((_, k) => {
						const p = k < 4 ? pk(f, 8 + k * 4) : pile(k - 4);
						if (p <= 0) return null;
						return (
							<G key={k} x={-230 + (k % 5) * 115} y={-30 - Math.floor(k / 5) * 40} s={p * 0.55}>
								<Disc r={90} pirate text={['GRA', 'HIT', 'NOWOŚĆ', 'GRA 2', 'TOP'][k % 5]} />
							</G>
						);
					})}
				</Stall>
				{BUY.map((b, k) => (
					<G key={k} x={-200 + k * 200} y={60} s={0.62}>
						<Adult look={b} seed={k + 3} armR={k === 1 ? 40 : 10} talk={k === 0 && f % 60 < 30} />
					</G>
				))}
			</G>
			<G x={v ? 540 : 840} y={(v ? 560 : 460) + book} s={v ? 1 : 1.1} r={-6}>
				{f >= K.l1 && <Book w={130} color={P.red} title="ustawa" />}
			</G>
			{f >= K.y94 - 4 && (
				<G x={v ? 540 : 840} y={v ? 350 : 170} s={pk(f, K.y94 - 4) * (v ? 0.9 : 1)}>
					<Sign text="prawo autorskie: 1994" w={v ? 560 : 600} fill={P.goldLight} />
				</G>
			)}
			{cal > 0 && (
				<G x={v ? 840 : 1720} y={v ? 470 : 190} s={cal * (v ? 0.75 : 0.9)}>
					<YearFlip from="premiera" to="+2 dni" flip={flip} w={200} />
				</G>
			)}
			{f >= K.dni && <FlatBurst x={stallX} y={FL - (v ? 150 : 210)} at={K.dni} r={v ? 90 : 130} />}
		</g>
	);
};

// 1: dwóch dwudziestolatków za straganem
const R1: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E2D6C2" />
			<FloorDeco l={l} />
			<G x={cx} y={FL} s={v ? 0.82 : 1}>
				<G x={-120} y={-40} s={pk(f, K.marcin - 4) * 0.72}>
					<Adult look={MARCIN} seed={1} armR={f >= K.handl ? 60 : 12} talk={f >= K.l4 && f < K.l5 && f % 40 < 20} mood="smile" />
				</G>
				<G x={140} y={-40} s={pk(f, K.michal - 4) * 0.72}>
					<Adult look={MICHAL} seed={2} armL={f >= K.handl ? 50 : 10} mood="smile" />
				</G>
				<Stall w={760} tarp="#4F6A7A">
					{Array.from({length: 6}).map((_, k) => (
						<G key={k} x={-300 + k * 120} y={-30} s={0.5}>
							<Disc r={90} spin={f >= K.handl ? (f - K.handl) * (k % 2 ? 4 : -4) : 0} pirate={k % 2 === 0} text="GRA" labelColor={P.gold} />
						</G>
					))}
				</Stall>
			</G>
			{f >= K.dwoch - 4 && (
				<G x={cx} y={v ? 300 : 130} s={pk(f, K.dwoch - 4)}>
					<FText text="po 20 lat" x={0} y={0} size={v ? 80 : 76} fill={P.navy} />
				</G>
			)}
			{[K.marcin, K.michal].map((a, k) =>
				f >= a ? (
					<G key={k} x={cx + (k ? 1 : -1) * (v ? 200 : 420)} y={v ? 420 : 300} s={pk(f, a) * (v ? 0.62 : 1)}>
						<Sign text={k ? 'Michał Kiciński' : 'Marcin Iwiński'} w={360} fill={P.white} />
					</G>
				) : null,
			)}
			{f >= K.handl && <FText text="giełda komputerowa" x={cx} y={v ? 1060 : 760} size={v ? 52 : 48} fill={P.slate} opacity={prog(f, K.handl, 10)} />}
		</g>
	);
};

// 2: maj 1994 — mały pokój, biurko, 2000 $, szyld CD Projekt
const R2: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	const tag = pk(f, K.d2000 - 4);
	const sign = pk(f, K.nazwa - 4);
	const walls = prog(f, K.pokoj - 6, 14);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E8DCC6" />
			<FloorDeco l={l} />
			<G x={v ? 260 : 300} y={v ? 360 : 210} s={pk(f, K.l5 - 2) * (v ? 0.75 : 0.9)}>
				<Calendar text="1994" top="maj" w={210} />
			</G>
			{walls > 0 && (
				<rect x={cx - (v ? 380 : 470)} y={FL - (v ? 640 : 560) * walls} width={v ? 760 : 940} height={(v ? 640 : 560) * walls} fill="none" stroke={P.slate} strokeWidth={8} strokeDasharray="22 14" />
			)}
			<G x={cx} y={FL} s={v ? 0.95 : 1.05}>
				<Desk w={440} lamp={prog(f, K.l5, 20)}>
					<G x={-90} y={0} s={0.9}>
						<Crt screen={<FText text="CD" x={0} y={-80} size={56} fill={P.gold} opacity={prog(f, K.nazwa, 8)} />} />
					</G>
					<G x={110} y={-4} s={0.4}>
						<Box w={200} open={prog(f, K.orig - 4, 10)} label="oryginały" />
					</G>
				</Desk>
				<G x={-300} y={0} s={0.72}>
					<Adult look={MARCIN} seed={1} mood="smile" armR={f >= K.l7 ? 120 : 10} />
				</G>
				<G x={300} y={0} s={0.72}>
					<Adult look={MICHAL} seed={2} mood={f >= K.l7 ? 'laugh' : 'neutral'} />
				</G>
			</G>
			{tag > 0 && (
				<G x={v ? 790 : 1480} y={v ? 300 : 150} s={tag * (v ? 0.9 : 1)}>
					<Tag text="2000 $" w={260} swing={Math.sin((f - K.d2000) / 5) * 10 * Math.exp(-(f - K.d2000) / 40)} />
				</G>
			)}
			{sign > 0 && (
				<G x={cx} y={v ? 560 : 140} s={sign * (v ? 1.0 : 1.2)}>
					<Sign text="CD Projekt" w={420} fill={P.gold} />
				</G>
			)}
		</g>
	);
};

// 3: oryginał kontra kopia — dać więcej niż pirat
const R3: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	const more = prog(f, K.wiecej - 4, 16);
	const lx = v ? 300 : 620;
	const rx = v ? 780 : 1300;
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E4DACB" />
			<FloorDeco l={l} />
			<G x={lx} y={FL - 40} s={(v ? 0.9 : 1.3) * (1 + 0.3 * more)}>
				<GameBox w={200} title="oryginał" color={P.blue} />
			</G>
			<G x={rx} y={FL - (v ? 200 : 240)} s={(v ? 0.8 : 1.3) * (1 - 0.3 * more)}>
				<Disc r={140} pirate text="kopia" spin={Math.sin(f / 10) * 8} />
			</G>
			<G x={rx + (v ? 0 : 60)} y={v ? 420 : 220} s={pk(f, K.kopia - 4)}>
				<Tag text="taniej" w={220} color={P.goldLight} />
			</G>
			<G x={cx} y={v ? 320 : 130} s={pk(f, K.l8 + 2)} o={1 - more}>
				<FText text="jak to sprzedać?" x={0} y={0} size={v ? 80 : 84} fill={P.navy} />
			</G>
			{more > 0 &&
				['+ pudełko', '+ po polsku', '+ dodatki'].map((t, k) => (
					<G key={k} x={lx + (v ? 0 : 300)} y={(v ? 420 : 300) + k * (v ? 70 : 90)} s={pk(f, K.wiecej + k * 6) * (v ? 0.85 : 1)}>
						<FText text={t} x={0} y={0} size={v ? 56 : 60} fill={P.green} anchor={v ? 'middle' : 'start'} />
					</G>
				))}
			{f >= K.pirat - 2 && (
				<G x={cx} y={v ? 320 : 130} s={pk(f, K.pirat - 2) * (v ? 0.85 : 1)}>
					<Sign text="dać więcej niż pirat" w={v ? 620 : 680} fill={P.gold} />
				</G>
			)}
		</g>
	);
};

// 4: targi w Londynie 1997, Baldur's Gate, polskie głosy, gwiazdy
const STARS = [
	['Piotra', 'P. Fronczewski'],
	['Wiktora', 'W. Zborowski'],
	['Krzysztofa', 'K. Kowalewski'],
	['Mariana', 'M. Opania'],
] as const;
const R4: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	const box = pk(f, T(10, 'zobaczyli') - 4);
	const fair = prog(f, K.l10 - 4, 16) * (1 - prog(f, K.l11 - 4, 10));
	const pl = prog(f, K.polsku - 4, 10);
	const studio = prog(f, K.l12 - 6, 12);
	const bx = v ? 540 : 620;
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#DCD3C4" />
			<FloorDeco l={l} />
			{fair > 0 &&
				[0, 1, 2].map((k) => (
					<G key={k} x={(v ? [250, 540, 830] : [380, 960, 1540])[k]} y={FL - (v ? 120 : 140)} s={(v ? 0.36 : 0.5) * fair} o={0.5 * fair}>
						<Stall w={600} tarp={[P.slate, P.red, P.green][k]} />
					</G>
				))}
			<G x={cx} y={v ? 350 : 110} s={pk(f, K.y97 - 4) * (v ? 0.85 : 1)}>
				<Sign text="targi, Londyn 1997" w={v ? 560 : 560} fill={P.white} />
			</G>
			{box > 0 && <ellipse cx={bx} cy={FL} rx={260} ry={40} fill={P.goldLight} opacity={0.6} />}
			<G x={bx} y={FL} s={box * (v ? 1.2 : 1.3)} r={swing(f, K.bg - 4, 4)}>
				<GameBox w={220} title="Baldur's" title2="Gate" color="#6E4A3A" accent={P.gold} />
			</G>
			{pl > 0 && (
				<g opacity={pl}>
					{['PL', 'napisy', 'głosy'].map((t, k) => (
						<G key={k} x={bx + (v ? [-270, 0, 270][k] : 330)} y={(v ? 440 : 280) + (v ? 0 : k * 120)} s={pk(f, (k === 2 ? K.glosami : K.polsku) - 2 + k * 3) * (v ? 0.75 : 1)}>
							<rect x={-130} y={-50} width={260} height={90} rx={40} fill={k === 2 ? P.red : P.white} stroke={P.navy} strokeWidth={6} />
							<FText text={t} x={0} y={14} size={50} fill={k === 2 ? P.white : P.navy} />
						</G>
					))}
				</g>
			)}
			{studio > 0 && (
				<g>
					<G x={v ? 850 : 1180} y={FL} s={studio * (v ? 0.7 : 1)}>
						<Mic h={300} />
					</G>
					{STARS.map(([w, n], k) => {
						const a = T(12, w);
						if (f < a - 4) return null;
						const x = v ? 300 + (k % 2) * 420 : 1480;
						const y = v ? 560 + Math.floor(k / 2) * 90 : 230 + k * 140;
						return (
							<G key={k} x={x} y={y} s={pk(f, a - 4) * (v ? 0.62 : 1)}>
								<path d="M 0 -46 L 13 -14 L 46 -14 L 20 6 L 30 40 L 0 20 L -30 40 L -20 6 L -46 -14 L -13 -14 Z" fill={P.gold} stroke={P.navy} strokeWidth={5} transform="translate(-170 0) scale(0.8)" />
								<FText text={n} x={-120} y={16} size={50} fill={P.navy} anchor="start" />
							</G>
						);
					})}
				</g>
			)}
		</g>
	);
};

// 5: umowa na 3000, wielkie pudełko z mapą i podręcznikiem, 18 000 pierwszego dnia, potem 100 000
const R5: R = ({f, l}) => {
	const {v, W, FL} = l;
	const open = prog(f, K.pudelku - 4, 16);
	const bx = v ? 280 : 420;
	const chX = v ? 470 : 900;
	const chW = v ? 430 : 820;
	const chH = v ? 480 : 560;
	// skala: najpierw do 20 000, potem do 110 000
	const scaleMax = 20000 + 90000 * ip(f, K.d100 - 6, K.d100 + 20, 0, 1, EIO);
	const v18 = 18000 * ip(f, K.d18 - 6, K.d18 + 14, 0, 1, EOUT);
	const v100 = 100000 * ip(f, K.d100 - 4, K.d100 + 26, 0, 1, EOUT);
	const hOf = (x: number) => (x / scaleMax) * chH;
	const chartOn = prog(f, K.l15 - 8, 10);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E6DCCB" />
			<FloorDeco l={l} />
			<G x={v ? 540 : 960} y={v ? 360 : 140} s={pk(f, K.l13 + 4) * (v ? 0.85 : 1)} o={1 - chartOn}>
				<Sign text="umowa: min. 3000 egz." w={v ? 640 : 640} fill={P.white} />
			</G>
			<G x={bx} y={FL} s={(v ? 0.9 : 1.15) * pk(f, K.l13 + 10)}>
				<GameBox w={220} title="Baldur's" title2="Gate" color="#6E4A3A" open={open}>
					<G x={-30} y={-120 * open} s={0.55}>
						<MapSheet w={260} />
					</G>
					<G x={60} y={-40 * open + 60} s={0.6}>
						<Book w={130} color={P.slate} title="podręcznik" />
					</G>
				</GameBox>
			</G>
			{f >= K.mapa && (
				<G x={v ? 540 : bx} y={v ? 470 : 230} s={pk(f, K.mapa) * 0.9}>
					<FText text="mapa + podręcznik" x={0} y={0} size={50} fill={P.slate} />
				</G>
			)}
			{chartOn > 0 && (
				<g opacity={chartOn}>
					<line x1={chX - 40} y1={FL} x2={chX + chW} y2={FL} stroke={P.navy} strokeWidth={6} />
					{/* próg z umowy */}
					<line x1={chX - 40} y1={FL - hOf(3000)} x2={chX + chW} y2={FL - hOf(3000)} stroke={P.red} strokeWidth={5} strokeDasharray="18 12" />
					<FText text="3000" x={chX + chW} y={FL - hOf(3000) - 14} size={40} fill={P.red} anchor="end" />
					<rect x={chX + 40} y={FL - hOf(v18)} width={v ? 150 : 200} height={hOf(v18)} fill={P.gold} stroke={P.navy} strokeWidth={6} />
					<FText text={num(v18)} x={chX + 40 + (v ? 75 : 100)} y={FL - hOf(v18) - 20} size={v ? 54 : 60} fill={P.navy} />
					<FText text="1. dzień" x={chX + 40 + (v ? 75 : 100)} y={FL + 50} size={40} fill={P.slate} />
					{v100 > 1500 && (
						<g>
							<rect x={chX + (v ? 230 : 400)} y={FL - hOf(v100)} width={v ? 150 : 200} height={hOf(v100)} fill={P.green} stroke={P.navy} strokeWidth={6} />
							<FText text={`ponad ${num(v100)}`} x={chX + (v ? 305 : 500)} y={FL - hOf(v100) - 20} size={v ? 48 : 56} fill={P.navy} />
							<FText text="później" x={chX + (v ? 305 : 500)} y={FL + 50} size={40} fill={P.slate} />
						</g>
					)}
				</g>
			)}
			{f >= K.d18 && <FlatBurst x={chX + 40 + (v ? 75 : 100)} y={FL - hOf(18000) - 60} at={K.d18 + 10} r={80} />}
		</g>
	);
};

// 6 [tylko film]: tanie serie po 19,90 zł — tyle co piracka płyta
const R6: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	const bal = prog(f, K.piracka - 6, 12);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E2D6C2" />
			<FloorDeco l={l} />
			<G x={cx} y={FL} s={v ? 0.95 : 1.1}>
				<Scale
					w={560}
					tilt={Math.sin(f / 8) * 0.15 * (1 - bal)}
					left={
						<G y={-10} s={0.38}>
							<GameBox w={220} title="seria" title2="klasyka" color={P.green} />
						</G>
					}
					right={
						<G y={-40} s={0.32}>
							<Disc r={120} pirate text="kopia" />
						</G>
					}
				/>
			</G>
			<G x={cx - (v ? 200 : 300)} y={v ? 400 : 200} s={pk(f, K.d1990 - 4) * (v ? 0.9 : 1.3)}>
				<Tag text="19,90 zł" w={260} />
			</G>
			{bal > 0 && (
				<G x={cx + (v ? 200 : 300)} y={v ? 400 : 200} s={pk(f, K.piracka - 6) * (v ? 0.9 : 1.3)}>
					<Tag text="ok. 20 zł" w={260} color={P.goldLight} />
				</G>
			)}
			<FText text="tanie serie starszych gier" x={cx} y={v ? 300 : 110} size={v ? 50 : 60} fill={P.navy} opacity={prog(f, K.l17, 10)} />
		</g>
	);
};

// 7: piraci mieli cenę — CD Projekt miał wartość; lekcja wróci dwa razy
const R7: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	const tilt = -0.9 * prog(f, K.pudelko - 4, 16);
	const lesson = prog(f, K.l21 - 4, 12);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E6DCCB" />
			<FloorDeco l={l} />
			<G x={cx} y={FL} s={v ? 1.0 : 1.15}>
				<Scale
					w={600}
					tilt={tilt}
					left={
						<G y={-10} s={0.42}>
							<GameBox w={220} title="pudełko" title2="po polsku" color="#6E4A3A" />
						</G>
					}
					right={
						<G y={-40} s={0.32} o={pk(f, K.cene - 4)}>
							<Disc r={120} pirate text="cena" />
						</G>
					}
				/>
			</G>
			<G x={v ? 850 : 1540} y={v ? 600 : 440} s={pk(f, K.l19 - 2) * (v ? 0.5 : 0.6)}>
				<PirateFlag f={f} w={220} />
			</G>
			{f >= K.skop - 4 && (
				<G x={v ? 540 : 420} y={v ? 320 : 170} s={pk(f, K.skop - 4) * (v ? 0.8 : 1)}>
					<Stamp lines={['nie do skopiowania']} w={500} color={P.green} />
				</G>
			)}
			{lesson > 0 && (
				<G x={v ? 540 : 1560} y={v ? 470 : 640} o={lesson}>
					{[0, 1, 2].map((k) => (
						<circle key={k} cx={(k - 1) * 90} cy={0} r={26} fill={k === 0 ? P.gold : P.white} stroke={P.navy} strokeWidth={6} opacity={k === 0 ? 1 : prog(f, K.dwa + k * 6, 8)} />
					))}
					<FText text="lekcja 1 z 3" x={0} y={-50} size={44} fill={P.navy} />
				</G>
			)}
		</g>
	);
};

const ROOMS = [R0, R1, R2, R3, R4, R5, R6, R7];
const KEYS_H = keysFor(false);
const KEYS_V = keysFor(true);

const Scene: React.FC<{v?: boolean}> = ({v = false}) => {
	const l = LAY(v);
	return (
		<Stage v={v} lines={LINES} vo="cd1_vo.wav" keys={v ? KEYS_V : KEYS_H} dips={DIPS} hits={HITS} defs={<clipPath id={`cd1c${v ? 'v' : 'h'}`}><rect x={0} y={0} width={l.W} height={l.H} /></clipPath>}>
			{(f, cam) => (
				<g>
					<rect x={-3000} y={-2000} width={ROOMS.length * l.W + 6000} height={l.H + 4000} fill={P.navy} />
					{ROOMS.map((Rm, i) =>
						Math.abs(cam.x - (i * l.W + l.W / 2)) < l.W / 2 / cam.z + l.W * 0.6 ? (
							<g key={i} transform={`translate(${i * l.W} 0)`}>
								<g clipPath={`url(#cd1c${v ? 'v' : 'h'})`}>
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

export const Cd1: React.FC = () => (
	<WithCard cardFrames={CARD} card={<CdCard num={1} name="Piraci i Baldur's Gate" year="1994" />}>
		<Scene />
	</WithCard>
);
export const Cd1S: React.FC = () => (
	<ShortWithCta sceneFrames={C1S_SCENE}>
		<CutShort keep={KEEP}>
			<Scene v />
		</CutShort>
	</ShortWithCta>
);
