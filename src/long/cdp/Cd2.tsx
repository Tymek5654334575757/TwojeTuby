// Rozdział 2: Wiedźmin i prawie upadek (2002–2010). Film 16:9 z planszą + short 9:16 (bez zdań 3–6 o umowie z pisarzem).
import React from 'react';
import {LINES} from './cd2.gen';
import {
	Stage, WithCard, makeT, endOf, ip, pk, live, swing, EIO, EOUT, EIN, hsh, type CK, type Hit,
	P, G, Adult, FText, clamp01, prog, Room, LAY, kk, FloorDeco, type Lay, Calendar, Columns, Gear,
	Sign, Desk, Crt, Book, Box, Scale, Tag, Stamp, Banknote, FlatBurst, Coin, Envelope, Tower,
	CARD, CutShort, keepFrom, keepLen, ShortWithCta, CdCard, Disc, GameBox, Stall, Gamepad, Lock, num,
} from './cdkit';

const T = makeT(LINES);
const END = endOf(LINES) + 30;
export const C2_FRAMES = CARD + END;
const KEEP = keepFrom(LINES, [3, 4, 5, 6], null, END);
export const C2S_SCENE = keepLen(KEEP);

const DEV = [
	{suit: '#4F6A7A', hair: '#3B2A20', shirt: '#E4DBCB', hairStyle: 'short' as const},
	{suit: '#6E7D61', hair: '#A07850', shirt: '#E4DBCB', hairStyle: 'long' as const},
	{suit: '#7A5A3E', hair: '#2B2420', shirt: '#E4DBCB', hairStyle: 'side' as const, glasses: true},
];
const SUIT = {suit: '#2E3B4E', hair: '#8A8A8A', tie: '#B5503A', hairStyle: 'side' as const};
const PUB = {suit: '#3A4A5E', hair: '#3B2A20', tie: '#C9A043', hairStyle: 'short' as const, glasses: true};

const K = {
	l0: T(0), wlasne: T(0, 'własne'), l1: T(1), y02: T(1, '2002'), red: T(1, 'RED'),
	l2: T(2), wiedzmina: T(2, 'wiedźmina'), ksiazek: T(2, 'książek'),
	l3: T(3), procent: T(3, 'procent'), l4: T(4), jedn: T(4, 'jednorazową'), l5: T(5), y18: T(5, '2018'), mln60: T(5, '60 mln zł'),
	l6: T(6), poroz: T(6, 'porozumienie'), nieujaw: T(6, 'ujawniono'),
	l7: T(7), dosw: T(7, 'doświadczenia'), silnik: T(7, 'silniku'), bioware: T(7, 'BioWare'),
	l8: T(8), y07: T(8, '2007'), l9: T(9), dni3: T(9, '3 dni'), k35: T(9, '35 000'),
	l10: T(10), sklep: T(10, 'sklep'), gog: T(10, 'Good'),
	l11: T(11), kryzys: T(11, 'kryzys'),
	l12: T(12), konsole: T(12, 'konsole'), franc: T(12, 'francuskiemu'),
	l13: T(13), znikaly: T(13, 'znikały'),
	l14: T(14), y09: T(14, '2009'), przerw: T(14, 'przerwano'), zaliczki: T(14, 'zaliczki'),
	l15: T(15), pensje: T(15, 'pensje'),
	l16: T(16), pozyczka: T(16, 'pożyczka'), pomysl: T(16, 'pomysł'),
	l17: T(17), optimus: T(17, 'Optimusem'), komp: T(17, 'komputerów'), gielda17: T(17, 'giełdzie'),
	l18: T(18), drzwiami: T(18, 'drzwiami'), l19: T(19), y10: T(19, '2010'),
	l20: T(20), upadlo: T(20, 'upadło'), inwest: T(20, 'inwestorów'), l21: T(21), cel: T(21, 'cel'), w2: T(21, 'Wiedźmina'),
	end: END,
};

const keysFor = (v: boolean): CK[] => [
	kk(v, 0, 0, [0, -40, 1.06], [0, -60, 1.06]),
	kk(v, K.l1 + 6, 0, [300, -60, 1.1], [0, -80, 1.08]),
	kk(v, K.l2 + 6, 0, [-200, -60, 1.1], [0, -80, 1.08]),
	kk(v, K.l3 - 12, 0, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l3 + 14, 1, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.mln60 + 10, 1, [0, -100, 1.12], [0, -120, 1.1]),
	kk(v, K.l7 - 12, 1, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l7 + 14, 2, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.bioware + 10, 2, [-200, -60, 1.12], [0, -80, 1.1]),
	kk(v, K.l8 + 6, 2, [200, -60, 1.08], [0, -80, 1.06]),
	kk(v, K.l10 - 12, 2, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l10 + 14, 3, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.kryzys + 10, 3, [0, -100, 1.12], [0, -120, 1.1]),
	kk(v, K.l12 - 12, 3, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l12 + 14, 4, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.przerw + 10, 4, [0, -100, 1.14], [0, -120, 1.12]),
	kk(v, K.l15 + 6, 4, [0, -40, 1.06], [0, -60, 1.04]),
	kk(v, K.l16 - 12, 4, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l16 + 14, 5, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.optimus + 10, 5, [0, -80, 1.1], [0, -100, 1.08]),
	kk(v, K.drzwiami + 10, 5, [200, -60, 1.12], [0, -80, 1.1]),
	kk(v, K.l20 - 12, 5, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l20 + 14, 6, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.end, 6, [0, -80, 1.12], [0, -100, 1.1]),
];
const DIPS: [number, number, number][] = [K.l3, K.l7, K.l10, K.l12, K.l16, K.l20].map((b) => [b - 12, b + 14, 0.1]);
const s = (fr: number) => fr / 30;
const HITS: Hit[] = [
	{t: s(K.red), kind: 'punch', amp: 0.5},
	{t: s(K.mln60), kind: 'punch', amp: 0.5},
	{t: s(K.k35), kind: 'both', amp: 0.6},
	{t: s(K.kryzys), kind: 'shake', amp: 0.5},
	{t: s(K.przerw), kind: 'both', amp: 0.7},
	{t: s(K.pensje), kind: 'punch', amp: 0.4},
	{t: s(K.optimus), kind: 'punch', amp: 0.5},
	{t: s(K.w2), kind: 'punch', amp: 0.6},
];
type R = React.FC<{f: number; l: Lay}>;

// Skrzyżowane miecze (ogólny symbol fantasy), środek w 0,0.
const Swords: React.FC<{s?: number}> = ({s: sc = 1}) => (
	<g transform={`scale(${sc})`}>
		{[-1, 1].map((d) => (
			<g key={d} transform={`rotate(${d * 35})`}>
				<rect x={-10} y={-190} width={20} height={220} rx={4} fill="#C9CED3" stroke={P.navy} strokeWidth={5} />
				<rect x={-46} y={30} width={92} height={18} rx={6} fill={P.goldDark} stroke={P.navy} strokeWidth={5} />
				<rect x={-9} y={48} width={18} height={60} rx={5} fill="#5C3A2A" stroke={P.navy} strokeWidth={4} />
			</g>
		))}
	</g>
);

// 0: cudze gry → własne studio 2002 → bohater z książek
const R0: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	const studio = pk(f, K.l1 + 2);
	const books = prog(f, K.ksiazek - 6, 12);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E6DCCB" />
			<FloorDeco l={l} />
			<g opacity={1 - prog(f, K.l2 - 6, 10)}>
				{[0, 1, 2, 3].map((k) => (
					<G key={k} x={(v ? 200 : 260) + k * (v ? 95 : 120)} y={FL} s={pk(f, 4 + k * 4) * (v ? 0.45 : 0.6)}>
						<GameBox w={200} title="cudza gra" color={[P.slate, P.green, P.blue, P.red][k]} />
					</G>
				))}
				<FText text="cudze gry" x={v ? 342 : 440} y={FL - (v ? 210 : 260)} size={v ? 54 : 64} fill={P.navy} opacity={prog(f, 10, 10)} />
			</g>
			<G x={v ? 760 : 1340} y={FL} s={studio * (v ? 0.62 : 1)}>
				<rect x={-240} y={-460} width={480} height={460} fill={P.white} stroke={P.navy} strokeWidth={7} />
				<rect x={-70} y={-250} width={140} height={250} fill="#7A5A3E" stroke={P.navy} strokeWidth={6} />
				<G x={0} y={-370}>
					<Sign text="CD Projekt RED" w={400} fill={P.red} color={P.white} />
				</G>
			</G>
			{f >= K.y02 - 4 && (
				<G x={v ? 760 : 1700} y={v ? 380 : 200} s={pk(f, K.y02 - 4) * (v ? 0.7 : 0.9)}>
					<Calendar text="2002" w={200} />
				</G>
			)}
			{f >= K.wlasne - 2 && f < K.l2 && <FText text="własne gry" x={v ? 540 : 700} y={v ? 320 : 200} size={v ? 70 : 80} fill={P.green} opacity={prog(f, K.wlasne - 2, 8)} />}
			{books > 0 && (
				<g>
					{[0, 1, 2, 3, 4].map((k) => (
						<G key={k} x={(v ? 330 : 560) + (k % 2) * 8} y={FL - k * 34} s={(v ? 0.9 : 1.1) * pk(f, K.ksiazek - 6 + k * 3)} r={((k % 3) - 1) * 4}>
							<rect x={-130} y={-32} width={260} height={32} rx={4} fill={[P.navy, P.red, P.green, P.slate, P.goldDark][k]} stroke={P.navy} strokeWidth={4} />
						</G>
					))}
					<G x={v ? 330 : 560} y={v ? 760 : 470} s={pk(f, K.ksiazek) * (v ? 0.7 : 0.9)}>
						<Sign text="książki: Wiedźmin" w={380} fill={P.goldLight} />
					</G>
				</g>
			)}
			{f >= K.wiedzmina - 4 && (
				<G x={v ? 540 : 960} y={v ? 400 : 330} s={pk(f, K.wiedzmina - 4) * (v ? 0.8 : 1)}>
					<Swords />
				</G>
			)}
		</g>
	);
};

// 1 [tylko film]: procent czy jednorazowo; żądanie 60 mln zł (2018); porozumienie (2019), warunki poufne
const R1: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	const opt = prog(f, K.l3 - 4, 12);
	const pick = prog(f, K.jedn - 2, 10);
	const dem = pk(f, K.mln60 - 4);
	const deal = prog(f, K.l6 - 4, 12);
	const o1 = 1 - prog(f, K.l5 - 6, 8);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E2D6C2" />
			<FloorDeco l={l} />
			{o1 > 0 && (
				<g opacity={o1}>
					{['% od sprzedaży', 'jednorazowo'].map((t, k) => (
						<G key={k} x={cx + (k ? 1 : -1) * (v ? 200 : 340)} y={v ? 520 : 380} s={opt * (v ? 0.75 : 1) * (k === 1 ? 1 + 0.15 * pick : 1 - 0.15 * pick)}>
							<rect x={-220} y={-120} width={440} height={240} rx={18} fill={k === 1 && pick > 0.5 ? P.goldLight : P.white} stroke={P.navy} strokeWidth={7} />
							<FText text={t} x={0} y={16} size={52} fill={P.navy} />
						</G>
					))}
					{pick > 0 && <path d={`M ${cx + (v ? 160 : 300)} ${v ? 360 : 200} l 40 40 l 80 -90`} fill="none" stroke={P.green} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" opacity={pick} />}
					{f >= K.l4 + 30 && <FText text="nie wierzył w sukces gry" x={cx} y={v ? 760 : 640} size={v ? 54 : 60} fill={P.slate} opacity={prog(f, K.l4 + 30, 10)} />}
				</g>
			)}
			{f >= K.l5 - 4 && (
				<g opacity={1 - prog(f, K.l6 - 6, 8) * 0.6}>
					<G x={v ? 260 : 520} y={v ? 380 : 260} s={pk(f, K.y18 - 4) * (v ? 0.7 : 0.9)}>
						<Calendar text="2018" w={200} />
					</G>
					<G x={v ? 700 : 1100} y={v ? 300 : 160} s={dem * (v ? 0.9 : 1.3)}>
						<Tag text="60 mln zł" w={300} color={P.red} swing={Math.sin((f - K.mln60) / 5) * 8 * Math.exp(-(f - K.mln60) / 40)} />
					</G>
				</g>
			)}
			{deal > 0 && (
				<G x={cx} y={v ? 760 : 560} s={deal * (v ? 0.8 : 1)}>
					<rect x={-230} y={-160} width={460} height={300} rx={10} fill={P.white} stroke={P.navy} strokeWidth={7} />
					<FText text="porozumienie" x={0} y={-90} size={52} fill={P.navy} />
					<FText text="2019" x={0} y={-30} size={44} fill={P.slate} />
					{[0, 1, 2].map((k) => (
						<rect key={k} x={-180} y={10 + k * 36} width={360} height={14} fill={P.navy} opacity={0.85} />
					))}
					{f >= K.nieujaw - 4 && (
						<G x={60} y={60} s={pk(f, K.nieujaw - 4) * 0.7} r={-10}>
							<Stamp lines={['warunki poufne']} w={460} color={P.red} />
						</G>
					)}
				</G>
			)}
		</g>
	);
};

// 2: zespół bez doświadczenia, silnik od BioWare, Wiedźmin 2007, 35 000 w 3 dni
const R2: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	const gear = ip(f, K.silnik - 6, K.bioware + 4, v ? -500 : -900, 0, EOUT);
	const box = pk(f, K.l8 - 2);
	const cnt = 35000 * ip(f, K.k35 - 10, K.k35 + 20, 0, 1, EOUT);
	const team = 1 - prog(f, K.l8 - 6, 10);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E8DCC6" />
			<FloorDeco l={l} />
			{team > 0 && (
				<g opacity={team}>
					{DEV.map((d, k) => (
						<G key={k} x={(v ? 220 : 420) + k * (v ? 320 : 380)} y={FL} s={(v ? 0.55 : 0.75) * pk(f, 4 + k * 5)}>
							<Desk w={300}>
								<G x={-40} y={0} s={0.7}>
									<Crt screen={<rect x={-80} y={-150} width={160} height={8 + ((f + k * 20) % 60)} fill={P.green} opacity={0.6} />} />
								</G>
							</Desk>
							<G x={140} y={0} s={0.9}>
								<Adult look={d} seed={k + 5} mood={f >= K.dosw && f < K.silnik ? 'sad' : 'neutral'} armL={30} />
							</G>
						</G>
					))}
					{f >= K.dosw - 2 && f < K.silnik && <FText text="bez doświadczenia" x={cx} y={v ? 320 : 180} size={v ? 66 : 76} fill={P.red} opacity={prog(f, K.dosw - 2, 8)} />}
					{f >= K.silnik - 6 && (
						<G x={cx + gear} y={v ? 380 : 220} s={v ? 0.8 : 1}>
							<g transform={`rotate(${f * 3})`}>
								<Gear r={90} teeth={10} fill={P.slate} />
							</g>
							<FText text="silnik: BioWare (Kanada)" x={0} y={160} size={v ? 46 : 52} fill={P.navy} />
						</G>
					)}
				</g>
			)}
			{box > 0 && (
				<g>
					<G x={v ? 330 : 640} y={FL} s={box * (v ? 1.0 : 1.3)} r={swing(f, K.l8 - 2, 4)}>
						<GameBox w={220} title="Wiedźmin" color="#3B4A42" accent="#B5503A" />
					</G>
					<G x={v ? 330 : 640} y={v ? 380 : 180} s={pk(f, K.y07 - 4) * (v ? 0.7 : 0.9)}>
						<Calendar text="2007" top="październik" w={200} />
					</G>
				</g>
			)}
			{f >= K.dni3 - 6 && (
				<g>
					<G x={v ? 780 : 1300} y={v ? 380 : 240} s={pk(f, K.dni3 - 6) * (v ? 0.8 : 1)}>
						<Sign text="Polska: 3 dni" w={380} fill={P.white} />
					</G>
					<FText text={num(cnt)} x={v ? 780 : 1300} y={v ? 620 : 520} size={v ? 120 : 160} fill={P.goldDark} stroke={P.navy} sw={8} opacity={prog(f, K.k35 - 10, 6)} />
					<FText text="kupujących" x={v ? 780 : 1300} y={v ? 700 : 620} size={v ? 50 : 60} fill={P.slate} opacity={prog(f, K.k35, 8)} />
				</g>
			)}
			{f >= K.k35 && <FlatBurst x={v ? 780 : 1300} y={v ? 560 : 460} at={K.k35 + 14} r={v ? 140 : 200} />}
		</g>
	);
};

// 3: sklep ze starymi grami (GOG, 2008); kryzys finansowy
const R3: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	const shop = pk(f, K.sklep - 6);
	const storm = prog(f, K.kryzys - 6, 14);
	const drop = ip(f, K.kryzys - 2, K.kryzys + 30, 0, 1, EIN);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone={storm > 0.5 ? '#D6CDBE' : '#E4DACB'} />
			<FloorDeco l={l} />
			<G x={v ? 380 : 620} y={FL} s={shop * (v ? 0.75 : 1)}>
				<rect x={-280} y={-420} width={560} height={420} fill={P.white} stroke={P.navy} strokeWidth={7} />
				<rect x={-240} y={-330} width={480} height={240} fill="#C8DCE6" stroke={P.navy} strokeWidth={5} />
				{[0, 1, 2].map((k) => (
					<G key={k} x={-150 + k * 150} y={-200} s={0.5}>
						<Disc r={110} spin={f * 2 + k * 40} labelColor={[P.gold, P.red, P.green][k]} />
					</G>
				))}
				<G x={0} y={-380}>
					<Sign text="Good Old Games" w={460} fill={P.navy} color={P.goldLight} />
				</G>
			</G>
			{f >= K.l10 - 4 && (
				<G x={v ? 830 : 1180} y={v ? 380 : 200} s={pk(f, K.l10 - 4) * (v ? 0.7 : 0.9)}>
					<Calendar text="2008" w={200} />
				</G>
			)}
			{storm > 0 && (
				<g opacity={storm}>
					<G x={v ? 640 : 1400} y={v ? 300 : 180}>
						{[[-80, 0, 90], [20, -30, 110], [110, 10, 80]].map(([x, y, r], k) => (
							<circle key={k} cx={x} cy={y} r={r} fill="#7D8A97" stroke={P.navy} strokeWidth={6} />
						))}
						<path d="M 10 70 L -30 150 L 10 150 L -20 230" fill="none" stroke={P.gold} strokeWidth={14} strokeLinejoin="round" opacity={Math.floor(f / 4) % 3 === 0 ? 1 : 0.4} />
					</G>
					<FText text="kryzys" x={v ? 640 : 1400} y={v ? 600 : 470} size={v ? 70 : 84} fill={P.red} />
					<G x={v ? 420 : 1150} y={v ? 980 : 760}>
						<path d={`M 0 ${-300} L 120 ${-260 + 40 * drop} L 240 ${-180 + 120 * drop} L 360 ${-200 + 190 * drop}`} fill="none" stroke={P.red} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" />
					</G>
				</g>
			)}
		</g>
	);
};

// 4: wersja na konsole (studio we Francji), pieniądze znikają, projekt przerwany, zwrot zaliczki, pensje
const R4: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	const pad = pk(f, K.konsole - 4);
	const leak = prog(f, K.l13, 50);
	const stop = f >= K.przerw - 2;
	const pub = prog(f, K.zaliczki - 8, 10);
	const pay = prog(f, K.l15 - 4, 10);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E2D6C2" />
			<FloorDeco l={l} />
			<G x={v ? 360 : 560} y={v ? 520 : 400} s={pad * (v ? 0.85 : 1.1)} r={swing(f, K.konsole - 4, 6)}>
				<Gamepad w={300} />
			</G>
			{f >= K.franc - 4 && (
				<G x={v ? 360 : 560} y={v ? 330 : 200} s={pk(f, K.franc - 4) * (v ? 0.75 : 0.9)}>
					<Sign text="studio we Francji" w={420} fill={P.white} />
				</G>
			)}
			{/* worek z pieniędzmi chudnie */}
			<G x={v ? 760 : 1260} y={FL} s={(v ? 0.8 : 1) * pk(f, K.l12 + 10)}>
				<path d={`M ${-120 * (1 - 0.5 * leak)} 0 Q ${-150 * (1 - 0.5 * leak)} ${-200 * (1 - 0.4 * leak)} -30 ${-230 * (1 - 0.4 * leak)} L 30 ${-230 * (1 - 0.4 * leak)} Q ${150 * (1 - 0.5 * leak)} ${-200 * (1 - 0.4 * leak)} ${120 * (1 - 0.5 * leak)} 0 Z`} fill={P.goldLight} stroke={P.navy} strokeWidth={7} />
				<FText text="$" x={0} y={-80 * (1 - 0.4 * leak)} size={90 * (1 - 0.4 * leak)} fill={P.goldDark} />
				{leak > 0 &&
					leak < 1 &&
					Array.from({length: 6}).map((_, k) => {
						const t = ((f - K.l13) / 24 + k / 6) % 1;
						return (
							<G key={k} x={60 + t * 260} y={-200 - Math.sin(t * Math.PI) * 120} s={0.5} o={1 - t}>
								<Coin r={40} />
							</G>
						);
					})}
			</G>
			{stop && (
				<G x={v ? 360 : 560} y={v ? 520 : 400} s={pk(f, K.przerw - 2) * (v ? 0.75 : 1)} r={-12}>
					<Stamp lines={['PRZERWANO', '2009']} w={420} />
				</G>
			)}
			{pub > 0 && (
				<g opacity={pub}>
					<G x={v ? 220 : 1600} y={FL} s={v ? 0.5 : 0.62}>
						<Adult look={PUB} seed={9} armR={60} mood="angry" />
					</G>
					<G x={v ? 220 : 1340} y={v ? 600 : 250} s={pk(f, K.zaliczki - 4) * (v ? 0.75 : 1)}>
						<Tag text="zwrot zaliczki!" w={320} color={P.red} />
					</G>
				</g>
			)}
			{pay > 0 && (
				<G x={v ? cx : 1200} y={v ? 320 : 120} s={pay * (v ? 0.85 : 1)}>
					<FText text="ledwo na pensje" x={0} y={0} size={v ? 70 : 84} fill={P.red} />
					{[0, 1, 2].map((k) => (
						<G key={k} x={-120 + k * 120} y={60} s={0.9}>
							<Envelope w={90} />
						</G>
					))}
				</G>
			)}
		</g>
	);
};

// 5: pożyczka od inwestora i pomysł; połączenie z Optimusem; giełda bocznymi drzwiami; 2010
const R5: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	const loan = pk(f, K.pozyczka - 4);
	const idea = pk(f, K.pomysl - 4);
	const merge = ip(f, K.optimus - 4, K.komp + 10, 0, 1, EIO);
	const ex = prog(f, K.l18 - 6, 12);
	const door = prog(f, K.drzwiami - 6, 12);
	const ph1 = 1 - prog(f, K.l18 - 6, 10);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E6DCCB" />
			<FloorDeco l={l} />
			{ph1 > 0 && (
				<g opacity={ph1}>
					<G x={v ? 300 : 420} y={FL} s={(v ? 0.55 : 0.75) * pk(f, K.l16 + 2)}>
						<Adult look={SUIT} seed={7} armR={60} holdR={<G s={loan * 0.7}><Banknote value="pożyczka" w={220} /></G>} mood="smile" />
					</G>
					{idea > 0 && (
						<G x={v ? 780 : 1500} y={v ? 380 : 200} s={idea * (v ? 0.8 : 1)}>
							<circle r={70} fill={P.gold} stroke={P.navy} strokeWidth={6} />
							<rect x={-26} y={60} width={52} height={40} fill={P.slate} stroke={P.navy} strokeWidth={5} />
							<FText text="pomysł" x={0} y={160} size={50} fill={P.navy} />
						</G>
					)}
					{f >= K.l17 - 4 && (
						<g>
							<G x={cx - (v ? 220 : 340) * (1 - merge)} y={FL - (v ? 320 : 380)} s={pk(f, K.l17 - 4) * (v ? 0.55 : 0.75)}>
								<Sign text="CD Projekt" w={360} fill={P.red} color={P.white} />
								<G x={0} y={300} s={0.6}>
									<Disc r={140} labelColor={P.gold} />
								</G>
							</G>
							<G x={cx + (v ? 220 : 340) * (1 - merge)} y={FL - (v ? 320 : 380)} s={pk(f, K.optimus - 4) * (v ? 0.55 : 0.75)}>
								<Sign text="Optimus" w={320} fill={P.slate} color={P.white} />
								<G x={0} y={320} s={1}>
									<Crt />
								</G>
							</G>
							{f >= K.komp && <FText text="dawny producent komputerów, spółka z giełdy" x={cx} y={v ? 300 : 160} size={v ? 36 : 46} fill={P.slate} opacity={prog(f, K.komp, 10)} />}
							{merge >= 1 && <FlatBurst x={cx} y={FL - (v ? 250 : 300)} at={K.komp + 10} r={v ? 140 : 200} />}
						</g>
					)}
				</g>
			)}
			{ex > 0 && (
				<g opacity={ex}>
					<G x={cx} y={FL} s={v ? 0.75 : 1}>
						<Columns w={620} h={420} label="GIEŁDA" />
					</G>
					<G x={cx + (v ? 300 : 400)} y={FL} s={v ? 0.75 : 1}>
						<rect x={-60} y={-200} width={120} height={200} fill="#7A5A3E" stroke={P.navy} strokeWidth={6} transform={`skewY(${-door * 10})`} />
						<FText text="boczne drzwi" x={0} y={-230} size={40} fill={P.navy} opacity={door} />
					</G>
					<G x={cx + (v ? 300 : 400) - 120 + door * 100} y={FL} s={v ? 0.4 : 0.5} o={door}>
						<Disc r={140} labelColor={P.red} />
					</G>
					{f >= K.y10 - 4 && (
						<G x={v ? 220 : 380} y={v ? 380 : 220} s={pk(f, K.y10 - 4) * (v ? 0.7 : 0.9)}>
							<Calendar text="2010" top="koniec" w={200} />
						</G>
					)}
				</g>
			)}
		</g>
	);
};

// 6: studio, które prawie upadło, ma inwestorów; jeden cel: drugi Wiedźmin
const R6: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	const rain = prog(f, K.inwest - 6, 30);
	const box = pk(f, K.w2 - 6);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E8DCC6" />
			<FloorDeco l={l} />
			<G x={v ? 300 : 520} y={FL} s={v ? 0.62 : 0.9}>
				<rect x={-240} y={-460} width={480} height={460} fill={P.white} stroke={P.navy} strokeWidth={7} />
				<rect x={-70} y={-250} width={140} height={250} fill="#7A5A3E" stroke={P.navy} strokeWidth={6} />
				<G x={0} y={-370}>
					<Sign text="CD Projekt RED" w={400} fill={P.red} color={P.white} />
				</G>
				{f < K.inwest && <path d="M -230 -440 L -120 -300 L -180 -200 M 180 -440 L 120 -330" fill="none" stroke={P.navy} strokeWidth={5} opacity={1 - prog(f, K.inwest - 10, 10)} />}
			</G>
			{rain > 0 &&
				Array.from({length: 12}).map((_, k) => {
					const t = clamp01(rain * 1.6 - (k % 6) * 0.1);
					return (
						<G key={k} x={(v ? 120 : 220) + hsh(k + 3) * (v ? 380 : 620)} y={-60 + t * (FL - (v ? 520 : 480))} s={0.45} o={t > 0 ? 1 : 0}>
							<Coin r={44} />
						</G>
					);
				})}
			{f >= K.cel - 4 && (
				<G x={v ? 780 : 1380} y={v ? 330 : 170} s={pk(f, K.cel - 4) * (v ? 0.8 : 1)}>
					<Sign text="jeden cel" w={340} fill={P.gold} />
				</G>
			)}
			{box > 0 && (
				<G x={v ? 780 : 1380} y={FL} s={box * (v ? 0.95 : 1.3)} r={swing(f, K.w2 - 6, 5)}>
					<GameBox w={220} title="Wiedźmin 2" color="#3B4A42" accent="#B5503A" />
				</G>
			)}
		</g>
	);
};

const ROOMS = [R0, R1, R2, R3, R4, R5, R6];
const KEYS_H = keysFor(false);
const KEYS_V = keysFor(true);

const Scene: React.FC<{v?: boolean}> = ({v = false}) => {
	const l = LAY(v);
	return (
		<Stage v={v} lines={LINES} vo="cd2_vo.wav" keys={v ? KEYS_V : KEYS_H} dips={DIPS} hits={HITS} defs={<clipPath id={`cd2c${v ? 'v' : 'h'}`}><rect x={0} y={0} width={l.W} height={l.H} /></clipPath>}>
			{(f, cam) => (
				<g>
					<rect x={-3000} y={-2000} width={ROOMS.length * l.W + 6000} height={l.H + 4000} fill={P.navy} />
					{ROOMS.map((Rm, i) =>
						Math.abs(cam.x - (i * l.W + l.W / 2)) < l.W / 2 / cam.z + l.W * 0.6 ? (
							<g key={i} transform={`translate(${i * l.W} 0)`}>
								<g clipPath={`url(#cd2c${v ? 'v' : 'h'})`}>
									<Rm f={f} l={l} />
								</g>
							</g>
						) : null,
					)}
				</g>
			)}
		</Stage>
	);
};

export const Cd2: React.FC = () => (
	<WithCard cardFrames={CARD} card={<CdCard num={2} name="Wiedźmin i prawie upadek" year="2002" />}>
		<Scene />
	</WithCard>
);
export const Cd2S: React.FC = () => (
	<ShortWithCta sceneFrames={C2S_SCENE}>
		<CutShort keep={KEEP}>
			<Scene v />
		</CutShort>
	</ShortWithCta>
);
