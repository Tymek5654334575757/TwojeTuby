// Hak, przerywnik (subskrypcja) i finał filmu „5 sztuczek, przez które płacisz więcej” (tylko 16:9).
import React from 'react';
import {LINES as L0} from './pl0.gen';
import {LINES as LZ} from './plz.gen';
import {LINES as L6} from './pl6.gen';
import {
	C, Rough, Txt, G, makeT, endOf, ip, pk, live, swing, prog, on, shots, hitsAt, Stage, Hero, IconBox, Puppeteer, Aha, Say, Floor, Heart, Thought,
	RW, SC, GREY, type Shot, type Str, Win, Row, Receipt, Btn, Cursor, Sign, PriceTag,
} from './pkit';

const FL = 900;
const strs = (p: number[], extra: Partial<Str>[] = []): Str[] =>
	(['head', 'l', 'r', 'lf', 'rf'] as const).map((at, k) => ({c: SC[k], at, p: p[k] ?? 0, dx: [0, -30, 30, -20, 20][k], ...(extra[k] ?? {})}));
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

// =================== HAK ===================
const T0 = makeT(L0);
export const HAK_FRAMES = endOf(L0) + 24;
const Hak0: React.FC<{f: number}> = ({f}) => {
	const a = [T0(0, 'Okienko'), T0(1, 'Napis'), T0(2, 'Opłata')];
	const inno = T0(3, 'niewinnie');
	const more = T0(4, 'płacisz');
	const str = prog(f, more - 4, 20);
	return (
		<g>
			<Floor x0={200} x1={1720} y={FL} />
			<G x={1240} y={420} s={pk(f, a[0] - 6)}>
				<Win w={760} h={560} title="koszyk">
					<G x={-320} y={-150}>
						<Row text="ubezpieczenie +19 zł" p={prog(f, a[0], 8)} size={50} />
					</G>
					{f >= a[1] - 4 && (
						<G x={-60} y={-30} s={pk(f, a[1] - 4)} r={-4}>
							<Sign text="wszyscy już kupili!" size={50} fill={C.yellow} color={C.ink} />
						</G>
					)}
					{f >= a[2] - 4 && (
						<G x={-320} y={100}>
							<Row text="opłata serwisowa +25 zł" p={prog(f, a[2], 8)} size={50} color={C.red} />
						</G>
					)}
					<G x={200} y={210}>
						<Btn text="zapłać" size={56} />
					</G>
				</Win>
			</G>
			<Hero x={520} y={FL} s={1.4} seed={540} mood={f >= more ? 'worry' : 'smile'} arms="point" strings={strs([str, str, str, str, str])} top={-90} />
			{f >= inno - 4 && f < more && <Txt text="niewinne?" x={520} y={260} size={100} color={C.blue} draw={prog(f, inno - 4, 10)} seed={3900} />}
			{f >= more - 2 && (
				<G x={520} y={-60 + 120 * prog(f, more - 2, 14)} o={0.9}>
					<Puppeteer w={420} />
				</G>
			)}
		</g>
	);
};
const Hak1: React.FC<{f: number}> = ({f}) => {
	const a = T0(5, '5') - 6;
	const lit = [0, 1, 2, 3, 4].map((k) => live(f, a + 10 + k * 8, a + 22 + k * 8, 4));
	return (
		<g>
			<Txt text="5 sztuczek" x={960} y={150} size={120} draw={prog(f, a, 12)} seed={3910} />
			<IconRow f={f} a={a} y={400} lit={lit} s={1.2} />
			{f >= T0(5, 'milionach') - 6 && <Txt text="sprawdzone na tysiącach i milionach ludzi" x={960} y={640} size={68} color={GREY} draw={prog(f, T0(5, 'milionach') - 6, 14)} seed={3911} />}
			{f >= T0(6) - 4 && f < T0(7) + 6 && <Aha x={960} y={1000} s={1} a={T0(6)} b={T0(6, 'rozpoznać')} until={T0(7) - 2} />}
			{f >= T0(7, 'pytanie') - 6 && (
				<G x={960} y={820} s={pk(f, T0(7, 'pytanie') - 6)}>
					<Thought w={520} h={200} tail={[0, 1]}>
						<Txt text="1 pytanie" x={0} y={20} size={90} color={C.red} seed={3912} />
					</Thought>
				</G>
			)}
		</g>
	);
};
const HAK_SHOTS: Shot[] = [
	[0, 0, [0, -20, 1.06], [0, 0, 1]],
	[T0(4) + 4, 0, [0, -20, 1.0], [0, 0, 1], 20],
	[T0(5) + 4, 1, [0, 0, 1.0], [0, 0, 1], 16],
	[T0(7) + 6, 1, [0, 40, 1.04], [0, 0, 1], 18],
];
export const PlHak: React.FC = () => (
	<Stage lines={L0} vo="pl0_vo.wav" keys={shots(false, HAK_SHOTS)} hits={hitsAt([[T0(0, 'Okienko'), 0.6], [T0(4, 'płacisz'), 0.7], [T0(5, '5'), 0.6]])}>
		{(f) => (
			<g>
				{on(f, 0, T0(5)) && <Hak0 f={f} />}
				{on(f, T0(5) - 14, 99999) && (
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
export const Z_FRAMES = endOf(LZ) + 20;
export const PlZ: React.FC = () => (
	<Stage lines={LZ} vo="plz_vo.wav" keys={shots(false, [[0, 0, [0, 0, 1.05], [0, 0, 1]], [TZ(3), 0, [0, 40, 1.0], [0, 0, 1], 20]])} hits={hitsAt([[TZ(2, 'zasubskrybuj') + 12, 0.6]])}>
		{(f) => {
			const btn = pk(f, TZ(2, 'zasubskrybuj') - 6);
			const click = TZ(2, 'zasubskrybuj') + 12;
			const cur = ip(f, TZ(2, 'zasubskrybuj') - 6, click, 0, 1);
			const clicked = f >= click;
			const fees = prog(f, TZ(1, 'opłat') - 6, 12);
			const free = pk(f, TZ(3, 'nic') - 4);
			return (
				<g>
					<G x={960} y={200} s={pk(f, 0)}>
						<Rough shape={{t: 'rect', x: -60, y: -70, w: 40, h: 140}} o={{fill: C.ink, fillStyle: 'solid', strokeWidth: 5}} seed={3931} />
						<Rough shape={{t: 'rect', x: 20, y: -70, w: 40, h: 140}} o={{fill: C.ink, fillStyle: 'solid', strokeWidth: 5}} seed={3932} />
					</G>
					<Txt text="krótka przerwa" x={960} y={370} size={90} draw={prog(f, 4, 14)} seed={3933} />
					{fees > 0 && (
						<G x={420} y={640} s={fees * 0.9}>
							<Receipt w={420} rows={[['subskrypcja', '0 zł', 1], ['opłaty', '0 zł', 1]]} total="0 zł" totalP={fees} />
						</G>
					)}
					{btn > 0 && (
						<G x={1080} y={620} s={btn * (clicked && f < click + 6 ? 0.92 : 1)}>
							<Rough shape={{t: 'rect', x: -260, y: -70, w: 520, h: 140}} o={{fill: clicked ? GREY : C.red, fillStyle: 'solid', strokeWidth: 6}} seed={3934} />
							<Txt text={clicked ? 'subskrybujesz ✓' : 'SUBSKRYBUJ'} x={0} y={24} size={72} color={C.paper} seed={3935} />
						</G>
					)}
					{f >= TZ(2, 'zasubskrybuj') - 6 && f < TZ(3) + 20 && <Cursor x={1500 - cur * 380} y={900 - cur * 230} />}
					{free > 0 && (
						<G x={1540} y={420} s={free} r={10 + swing(f, TZ(3, 'nic'), 8)}>
							<PriceTag text="0 zł" w={240} size={90} />
						</G>
					)}
				</g>
			);
		}}
	</Stage>
);

// =================== FINAŁ ===================
const T6 = makeT(L6);
export const FINAL_FRAMES = Math.max(endOf(L6) + 30, T6(12) + 640);
const LABELS = ['zaznaczone za ciebie', 'wszyscy kupili', 'opłata przy kasie', 'karta nie boli', 'trudno wyjść'];
const Fin0: React.FC<{f: number}> = ({f}) => {
	const lit = [1, 2, 3, 4, 5].map((li) => live(f, T6(li) - 2, T6(li + 1) - 2, 6));
	const one = prog(f, T6(6, 'jedno') - 4, 10);
	return (
		<g>
			<Txt text="5 sztuczek" x={960} y={170} size={120} draw={prog(f, 0, 12)} seed={3950} />
			<IconRow f={f} a={0} y={430} lit={lit} s={1.25} />
			{[1, 2, 3, 4, 5].map((li, k) =>
				f >= T6(li) - 2 ? (
					<G key={k} x={XS[k]} y={k % 2 ? 640 : 720} s={pk(f, T6(li) - 2)}>
						<Txt text={LABELS[k]} x={0} y={0} size={46} color={k === 4 ? C.red : C.ink} seed={3951 + k} />
					</G>
				) : null,
			)}
			{one > 0 && (
				<G x={960} y={900} s={one}>
					<Txt text="wspólne: brak chwili na myślenie" x={0} y={0} size={72} color={C.red} seed={3960} />
				</G>
			)}
		</g>
	);
};
const Fin1: React.FC<{f: number}> = ({f}) => {
	const q1 = T6(8, 'kosztuje');
	const q2 = T6(8, 'wybrał');
	const snaps = [0, 1, 2, 3, 4].map((k) => prog(f, T6(9, 'zapłać') - 6 + k * 4, 14));
	return (
		<g>
			<Floor x0={300} x1={1620} y={FL} />
			<Hero x={620} y={FL} s={1.4} seed={540} arms="point" mood={f >= T6(9) ? 'smile' : 'flat'} strings={strs([1, 1, 1, 1, 1], snaps.map((s) => ({snap: s})))} />
			<G x={1280} y={560} s={pk(f, T6(7) - 4) * 0.9}>
				<Win w={640} h={420} title="koszyk">
					<G x={0} y={60}>
						<Btn text="zapłać" size={70} press={f >= T6(9, 'zapłać') && f < T6(9, 'zapłać') + 6 ? 1 : 0} />
					</G>
				</Win>
			</G>
			{f >= q1 - 8 && (
				<G x={960} y={170}>
					<Txt text="ile to naprawdę kosztuje" x={0} y={0} size={86} draw={prog(f, q1 - 8, 16)} seed={3970} />
					{f >= q2 - 6 && <Txt text="i kto to wybrał?" x={0} y={100} size={86} color={C.red} draw={prog(f, q2 - 6, 12)} seed={3971} />}
				</G>
			)}
		</g>
	);
};
const Fin2: React.FC<{f: number}> = ({f}) => {
	const blink = (k: number) => (f >= T6(10, 'złapała') ? 1 + 0.12 * Math.max(0, Math.sin((f - T6(10, 'złapała') - k * 6) / 4)) : 1);
	return (
		<g>
			<Txt text="która złapała cię ostatnio?" x={960} y={260} size={100} draw={prog(f, T6(10) - 2, 16)} seed={3980} />
			{XS.map((x, k) => (
				<G key={k} x={x} y={560} s={pk(f, T6(10) + k * 4) * blink(k)}>
					<G x={-75} y={-75}>
						<IconBox i={k} />
					</G>
					<Txt text={`${k + 1}`} x={0} y={140} size={70} color={GREY} seed={3981 + k} />
				</G>
			))}
			{f >= T6(11) - 4 && (
				<G x={960} y={880} s={pk(f, T6(11) - 4)}>
					<Say x={0} y={0} text="napisz w komentarzu: numer" size={60} tx={-120} ty={100} seed={3990} />
				</G>
			)}
		</g>
	);
};
const Fin3: React.FC<{f: number}> = ({f}) => {
	const a = T6(12);
	const p = prog(f, a, 16);
	const breathe = Math.sin(f / 30) * 6;
	return (
		<g>
			<Txt text="5 sztuczek w sklepie →" x={560} y={240} size={64} draw={prog(f, a + 4, 16)} seed={4000} />
			<Rough shape={{t: 'rect', x: 180, y: 300, w: 760, h: 428}} o={{stroke: GREY, strokeWidth: 6, strokeLineDash: [20, 14]}} draw={p} seed={4001} />
			<Rough shape={{t: 'circle', cx: 1400, cy: 514, d: 330}} o={{stroke: GREY, strokeWidth: 6, strokeLineDash: [20, 14]}} draw={p} seed={4002} />
			<Txt text="subskrybuj" x={1400} y={760} size={70} color={C.red} draw={prog(f, a + 10, 14)} seed={4003} />
			<Hero x={1680} y={1000} s={0.8} seed={540} mood="smile" arms="wave" opacity={p} />
			<G x={960} y={930} o={p}>
				<Txt text="Psychorożek" x={0} y={0} size={60} color={GREY} seed={4004} />
			</G>
			<G x={1680} y={300 + breathe} s={0.8} o={p}>
				<Heart s={0.6} />
			</G>
		</g>
	);
};
const FIN_SHOTS: Shot[] = [
	[0, 0, [0, 0, 1.0], [0, 0, 1]],
	[T6(5) + 30, 0, [0, 0, 1.04], [0, 0, 1], 60],
	[T6(7) + 4, 1, [0, 0, 1.0], [0, 0, 1], 16],
	[T6(10) + 4, 2, [0, 0, 1.0], [0, 0, 1], 16],
	[T6(12) + 6, 3, [0, 0, 1.0], [0, 0, 1], 16],
];
export const PlFinal: React.FC = () => (
	<Stage lines={L6} vo="pl6_vo.wav" keys={shots(false, FIN_SHOTS)} hits={hitsAt([[T6(8, 'kosztuje'), 0.5], [T6(9, 'zapłać'), 0.6]])}>
		{(f) => (
			<g>
				{on(f, 0, T6(7)) && <Fin0 f={f} />}
				{on(f, T6(7) - 14, T6(10)) && (
					<g transform={`translate(${RW} 0)`}>
						<Fin1 f={f} />
					</g>
				)}
				{on(f, T6(10) - 14, T6(12)) && (
					<g transform={`translate(${2 * RW} 0)`}>
						<Fin2 f={f} />
					</g>
				)}
				{on(f, T6(12) - 14, 99999) && (
					<g transform={`translate(${3 * RW} 0)`}>
						<Fin3 f={f} />
					</g>
				)}
			</g>
		)}
	</Stage>
);
