// Sztuczka 3: echo (van Baaren i in. 2003; Kulesza, Doliński i in. 2016).
import React from 'react';
import {LINES} from './lb3.gen';
import {C, Rough, Txt, G, makeT, pk, prog, pv, SC, GREY, LIGHT, Hero, Other, Floor, Say, ExpCard, MarkTitle, Sheet, Heart, Stamp, Coin, Car, PriceTag, Magazine, L, P, Bars, Rec, Chameleon, FL, VFL, chapter, type Arms} from './lbkit';

const T = makeT(LINES);
type R = React.FC<{f: number; v: boolean}>;
const Fl = ({v}: {v: boolean}) => <Floor x0={pv(v, 200, 440)} x1={pv(v, 1720, 1480)} y={pv(v, FL, VFL)} />;

const R0: R = ({f, v}) => {
	const y = pv(v, FL, VFL);
	const a = T(0, 'prawie');
	const w = T(1);
	return (
		<g>
			<Fl v={v} />
			<Hero x={pv(v, 580, 660)} y={y} s={pv(v, 1.7, 1.5)} seed={540} mood="smile" arms={f >= w ? 'reach' : 'down'} look={0.6} />
			<Other x={pv(v, 1340, 1260)} y={y} s={pv(v, 1.7, 1.5)} seed={7001} hair="bun" mood="smile" arms={f >= w ? 'reach' : 'down'} flip opacity={f < w ? 1 - 0.75 * prog(f, a, 14) : 0.25 + 0.75 * prog(f, w, 10)} />
			<P f={f} a={4} out={w - 6} x={960} y={pv(v, 260, 220)}>
				{[1, 0.68, 0.38].map((k, n) => <Rough key={n} shape={{t: 'circle', cx: 0, cy: 0, d: 300 * k * (1 + 0.05 * Math.sin(f / 4 - n))}} o={{strokeWidth: 9, stroke: n === 2 ? C.red : C.ink}} seed={7010 + n} />)}
			</P>
			<P f={f} a={w} x={pv(v, 620, 720)} y={pv(v, 280, 160)}>
				<Say x={0} y={0} text="ładny dzień" size={84} tx={-20} ty={120} />
			</P>
			<P f={f} a={T(1, 'twoje')} x={pv(v, 1300, 1180)} y={pv(v, 280, 370)}>
				<Say x={0} y={0} text="ładny dzień" size={84} tx={20} ty={120} color={C.red} seed={7020} />
			</P>
		</g>
	);
};
const R1: R = ({f, v}) => {
	const y = pv(v, FL, VFL);
	const a = T(4, 'już');
	const ask = T(6);
	const rep = T(7);
	return (
		<g>
			<Fl v={v} />
			<L f={f} a={T(2)} out={T(4) - 4} text="restauracja, Holandia" x={960} y={pv(v, 190, 130)} size={pv(v, 104, 96)} color={GREY} />
			<Rough shape={{t: 'ellipse', cx: pv(v, 1240, 1180), cy: y - 200, w: pv(v, 420, 360), h: 90}} o={{fill: LIGHT, fillStyle: 'solid', strokeWidth: 7}} seed={7030} />
			<Rough shape={{t: 'line', x1: pv(v, 1240, 1180), y1: y - 156, x2: pv(v, 1240, 1180), y2: y}} o={{strokeWidth: 12}} seed={7031} />
			<Hero x={pv(v, 1530, 1390)} y={y} s={pv(v, 1.5, 1.25)} seed={540} mood={f >= rep ? 'grin' : 'flat'} look={-0.7} arms={f >= rep ? 'up' : f >= ask ? 'reach' : 'down'} flip={f >= ask && f < rep} />
			<Other x={pv(v, 580, 640)} y={y} s={pv(v, 1.42, 1.35)} seed={7040} hair="bun" mood="smile" arms="hold">
				<G x={86} y={-190}><Sheet w={66} /></G>
			</Other>
			<P f={f} a={a} out={T(5) - 4} x={pv(v, 720, 760)} y={pv(v, 250, 260)}>
				<Say x={0} y={0} text="już się robi" size={88} tx={-30} ty={120} />
			</P>
			<P f={f} a={T(5, 'słowo')} out={ask - 6} x={pv(v, 720, 800)} y={pv(v, 250, 260)}>
				<Say x={0} y={0} text="słowo w słowo" size={88} tx={-30} ty={120} color={C.red} seed={7050} />
			</P>
			<P f={f} a={ask} x={pv(v, 1310, 1010)} y={pv(v, 170, 150)}>
				<Say x={0} y={0} text="zupa i woda bez gazu?" size={78} tx={80} ty={120} seed={7055} />
			</P>
			<P f={f} a={rep} x={pv(v, 640, 900)} y={pv(v, 325, 370)}>
				<Say x={0} y={0} text="zupa i woda bez gazu" size={78} tx={-60} ty={100} color={C.red} seed={7060} />
			</P>
		</g>
	);
};
const R2: R = ({f, v}) => {
	const more = T(9, 'wyraźnie');
	const pile = (x: number, n: number, a: number) =>
		Array.from({length: n}, (_, k) => {
			const p = prog(f, a + k * 4, 9);
			return p > 0 ? <G key={`${x}${k}`} x={x + (k % 2 ? 8 : -8)} y={pv(v, 760, 840) - k * 42 - (1 - p) * 260}><Coin d={130} text="€" seed={7070 + k} /></G> : null;
		});
	return (
		<g>
			<G x={960} y={pv(v, 230, 190)} s={0.9}>
				<ExpCard year="2003" who="Rick van Baaren z zespołem" f={f} a={T(8, 'Rick') - 4} out={T(9) - 2} w={800} />
			</G>
			<Rough shape={{t: 'line', x1: pv(v, 360, 470), y1: pv(v, 840, 920), x2: pv(v, 1560, 1450), y2: pv(v, 840, 920)}} o={{strokeWidth: 7}} seed={7080} />
			{pile(pv(v, 640, 710), 3, T(8, 'porównał'))}
			{pile(pv(v, 1280, 1210), f >= more ? 9 : 3, f >= more ? more - 14 : T(8, 'porównał') + 6)}
			<L f={f} a={T(8, 'porównał')} text="„już się robi”" x={pv(v, 640, 710)} y={pv(v, 930, 1010)} size={pv(v, 76, 72)} color={GREY} />
			<L f={f} a={T(9, 'słowa')} text="powtórzone słowa" x={pv(v, 1280, 1220)} y={pv(v, 930, 1010)} size={pv(v, 76, 72)} color={C.red} />
			<P f={f} a={T(9, 'więcej')} x={pv(v, 640, 700)} y={pv(v, 330, 330)}>
				<Stamp text="więcej →" rot={-6} s={1} />
			</P>
		</g>
	);
};
const R3: R = ({f, v}) => {
	const y = pv(v, FL, VFL);
	const don = T(11, 'datek');
	return (
		<g>
			<Fl v={v} />
			<G x={pv(v, 760, 850)} y={y} s={pk(f, T(10) - 6) * pv(v, 1, 0.76)}>
				<Rough shape={{t: 'rect', x: -330, y: -560, w: 660, h: 560}} o={{fill: LIGHT, fillStyle: 'solid', strokeWidth: 8}} seed={7090} />
				<Rough shape={{t: 'rect', x: -270, y: -400, w: 540, h: 210}} o={{fill: C.paper, fillStyle: 'solid', strokeWidth: 7}} seed={7091} />
				<Rough shape={{t: 'poly', pts: [[-370, -560], [370, -560], [330, -640], [-330, -640]]}} o={{fill: SC[1], fillStyle: 'hachure', hachureGap: 14, strokeWidth: 8}} seed={7092} />
				<Txt text="KIOSK" x={0} y={-460} size={96} seed={7093} />
				{[-200, 170].map((x, k) => <G key={k} x={x} y={-90} s={0.85}><Magazine w={130} title="prasa" seed={7094 + k * 5} /></G>)}
			</G>
			<Other x={pv(v, 760, 850)} y={y - pv(v, 190, 144)} s={pv(v, 0.75, 0.57)} seed={7100} hair="long" mood="smile" arms={f >= T(11) ? 'reach' : 'down'} />
			<Hero x={pv(v, 1420, 1280)} y={y} s={pv(v, 1.6, 1.35)} seed={540} mood="flat" look={-0.7} arms="hold">
				<G x={96} y={-180} s={0.4}><Magazine w={150} title="prasa" /></G>
			</Hero>
			<P f={f} a={T(11, 'proszono')} x={pv(v, 1230, 1120)} y={pv(v, 260, 220)}>
				<Say x={0} y={0} text="a drobny datek?" size={84} tx={-190} ty={150} color={f >= don ? C.red : C.ink} />
			</P>
		</g>
	);
};
const R4: R = ({f, v}) => (
	<Bars f={f} v={v} items={[
		{v: 50, t: T(12, 'połowa'), from: T(12) - 14, under: 'cisza', color: LIGHT, say: '…', prop: <Coin d={70} text="zł" />},
		{v: 77, t: T(13, '77%'), from: T(12, 'połowa') + 14, under: 'echo', color: SC[1], say: 'echo', hair: 'long', prop: <Coin d={70} text="zł" />},
		{v: 93, t: T(14, '93%'), from: T(13, '77%') + 16, under: pv(v, 'echo + rozmowa', '+ rozmowa'), color: SC[0], say: 'jak dzień?', hair: 'bun', prop: <Coin d={70} text="zł" />},
	]} />
);
const R5: R = ({f, v}) => {
	const y = pv(v, FL, VFL);
	const sit = T(17);
	const talk = T(18);
	const own = T(19, 'ktoś', 1);
	const cols = ['#5BAE6A', '#3A86FF', '#FFC93C', '#E4572E'];
	const pose: Arms = f >= talk ? 'reach' : f >= sit ? 'hips' : f >= T(16, 'zaczynają') ? 'up' : 'down';
	const lag = f - 7;
	const pose2: Arms = lag >= talk ? 'reach' : lag >= sit ? 'hips' : lag >= T(16, 'zaczynają') ? 'up' : 'down';
	return (
		<g>
			{f < T(16) - 2 ? (
				<g>
					<MarkTitle text="efekt kameleona" x={960} y={pv(v, 230, 200)} f={f} a={T(15, 'efekt')} size={pv(v, 140, 120)} />
					<G x={960} y={pv(v, 780, 760)} s={pk(f, T(15) - 6) * pv(v, 1.7, 1.35)}>
						<Chameleon c={cols[Math.floor(Math.max(0, f - T(15)) / 14) % 4]} f={f} />
					</G>
				</g>
			) : (
				<g>
					<Fl v={v} />
					<Other x={pv(v, 620, 680)} y={y} s={pv(v, 1.55, 1.45)} seed={7120} hair="long" mood="smile" arms={pose} />
					<Hero x={pv(v, 1300, 1240)} y={y} s={pv(v, 1.55, 1.45)} seed={540} mood="smile" arms={pose2} flip />
					<L f={f} a={T(16, 'lubią')} out={own - 8} text="kto się lubi, ten się naśladuje" x={960} y={pv(v, 170, 110)} size={pv(v, 92, 82)} color={GREY} />
					{f >= talk && f < own - 6 && [0, 1].map((k) => (
						<P key={k} f={f} a={talk + k * 8} x={pv(v, 700 + k * 520, 760 + k * 400)} y={pv(v, 300, 250 + k * 170)}>
							<Say x={0} y={0} text="no właśnie!" size={72} tx={k ? 40 : -40} ty={110} seed={7130 + k * 5} />
						</P>
					))}
					<P f={f} a={own} x={960} y={pv(v, 260, 230)}>
						<Say x={0} y={0} text="to ktoś swój" size={104} h={170} tx={200} ty={150} color={C.red} seed={7140} />
					</P>
				</g>
			)}
		</g>
	);
};
const R6: R = ({f, v}) => {
	const y = pv(v, FL, VFL);
	const book = T(22);
	return (
		<g>
			{f < book - 3 ? (
				<g>
					<Fl v={v} />
					{[0, 1, 2, 3].map((k) => {
						const arm = (['hips', 'up', 'shrug', 'reach'] as Arms[])[(Math.floor(f / 24) + k) % 4];
						return (
							<g key={k}>
								<Other x={960 + (k - 1.5) * pv(v, 390, 250) - pv(v, 70, 55)} y={y - (k % 2) * 60} s={pv(v, 1.15, 0.95)} seed={7150 + k * 7} hair={k % 2 ? 'bun' : 'long'} arms={arm} mood="smile" />
								<Other x={960 + (k - 1.5) * pv(v, 390, 250) + pv(v, 90, 65)} y={y - (k % 2) * 60} s={pv(v, 1.15, 0.95)} seed={7180 + k * 7} arms={arm} mood="smile" color={f >= T(21) && k === 1 ? C.red : undefined} />
							</g>
						);
					})}
					<L f={f} a={T(20, 'bez')} text="bez żadnego planu" x={960} y={pv(v, 230, 240)} size={pv(v, 120, 110)} color={GREY} />
					<L f={f} a={T(21)} text="ty też" x={960} y={pv(v, 370, 380)} size={120} color={C.red} />
				</g>
			) : (
				<G x={960} y={pv(v, 530, 520)} s={pk(f, book - 4) * pv(v, 1, 0.92)}>
					<Rough shape={{t: 'rect', x: -540, y: -360, w: 1080, h: 720}} o={{fill: C.paper, fillStyle: 'solid', strokeWidth: 9}} seed={7200} />
					<Rough shape={{t: 'line', x1: -540, y1: -210, x2: 540, y2: -210}} o={{strokeWidth: 7}} seed={7201} />
					<Txt text="INSTRUKCJA" x={0} y={-250} size={100} color={C.red} seed={7202} />
					<L f={f} a={T(22) + 8} text="echo" x={0} y={-90} size={110} />
					<L f={f} a={T(23, 'powtarzać')} text="1. powtórz ostatnie słowa" x={-480} y={60} size={90} anchor="start" />
					<L f={f} a={T(23, 'żeby')} text="2. poczekaj" x={-480} y={180} size={90} anchor="start" />
					<L f={f} a={T(23, 'więcej')} text="3. rozmówca powie więcej" x={-480} y={300} size={90} anchor="start" color={C.blue} />
				</G>
			)}
		</g>
	);
};
const R7: R = ({f, v}) => {
	const y = pv(v, FL, VFL);
	const m = T(26, '3000');
	const oops = T(27);
	return (
		<g>
			<Fl v={v} />
			<Other x={pv(v, 480, 600)} y={y} s={pv(v, 1.65, 1.4)} seed={7210} mood={f >= m ? 'grin' : 'smile'} arms={f >= m ? 'up' : 'down'} look={0.6} />
			<Hero x={pv(v, 1420, 1320)} y={y} s={pv(v, 1.65, 1.4)} seed={540} mood={f >= oops ? 'wow' : 'flat'} arms={f >= m && f < oops ? 'shrug' : 'down'} look={-0.6} />
			<G x={960} y={y} s={pv(v, 0.75, 0.55)}><Car w={520} /></G>
			<P f={f} a={T(24)} out={T(26) - 6} x={pv(v, 1370, 1180)} y={pv(v, 270, 170)}>
				<Say x={0} y={0} text="za drogo" size={96} tx={40} ty={130} />
			</P>
			<P f={f} a={T(25)} out={oops - 6} x={pv(v, 560, 760)} y={pv(v, 270, 390)}>
				<Say x={0} y={0} text="za drogo?" size={96} tx={-40} ty={130} color={C.red} seed={7220} />
			</P>
			<P f={f} a={T(26)} out={oops - 6} x={pv(v, 1290, 1030)} y={pv(v, 270, 170)}>
				<Say x={0} y={0} text="mam tylko 3000 zł" size={88} tx={90} ty={130} seed={7225} />
			</P>
			<P f={f} a={oops} x={960} y={pv(v, 300, 300)} r={-4} s={0.8}>
				<PriceTag text="budżet: 3000 zł" w={720} size={110} fill={C.yellow} />
			</P>
		</g>
	);
};
const R8: R = ({f, v}) => {
	const br = T(31, 'przerwę');
	return (
		<Rec f={f} v={v} a={T(28)} q={T(28, 'rozpoznać')} b={T(29)} ask={T(29, 'dodaje')} lead="„za drogo?”" lines={['czy dodaje', 'coś od siebie?']} mood={f >= br ? 'smile' : 'flat'}>
			<P f={f} a={T(30)} out={T(31) - 6} x={pv(v, 1160, 1200)} y={pv(v, 700, 680)}>
				{[1, 0.66, 0.36].map((k, n) => <Rough key={n} shape={{t: 'circle', cx: 0, cy: 0, d: 220 * k}} o={{strokeWidth: 8, stroke: n === 2 ? C.red : C.ink}} seed={7230 + n} />)}
				<Txt text="tylko twoje słowa" x={pv(v, 330, 0)} y={pv(v, 20, 190)} size={pv(v, 76, 68)} seed={7235} />
			</P>
			<P f={f} a={br} x={pv(v, 1160, 1230)} y={pv(v, 700, 740)}>
				<Rough shape={{t: 'circle', cx: 0, cy: 0, d: 260}} o={{fill: SC[0], fillStyle: 'hachure', hachureGap: 10, strokeWidth: 8}} seed={7240} />
				{[-56, 22].map((x, k) => <Rough key={k} shape={{t: 'rect', x, y: -70, w: 34, h: 140}} o={{fill: C.ink, fillStyle: 'solid', strokeWidth: 4}} seed={7241 + k} />)}
			</P>
		</Rec>
	);
};
export const B3 = chapter({
	lines: LINES, vo: 'lb3_vo.wav', i: 2,
	rooms: [[0, R0], [T(2), R1], [T(8), R2], [T(10), R3], [T(12), R4], [T(15), R5], [T(20), R6], [T(24), R7], [T(28), R8]],
	hits: [T(7), T(9, 'więcej'), T(14, '93%'), T(27), T(28, 'rozpoznać')],
	cut: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23],
});
