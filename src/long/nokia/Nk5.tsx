// Rozdział 6: Lumia i sprzedaż Microsoftowi (2011–2015). Film 16:9 + short 9:16.
import React from 'react';
import {LINES} from './nk5.gen';
import {makeT, endOf, ip, pk, live, EIO, P, G, Adult, FText, prog, Room, FloorDeco, kk, YearFlip, Tag, Stamp, Sign, StockChart, Check, Touch, NkScene, Chapter, NkCard, NCARD, ShortOf, keepFrom, NBLUE, type NR, type CK, type Hit} from './nkit';

const T = makeT(LINES);
const END = endOf(LINES) + 30;
export const N5_FRAMES = NCARD + END;
const KEEP = keepFrom(LINES, [], null, END);
export const N5S_SCENE = KEEP.reduce((s, [a, b]) => s + b - a, 0);
const ELOP = {suit: '#2B3440', hair: '#C9C2B4', shirt: '#E4DBCB', tie: '#4A6A8A', hairStyle: 'bald' as const, glasses: true};
const Stars: React.FC<{p: number}> = ({p}) => (
	<g>
		{[0, 1, 2, 3, 4].map((k) => (
			<path key={k} transform={`translate(${(k - 2) * 60} 0) scale(${Math.max(0, Math.min(1, p * 5 - k))})`} d="M 0 -26 L 8 -8 L 26 -8 L 12 4 L 17 24 L 0 13 L -17 24 L -12 4 L -26 -8 L -8 -8 Z" fill={P.gold} stroke={P.navy} strokeWidth={4} />
		))}
	</g>
);

// 0: Lumia — dobre recenzje, mało aplikacji, udział spada
const R0: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const rev = prog(f, T(0, 'recenzje') - 6, 16);
	const apps = prog(f, T(1, 'aplikacji') - 6, 12);
	const chart = ip(f, T(2) - 4, T(2, 'później') + 10, 0, 1, EIO);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E2E6DA" />
			<FloorDeco l={l} />
			{f < T(2) + 4 && (
				<g opacity={1 - prog(f, T(2) - 2, 6)}>
					<G x={v ? 540 : 520} y={v ? 640 : 440} s={pk(f, 2) * (v ? 1.1 : 1.3)}>
						<Touch w={170} color="#2CA0D8" apps={0}>
							{[0, 1, 2, 3].map((k) => (
								<rect key={k} x={-64 + (k % 2) * 68} y={-140 + Math.floor(k / 2) * 80} width={60} height={70} fill={['#3A86FF', '#E4572E', '#5BAE6A', '#C9A043'][k]} />
							))}
						</Touch>
						<FText text="Lumia" x={0} y={240} size={54} fill={NBLUE} />
					</G>
					{rev > 0 && (
						<G x={v ? 540 : 520} y={v ? 300 : 120} s={v ? 0.9 : 1}>
							<Stars p={rev} />
						</G>
					)}
					{apps > 0 && (
						<G x={v ? 540 : 1360} y={v ? 1000 : 440} s={apps * (v ? 0.8 : 1)}>
							<rect x={-360} y={-150} width={720} height={300} rx={16} fill={P.white} stroke={P.navy} strokeWidth={6} />
							<FText text="aplikacje" x={0} y={-90} size={52} fill={P.slate} />
							{[['Windows Phone', 0.15, NBLUE], ['iPhone', 0.95, P.navy], ['Android', 1, P.green]].map(([n, w, c], k) => (
								<g key={k}>
									<FText text={n as string} x={-180} y={-20 + k * 60} size={36} anchor="end" />
									<rect x={-160} y={-48 + k * 60} width={480 * (w as number) * apps} height={36} fill={c as string} />
								</g>
							))}
						</G>
					)}
				</g>
			)}
			{chart > 0 && (
				<g>
					<G x={v ? 90 : 300} y={FL - 60}>
						<StockChart w={v ? 900 : 1320} h={v ? 520 : 520} pts={[0.9, 0.72, 0.4, 0.12]} p={chart} color={P.red} />
					</G>
					<FText text="udział Nokii w smartfonach" x={W / 2} y={v ? 360 : 120} size={56} fill={P.slate} />
					<FText text="ok. 1/3 (2010)" x={v ? 260 : 480} y={v ? 520 : 230} size={50} fill={NBLUE} opacity={prog(f, T(2, 'trzeciej') - 4, 8)} />
					<FText text="kilka % (2013)" x={v ? 820 : 1540} y={FL - 140} size={50} fill={P.red} opacity={prog(f, T(2, 'kilku') - 4, 8)} />
				</g>
			)}
		</g>
	);
};

// 1: wrzesień 2013 — Microsoft kupuje; 3,79 + 1,65 = 5,44 mld €
const R1: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const write = prog(f, T(5, '5,44') - 10, 20);
	const cmp = prog(f, T(6, 'kilkadziesiąt') - 10, 20);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E6DCCB" />
			<FloorDeco l={l} />
			<G x={v ? 540 : 320} y={v ? 300 : 180} s={pk(f, T(3) - 4)}>
				<YearFlip to="IX 2013" w={190} />
			</G>
			{f >= T(3, 'Microsoft') - 6 && (
				<G x={v ? 540 : 960} y={v ? 470 : 170} s={pk(f, T(3, 'Microsoft') - 6)}>
					<FText text="Microsoft kupuje telefony Nokii" x={0} y={0} size={v ? 60 : 72} fill={P.navy} />
				</G>
			)}
			{f >= T(4) - 6 && f < T(6) + 4 && (
				<G x={W / 2} y={v ? 760 : 470} s={pk(f, T(4) - 6) * (v ? 0.75 : 1)} o={1 - prog(f, T(6) - 2, 6)}>
					<Check amount={write > 0 ? '5,44 mld €' : '…'} to="Nokia" w={760} write={write} />
					<FText text="3,79 mld € — dział telefonów" x={0} y={200} size={46} fill={P.navy} opacity={prog(f, T(4, '3,79') - 4, 8)} />
					<FText text="1,65 mld € — licencja na patenty" x={0} y={260} size={46} fill={P.navy} opacity={prog(f, T(4, '1,65') - 4, 8)} />
				</G>
			)}
			{cmp > 0 && (
				<G x={v ? 140 : 420} y={FL - 30}>
					<rect x={0} y={-60} width={(v ? 800 : 1100) * cmp} height={60} fill={NBLUE} />
					<FText text="Nokia w 2000 r.: blisko 300 mld $ wartości" x={0} y={-80} size={44} anchor="start" />
					<rect x={0} y={-160} width={Math.max(6, (v ? 800 : 1100) * 0.02 * cmp)} height={60} fill={P.red} />
					<FText text="5,44 mld €" x={30} y={-115} size={44} anchor="start" fill={P.red} />
				</G>
			)}
		</g>
	);
};

// 2: Elop przechodzi do Microsoftu; odpis 7,6 mld $ i 7800 zwolnień
const R2: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const walk = ip(f, T(7, 'przechodzi') - 6, T(7) + 60, 0, 1);
	const wd = prog(f, T(9, '7,6') - 6, 12);
	const lay = prog(f, T(9, '7800') - 6, 30);
	const n = 60;
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E2E6DA" />
			<FloorDeco l={l} />
			{f < T(8) + 10 && (
				<g opacity={1 - prog(f, T(8) + 4, 6)}>
					<G x={(v ? 200 : 400) + walk * (v ? 640 : 1100)} y={FL} s={v ? 0.7 : 0.9}>
						<Adult look={ELOP} walk={walk > 0 && walk < 1} />
					</G>
					<G x={v ? 900 : 1600} y={FL} s={v ? 0.5 : 0.7}>
						<rect x={-200} y={-500} width={400} height={500} fill={P.slate} stroke={P.navy} strokeWidth={6} />
						<FText text="Microsoft" x={0} y={-430} size={60} fill={P.bg} />
					</G>
				</g>
			)}
			{f >= T(8) - 4 && <FText text="to nie ratuje też Microsoftu" x={W / 2} y={v ? 360 : 140} size={64} opacity={prog(f, T(8) - 4, 8) * (1 - wd)} />}
			{f >= T(9, '2015') - 6 && (
				<G x={v ? 540 : 300} y={v ? 300 : 180} s={pk(f, T(9, '2015') - 6) * 0.9}>
					<YearFlip to="VII 2015" w={190} />
				</G>
			)}
			{wd > 0 && (
				<G x={W / 2} y={v ? 560 : 330} s={pk(f, T(9, '7,6') - 6) * (v ? 0.9 : 1.1)}>
					<Stamp lines={['odpis ≈ 7,6 mld $']} w={620} />
				</G>
			)}
			{lay > 0 && (
				<G x={v ? 140 : 460} y={v ? 760 : 520}>
					{Array.from({length: n}, (_, k) => {
						const on = k / n < lay;
						return <circle key={k} cx={(k % 20) * (v ? 42 : 50)} cy={Math.floor(k / 20) * 54} r={16} fill={on ? P.red : P.grey} stroke={P.navy} strokeWidth={3} opacity={on ? 1 : 0.4} />;
					})}
					<FText text="7800 osób do zwolnienia" x={v ? 400 : 480} y={200} size={56} fill={P.red} opacity={lay} />
				</G>
			)}
			{!v && f >= T(10, 'największych') - 4 && (
				<G x={v ? 540 : 1600} y={v ? 1060 : 160} s={pk(f, T(10, 'największych') - 4) * (v ? 0.7 : 0.8)}>
					<Tag text="jeden z największych odpisów" w={520} color={P.goldLight} />
				</G>
			)}
		</g>
	);
};

const ROOMS = [R0, R1, R2];
const keysFor = (v: boolean): CK[] => [
	kk(v, 0, 0, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, T(2, 'później'), 0, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(3) - 12, 0, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(3) + 14, 1, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(5, '5,44') + 10, 1, [0, -40, 1.06], [0, -40, 1.04]),
	kk(v, T(7) - 12, 1, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(7) + 14, 2, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(9, '7,6') + 6, 2, [0, -40, 1.06], [0, -40, 1.04]),
	kk(v, END, 2, [0, -20, 1.0], [0, -20, 1.0]),
];
const DIPS: [number, number, number][] = [T(3), T(7)].map((b) => [b - 12, b + 14, 0.1]);
const HITS: Hit[] = [T(2, 'kilku'), T(3, 'Microsoft'), T(5, '5,44'), T(9, '7,6'), T(9, '7800')].map((t) => ({t: t / 30, kind: 'punch', amp: 0.55}));
const KH = keysFor(false);
const KV = keysFor(true);

export const Nk5: React.FC = () => (
	<Chapter card={<NkCard num={6} name="Sprzedaż Microsoftowi" year="2013" />}>
		<NkScene id="nk5" lines={LINES} vo="nk5_vo.wav" rooms={ROOMS} keys={KH} dips={DIPS} hits={HITS} />
	</Chapter>
);
export const Nk5S: React.FC = () => (
	<ShortOf keep={KEEP}>
		<NkScene v id="nk5" lines={LINES} vo="nk5_vo.wav" rooms={ROOMS} keys={KV} dips={DIPS} hits={HITS} />
	</ShortOf>
);
