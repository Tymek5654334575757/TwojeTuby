// Rozdział 6: płonąca platforma (2004–2005). Film 16:9 + short 9:16.
import React from 'react';
import {LINES} from './lg6.gen';
import {makeT, endOf, ip, pk, live, EIO, P, G, Adult, Mini, FText, prog, Room, FloorDeco, kk, YearFlip, Sign, Tag, Stamp, Rig, keepFrom, NkScene, Chapter, type NR, type CK, type Hit} from './lkit';
import {LgCard, LCARD, ShortOf, Brick2, CEO, BRICKS, LRED, LGRN, LYEL} from './lkit';

const T = makeT(LINES);
const END = endOf(LINES) + 30;
export const L6_FRAMES = LCARD + END;
const KEEP = keepFrom(LINES, [11, 15], null, END);
export const L6S_SCENE = KEEP.reduce((s, [a, b]) => s + b - a, 0);

// 0: nowy prezes 2004
const R0: NR = ({f, l}) => {
	const {W, FL, v} = l;
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E4DACB" />
			<FloorDeco l={l} />
			<G x={v ? 300 : 360} y={v ? 470 : 160} s={pk(f, 4) * (v ? 0.8 : 1)}>
				<YearFlip to="2004" w={200} />
			</G>
			<G x={W / 2} y={FL} s={pk(f, T(0, 'prezesem') - 6) * (v ? 0.85 : 1)}>
				<Adult look={CEO} mood="neutral" />
			</G>
			<FText text="nowy prezes" x={v ? 660 : W / 2} y={v ? 590 : 260} size={60} fill={P.slate} opacity={live(f, T(0, 'prezesem') - 4, T(1) - 2, 8)} />
			{f >= T(1) - 4 && (
				<G x={v ? 300 : 560} y={v ? 600 : 360} s={pk(f, T(1) - 4) * (v ? 0.75 : 1)}>
					<Tag text="35 lat" w={220} color={P.gold} />
				</G>
			)}
			{f >= T(1, 'rodziny') - 4 && (
				<G x={v ? 800 : 1360} y={v ? 600 : 360} s={pk(f, T(1, 'rodziny') - 4) * (v ? 0.75 : 1)}>
					<Tag text="spoza rodziny" w={320} color={P.slate} />
				</G>
			)}
			{f >= T(2, 'doradcą') - 4 && (
				<G x={v ? 730 : 1360} y={v ? 460 : 200} s={pk(f, T(2, 'doradcą') - 4) * (v ? 0.7 : 1)}>
					<Tag text="wcześniej: doradca" w={400} color={P.slate} />
				</G>
			)}
		</g>
	);
};

// 1: płonąca platforma
const R1: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const burn = T(3, 'płonącej');
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E6D6CF" />
			<FloorDeco l={l} />
			<G x={v ? 260 : 460} y={FL} s={v ? 0.75 : 1}>
				<Adult look={CEO} talk mood="angry" armR={60} />
			</G>
			<G x={v ? 700 : 1280} y={v ? 980 : 720} s={pk(f, burn - 8) * (v ? 0.8 : 1)}>
				<Rig w={420} f={f} fire={prog(f, burn - 2, 14)} />
			</G>
			{f >= burn - 4 && <FText text="„stoimy na płonącej platformie”" x={W / 2} y={v ? 450 : 150} size={v ? 46 : 68} fill={LRED} opacity={prog(f, burn - 4, 8)} />}
			{f >= T(4) - 4 && (
				<G x={v ? 540 : 860} y={v ? 500 : 270} s={pk(f, T(4) - 4) * (v ? 0.7 : 1)}>
					<Tag text="kończą się pieniądze" w={440} color={P.red} />
				</G>
			)}
		</g>
	);
};

// 2: cięcia — parki, projekty, części o połowę, nowa zasada
const R2: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const cut = T(6);
	const park = T(7, 'Legoland');
	const proj = T(8, 'projektów');
	const half = T(9, 'połowę');
	const rule = T(10, 'nowy');
	const parkOut = ip(f, park + 10, park + 40, 0, 1, EIO);
	const n0 = 12;
	const n = Math.round(n0 - 6 * prog(f, half - 4, 20));
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E4DACB" />
			<FloorDeco l={l} />
			{f < cut + 24 && (
				<G x={v ? 540 : 960} y={FL} s={pk(f, T(5) - 8) * (v ? 0.8 : 1)}>
					<Adult look={CEO} mood="neutral" armR={f >= cut ? 80 : 8} armL={f >= cut ? 80 : 8} />
				</G>
			)}
			{f < cut + 30 && f >= T(5) - 4 && <FText text="brzmi prosto, boli" x={W / 2} y={v ? 480 : 170} size={v ? 60 : 80} fill={P.navy} opacity={live(f, T(5) - 4, cut + 20, 8)} />}
			{f >= cut - 4 && f < cut + 30 && (
				<line x1={v ? 120 : 200} y1={(v ? 600 : 300) + 30} x2={(v ? 120 : 200) + (W - (v ? 240 : 400)) * prog(f, cut - 2, 10)} y2={(v ? 600 : 300) - 30} stroke={LRED} strokeWidth={16} strokeLinecap="round" />
			)}
			{f >= cut - 2 && f < cut + 30 && <FText text="cięcia" x={W / 2} y={v ? 470 : 160} size={110} fill={LRED} opacity={prog(f, cut - 2, 6)} />}
			{f >= T(7) && f < half - 6 && (
				<G x={(v ? 540 : 560) + parkOut * (v ? 900 : 1600)} y={v ? 700 : 400} s={pk(f, T(7)) * (v ? 0.8 : 1.3)} o={1 - parkOut}>
					<Sign text="parki Legoland" w={420} fill={LYEL} />
					<FText text="większość udziałów sprzedana" x={0} y={100} size={42} fill={P.navy} />
				</G>
			)}
			{f >= T(8) - 2 && f < half - 6 &&
				['gry', 'ubrania', 'telewizja'].map((t, k) => (
					<G key={k} x={(v ? 320 : 700) + k * (v ? 220 : 340)} y={v ? 900 : 560} s={pk(f, T(8) - 2 + k * 4) * (v ? 0.9 : 1.35)}>
						<rect x={-110} y={-50} width={220} height={100} rx={14} fill={P.white} stroke={P.navy} strokeWidth={5} />
						<FText text={t} x={0} y={16} size={44} fill={P.slate} />
						<line x1={-100} y1={-40} x2={100} y2={40} stroke={LRED} strokeWidth={10} strokeLinecap="round" opacity={prog(f, proj + 4 + k * 4, 6)} />
					</G>
				))}
			{f >= half - 6 && (
				<g>
					{f < rule - 6 && <FText text="liczba różnych części" x={W / 2} y={v ? 470 : 160} size={v ? 56 : 70} fill={P.navy} />}
					{Array.from({length: n0}, (_, k) => (
						<G key={k} x={(v ? 200 : 460) + (k % 6) * (v ? 135 : 200)} y={(v ? 680 : 380) + Math.floor(k / 6) * 140} s={(k < n ? 1 : 1 - prog(f, half - 4 + (k - 6) * 2, 8)) * (v ? 0.4 : 0.55)}>
							<Brick2 w={220} studs={(k % 3) + 2} color={BRICKS[k % 4]} />
						</G>
					))}
					{f >= half && f < rule - 6 && <FText text="≈ ½" x={W / 2} y={v ? 1000 : 700} size={100} fill={LRED} opacity={prog(f, half, 8)} />}
				</g>
			)}
			{f >= rule - 6 && (
				<G x={W / 2} y={v ? 1000 : 170} s={pk(f, rule - 6) * (v ? 0.62 : 1)}>
					<Tag text="nowy element tylko, gdy naprawdę potrzebny" w={760} color={P.green} />
				</G>
			)}
		</g>
	);
};

// 3 [tylko film]: dorośli fani
const R3: NR = ({f, l}) => {
	const {W, FL, v} = l;
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#DCE4D6" />
			<FloorDeco l={l} />
			<FText text="dorośli fani" x={W / 2} y={v ? 470 : 160} size={80} fill={P.navy} opacity={prog(f, T(11) - 2, 8)} />
			{Array.from({length: v ? 5 : 8}, (_, k) => (
				<G key={k} x={(v ? 180 : 260) + k * (v ? 180 : 200)} y={FL} s={pk(f, T(11) + k * 3) * (v ? 1.2 : 1.5)}>
					<Mini suit={['#4F7A6A', '#2F5D9A', '#8C5A3C', '#5C6B7A'][k % 4]} hair={['#3B2A20', '#B8B0A2', '#6B4A2E'][k % 3]} />
					<G x={0} y={-230} s={0.25 * pk(f, T(11, 'pomysłów') - 4 + k * 3)}>
						<Brick2 w={240} color={BRICKS[k % 4]} />
					</G>
				</G>
			))}
		</g>
	);
};

// 4: 2004 strata, 2005 zysk
const R4: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const base = v ? 740 : 470;
	const hm = v ? 220 : 240;
	const a = prog(f, T(12, 'prawie') - 6, 16);
	const b = prog(f, T(14) - 6, 16);
	const xa = v ? 330 : 700;
	const xb = v ? 720 : 1220;
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E4DACB" />
			<FloorDeco l={l} />
			<line x1={v ? 160 : 400} y1={base} x2={v ? 920 : 1520} y2={base} stroke={P.navy} strokeWidth={6} />
			<rect x={xa - 90} y={base} width={180} height={hm * a} fill={P.red} stroke={P.navy} strokeWidth={6} />
			<FText text="2004" x={xa} y={v ? base - 30 : base - 30} size={56} fill={P.navy} opacity={prog(f, T(12) - 4, 8)} />
			{a > 0 && <FText text="prawie −2 mld koron" x={xa + (v ? 30 : 0)} y={v ? base - 90 : base + hm * a + 60} size={v ? 36 : 50} fill={P.red} />}
			{f >= T(13) - 6 && <FText text="2005" x={xb} y={base + 60} size={56} fill={P.navy} opacity={prog(f, T(13) - 6, 8)} />}
			<rect x={xb - 90} y={base - hm * 0.26 * b} width={180} height={hm * 0.26 * b} fill={LGRN} stroke={P.navy} strokeWidth={6} />
			{b > 0 && <FText text="ponad +500 mln koron" x={xb} y={base - hm * 0.26 * b - 30} size={v ? 34 : 50} fill={LGRN} />}
			{f >= T(15, 'kierunek') - 6 && (
				<G x={W / 2} y={v ? 470 : 160} s={pk(f, T(15, 'kierunek') - 6) * (v ? 0.8 : 1)}>
					<Tag text="kierunek: w górę" w={380} color={P.green} />
				</G>
			)}
		</g>
	);
};

const ROOMS = [R0, R1, R2, R3, R4];
const keysFor = (v: boolean): CK[] => [
	kk(v, 0, 0, [0, -40, 1.06], [0, -40, 1.2]),
	kk(v, T(3) - 6, 0, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(3) + 7, 1, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(5) - 6, 1, [0, -20, 1.04], [0, -20, 1.18]),
	kk(v, T(5) + 7, 2, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(11) - 6, 2, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(11) + 7, v ? 2 : 3, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(12) - 6, v ? 2 : 3, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(12) + 7, 4, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, END, 4, [0, -40, 1.06], [0, -40, 1.22]),
];
const DIPS: [number, number, number][] = [T(3), T(5), T(11), T(12)].map((b) => [b - 6, b + 7, 0.08]);
const HITS: Hit[] = [T(3, 'płonącej'), T(6), T(9, 'połowę'), T(13, '2005')].map((t) => ({t: t / 30, kind: 'punch', amp: 0.6}));
const KH = keysFor(false);
const KV = keysFor(true);

export const L6: React.FC = () => (
	<Chapter card={<LgCard num={6} name="Płonąca platforma" year="2004" />}>
		<NkScene beat id="lg6" lines={LINES} vo="lg6_vo.wav" rooms={ROOMS} keys={KH} dips={DIPS} hits={HITS} />
	</Chapter>
);
export const L6S: React.FC = () => (
	<ShortOf keep={KEEP}>
		<NkScene beat v id="lg6" lines={LINES} vo="lg6_vo.wav" rooms={ROOMS} keys={KV} dips={DIPS} hits={HITS} />
	</ShortOf>
);
export const L6V: React.FC = () => <NkScene beat v id="lg6" lines={LINES} vo="lg6_vo.wav" rooms={ROOMS} keys={KV} dips={DIPS} hits={HITS} />;
