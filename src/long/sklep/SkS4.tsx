// Sztuczka 4: muzyka w sklepie (North, Hargreaves, McKendrick 1997 — wino; Milliman 1982 — tempo). Film 16:9 + short 9:16.
import React from 'react';
import {LINES} from './sk4.gen';
import {
	C, Rough, Txt, G, makeT, ip, pk, swing, prog, live, pv, on, shots, hitsAt, Stage, VHead, WithCard, TrickCard, Hero, Other, Aha,
	ExpCard, MarkTitle, Arrow, Stamp, Floor, PriceTag, Thought, Check, Bar, Calendar, Hand, Sun, Clock,
	CutShort, keepFrom, keepLen, ShortWithCta, RW, SC, GREY, LIGHT, FPS, clamp01, type Shot,
	Wine, Flag, Speaker, Note, Shelf, Dots,
} from './skit';

const T = makeT(LINES);
export const S4_FRAMES = Math.round((LINES[LINES.length - 1].e + 1.0) * FPS);
const GN = SC[3];
const FL = 900;
const FR_C = '#7A2E3A';
const DE_C = '#C9A23A';

// Akordeon (miech rozciąga się z p), (0,0) = środek.
const Accordion: React.FC<{f: number; play?: number}> = ({f, play = 1}) => {
	const st = 1 + 0.18 * Math.sin(f / 5) * play;
	return (
		<g>
			<Rough shape={{t: 'rect', x: -150 * st - 50, y: -90, w: 60, h: 180}} o={{fill: C.red, fillStyle: 'solid', strokeWidth: 6}} seed={2100} />
			<Rough shape={{t: 'rect', x: 150 * st - 10, y: -90, w: 60, h: 180}} o={{fill: C.red, fillStyle: 'solid', strokeWidth: 6}} seed={2101} />
			<Rough shape={{t: 'lpath', pts: Array.from({length: 9}, (_, k) => [-150 * st + 10 + (k * (300 * st - 20)) / 8, k % 2 ? -80 : 80] as [number, number])}} o={{strokeWidth: 6}} seed={2102} />
			<Rough shape={{t: 'lpath', pts: [[-150 * st + 10, -80], [150 * st - 10, -80]]}} o={{strokeWidth: 5}} seed={2103} />
			<Rough shape={{t: 'lpath', pts: [[-150 * st + 10, 80], [150 * st - 10, 80]]}} o={{strokeWidth: 5}} seed={2104} />
		</g>
	);
};
// Instrument dęty (tuba), (0,0) = środek.
const Tuba: React.FC<{f: number; play?: number}> = ({f, play = 1}) => (
	<g transform={`rotate(${Math.sin(f / 6) * 4 * play})`}>
		<Rough shape={{t: 'path', d: 'M -40 120 C -40 40 -60 -40 -20 -80 C 10 -110 60 -100 80 -150 L 150 -190 L 170 -120 L 100 -110 C 70 -60 40 -40 30 20 L 30 120 Z'}} o={{fill: DE_C, fillStyle: 'hachure', hachureGap: 9, strokeWidth: 6}} seed={2110} />
		<Rough shape={{t: 'ellipse', cx: 160, cy: -155, w: 50, h: 90}} o={{fill: C.ink, fillStyle: 'solid', strokeWidth: 5}} seed={2111} />
		<Rough shape={{t: 'rect', x: -20, y: -10, w: 40, h: 60}} o={{strokeWidth: 5}} seed={2112} />
	</g>
);
// Nutki unoszące się z punktu (x, y); fast = szybkie tempo.
const Notes: React.FC<{f: number; x: number; y: number; p: number; color?: string; fast?: number}> = ({f, x, y, p, color = GN, fast = 1}) => {
	if (p <= 0) return null;
	return (
		<g opacity={p}>
			{[0, 1, 2, 3].map((k) => {
				const per = 60 / fast;
				const t = ((f + k * (per / 4)) % per) / per;
				return (
					<G key={k} x={x + Math.sin(t * 6 + k) * 40 + k * 30} y={y - t * 260} s={0.45 * (1 - t * 0.4)} o={1 - t}>
						<Note c={color} />
					</G>
				);
			})}
		</g>
	);
};
// Rząd butelek na półce: 4 francuskie i 4 niemieckie.
const Bottles: React.FC<{f: number; x: number; y: number; a: number; flags?: number; frUp?: number; deUp?: number}> = ({f, x, y, a, flags = 0, frUp = 0, deUp = 0}) => (
	<g>
		{Array.from({length: 8}, (_, k) => {
			const fr = k < 4;
			const up = fr ? frUp : deUp;
			const p = pk(f, a + k * 3);
			return (
				<G key={k} x={x + k * 100 + (fr ? 0 : 60)} y={y - up * 30 * Math.abs(Math.sin((f + k * 7) / 6))} s={p * 0.85}>
					<Wine fill={fr ? FR_C : DE_C} />
					{flags > 0 && (
						<G x={0} y={-60} s={flags * 0.42}>
							<Flag k={fr ? 'fr' : 'de'} />
						</G>
					)}
				</G>
			);
		})}
	</g>
);

// ---------- pokój 0: muzyka jako tło; badanie 1997 ----------
const R0: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const hx = pv(v, 640, 760);
	const bg = prog(f, 4, 20) * (1 - prog(f, T(1) - 4, 10));
	return (
		<g>
			<Floor x0={pv(v, 200, 420)} x1={pv(v, 1720, 1500)} y={FL} />
			<G x={pv(v, 1300, 1250)} y={pv(v, 260, 240)} s={pk(f, 2) * 1.2}>
				<Speaker f={f} p={1 - 0.6 * prog(f, T(0, 'tłem') - 2, 10)} />
			</G>
			<Notes f={f} x={pv(v, 1380, 1330)} y={pv(v, 300, 280)} p={0.5 + 0.5 * bg} color={GREY} />
			<Hero x={hx} y={FL} s={pv(v, 1.3, 1.1)} seed={540} walk={f < T(1) ? f : undefined} look={1} />
			{f >= T(0, 'tłem') - 4 && f < T(1) + 10 && <Txt text="tylko tło?" x={pv(v, 1300, 1200)} y={pv(v, 560, 560)} size={80} color={GREY} draw={prog(f, T(0, 'tłem') - 4, 10)} seed={2120} />}
			<G x={pv(v, 1150, 960)} y={pv(v, 560, 520)} s={pv(v, 0.9, 0.8)}>
				<ExpCard year="1997" who="trzech psychologów z Wielkiej Brytanii" f={f} a={T(1, '1997')} w={720} />
			</G>
		</g>
	);
};

// ---------- pokój 1: półka z winami, głośnik, dni na zmianę ----------
const R1: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const sx = pv(v, 520, 540);
	const sy = pv(v, 700, 760);
	const flags = prog(f, T(3, 'francuskie') - 4, 10);
	const eq = prog(f, T(3, 'cenach') - 4, 10) * (1 - prog(f, T(4) - 2, 8));
	const spk = pk(f, T(4, 'głośnik') - 4);
	const acc = live(f, T(5, 'akordeon') - 6, T(6) - 2, 8);
	const tub = live(f, T(6, 'orkiestra') - 6, T(7) + 4, 8);
	const cal = prog(f, T(7) - 4, 10);
	const day = Math.min(14, 1 + Math.floor(Math.max(0, f - T(7, '2 tygodnie')) / 3));
	const alt = Math.floor(Math.max(0, f - T(7, '2 tygodnie')) / 3) % 2;
	const team = live(f, T(2) - 6, T(2, 'półkę') + 6, 8);
	return (
		<g>
			{team > 0 && (
				<g opacity={team}>
					<Rough shape={{t: 'line', x1: pv(v, 360, 440), y1: FL, x2: pv(v, 1560, 1480), y2: FL}} o={{strokeWidth: 5, stroke: GREY}} seed={2125} />
					{(['Adrian', 'David', 'Jennifer'] as const).map((w, k) => (
						<Other key={k} x={pv(v, 620 + k * 340, 640 + k * 320)} y={FL} s={pv(v, 1.15, 0.95)} seed={2126 + k * 7} coat hair={k === 2 ? 'long' : 'none'} mood="smile" arms={k === 1 ? 'point' : 'down'} draw={prog(f, T(2, w) - 6, 12)} />
					))}
					<Txt text="supermarket" x={960} y={pv(v, 330, 300)} size={80} color={GREY} draw={prog(f, T(2, 'supermarkecie') - 4, 12)} seed={2129} />
				</g>
			)}
			<G x={sx - 60} y={sy}>
				<Shelf w={pv(v, 940, 900)} draw={prog(f, T(2, 'półkę') - 6, 12)} />
			</G>
			<Bottles f={f} x={sx} y={sy} a={T(2, 'winami') - 6} flags={flags} />
			{eq > 0 && (
				<G x={pv(v, 1000, 960)} y={sy + 150} o={eq}>
					<Txt text="podobne ceny i słodycz" x={0} y={0} size={60} color={GREY} seed={2130} />
				</G>
			)}
			{spk > 0 && (
				<G x={pv(v, 950, 960)} y={pv(v, 250, 250)} s={spk * 1.1}>
					<Speaker f={f} p={acc + tub + (cal > 0 ? 1 : 0)} />
				</G>
			)}
			{acc > 0 && (
				<g opacity={acc}>
					<G x={pv(v, 1520, 1250)} y={pv(v, 280, 440)} s={pv(v, 0.9, 0.6)}>
						<Accordion f={f} />
					</G>
					<G x={pv(v, 1500, 700)} y={pv(v, 470, 440)} s={0.7}>
						<Flag k="fr" />
					</G>
					<Notes f={f} x={pv(v, 1060, 1060)} y={260} p={acc} color={FR_C} />
					<Txt text="dzień 1" x={pv(v, 380, 640)} y={pv(v, 260, 120)} size={70} color={GREY} seed={2131} />
				</g>
			)}
			{tub > 0 && (
				<g opacity={tub}>
					<G x={pv(v, 1520, 1250)} y={pv(v, 330, 470)} s={pv(v, 0.9, 0.6)}>
						<Tuba f={f} />
					</G>
					<G x={pv(v, 1500, 700)} y={pv(v, 520, 440)} s={0.7}>
						<Flag k="de" />
					</G>
					<Notes f={f} x={pv(v, 1060, 1060)} y={260} p={tub} color={DE_C} fast={1.4} />
					<Txt text="dzień 2" x={pv(v, 380, 640)} y={pv(v, 260, 120)} size={70} color={GREY} seed={2132} />
				</g>
			)}
			{cal > 0 && (
				<G x={pv(v, 1520, 1250)} y={pv(v, 330, 450)} s={cal * pv(v, 0.9, 0.7)}>
					<Calendar top={alt ? 'orkiestra' : 'akordeon'} big={`${day}`} w={240} flip={f % 3 === 0 && day < 14 ? 0.3 : 0} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 2: wyniki sprzedaży ----------
const R2: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const sA = prog(f, T(8) - 2, 10);
	const sB = prog(f, T(9) - 2, 10);
	const base = pv(v, 820, 760);
	const blk = (k: number, x: number, y: number, p: number) => (
		<G x={x} y={y} o={p}>
			<G x={0} y={-560} s={0.5}>
				{k === 0 ? <Accordion f={f} /> : <Tuba f={f} />}
			</G>
			<Rough shape={{t: 'line', x1: -200, y1: 0, x2: 200, y2: 0}} o={{strokeWidth: 6}} seed={2140 + k} />
			<Bar x={-90} base={0} v={k === 0 ? 80 : 30} f={f} a={k === 0 ? T(8, 'francuskie') : T(9, 'wygrywały')} w={120} hMax={420} color={FR_C} label="" under="FR" />
			<Bar x={90} base={0} v={k === 0 ? 25 : 70} f={f} a={k === 0 ? T(8, 'niemieckie') : T(9, 'niemieckie')} w={120} hMax={420} color={DE_C} label="" under="DE" />
			<G x={k === 0 ? -90 : 90} y={-400} s={pk(f, k === 0 ? T(8, 'lepiej') : T(9, 'wygrywały') + 10)}>
				<Check ok draw={1} s={0.8} />
			</G>
		</G>
	);
	return (
		<g>
			{blk(0, pv(v, 620, 960), base, sA * (v ? 1 - sB : 1))}
			{sB > 0 && blk(1, pv(v, 1300, 960), pv(v, base, 1380), sB)}
			{v && sB > 0 && <rect x={300} y={-10} width={1300} height={600} fill={C.paper} opacity={0} />}
		</g>
	);
};

// ---------- pokój 3: ankieta 44, tylko 6 o muzyce ----------
const R3: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const d = prog(f, T(10, 'kupujących') - 4, 40);
	const six = prog(f, T(12, '6') - 2, 10);
	const rest = prog(f, T(13) - 2, 10);
	const col = (i: number) => (i < 6 && six > 0 ? GN : rest > 0 ? LIGHT : C.paper);
	return (
		<g>
			<Other x={pv(v, 400, 560)} y={FL} s={pv(v, 1.3, 1.0)} seed={2150} coat arms="hold" mood="smile" draw={prog(f, T(10) - 6, 14)} />
			<G x={pv(v, 470, 620)} y={pv(v, 790, 830)} s={0.5}>
				<Rough shape={{t: 'rect', x: -70, y: -90, w: 140, h: 180}} o={{fill: C.paper, fillStyle: 'solid', strokeWidth: 6}} draw={prog(f, T(10, 'pytali') - 4, 10)} seed={2151} />
				{[0, 1, 2].map((k) => (
					<Rough key={k} shape={{t: 'line', x1: -46, y1: -40 + k * 40, x2: 46, y2: -40 + k * 40}} o={{strokeWidth: 4, stroke: GREY}} draw={prog(f, T(10, 'pytali') + k * 3, 8)} seed={2152 + k} />
				))}
			</G>
			{f >= T(10, 'dlaczego') && f < T(11) + 10 && <Txt text="dlaczego to wino?" x={pv(v, 1100, 1000)} y={pv(v, 300, 230)} size={80} color={C.blue} draw={prog(f, T(10, 'dlaczego') - 2, 12)} seed={2155} />}
			<G x={pv(v, 760, 760)} y={pv(v, 400, 400)} s={pv(v, 1.3, 1.0)}>
				<Dots n={44} cols={11} gap={56} r={20} col={col} draw={d} />
			</G>
			{f >= T(11, '44') && <Txt text="44 ankiety" x={pv(v, 1080, 1060)} y={pv(v, 330, 330)} size={70} draw={prog(f, T(11, '44'), 10)} seed={2156} opacity={1 - prog(f, T(12) - 4, 8)} />}
			{six > 0 && (
				<G x={pv(v, 1500, 1180)} y={pv(v, 330, 230)} s={pk(f, T(12, '6') - 2)}>
					<G x={-90} y={10} s={0.5}>
						<Note c={GN} />
					</G>
					<Txt text="6: muzyka" x={40} y={30} size={pv(v, 76, 66)} color={GN} anchor="start" seed={2157} />
				</G>
			)}
			{rest > 0 && (
				<G x={pv(v, 1100, 960)} y={pv(v, 830, 880)} s={rest}>
					<Txt text="reszta: „sam wybrałem”" x={0} y={0} size={pv(v, 76, 62)} color={C.red} seed={2158} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 4 [tylko film]: tempo, Milliman 1982 ----------
const R4: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const cmp = prog(f, T(16) - 4, 10);
	return (
		<g>
			<Txt text="tempo" x={960} y={pv(v, 170, 160)} size={pv(v, 110, 96)} draw={prog(f, T(14) - 2, 12)} seed={2160} />
			<G x={pv(v, 520, 960)} y={pv(v, 520, 420)} s={pv(v, 0.8, 0.7)}>
				<ExpCard year="1982" who="Ronald Milliman, 9 tygodni" f={f} a={T(15, '1982')} out={T(16) - 4} />
			</G>
			{[0, 1].map((k) => {
				const p = prog(f, Math.min(T(15) + 30 + k * 20, T(15, k === 0 ? 'szybką' : 'wolną') - 4), 10);
				if (p <= 0) return null;
				return (
					<G key={k} x={pv(v, 1150 + k * 380, 700 + k * 520)} y={pv(v, 620, 720)} o={p * (1 - cmp)}>
						<Notes f={f} x={-40} y={0} p={1} color={k === 0 ? C.red : C.blue} fast={k === 0 ? 3 : 0.7} />
						<Txt text={k === 0 ? 'szybka' : 'wolna'} x={0} y={110} size={64} color={k === 0 ? C.red : C.blue} seed={2161 + k} />
					</G>
				);
			})}
			{cmp > 0 && (
				<g>
					<Rough shape={{t: 'line', x1: pv(v, 1000, 640), y1: pv(v, 860, 980), x2: pv(v, 1720, 1300), y2: pv(v, 860, 980)}} o={{strokeWidth: 6}} seed={2163} />
					<Bar x={pv(v, 1180, 780)} base={pv(v, 860, 980)} v={52} f={f} a={T(16) - 2} w={150} hMax={600} color={C.red} label="" under="szybka" />
					<Bar x={pv(v, 1520, 1160)} base={pv(v, 860, 980)} v={72} f={f} a={T(16, 'sprzedaż') - 2} w={150} hMax={600} color={C.blue} label="+38%" under="wolna" />
				</g>
			)}
		</g>
	);
};

// ---------- pokój 5: skojarzenia, ręka po butelkę, torowanie ----------
const R5: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const hx = pv(v, 560, 760);
	const th = prog(f, T(18) - 6, 12) * (1 - prog(f, T(20) - 2, 8));
	const it = (w: string) => pk(f, T(18, w) - 2);
	const reach = ip(f, T(19, 'ręka') - 4, T(19, 'butelkę') + 4, 0, 1);
	const str = prog(f, T(20, 'torowanie') + 4, 18);
	const why = prog(f, T(21) - 2, 12);
	return (
		<g>
			<Floor x0={pv(v, 220, 420)} x1={pv(v, 1700, 1500)} y={FL} />
			<Notes f={f} x={pv(v, 400, 560)} y={pv(v, 420, 420)} p={prog(f, T(17) - 4, 10) * (1 - prog(f, T(20), 10))} color={FR_C} />
			<Hero x={hx} y={FL} s={pv(v, 1.3, 1.05)} seed={540} look={1} mood={f >= T(17) && f < T(18) ? 'flat' : 'smile'} arms={reach > 0.5 && f < T(20) ? 'reach' : f >= T(20, 'torowanie') ? 'reach' : 'down'} strings={[{c: GN, at: 'r', p: str}]} />
			{f >= T(17, 'każe') && f < T(18) + 6 && <Txt text="„kup!” — nie pada" x={pv(v, 1200, 1120)} y={pv(v, 300, 260)} size={70} color={GREY} draw={prog(f, T(17, 'każe') - 2, 10)} seed={2170} />}
			{th > 0 && (
				<G x={pv(v, 1150, 1130)} y={pv(v, 330, 300)} s={th * pv(v, 1, 0.8)}>
					<Thought w={620} h={300} tail={[-0.8, 0.9]}>
						<G x={-180} y={10} s={0.8 * it('Francja')}>
							<Flag k="fr" />
						</G>
						<G x={0} y={90} s={0.55 * it('wino')}>
							<Wine fill={FR_C} />
						</G>
						<G x={180} y={40} s={0.5 * it('wakacje')}>
							<Sun r={80} rise={1} />
						</G>
					</Thought>
				</G>
			)}
			{f >= T(19) - 6 && f < T(21) && (
				<g opacity={1 - prog(f, T(20) - 4, 8)}>
					{[0, 1].map((k) => (
						<G key={k} x={pv(v, 1150 + k * 260, 1100 + k * 220)} y={pv(v, 860, 900)} s={0.9} >
							<Wine fill={k === 0 ? FR_C : DE_C} />
							<G x={0} y={-60} s={0.4}>
								<Flag k={k === 0 ? 'fr' : 'de'} />
							</G>
						</G>
					))}
					<Arrow x0={hx + 140} y0={pv(v, 700, 740)} x1={pv(v, 1110, 1060)} y1={pv(v, 700, 760)} draw={reach} color={GN} seed={2172} />
					{reach > 0.9 && <circle cx={pv(v, 1150, 1100)} cy={pv(v, 780, 820)} r={140} fill={C.yellow} opacity={0.3} />}
				</g>
			)}
			<MarkTitle text="torowanie (priming)" x={960} y={pv(v, 170, 140)} f={f} a={T(20, 'torowanie')} size={pv(v, 120, 84)} />
			{why > 0 && (
				<G x={pv(v, 1350, 1220)} y={pv(v, 450, 560)} s={why * 1.1}>
					<Speaker f={f} />
					<Txt text="nie przypadkiem" x={0} y={140} size={60} color={C.red} seed={2171} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 6: jak to rozpoznać — cisza ----------
const R6: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const q = T(22, 'rozpoznać');
	const b = T(23) + 6;
	const ahaEnd = T(23, 'czy') - 4;
	const hx = pv(v, 560, 960);
	const showHero = f < q - 2 || f > ahaEnd;
	const mute = prog(f, T(23, 'ciszy') - 4, 10);
	const ear = prog(f, T(24, 'posłuchaj') - 4, 10);
	const snap = prog(f, T(24, 'tle') + 4, 18);
	return (
		<g>
			<Floor x0={pv(v, 220, 420)} x1={pv(v, 1700, 1500)} y={FL} />
			{showHero && <Hero x={hx} y={FL} s={pv(v, 1.3, 1.1)} seed={540} mood={ear > 0 ? 'smile' : 'flat'} arms={ear > 0 ? 'point' : 'down'} strings={[{c: GN, at: 'r', p: 1, snap}]} />}
			<Aha x={hx} y={FL} s={pv(v, 1.3, 1.1)} a={q} b={b} until={ahaEnd} />
			{f >= T(23) && (
				<G x={pv(v, 1300, 1220)} y={pv(v, 380, 320)} s={pk(f, T(23)) * 1.3}>
					<Speaker f={f} p={1 - mute} />
					{mute > 0 && <Rough shape={{t: 'line', x1: -90, y1: -90, x2: 120, y2: 90}} o={{stroke: C.red, strokeWidth: 12}} draw={mute} seed={2180} />}
				</G>
			)}
			{f >= T(23, 'czy') && f < T(24) + 10 && <Txt text="czy wybrałbym go w ciszy?" x={960} y={pv(v, 150, 120)} size={pv(v, 86, 64)} color={C.red} draw={prog(f, T(23, 'czy') - 2, 20)} seed={2181} />}
			{ear > 0 && (
				<G x={pv(v, 1300, 1220)} y={pv(v, 720, 680)} s={ear}>
					<Txt text="co gra w tle?" x={0} y={0} size={pv(v, 84, 70)} color={GN} seed={2182} />
					<Notes f={f} x={-200} y={-120} p={1} color={GN} />
				</G>
			)}
		</g>
	);
};

// ---------- montaż ----------
const SHOTS = (v: boolean): Shot[] => [
	[0, 0, [0, -20, 1.06], [0, 0, 1.04]],
	[T(1) + 2, 0, [0, 0, 1.0], [0, 0, 1.0], 16],
	[T(2) + 2, 1, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(3) + 6, 1, [-120, 120, 1.14], [0, 120, 1.08], 22],
	[T(4) + 2, 1, [0, 0, 1.0], [0, 0, 1.0], 18],
	[T(8) + 2, 2, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(9) + 2, 2, [0, 0, 1.0], [0, 620, 1.0], 18],
	[T(10) + 2, 3, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(12) + 4, 3, [100, 20, 1.06], [0, 20, 1.04], 20],
	[T(14) + 2, 4, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(17) + 2, 5, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(19) + 2, 5, [120, 80, 1.08], [0, 60, 1.04], 20],
	[T(20) + 2, 5, [0, 0, 1.0], [0, 0, 1.0], 16],
	[T(22) + 2, 6, [0, 0, 1.0], [0, 0, 1.0], 14],
];
const ROOMS: [number, number, React.FC<{f: number; v: boolean}>][] = [
	[0, T(2), R0],
	[T(2) - 14, T(8), R1],
	[T(8) - 14, T(10), R2],
	[T(10) - 14, T(14), R3],
	[T(14) - 14, T(17), R4],
	[T(17) - 14, T(22), R5],
	[T(22) - 14, 99999, R6],
];
const HITS = [T(1, '1997'), T(5, 'akordeon'), T(6, 'orkiestra'), T(8, 'lepiej'), T(9, 'wygrywały'), T(12, '6'), T(16, '38%'), T(20, 'torowanie'), T(22, 'rozpoznać'), T(23, 'ciszy')].map((t) => [t, 0.7] as [number, number]);

const Scene: React.FC<{v?: boolean}> = ({v = false}) => (
	<Stage v={v} lines={LINES} vo="sk4_vo.wav" keys={shots(v, SHOTS(v))} hits={hitsAt(HITS)} head={<VHead i={3} />}>
		{(f) => (
			<g>
				{ROOMS.map(([a, b, R], i) =>
					on(f, a, b) ? (
						<g key={i} transform={`translate(${i * RW} 0)`}>
							<R f={f} v={v} />
						</g>
					) : null,
				)}
			</g>
		)}
	</Stage>
);

export const SkS4: React.FC = () => (
	<WithCard card={<TrickCard i={3} />}>
		<Scene />
	</WithCard>
);
export const S4_KEEP = keepFrom(LINES, [14, 15, 16], null, S4_FRAMES);
export const S4S_SCENE = keepLen(S4_KEEP);
export const SkS4S: React.FC = () => (
	<ShortWithCta sceneFrames={S4S_SCENE} i={3}>
		<CutShort keep={S4_KEEP}>
			<Scene v />
		</CutShort>
	</ShortWithCta>
);
