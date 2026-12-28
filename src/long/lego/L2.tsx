// Rozdział 2: plastik (1946–1949). Tylko film 16:9 (+ podgląd pionowy do kontroli).
import React from 'react';
import {LINES} from './lg2.gen';
import {makeT, endOf, ip, pk, live, swing, EIO, P, G, Adult, FText, prog, Room, FloorDeco, kk, YearFlip, Sign, Tag, Box, Pile, NkScene, Chapter, type NR, type CK, type Hit} from './lkit';
import {LgCard, LCARD, Press, Brick2, Stack, Duck, OLE, BRICKS, LRED} from './lkit';

const T = makeT(LINES);
const END = endOf(LINES) + 30;
export const L2_FRAMES = LCARD + END;

// 0: po wojnie — maszyna do plastiku, ogromny koszt
const R0: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const mach = T(1, 'maszynę');
	const cost = T(2, 'ogromne');
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E2DACB" />
			<FloorDeco l={l} />
			<FText text="po wojnie" x={W / 2} y={v ? 430 : 150} size={80} fill={P.slate} opacity={live(f, 4, T(1) + 4, 8)} />
			<G x={v ? 260 : 460} y={FL} s={v ? 0.8 : 1}>
				<Adult look={OLE} mood="smile" armR={f >= mach ? 60 : 8} talk={f < T(1)} />
			</G>
			{f >= mach - 6 && (
				<G x={v ? 680 : 1200} y={FL} s={pk(f, mach - 6) * (v ? 0.8 : 1.05)}>
					<Press w={520} f={f} />
				</G>
			)}
			{f >= T(1, 'plastiku') - 4 && <FText text="wtryskarka do plastiku" x={v ? 680 : 1130} y={v ? 560 : 150} size={v ? 46 : 60} fill={P.navy} opacity={prog(f, T(1, 'plastiku') - 4, 8)} />}
			{f >= cost - 6 && (
				<G x={v ? 300 : 1650} y={v ? 470 : 300} s={pk(f, cost - 6) * (v ? 0.8 : 1)}>
					<Tag text="ogromny koszt" w={340} color={P.red} />
					<G x={0} y={170}>
						<Pile n={Math.min(9, Math.floor(prog(f, cost, 20) * 9))} r={26} />
					</G>
				</G>
			)}
		</g>
	);
};

// 1: 1949, pierwsze klocki, nazwa, wzór Kiddicraft
const R1: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const first = T(3, 'klocki');
	const out = ip(f, first - 10, first + 20, 0, 1, EIO);
	const name = T(4, 'Automatic');
	const kid = T(5, 'Kiddicraft');
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E4DACB" />
			<FloorDeco l={l} />
			<G x={v ? 300 : 360} y={v ? 470 : 170} s={pk(f, T(3) - 4) * (v ? 0.8 : 1)}>
				<YearFlip to="1949" w={200} />
			</G>
			<G x={v ? 420 : 640} y={FL} s={v ? 0.75 : 1}>
				<Press w={520} f={f} out={out} />
			</G>
			{f >= first + 14 &&
				[0, 1, 2].map((k) => (
					<G key={k} x={(v ? 700 : 1100) + k * (v ? 90 : 150)} y={FL} s={pk(f, first + 14 + k * 6) * (v ? 0.4 : 0.6)}>
						<Brick2 w={240} color={BRICKS[k]} />
					</G>
				))}
			{f >= name - 6 && (
				<G x={v ? 540 : 1340} y={v ? 640 : 300} s={pk(f, name - 6) * (v ? 0.75 : 1)}>
					<Sign text="Automatic Binding Bricks" w={620} />
					<FText text="samozatrzaskujące się klocki" x={0} y={175} size={46} fill={P.slate} opacity={prog(f, T(4, 'samozatrzaskujące') - 4, 8)} />
				</G>
			)}
			{f >= kid - 8 && (
				<G x={v ? 700 : 1500} y={v ? 470 : 520} s={pk(f, kid - 8) * (v ? 0.75 : 1)}>
					<Tag text="wzór: Kiddicraft (Wlk. Brytania)" w={560} color={P.slate} />
				</G>
			)}
		</g>
	);
};

// 2: słaba sprzedaż, zwroty, „plastik nie zastąpi drewna”, klocki się rozpadają
const R2: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const weak = T(6, 'słabo');
	const ret = T(7, 'oddają');
	const say = T(7, 'plastik');
	const flaw = T(8, 'wadę');
	const lift = T(9, 'podniesie');
	const up = ip(f, T(9) - 4, lift, 0, 1, EIO);
	const fall = ip(f, lift, lift + 22, 0, 1, EIO);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E2DACB" />
			<FloorDeco l={l} />
			{f < flaw && (
				<g>
					{[0, 1, 2].map((k) => {
						const back = ip(f, ret + k * 6, ret + 30 + k * 6, 0, 1, EIO);
						return (
							<G key={k} x={(v ? 380 : 500) + k * (v ? 150 : 200) - back * (v ? 700 : 1200)} y={FL} s={pk(f, 4 + k * 4) * (v ? 0.7 : 1)}>
								<Box w={150} label="klocki" />
							</G>
						);
					})}
					{f >= weak - 4 && (
						<G x={v ? 540 : 500} y={v ? 470 : 170} s={pk(f, weak - 4) * (v ? 0.85 : 1)}>
							<Tag text="sprzedaż: słaba" w={360} color={P.red} />
						</G>
					)}
					{f >= say - 8 && (
						<g>
							<G x={v ? 780 : 1440} y={FL} s={pk(f, say - 8) * (v ? 0.75 : 1)}>
								<Adult look={{suit: '#8C7A5E', hair: '#2B2420', shirt: '#CFC7B8', hairStyle: 'short'}} talk mood="angry" armL={50} />
							</G>
							<G x={v ? 640 : 1080} y={v ? 650 : 215} s={pk(f, say - 4) * (v ? 0.8 : 1)}>
								<rect x={-330} y={-70} width={660} height={130} rx={60} fill={P.white} stroke={P.navy} strokeWidth={6} />
								<FText text="plastik nie zastąpi drewna" x={0} y={18} size={44} fill={P.navy} />
							</G>
							<G x={v ? 380 : 900} y={FL} s={v ? 0.6 : 0.8}>
								<Duck w={200} />
							</G>
						</g>
					)}
				</g>
			)}
			{f >= flaw - 6 && (
				<g>
					<FText text="poważna wada" x={v ? W / 2 : 480} y={v ? 470 : 340} size={80} fill={P.red} opacity={prog(f, flaw - 6, 8)} />
					<G x={W / 2} y={FL - up * (v ? 220 : 260)} s={v ? 0.9 : 1}>
						{fall <= 0 ? (
							<Stack n={5} w={200} />
						) : (
							[0, 1, 2, 3, 4].map((k) => (
								<G key={k} x={((k % 3) - 1) * 160 * fall + (k - 2) * 30 * fall} y={-k * 84 * (1 - fall) + fall * (v ? 220 : 260)} r={(k % 2 ? 1 : -1) * 50 * fall}>
									<Brick2 w={200} color={BRICKS[k % 4]} />
								</G>
							))
						)}
					</G>
					{f >= T(9) - 4 && <FText text="trzymają się słabo" x={v ? W / 2 : 480} y={v ? 560 : 440} size={60} fill={P.navy} opacity={prog(f, T(9) - 4, 8)} />}
				</g>
			)}
		</g>
	);
};

const ROOMS = [R0, R1, R2];
const keysFor = (v: boolean): CK[] => [
	kk(v, 0, 0, [0, -40, 1.06], [0, -40, 1.2]),
	kk(v, T(3) - 6, 0, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(3) + 7, 1, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(5) + 10, 1, [100, -40, 1.04], [0, -20, 1.18]),
	kk(v, T(6) - 6, 1, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(6) + 7, 2, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(8) + 4, 2, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, END, 2, [0, -40, 1.06], [0, -40, 1.22]),
];
const DIPS: [number, number, number][] = [T(3), T(6)].map((b) => [b - 6, b + 7, 0.08]);
const HITS: Hit[] = [T(1, 'maszynę'), T(3, 'klocki'), T(6, 'słabo'), T(9, 'podniesie')].map((t) => ({t: t / 30, kind: 'punch', amp: 0.5}));
const KH = keysFor(false);
const KV = keysFor(true);

export const L2: React.FC = () => (
	<Chapter card={<LgCard num={2} name="Plastik" year="1949" />}>
		<NkScene beat id="lg2" lines={LINES} vo="lg2_vo.wav" rooms={ROOMS} keys={KH} dips={DIPS} hits={HITS} />
	</Chapter>
);
export const L2V: React.FC = () => <NkScene beat v id="lg2" lines={LINES} vo="lg2_vo.wav" rooms={ROOMS} keys={KV} dips={DIPS} hits={HITS} />;
