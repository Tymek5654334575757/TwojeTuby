// Sztuczka 2: twoje imię (Howard, Gengler i Jain 1995, 1997; Doliński 2005).
import React from 'react';
import {LINES} from './lb2.gen';
import {C, Rough, Txt, G, makeT, pk, prog, pv, SC, GREY, LIGHT, Hero, Other, Floor, Say, ExpCard, Sheet, Heart, Stamp, Biscuit, Balance, HeadProfile, Win, Check, Arrow, Btn, L, P, Bars, Rec, Badge, FL, VFL, chapter} from './lbkit';

const T = makeT(LINES);
type R = React.FC<{f: number; v: boolean}>;
const Fl = ({v}: {v: boolean}) => <Floor x0={pv(v, 200, 440)} x1={pv(v, 1720, 1480)} y={pv(v, FL, VFL)} />;

const R0: R = ({f, v}) => {
	const y = pv(v, FL, VFL);
	const me = T(1, 'imię');
	return (
		<g>
			<Fl v={v} />
			{[0, 1, 2, 3, 4, 5].map((k) => (
				<Other key={k} x={960 + (k < 3 ? k - 3.4 : k - 1.6) * pv(v, 210, 130)} y={y - (k % 2) * 40} s={pv(v, 1.15, 0.95)} seed={6800 + k * 11} color={GREY} hair={k % 3 === 0 ? 'long' : k % 3 === 1 ? 'bun' : undefined} mood={Math.floor(f / 6 + k) % 2 ? 'wow' : 'flat'} />
			))}
			{[0, 1, 2, 3].map((k) => (
				<P key={k} f={f} a={6 + k * 9} out={me - 8} x={960 + [-560, -300, 330, 580][k] * pv(v, 1, 0.62)} y={[330, 200, 220, 350][k] + Math.sin(f / 8 + k) * 14}>
					<Txt text={['bla bla', 'i wtedy…', 'no wiesz', 'bla bla'][k]} x={0} y={0} size={70} color={GREY} seed={6830 + k} />
				</P>
			))}
			<Hero x={960} y={y} s={pv(v, 1.8, 1.5)} seed={540} mood={f >= me ? 'wow' : 'flat'} arms={f >= me ? 'shrug' : 'down'} look={f >= me ? 0.8 : 0} />
			<P f={f} a={me} x={960} y={pv(v, 180, 280)} s={1.25} r={-3}>
				<Say x={0} y={0} text="Marek!" size={120} h={190} tx={30} ty={140} color={C.red} />
			</P>
		</g>
	);
};
const R1: R = ({f, v}) => {
	const y = pv(v, FL, VFL);
	const name = T(4, 'imieniu');
	const no = T(4, 'innych');
	return (
		<g>
			<Fl v={v} />
			<G x={960} y={pv(v, 208, 180)} s={pv(v, 0.74, 0.82)}>
				<ExpCard year="lata 90." who="Daniel Howard z zespołem" f={f} a={T(2, 'latach')} out={T(3, 'ciasteczka') - 8} w={780} />
			</G>
			<Other x={pv(v, 480, 600)} y={y} s={pv(v, 1.7, 1.45)} seed={6850} coat arms={f >= T(3, 'proponował') ? 'reach' : 'down'} mood="smile">
				{f >= T(3, 'proponował') && <G x={130} y={-240} s={pk(f, T(3, 'proponował'))}><Biscuit d={80} /></G>}
			</Other>
			{[0, 1].map((k) => (
				<Other key={k} x={pv(v, 1140 + k * 340, 1020 + k * 280)} y={y} s={pv(v, 1.5, 1.25)} seed={6860 + k * 9} hair={k ? 'bun' : undefined} look={-0.7} mood={k === 0 && f >= name ? 'grin' : 'flat'} arms={k === 0 && f >= name ? 'up' : 'down'} />
			))}
			<P f={f} a={T(3, 'ciasteczka')} out={T(4) - 4} x={960} y={pv(v, 250, 260)}>
				{[0, 1, 2].map((k) => <G key={k} x={(k - 1) * 190} y={Math.sin(f / 7 + k) * 14}><Biscuit d={150} seed={6870 + k} /></G>)}
			</P>
			<P f={f} a={name} x={pv(v, 1080, 980)} y={pv(v, 270, 420)}>
				<Say x={0} y={0} text="Marek!" size={90} tx={50} ty={110} color={C.red} />
			</P>
			<P f={f} a={no} x={pv(v, 1500, 1310)} y={pv(v, 270, 260)}>
				<Say x={0} y={0} text="ty tam…" size={80} tx={0} ty={110} color={GREY} seed={6880} />
			</P>
		</g>
	);
};
const R2: R = ({f, v}) => (
	<g>
		<Bars f={f} v={v} items={[
			{v: 77, t: T(5, '77%'), from: T(5) - 14, under: 'po imieniu', color: SC[1], say: 'Marek!', coat: true, prop: <Biscuit d={70} />},
			{v: 38, t: T(6, '38%'), from: T(6) - 16, under: 'bez imienia', color: LIGHT, say: 'ty tam…', coat: true, prop: <Biscuit d={70} seed={5055} />},
		]} />
		<P f={f} a={T(7)} x={960} y={pv(v, 240, 160)}>
			<G x={-150} y={0}><Biscuit d={120} /></G>
			<Txt text="=" x={0} y={34} size={120} color={C.red} seed={6890} />
			<G x={150} y={0}><Biscuit d={120} seed={5055} /></G>
		</P>
	</g>
);
const R3: R = ({f, v}) => {
	const kom = T(9, 'komplement');
	const wa = T(10, 'ważny');
	return (
		<g>
			<G x={pv(v, 620, 960)} y={pv(v, 560, 640)} s={pv(v, 1.7, 1.75)}>
				<HeadProfile draw={prog(f, T(8) - 10, 18)}>
					{f >= T(9) - 4 && (
						<G x={-20} y={-60} s={pk(f, T(9) - 4) * 0.6} r={Math.sin(f / 8) * 5}>
							{f < kom ? <Badge name="Marek" /> : <Heart s={1.5} />}
						</G>
					)}
				</HeadProfile>
			</G>
			<L f={f} a={T(8)} out={T(9) - 6} text="dlaczego?" x={pv(v, 1330, 960)} y={pv(v, 480, 160)} size={150} color={C.blue} />
			<L f={f} a={T(9, 'imię')} text="imię" x={pv(v, 1330, 760)} y={pv(v, 340, 150)} size={110} out={T(10) - 4} />
			<L f={f} a={kom} text="= komplement" x={pv(v, 1330, 1080)} y={pv(v, 480, 150)} size={pv(v, 120, 100)} color={C.red} out={T(10) - 4} />
			<L f={f} a={T(10, 'pamięta')} text="pamięta mnie" x={pv(v, 1330, 960)} y={pv(v, 400, 110)} size={pv(v, 110, 100)} />
			<L f={f} a={wa} text="jestem ważny" x={pv(v, 1330, 960)} y={pv(v, 560, 220)} size={pv(v, 120, 110)} color={C.red} />
		</g>
	);
};
const R4: R = ({f, v}) => {
	const y = pv(v, FL, VFL);
	const bad = T(12, 'nie');
	const low = T(13);
	return (
		<g>
			<Fl v={v} />
			<Hero x={pv(v, 560, 640)} y={y} s={pv(v, 1.6, 1.35)} seed={540} mood={f >= T(13, 'miłe') ? 'smile' : f >= T(12, 'osoby') ? 'worry' : 'flat'} bend={f >= bad && f < T(13, 'miłe') ? 0.5 : 0} />
			<L f={f} a={T(11, 'zaskakujący')} out={low - 6} text="zaskoczenie" x={pv(v, 1220, 960)} y={pv(v, 180, 120)} size={110} color={C.blue} />
			<P f={f} a={T(11)} out={low - 4} x={pv(v, 1220, 1160)} y={pv(v, 540, 540)}>
				<Sheet w={300} lines={5} />
				{f >= bad && <Check ok={false} draw={prog(f, bad, 10)} s={2} />}
			</P>
			<P f={f} a={low} x={pv(v, 1240, 1150)} y={pv(v, 520, 560)} s={pv(v, 1.4, 1.1)}>
				<Balance tilt={-0.55 * prog(f, T(13, 'waży'), 14)} left={<Heart s={0.8} />} right={<Sheet w={70} />} />
			</P>
			<L f={f} a={T(13, 'waży')} text="miłe słowo waży więcej" x={pv(v, 1220, 960)} y={pv(v, 200, 140)} size={pv(v, 96, 92)} color={C.red} />
		</g>
	);
};
const R5: R = ({f, v}) => {
	const y = pv(v, FL, VFL);
	const xa = pv(v, 520, 620);
	const xb = pv(v, 1400, 1300);
	const other = T(15, 'ktoś');
	const no = T(16, 'nie');
	const fast = T(17, 'oddawali');
	return (
		<g>
			<Fl v={v} />
			<L f={f} a={T(14, 'Dariusz')} out={T(15) - 4} text="Dariusz Doliński" x={960} y={pv(v, 200, 160)} size={120} />
			<Other x={xa} y={y} s={pv(v, 1.6, 1.35)} seed={6900} mood="smile" arms="reach" />
			<Hero x={960} y={y} s={pv(v, 1.4, 1.2)} seed={540} mood="smile" look={f >= other && f < fast ? 0.8 : -0.8} arms={f >= fast ? 'hold' : 'down'} />
			<P f={f} a={T(15)} out={T(18) - 6} x={xa} y={pv(v, 270, 420)}>
				<Say x={0} y={0} text="Marek!" size={86} tx={0} ty={110} color={C.red} />
			</P>
			{f >= other - 4 && <Other x={xb} y={y} s={pv(v, 1.6, 1.35) * pk(f, other - 4)} seed={6910} hair="bun" mood="flat" arms="reach" flip />}
			<P f={f} a={other + 6} out={T(18) - 6} x={xb} y={pv(v, 270, 420)}>
				<Say x={0} y={0} text="ankieta?" size={80} tx={0} ty={110} seed={6920} />
			</P>
			<P f={f} a={no} out={T(18) - 6} x={xb} y={pv(v, 270, 420)}>
				<Check ok={false} draw={prog(f, no, 10)} s={1.4} />
			</P>
			{[0, 1, 2, 3].map((k) => {
				const p = prog(f, fast + k * 26, 18);
				return p > 0 ? (
					<G key={k} x={pv(v, 1010, 990) - p * pv(v, 330, 230)} y={pv(v, 640, 800) - Math.sin(p * Math.PI) * 130 - p * k * 14} r={-14 + k * 7}>
						<Sheet w={110} seed={5020 + k * 6} />
					</G>
				) : null;
			})}
			<P f={f} a={T(18, 'przykleja')} x={pv(v, 740, 790)} y={pv(v, 400, 560)} s={1 + Math.sin(f / 5) * 0.06}>
				<Heart s={1} />
			</P>
			<L f={f} a={T(18)} text="sympatia → jedna osoba" x={960} y={pv(v, 190, 150)} size={pv(v, 104, 92)} color={C.red} />
		</g>
	);
};
const R6: R = ({f, v}) => {
	const prg = T(22);
	const tab = T(23);
	const w = pv(v, 1160, 960);
	const names = ['Kasiu', 'Marku', 'Aniu', 'Piotrze'];
	const cur = names[Math.floor(Math.max(0, f - T(22, 'imię')) / 8) % 4];
	return (
		<g>
			<P f={f} a={T(19) + 2} out={tab - 5} x={960} y={pv(v, 520, 480)}>
				<Win w={w} h={620} title="skrzynka">
					<L f={f} a={T(19, 'swojej')} out={T(20) - 8} text="2 nowe wiadomości" x={0} y={40} size={110} color={C.blue} />
					{f < prg - 2 ? (
						[['Kasiu, mamy coś dla ciebie', T(20)], ['Marku, twój koszyk czeka', T(21)]].map(([t, a], k) =>
							f >= (a as number) - 4 ? (
								<G key={k} x={0} y={-110 + k * 210} s={pk(f, (a as number) - 4)}>
									<Rough shape={{t: 'rect', x: -w * 0.45, y: -75, w: w * 0.9, h: 160}} o={{fill: k ? LIGHT : '#EEF4FF', fillStyle: 'solid', strokeWidth: 6}} seed={6930 + k} />
									<Txt text={t as string} x={0} y={30} size={pv(v, 88, 78)} seed={6935 + k} />
								</G>
							) : null,
						)
					) : (
						<g>
							<Rough shape={{t: 'rect', x: -w * 0.42, y: -120, w: w * 0.38, h: 170}} o={{fill: SC[0], fillStyle: 'hachure', hachureGap: 11, strokeWidth: 7}} seed={6940} />
							<Txt text={f >= T(22, 'imię') ? cur : '…'} x={-w * 0.23} y={0} size={110} color={C.red} seed={6941} />
							<Txt text=", mamy coś…" x={w * 0.2} y={0} size={92} seed={6942} />
							<Txt text="puste miejsce na imię" x={0} y={190} size={76} color={GREY} draw={prog(f, T(22, 'puste') - 4, 12)} seed={6943} />
						</g>
					)}
				</Win>
			</P>
			{f >= tab - 2 && (
				<G x={960} y={pv(v, 600, 600)}>
					{names.concat(['Ewo']).map((n, k) => (
						<g key={k} transform={`translate(0 ${-260 + k * 120})`}>
							<Rough shape={{t: 'rect', x: -400, y: -60, w: 800, h: 120}} o={{fill: k === 1 ? SC[0] : C.paper, fillStyle: k === 1 ? 'hachure' : 'solid', strokeWidth: 5}} draw={prog(f, tab + k * 4, 8)} seed={6950 + k} />
							<Txt text={n} x={-360} y={26} size={76} anchor="start" draw={prog(f, tab + k * 4, 8)} seed={6960 + k} />
							<Txt text={`klient ${1041 + k * 37}`} x={360} y={26} size={64} color={GREY} anchor="end" draw={prog(f, tab + k * 4, 8)} seed={6970 + k} />
						</g>
					))}
				</G>
			)}
			<L f={f} a={T(24, 'tabela')} text="pamięta cię tabela" x={960} y={pv(v, 210, 160)} size={pv(v, 120, 110)} color={C.red} />
		</g>
	);
};
const R7: R = ({f, v}) => {
	const src: [string, number][] = [['formularz', T(27, 'formularza')], ['identyfikator', T(27, 'identyfikatora')], ['ekran', T(27, 'ekranu')]];
	const tech = T(28, 'technika');
	return (
		<Rec f={f} v={v} a={T(25)} q={T(25, 'rozpoznać')} b={T(26)} ask={T(26, 'skąd')} lead="„Marek, Marek…”" lines={['skąd zna', 'moje imię?']}>
			{src.map(([t, a], k) => (
				<P key={k} f={f} a={a} x={v ? (k === 1 ? 1250 : 680) : 880 + k * 330} y={pv(v, 660, [540, 640, 700][k])} r={(k - 1) * 3}>
					<Rough shape={{t: 'rect', x: -152, y: -62, w: 304, h: 124}} o={{fill: C.paper, fillStyle: 'solid', strokeWidth: 6}} seed={6980 + k} />
					<Txt text={t} x={0} y={22} size={60} seed={6985 + k} />
				</P>
			))}
			<P f={f} a={tech} x={pv(v, 1200, 1240)} y={pv(v, 840, 870)}>
				<Stamp text="to technika" rot={-6} s={pv(v, 1.1, 0.9)} />
			</P>
		</Rec>
	);
};
export const B2 = chapter({
	lines: LINES, vo: 'lb2_vo.wav', i: 1,
	rooms: [[0, R0], [T(2), R1], [T(5), R2], [T(8), R3], [T(11), R4], [T(14), R5], [T(19), R6], [T(25), R7]],
	hits: [T(1, 'imię'), T(5, '77%'), T(16, 'nie'), T(24, 'tabela'), T(25, 'rozpoznać')],
	cut: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
});
