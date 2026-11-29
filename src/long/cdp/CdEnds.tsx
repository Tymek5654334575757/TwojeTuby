// Hak, przerywnik (subskrypcja) i finał filmu „Historia CD Projektu” (tylko 16:9).
import React from 'react';
import {LINES as L0} from './cd0.gen';
import {LINES as LZ} from './cdz.gen';
import {LINES as L6} from './cd6.gen';
import {
	Stage, makeT, endOf, ip, pk, live, swing, hsh, EIO, EOUT, EIN, type Hit,
	P, G, Adult, FText, clamp01, prog, Room, Calendar, Sign, Tag, Stamp, FlatBurst, Coin, Scale,
	Disc, GameBox, StockChart, Stall, PirateFlag, Garage,
} from './cdkit';

const FL = 800;
const NEON = ['#4FD1FF', '#FF4FA0', '#F2E94E'];
const CP = {title: 'Cyberpunk', title2: '2077', color: '#2A2F45', accent: '#F2E94E'};
const W3 = {title: 'Wiedźmin', color: '#2E3B4E', accent: '#B5503A'};
const MARCIN = {suit: '#4F6A7A', hair: '#3B2A20', shirt: '#E4DBCB', hairStyle: 'short' as const};
const MICHAL = {suit: '#7A5A3E', hair: '#6B4A2E', shirt: '#E4DBCB', hairStyle: 'side' as const, glasses: true};

// =================== HAK ===================
const T0 = makeT(L0);
export const HAK_FRAMES = endOf(L0) + 30;
const HK = {
	najcen: T0(0, 'najcenniejszym'), europie: T0(0, 'Europie'), l1: T0(1), mld20: T0(1, '20 mld zł'), l2: T0(2), gre: T0(2, 'grę'),
	l3: T0(3), wczesniej: T0(3, 'wcześniej'), dwoch: T0(3, 'dwudziestolatków'), gieldy: T0(3, 'giełdy'), pirackie: T0(3, 'pirackie'),
	l4: T0(4), cd: T0(4, 'CD'), l5: T0(5), piratow: T0(5, 'piratów'), wiedz: T0(5, 'Wiedźmina'), cyber: T0(5, 'Cyberpunka'),
};
const CURVE = [0.15, 0.25, 0.35, 0.5, 0.62, 0.78, 0.95, 0.9, 0.62, 0.55];
export const CdHak: React.FC = () => (
	<Stage
		lines={L0}
		vo="cd0_vo.wav"
		keys={[
			{f: 0, x: 960, y: 470, z: 1.12},
			{f: HK.l1 + 10, x: 1100, y: 470, z: 1.08},
			{f: HK.l2 + 4, x: 960, y: 470, z: 1.02},
			{f: HK.l3 + 30, x: 960, y: 470, z: 1.0},
			{f: HK.l4, x: 960, y: 440, z: 1.08},
			{f: HK.l5 + 10, x: 960, y: 470, z: 1.0},
			{f: HAK_FRAMES, x: 960, y: 470, z: 1.04},
		]}
		hits={[
			{t: HK.najcen / 30, kind: 'punch', amp: 0.5},
			{t: HK.mld20 / 30, kind: 'both', amp: 0.8},
			{t: HK.gre / 30, kind: 'punch', amp: 0.5},
			{t: HK.cd / 30, kind: 'punch', amp: 0.6},
		]}
	>
		{(f) => {
			const p = ip(f, 4, HK.mld20 + 10, 0, 1, EIO);
			const ph1 = 1 - prog(f, HK.l2 - 4, 10);
			const box = live(f, HK.l2 - 4, HK.l3 + 10, 10);
			const rew = ip(f, HK.wczesniej - 10, HK.wczesniej + 20, 0, 1, EIO);
			const past = prog(f, HK.dwoch - 10, 14) * (1 - prog(f, HK.l5 - 6, 10));
			const tl = prog(f, HK.l5 - 6, 12);
			const yr = Math.round(2020 - 26 * rew);
			return (
				<g>
					<Room w={1920} h={1080} floor={FL} tone="#E4DACB" />
					{box > 0 && (
						<g opacity={box}>
							<Room w={1920} h={1080} floor={FL} dark />
						</g>
					)}
					{ph1 > 0 && (
						<g opacity={ph1}>
							<G x={280} y={FL - 40}>
								<StockChart w={1300} h={520} pts={CURVE} p={p} color={p > 0.78 ? P.red : P.green} />
							</G>
							{f >= HK.najcen - 4 && (
								<G x={1147} y={150} s={pk(f, HK.najcen - 4)}>
									<path d="M -80 0 L -90 -90 L -40 -40 L 0 -110 L 40 -40 L 90 -90 L 80 0 Z" fill={P.gold} stroke={P.navy} strokeWidth={6} strokeLinejoin="round" />
									<FText text="nr 1 w Europie" x={0} y={52} size={52} fill={P.navy} />
								</G>
							)}
							{f >= HK.mld20 - 4 && (
								<G x={1650} y={300} s={pk(f, HK.mld20 - 4) * 1.3}>
									<Tag text="−20 mld zł" w={320} color={P.red} swing={Math.sin((f - HK.mld20) / 4) * 10 * Math.exp(-(f - HK.mld20) / 40)} />
								</G>
							)}
							<FText text="maj 2020" x={1120} y={760} size={40} fill={P.slate} opacity={prog(f, HK.europie, 8) * (1 - prog(f, HK.l1, 8))} />
						</g>
					)}
					{box > 0 && (
						<g opacity={box}>
							{Array.from({length: 12}).map((_, k) => {
								const bh = 220 + hsh(k + 21) * 460;
								return <rect key={k} x={k * 160} y={FL - bh} width={150} height={bh} fill="#26354A" stroke={NEON[k % 3]} strokeWidth={4} opacity={0.4 + 0.4 * Math.sin(f / 9 + k)} />;
							})}
							<path d={`M 960 -50 L 760 ${FL} L 1160 ${FL} Z`} fill="#F2E94E" opacity={0.18} />
							<G x={960} y={FL} s={1.3 * pk(f, HK.l2 - 4)}>
								<GameBox w={220} {...CP} />
							</G>
							<FText text="jedna gra" x={960} y={140} size={90} fill="#F2E94E" opacity={prog(f, HK.gre - 4, 8)} />
						</g>
					)}
					{rew > 0 && rew < 1 && (
						<G x={300} y={220} s={0.9}>
							<Calendar text={`${yr}`} w={200} />
						</G>
					)}
					{past > 0 && (
						<g opacity={past}>
							<G x={300} y={220} s={0.9}>
								<Calendar text="1994" w={200} />
							</G>
							<G x={960} y={FL}>
								<G x={-120} y={-30} s={0.72 * pk(f, HK.dwoch - 6)}>
									<Adult look={MARCIN} seed={1} mood="smile" />
								</G>
								<G x={140} y={-30} s={0.72 * pk(f, HK.dwoch)}>
									<Adult look={MICHAL} seed={2} mood="smile" />
								</G>
								<Stall w={760}>
									{Array.from({length: 6}).map((_, k) => (
										<G key={k} x={-300 + k * 120} y={-30} s={0.5 * pk(f, HK.pirackie - 6 + k * 3)}>
											<Disc r={90} pirate text="GRA" />
										</G>
									))}
								</Stall>
							</G>
							<FText text="giełda komputerowa, Warszawa" x={960} y={110} size={60} fill={P.navy} opacity={prog(f, HK.gieldy - 4, 8)} />
							{f >= HK.cd - 4 && (
								<G x={960} y={265} s={pk(f, HK.cd - 4) * 1.3}>
									<Sign text="CD Projekt" w={420} fill={P.gold} />
								</G>
							)}
						</g>
					)}
					{tl > 0 && (
						<g opacity={tl}>
							<line x1={300} y1={FL - 80} x2={1620} y2={FL - 80} stroke={P.navy} strokeWidth={8} />
							<G x={420} y={FL} s={pk(f, HK.piratow - 4) * 0.9}>
								<PirateFlag f={f} w={200} />
							</G>
							<G x={960} y={FL} s={pk(f, HK.wiedz - 4) * 1.1}>
								<GameBox w={220} {...W3} />
							</G>
							<G x={1500} y={FL} s={pk(f, HK.cyber - 4) * 1.1}>
								<GameBox w={220} {...CP} />
							</G>
						</g>
					)}
				</g>
			);
		}}
	</Stage>
);

// =================== PRZERYWNIK ===================
const TZ = makeT(LZ);
export const Z_FRAMES = endOf(LZ) + 20;
export const CdZ: React.FC = () => (
	<Stage lines={LZ} vo="cdz_vo.wav" keys={[{f: 0, x: 960, y: 470, z: 1.05}, {f: Z_FRAMES, x: 960, y: 470, z: 1}]} hits={[{t: (TZ(1, 'zasubskrybuj') + 12) / 30, kind: 'punch', amp: 0.6}]}>
		{(f) => {
			const btn = pk(f, TZ(1, 'zasubskrybuj') - 6);
			const click = TZ(1, 'zasubskrybuj') + 12;
			const cur = ip(f, TZ(1, 'zasubskrybuj') - 6, click, 0, 1);
			const clicked = f >= click;
			const free = pk(f, TZ(2, 'nic') - 4);
			const pre = prog(f, TZ(2, 'zamówienia') - 6, 10);
			const up = (k: number) => ip(f, TZ(1, 'upadały') - 6 + k * 4, TZ(1, 'wstawały') + k * 4, 0, 1, EIO);
			return (
				<g>
					<Room w={1920} h={1080} floor={FL} dark />
					<G x={960} y={190} s={pk(f, 0)}>
						<rect x={-60} y={-70} width={40} height={140} rx={6} fill={P.gold} />
						<rect x={20} y={-70} width={40} height={140} rx={6} fill={P.gold} />
					</G>
					<FText text="krótka przerwa" x={960} y={360} size={90} fill={P.bg} opacity={prog(f, 4, 10)} />
					{[0, 1, 2].map((k) => (
						<G key={k} x={320 + k * 140} y={FL} s={0.5} r={-90 + 90 * up(k)}>
							<Disc r={120} labelColor={[P.gold, P.red, P.green][k]} />
						</G>
					))}
					{btn > 0 && (
						<G x={960} y={560} s={btn * (clicked && f < click + 6 ? 0.92 : 1)}>
							<rect x={-280} y={-70} width={560} height={140} rx={20} fill={clicked ? P.slate : P.red} stroke={P.bg} strokeWidth={6} />
							<FText text={clicked ? 'subskrybujesz' : 'SUBSKRYBUJ'} x={0} y={24} size={70} fill={P.white} />
						</G>
					)}
					{f >= TZ(1, 'zasubskrybuj') - 6 && f < TZ(2) + 30 && (
						<G x={1400 - cur * 380} y={900 - cur * 280}>
							<path d="M 0 0 L 0 70 L 18 54 L 32 84 L 44 78 L 30 50 L 54 50 Z" fill={P.white} stroke={P.navy} strokeWidth={5} strokeLinejoin="round" />
						</G>
					)}
					{free > 0 && (
						<G x={1500} y={380} s={free * 1.2} r={swing(f, TZ(2, 'nic') - 4, 8)}>
							<Tag text="0 zł" w={220} />
						</G>
					)}
					{pre > 0 && <FText text="bez przedsprzedaży" x={960} y={740} size={60} fill={P.goldLight} opacity={pre} />}
				</g>
			);
		}}
	</Stage>
);

// =================== FINAŁ ===================
const Badge: React.FC<{n: number}> = ({n}) => (
	<G x={0} y={-500}>
		<circle r={50} fill={P.gold} stroke={P.navy} strokeWidth={6} />
		<FText text={`${n}`} x={0} y={20} size={60} fill={P.navy} />
	</G>
);
const T6 = makeT(L6);
export const FINAL_FRAMES = Math.max(endOf(L6) + 30, T6(8) + 600);
const FK = {
	lekcje: T6(0, 'lekcje'), l1: T6(1), wart: T6(1, 'wartością'), zak: T6(1, 'zakazami'), l2: T6(2), przetrwac: T6(2, 'przetrwać'),
	l3: T6(3), dlug: T6(3, 'dług'), l4: T6(4), splacona: T6(4, 'spłacona'), l5: T6(5), l6: T6(6), premiere: T6(6, 'premierę'), powrocie: T6(6, 'powrocie'),
	l7: T6(7), kom: T6(7, 'komentarzu'), l8: T6(8), garazu: T6(8, 'garażu'),
};
export const CdFinal: React.FC = () => (
	<Stage
		lines={L6}
		vo="cd6_vo.wav"
		keys={[
			{f: 0, x: 960, y: 470, z: 1.06},
			{f: FK.l1 + 6, x: 820, y: 470, z: 1.1},
			{f: FK.l2 + 6, x: 960, y: 470, z: 1.12},
			{f: FK.l3 + 6, x: 1100, y: 470, z: 1.1},
			{f: FK.l5, x: 960, y: 470, z: 1.02},
			{f: FK.l8, x: 960, y: 470, z: 1},
			{f: FINAL_FRAMES, x: 960, y: 470, z: 1},
		]}
		hits={[
			{t: FK.wart / 30, kind: 'punch', amp: 0.4},
			{t: FK.przetrwac / 30, kind: 'punch', amp: 0.4},
			{t: FK.dlug / 30, kind: 'punch', amp: 0.5},
		]}
	>
		{(f) => {
			const end = ip(f, FK.l8, FK.l8 + 40, 0, 1, EIO);
			const q = prog(f, FK.l5 - 4, 10) * (1 - end);
			const xs = [500, 960, 1420];
			const card = (k: number) => pk(f, [FK.l1, FK.l2, FK.l3][k] - 4) * (1 - prog(f, FK.l5 - 6, 10));
			return (
				<g>
					<Room w={1920} h={1080} floor={FL} tone="#E6DCCB" />
					{end > 0 && (
						<g opacity={end}>
							<Room w={1920} h={1080} floor={FL} dark />
						</g>
					)}
					<FText text="trzy lekcje" x={960} y={140} size={96} fill={P.navy} opacity={prog(f, FK.lekcje - 4, 8) * (1 - prog(f, FK.l5 - 6, 10))} />
					{xs.map((x, k) => (
						<G key={k} x={x} y={FL} s={pk(f, FK.lekcje + k * 5) * (1 - prog(f, FK.l5 - 6, 10))}>
							<Badge n={k + 1} />
						</G>
					))}
					{/* 1: wartość zamiast zakazów */}
					<G x={xs[0]} y={FL} s={card(0)}>
						<GameBox w={200} title="oryginał" color={P.green} />
						<G x={-170} y={-60} s={0.4} o={0.8}>
							<Disc r={110} pirate text="kopia" />
						</G>
						<FText text="wartość," x={0} y={-400} size={52} fill={P.green} opacity={prog(f, FK.wart - 4, 8)} />
						<FText text="nie zakazy" x={0} y={-340} size={52} fill={P.navy} opacity={prog(f, FK.zak - 4, 8)} />
					</G>
					{/* 2: przetrwać najgorszy rok */}
					<G x={xs[1]} y={FL} s={card(1)}>
						<G x={0} y={-140} s={1.1} r={-6 * prog(f, FK.przetrwac - 4, 10)}>
							<Calendar text="2009" w={200} />
						</G>
						{f >= FK.przetrwac - 4 && <path d="M -90 -190 L -40 -150 L 90 -270" fill="none" stroke={P.green} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" opacity={prog(f, FK.przetrwac - 4, 8)} />}
						<FText text="najgorszy rok" x={0} y={-400} size={52} fill={P.navy} opacity={prog(f, FK.l2 + 6, 8)} />
						<FText text="da się przetrwać" x={0} y={-340} size={52} fill={P.green} opacity={prog(f, FK.przetrwac - 4, 8)} />
					</G>
					{/* 3: obietnica to dług */}
					<G x={xs[2]} y={FL} s={card(2)}>
						<rect x={-140} y={-300} width={280} height={300} rx={10} fill={P.white} stroke={P.navy} strokeWidth={6} />
						<FText text="obietnica" x={0} y={-220} size={44} fill={P.navy} />
						<FText text="= dług" x={0} y={-150} size={54} fill={P.red} opacity={prog(f, FK.dlug - 4, 8)} />
						{f >= FK.splacona - 4 && (
							<G x={0} y={-60} s={pk(f, FK.splacona - 4) * 0.7}>
								<Coin r={60} />
							</G>
						)}
						<FText text="im większa," x={0} y={-400} size={52} fill={P.navy} opacity={prog(f, FK.l4 - 2, 8)} />
						<FText text="tym droższa" x={0} y={-340} size={52} fill={P.red} opacity={prog(f, FK.l4 + 14, 8)} />
					</G>
					{q > 0 && (
						<g opacity={q}>
							<FText text="a ty?" x={960} y={180} size={110} fill={P.navy} />
							<G x={620} y={FL} s={pk(f, FK.l5 + 6) * 1.1}>
								<GameBox w={200} {...CP} />
								<FText text="na premierę" x={0} y={-330} size={52} fill={P.navy} opacity={prog(f, FK.premiere - 4, 8)} />
							</G>
							<G x={1300} y={FL} s={pk(f, FK.l5 + 12) * 1.1}>
								<GameBox w={200} {...CP} />
								<FText text="po powrocie" x={0} y={-330} size={52} fill={P.navy} opacity={prog(f, FK.powrocie - 4, 8)} />
							</G>
							{f >= FK.kom - 4 && (
								<G x={960} y={330} s={pk(f, FK.kom - 4)}>
									<rect x={-330} y={-60} width={660} height={110} rx={50} fill={P.white} stroke={P.navy} strokeWidth={6} />
									<FText text="napisz w komentarzu" x={0} y={16} size={56} fill={P.navy} />
								</G>
							)}
						</g>
					)}
					{/* ekran końcowy: neonowe miasto w tle, wolne miejsce na elementy YouTube */}
					{end > 0 && (
						<g opacity={end}>
							{Array.from({length: 12}).map((_, k) => {
								const bh = 160 + hsh(k + 41) * 300;
								return <rect key={k} x={k * 160} y={FL - bh} width={150} height={bh} fill="#26354A" stroke={NEON[k % 3]} strokeWidth={3} opacity={0.35 + 0.25 * Math.sin(f / 12 + k)} />;
							})}
							<FText text="5 firm, które zaczęły w garażu →" x={560} y={220} size={56} fill={P.goldLight} />
							<rect x={180} y={270} width={760} height={428} rx={14} fill="none" stroke={P.goldLight} strokeWidth={5} strokeDasharray="20 14" />
							<circle cx={1400} cy={484} r={165} fill="none" stroke={P.goldLight} strokeWidth={5} strokeDasharray="20 14" />
							<FText text="subskrybuj" x={1400} y={720} size={60} fill={P.gold} />
						</g>
					)}
				</g>
			);
		}}
	</Stage>
);
