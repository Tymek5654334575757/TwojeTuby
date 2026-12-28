// Rozdział 3: klocek, który trzyma (1958–1960). Film 16:9 + short 9:16.
import React from 'react';
import {LINES} from './lg3.gen';
import {makeT, endOf, ip, pk, live, swing, EIO, P, G, Adult, FText, prog, Room, FloorDeco, kk, YearFlip, Tag, Stamp, Desk, Mill, keepFrom, NkScene, type NR, type CK, type Hit} from './lkit';
import {Chapter} from './lkit';
import {LgCard, LCARD, ShortOf, Brick2, BrickUnder, Stack, Flames, Duck, GODT, BRICKS, LRED, LYEL, LBLUE} from './lkit';

const T = makeT(LINES);
const END = endOf(LINES) + 30;
export const L3_FRAMES = LCARD + END;
const KEEP = keepFrom(LINES, [], null, END);
export const L3S_SCENE = KEEP.reduce((s, [a, b]) => s + b - a, 0);

// 0: Godtfred szuka sposobu
const R0: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const strong = T(1, 'mocniej');
	const wob = Math.sin(f / 4) * 4;
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E4DACB" />
			<FloorDeco l={l} />
			<FText text="prawie 10 lat później" x={W / 2} y={v ? 450 : 160} size={v ? 64 : 76} fill={P.slate} opacity={live(f, 2, T(1) + 20, 8)} />
			<G x={v ? 330 : 700} y={FL} s={v ? 0.85 : 1}>
				<Desk w={420}>
					<G x={-60} y={-160} s={0.5} r={wob}>
						<Brick2 w={240} color={LRED} />
					</G>
					<G x={80} y={-160} s={0.5} r={-wob}>
						<Brick2 w={240} color={LYEL} />
					</G>
				</Desk>
			</G>
			<G x={v ? 780 : 1160} y={FL} s={pk(f, T(1) - 6) * (v ? 0.8 : 1)}>
				<Adult look={GODT} mood="neutral" armL={40} talk={false} />
			</G>
			{f >= strong - 6 && (
				<G x={v ? 540 : 1500} y={v ? 560 : 300} s={pk(f, strong - 6) * (v ? 0.85 : 1)}>
					<Tag text="jak trzymać mocniej?" w={440} color={P.gold} />
				</G>
			)}
		</g>
	);
};

// 1: spód klocka — rurki; wypustki wchodzą między rurki
const R1: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const tube = T(2, 'rurki');
	const snapA = T(3, 'Wypustki');
	const sep = T(4, 'rozdzielić');
	const down = ip(f, snapA, snapA + 30, 0, 1, EIO) - ip(f, sep - 6, sep + 8, 0, 0.6, EIO) + ip(f, sep + 14, sep + 24, 0, 0.6, EIO);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E2DACB" />
			<FloorDeco l={l} />
			{f < snapA + 2 && (
				<G x={W / 2} y={v ? 640 : 400} s={pk(f, T(2) - 4) * (v ? 1.1 : 1.3)}>
					<BrickUnder w={420} tubes={prog(f, tube - 6, 14)} />
					<FText text="spód klocka" x={0} y={-150} size={54} fill={P.slate} />
					{f >= tube && <FText text="puste rurki" x={0} y={200} size={60} fill={LRED} opacity={prog(f, tube, 8)} />}
				</G>
			)}
			{f >= snapA - 2 && (
				<G x={W / 2} y={v ? 920 : FL - 20} s={v ? 1.3 : 1.6}>
					<Brick2 w={240} color={LYEL} />
					<G x={0} y={-160 + 58 * down}>
						<Brick2 w={240} color={LRED} />
					</G>
					{f >= snapA + 28 && f < sep && <FText text="klik!" x={190} y={-140} size={56} fill={LRED} opacity={live(f, snapA + 28, sep, 6)} />}
				</G>
			)}
			{f >= T(4) - 4 && (
				<G x={W / 2} y={v ? 500 : 200} s={pk(f, T(4) - 4) * (v ? 0.85 : 1)}>
					<Tag text="trzyma mocno · da się rozdzielić" w={620} color={P.green} />
				</G>
			)}
		</g>
	);
};

// 2: patent 28.01.1958; wszystko pasuje do wszystkiego
const R2: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const pat = T(5, 'patentowy');
	const key = T(6, 'najważniejsza');
	const old = T(6) + 4;
	const neu = T(7, 'pasuje');
	const join = ip(f, neu - 4, neu + 18, 0, 1, EIO);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E4DACB" />
			<FloorDeco l={l} />
			{f < key && (
				<G x={W / 2} y={v ? 700 : 420} s={pk(f, T(5) - 6) * (v ? 0.9 : 1)}>
					<rect x={-260} y={-300} width={520} height={600} rx={12} fill={P.white} stroke={P.navy} strokeWidth={7} />
					<FText text="WNIOSEK PATENTOWY" x={0} y={-220} size={42} fill={P.navy} />
					<FText text="28.01.1958" x={0} y={-140} size={64} fill={LRED} />
					<G x={0} y={60} s={0.6}>
						<BrickUnder w={420} />
					</G>
					{f >= pat - 2 && (
						<G x={120} y={220} s={pk(f, pat - 2) * 0.7}>
							<Stamp lines={['złożono']} w={300} />
						</G>
					)}
				</G>
			)}
			{f >= key - 4 && (
				<g>
					<FText text="najważniejsza część" x={W / 2} y={v ? 470 : 200} size={v ? 64 : 90} fill={LRED} opacity={live(f, key - 4, T(7) - 5, 6)} />
					<FText text="każdy pasuje do każdego" x={W / 2} y={v ? 470 : 160} size={v ? 60 : 76} fill={P.navy} opacity={prog(f, T(7) - 4, 8)} />
					{f >= old - 6 && (
						<G x={W / 2 - (1 - join) * (v ? 200 : 360)} y={v ? 980 : FL - 110} s={pk(f, old - 6) * (v ? 1.05 : 1.5)}>
							<Brick2 w={240} color={LBLUE} />
							<FText text="lata 60." x={0} y={60} size={46} fill={P.slate} opacity={prog(f, T(8) - 2, 8)} />
						</G>
					)}
					{f >= neu - 6 && (
						<G x={W / 2 + (1 - join) * (v ? 200 : 360)} y={(v ? 980 : FL - 110) - join * (v ? 106 : 151)} s={pk(f, neu - 6) * (v ? 1.05 : 1.5)}>
							<Brick2 w={240} color={LYEL} />
							<FText text="wczoraj" x={0} y={-170} size={46} fill={P.slate} opacity={prog(f, T(8, 'wczoraj') - 4, 8)} />
						</G>
					)}
				</g>
			)}
		</g>
	);
};

// 3: śmierć założyciela, Godtfred, pożar, tylko plastik
const R3: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const fire = T(11, 'pożar');
	const no = T(12, 'nie');
	const only = T(13, 'plastik');
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E2DACB" />
			<FloorDeco l={l} />
			<FText text="1958: umiera Ole Kirk Christiansen" x={W / 2} y={v ? 450 : 160} size={v ? 46 : 60} fill={P.slate} opacity={live(f, T(9) - 4, T(11) - 4, 8)} />
			{f >= T(10) - 6 && f < fire && (
				<G x={W / 2} y={FL} s={pk(f, T(10) - 6) * (v ? 0.85 : 1)}>
					<Adult look={GODT} mood="neutral" />
					<FText text="nowy szef: Godtfred" x={0} y={v ? -540 : -540} size={56} fill={P.navy} />
				</G>
			)}
			{f >= fire - 8 && f < only - 6 && (
				<G x={v ? 540 : 760} y={FL} s={pk(f, fire - 8) * (v ? 0.8 : 1)}>
					<Mill w={480} f={f} label="magazyn zabawek" smoke={1} />
					<G x={0} y={-150}>
						<Flames w={420} f={f} p={prog(f, fire, 10)} />
					</G>
					{[0, 1].map((k) => (
						<G key={k} x={-120 + k * 220} y={60} s={0.5}>
							<Duck w={200} />
						</G>
					))}
				</G>
			)}
			{f >= no - 4 && f < only - 6 && (
				<G x={v ? 540 : 1450} y={v ? 470 : 300} s={pk(f, no - 4) * (v ? 0.85 : 1)}>
					<Tag text="nie odbudowuje" w={360} color={P.red} />
				</G>
			)}
			{f >= only - 8 && (
				<g>
					<G x={W / 2} y={FL} s={v ? 0.9 : 1}>
						<Stack n={Math.min(5, 1 + Math.floor((f - only + 8) / 5))} w={220} />
					</G>
					<FText text="tylko plastik" x={W / 2} y={v ? 470 : 160} size={90} fill={LRED} opacity={prog(f, only - 4, 8)} />
				</g>
			)}
		</g>
	);
};

const ROOMS = [R0, R1, R2, R3];
const keysFor = (v: boolean): CK[] => [
	kk(v, 0, 0, [0, -40, 1.06], [0, -40, 1.2]),
	kk(v, T(2) - 6, 0, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(2) + 7, 1, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(3) + 10, 1, [0, 0, 1.1], [0, 20, 1.25]),
	kk(v, T(5) - 6, 1, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(5) + 7, 2, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(8) + 10, 2, [0, 0, 1.08], [0, 0, 1.22]),
	kk(v, T(9) - 6, 2, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(9) + 7, 3, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, END, 3, [0, -40, 1.06], [0, -40, 1.22]),
];
const DIPS: [number, number, number][] = [T(2), T(5), T(9)].map((b) => [b - 6, b + 7, 0.08]);
const HITS: Hit[] = [T(2, 'rurki'), T(3, 'Wypustki') + 28, T(5, 'patentowy'), T(8, 'wczoraj') + 16, T(11, 'pożar'), T(13, 'plastik')].map((t) => ({t: t / 30, kind: 'punch', amp: 0.5}));
const KH = keysFor(false);
const KV = keysFor(true);

export const L3: React.FC = () => (
	<Chapter card={<LgCard num={3} name="Klocek, który trzyma" year="1958" />}>
		<NkScene beat id="lg3" lines={LINES} vo="lg3_vo.wav" rooms={ROOMS} keys={KH} dips={DIPS} hits={HITS} />
	</Chapter>
);
export const L3S: React.FC = () => (
	<ShortOf keep={KEEP}>
		<NkScene beat v id="lg3" lines={LINES} vo="lg3_vo.wav" rooms={ROOMS} keys={KV} dips={DIPS} hits={HITS} />
	</ShortOf>
);
export const L3V: React.FC = () => <NkScene beat v id="lg3" lines={LINES} vo="lg3_vo.wav" rooms={ROOMS} keys={KV} dips={DIPS} hits={HITS} />;
