// Hak, przerywnik (subskrypcja) i finał filmu „5 zdań, po których trudno powiedzieć nie” (tylko 16:9).
import React from 'react';
import {LINES as L0} from './nz0.gen';
import {LINES as LZ} from './nzz.gen';
import {LINES as L6} from './nz6.gen';
import {
	C, Rough, Txt, G, makeT, endOf, ip, pk, live, swing, prog, on, shots, hitsAt, Stage, Hero, IconBox, Aha, Say, Floor, Heart, Thought, Clock,
	RW, SC, GREY, type Shot, Row, Cursor, PriceTag, Padlock, Dots, Other,
} from './zkit';

const FL = 900;
const XS = [480, 720, 960, 1200, 1440];
const IconRow: React.FC<{f: number; a: number; y: number; lit?: number[]; s?: number}> = ({f, a, y, lit = [], s = 1}) => (
	<g>
		{XS.map((x, k) => (
			<G key={k} x={x} y={y} s={s * pk(f, a + k * 4) * (1 + 0.18 * (lit[k] ?? 0))}>
				{(lit[k] ?? 0) > 0 && <circle r={120} fill={SC[k]} opacity={0.3 * (lit[k] ?? 0)} />}
				<G x={-75} y={-75}>
					<IconBox i={k} />
				</G>
			</G>
		))}
	</g>
);
const PauseIcon: React.FC<{d?: number; seed?: number}> = ({d = 220, seed = 5700}) => (
	<g>
		<Rough shape={{t: 'circle', cx: 0, cy: 0, d}} o={{fill: SC[0], fillStyle: 'hachure', hachureGap: 10, strokeWidth: 7}} seed={seed} />
		<Rough shape={{t: 'rect', x: -d * 0.2, y: -d * 0.27, w: d * 0.13, h: d * 0.54}} o={{fill: C.ink, fillStyle: 'solid', strokeWidth: 4}} seed={seed + 1} />
		<Rough shape={{t: 'rect', x: d * 0.07, y: -d * 0.27, w: d * 0.13, h: d * 0.54}} o={{fill: C.ink, fillStyle: 'solid', strokeWidth: 4}} seed={seed + 2} />
	</g>
);

// =================== HAK ===================
const T0 = makeT(L0);
export const HAK_FRAMES = endOf(L0) + 24;
const Hak0: React.FC<{f: number}> = ({f}) => {
	const a = [T0(0, 'słowo'), T0(1, 'zdanie'), T0(2, 'dziwna')];
	const dbl = T0(3, 'podwoić');
	const yes = T0(3, 'tak');
	return (
		<g>
			<Floor x0={200} x1={1720} y={FL} />
			<Other x={290} y={FL} s={1.25} seed={5801} arms="reach" mood="smile" hair="long" />
			<Hero x={1540} y={FL} s={1.25} seed={540} mood={f >= yes ? 'smile' : f >= a[2] ? 'wow' : 'flat'} arms={f >= yes ? 'reach' : f >= a[2] ? 'shrug' : 'down'} look={-0.7} />
			{(
				<G x={480} y={300} s={Math.max(0.55, pk(f, -5)) * 1.3 * (1 + 0.12 * live(f, a[0] - 4, a[0] + 6, 4))}>
					<G x={-75} y={-75}>
						<IconBox i={0} />
					</G>
					<Txt text="słowo przed" x={0} y={150} size={52} color={GREY} draw={prog(f, a[0] - 4, 8)} seed={5710} />
				</G>
			)}
			{f >= a[1] - 4 && (
				<G x={960} y={300} s={pk(f, a[1] - 4) * 1.3}>
					<G x={-75} y={-75}>
						<IconBox i={1} />
					</G>
					<Txt text="zdanie po" x={0} y={150} size={52} color={GREY} seed={5711} />
				</G>
			)}
			{f >= a[2] - 4 && (
				<G x={1440} y={300} s={pk(f, a[2] - 4) * 1.1} r={8}>
					<PriceTag text="300 groszy" w={340} size={70} />
				</G>
			)}
			{f >= dbl - 6 && (
				<G x={960} y={700} s={0.9}>
					<G x={-360} y={-60}>
						<Dots n={10} cols={10} gap={80} r={24} col={(i) => (i < (f >= dbl ? 10 : 5) ? SC[3] : '#E6DCC6')} draw={prog(f, dbl - 6, 12)} />
					</G>
					{f >= yes - 4 && <Txt text="„tak” ×2" x={0} y={130} size={90} color={C.red} draw={prog(f, yes - 4, 10)} seed={5712} />}
				</G>
			)}
		</g>
	);
};
const Hak1: React.FC<{f: number}> = ({f}) => {
	const a = T0(4, '5') - 6;
	const lit = [0, 1, 2, 3, 4].map((k) => live(f, a + 10 + k * 8, a + 22 + k * 8, 4));
	const pl = [T0(5, 'ulicy'), T0(5, 'bibliotece'), T0(5, 'drzwiami')];
	return (
		<g>
			<Txt text="5 zdań" x={960} y={215} size={130} draw={prog(f, a, 12)} seed={5720} />
			<IconRow f={f} a={a} y={430} lit={lit} s={1.2} />
			{f >= T0(4) + 10 && f < T0(6) - 4 &&
				[0, 1, 2, 3, 4].map((k) => (
					<Other key={k} x={260 + ((k * 300 + f * 6) % 1500)} y={1000} s={0.95 * pk(f, T0(4) + 10 + k * 4)} seed={5810 + k * 9} walk={f + k * 5} arms="down" mood="smile" hair={k % 3 === 1 ? 'long' : k % 3 === 2 ? 'bun' : undefined} coat={k === 3} />
				))}
			{['ulica', 'biblioteka', 'drzwi domów'].map((t, k) =>
				f >= pl[k] - 4 && f < T0(6, 'rozpoznać') - 4 ? <Txt key={k} text={t} x={600 + k * 360} y={650} size={68} color={GREY} draw={prog(f, pl[k] - 4, 10)} seed={5721 + k} /> : null,
			)}
			{f >= T0(6) - 4 && f < T0(7) + 6 && <Aha x={960} y={1000} s={1} a={T0(6)} b={T0(6, 'rozpoznać')} until={T0(7) - 2} />}
			{f >= T0(7, 'jedna') - 6 && (
				<G x={960} y={830} s={pk(f, T0(7, 'jedna') - 6)}>
					<Thought w={560} h={200} tail={[0, 1]}>
						<Txt text="1 rzecz na 5" x={0} y={20} size={84} color={C.red} seed={5724} />
					</Thought>
				</G>
			)}
		</g>
	);
};
const HAK_SHOTS: Shot[] = [
	[0, 0, [0, -20, 1.06], [0, 0, 1]],
	[T0(3) + 4, 0, [0, 40, 1.0], [0, 0, 1], 20],
	[T0(4) + 4, 1, [0, 0, 1.0], [0, 0, 1], 16],
	[T0(7) + 6, 1, [0, 40, 1.04], [0, 0, 1], 18],
];
export const ZHak: React.FC = () => (
	<Stage beat lines={L0} vo="nz0_vo.wav" keys={shots(false, HAK_SHOTS)} hits={hitsAt([[T0(0, 'słowo'), 0.6], [T0(3, 'podwoić'), 0.7], [T0(4, '5'), 0.6]])}>
		{(f) => (
			<g>
				{on(f, 0, T0(4)) && <Hak0 f={f} />}
				{on(f, T0(4) - 14, 99999) && (
					<g transform={`translate(${RW} 0)`}>
						<Hak1 f={f} />
					</g>
				)}
			</g>
		)}
	</Stage>
);

// =================== PRZERYWNIK ===================
const TZ = makeT(LZ);
export const Z_FRAMES = endOf(LZ) + 24;
export const ZZ: React.FC = () => (
	<Stage lines={LZ} vo="nzz_vo.wav" keys={shots(false, [[0, 0, [0, 0, 1.05], [0, 0, 1]], [TZ(2), 0, [0, 40, 1.0], [0, 0, 1], 20]])} hits={hitsAt([[TZ(1, 'zasubskrybować') + 12, 0.6]])}>
		{(f) => {
			const btn = pk(f, TZ(1, 'zasubskrybować') - 6);
			const click = TZ(1, 'zasubskrybować') + 12;
			const cur = ip(f, TZ(1, 'zasubskrybować') - 6, click, 0, 1);
			const clicked = f >= click && f < TZ(2);
			const bo = TZ(1, 'bo');
			const no = TZ(2, 'Ale');
			return (
				<g>
					<G x={960} y={200} s={pk(f, 0)}>
						<PauseIcon d={180} />
					</G>
					<Txt text="krótka przerwa" x={960} y={400} size={90} draw={prog(f, 4, 14)} seed={5730} />
					{btn > 0 && (
						<G x={960} y={620} s={btn * (f >= click && f < click + 6 ? 0.92 : 1)}>
							<Rough shape={{t: 'rect', x: -260, y: -70, w: 520, h: 140}} o={{fill: clicked ? GREY : C.red, fillStyle: 'solid', strokeWidth: 6}} seed={5731} />
							<Txt text={clicked ? 'subskrybujesz ✓' : 'SUBSKRYBUJ'} x={0} y={24} size={72} color={C.paper} seed={5732} />
						</G>
					)}
					{f >= TZ(1, 'zasubskrybować') - 6 && f < TZ(2) && <Cursor x={1400 - cur * 360} y={900 - cur * 230} />}
					{f >= bo - 4 && (
						<G x={420} y={640} s={pk(f, bo - 4)} r={-6}>
							<Say x={0} y={0} text="bo 0 zł" size={64} tx={60} ty={110} color={C.red} seed={5733} />
						</G>
					)}
					{f >= no - 4 && (
						<G x={1500} y={700} s={pk(f, no - 4)} r={swing(f, no, 8)}>
							<Padlock open={1} s={1.1} />
							<Txt text="ale nie musisz" x={0} y={110} size={60} color={GREY} seed={5734} />
						</G>
					)}
				</g>
			);
		}}
	</Stage>
);

// =================== FINAŁ ===================
const T6 = makeT(L6);
export const FINAL_FRAMES = Math.max(endOf(L6) + 30, T6(15) + 640);
const LABELS = ['„bo”', '„ale nie musisz”', '„nawet grosz”', '„300 groszy”', '„to nie wszystko”'];
const Fin0: React.FC<{f: number}> = ({f}) => {
	const lit = [1, 2, 3, 4, 5].map((li) => live(f, T6(li) - 2, T6(li + 1) - 2, 6));
	const one = prog(f, T6(6, 'zanim') - 4, 10);
	return (
		<g>
			<Txt text="5 zdań" x={960} y={170} size={130} draw={prog(f, 0, 12)} seed={5740} />
			<IconRow f={f} a={0} y={430} lit={lit} s={1.25} />
			{[1, 2, 3, 4, 5].map((li, k) =>
				f >= T6(li) - 2 ? (
					<G key={k} x={XS[k]} y={k % 2 ? 640 : 720} s={pk(f, T6(li) - 2)}>
						<Txt text={LABELS[k]} x={0} y={0} size={48} color={C.ink} seed={5741 + k} />
					</G>
				) : null,
			)}
			{one > 0 && (
				<G x={960} y={900} s={one}>
					<Txt text="wspólne: zanim zdążysz pomyśleć" x={0} y={0} size={72} color={C.red} seed={5750} />
				</G>
			)}
		</g>
	);
};
const Fin1: React.FC<{f: number}> = ({f}) => {
	const pause = T6(8);
	const sec = T6(9, 'sekund');
	const q = T6(10, 'zgodziłbym');
	return (
		<g>
			<Floor x0={300} x1={1620} y={FL} />
			<Hero x={560} y={FL} s={1.4} seed={540} arms={f >= pause ? 'hips' : 'down'} mood={f >= T6(11) ? 'smile' : 'flat'} />
			{f >= pause - 4 && f < T6(10) + 6 && (
				<G x={1280} y={420} s={pk(f, pause - 4) * 1.3}>
					<PauseIcon d={260} />
				</G>
			)}
			{f >= sec - 4 && f < T6(10) + 6 && (
				<G x={1280} y={760} s={pk(f, sec - 4) * 0.8}>
					<Clock r={100} h={12} m={(f - sec) * 0.4} bells={false} />
				</G>
			)}
			{f >= q - 8 && (
				<G x={1200} y={300} s={pk(f, q - 8)}>
					<Thought w={880} h={250} tail={[-0.8, 1]}>
						<Txt text="zgodziłbym się, gdyby" x={0} y={-10} size={70} seed={5760} />
						<Txt text="poprosił wprost?" x={0} y={74} size={70} color={C.red} draw={prog(f, T6(10, 'wprost') - 4, 10)} seed={5761} />
					</Thought>
				</G>
			)}
			{f >= T6(11) - 4 && (
				<G x={1100} y={680}>
					<Row text="tak: zgódź się" p={prog(f, T6(11, 'tak'), 8)} size={60} seed={5762} />
				</G>
			)}
			{f >= T6(12) - 4 && (
				<G x={1100} y={800}>
					<Row text="nie: masz prawo odmówić" p={prog(f, T6(12, 'nie'), 8)} size={60} seed={5765} />
				</G>
			)}
		</g>
	);
};
const Fin2: React.FC<{f: number}> = ({f}) => {
	const blink = (k: number) => (f >= T6(13, 'najczęściej') ? 1 + 0.12 * Math.max(0, Math.sin((f - T6(13, 'najczęściej') - k * 6) / 4)) : 1);
	return (
		<g>
			<Txt text="które słyszysz najczęściej?" x={960} y={260} size={100} draw={prog(f, T6(13) - 2, 16)} seed={5770} />
			{XS.map((x, k) => (
				<G key={k} x={x} y={560} s={pk(f, T6(13) + k * 4) * blink(k)}>
					<G x={-75} y={-75}>
						<IconBox i={k} />
					</G>
					<Txt text={`${k + 1}`} x={0} y={140} size={70} color={GREY} seed={5771 + k} />
				</G>
			))}
			{f >= T6(14) - 4 && (
				<G x={960} y={880} s={pk(f, T6(14) - 4)}>
					<Say x={0} y={0} text="napisz w komentarzu: numer" size={60} tx={-120} ty={100} seed={5780} />
				</G>
			)}
		</g>
	);
};
const Fin3: React.FC<{f: number}> = ({f}) => {
	const a = T6(15);
	const p = prog(f, a, 16);
	const breathe = Math.sin(f / 30) * 6;
	return (
		<g>
			<Txt text="5 sztuczek przy kasie →" x={560} y={240} size={64} draw={prog(f, a + 4, 16)} seed={5790} />
			<Rough shape={{t: 'rect', x: 180, y: 300, w: 760, h: 428}} o={{stroke: GREY, strokeWidth: 6, strokeLineDash: [20, 14]}} draw={p} seed={5791} />
			<Rough shape={{t: 'circle', cx: 1400, cy: 514, d: 330}} o={{stroke: GREY, strokeWidth: 6, strokeLineDash: [20, 14]}} draw={p} seed={5792} />
			<Txt text="subskrybuj" x={1400} y={760} size={70} color={C.red} draw={prog(f, a + 10, 14)} seed={5793} />
			<Hero x={1680} y={1000} s={0.8} seed={540} mood="smile" arms="wave" opacity={p} />
			<G x={560} y={830} o={p}>
				<Txt text="Psychorożek" x={0} y={0} size={60} color={GREY} seed={5794} />
			</G>
			<G x={1680} y={300 + breathe} s={0.8} o={p}>
				<Heart s={0.6} />
			</G>
		</g>
	);
};
const FIN_SHOTS: Shot[] = [
	[0, 0, [0, 0, 1.0], [0, 0, 1]],
	[T6(6) + 10, 0, [0, 0, 1.04], [0, 0, 1], 40],
	[T6(8) - 2, 1, [0, 0, 1.0], [0, 0, 1], 16],
	[T6(13) + 2, 2, [0, 0, 1.0], [0, 0, 1], 16],
	[T6(15) + 6, 3, [0, 0, 1.0], [0, 0, 1], 16],
];
export const ZFinal: React.FC = () => (
	<Stage beat lines={L6} vo="nz6_vo.wav" keys={shots(false, FIN_SHOTS)} hits={hitsAt([[T6(8), 0.7], [T6(12, 'odmówić'), 0.5]])}>
		{(f) => (
			<g>
				{on(f, 0, T6(8)) && <Fin0 f={f} />}
				{on(f, T6(8) - 16, T6(13)) && (
					<g transform={`translate(${RW} 0)`}>
						<Fin1 f={f} />
					</g>
				)}
				{on(f, T6(13) - 14, T6(15)) && (
					<g transform={`translate(${2 * RW} 0)`}>
						<Fin2 f={f} />
					</g>
				)}
				{on(f, T6(15) - 14, 99999) && (
					<g transform={`translate(${3 * RW} 0)`}>
						<Fin3 f={f} />
					</g>
				)}
			</g>
		)}
	</Stage>
);
