// Rozdział 4: system (1960–1990). Tylko film 16:9 (+ podgląd pionowy).
import React from 'react';
import {LINES} from './lg4.gen';
import {makeT, endOf, ip, pk, live, EIO, P, G, Adult, Mini, FText, prog, Room, FloorDeco, kk, YearFlip, Sign, Tag, StockChart, Box, NkScene, Chapter, type NR, type CK, type Hit} from './lkit';
import {LgCard, LCARD, Brick2, Stack, Manual, OLE, GODT, KJELD, BRICKS, LRED, LYEL, LBLUE, LGRN} from './lkit';

const T = makeT(LINES);
const END = endOf(LINES) + 30;
export const L4_FRAMES = LCARD + END;

// 0: wzrost i system — wszystko pasuje do wszystkiego
const R0: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const sys = T(1, 'system');
	const sets = T(2, 'zestaw');
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E4DACB" />
			<FloorDeco l={l} />
			{f < T(1) + 10 && (
				<G x={v ? 150 : 300} y={v ? 980 : FL - 60}>
					<StockChart w={v ? 780 : 1300} h={v ? 420 : 500} pts={[0.1, 0.2, 0.3, 0.45, 0.6, 0.75, 0.9]} p={prog(f, 4, 60)} color={P.green} />
				</G>
			)}
			{f >= T(1) - 4 && (
				<G x={v ? 220 : 360} y={FL} s={pk(f, T(1) - 4) * (v ? 0.75 : 1)}>
					<Adult look={GODT} talk={f < T(2)} mood="smile" armR={f >= sys ? 70 : 8} />
				</G>
			)}
			{f >= sys - 6 && <FText text="nie zabawki, tylko system" x={v ? 620 : 1150} y={v ? 470 : 170} size={v ? 54 : 70} fill={LRED} opacity={prog(f, sys - 6, 8)} />}
			{f >= T(2) - 6 &&
				[0, 1, 2].map((k) => {
					const a = T(2) - 6 + k * 8;
					return (
						<G key={k} x={(v ? 480 : 820) + k * (v ? 190 : 330)} y={FL} s={pk(f, a) * (v ? 0.7 : 1)}>
							<Box w={170} label={`zestaw ${k + 1}`} />
						</G>
					);
				})}
			{f >= sets - 6 &&
				[0, 1].map((k) => (
					<path
						key={k}
						d={`M ${(v ? 480 : 820) + k * (v ? 190 : 330) + 40} ${FL - (v ? 150 : 210)} Q ${(v ? 575 : 985) + k * (v ? 190 : 330)} ${FL - (v ? 280 : 360)} ${(v ? 670 : 1150) + k * (v ? 190 : 330) - 40} ${FL - (v ? 150 : 210)}`}
						fill="none"
						stroke={LBLUE}
						strokeWidth={8}
						strokeDasharray="1000"
						strokeDashoffset={1000 * (1 - prog(f, sets - 6 + k * 8, 14))}
						strokeLinecap="round"
					/>
				))}
		</g>
	);
};

// 1: 1964 — instrukcje
const R1: NR = ({f, l}) => {
	const {W, FL, v} = l;
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E2DACB" />
			<FloorDeco l={l} />
			<G x={v ? 300 : 420} y={v ? 470 : 200} s={pk(f, T(3) - 4) * (v ? 0.8 : 1)}>
				<YearFlip to="1964" w={200} />
			</G>
			{[0, 1, 2].map((k) => (
				<G key={k} x={(v ? 330 : 760) + k * (v ? 220 : 340)} y={v ? 780 : 480} s={pk(f, T(3) + 8 + k * 12) * (v ? 0.7 : 1)} r={(k - 1) * 4}>
					<Manual w={240} step={k + 1} />
				</G>
			))}
			<FText text="instrukcje budowy" x={v ? W / 2 : 1100} y={v ? 1060 : FL - 45} size={60} fill={P.navy} opacity={prog(f, T(3, 'instrukcje'), 8)} />
		</g>
	);
};

// 2: Legoland 1968 — 300 000 spodziewanych, ponad 600 000 gości
const R2: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const exp = T(5, '300');
	const came = T(6, 'ponad');
	const bx = v ? [380, 700] : [760, 1160];
	const hm = v ? 420 : 460;
	const h1 = hm * 0.5 * prog(f, exp - 4, 16);
	const h2 = hm * prog(f, came - 4, 20);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#DCE4D6" />
			<FloorDeco l={l} />
			<G x={v ? 300 : 360} y={v ? 470 : 170} s={pk(f, T(4) - 4) * (v ? 0.8 : 1)}>
				<YearFlip to="1968" w={200} />
			</G>
			<G x={v ? 700 : 960} y={v ? 470 : 160} s={pk(f, T(4, 'park') - 4) * (v ? 0.7 : 1)}>
				<Sign text="LEGOLAND, Billund" w={520} fill={LYEL} />
			</G>
			{f < exp - 6 && (
				<G x={W / 2} y={FL} s={pk(f, T(4) + 2) * (v ? 0.8 : 1)}>
					<Stack n={4} w={240} />
					<G x={-300} y={0}>
						<Stack n={3} w={200} seed={2} />
					</G>
					<G x={300} y={0}>
						<Stack n={5} w={180} seed={1} />
					</G>
				</G>
			)}
			{f >= exp - 6 && (
				<g>
					<rect x={bx[0] - 90} y={FL - h1} width={180} height={h1} fill={P.grey} stroke={P.navy} strokeWidth={6} />
					<FText text="plan: 300 000" x={bx[0]} y={FL - h1 - 30} size={v ? 44 : 50} fill={P.slate} />
					{f >= came - 6 && (
						<g>
							<rect x={bx[1] - 90} y={FL - h2} width={180} height={h2} fill={LGRN} stroke={P.navy} strokeWidth={6} />
							<FText text="ponad 600 000" x={bx[1]} y={FL - h2 - 30} size={v ? 48 : 56} fill={LGRN} />
						</g>
					)}
					<FText text="gości w 1. sezonie" x={v ? W / 2 : 1540} y={v ? 1060 : 560} size={50} fill={P.navy} />
				</g>
			)}
		</g>
	);
};

// 3: lata 70., trzecie pokolenie, bez strat
const R3: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const fig = T(7, 'ludziki');
	const gen = T(8, 'trzeciego');
	const nl = T(9, 'strata');
	const looks = [OLE, GODT, KJELD];
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E4DACB" />
			<FloorDeco l={l} />
			{f < T(8) - 4 && (
				<g>
					<FText text="lata 70." x={W / 2} y={v ? 470 : 170} size={80} fill={P.slate} opacity={prog(f, T(7) - 2, 8)} />
					<G x={W / 2} y={FL} s={v ? 0.8 : 1}>
						<Brick2 w={520} studs={8} color={LGRN} />
						{[-160, 0, 160].map((x, k) =>
							f >= fig - 4 + k * 5 ? (
								<G key={k} x={x} y={-230} s={pk(f, fig - 4 + k * 5) * 0.8}>
									<Mini suit={[LRED, LBLUE, LYEL][k]} hair="#3B2A20" />
								</G>
							) : null,
						)}
					</G>
					{f >= T(7, 'minifigurki') - 4 && <FText text="minifigurki" x={W / 2} y={v ? 580 : 290} size={64} fill={LRED} opacity={prog(f, T(7, 'minifigurki') - 4, 8)} />}
				</g>
			)}
			{f >= T(8) - 6 && (
				<g>
					{looks.map((lk, k) => (
						<G key={k} x={(v ? 250 : 560) + k * (v ? 290 : 400)} y={FL} s={pk(f, T(8) - 6 + k * 8) * (v ? 0.62 : 0.9) * (1 - k * 0.04)}>
							<Adult look={lk} mood="smile" />
						</G>
					))}
					{looks.map((_, k) => (
						<FText key={k} text={`${k + 1}. pokolenie`} x={(v ? 250 : 560) + k * (v ? 290 : 400)} y={v ? 1070 : 310} size={v ? 36 : 44} fill={k === 2 ? LRED : P.slate} opacity={prog(f, gen - 6 + k * 6, 8) * (1 - prog(f, nl - 14, 8))} />
					))}
					{f >= T(8, 'Kjelda') - 4 && <FText text="Kjeld Kirk Kristiansen" x={v ? 830 : 1360} y={v ? 600 : 240} size={v ? 40 : 52} fill={P.navy} opacity={prog(f, T(8, 'Kjelda') - 4, 8)} />}
					{f >= nl - 6 && (
						<G x={v ? W / 2 : 700} y={v ? 470 : 170} s={pk(f, nl - 6) * (v ? 0.8 : 1)}>
							<Tag text="strata? prawie nieznana" w={500} color={P.green} />
						</G>
					)}
				</g>
			)}
		</g>
	);
};

const ROOMS = [R0, R1, R2, R3];
const keysFor = (v: boolean): CK[] => [
	kk(v, 0, 0, [0, -40, 1.06], [0, -40, 1.2]),
	kk(v, T(3) - 6, 0, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(3) + 7, 1, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(4) - 6, 1, [0, -20, 1.04], [0, -20, 1.18]),
	kk(v, T(4) + 7, 2, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(7) - 6, 2, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(7) + 7, 3, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, END, 3, [0, -40, 1.06], [0, -40, 1.22]),
];
const DIPS: [number, number, number][] = [T(3), T(4), T(7)].map((b) => [b - 6, b + 7, 0.08]);
const HITS: Hit[] = [T(1, 'system'), T(3, 'instrukcje'), T(6, 'ponad'), T(8, 'trzeciego')].map((t) => ({t: t / 30, kind: 'punch', amp: 0.5}));
const KH = keysFor(false);
const KV = keysFor(true);

export const L4: React.FC = () => (
	<Chapter card={<LgCard num={4} name="Wszystko pasuje do wszystkiego" year="1964" />}>
		<NkScene beat id="lg4" lines={LINES} vo="lg4_vo.wav" rooms={ROOMS} keys={KH} dips={DIPS} hits={HITS} />
	</Chapter>
);
export const L4V: React.FC = () => <NkScene beat v id="lg4" lines={LINES} vo="lg4_vo.wav" rooms={ROOMS} keys={KV} dips={DIPS} hits={HITS} />;
