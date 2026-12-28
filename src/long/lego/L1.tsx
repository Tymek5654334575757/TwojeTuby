// Rozdział 1: stolarz z Billund (1932–1934). Film 16:9 + short 9:16.
import React from 'react';
import {LINES} from './lg1.gen';
import {makeT, endOf, ip, pk, live, swing, EIO, P, G, Adult, Mini, FText, prog, Room, FloorDeco, kk, YearFlip, Sign, Tag, Train, Car, FlatBurst, keepFrom, NkScene, Chapter, type NR, type CK, type Hit} from './lkit';
import {LgCard, LCARD, ShortOf, Duck, Ladder, YoYo, OLE, GODT, WOOD, LRED, LYEL} from './lkit';

const T = makeT(LINES);
const END = endOf(LINES) + 30;
export const L1_FRAMES = LCARD + END;
const KEEP = keepFrom(LINES, [2, 3, 4, 5, 6, 7], null, END);
export const L1S_SCENE = KEEP.reduce((s, [a, b]) => s + b - a, 0);

// 0: Billund 1932, warsztat, kryzys
const R0: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const crisis = T(3, 'kryzys');
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E8DCC8" />
			<FloorDeco l={l} />
			<G x={v ? 300 : 360} y={v ? 470 : 170} s={pk(f, 4) * (v ? 0.8 : 1)}>
				<YearFlip to="1932" w={220} />
			</G>
			<G x={v ? 720 : 960} y={v ? 470 : 150} s={pk(f, T(0, 'Dania') - 6) * (v ? 0.7 : 1)}>
				<Sign text="Billund, Dania" w={420} />
			</G>
			{f >= T(1) - 6 && (
				<G x={v ? 330 : 700} y={FL} s={pk(f, T(1) - 6) * (v ? 0.8 : 1)}>
					<Adult look={OLE} talk={f < T(3)} mood={f >= crisis ? 'sad' : 'smile'} armR={f >= T(2) && f < T(3) ? 60 : 8} />
				</G>
			)}
			{f >= T(2, 'drabiny') - 6 && (
				<G x={v ? 700 : 1100} y={FL} s={pk(f, T(2, 'drabiny') - 6) * (v ? 0.8 : 1)}>
					<Ladder h={360} />
				</G>
			)}
			{f >= T(2, 'prasowania') - 6 && (
				<G x={v ? 820 : 1360} y={FL} s={pk(f, T(2, 'prasowania') - 6) * (v ? 0.5 : 1)}>
					<path d="M -160 -230 L 140 -230 Q 180 -230 170 -210 L -170 -210 Z" fill={WOOD} stroke={P.navy} strokeWidth={6} strokeLinejoin="round" />
					<line x1={-80} y1={-210} x2={60} y2={0} stroke={P.navy} strokeWidth={8} />
					<line x1={60} y1={-210} x2={-80} y2={0} stroke={P.navy} strokeWidth={8} />
				</G>
			)}
			{f >= T(2, 'meble') - 6 && !v && (
				<G x={v ? 880 : 1640} y={FL} s={pk(f, T(2, 'meble') - 6) * (v ? 0.6 : 1)}>
					<rect x={-110} y={-260} width={220} height={260} rx={8} fill={WOOD} stroke={P.navy} strokeWidth={6} />
					<line x1={0} y1={-260} x2={0} y2={0} stroke={P.navy} strokeWidth={5} />
					<circle cx={-20} cy={-130} r={8} fill={P.navy} />
					<circle cx={20} cy={-130} r={8} fill={P.navy} />
				</G>
			)}
			{f >= crisis - 4 && (
				<G x={v ? 600 : 1450} y={v ? 640 : 300} s={pk(f, crisis - 4) * (v ? 0.8 : 1)}>
					<Tag text="wielki kryzys" w={360} color={P.red} />
					{f >= T(3, 'pieniędzy') - 4 && <FText text="brak pieniędzy na meble" x={0} y={175} size={v ? 46 : 50} fill={P.navy} opacity={prog(f, T(3, 'pieniędzy') - 4, 8)} />}
				</G>
			)}
		</g>
	);
};

// 1: rodzina, pomysł, zabawki, zapłata jedzeniem
const R1: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const idea = T(5, 'drewniane');
	const toys = [T(6, 'Kaczki'), T(6, 'jo-jo'), T(6, 'samochodziki')];
	const food = T(7, 'jedzeniem');
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E2D8C4" />
			<FloorDeco l={l} />
			<G x={v ? 230 : 440} y={FL} s={v ? 0.8 : 1}>
				<Adult look={OLE} mood={f >= idea ? 'smile' : 'neutral'} armR={f >= idea ? 70 : 8} />
			</G>
			{f < T(5) + 10 &&
				[0, 1, 2, 3].map((k) =>
					f >= T(4, '4') - 4 + k * 4 ? (
						<G key={k} x={(v ? 480 : 700) + k * (v ? 140 : 160)} y={FL} s={pk(f, T(4, '4') - 4 + k * 4) * (0.55 + k * 0.05) * (v ? 0.9 : 1)}>
							<Mini suit={[LRED, LYEL, '#2F5D9A', '#4C8A55'][k]} hair="#6B4A2E" />
						</G>
					) : null,
				)}
			{f >= T(4, '4') - 4 && f < T(5) && <FText text="4 synów" x={v ? 690 : 940} y={v ? 760 : 420} size={64} fill={P.navy} opacity={prog(f, T(4, '4') - 4, 8)} />}
			{f >= T(4, 'żona') - 6 && f < T(5) + 6 && <FText text="umiera jego żona" x={v ? 690 : 1300} y={v ? 600 : 300} size={v ? 52 : 58} fill={P.slate} opacity={live(f, T(4, 'żona') - 6, T(5) + 2, 8)} />}
			<FlatBurst x={v ? 260 : 440} y={v ? 600 : 260} at={idea} r={110} />
			{toys.map((a, k) =>
				f >= a - 6 ? (
					<G key={k} x={(v ? 430 : 900) + k * (v ? 220 : 320)} y={v ? (k === 1 ? 760 : FL) : FL} s={pk(f, a - 6) * (v ? 0.8 : 1)} r={swing(f, a, 6)}>
						{k === 0 && <Duck w={220} roll={f * 6} />}
						{k === 1 && (
							<G y={-200}>
								<YoYo r={50} drop={40 * Math.sin(f / 8)} />
							</G>
						)}
						{k === 2 && (
							<G y={0} s={0.55}>
								<Car f={f} color={LRED} />
							</G>
						)}
					</G>
				) : null,
			)}
			{f >= T(5, 'drewniane') - 4 && f < toys[0] && <FText text="drewniane zabawki" x={v ? 640 : 1200} y={v ? 600 : 300} size={70} fill={P.green} opacity={prog(f, T(5, 'drewniane') - 4, 8)} />}
			{f >= T(7) - 4 && (
				<G x={v ? 540 : 1300} y={v ? 400 : 200} s={pk(f, T(7) - 4) * (v ? 0.85 : 1)}>
					<Tag text="brak gotówki" w={340} color={P.slate} />
					{f >= food - 6 && (
						<G x={0} y={130} s={pk(f, food - 6)}>
							<ellipse cx={-70} cy={0} rx={70} ry={40} fill="#C99A6B" stroke={P.navy} strokeWidth={6} />
							<path d="M -110 -10 L -90 -20 M -80 -16 L -60 -26 M -50 -16 L -30 -26" stroke={P.navy} strokeWidth={4} />
							<circle cx={70} cy={0} r={40} fill="#E8B62E" stroke={P.navy} strokeWidth={6} />
							<FText text="zapłata: jedzenie" x={0} y={110} size={50} fill={P.navy} />
						</G>
					)}
				</G>
			)}
		</g>
	);
};

// 2: zasada i historia lakieru
const R2: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const motto = T(8, 'tylko');
	const story = T(10);
	const layers = T(10, 'dwiema');
	const back = T(11, 'stację');
	const night = prog(f, T(12) - 4, 12);
	const done = prog(f, T(11, 'polakierować') - 4, 40);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E8DCC8" />
			<rect x={0} y={0} width={W} height={l.H} fill="#1F2B3D" opacity={night * 0.55} />
			{night > 0 && <circle cx={W - (v ? 180 : 300)} cy={v ? 420 : 160} r={60} fill="#F3E6B0" opacity={night} />}
			<FloorDeco l={l} />
			{f < story + 6 && f >= motto - 8 && (
				<G x={W / 2} y={v ? 520 : 300} s={pk(f, motto - 8) * (v ? 0.8 : 1)}>
					<rect x={-430} y={-130} width={860} height={260} rx={20} fill="#7A5A3E" stroke={P.navy} strokeWidth={7} />
					<rect x={-410} y={-110} width={820} height={220} rx={12} fill="none" stroke={P.goldLight} strokeWidth={4} />
					<FText text="tylko najlepsze" x={0} y={-10} size={72} fill={P.goldLight} />
					<FText text="jest wystarczająco dobre" x={0} y={74} size={60} fill={P.white} />
				</G>
			)}
			{f < motto - 8 && (
				<G x={v ? 540 : 960} y={FL} s={v ? 0.8 : 1}>
					<Adult look={OLE} talk mood="smile" armR={50} />
				</G>
			)}
			{f >= story - 6 && (
				<g>
					<G x={v ? 260 : 420} y={FL} s={pk(f, story - 6) * (v ? 0.75 : 0.95)}>
						<Adult look={GODT} talk={f < T(11)} mood={f >= T(11) ? 'sad' : 'smile'} armR={f < T(11) ? 60 : 8} />
					</G>
					{f >= T(11) - 6 && f < T(13) && (
						<G x={v ? 820 : 760} y={FL} s={pk(f, T(11) - 6) * (v ? 0.75 : 0.95)}>
							<Adult look={OLE} talk={f < T(12)} mood="neutral" armL={60} />
						</G>
					)}
					{[0, 1, 2].map((k) => (
						<G key={k} x={(v ? 400 : 1100) + k * (v ? 170 : 220)} y={v ? 640 : FL} s={pk(f, story + k * 5) * (v ? 0.6 : 0.9)}>
							<Duck w={200} gloss={f >= T(11, 'polakierować') ? done : 0.3} />
						</G>
					))}
					{f >= layers - 6 && f < back && (
						<G x={v ? 540 : 1320} y={v ? 420 : 250} s={pk(f, layers - 6)}>
							<Tag text="lakier: 2 warstwy zamiast 3" w={v ? 600 : 620} color={P.red} />
						</G>
					)}
					{f >= back - 6 && f < T(12) + 4 && (
						<G x={v ? 540 : 1500} y={v ? 440 : 230} s={pk(f, back - 6) * 0.5}>
							<Train f={f} />
						</G>
					)}
					{f >= T(12) - 4 && <FText text="tej nocy" x={W / 2} y={v ? 420 : 160} size={90} fill={P.white} stroke={P.navy} sw={10} opacity={live(f, T(12) - 4, T(13) + 10, 8)} />}
				</g>
			)}
		</g>
	);
};

// 3: 1934, „leg godt”, nazwa
const R3: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const leg = T(15, 'leg');
	const baw = T(15, 'baw');
	const name = T(16, 'LEGO');
	const merge = ip(f, name - 10, name + 6, 0, 1, EIO);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E4DACB" />
			<FloorDeco l={l} />
			<G x={W / 2} y={v ? 450 : 170} s={pk(f, T(14) - 4) * (v ? 0.8 : 1)}>
				<YearFlip to="1934" w={200} />
			</G>
			{f < leg + 14 && (
				<G x={W / 2} y={FL} s={pk(f, T(14) - 8) * (v ? 0.8 : 1) * (1 - prog(f, leg - 2, 12))}>
					<G x={v ? -190 : -330}>
						<Adult look={OLE} mood="smile" talk armR={50} />
					</G>
					{[0, 1, 2].map((k) => (
						<G key={k} x={(v ? 60 : 60) + k * (v ? 150 : 230)} y={-60 - Math.abs(Math.sin(f / 7 + k)) * 30} s={pk(f, T(14) + 4 + k * 6)}>
							<Duck w={v ? 140 : 200} />
						</G>
					))}
				</G>
			)}
			{f >= leg - 6 && (
				<g opacity={1 - merge}>
					<FText text="leg" x={W / 2 - (v ? 170 : 220)} y={v ? 700 : 450} size={v ? 150 : 180} fill={LRED} opacity={prog(f, leg - 6, 8)} />
					<FText text="godt" x={W / 2 + (v ? 170 : 220)} y={v ? 700 : 450} size={v ? 150 : 180} fill={LRED} opacity={prog(f, leg + 6, 8)} />
				</g>
			)}
			{f >= baw - 6 && f < name && <FText text="„baw się dobrze”" x={W / 2} y={v ? 860 : 610} size={v ? 70 : 84} fill={P.navy} opacity={prog(f, baw - 6, 8)} />}
			{merge > 0 && (
				<G x={W / 2} y={v ? 700 : 450} s={0.6 + 0.6 * merge}>
					<FText text="LEGO" x={0} y={40} size={200} fill={LYEL} stroke={P.navy} sw={14} />
				</G>
			)}
		</g>
	);
};

const ROOMS = [R0, R1, R2, R3];
const keysFor = (v: boolean): CK[] => [
	kk(v, 0, 0, [0, -40, 1.06], [0, -40, 1.2]),
	kk(v, T(3) - 4, 0, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(4) - 6, 0, [200, -20, 1.04], [0, -20, 1.15]),
	kk(v, T(4) + 7, 1, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(7) - 4, 1, [100, -40, 1.04], [0, -20, 1.18]),
	kk(v, T(8) - 6, 1, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(8) + 7, 2, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(11) + 10, 2, [0, -40, 1.05], [0, -40, 1.2]),
	kk(v, T(14) - 6, 2, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(14) + 7, 3, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, END, 3, [0, -40, 1.08], [0, -40, 1.22]),
];
const DIPS: [number, number, number][] = [T(4), T(8), T(14)].map((b) => [b - 6, b + 7, 0.08]);
const HITS: Hit[] = [T(3, 'kryzys'), T(5, 'drewniane'), T(8, 'tylko'), T(12), T(16, 'LEGO')].map((t) => ({t: t / 30, kind: 'punch', amp: 0.5}));
const KH = keysFor(false);
const KV = keysFor(true);

export const L1: React.FC = () => (
	<Chapter card={<LgCard num={1} name="Stolarz z Billund" year="1932" />}>
		<NkScene beat id="lg1" lines={LINES} vo="lg1_vo.wav" rooms={ROOMS} keys={KH} dips={DIPS} hits={HITS} />
	</Chapter>
);
export const L1S: React.FC = () => (
	<ShortOf keep={KEEP}>
		<NkScene beat v id="lg1" lines={LINES} vo="lg1_vo.wav" rooms={ROOMS} keys={KV} dips={DIPS} hits={HITS} />
	</ShortOf>
);
export const L1V: React.FC = () => <NkScene beat v id="lg1" lines={LINES} vo="lg1_vo.wav" rooms={ROOMS} keys={KV} dips={DIPS} hits={HITS} />;
