// Sztuczka 1: „ja też!” (Burger i in. 2004, przypadkowe podobieństwo).
import React from 'react';
import {LINES} from './lb1.gen';
import {C, Rough, Txt, G, makeT, pk, prog, pv, SC, GREY, LIGHT, Hero, Other, Floor, Say, ExpCard, MarkTitle, Calendar, Sheet, Heart, Car, Stamp, CanBox, Coin, Dots, Check, House, L, P, Bars, Rec, Badge, Finger, FL, VFL, chapter} from './lbkit';

const T = makeT(LINES);
type R = React.FC<{f: number; v: boolean}>;
const Fl = ({v}: {v: boolean}) => <Floor x0={pv(v, 200, 440)} x1={pv(v, 1720, 1480)} y={pv(v, FL, VFL)} />;

const R0: R = ({f, v}) => {
	const y = pv(v, FL, VFL);
	const j = T(2, 'ja');
	return (
		<g>
			<Fl v={v} />
			<Other x={pv(v, 560, 640)} y={y} s={pv(v, 1.7, 1.5)} seed={6601} hair="long" arms={f >= T(1) ? 'reach' : 'down'} mood="smile" />
			<Hero x={pv(v, 1360, 1290)} y={y} s={pv(v, 1.7, 1.5)} seed={540} mood={f >= j ? 'grin' : 'flat'} arms={f >= j ? 'up' : 'down'} look={-0.7} />
			{f < T(1) - 6 && <MarkTitle text="„ja też!”" x={960} y={pv(v, 250, 240)} f={f} a={T(0, 'ja')} size={170} color={C.red} />}
			<P f={f} a={3} out={T(0, 'ja') - 8} x={pv(v, 1330, 1200)} y={pv(v, 210, 260)}>
				<Say x={0} y={0} text="kto to?" size={92} h={150} tx={20} ty={130} color={GREY} seed={6605} />
			</P>
			<P f={f} a={T(1, '12')} x={960} y={pv(v, 560, 460)} s={pv(v, 1.1, 1)}>
				<Calendar top="maj" big="12" w={230} />
			</P>
			<P f={f} a={T(1)} out={j - 6} x={pv(v, 650, 840)} y={pv(v, 250, 180)}>
				<Say x={0} y={0} text="urodziny 12 maja?" size={72} tx={-20} ty={110} />
			</P>
			<P f={f} a={j} x={pv(v, 1300, 1180)} y={pv(v, 250, 200)} s={1.2} r={4}>
				<Say x={0} y={0} text="ja też!" size={92} h={150} tx={30} ty={130} color={C.red} />
			</P>
		</g>
	);
};
const R1: R = ({f, v}) => {
	const y = pv(v, FL, VFL);
	const same = T(4, 'tego');
	const ess = T(5, 'przeczytanie');
	return (
		<g>
			<Fl v={v} />
			<G x={pv(v, 960, 960)} y={pv(v, 208, 180)} s={pv(v, 0.74, 0.82)}>
				<ExpCard year="2004" who="Jerry Burger z zespołem" f={f} a={T(3, '2004')} out={T(4) - 2} w={760} />
			</G>
			<Other x={pv(v, 620, 660)} y={y} s={pv(v, 1.6, 1.4)} seed={6601} hair="long" mood="smile" arms={f >= T(5) ? 'reach' : 'down'} look={0.7} />
			<Hero x={pv(v, 1300, 1260)} y={y} s={pv(v, 1.6, 1.4)} seed={540} mood={f >= same ? 'smile' : 'flat'} arms="down" look={-0.7} />
			{[0, 1].map((k) => (
				<P key={k} f={f} a={k ? same : T(4, 'osoba')} out={T(5) - 4} x={pv(v, 620 + k * 680, 660 + k * 600)} y={pv(v, 245, 420)}>
					<Calendar top="maj" big="12" w={210} seed={6620 + k * 5} />
				</P>
			))}
			<P f={f} a={same + 8} out={T(5) - 4} x={960} y={pv(v, 280, 420)}>
				<Txt text="=" x={0} y={40} size={150} color={C.red} seed={6630} />
			</P>
			<P f={f} a={T(5, 'prosiła')} x={pv(v, 700, 760)} y={pv(v, 230, 260)}>
				<Say x={0} y={0} text="mam prośbę…" size={76} tx={-30} ty={120} />
			</P>
			{f >= ess - 4 && (
				<G x={pv(v, 800, 780) + prog(f, ess + 8, 22) * pv(v, 230, 200)} y={pv(v, 590, 700) - Math.sin(prog(f, ess + 8, 22) * Math.PI) * 90} s={pk(f, ess - 4) * 1.2} r={-8 + 16 * prog(f, ess + 8, 22)}>
					<Sheet w={130} lines={4} />
				</G>
			)}
		</g>
	);
};
const R2: R = ({f, v}) => (
	<Bars f={f} v={v} items={[
		{v: 34, t: T(6, '34%'), from: T(6) - 14, under: 'inna data', color: LIGHT, say: 'proszę…', hair: 'long', prop: <Sheet w={64} />},
		{v: 62, t: T(7, '62%'), from: T(7) - 20, under: 'ta sama data', color: SC[0], say: 'ja też!', hair: 'long', prop: <Sheet w={64} seed={5025} />},
	]} stamp={{text: 'prawie ×2', t: T(8, 'dwa')}} />
);
const R3: R = ({f, v}) => {
	const y = pv(v, FL, VFL);
	const id = T(10, 'identyfikatorze');
	const more = T(10, 'wyraźnie');
	return (
		<g>
			<Fl v={v} />
			<L f={f} a={T(9, 'imię')} text="to samo imię" x={960} y={pv(v, 200, 160)} size={110} color={C.red} />
			<Other x={pv(v, 560, 640)} y={y} s={pv(v, 1.6, 1.4)} seed={6640} hair="bun" mood="smile" arms="down" />
			<G x={960} y={y} s={pv(v, 1.3, 1.1)}>
				<CanBox w={220} label="pomoc" />
			</G>
			<Hero x={pv(v, 1360, 1280)} y={y} s={pv(v, 1.6, 1.4)} seed={540} mood={f >= T(10, 'darczyńca') ? 'grin' : 'flat'} arms={f >= more ? 'reach' : 'down'} flip look={0.6} />
			<P f={f} a={id} x={pv(v, 560, 640)} y={y - pv(v, 235, 205)} r={-4}>
				<Badge name="Ania" w={230} />
			</P>
			<P f={f} a={T(10, 'darczyńca')} x={pv(v, 1360, 1280)} y={y - pv(v, 235, 205)} r={4}>
				<Badge name="Ania" w={230} seed={6310} />
			</P>
			{[0, 1, 2, 3, 4].map((k) => {
				const a = more + k * 8;
				const p = prog(f, a, 16);
				return f >= a && p < 1 ? (
					<G key={k} x={pv(v, 1220, 1180) - p * pv(v, 260, 220)} y={pv(v, 620, 780) - Math.sin(p * Math.PI) * 170 + p * 10}>
						<Coin d={84} text="1 $" seed={6650 + k} />
					</G>
				) : null;
			})}
		</g>
	);
};
const R4: R = ({f, v}) => {
	const xa = pv(v, 560, 700);
	const xb = pv(v, 1360, 1220);
	const most = T(14, 'zdecydowana');
	const half = T(16, 'połowa');
	const intro = f < T(13);
	const col = (x: number, tt: string, share: number, a: number, a0: number, res: string, r: number, color: string) => (
		<g>
			<L f={f} a={a} text={tt} x={x} y={pv(v, 220, 130)} size={pv(v, 84, 78)} />
			{f >= a0 && (
				<G x={x - pv(v, 234, 207)} y={pv(v, 290, 200)}>
					<Dots n={50} cols={10} gap={pv(v, 52, 46)} r={pv(v, 20, 18)} col={(i) => (i < share && f >= a ? C.red : '#E6DCC6')} draw={prog(f, a0, 18)} />
				</G>
			)}
			<P f={f} a={r} x={x} y={pv(v, 700, 720)}>
				<Rough shape={{t: 'rect', x: -210, y: -90, w: 420, h: 200}} o={{fill: color, fillStyle: 'hachure', hachureGap: 12, strokeWidth: 7}} seed={6670 + share} />
				<Txt text="zgoda:" x={0} y={-20} size={60} color={GREY} seed={6680 + share} />
				<Txt text={res} x={0} y={66} size={84} color={C.red} seed={6681 + share} />
			</P>
		</g>
	);
	return (
		<g>
			{intro ? (
				<g>
					<L f={f} a={T(11)} text="trzeci wynik" x={960} y={pv(v, 170, 120)} size={100} color={GREY} />
					<P f={f} a={T(11, 'trzeci')} x={pv(v, 660, 720)} y={pv(v, 560, 560)}>
						<Finger s={pv(v, 1.5, 1.3)} draw={prog(f, T(11, 'trzeci'), 24)} />
					</P>
					<P f={f} a={T(12, 'odcisków')} x={pv(v, 1260, 1200)} y={pv(v, 560, 560)}>
						<Finger s={pv(v, 1.5, 1.3)} color={C.red} draw={prog(f, T(12, 'odcisków'), 24)} seed={6330} />
					</P>
					<L f={f} a={T(12, 'odcisków') + 10} text="=" x={960} y={610} size={170} color={C.red} />
				</g>
			) : (
				<g>
					{col(xa, 'ma go 2% ludzi', 1, T(13, '2%'), T(13) + 1, 'większość', most, SC[0])}
					{col(xb, 'ma go 80% ludzi', 40, T(15, '80%'), T(15), 'ok. połowa', half, LIGHT)}
				</g>
			)}
		</g>
	);
};
const R5: R = ({f, v}) => {
	const y = pv(v, FL, VFL);
	const sign = T(18, 'łączy');
	return (
		<g>
			<Fl v={v} />
			<MarkTitle text="podobieństwo rzadkie" x={960} y={pv(v, 210, 180)} f={f} a={T(17, 'podobieństwo')} size={pv(v, 120, 96)} />
			<Other x={pv(v, 620, 680)} y={y} s={pv(v, 1.6, 1.4)} seed={6601} hair="long" mood="smile" arms="reach" />
			<Hero x={pv(v, 1300, 1240)} y={y} s={pv(v, 1.6, 1.4)} seed={540} mood="smile" arms="reach" flip />
			<Rough shape={{t: 'line', x1: pv(v, 820, 850), y1: pv(v, 540, 740), x2: pv(v, 1100, 1070), y2: pv(v, 540, 740)}} o={{stroke: C.red, strokeWidth: 9}} draw={prog(f, T(18), 20)} seed={6690} />
			<P f={f} a={sign} x={960} y={pv(v, 460, 620)} s={1 + 0.08 * Math.sin(f / 5)}>
				<Heart s={1} />
			</P>
		</g>
	);
};
const R6: R = ({f, v}) => {
	const y = pv(v, FL, VFL);
	const g = T(19, 'babcia');
	const second = f >= T(20) - 3;
	return (
		<g>
			<Fl v={v} />
			<G x={pv(v, 1180, 1130)} y={y} s={pv(v, 1.15, 0.85)}>
				<Car w={620} color={second ? SC[3] : SC[1]} />
			</G>
			<Other x={pv(v, 520, 620)} y={y} s={pv(v, 1.6, 1.4)} seed={6700} mood="grin" arms={f >= g ? 'reach' : 'point'} />
			<P f={f} a={T(19, 'skąd')} out={g - 8} x={pv(v, 700, 800)} y={pv(v, 260, 260)}>
				<Say x={0} y={0} text="skąd pan jest?" size={76} tx={-60} ty={120} />
			</P>
			<P f={f} a={g} out={T(20) - 8} x={pv(v, 820, 900)} y={pv(v, 260, 260)}>
				<Say x={0} y={0} text="moja babcia też stamtąd!" size={76} tx={-150} ty={120} color={C.red} />
			</P>
			<P f={f} a={T(20, 'fotelik')} out={T(20, 'mówi') - 6} x={pv(v, 1240, 1160)} y={pv(v, 380, 520)}>
				<Txt text="fotelik!" x={0} y={0} size={90} color={C.blue} seed={6710} />
				<Rough shape={{t: 'line', x1: 0, y1: 20, x2: 0, y2: 140}} o={{stroke: C.blue, strokeWidth: 8}} seed={6711} />
			</P>
			<P f={f} a={T(20, 'mówi')} x={pv(v, 820, 900)} y={pv(v, 260, 260)}>
				<Say x={0} y={0} text="ja też mam dzieci!" size={80} tx={-150} ty={120} color={C.red} />
			</P>
		</g>
	);
};
const R7: R = ({f, v}) => (
	<g>
		<P f={f} a={T(21)} x={pv(v, 560, 680)} y={pv(v, 480, 420)}>
			<Heart s={1.5} />
			<Txt text="podobieństwo" x={0} y={240} size={84} seed={6720} />
		</P>
		<P f={f} a={T(22, 'nic')} x={960} y={pv(v, 520, 460)}>
			<Txt text="≠" x={0} y={50} size={230} color={C.red} seed={6722} />
		</P>
		<P f={f} a={T(21) + 10} x={pv(v, 1360, 1240)} y={pv(v, 480, 420)}>
			<Sheet w={210} lines={5} />
			<Txt text="oferta" x={0} y={240} size={84} seed={6724} />
		</P>
	</g>
);
const R8: R = ({f, v}) => {
	const c = T(25);
	return (
		<Rec f={f} v={v} a={T(23)} q={T(23, 'rozpoznać')} b={T(24)} ask={T(24, 'co')} lead="„ja też!”" lines={['co to zmienia', 'w tej prośbie?']} mood={f >= c ? 'smile' : 'flat'}>
			<P f={f} a={c} x={pv(v, 1060, 720)} y={pv(v, 780, 700)} s={pv(v, 0.9, 0.8)}>
				<Calendar top="maj" big="12" w={220} />
			</P>
			<P f={f} a={T(25, 'nie')} x={pv(v, 1060, 720)} y={pv(v, 780, 700)}>
				<Check ok={false} draw={prog(f, T(25, 'nie'), 10)} s={1.5} />
			</P>
			<P f={f} a={T(25, 'samochód')} x={pv(v, 1440, 1240)} y={pv(v, 890, 790)} s={pv(v, 0.85, 0.75)}>
				<Car w={480} />
			</P>
		</Rec>
	);
};
export const B1 = chapter({
	lines: LINES, vo: 'lb1_vo.wav', i: 0,
	rooms: [[0, R0], [T(3), R1], [T(6), R2], [T(9), R3], [T(11), R4], [T(17), R5], [T(19), R6], [T(21), R7], [T(23), R8]],
	hits: [T(2, 'ja'), T(7, '62%'), T(14, 'zdecydowana'), T(19, 'babcia'), T(23, 'rozpoznać')],
	cut: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22],
});
