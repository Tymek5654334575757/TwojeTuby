// Sztuczka 4: komplement (Seiter 2007; Seiter i Weger 2010; Seiter i Weger 2023).
import React from 'react';
import {LINES} from './lb4.gen';
import {C, Rough, Txt, G, makeT, pk, prog, pv, SC, GREY, LIGHT, Hero, Other, Floor, Say, ExpCard, Sheet, Heart, Stamp, Coin, Car, Check, Crown, Dots, Bill, L, P, Rec, FL, VFL, chapter} from './lbkit';

const T = makeT(LINES);
type R = React.FC<{f: number; v: boolean}>;
const Fl = ({v}: {v: boolean}) => <Floor x0={pv(v, 200, 440)} x1={pv(v, 1720, 1480)} y={pv(v, FL, VFL)} />;
const Table: React.FC<{x: number; y: number; w?: number; seed?: number}> = ({x, y, w = 420, seed = 7300}) => (
	<g>
		<Rough shape={{t: 'ellipse', cx: x, cy: y - 200, w, h: w * 0.22}} o={{fill: LIGHT, fillStyle: 'solid', strokeWidth: 7}} seed={seed} />
		<Rough shape={{t: 'line', x1: x, y1: y - 200 + w * 0.11, x2: x, y2: y}} o={{strokeWidth: 12}} seed={seed + 1} />
	</g>
);

const R0: R = ({f, v}) => {
	const y = pv(v, FL, VFL);
	const k0 = T(1);
	return (
		<g>
			<Fl v={v} />
			<P f={f} a={T(0, 'najstarsza')} out={k0 - 6} x={960} y={pv(v, 330, 330)}><Crown s={2.6} /></P>
			<Other x={pv(v, 540, 640)} y={y} s={pv(v, 1.75, 1.5)} seed={7310} hair="long" mood="smile" arms={f >= k0 ? 'reach' : 'down'} />
			<Hero x={pv(v, 1380, 1290)} y={y} s={pv(v, 1.75, 1.5) * (1 + 0.08 * prog(f, k0 + 6, 14))} seed={540} mood={f >= k0 + 6 ? 'grin' : 'flat'} arms={f >= k0 + 6 ? 'hips' : 'down'} />
			<P f={f} a={k0} x={pv(v, 760, 860)} y={pv(v, 250, 210)}><Say x={0} y={0} text="ale pan się zna!" size={96} h={150} tx={-110} ty={140} color={C.red} /></P>
			{f >= k0 + 8 && [0, 1, 2].map((k) => <G key={k} x={pv(v, 1300, 1210) + k * 90} y={pv(v, 330, 470) - ((f * 3 + k * 40) % 120)} s={0.4} o={1 - ((f * 3 + k * 40) % 120) / 120}><Heart /></G>)}
		</g>
	);
};
const R1: R = ({f, v}) => {
	const y = pv(v, FL, VFL);
	const say = T(4, 'świetnie');
	const tip = T(5, 'wyższe');
	return (
		<g>
			<Fl v={v} />
			<G x={960} y={pv(v, 208, 180)} s={pv(v, 0.74, 0.82)}><ExpCard year="2007" who="John Seiter" f={f} a={T(2, '2007')} out={T(3) + 4} w={760} /></G>
			<Table x={pv(v, 1240, 1160)} y={y} />
			{[-1, 1].map((d) => <Other key={d} x={pv(v, 1240, 1160) + d * pv(v, 270, 215)} y={y} s={pv(v, 1.4, 1.15)} seed={7320 + d * 6} hair={d < 0 ? 'long' : undefined} mood={f >= say ? 'grin' : 'flat'} arms={f >= tip ? 'reach' : 'down'} flip={d > 0} />)}
			<Other x={pv(v, 520, 580)} y={y} s={pv(v, 1.65, 1.35)} seed={7330} hair="bun" mood="smile" arms="hold"><G x={86} y={-190}><Sheet w={66} /></G></Other>
			<P f={f} a={T(3, '94')} out={T(4) - 4} x={pv(v, 1240, 1000)} y={pv(v, 270, 230)}><Txt text="94 pary" x={0} y={0} size={150} color={C.red} seed={7340} /></P>
			<P f={f} a={say} x={pv(v, 740, 850)} y={pv(v, 260, 210)}><Say x={0} y={0} text="świetny wybór!" size={92} h={140} tx={-110} ty={140} color={C.red} /></P>
			{[0, 1, 2, 3].map((k) => {
				const p = prog(f, tip + k * 6, 12);
				return p > 0 ? <G key={k} x={pv(v, 1130, 1060) + k * 70} y={y - 240 - k * 8 - (1 - p) * 300}><Coin d={100} text="$" seed={7350 + k} /></G> : null;
			})}
		</g>
	);
};
const R2: R = ({f, v}) => {
	const big = T(8);
	const p3 = T(9, '3%');
	return (
		<g>
			<L f={f} a={T(6)} out={T(7) - 4} text="pewny sposób?" x={960} y={pv(v, 540, 460)} size={pv(v, 190, 160)} color={C.blue} />
			{f >= T(7) - 4 && (
				<G x={pv(v, 250, 480)} y={pv(v, 240, 230)}>
					<Dots n={300} cols={pv(v, 20, 20)} gap={pv(v, 42, 48)} r={pv(v, 15, 17)} col={(i) => (i % 2 ? SC[0] : SC[1])} draw={prog(f, T(7) - 4, 34)} />
				</G>
			)}
			<L f={f} a={big} text="ponad 300 stolików" x={pv(v, 660, 960)} y={pv(v, 180, 150)} size={pv(v, 104, 110)} color={C.red} />
			<P f={f} a={T(9, 'komplement')} x={pv(v, 1420, 960)} y={pv(v, 560, 580)}>
				<Rough shape={{t: 'rect', x: -260, y: -230, w: 520, h: 460}} o={{fill: C.paper, fillStyle: 'solid', strokeWidth: 9}} seed={7360} />
				<Txt text="napiwek" x={0} y={-130} size={92} color={GREY} seed={7361} />
				{f >= p3 - 6 && <G x={0} y={90} s={pk(f, p3 - 6)}><Txt text="+3%" x={0} y={0} size={210} color={C.red} seed={7362} /></G>}
			</P>
		</g>
	);
};
const R3: R = ({f, v}) => {
	const its: [string, number, string, string, number][] = [
		['2–3 osoby', T(10, 'dwóch'), '↑', SC[3], 3],
		['4 osoby', T(11), '=', GREY, 4],
		['duża grupa', T(12), '↓', C.red, 6],
	];
	return (
		<g>
			{its.map(([t, a, ar, c, n], k) => (
				<P key={k} f={f} a={T(10) + 2 + k * 6} x={pv(v, 440 + k * 520, 960)} y={pv(v, 540, 170 + k * 350)}>
					<Rough shape={{t: 'rect', x: pv(v, -230, -480), y: pv(v, -330, -150), w: pv(v, 460, 960), h: pv(v, 660, 310)}} o={{fill: C.paper, fillStyle: 'solid', strokeWidth: 8}} seed={7370 + k} />
					<Txt text={t} x={pv(v, 0, -170)} y={pv(v, 280, -50)} size={pv(v, 88, 96)} seed={7375 + k} />
					<g transform={pv(v, 'translate(0 60)', 'translate(-170 130) scale(0.75)')}>
						{Array.from({length: n}, (_, j) => <Other key={j} x={(j - (n - 1) / 2) * (n > 4 ? 62 : 84)} y={100} s={0.62} seed={7380 + k * 10 + j} hair={j % 3 === 0 ? 'long' : j % 3 === 1 ? undefined : 'bun'} mood={f < a ? 'flat' : k === 0 ? 'grin' : k === 1 ? 'flat' : 'worry'} />)}
					</g>
					{f >= a - 4 && <G x={pv(v, 0, 330)} y={pv(v, -150, 60)} s={pk(f, a - 4)}><Txt text={ar} x={0} y={0} size={210} color={c} seed={7390 + k} /></G>}
				</P>
			))}
		</g>
	);
};
const R4: R = ({f, v}) => {
	const y = pv(v, FL, VFL);
	const less = T(13, 'mniej');
	const sz = T(14, 'nie');
	return (
		<g>
			<Fl v={v} />
			<Table x={pv(v, 1260, 1190)} y={y} seed={7400} />
			<Hero x={pv(v, 1560, 1400)} y={y} s={pv(v, 1.5, 1.2)} seed={540} mood={f >= sz ? 'worry' : 'flat'} look={-0.7} />
			<Other x={pv(v, 580, 640)} y={y} s={pv(v, 1.75, 1.45)} seed={7410} hair="bun" mood="grin" arms="up" lean={Math.sin(f / 3) * 2} />
			<P f={f} a={T(13, 'komplementach')} x={pv(v, 800, 860)} y={pv(v, 240, 200)}><Say x={0} y={0} text="wspaaaniały wybór…" size={86} h={140} tx={-140} ty={140} color={GREY} /></P>
			<P f={f} a={less} x={pv(v, 1260, 1190)} y={y - 270}><Coin d={120} text="$" /><Txt text="mniej" x={0} y={-90} size={96} color={C.red} seed={7415} /></P>
			<P f={f} a={sz} x={pv(v, 1330, 1130)} y={pv(v, 300, 440)}><Stamp text="nieszczerze?" rot={-7} s={1} /></P>
		</g>
	);
};
const R5: R = ({f, v}) => {
	const rows: [string, number, boolean][] = [['komplement', T(15, 'roku') + 14, false], ['żart', T(16, 'żart'), true], ['„ma pan rację”', T(16, 'przyznanie'), true]];
	return (
		<g>
			<G x={960} y={pv(v, 230, 190)} s={pv(v, 1, 0.86)}><ExpCard year="2023" who="John Seiter, Harry Weger" f={f} a={T(15, '2023')} w={820} tilt={-2} /></G>
			{rows.map(([t, a, ok], k) => (
				<P key={k} f={f} a={a} x={960} y={pv(v, 520 + k * 170, 480 + k * 200)}>
					<Rough shape={{t: 'rect', x: -450, y: -72, w: 900, h: 144}} o={{fill: ok ? '#E3F2E1' : LIGHT, fillStyle: 'solid', strokeWidth: 7}} seed={7420 + k} />
					<Txt text={t} x={-390} y={32} size={100} anchor="start" seed={7425 + k} />
					<G x={350} y={0}><Check ok={ok} draw={prog(f, a + (ok ? 8 : 26), 10)} s={0.85} /></G>
				</P>
			))}
		</g>
	);
};
const R6: R = ({f, v}) => {
	const no = T(18, 'nie');
	const oth = T(19);
	return (
		<g>
			<P f={f} a={T(17)} out={oth - 6} x={960} y={pv(v, 520, 520)} s={pv(v, 1.2, 1)}>
				<Rough shape={{t: 'poly', pts: [[-190, 190], [190, 190], [150, -60], [-150, -60]]}} o={{fill: C.ink, fillStyle: 'solid', strokeWidth: 8}} seed={7430} />
				<Rough shape={{t: 'ellipse', cx: 0, cy: -60, w: 480, h: 90}} o={{fill: GREY, fillStyle: 'solid', strokeWidth: 8}} seed={7431} />
				{[0, 1, 2, 3, 4].map((k) => <G key={k} x={(k - 2) * 90} y={-150 - Math.abs(Math.sin(f / 9 + k)) * 110} s={0.42}><Heart /></G>)}
				{f >= no && <Check ok={false} draw={prog(f, no, 12)} s={3.4} />}
			</P>
			<L f={f} a={T(18, 'magicznym')} out={oth - 6} text="magiczne hasło" x={960} y={pv(v, 170, 120)} size={130} />
			<P f={f} a={oth} x={960} y={pv(v, 360, 330)}><Say x={0} y={0} text="super wyglądasz!" size={120} h={190} tx={-120} ty={150} color={GREY} /></P>
			{[0, 1, 2].map((k) => <Other key={k} x={960 + (k - 1) * pv(v, 330, 290)} y={pv(v, FL, VFL)} s={pv(v, 1.3, 1.2)} seed={7440 + k * 8} hair={k === 1 ? 'long' : undefined} mood={f >= oth ? 'flat' : 'smile'} arms={f >= T(19, 'łatwo') ? 'shrug' : 'down'} look={Math.sin(f / 8 + k)} opacity={prog(f, oth - 2, 8)} />)}
			<L f={f} a={T(19, 'łatwo')} text="każdemu to samo" x={960} y={pv(v, 170, 110)} size={110} color={C.red} />
		</g>
	);
};
const R7: R = ({f, v}) => {
	const y = pv(v, FL, VFL);
	const s1 = T(21);
	const s2 = T(22);
	const h = T(23, 'trudniej');
	const why = T(24, 'dlaczego');
	const grow = 1 + 0.12 * prog(f, s1, 16) + 0.1 * prog(f, s2, 16);
	return (
		<g>
			<Fl v={v} />
			<G x={960} y={y} s={pv(v, 0.95, 0.62)}><Car w={560} color={SC[4]} /></G>
			<Other x={pv(v, 440, 580)} y={y} s={pv(v, 1.6, 1.3)} seed={7450} mood="grin" arms="reach" />
			<Hero x={pv(v, 1470, 1340)} y={y} s={pv(v, 1.45, 1.2) * grow} seed={540} mood={f >= why ? 'worry' : f >= h ? 'flat' : f >= s1 ? 'grin' : 'flat'} arms={f >= h ? 'shrug' : f >= s1 ? 'hips' : 'down'} />
			<L f={f} a={T(20, 'bardzo')} out={s1 - 6} text="bardzo dokładna pochwała" x={960} y={pv(v, 200, 160)} size={pv(v, 110, 96)} color={C.red} />
			<P f={f} a={s1} out={s2 - 6} x={pv(v, 760, 880)} y={pv(v, 260, 210)}><Say x={0} y={0} text="zna się pan na autach!" size={pv(v, 96, 80)} h={150} tx={-160} ty={150} color={C.red} /></P>
			<P f={f} a={s2} out={h - 6} x={pv(v, 760, 880)} y={pv(v, 260, 210)}><Say x={0} y={0} text="mało kto o to pyta!" size={92} h={150} tx={-160} ty={150} color={C.red} seed={7460} /></P>
			<P f={f} a={h} out={T(24) - 6} x={pv(v, 1250, 1080)} y={pv(v, 240, 210)}><Say x={0} y={0} text="nie wiem…" size={100} h={150} tx={130} ty={150} color={GREY} seed={7465} /></P>
			<P f={f} a={why} x={pv(v, 1200, 1030)} y={pv(v, 240, 210)}>
				<Say x={0} y={0} text="dlaczego tak drogo?" size={92} h={150} tx={160} ty={150} seed={7470} />
				<Rough shape={{t: 'line', x1: -330, y1: 10, x2: 330, y2: -10}} o={{stroke: C.red, strokeWidth: 12}} draw={prog(f, T(24, 'drogo') + 8, 10)} seed={7475} />
			</P>
		</g>
	);
};
const R8: R = ({f, v}) => {
	const sp = T(27, 'rozdziel');
	const ty = T(28);
	const of = T(29);
	const d = prog(f, sp, 14) * pv(v, 130, 90);
	const cx = pv(v, 1200, 960);
	const gap = pv(v, 130, 190);
	const y = pv(v, 680, 760);
	return (
		<Rec f={f} v={v} a={T(25)} q={T(25, 'rozpoznać')} b={T(26)} ask={T(26, 'co')} lines={['co stoi', 'za komplementem?']} mood={f >= ty ? 'smile' : 'flat'}>
			<P f={f} a={T(27)} x={cx - gap - d} y={y - (v ? 60 : 0)}><Heart s={1} /></P>
			<P f={f} a={T(27, 'prośba')} x={cx + gap + 20 + d} y={y - (v ? 60 : 0)}><Sheet w={130} lines={4} /></P>
			{!v && f >= sp - 4 && <Rough shape={{t: 'line', x1: cx, y1: y - 170, x2: cx, y2: y + 110}} o={{stroke: C.red, strokeWidth: 10, strokeLineDash: [22, 16]}} draw={prog(f, sp - 4, 12)} seed={7480} />}
			<L f={f} a={T(28, 'podziękuj')} text="dziękuję" x={cx - gap - 20 - d} y={y + pv(v, 140, 90)} size={78} color={C.blue} />
			<L f={f} a={of} text="osobno" x={cx + gap + 40 + d} y={y + pv(v, 140, 170)} size={78} color={C.red} />
		</Rec>
	);
};
export const B4 = chapter({
	lines: LINES, vo: 'lb4_vo.wav', i: 3,
	rooms: [[0, R0], [T(2), R1], [T(6), R2], [T(10), R3], [T(13), R4], [T(15), R5], [T(17), R6], [T(20), R7], [T(25), R8]],
	hits: [T(1), T(9, '3%'), T(18, 'nie'), T(21), T(25, 'rozpoznać')],
	cut: [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19],
});
