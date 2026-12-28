// Sztuczka 5: „jak się pan czuje?” (Howard 1990; Nawrat 1997; Doliński, Nawrat i Rudak 2001).
import React from 'react';
import {LINES} from './lb5.gen';
import {C, Rough, Txt, G, makeT, pk, prog, pv, SC, GREY, LIGHT, Hero, Other, Floor, Say, ExpCard, MarkTitle, Heart, Stamp, Coin, Biscuit, Phone, Check, Arrow, Sign, L, P, Bars, Rec, FL, VFL, chapter} from './lbkit';

const T = makeT(LINES);
type R = React.FC<{f: number; v: boolean}>;
const Fl = ({v}: {v: boolean}) => <Floor x0={pv(v, 200, 440)} x1={pv(v, 1720, 1480)} y={pv(v, FL, VFL)} />;

const Face: React.FC<{k: number; f: number}> = ({k, f}) => (
	<g transform={`translate(0 ${10 + Math.sin(f / 9 + k) * 4})`}>
		<Rough shape={{t: 'circle', cx: 0, cy: 0, d: 104}} o={{fill: C.paper, fillStyle: 'solid', strokeWidth: 6}} seed={7580 + k} />
		<circle cx={-17} cy={-8} r={6} fill={C.ink} />
		<circle cx={17} cy={-8} r={6} fill={C.ink} />
		<path d={k % 3 === 1 ? 'M -20 16 Q 0 34 20 16' : k % 2 ? 'M -18 22 L 18 22' : 'M -20 28 Q 0 12 20 28'} stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
	</g>
);
const R0: R = ({f, v}) => {
	const y = pv(v, FL, VFL);
	return (
		<g>
			<Fl v={v} />
			<Other x={pv(v, 580, 660)} y={y} s={pv(v, 1.75, 1.5)} seed={7501} hair="long" mood="smile" arms={f >= T(1) ? 'reach' : 'wave'} />
			<Hero x={pv(v, 1340, 1270)} y={y} s={pv(v, 1.75, 1.5)} seed={540} mood={f >= T(1, 'czuje') ? 'smile' : 'flat'} arms="down" look={-0.7} />
			<P f={f} a={T(0, 'pytanie') - 16} out={T(1) - 6} x={960} y={pv(v, 330, 300)} r={Math.sin(f / 7) * 6}><Txt text="?" x={0} y={90} size={360} color={C.blue} seed={7505} /></P>
			<P f={f} a={T(1)} x={pv(v, 800, 900)} y={pv(v, 230, 210)}><Say x={0} y={0} text="jak się pan dzisiaj czuje?" size={pv(v, 98, 82)} h={160} tx={-160} ty={150} color={C.red} /></P>
		</g>
	);
};
const R1: R = ({f, v}) => {
	const y = pv(v, FL, VFL);
	const ck = T(3, 'ciasteczkami');
	const meal = T(4, 'posiłek');
	return (
		<g>
			<Fl v={v} />
			<G x={pv(v, 1090, 960)} y={pv(v, 200, 180)} s={pv(v, 0.72, 0.82)}><ExpCard year="1990" who="Daniel Howard, Dallas" f={f} a={T(2, '1990')} out={T(3) - 2} w={800} /></G>
			<G x={pv(v, 560, 640)} y={pv(v, 600, 660)} s={pv(v, 1.05, 0.95)} r={Math.sin(f * 0.9) * (f < T(3) ? 4 : 0)}>
				<Phone w={300}>
					<g transform="translate(0 150)"><Other x={0} y={0} s={0.85} seed={7510} mood="smile" arms="reach" /></g>
				</Phone>
			</G>
			<Hero x={pv(v, 1380, 1290)} y={y} s={pv(v, 1.65, 1.4)} seed={540} mood="flat" look={-0.7} arms={f >= T(3) ? 'reach' : 'down'} flip />
			<P f={f} a={T(3, 'czy')} out={T(4) - 6} x={pv(v, 980, 960)} y={pv(v, 240, 200)}><Say x={0} y={0} text="kupi pan ciastka?" size={92} h={150} tx={-230} ty={160} /></P>
			{f >= ck - 4 && [0, 1, 2].map((k) => <G key={k} x={pv(v, 900, 900) + k * 100} y={pv(v, 640, 760) + Math.sin(f / 7 + k) * 10} s={pk(f, ck + k * 4)}><Biscuit d={90} seed={7520 + k} /></G>)}
			<P f={f} a={meal} x={pv(v, 980, 960)} y={pv(v, 280, 260)}>
				<Rough shape={{t: 'path', d: 'M -170 0 C -150 120 150 120 170 0 Z'}} o={{fill: SC[0], fillStyle: 'hachure', hachureGap: 11, strokeWidth: 8}} seed={7530} />
				{[-60, 0, 60].map((x, k) => <Rough key={k} shape={{t: 'lpath', pts: [[x, -30], [x + 14 * Math.sin(f / 5 + k), -70], [x, -110]]}} o={{strokeWidth: 7, stroke: GREY}} seed={7531 + k} />)}
				<Txt text="posiłek dla głodnych" x={0} y={-160} size={92} color={C.red} seed={7535} />
			</P>
		</g>
	);
};
const R2: R = ({f, v}) => (
	<Bars f={f} v={v} items={[
		{v: 10, t: T(5, '10%'), from: T(5) - 14, under: 'bez pytania', color: LIGHT, say: 'kupi pan?', prop: <Biscuit d={70} />},
		{v: 25, t: T(6, '25%'), from: T(6) - 18, under: 'z pytaniem', color: SC[4], say: 'jak się czujemy?', prop: <Biscuit d={70} seed={5055} />},
	]} />
);
const R3: R = ({f, v}) => {
	const y = pv(v, FL, VFL);
	const say = T(9, 'mam');
	const wait = T(10, 'bez');
	const gone = T(11, 'zniknął');
	const you = T(12);
	return (
		<g>
			<Fl v={v} />
			<L f={f} a={T(7, 'uprzejmość')} out={say - 8} text="sama uprzejmość?" x={960} y={pv(v, 260, 220)} size={pv(v, 140, 124)} color={C.blue} />
			<Other x={pv(v, 560, 640)} y={y} s={pv(v, 1.65, 1.4)} seed={7540} mood="smile" arms={f >= say ? 'reach' : 'down'} />
			<Hero x={pv(v, 1380, 1290)} y={y} s={pv(v, 1.65, 1.4)} seed={540} mood={f >= you ? 'grin' : f >= gone ? 'flat' : f >= wait ? 'wow' : 'flat'} arms={f >= you ? 'reach' : 'down'} look={-0.6} flip={f >= you} />
			<P f={f} a={say} out={gone - 6} x={pv(v, 700, 930)} y={pv(v, 230, 190)}><Say x={0} y={0} text="mam nadzieję, że dobrze" size={pv(v, 80, 80)} h={150} tx={-150} ty={150} /></P>
			<P f={f} a={wait} out={gone - 6} x={pv(v, 1420, 1310)} y={pv(v, 250, 430)}><Say x={0} y={0} text="…" size={110} w={230} h={130} tx={-20} ty={110} color={GREY} seed={7545} /><Check ok={false} draw={prog(f, wait + 10, 10)} s={1} /></P>
			<P f={f} a={gone} out={you - 6} x={960} y={pv(v, 330, 330)}><Stamp text="efekt znika" rot={-7} s={1.4} /></P>
			<P f={f} a={T(12, 'sam')} x={pv(v, 1160, 1040)} y={pv(v, 250, 230)}><Say x={0} y={0} text="czuję się nieźle!" size={98} h={160} tx={150} ty={150} color={C.red} seed={7550} /></P>
		</g>
	);
};
const R4: R = ({f, v}) => {
	const y = pv(v, FL, VFL);
	const wr = T(14, 'Wrocławiu');
	const ak = T(15, 'akademikach');
	const helped = T(16, 'pomagali');
	return (
		<g>
			<L f={f} a={T(13, 'dobry')} out={wr - 8} text="dobry nastrój?" x={960} y={pv(v, 235, 250)} size={150} color={C.blue} />
			<Fl v={v} />
			{f < wr - 4 && <Hero x={960} y={y} s={pv(v, 1.8, 1.6)} seed={540} mood="grin" arms="up" />}
			<P f={f} a={wr} x={pv(v, 700, 960)} y={y} s={pv(v, 1, 0.98)}>
				<Rough shape={{t: 'rect', x: -400, y: -640, w: 800, h: 640}} o={{fill: LIGHT, fillStyle: 'solid', strokeWidth: 9}} seed={7560} />
				<Rough shape={{t: 'rect', x: -330, y: -720, w: 660, h: 110}} o={{fill: C.paper, fillStyle: 'solid', strokeWidth: 7}} seed={7561} />
				<Txt text="akademik, Wrocław" x={0} y={-642} size={78} seed={7562} />
				{Array.from({length: 8}, (_, k) => {
					const lit = f >= ak + k * 4;
					return (
						<g key={k} transform={`translate(${-285 + (k % 4) * 190} ${-440 + Math.floor(k / 4) * 220})`}>
							<Rough shape={{t: 'rect', x: -75, y: -85, w: 150, h: 170}} o={{fill: lit ? '#FFE9A8' : C.paper, fillStyle: 'solid', strokeWidth: 6}} seed={7565 + k} />
							{lit && <Face k={k} f={f} />}
						</g>
					);
				})}
			</P>
			<P f={f} a={T(15, 'wcale')} out={helped - 6} x={pv(v, 1420, 790)} y={pv(v, 300, 150)}><Say x={0} y={0} text="tak sobie…" size={96} h={150} tx={-190} ty={130} color={GREY} seed={7600} /></P>
			<P f={f} a={T(15, 'czuje')} out={helped - 6} x={pv(v, 1420, 1200)} y={pv(v, 540, 270)}><Say x={0} y={0} text="kiepsko" size={96} h={150} tx={-190} ty={100} color={GREY} seed={7605} /></P>
			<P f={f} a={helped} x={pv(v, 1440, 960)} y={pv(v, 460, 70)}><Heart s={pv(v, 0.9, 0.7)} /><Txt text="i tak pomagali" x={0} y={pv(v, 180, 130)} size={100} color={C.red} seed={7608} /></P>
		</g>
	);
};
const R5: R = ({f, v}) => (
	<Bars f={f} v={v} items={[
		{v: 27.5, label: '27,5%', t: T(17, '27,5%'), from: T(17) - 14, under: 'bez pytania', color: LIGHT, say: 'pomożesz?', hair: 'long'},
		{v: 62.5, label: '62,5%', t: T(18, '62,5%'), from: T(18) - 18, under: 'z pytaniem', color: SC[4], say: 'jak się masz?', hair: 'long'},
	]} stamp={{text: 'ponad ×2', t: T(18, '62,5%') + 20}} />
);
const R6: R = ({f, v}) => {
	const y = pv(v, FL, VFL);
	const obc = T(20);
	const zn = T(21);
	const st = T(22);
	const fr = T(22, 'znajomego');
	const xs = pv(v, [560, 1360], [690, 1230]);
	return (
		<g>
			<Fl v={v} />
			<MarkTitle text="rozmowa" x={960} y={pv(v, 260, 240)} f={f} a={T(19, 'rozmowa')} out={obc - 8} size={180} />
			<L f={f} a={T(19) + 6} out={T(19, 'rozmowa') - 8} text="proste wyjaśnienie" x={960} y={pv(v, 250, 220)} size={pv(v, 120, 108)} color={GREY} />
			<Other x={xs[0]} y={y} s={pv(v, 1.7, 1.45)} seed={7610} mood={f >= zn ? 'smile' : 'flat'} arms={f >= zn ? 'reach' : 'down'} color={f >= st && f < fr ? GREY : undefined} />
			<Hero x={xs[1]} y={y} s={pv(v, 1.7, 1.45)} seed={540} mood={f >= fr ? 'grin' : f >= zn ? 'smile' : 'flat'} arms={f >= T(23) ? 'reach' : 'down'} flip={f >= T(23)} look={-0.6} />
			<P f={f} a={obc} out={zn - 6} x={pv(v, 700, 790)} y={pv(v, 230, 180)}><Say x={0} y={0} text="bilet, proszę" size={92} h={140} tx={-90} ty={140} seed={7615} /></P>
			<P f={f} a={T(20, 'wymieniamy')} out={zn - 6} x={pv(v, 1340, 1200)} y={pv(v, 240, 390)}><Say x={0} y={0} text="proszę" size={92} h={140} tx={40} ty={120} seed={7618} /></P>
			{f >= zn && f < st && [['i jak było?', 0], ['super, a u ciebie?', 10], ['opowiadaj!', 20]].map(([t, d], k) => (
				<P key={k} f={f} a={zn + (d as number)} x={pv(v, [640, 1300, 960][k], [740, 1060, 800][k])} y={pv(v, [170, 280, 440][k], [120, 290, 460][k])}><Say x={0} y={0} text={t as string} size={80} tx={[-50, 60, -60][k]} ty={100} color={C.red} seed={7620 + k * 5} /></P>
			))}
			<L f={f} a={st + 4} out={fr - 6} text="obcy" x={xs[0]} y={pv(v, 330, 420)} size={130} color={GREY} />
			<L f={f} a={fr} text="znajomy" x={xs[0]} y={pv(v, 330, 420)} size={130} color={C.red} />
			<P f={f} a={fr} x={960} y={pv(v, 480, 640)} s={1 + 0.07 * Math.sin(f / 4)}><Heart s={1.1} /></P>
			<L f={f} a={T(23, 'pomaga')} text="pomaga się" x={xs[1]} y={pv(v, 330, 290)} size={pv(v, 120, 104)} color={C.blue} />
		</g>
	);
};
const R7: R = ({f, v}) => (
	<g>
		<L f={f} a={T(24, 'kampusie')} out={T(25, '11%') - 10} text="test na kampusie" x={960} y={pv(v, 190, 130)} size={110} color={GREY} />
		<Bars f={f} v={v} items={[
			{v: 11, t: T(25, '11%'), from: T(24) - 10, under: 'mówił sam', color: LIGHT, prop: <Coin d={70} text="zł" />},
			{v: 31, t: T(26, '31%'), from: T(26) - 14, under: 'porozmawiał', color: SC[4], say: 'co studiujesz?', prop: <Coin d={70} text="zł" />},
		]} stamp={{text: 'prawie ×3', t: T(26, '31%') + 14}} />
	</g>
);
const R8: R = ({f, v}) => {
	const s1 = T(29, 'pytanie');
	const s2 = T(29, 'prośba');
	const nz = T(31, 'uprzejma');
	const x1 = pv(v, 860, 690);
	const x2 = pv(v, 1420, 1230);
	const yy = pv(v, 660, 570);
	return (
		<Rec f={f} v={v} a={T(27)} q={T(27, 'rozpoznać')} b={T(28)} ask={T(28, 'kolejności')} out={T(30) - 6} lines={['po kolejności']} mood={f >= T(30) ? 'smile' : 'flat'}>
			{[[s1, x1, '1. pytanie', SC[1]], [s2, x2, '2. prośba', SC[4]]].map(([a, x, t, c], k) => (
				<P key={k} f={f} a={a as number} out={nz - 8} x={x as number} y={yy}>
					<Rough shape={{t: 'rect', x: -220, y: -80, w: 440, h: 160}} o={{fill: c as string, fillStyle: 'hachure', hachureGap: 14, strokeWidth: 7}} seed={7640 + k} />
					<Txt text={t as string} x={0} y={32} size={96} seed={7645 + k} />
				</P>
			))}
			{f >= s2 - 8 && f < nz - 6 && <Arrow x0={x1 + 235} y0={yy} x1={x2 - 235} y1={yy} draw={prog(f, s2 - 8, 8)} color={C.red} />}
			<P f={f} a={T(30)} out={nz - 6} x={pv(v, 900, 960)} y={pv(v, 280, 250)}><Say x={0} y={0} text="dziękuję, dobrze" size={104} h={160} tx={pv(v, -250, 0)} ty={150} color={C.blue} seed={7650} /></P>
			<L f={f} a={nz} text="uprzejmość" x={pv(v, 1200, 960)} y={pv(v, 330, 160)} size={150} color={C.blue} />
			<L f={f} a={T(31, 'jeszcze')} text="≠" x={pv(v, 1200, 960)} y={pv(v, 500, 320)} size={190} />
			<L f={f} a={T(31, 'zgoda')} text="zgoda" x={pv(v, 1200, 960)} y={pv(v, 660, 480)} size={170} color={C.red} />
		</Rec>
	);
};
export const B5 = chapter({
	lines: LINES, vo: 'lb5_vo.wav', i: 4,
	rooms: [[0, R0], [T(2), R1], [T(5), R2], [T(7), R3], [T(13), R4], [T(17), R5], [T(19), R6], [T(24), R7], [T(27), R8]],
	hits: [T(1), T(6, '25%'), T(11, 'zniknął'), T(22, 'znajomego'), T(27, 'rozpoznać')],
	cut: [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 24, 25, 26],
});
