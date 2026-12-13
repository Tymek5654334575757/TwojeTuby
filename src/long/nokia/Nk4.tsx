// Rozdział 5: iPhone, Symbian i płonąca platforma (2007–2011). Film 16:9 + short 9:16.
import React from 'react';
import {LINES} from './nk4.gen';
import {makeT, endOf, ip, pk, live, EIO, P, G, Adult, FText, prog, Room, FloorDeco, kk, YearFlip, Tag, Stamp, Sign, Calendar, Brick, Touch, Rig, NkScene, Chapter, NkCard, NCARD, ShortOf, keepFrom, NBLUE, type NR, type CK, type Hit} from './nkit';

const T = makeT(LINES);
const END = endOf(LINES) + 30;
export const N4_FRAMES = NCARD + END;
const KEEP = keepFrom(LINES, [2, 3], null, END);
export const N4S_SCENE = KEEP.reduce((s, [a, b]) => s + b - a, 0);
const ELOP = {suit: '#2B3440', hair: '#C9C2B4', shirt: '#E4DBCB', tie: '#4A6A8A', hairStyle: 'bald' as const, glasses: true};

// 0: 2007 — pierwszy iPhone; rok później Android
const R0: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const ip1 = pk(f, T(0, 'iPhone') - 8);
	const andr = pk(f, T(1, 'Androidem') - 8);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E2E6DA" />
			<FloorDeco l={l} />
			<G x={v ? 540 : 300} y={v ? 300 : 180} s={pk(f, 2)}>
				<YearFlip to="2007" w={170} />
			</G>
			{ip1 > 0 && (
				<G x={v ? 330 : 820} y={v ? 700 : 440} s={ip1 * (v ? 1.1 : 1.3)}>
					<Touch w={170} apps={prog(f, T(0, 'iPhone'), 30)} />
					<FText text="Apple" x={0} y={240} size={54} fill={P.navy} />
				</G>
			)}
			{andr > 0 && (
				<G x={v ? 760 : 1300} y={v ? 700 : 440} s={andr * (v ? 1.1 : 1.3)}>
					<Touch w={170} color={P.green} apps={prog(f, T(1, 'Androidem'), 30)} />
					<FText text="Android" x={0} y={240} size={54} fill={P.green} />
				</G>
			)}
			{andr > 0 && <FText text="2008" x={v ? 760 : 1300} y={v ? 420 : 160} size={60} fill={P.slate} opacity={andr} />}
		</g>
	);
};

// 1: Nokia ma wszystko — pieniądze, inżynierów, tablet, Symbian — ale z ery przycisków
const R1: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const have = [T(2, 'pieniądze'), T(2, 'inżynierów'), T(2, 'budżetów'), T(3, 'tablet'), T(4, 'Symbian')];
	const labs = ['pieniądze', 'inżynierowie', 'badania', 'tablet internetowy', 'Symbian'];
	const old = prog(f, T(5, 'przycisków') - 6, 12);
	const need = [T(6, 'Ekran'), T(6, 'sklep'), T(6, 'internet')];
	const hard = prog(f, T(6, 'przerobić') - 4, 10);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E6DCCB" />
			<FloorDeco l={l} />
			{f < T(5) + 4 &&
				labs.map((t, k) =>
					f >= have[k] - 4 ? (
						<G key={k} x={v ? 540 : 230 + k * 365} y={v ? 300 + k * 140 : 220 + (k % 2) * 130} s={pk(f, have[k] - 4) * (v ? 0.9 : 1)} o={1 - prog(f, T(5) - 2, 6)}>
							<Tag text={t} w={v ? 380 : 300} color={k === 4 ? P.goldLight : P.greenLight} />
						</G>
					) : null,
				)}
			{f >= T(4, 'milionach') - 6 && f < T(5) + 4 && <FText text="miliony telefonów" x={W / 2} y={v ? 1020 : 620} size={64} fill={NBLUE} opacity={prog(f, T(4, 'milionach') - 6, 8)} />}
			{old > 0 && (
				<G x={v ? 300 : 520} y={v ? 640 : 440} s={old * (v ? 1 : 1.2)}>
					<Brick w={170} shell={NBLUE} screen={<FText text="Symbian" x={0} y={12} size={26} fill={P.navy} />} />
					<FText text="era przycisków" x={0} y={260} size={52} fill={P.slate} />
				</G>
			)}
			{['ekran dotykowy', 'sklep z aplikacjami', 'wygodny internet'].map((t, k) =>
				f >= need[k] - 4 ? (
					<G key={k} x={v ? 780 : 1360} y={(v ? 480 : 230) + k * (v ? 160 : 150)} s={pk(f, need[k] - 4) * (v ? 0.75 : 1)}>
						<Sign text={t} w={420} fill={P.white} />
					</G>
				) : null,
			)}
			{hard > 0 && (
				<G x={v ? 540 : 960} y={v ? 1020 : 680} s={hard}>
					<Stamp lines={['trudno przerobić']} w={460} />
				</G>
			)}
		</g>
	);
};

// 2: nowy system — prace się przeciągają
const R2: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const build = prog(f, T(7, 'zbudować') - 6, 40);
	const drag = T(8, 'przeciągają');
	const page = f >= drag ? Math.floor((f - drag) / 6) : 0;
	const months = ['2008', '2009', '2009', '2010', '2010'];
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E2E6DA" />
			<FloorDeco l={l} />
			<G x={v ? 400 : 700} y={FL} s={v ? 0.8 : 1}>
				{[0, 1, 2, 3, 4].map((k) => (
					<rect key={k} x={-150 + (k % 2) * 20} y={-(k + 1) * 70} width={300} height={66} fill={k / 5 < build ? P.goldLight : 'none'} stroke={P.navy} strokeWidth={5} strokeDasharray={k / 5 < build ? undefined : '14 10'} />
				))}
				<FText text="nowy system" x={0} y={-400} size={56} />
			</G>
			{f >= drag - 6 && (
				<G x={v ? 760 : 1300} y={v ? 500 : 380} s={pk(f, drag - 6) * (v ? 0.9 : 1.1)}>
					<Calendar top="premiera?" text={months[Math.min(4, page)]} w={240} />
				</G>
			)}
		</g>
	);
};

// 3: Elop prezesem; list o płonącej platformie
const R3: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const mail = ip(f, T(10, 'wycieka') - 10, T(10, 'wycieka') + 20, 0, 1, EIO);
	const fire = prog(f, T(11, 'płonącej') - 8, 14);
	const quote = prog(f, T(12) - 4, 12);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone={fire > 0 ? '#E8D6C6' : '#E6DCCB'} />
			<FloorDeco l={l} />
			{f < T(11) + 4 && (
				<g opacity={1 - prog(f, T(11) - 2, 6)}>
					<G x={v ? 300 : 460} y={FL} s={pk(f, T(9, 'Stephen') - 6) * (v ? 0.75 : 1)}>
						<Adult look={ELOP} talk={f >= T(10) && f < T(11)} armR={f >= T(10) ? 50 : 8} />
					</G>
					{f >= T(9, 'Stephen') - 6 && <FText text="Stephen Elop" x={v ? 300 : 460} y={FL + 70} size={46} fill={P.slate} />}
					{f >= T(9, 'Microsofcie') - 6 && (
						<G x={v ? 760 : 1100} y={v ? 420 : 240} s={pk(f, T(9, 'Microsofcie') - 6)}>
							<Tag text="wcześniej: Microsoft" w={420} />
						</G>
					)}
					{f >= T(10) - 6 && (
						<G x={(v ? 560 : 900) + mail * (v ? 300 : 700)} y={(v ? 760 : 600) - mail * 200} s={pk(f, T(10) - 6)} r={mail * 20}>
							<rect x={-110} y={-70} width={220} height={140} rx={8} fill={P.white} stroke={P.navy} strokeWidth={6} />
							<path d="M -110 -70 L 0 10 L 110 -70" fill="none" stroke={P.navy} strokeWidth={6} />
						</G>
					)}
					{mail > 0.6 && <FText text="przeciek do mediów" x={v ? 760 : 1500} y={v ? 380 : 180} size={56} fill={P.red} opacity={prog(f, T(10, 'wycieka') + 8, 8)} />}
					{f >= T(10, '2011') - 6 && (
						<G x={v ? 760 : 1600} y={v ? 300 : 120} s={pk(f, T(10, '2011') - 6) * 0.8} o={1 - mail}>
							<Calendar top="luty" text="2011" w={200} />
						</G>
					)}
				</g>
			)}
			{fire > 0 && (
				<g>
					<G x={W / 2} y={FL + 40} s={fire * (v ? 0.9 : 1.1)}>
						<Rig w={420} f={f} fire={fire} />
					</G>
					<FText text="„płonąca platforma”" x={W / 2} y={v ? 300 : 120} size={86} fill={P.red} opacity={fire} />
				</g>
			)}
			{quote > 0 && (
				<G x={W / 2} y={v ? 1010 : 220} s={quote * (v ? 0.8 : 1)}>
					<rect x={-560} y={-70} width={1120} height={120} rx={16} fill={P.white} stroke={P.navy} strokeWidth={6} />
					<FText text="iPhone od 2007 — Nokia wciąż bez odpowiedzi" x={0} y={10} size={50} fill={P.navy} />
				</G>
			)}
		</g>
	);
};

// 4: decyzja — nie Android, tylko Windows Phone
const R4: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const no = prog(f, T(14, 'Androida') - 4, 10);
	const yes = prog(f, T(15, 'Windows') - 4, 12);
	const ax = v ? 300 : 620;
	const bx = v ? 780 : 1300;
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E2E6DA" />
			<FloorDeco l={l} />
			<FText text="decyzja" x={W / 2} y={v ? 380 : 140} size={84} opacity={prog(f, T(13, 'decyzję') - 6, 8)} />
			<G x={ax} y={v ? 700 : 450} s={pk(f, T(14) - 6) * (v ? 0.9 : 1.1)}>
				<Touch w={170} color={P.green} />
				<FText text="Android" x={0} y={240} size={54} fill={P.green} />
				{no > 0 && (
					<g opacity={no}>
						<line x1={-150} y1={-220} x2={150} y2={220} stroke={P.red} strokeWidth={18} />
						<line x1={150} y1={-220} x2={-150} y2={220} stroke={P.red} strokeWidth={18} />
					</g>
				)}
			</G>
			{yes > 0 && (
				<G x={bx} y={v ? 700 : 450} s={yes * (v ? 0.9 : 1.1)}>
					<Touch w={170} color={NBLUE} apps={0}>
						{[0, 1, 2, 3, 4, 5].map((k) => (
							<rect key={k} x={-64 + (k % 2) * 68} y={-140 + Math.floor(k / 2) * 80} width={60} height={70} fill={['#3A86FF', '#E4572E', '#5BAE6A', '#C9A043', '#7A4A86', '#4A6A8A'][k]} />
						))}
					</Touch>
					<FText text="Windows Phone" x={0} y={240} size={54} fill={NBLUE} />
					<FText text="✓" x={150} y={-200} size={120} fill={P.green} />
				</G>
			)}
		</g>
	);
};

const ROOMS = [R0, R1, R2, R3, R4];
const keysFor = (v: boolean): CK[] => [
	kk(v, 0, 0, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, T(2) - 12, 0, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(2) + 14, 1, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(7) - 12, 1, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(7) + 14, 2, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(9) - 12, 2, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(9) + 14, 3, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(11, 'płonącej') + 10, 3, [0, -60, 1.1], [0, -60, 1.08]),
	kk(v, T(13) - 12, 3, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(13) + 14, 4, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, END, 4, [0, -40, 1.06], [0, -40, 1.04]),
];
const DIPS: [number, number, number][] = [T(2), T(7), T(9), T(13)].map((b) => [b - 12, b + 14, 0.1]);
const HITS: Hit[] = [T(0, 'iPhone'), T(6, 'przerobić'), T(11, 'płonącej'), T(14, 'Androida'), T(15, 'Windows')].map((t) => ({t: t / 30, kind: 'punch', amp: 0.55}));
const KH = keysFor(false);
const KV = keysFor(true);

export const Nk4: React.FC = () => (
	<Chapter card={<NkCard num={5} name="iPhone i płonąca platforma" year="2007" />}>
		<NkScene id="nk4" lines={LINES} vo="nk4_vo.wav" rooms={ROOMS} keys={KH} dips={DIPS} hits={HITS} />
	</Chapter>
);
export const Nk4S: React.FC = () => (
	<ShortOf keep={KEEP}>
		<NkScene v id="nk4" lines={LINES} vo="nk4_vo.wav" rooms={ROOMS} keys={KV} dips={DIPS} hits={HITS} />
	</ShortOf>
);
