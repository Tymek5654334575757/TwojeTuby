// Hak, przerywnik i finał filmu „5 sztuczek, po których lubisz obcego” (tylko 16:9).
import React from 'react';
import {LINES as L0} from './lb0.gen';
import {LINES as LZ} from './lbz.gen';
import {LINES as L6} from './lb6.gen';
import {
	C, Rough, Txt, G, makeT, endOf, ip, pk, live, prog, on, shots, hitsAt, Stage, Hero, Other, IconBox, Aha, Say, Floor, Heart, Thought, Cursor, Calendar, Badge, Dots, Row, Check, Stamp,
	RW, SC, GREY, L, P, type Shot,
} from './lbkit';

const FL = 900;
const XS = [400, 680, 960, 1240, 1520];
const LABELS = ['„ja też!”', 'twoje imię', 'echo', 'komplement', 'jak się czujesz?'];
const IconRow: React.FC<{f: number; a: number; y: number; lit?: number[]; s?: number}> = ({f, a, y, lit = [], s = 1}) => (
	<g>
		{XS.map((x, k) => (
			<G key={k} x={x} y={y} s={s * pk(f, a + k * 4) * (1 + 0.16 * (lit[k] ?? 0))}>
				{(lit[k] ?? 0) > 0 && <circle r={120} fill={SC[k]} opacity={0.3 * (lit[k] ?? 0)} />}
				<G x={-75} y={-75}><IconBox i={k} /></G>
			</G>
		))}
	</g>
);

// =================== HAK ===================
const T0 = makeT(L0);
export const HAK_FRAMES = endOf(L0) + 24;
const Hak0: React.FC<{f: number}> = ({f}) => {
	const sym = T0(0, 'sympatię');
	const c = [T0(1, 'wspólna'), T0(1, 'imię') - 6, T0(1, 'pytanie')];
	const like = T0(2, 'lubimy');
	const hard = T0(2, 'trudniej');
	const dbl = T0(3, 'podwajały');
	const g = prog(f, sym, 14);
	return (
		<g>
			<Floor x0={150} x1={1770} y={FL} />
			<Other x={420 + (f < sym ? 0 : g * 60)} y={FL} s={1.8} seed={7701} hair="long" mood="smile" arms={f >= 8 ? 'reach' : 'wave'} color={f < sym ? GREY : undefined} />
			<Hero x={1500} y={FL} s={1.8} seed={540} mood={f >= dbl ? 'grin' : f >= sym ? 'smile' : 'flat'} arms={f >= dbl ? 'up' : 'down'} look={-0.7} />
			<P f={f} a={3} out={c[0] - 8} x={760} y={270}><Say x={0} y={0} text="ja też!" size={110} h={170} tx={-150} ty={150} color={C.red} /></P>
			<P f={f} a={sym} x={960} y={500} s={1 + 0.08 * Math.sin(f / 5)}><Heart s={f >= like ? 1.7 : 1.2} /></P>
			<P f={f} a={c[0]} out={like - 8} x={750} y={210}><Calendar top="maj" big="12" w={190} /></P>
			<P f={f} a={c[1]} out={like - 8} x={1000} y={210}><Badge name="Marek" w={270} /></P>
			<P f={f} a={c[2]} out={like - 8} x={1450} y={190}><Say x={0} y={0} text="jak się czujesz?" size={66} h={140} tx={-60} ty={130} /></P>
			<L f={f} a={hard} out={T0(3) - 6} text="trudniej odmówić" x={960} y={220} size={150} color={C.red} />
			{f >= T0(3, 'badaniach') - 4 && (
				<G x={960} y={700}>
					<G x={-250} y={-20}><Dots n={14} cols={7} gap={84} r={27} col={(i) => (i < (f >= dbl ? 14 : 7) ? SC[3] : '#E6DCC6')} draw={prog(f, T0(3, 'badaniach'), 12)} /></G>
				</G>
			)}
			<P f={f} a={dbl} x={960} y={210}><Stamp text="„tak” ×2" rot={-6} s={1.5} /></P>
		</g>
	);
};
const Hak1: React.FC<{f: number}> = ({f}) => {
	const a = T0(4) - 6;
	const lit = [0, 1, 2, 3, 4].map((k) => live(f, a + 14 + k * 9, a + 26 + k * 9, 4));
	const pl = [T0(5, 'uczelni'), T0(5, 'restauracji'), T0(5, 'kiosku'), T0(5, 'telefon')];
	const rec = T0(6);
	const one = T0(7, 'jedno');
	return (
		<g>
			<L f={f} a={a + 4} text="5 sztuczek" x={960} y={200} size={150} />
			<IconRow f={f} a={a} y={400} lit={lit} s={1.25} />
			{f < rec - 4 && [0, 1, 2, 3, 4].map((k) => <Other key={k} x={200 + ((k * 320 + f * 5) % 1600)} y={1010} s={1.05 * pk(f, a + 10 + k * 4)} seed={7720 + k * 9} walk={f + k * 5} mood="smile" hair={k % 3 === 1 ? 'long' : k % 3 === 2 ? 'bun' : undefined} coat={k === 3} />)}
			{['uczelnia', 'restauracja', 'kiosk', 'telefon'].map((t, k) => <L key={k} f={f} a={pl[k]} out={rec - 8} text={t} x={420 + k * 370} y={650} size={92} color={GREY} seed={7760 + k} />)}
			{f >= rec - 4 && <Aha x={960} y={1000} s={1.25} a={rec} b={T0(6, 'rozpoznać')} until={T0(7) - 2} />}
			<P f={f} a={one} x={960} y={790}><Thought w={820} h={260} tail={[0, 1]}><Txt text="1 pytanie na 5" x={0} y={36} size={120} color={C.red} seed={7770} /></Thought></P>
		</g>
	);
};
export const BHak: React.FC = () => (
	<Stage beat lines={L0} vo="lb0_vo.wav" keys={shots(false, [[0, 0, [0, -10, 1.05], [0, 0, 1]], [T0(2) + 4, 0, [0, 20, 1], [0, 0, 1], 20], [T0(4) - 2, 1, [0, 0, 1], [0, 0, 1], 14]] as Shot[])} hits={hitsAt([[T0(0, 'sympatię'), 0.5], [T0(3, 'podwajały'), 0.5]])}>
		{(f) => (
			<g>
				{on(f, 0, T0(4)) && <Hak0 f={f} />}
				{on(f, T0(4) - 14, 99999) && <g transform={`translate(${RW} 0)`}><Hak1 f={f} /></g>}
			</g>
		)}
	</Stage>
);

// =================== PRZERYWNIK ===================
const TZ = makeT(LZ);
export const Z_FRAMES = endOf(LZ) + 24;
export const BZ: React.FC = () => (
	<Stage lines={LZ} vo="lbz_vo.wav" keys={shots(false, [[0, 0, [0, 0, 1.05], [0, 0, 1]], [TZ(2), 0, [0, 20, 1], [0, 0, 1], 20]])}>
		{(f) => {
			const sub = TZ(1, 'zasubskrybuj');
			const click = sub + 14;
			const cur = ip(f, sub - 6, click, 0, 1);
			const clicked = f >= click;
			const chk = TZ(2, 'sprawdź');
			return (
				<g>
					<L f={f} a={2} text="krótka przerwa" x={960} y={220} size={130} />
					<Hero x={400} y={930} s={1.8} seed={540} mood={f >= chk ? 'flat' : 'smile'} arms={f >= chk ? 'shrug' : 'wave'} />
					<P f={f} a={TZ(1)} x={960} y={420} s={1 + 0.06 * Math.sin(f / 5)}><Heart s={1.1} /></P>
					<P f={f} a={sub} x={1080} y={660} s={f >= click && f < click + 6 ? 0.92 : 1.15}>
						<Rough shape={{t: 'rect', x: -300, y: -80, w: 600, h: 160}} o={{fill: clicked ? GREY : C.red, fillStyle: 'solid', strokeWidth: 6}} seed={7780} />
						<Txt text={clicked ? 'subskrybujesz ✓' : 'SUBSKRYBUJ'} x={0} y={28} size={84} color={C.paper} seed={7781} />
					</P>
					{f >= sub - 6 && f < chk && <Cursor x={1560 - cur * 330} y={940 - cur * 230} s={1.3} />}
					<P f={f} a={TZ(2, 'lubisz')} x={1500} y={420}><Thought w={560} h={210} tail={[-0.6, 1]}><Txt text="naprawdę?" x={0} y={30} size={110} color={C.blue} seed={7785} /></Thought></P>
				</g>
			);
		}}
	</Stage>
);

// =================== FINAŁ ===================
const T6 = makeT(L6);
export const FINAL_FRAMES = Math.max(endOf(L6) + 30, T6(17) + 640);
const Fin0: React.FC<{f: number}> = ({f}) => {
	const lit = [0, 1, 2, 3, 4].map((li) => live(f, T6(li) - 2, T6(li + 1) - 2, 6));
	const known = T6(5, 'znajomy');
	const show = f >= T6(5) - 4;
	return (
		<g>
			<IconRow f={f} a={-6} y={show ? 200 : 330} lit={lit} s={show ? 1 : 1.35} />
			{!show && LABELS.map((t, k) => <P key={k} f={f} a={T6(k)} x={XS[k]} y={k % 2 ? 560 : 660}><Txt text={t} x={0} y={0} size={86} color={C.red} seed={7800 + k} /></P>)}
			{show && (
				<g>
					<Floor x0={300} x1={1620} y={940} />
					<Other x={680} y={940} s={1.6 * pk(f, T6(5) - 4)} seed={7701} hair="long" mood={f >= known ? 'grin' : 'flat'} arms={f >= known ? 'reach' : 'down'} color={f < known ? GREY : undefined} />
					<Hero x={1260} y={940} s={1.6 * pk(f, T6(5) - 2)} seed={540} mood="smile" arms={f >= known ? 'reach' : 'down'} flip />
					<L f={f} a={T6(5, 'obcy')} out={known - 6} text="obcy" x={680} y={385} size={110} color={GREY} />
					<L f={f} a={known} text="znajomy" x={680} y={385} size={110} color={C.red} />
					<P f={f} a={known + 4} x={970} y={560}><Heart s={0.9} /></P>
					<P f={f} a={T6(6, 'trudne')} x={1330} y={385}><Txt text="? ? ?" x={0} y={0} size={130} color={C.blue} seed={7810} /><Rough shape={{t: 'line', x1: -190, y1: -40, x2: 190, y2: -40}} o={{stroke: C.red, strokeWidth: 13}} draw={prog(f, T6(6, 'trudne') + 10, 10)} seed={7811} /></P>
				</g>
			)}
		</g>
	);
};
const Fin1: React.FC<{f: number}> = ({f}) => {
	const q = T6(8);
	const no = T6(8, 'kogo');
	const both = T6(11);
	const late = f >= both - 4;
	return (
		<g>
			<Floor x0={200} x1={1720} y={FL + 20} />
			<Hero x={440} y={FL + 20} s={1.75} seed={540} arms={late ? 'reach' : f >= q ? 'hips' : 'down'} mood={late ? 'smile' : 'flat'} />
			<L f={f} a={T6(7) + 6} out={q - 6} text="1 pytanie" x={1160} y={480} size={200} color={C.red} />
			<P f={f} a={q} out={both - 8} x={1160} y={280}>
				<Thought w={1080} h={330} tail={[-0.66, 1]}>
					<Txt text="a gdyby prosił ktoś," x={0} y={-10} size={104} seed={7820} />
					<Txt text="kogo nie lubię?" x={0} y={100} size={112} color={C.red} draw={prog(f, no - 4, 14)} seed={7821} />
				</Thought>
			</P>
			<P f={f} a={T6(9)} out={both - 8} x={790} y={640}><Row text="tak → przekonała cię prośba" p={prog(f, T6(9, 'tak'), 8)} size={74} seed={7830} /></P>
			<P f={f} a={T6(10)} out={both - 8} x={790} y={780}><Row text="nie → przekonała cię sympatia" p={prog(f, T6(10, 'nie'), 8)} size={74} seed={7835} /></P>
			{late && <Other x={1450} y={FL + 20} s={1.75 * pk(f, both - 4)} seed={7701} hair="long" mood="smile" arms="down" />}
			<P f={f} a={T6(11, 'lubić')} x={950} y={520} s={1 + 0.06 * Math.sin(f / 5)}><Heart s={1.2} /></P>
			<P f={f} a={T6(11, 'odmówić')} x={760} y={250}><Say x={0} y={0} text="nie, dziękuję" size={104} h={160} tx={-170} ty={160} color={C.red} /></P>
			<L f={f} a={T6(12)} text="jedno nie wyklucza drugiego" x={950} y={760} size={76} color={GREY} />
		</g>
	);
};
const Fin2: React.FC<{f: number}> = ({f}) => {
	const kind = T6(14);
	const ask = T6(15);
	return (
		<g>
			{f < ask - 6 ? (
				<g>
					<Floor x0={150} x1={1770} y={940} />
					{[0, 1, 2, 3, 4, 5, 6].map((k) => {
						const calm = f >= kind + k * 4;
						return (
							<g key={k}>
								<Other x={270 + k * 230} y={940 - (k % 2) * 40} s={1.3 * pk(f, T6(13) + k * 3)} seed={7850 + k * 9} hair={k % 3 === 0 ? 'long' : k % 3 === 1 ? 'bun' : undefined} mood={calm ? 'smile' : 'flat'} arms={calm && k % 2 ? 'wave' : 'down'} />
								{calm && <G x={270 + k * 230} y={470 - (k % 2) * 40 + Math.sin(f / 7 + k) * 10} s={0.42 * pk(f, kind + k * 4)}><Heart /></G>}
							</g>
						);
					})}
					<L f={f} a={T6(13, 'czegoś')} out={kind - 6} text="każdy czegoś chce?" x={960} y={260} size={140} color={C.blue} />
					<P f={f} a={T6(13, 'czegoś') + 12} out={kind - 6} x={1500} y={240}><Check ok={false} draw={prog(f, T6(13, 'czegoś') + 12, 10)} s={1.3} /></P>
					<L f={f} a={T6(14, 'jest')} text="po prostu mili ludzie" x={960} y={260} size={140} color={C.red} />
				</g>
			) : (
				<g>
					<L f={f} a={ask} text="która zadziałała na ciebie?" x={960} y={230} size={130} />
					{XS.map((x, k) => (
						<G key={k} x={x} y={520} s={1.35 * pk(f, ask + k * 4) * (f >= T6(15, 'zadziałała') ? 1 + 0.1 * Math.max(0, Math.sin((f - k * 6) / 5)) : 1)}>
							<G x={-75} y={-75}><IconBox i={k} /></G>
							<Txt text={`${k + 1}`} x={0} y={150} size={90} color={C.red} seed={7870 + k} />
						</G>
					))}
					<P f={f} a={T6(16)} x={960} y={900}><Say x={0} y={0} text="napisz numer w komentarzu" size={92} h={150} tx={-160} ty={120} seed={7880} /></P>
				</g>
			)}
		</g>
	);
};
const Fin3: React.FC<{f: number}> = ({f}) => {
	const a = T6(17);
	const p = prog(f, a, 16);
	return (
		<g>
			<Txt text="5 zdań, po których trudno odmówić →" x={560} y={240} size={64} draw={prog(f, a + 4, 16)} seed={5790} />
			<Rough shape={{t: 'rect', x: 180, y: 300, w: 760, h: 428}} o={{stroke: GREY, strokeWidth: 6, strokeLineDash: [20, 14]}} draw={p} seed={5791} />
			<Rough shape={{t: 'circle', cx: 1400, cy: 514, d: 330}} o={{stroke: GREY, strokeWidth: 6, strokeLineDash: [20, 14]}} draw={p} seed={5792} />
			<Txt text="subskrybuj" x={1400} y={770} size={90} color={C.red} draw={prog(f, a + 10, 14)} seed={5793} />
			<Hero x={1700} y={1000} s={1} seed={540} mood="smile" arms="wave" opacity={p} />
			<G x={560} y={840} o={p}><Txt text="Psychorożek" x={0} y={0} size={80} color={GREY} seed={5794} /></G>
			<G x={1700} y={300 + Math.sin(f / 30) * 8} s={0.8} o={p}><Heart s={0.6} /></G>
		</g>
	);
};
export const BFinal: React.FC = () => (
	<Stage beat lines={L6} vo="lb6_vo.wav" keys={shots(false, [[0, 0, [0, 0, 1], [0, 0, 1]], [T6(7) - 2, 1, [0, 0, 1], [0, 0, 1], 16], [T6(13) - 2, 2, [0, 0, 1], [0, 0, 1], 16], [T6(17) + 2, 3, [0, 0, 1], [0, 0, 1], 16]] as Shot[])} hits={hitsAt([[T6(5, 'znajomy'), 0.5], [T6(8, 'kogo'), 0.5]])}>
		{(f) => (
			<g>
				{on(f, 0, T6(7)) && <Fin0 f={f} />}
				{on(f, T6(7) - 14, T6(13)) && <g transform={`translate(${RW} 0)`}><Fin1 f={f} /></g>}
				{on(f, T6(13) - 14, T6(17)) && <g transform={`translate(${2 * RW} 0)`}><Fin2 f={f} /></g>}
				{on(f, T6(17) - 14, 99999) && <g transform={`translate(${3 * RW} 0)`}><Fin3 f={f} /></g>}
			</g>
		)}
	</Stage>
);
