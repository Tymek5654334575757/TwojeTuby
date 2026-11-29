// Hak, przerywnik (subskrypcja) i finał filmu „5 sztuczek w sklepie” (tylko 16:9).
import React from 'react';
import {LINES as L0} from './sk0.gen';
import {LINES as LZ} from './skz.gen';
import {LINES as L6} from './sk6.gen';
import {
	C, Rough, Txt, G, makeT, endOf, ip, pk, live, swing, prog, on, shots, hitsAt, Stage, Hero, IconBox, PriceTag, Puppeteer, Calendar, Aha, Stamp, Check,
	Say, Floor, Heart, Dots, Dress, Basket, Shelf, Speaker, Note, Sign, RW, SC, GREY, LIGHT, type Shot, type Str,
} from './skit';

const FL = 900;
const strs = (p: number[], extra: Partial<Str>[] = []): Str[] =>
	(['head', 'l', 'r', 'lf', 'rf'] as const).map((at, k) => ({c: SC[k], at, p: p[k] ?? 0, dx: [0, -30, 30, -20, 20][k], ...(extra[k] ?? {})}));
const XS = [480, 720, 960, 1200, 1440];
const Row: React.FC<{f: number; a: number; y: number; lit?: number[]; s?: number}> = ({f, a, y, lit = [], s = 1}) => (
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
	const str = prog(f, T0(1, 'wybrał') - 4, 20);
	const pup = prog(f, T0(1, 'wszedłeś') - 6, 14);
	const it = (w: string) => pk(f, T0(1, w) - 4);
	const mine = live(f, T0(0, 'twoja') - 6, T0(1) + 10, 8);
	return (
		<g>
			<Floor x0={200} x1={1720} y={FL} />
			<G x={260} y={620} s={it('półkę') * 1}>
				<Shelf w={420} />
			</G>
			<G x={470} y={540} s={it('półkę') * 0.9}>
				<PriceTag text="9,99" w={200} size={66} />
			</G>
			<G x={1450} y={330} s={it('cenę') * 1.2} r={8}>
				<PriceTag text="39,99 zł" w={320} size={80} />
			</G>
			<G x={1520} y={620} s={it('muzykę') * 1.1}>
				<Speaker f={f} />
			</G>
			{it('muzykę') > 0 && (
				<G x={1620} y={560} s={0.5} o={0.8}>
					<Note />
				</G>
			)}
			<Hero x={960} y={FL} s={1.5} seed={540} walk={f < T0(1) ? f : undefined} arms="hold" hands={[[-40, -150], [50, -150]]} mood={mine > 0.5 ? 'smile' : 'flat'} strings={strs([str, str, str, str, str])} top={-90}>
				<G x={5} y={-120} s={0.55}>
					<Basket w={260} />
				</G>
			</Hero>
			{mine > 0 && (
				<G x={960} y={250} o={mine}>
					<Txt text="mój wybór" x={0} y={0} size={110} seed={2400} />
				</G>
			)}
			{pup > 0 && (
				<G x={960} y={-60 + 120 * pup} o={pup * 0.9}>
					<Puppeteer w={420} />
				</G>
			)}
		</g>
	);
};
const Hak1: React.FC<{f: number}> = ({f}) => {
	const a = T0(2, 'pięć') - 6;
	const lit = [live(f, T0(3) - 4, T0(4) - 2, 6), 0, live(f, T0(4) - 4, T0(5) - 2, 6), 0, live(f, T0(6) - 4, 99999, 6)];
	const dress = live(f, T0(3, 'sukienka') - 4, T0(4) - 2, 8);
	const cent = live(f, T0(4, 'cent') - 4, T0(5) - 2, 8);
	const sw = prog(f, T0(4, 'czterech') - 4, 16);
	const cal = prog(f, T0(6, 'inaczej') - 4, 12);
	return (
		<g>
			<Row f={f} a={a} y={320} lit={lit} s={1.2} />
			<Txt text="5 sztuczek" x={960} y={130} size={110} draw={prog(f, T0(2, 'pięć') - 4, 12)} seed={2410} />
			{f >= T0(2, 'klientach') - 6 && f < T0(3) && <Txt text="sprawdzone na prawdziwych klientach" x={960} y={560} size={70} color={GREY} draw={prog(f, T0(2, 'klientach') - 6, 14)} seed={2411} />}
			{dress > 0 && (
				<g opacity={dress}>
					<G x={720} y={720} s={1.3}>
						<Dress />
					</G>
					<G x={1020} y={640} s={0.9} r={-6}>
						<PriceTag text="34 $" w={220} size={76} />
					</G>
					<G x={1260} y={760} s={1.1} r={6}>
						<PriceTag text="39 $" w={220} size={76} fill={C.yellow} />
					</G>
					{f >= T0(3, 'lepiej') && <Txt text="lepiej!" x={1460} y={700} size={80} color={C.red} draw={prog(f, T0(3, 'lepiej') - 2, 10)} seed={2412} />}
				</g>
			)}
			{cent > 0 && (
				<g opacity={cent}>
					<G x={600} y={720} s={1.1}>
						<PriceTag text="1 ¢" w={200} size={84} />
					</G>
					<G x={900} y={620}>
						<Dots n={10} cols={5} gap={90} r={30} col={(i) => (i < 4 && sw > i / 4 ? SC[2] : C.yellow)} />
					</G>
					{sw > 0.5 && <Txt text="4 na 10" x={1560} y={760} size={90} color={C.red} seed={2413} />}
				</g>
			)}
			{f >= T0(5) - 4 && f < T0(6) + 4 && <Aha x={960} y={980} s={1.1} a={T0(5)} b={T0(5, 'rozpoznać')} until={T0(6) - 2} />}
			{cal > 0 && (
				<G x={1100} y={700} s={cal}>
					<Calendar top="za darmo" big="30 dni" w={300} />
					<Txt text="?" x={260} y={20} size={200} color={C.blue} seed={2414} />
				</G>
			)}
		</g>
	);
};
const HAK_SHOTS: Shot[] = [
	[0, 0, [0, -40, 1.1], [0, 0, 1]],
	[T0(1) + 4, 0, [0, -20, 1.0], [0, 0, 1], 20],
	[T0(2) + 4, 1, [0, 0, 1.0], [0, 0, 1], 16],
	[T0(5) + 4, 1, [0, 60, 1.04], [0, 0, 1], 18],
	[T0(6) + 6, 1, [0, 0, 1.0], [0, 0, 1], 16],
];
export const SkHak: React.FC = () => (
	<Stage lines={L0} vo="sk0_vo.wav" keys={shots(false, HAK_SHOTS)} hits={hitsAt([[T0(1, 'wybrał'), 0.7], [T0(2, 'pięć'), 0.6], [T0(4, 'cent'), 0.6], [T0(6, '30 dni'), 0.7]])}>
		{(f) => (
			<g>
				{on(f, 0, T0(2)) && <Hak0 f={f} />}
				{on(f, T0(2) - 14, 99999) && (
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
export const SkZ: React.FC = () => (
	<Stage lines={LZ} vo="skz_vo.wav" keys={shots(false, [[0, 0, [0, 0, 1.05], [0, 0, 1]], [TZ(3), 0, [0, 40, 1.0], [0, 0, 1], 20]])} hits={hitsAt([[TZ(1, 'zasubskrybuj') + 12, 0.6]])}>
		{(f) => {
			const btn = pk(f, TZ(1, 'zasubskrybuj') - 6);
			const click = TZ(1, 'zasubskrybuj') + 12;
			const cur = ip(f, TZ(1, 'zasubskrybuj') - 6, click, 0, 1);
			const clicked = f >= click;
			const free = pk(f, TZ(2, 'darmo') - 4);
			const ok = prog(f, TZ(3, 'sztuczki') - 4, 10);
			return (
				<g>
					<G x={960} y={230} s={pk(f, 0)}>
						<Rough shape={{t: 'rect', x: -60, y: -70, w: 40, h: 140}} o={{fill: C.ink, fillStyle: 'solid', strokeWidth: 5}} seed={2431} />
						<Rough shape={{t: 'rect', x: 20, y: -70, w: 40, h: 140}} o={{fill: C.ink, fillStyle: 'solid', strokeWidth: 5}} seed={2432} />
					</G>
					<Txt text="krótka przerwa" x={960} y={400} size={90} draw={prog(f, 4, 14)} seed={2433} />
					{btn > 0 && (
						<G x={960} y={620} s={btn * (clicked && f < click + 6 ? 0.92 : 1)}>
							<Rough shape={{t: 'rect', x: -260, y: -70, w: 520, h: 140}} o={{fill: clicked ? GREY : C.red, fillStyle: 'solid', strokeWidth: 6}} seed={2434} />
							<Txt text={clicked ? 'subskrybujesz ✓' : 'SUBSKRYBUJ'} x={0} y={24} size={72} color={C.paper} seed={2435} />
						</G>
					)}
					{f >= TZ(1, 'zasubskrybuj') - 6 && f < TZ(2) + 20 && (
						<G x={1400 - cur * 380} y={900 - cur * 230}>
							<path d="M 0 0 L 0 70 L 18 54 L 32 84 L 44 78 L 30 50 L 54 50 Z" fill={C.paper} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
						</G>
					)}
					{free > 0 && (
						<G x={1420} y={560} s={free} r={10 + swing(f, TZ(2, 'darmo'), 8)}>
							<PriceTag text="0 zł" w={240} size={90} />
						</G>
					)}
					{ok > 0 && (
						<G x={960} y={880}>
							<Check ok draw={ok} />
							<Txt text="bez sztuczki" x={0} y={110} size={64} color={GREY} draw={ok} seed={2436} />
						</G>
					)}
				</g>
			);
		}}
	</Stage>
);

// =================== FINAŁ ===================
const T6 = makeT(L6);
export const FINAL_FRAMES = Math.max(endOf(L6) + 30, T6(13) + 600);
const LABELS = ['9 → skraca cenę', 'wabik → okazja', 'gratis → bez liczenia', 'muzyka → skojarzenie', 'moje → cenniejsze'];
const Fin0: React.FC<{f: number}> = ({f}) => {
	const lit = [1, 2, 3, 4, 5].map((li) => live(f, T6(li) - 2, T6(li + 1) - 2, 6));
	const legal = prog(f, T6(6, 'zakazana') - 4, 10);
	const fast = prog(f, T6(7, 'szybciej') - 4, 10);
	return (
		<g>
			<Txt text="jeden wzór" x={960} y={170} size={120} draw={prog(f, T6(0, 'wzór') - 4, 12)} seed={2450} />
			<Row f={f} a={0} y={430} lit={lit} s={1.25} />
			{[1, 2, 3, 4, 5].map((li, k) =>
				f >= T6(li) - 2 ? (
					<G key={k} x={XS[k]} y={k % 2 ? 640 : 720} s={pk(f, T6(li) - 2)}>
						<Txt text={LABELS[k]} x={0} y={0} size={52} color={k === 4 ? C.red : C.ink} seed={2451 + k} />
					</G>
				) : null,
			)}
			{legal > 0 && (
				<G x={700} y={900} s={legal}>
					<Txt text="wszystkie legalne" x={0} y={0} size={72} color={GREY} seed={2460} />
				</G>
			)}
			{fast > 0 && (
				<G x={1300} y={900} s={fast}>
					<Txt text="szybsze niż myśl" x={0} y={0} size={72} color={C.red} seed={2461} />
				</G>
			)}
		</g>
	);
};
const BEZ = ['ustawił', 'dodał', 'zagrał'];
const Fin1: React.FC<{f: number}> = ({f}) => {
	const q = prog(f, T6(8, 'czy') - 4, 30);
	const snaps = [0, 1, 2, 3, 4].map((k) => prog(f, T6(8, BEZ[Math.min(2, Math.floor(k * 0.6))]) - 2 + (k % 2) * 4, 14));
	const yes = prog(f, T6(9, 'wybór') - 6, 12);
	const pup = live(f, T6(10, 'czyjaś') - 6, T6(11) - 4, 6);
	return (
		<g>
			<Floor x0={300} x1={1620} y={FL} />
			<G x={1350} y={FL} s={pk(f, T6(8, 'kasą') - 4)}>
				<Rough shape={{t: 'rect', x: -200, y: -260, w: 400, h: 260}} o={{fill: LIGHT, fillStyle: 'hachure', hachureGap: 12, strokeWidth: 7}} seed={2470} />
				<Rough shape={{t: 'rect', x: -120, y: -380, w: 200, h: 110}} o={{fill: C.paper, fillStyle: 'solid', strokeWidth: 6}} seed={2471} />
				<Txt text="kasa" x={-20} y={-310} size={56} seed={2472} />
			</G>
			<Hero x={760} y={FL} s={1.4} seed={540} arms="hold" hands={[[-40, -150], [50, -150]]} mood={yes > 0.5 ? 'smile' : 'flat'} strings={strs([1, 1, 1, 1, 1], snaps.map((s) => ({snap: s})))}>
				<G x={5} y={-120} s={0.55}>
					<Basket w={260} />
				</G>
			</Hero>
			{q > 0 && f < T6(9) && (
				<G x={960} y={200}>
					<Txt text="czy kupiłbym to samo i za tyle samo," x={0} y={0} size={78} draw={q} seed={2473} />
					<Txt text="gdyby nikt niczego nie ustawił?" x={0} y={96} size={78} color={C.red} draw={prog(f, T6(8, 'gdyby') - 4, 30)} seed={2474} />
				</G>
			)}
			{yes > 0 && (
				<G x={960} y={230} s={pk(f, T6(9, 'wybór') - 6)} o={1 - prog(f, T6(10) - 4, 8)}>
					<Txt text="„tak” → twój wybór" x={0} y={0} size={96} color={SC[3]} seed={2475} />
				</G>
			)}
			{f >= T6(10) - 2 && f < T6(11) && <Txt text="„nie” → czyjaś sztuczka" x={960} y={380} size={86} color={C.red} draw={prog(f, T6(10) - 2, 12)} seed={2476} />}
			{pup > 0 && (
				<G x={760} y={-40 + 140 * pup} o={pup * 0.85}>
					<Puppeteer w={380} />
				</G>
			)}
		</g>
	);
};
const Fin2: React.FC<{f: number}> = ({f}) => {
	const blink = (k: number) => (f >= T6(11, 'złapała') ? 1 + 0.12 * Math.max(0, Math.sin((f - T6(11, 'złapała') - k * 6) / 4)) : 1);
	return (
		<g>
			<Txt text="która złapała cię ostatnio?" x={960} y={260} size={100} draw={prog(f, T6(11) - 2, 16)} seed={2480} />
			{XS.map((x, k) => (
				<G key={k} x={x} y={560} s={pk(f, T6(11) + k * 4) * blink(k)}>
					<G x={-75} y={-75}>
						<IconBox i={k} />
					</G>
					<Txt text={`${k + 1}`} x={0} y={140} size={70} color={GREY} seed={2481 + k} />
				</G>
			))}
			{f >= T6(12) - 4 && (
				<G x={960} y={880} s={pk(f, T6(12) - 4)}>
					<Say x={0} y={0} text="napisz w komentarzu: numer" size={60} tx={-120} ty={100} seed={2490} />
				</G>
			)}
		</g>
	);
};
// Plansza końcowa: miejsce na film po lewej, subskrypcja po prawej (elementy dodaje się w YouTube Studio).
const Fin3: React.FC<{f: number}> = ({f}) => {
	const a = T6(13);
	const p = prog(f, a, 16);
	const breathe = Math.sin(f / 30) * 6;
	return (
		<g>
			<Txt text="5 manipulacji z codziennego życia →" x={560} y={240} size={64} draw={prog(f, a + 4, 16)} seed={2500} />
			<Rough shape={{t: 'rect', x: 180, y: 300, w: 760, h: 428}} o={{stroke: GREY, strokeWidth: 6, strokeLineDash: [20, 14]}} draw={p} seed={2501} />
			<Rough shape={{t: 'circle', cx: 1400, cy: 514, d: 330}} o={{stroke: GREY, strokeWidth: 6, strokeLineDash: [20, 14]}} draw={p} seed={2502} />
			<Txt text="subskrybuj" x={1400} y={760} size={70} color={C.red} draw={prog(f, a + 10, 14)} seed={2503} />
			<Hero x={1680} y={1000} s={0.8} seed={540} mood="smile" arms="wave" opacity={p} />
			<G x={960} y={930} o={p}>
				<Txt text="Psychorożek" x={0} y={0} size={60} color={GREY} seed={2504} />
			</G>
			<G x={1680} y={300 + breathe} s={0.8} o={p}>
				<Heart s={0.6} />
			</G>
		</g>
	);
};
const FIN_SHOTS: Shot[] = [
	[0, 0, [0, 0, 1.0], [0, 0, 1]],
	[T6(5) + 30, 0, [0, 0, 1.05], [0, 0, 1], 60],
	[T6(8) + 4, 1, [0, 0, 1.0], [0, 0, 1], 16],
	[T6(11) + 4, 2, [0, 0, 1.0], [0, 0, 1], 16],
	[T6(13) + 6, 3, [0, 0, 1.0], [0, 0, 1], 16],
];
export const SkFinal: React.FC = () => (
	<Stage lines={L6} vo="sk6_vo.wav" keys={shots(false, FIN_SHOTS)} hits={hitsAt(BEZ.map((w) => [T6(8, w), 0.4] as [number, number]))}>
		{(f) => (
			<g>
				{on(f, 0, T6(8)) && <Fin0 f={f} />}
				{on(f, T6(8) - 14, T6(11)) && (
					<g transform={`translate(${RW} 0)`}>
						<Fin1 f={f} />
					</g>
				)}
				{on(f, T6(11) - 14, T6(13)) && (
					<g transform={`translate(${2 * RW} 0)`}>
						<Fin2 f={f} />
					</g>
				)}
				{on(f, T6(13) - 14, 99999) && (
					<g transform={`translate(${3 * RW} 0)`}>
						<Fin3 f={f} />
					</g>
				)}
			</g>
		)}
	</Stage>
);
