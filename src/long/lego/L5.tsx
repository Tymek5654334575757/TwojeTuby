// Rozdział 5: za dużo pomysłów (1998–2003). Film 16:9 + short 9:16.
import React from 'react';
import {LINES} from './lg5.gen';
import {makeT, endOf, ip, pk, live, swing, EIO, P, G, Adult, FText, prog, Room, FloorDeco, kk, YearFlip, Sign, Tag, Stamp, StockChart, Gamepad, Tv, FlatBurst, keepFrom, NkScene, Chapter, type NR, type CK, type Hit} from './lkit';
import {LgCard, LCARD, ShortOf, Brick2, Stack, Mold, KJELD, BRICKS, LRED, LYEL, LBLUE, LGRN} from './lkit';

const T = makeT(LINES);
const END = endOf(LINES) + 30;
export const L5_FRAMES = LCARD + END;
const KEEP = keepFrom(LINES, [9, 10, 11, 12, 13], null, END);
export const L5S_SCENE = KEEP.reduce((s, [a, b]) => s + b - a, 0);

const Shirt: React.FC<{w?: number; color?: string}> = ({w = 160, color = LBLUE}) => (
	<path transform={`scale(${w / 160})`} d="M -40 -70 L -80 -50 L -70 -10 L -50 -20 L -50 60 L 50 60 L 50 -20 L 70 -10 L 80 -50 L 40 -70 Q 0 -40 -40 -70 Z" fill={color} stroke={P.navy} strokeWidth={6} strokeLinejoin="round" />
);
const Watch: React.FC<{r?: number}> = ({r = 50}) => (
	<g>
		<rect x={-r * 0.5} y={-r * 1.9} width={r} height={r * 3.8} rx={r * 0.3} fill={P.slate} stroke={P.navy} strokeWidth={5} />
		<circle r={r} fill={P.white} stroke={P.navy} strokeWidth={6} />
		<line x1={0} y1={0} x2={0} y2={-r * 0.6} stroke={P.navy} strokeWidth={5} />
		<line x1={0} y1={0} x2={r * 0.45} y2={0} stroke={P.navy} strokeWidth={5} />
	</g>
);

// 0: lata 90., gry wideo, pierwsza strata 1998
const R0: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const games = T(1, 'gry');
	const past = T(1, 'przeszłość');
	const loss = T(2, 'stratę');
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#DDE3EA" />
			<FloorDeco l={l} />
			<FText text="lata 90." x={W / 2} y={v ? 470 : 160} size={80} fill={P.slate} opacity={live(f, 2, T(2) - 4, 8)} />
			{f < T(2) - 2 && (
				<g>
					{f >= games - 6 && (
						<G x={v ? 680 : 1240} y={FL} s={pk(f, games - 6) * (v ? 0.7 : 1)}>
							<Tv w={460}>
								<rect x={-60 + 40 * Math.sin(f / 8)} y={-30} width={60} height={60} fill={LYEL} />
								<rect x={80} y={-50 + 30 * Math.sin(f / 5)} width={30} height={90} fill={LRED} />
							</Tv>
							<G x={0} y={60} s={0.7}>
								<Gamepad />
							</G>
						</G>
					)}
					<G x={v ? 300 : 560} y={FL} s={(v ? 0.8 : 1) * (1 - 0.3 * prog(f, past - 4, 14))} o={1 - 0.5 * prog(f, past - 4, 14)}>
						<Stack n={3} w={200} />
					</G>
					{f >= past - 4 && <FText text="klocki = przeszłość?" x={v ? 300 : 560} y={v ? 600 : 320} size={v ? 46 : 58} fill={LRED} opacity={prog(f, past - 4, 8)} />}
				</g>
			)}
			{f >= T(2) - 6 && (
				<g>
					<G x={v ? 300 : 360} y={v ? 470 : 160} s={pk(f, T(2) - 6) * (v ? 0.8 : 1)}>
						<YearFlip to="1998" w={200} />
					</G>
					<G x={v ? 150 : 400} y={v ? 980 : FL - 60}>
						<StockChart w={v ? 780 : 1120} h={v ? 380 : 420} pts={[0.75, 0.8, 0.82, 0.8, 0.6, 0.35]} p={prog(f, T(2) + 4, 30)} color={P.red} />
					</G>
					{f >= loss - 4 && (
						<G x={v ? 700 : 1500} y={v ? 470 : 200} s={pk(f, loss - 4) * (v ? 0.8 : 1)}>
							<Stamp lines={['pierwsza strata']} w={420} />
						</G>
					)}
				</g>
			)}
		</g>
	);
};

// 1: nowe pomysły — gry, ubrania, zegarki, telewizja, parki; wolna ręka
const R1: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const it = [T(4, 'Gry'), T(4, 'ubrania'), T(4, 'zegarki'), T(4, 'programy'), T(4, 'parki')];
	const free = T(5, 'wolną');
	const pos = (k: number): [number, number] => {
		const a = -Math.PI / 2 + ((k - 2) * Math.PI) / 4.4;
		const r = v ? 330 : 470;
		return [W / 2 + Math.cos(a) * r * (v ? 1 : 1.25), (v ? 860 : 560) + Math.sin(a) * r * 0.85];
	};
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E4DACB" />
			<FloorDeco l={l} />
			<G x={W / 2} y={FL} s={v ? 0.75 : 0.95}>
				<Adult look={KJELD} talk={f >= T(3) && f < T(5)} mood="smile" armR={60} armL={60} />
			</G>
			<FText text="nowe pomysły" x={W / 2} y={v ? 470 : 140} size={v ? 64 : 80} fill={P.navy} opacity={prog(f, T(3) - 2, 8)} />
			{it.map((a, k) => {
				const [x, y] = pos(k);
				if (f < a - 6) return null;
				return (
					<G key={k} x={x} y={y} s={pk(f, a - 6) * (v ? 0.55 : 0.75)} r={swing(f, a, 6)}>
						{k === 0 && <Gamepad w={240} />}
						{k === 1 && <Shirt w={180} />}
						{k === 2 && <Watch r={60} />}
						{k === 3 && (
							<G y={110} s={0.9}>
								<Tv w={400} />
							</G>
						)}
						{k === 4 && <Sign text="park" w={240} fill={LGRN} />}
					</G>
				);
			})}
			{f >= free - 4 && (
				<G x={W / 2} y={v ? 600 : 300} s={pk(f, free - 4) * (v ? 0.8 : 1)}>
					<Tag text="projektanci: wolna ręka" w={480} color={P.gold} />
				</G>
			)}
		</g>
	);
};

// 2: specjalne elementy, kilkanaście tysięcy części, drogie formy
const R2: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const many = T(7, 'kilkunastu');
	const grow = prog(f, T(6) - 4, 80);
	const n = Math.floor(grow * (v ? 96 : 160));
	const cols = v ? 12 : 20;
	const molds = T(8, 'formy');
	const cost = T(8, 'droga');
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E2DACB" />
			<FloorDeco l={l} />
			{f < molds - 6 && (
				<g>
					{Array.from({length: n}, (_, k) => {
						const x = (v ? 120 : 260) + (k % cols) * (v ? 70 : 70);
						const y = (v ? 560 : 260) + Math.floor(k / cols) * (v ? 56 : 56);
						const sh = (k * 7) % 5;
						return (
							<rect key={k} x={x} y={y} width={sh === 0 ? 50 : sh === 1 ? 30 : 40} height={sh === 2 ? 40 : 24} rx={sh === 3 ? 20 : 4} fill={BRICKS[(k * 3) % 4]} stroke={P.navy} strokeWidth={3} />
						);
					})}
					<FText text="specjalne elementy" x={W / 2} y={v ? 470 : 170} size={v ? 60 : 72} fill={P.navy} opacity={prog(f, T(6) - 2, 8)} />
					{f >= many - 6 && (
						<G x={W / 2} y={v ? 980 : FL - 20} s={pk(f, many - 6) * (v ? 0.8 : 1)}>
							<Tag text="kilkanaście tysięcy części" w={540} color={P.red} />
						</G>
					)}
				</g>
			)}
			{f >= molds - 6 && (
				<g>
					{Array.from({length: v ? 6 : 10}, (_, k) => (
						<G key={k} x={(v ? 200 : 300) + (k % (v ? 3 : 5)) * (v ? 340 : 330)} y={(v ? 700 : 380) + Math.floor(k / (v ? 3 : 5)) * 190} s={pk(f, molds - 6 + k * 2) * (v ? 0.9 : 1)}>
							<Mold w={150} />
						</G>
					))}
					<FText text="każda część = własna forma" x={W / 2} y={v ? 470 : 170} size={v ? 54 : 70} fill={P.navy} />
					{f >= cost - 4 && (
						<G x={W / 2} y={v ? 980 : FL - 20} s={pk(f, cost - 4) * (v ? 0.8 : 1)}>
							<Tag text="forma = duży koszt" w={420} color={P.red} />
						</G>
					)}
				</g>
			)}
		</g>
	);
};

// 3 [tylko film]: Gwiezdne Wojny 1999, strata 2000, nikt nie wie, co zarabia
const R3: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const sw = T(9, 'Gwiezdne');
	const hit = T(10, 'strzał');
	const y2k = T(11, '2000');
	const q = T(13, 'zarabiają');
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#DDE3EA" />
			<FloorDeco l={l} />
			{f < y2k - 6 && (
				<g>
					<G x={v ? 300 : 360} y={v ? 470 : 160} s={pk(f, T(9) - 4) * (v ? 0.8 : 1)}>
						<YearFlip to="1999" w={200} />
					</G>
					{f >= sw - 6 && (
						<G x={W / 2} y={v ? 700 : 420} s={pk(f, sw - 6) * (v ? 0.8 : 1)}>
							<rect x={-360} y={-110} width={720} height={220} rx={16} fill={P.navy} stroke={P.gold} strokeWidth={6} />
							<FText text="umowa licencyjna:" x={0} y={-24} size={48} fill={P.bg} />
							<FText text="„Gwiezdne Wojny”" x={0} y={60} size={72} fill={P.gold} />
						</G>
					)}
					<FlatBurst x={W / 2} y={v ? 700 : 420} at={hit} r={v ? 280 : 360} color={P.gold} />
					{f >= hit - 2 && <FText text="hit" x={W / 2} y={v ? 940 : 690} size={80} fill={LGRN} opacity={prog(f, hit - 2, 8)} />}
				</g>
			)}
			{f >= y2k - 6 && (
				<g>
					<G x={v ? 300 : 360} y={v ? 470 : 160} s={pk(f, y2k - 6) * (v ? 0.8 : 1)}>
						<YearFlip to="2000" w={200} />
					</G>
					<G x={v ? 700 : 960} y={v ? 470 : 170} s={pk(f, T(11, 'ponad') - 4) * (v ? 0.75 : 1)}>
						<Tag text="−800 mln koron" w={380} color={P.red} />
					</G>
					{f >= T(13) - 6 &&
						[0, 1, 2, 3].map((k) => (
							<G key={k} x={(v ? 250 : 520) + k * (v ? 190 : 290)} y={FL} s={pk(f, T(13) - 6 + k * 4) * (v ? 0.6 : 0.85)}>
								{k === 0 && <Gamepad w={220} />}
								{k === 1 && <Shirt w={160} />}
								{k === 2 && <Stack n={2} w={180} />}
								{k === 3 && <Watch r={50} />}
								<FText text="?" x={0} y={-200} size={110} fill={k === 2 ? LGRN : P.red} opacity={prog(f, q - 6 + k * 4, 8)} />
							</G>
						))}
				</g>
			)}
		</g>
	);
};

// 4: 2003 — sprzedaż −30%, strata, długi, krawędź bankructwa
const R4: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const drop = T(14, 'spada');
	const loss = T(15, 'Strata');
	const debt = T(16, 'Długi');
	const brink = T(17, 'bankructwa');
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E6D6CF" />
			<FloorDeco l={l} />
			<G x={v ? 250 : 360} y={v ? 440 : 160} s={pk(f, T(14) - 4) * (v ? 0.7 : 1)}>
				<YearFlip to="2003" w={200} />
			</G>
			<G x={v ? 150 : 300} y={v ? 980 : FL - 60}>
				<StockChart w={v ? 780 : 1300} h={v ? 380 : 440} pts={[0.85, 0.8, 0.82, 0.55]} p={prog(f, drop - 6, 20)} color={P.red} />
			</G>
			{f >= T(14, 'ok') - 4 && (
				<G x={v ? 700 : 1500} y={v ? 440 : 300} s={pk(f, T(14, 'ok') - 4) * (v ? 0.7 : 1)}>
					<Tag text="sprzedaż: ok. −30%" w={420} color={P.red} />
				</G>
			)}
			{f >= loss - 4 && (
				<G x={v ? 540 : 900} y={v ? 580 : 170} s={pk(f, loss - 4) * (v ? 0.7 : 1)}>
					<Tag text="strata: prawie 1,5 mld koron" w={560} color={P.gold} />
				</G>
			)}
			{f >= debt - 4 && (
				<G x={v ? 540 : 960} y={v ? 720 : 470} s={pk(f, debt - 4) * (v ? 0.7 : 1)}>
					<Tag text="długi: ok. 5 mld koron" w={480} color={P.slate} />
				</G>
			)}
			{f >= brink - 6 && (
				<G x={W / 2} y={v ? 620 : 380} s={pk(f, brink - 6) * (v ? 0.9 : 1.2)} r={-6}>
					<Stamp lines={['krok od bankructwa']} w={560} />
				</G>
			)}
		</g>
	);
};

const ROOMS = [R0, R1, R2, R3, R4];
const keysFor = (v: boolean): CK[] => [
	kk(v, 0, 0, [0, -40, 1.06], [0, -40, 1.2]),
	kk(v, T(3) - 12, 0, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(3) + 14, 1, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(6) - 12, 1, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(6) + 14, 2, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(9) - 12, 2, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(9) + 14, v ? 2 : 3, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(14) - 12, v ? 2 : 3, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(14) + 14, 4, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(17), 4, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, END, 4, [0, -20, 1.1], [0, -20, 1.25]),
];
const DIPS: [number, number, number][] = [T(3), T(6), T(9), T(14)].map((b) => [b - 12, b + 14, 0.1]);
const HITS: Hit[] = [T(2, 'stratę'), T(7, 'kilkunastu'), T(10, 'strzał'), T(14, 'spada'), T(17, 'bankructwa')].map((t) => ({t: t / 30, kind: 'punch', amp: 0.55}));
const KH = keysFor(false);
const KV = keysFor(true);

export const L5: React.FC = () => (
	<Chapter card={<LgCard num={5} name="Za dużo pomysłów" year="1998" />}>
		<NkScene beat id="lg5" lines={LINES} vo="lg5_vo.wav" rooms={ROOMS} keys={KH} dips={DIPS} hits={HITS} />
	</Chapter>
);
export const L5S: React.FC = () => (
	<ShortOf keep={KEEP}>
		<NkScene beat v id="lg5" lines={LINES} vo="lg5_vo.wav" rooms={ROOMS} keys={KV} dips={DIPS} hits={HITS} />
	</ShortOf>
);
export const L5V: React.FC = () => <NkScene beat v id="lg5" lines={LINES} vo="lg5_vo.wav" rooms={ROOMS} keys={KV} dips={DIPS} hits={HITS} />;
