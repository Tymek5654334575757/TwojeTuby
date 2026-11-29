// Sztuczka 1: efekt dziewiątki (Anderson i Simester, katalog z sukienką). Film 16:9 + short 9:16.
import React from 'react';
import {LINES} from './sk1.gen';
import {
	C, Rough, Txt, G, makeT, ip, pk, swing, prog, EIO, pv, on, shots, hitsAt, Stage, VHead, WithCard, TrickCard, Hero, Aha, Scribble,
	ExpCard, MarkTitle, Arrow, Stamp, Env, House, Floor, PriceTag, Thought, Balance, Check, Other,
	CutShort, keepFrom, keepLen, ShortWithCta, RW, SC, GREY, LIGHT, FPS, clamp01, type Shot,
	Catalog, Dress, Shelf, Sign, Basket,
} from './skit';

const T = makeT(LINES);
export const S1_FRAMES = Math.round((LINES[LINES.length - 1].e + 1.0) * FPS);
const Y = SC[0];
const FL = 900;

// Cena „39,99 zł” złożona z osobnych cyfr: em = wyróżnienie pierwszej cyfry, gw = waga (rozmiary), dim = przygaszenie groszy.
const BigPrice: React.FC<{f: number; a: number; em: number; gw: number; dim: number; x?: number; y?: number; size?: number}> = ({f, a, em, gw, dim, x = 0, y = 0, size = 190}) => {
	const d = prog(f, a, 14);
	const s3 = 1 + 0.35 * em + 0.25 * gw;
	const s9 = 1 - 0.15 * gw;
	const sg = 1 - 0.35 * gw;
	return (
		<g transform={`translate(${x} ${y})`}>
			<g transform={`translate(-135 0) scale(${s3})`}>
				<Txt text="3" x={0} y={size * 0.34} size={size} color={em > 0.5 ? C.red : C.ink} draw={d} seed={1501} />
			</g>
			<g transform={`translate(-48 0) scale(${s9})`} opacity={1 - 0.45 * em}>
				<Txt text="9" x={0} y={size * 0.34} size={size} draw={d} seed={1502} />
			</g>
			<g transform={`translate(70 ${-size * 0.12}) scale(${sg})`} opacity={1 - 0.55 * dim - 0.3 * em}>
				<Txt text=",99" x={0} y={size * 0.34} size={size * 0.62} anchor="start" draw={d} seed={1503} />
			</g>
			<g opacity={1 - 0.5 * em}>
				<Txt text="zł" x={210} y={size * 0.34} size={size * 0.5} anchor="start" draw={d} seed={1504} />
			</g>
		</g>
	);
};

// ---------- pokój 0: metka 39,99 i „trójka” w głowie ----------
const R0: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const tx = pv(v, 1160, 960);
	const ty = pv(v, 380, 320);
	const em = prog(f, T(1, 'trójkę') - 4, 10);
	const gw = prog(f, T(2, 'waży') - 4, 12);
	const dim = prog(f, T(3, 'groszy') - 4, 12);
	const hx = pv(v, 470, 960);
	const hy = pv(v, FL, 1080);
	return (
		<g>
			<Floor x0={pv(v, 200, 420)} x1={pv(v, 760, 1500)} y={hy} />
			<G x={tx} y={ty} s={pk(f, 2)} r={swing(f, 2, 6)}>
				<PriceTag text="" w={760} size={10} fill={C.paper} />
				<BigPrice f={f} a={6} em={em} gw={gw} dim={dim} x={40} y={0} />
			</G>
			{f >= T(0, '40 zł') - 4 && <Txt text="w praktyce ≈ 40 zł" x={tx} y={ty + 290} size={pv(v, 72, 64)} color={GREY} draw={prog(f, T(0, '40 zł') - 4, 12)} opacity={1 - prog(f, T(2, 'lewej') - 8, 8)} seed={1510} />}
			{f >= T(2, 'lewej') - 4 && (
				<g opacity={1 - prog(f, T(3) + 10, 10)}>
					<Arrow x0={tx - 330} y0={ty + 170} x1={tx + 330} y1={ty + 170} draw={prog(f, T(2, 'lewej') - 4, 16)} color={SC[1]} seed={1511} />
					<Txt text="czytamy od lewej" x={tx} y={ty + 240} size={56} color={SC[1]} draw={prog(f, T(2, 'lewej'), 12)} seed={1512} />
				</g>
			)}
			<Hero x={hx} y={hy} s={pv(v, 1.3, 1.05)} seed={540} look={1} mood={f >= T(1) && f < T(4) ? 'wow' : 'flat'} arms={f >= T(3) && f < T(4) ? 'shrug' : 'down'} />
			{f >= T(1, 'trójkę') - 6 && (
				<G x={pv(v, 560, 1240)} y={pv(v, 300, 700)} s={pv(v, 0.95, 0.8) * prog(f, T(1, 'trójkę') - 6, 10)}>
					<Thought w={420} h={270} tail={pv(v, [-0.1, 1], [-0.9, 0.9])}>
						{f < T(3, 'zapisuje') ? (
							<Txt text="3…" x={0} y={46} size={150} color={C.red} seed={1513} />
						) : (
							<Txt text="30-kilka" x={0} y={32} size={96} color={C.red} draw={prog(f, T(3, 'zapisuje'), 12)} seed={1514} />
						)}
					</Thought>
				</G>
			)}
		</g>
	);
};

// ---------- pokój 1: półka z dziewiątkami, grosz różnicy ----------
const TAGS = ['9,99', '49,99', '199,99', '999 zł'];
const R1: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const shelfOut = prog(f, T(5) - 6, 10);
	const under = prog(f, T(4, 'dziewiątką') - 2, 10);
	const cmp = prog(f, T(5) - 2, 12);
	const circ = prog(f, T(5, 'pierwsza') - 2, 10);
	return (
		<g>
			<g opacity={1 - shelfOut}>
				{[0, 1].map((r) => (
					<G key={r} x={pv(v, 260, 470)} y={pv(v, 430, 380) + r * pv(v, 330, 380)}>
						<Shelf w={pv(v, 1400, 980)} draw={prog(f, T(4) - 8 + r * 4, 12)} seed={1520 + r} />
					</G>
				))}
				{TAGS.map((t, k) => {
					const col = k % 2;
					const row = Math.floor(k / 2);
					const x = pv(v, 640 + col * 640 + row * 120, 720 + col * 480);
					const y = pv(v, 355 + row * 330, 305 + row * 380);
					const a = T(4, 'półkach') + k * 5;
					return (
						<G key={k} x={x} y={y} s={pk(f, a) * pv(v, 1.15, 1.0)} r={swing(f, a, 8) + (k % 2 ? 4 : -4)}>
							<PriceTag text={t} w={300} size={84} seed={1530 + k * 5} />
							{under > 0 && <Rough shape={{t: 'line', x1: 60, y1: 50, x2: 140, y2: 50}} o={{stroke: C.red, strokeWidth: 9}} draw={under} seed={1550 + k} />}
						</G>
					);
				})}
			</g>
			{cmp > 0 && (
				<g opacity={cmp}>
					<G x={pv(v, 560, 960)} y={pv(v, 450, 300)} s={cmp * pv(v, 1.25, 1.1)}>
						<PriceTag text="40,00" w={380} size={110} seed={1560} />
						{circ > 0 && <Rough shape={{t: 'circle', cx: -36, cy: -4, d: 120}} o={{stroke: C.red, strokeWidth: 8}} draw={circ} seed={1561} />}
					</G>
					<G x={pv(v, 1360, 960)} y={pv(v, 450, 720)} s={cmp * pv(v, 1.25, 1.1)}>
						<PriceTag text="39,99" w={380} size={110} seed={1562} />
						{circ > 0 && <Rough shape={{t: 'circle', cx: -36, cy: -4, d: 120}} o={{stroke: C.red, strokeWidth: 8}} draw={circ} seed={1563} />}
					</G>
					<G x={pv(v, 960, 1300)} y={pv(v, 450, 510)} s={pk(f, T(5, 'grosz'))}>
						<Txt text="−1 gr" x={0} y={20} size={96} color={GREY} seed={1564} />
					</G>
					{f >= T(5, 'mniejsza') && (
						<G x={pv(v, 960, 960)} y={pv(v, 800, 1040)} s={pk(f, T(5, 'mniejsza'))}>
							<Txt text="4 → 3" x={0} y={0} size={140} color={C.red} seed={1565} />
						</G>
					)}
				</g>
			)}
		</g>
	);
};

// ---------- pokój 2: badanie, katalogi, ceny, wysyłka ----------
const PR = ['34 $', '39 $', '44 $'];
const R2: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const q = live(f, T(6) - 4, T(7) + 4);
	const card = T(7, 'ekonomiści');
	const dressP = prog(f, T(8, 'damską') - 4, 12) * (1 - prog(f, T(9) - 4, 8));
	const cat = (k: number) => prog(f, T(9, 'kilka') + k * 5, 12);
	const priceA = [T(10, '34'), T(10, '39'), T(10, '44')];
	const send = T(11, 'losowo');
	const cx = (k: number) => pv(v, 540 + k * 420, 640 + k * 320);
	const cy = pv(v, 520, 440);
	return (
		<g>
			{f < T(7, 'ekonomiści') + 10 && (
				<g opacity={1 - prog(f, T(7, 'ekonomiści'), 10)}>
					<Floor x0={pv(v, 500, 520)} x1={pv(v, 1420, 1400)} y={FL} />
					<Hero x={960} y={FL} s={1.3} seed={540} mood="worry" arms="shrug" look={Math.sin(f / 7)} />
				</g>
			)}
			{q > 0 && (
				<G x={pv(v, 1180, 1160)} y={pv(v, 300, 300)} s={q * 0.9} r={swing(f, T(6), 8)}>
					<Txt text="?" x={0} y={110} size={300} color={C.blue} seed={1570} />
				</G>
			)}
			{f >= T(7, 'Eric') - 6 && f < T(9) + 6 && (
				<g opacity={1 - prog(f, T(8, 'damską') - 6, 10)}>
					<Floor x0={pv(v, 400, 480)} x1={pv(v, 1520, 1440)} y={pv(v, 920, 1000)} />
					<Other x={pv(v, 760, 760)} y={pv(v, 920, 1000)} s={pv(v, 1.05, 1.0)} seed={1571} coat draw={prog(f, T(7, 'Eric') - 6, 12)} mood="smile" arms="point" />
					<Other x={pv(v, 1160, 1160)} y={pv(v, 920, 1000)} s={pv(v, 1.05, 1.0)} seed={1575} coat hair="bun" draw={prog(f, T(7, 'Duncan') - 6, 12)} mood="smile" flip />
				</g>
			)}
			<G x={960} y={pv(v, 220, 200)} s={pv(v, 0.9, 0.85)}>
				<ExpCard year="2003" who="Eric Anderson i Duncan Simester" f={f} a={card} out={T(9) - 4} />
			</G>
			{dressP > 0 && (
				<g opacity={dressP}>
					<G x={pv(v, 700, 760)} y={pv(v, 680, 720)} s={1.8 * dressP} r={swing(f, T(8, 'damską'), 6)}>
						<Dress />
					</G>
					{[0, 1, 2, 3].map((k) => {
						const p = clamp01((f - T(8, 'wysyłkowo') - k * 4) / 26);
						if (p <= 0 || p >= 1) return null;
						return <Env key={k} x={pv(v, 900, 900) + p * 700} y={pv(v, 640, 760) - Math.sin(p * Math.PI) * 220 + k * 30} s={1.6} r={p * 30} />;
					})}
				</g>
			)}
			{[0, 1, 2].map((k) => {
				const p = cat(k);
				if (p <= 0) return null;
				const fly = f >= send ? clamp01((f - send - k * 3) / 22) : 0;
				return (
					<G key={k} x={cx(k)} y={cy - fly * 40} s={p * pv(v, 1, 0.9) * (1 - fly * 0.3)} r={(k - 1) * 4 + swing(f, T(9, 'kilka') + k * 5, 5)}>
						<Catalog w={pv(v, 320, 260)} label={`wersja ${'ABC'[k]}`} price={PR[k]} priceDraw={prog(f, priceA[k] - 2, 8)} seed={1580 + k * 10} />
					</G>
				);
			})}
			{f >= send - 6 && (
				<g opacity={prog(f, send - 6, 8)}>
					{[0, 1, 2, 3, 4, 5].map((k) => (
						<House key={k} x={pv(v, 360 + k * 240, 520 + (k % 3) * 300)} y={pv(v, 1010, 900 + Math.floor(k / 3) * 130)} s={1.7} lit={f > send + 18 + k * 3} />
					))}
					{[0, 1, 2, 3, 4, 5].map((k) => {
						const src = [1, 0, 2, 2, 0, 1][k];
						const p = clamp01((f - send - 4 - k * 3) / 18);
						if (p <= 0 || p >= 1) return null;
						const x0 = cx(src);
						const x1 = pv(v, 360 + k * 240, 520 + (k % 3) * 300);
						const y1 = pv(v, 930, 820 + Math.floor(k / 3) * 130);
						return <Env key={k} x={x0 + (x1 - x0) * p} y={cy + (y1 - cy) * p - Math.sin(p * Math.PI) * 160} s={1.3} r={p * 20} />;
					})}
				</g>
			)}
		</g>
	);
};
const live = (f: number, a: number, b: number, d = 6) => prog(f, a, d) * (1 - prog(f, b, d));

// ---------- pokój 3: wykres zamówień ----------
const R3: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const base = pv(v, 860, 900);
	const xs = [pv(v, 620, 650), pv(v, 960, 960), pv(v, 1300, 1270)];
	const ghost = prog(f, T(12, 'Logika') - 4, 12) * (1 - prog(f, T(13, 'inaczej') + 8, 8));
	const er = prog(f, T(13, 'inaczej') - 2, 10);
	const grow = (k: number) => prog(f, T(14, 'Najwięcej') - 4 + [8, 0, 14][k], 22);
	const H = [300, 400, 230];
	const best = f >= T(14, '39 dolarów');
	return (
		<g>
			<Rough shape={{t: 'line', x1: xs[0] - 200, y1: base, x2: xs[2] + 200, y2: base}} o={{strokeWidth: 6}} seed={1600} />
			<Txt text="zamówienia" x={xs[0] - 180} y={pv(v, 330, 320)} size={60} color={GREY} anchor="start" draw={prog(f, T(12) - 6, 10)} seed={1601} />
			{xs.map((x, k) => (
				<Txt key={k} text={PR[k]} x={x} y={base + 80} size={74} color={k === 1 && best ? C.red : C.ink} draw={prog(f, T(12) - 4 + k * 3, 10)} seed={1602 + k} />
			))}
			{ghost > 0 && (
				<g opacity={ghost}>
					{xs.map((x, k) => (
						<Rough key={k} shape={{t: 'rect', x: x - 80, y: base - [420, 300, 190][k], w: 160, h: [420, 300, 190][k]}} o={{stroke: GREY, strokeWidth: 5, strokeLineDash: [16, 14]}} seed={1606 + k} />
					))}
					<Txt text="tak podpowiada logika" x={xs[1]} y={base - 470} size={58} color={GREY} seed={1609} />
					<Scribble x={xs[0] - 200} y={base - 520} w={xs[2] - xs[0] + 400} h={520} draw={er} seed={1610} />
				</g>
			)}
			{xs.map((x, k) => {
				const p = grow(k);
				if (p <= 0) return null;
				const h = H[k] * p;
				return <Rough key={k} shape={{t: 'rect', x: x - 80, y: base - h, w: 160, h: Math.max(2, h)}} o={{fill: k === 1 ? Y : LIGHT, fillStyle: 'hachure', hachureGap: 10, fillWeight: 4, strokeWidth: 6}} seed={1612 + k} />;
			})}
			{best && (
				<G x={xs[1]} y={base - H[1] - 60} s={pk(f, T(14, '39 dolarów'))}>
					<Rough shape={{t: 'poly', pts: [[0, -56], [14, -19], [53, -17], [23, 7], [33, 45], [0, 24], [-33, 45], [-23, 7], [-53, -17], [-14, -19]]}} o={{fill: C.red, fillStyle: 'solid', strokeWidth: 5}} seed={1616} />
				</G>
			)}
			{f >= T(15, '44') && <Arrow x0={xs[1] + 90} y0={base - H[1] + 40} x1={xs[2] - 20} y1={base - H[2] - 40} draw={prog(f, T(15, '44') - 2, 10)} color={C.red} bend={-0.3} seed={1617} />}
			{f >= T(15, '34') && <Arrow x0={xs[1] - 90} y0={base - H[1] + 40} x1={xs[0] + 20} y1={base - H[0] - 40} draw={prog(f, T(15, '34') - 2, 10)} color={C.red} bend={0.3} seed={1618} />}
			{f >= T(16, '5 dolarów') && (
				<G x={pv(v, 1600, 1260)} y={pv(v, 330, 240)} s={pk(f, T(16, '5 dolarów'))}>
					<Txt text="droższa o 5 $" x={0} y={0} size={pv(v, 70, 62)} seed={1619} />
				</G>
			)}
			{f >= T(16, 'trzecią') && (
				<G x={pv(v, 1600, 1220)} y={pv(v, 520, 380)} s={pk(f, T(16, 'trzecią')) * pv(v, 1.1, 0.85)}>
					<Stamp text="+1/3 zamówień" rot={-6} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 4 [tylko film]: trzy eksperymenty, nowości ----------
const R4: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const newP = prog(f, T(19, 'nowościach') - 4, 12);
	return (
		<g>
			{[0, 1, 2].map((k) => {
				const a = T(17) + 2 + k * 8;
				const x = pv(v, 500 + k * 460, 960);
				const y = pv(v, 520, 230 + k * 300);
				const up = prog(f, T(18, 'podnosiła') - 4 + k * 4, 14);
				const big = k === 2 ? 1 + 0.5 * newP : 1;
				return (
					<G key={k} x={x} y={y} s={pk(f, a) * pv(v, 1.25, 0.85)}>
						<Rough shape={{t: 'rect', x: -170, y: -150, w: 340, h: 300}} o={{fill: C.paper, fillStyle: 'solid', strokeWidth: 6}} seed={1630 + k} />
						<Txt text={`eksperyment ${k + 1}`} x={0} y={-90} size={52} color={GREY} seed={1633 + k} />
						<G x={-50} y={30} s={0.55}>
							<PriceTag text="…9" w={240} size={100} seed={1636 + k * 3} />
						</G>
						{up > 0 && (
							<g transform={`translate(90 70) scale(${big})`}>
								<Arrow x0={0} y0={40} x1={0} y1={-110} draw={up} color={SC[3]} w={12} seed={1645 + k} />
							</g>
						)}
					</G>
				);
			})}
			{newP > 0 && (
				<G x={pv(v, 1420, 1300)} y={pv(v, 200, 700)} s={newP} r={8}>
					<Sign text="NOWOŚĆ" size={64} fill={C.yellow} color={C.ink} />
				</G>
			)}
			{f >= T(19, 'znały') && <Txt text="nie znały ceny → więcej" x={960} y={pv(v, 870, 1080)} size={pv(v, 76, 58)} color={C.red} draw={prog(f, T(19, 'znały'), 12)} seed={1650} />}
		</g>
	);
};

// ---------- pokój 5: dziewiątka = okazja, przestajemy porównywać, nazwa ----------
const R5: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const hx = pv(v, 760, 960);
	const morph = prog(f, T(20, 'okazję') - 4, 10);
	const bal = prog(f, T(21) - 6, 12) * (1 - prog(f, T(22) - 4, 8));
	const stop = prog(f, T(21, 'przestajemy') - 2, 10);
	const str = prog(f, T(22, 'dziewiątki') + 2, 18);
	return (
		<g>
			<Floor x0={pv(v, 320, 420)} x1={pv(v, 1640, 1500)} y={FL} />
			<Hero x={hx} y={FL} s={pv(v, 1.3, 1.2)} seed={540} mood={f >= T(20, 'okazję') ? 'grin' : 'flat'} arms={f >= T(20, 'okazję') && f < T(21) ? 'up' : f >= T(22, 'dziewiątki') ? 'reach' : 'down'} strings={[{c: Y, at: 'r', p: str}]} />
			{f >= T(20) - 4 && f < T(22) && (
				<G x={pv(v, 1260, 1150)} y={pv(v, 330, 280)} s={prog(f, T(20) - 4, 10)}>
					<Thought w={460} h={260} tail={[-0.7, 0.8]}>
						<g opacity={1 - morph} transform={`scale(${1 - morph * 0.4})`}>
							<PriceTag text="…,99" w={260} size={90} seed={1660} />
						</g>
						{morph > 0 && (
							<g transform={`scale(${morph})`}>
								<Sign text="OKAZJA!" size={74} />
							</g>
						)}
					</Thought>
				</G>
			)}
			{f >= T(20, 'lata') && f < T(21) && (
				<g opacity={live(f, T(20, 'lata'), T(20, 'okazję') + 10)}>
					{[0, 1, 2, 3, 4].map((k) => (
						<G key={k} x={pv(v, 260 + k * 110, 560 + k * 110)} y={pv(v, 640 - k * 70, 130 + (k % 2) * 60)} s={0.6 * pk(f, T(20, 'lata') + k * 3)} r={-10 + k * 5}>
							<PriceTag text="…,99" w={240} size={84} seed={1665 + k * 3} />
						</G>
					))}
				</g>
			)}
			{bal > 0 && (
				<G x={pv(v, 1480, 1250)} y={pv(v, 760, 760)} s={bal * pv(v, 0.9, 0.75)}>
					<Balance w={360} tilt={Math.sin(f / 9) * 0.5 * (1 - stop)} left={<PriceTag text="A" w={110} size={60} />} right={<PriceTag text="B" w={110} size={60} />} />
					{stop > 0 && (
						<G x={0} y={-60} s={1.6}>
							<Check ok={false} draw={stop} />
						</G>
					)}
				</G>
			)}
			<MarkTitle text="efekt dziewiątki" x={960} y={pv(v, 170, 150)} f={f} a={T(22, 'efekt')} size={pv(v, 120, 96)} />
		</g>
	);
};

// ---------- pokój 6: jak to rozpoznać — zaokrąglaj w górę ----------
const R6: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const q = T(23, 'rozpoznać');
	const b = T(24, 'Zaokrąglaj');
	const ahaEnd = T(25) - 4;
	const hx = pv(v, 560, 960);
	const showHero = f < q - 2 || f > ahaEnd;
	const t1 = prog(f, T(24, 'górę') - 10, 12);
	const roll = prog(f, T(25, '20') - 6, 14);
	const bask = prog(f, T(25, 'koszyka') - 4, 12);
	const snap = prog(f, T(26, 'przestanie') + 4, 18);
	return (
		<g>
			<Floor x0={pv(v, 260, 420)} x1={pv(v, 1660, 1500)} y={FL} />
			{showHero && <Hero x={hx} y={FL} s={pv(v, 1.3, 1.15)} seed={540} mood={f >= T(26) ? 'smile' : 'flat'} arms={f >= T(25) && f < T(26) ? 'point' : 'down'} strings={[{c: Y, at: 'r', p: 1, snap}]} />}
			<Aha x={hx} y={FL} s={pv(v, 1.3, 1.15)} a={q} b={b} until={ahaEnd} />
			{t1 > 0 && (
				<G x={pv(v, 1260, 960)} y={pv(v, 330, 230)} s={t1 * pv(v, 1, 0.9)}>
					<g opacity={1 - roll}>
						<PriceTag text="19,99" w={360} size={110} seed={1680} />
					</g>
					{roll > 0 && (
						<g transform={`scale(${0.6 + 0.4 * roll}) rotate(${(1 - roll) * -20})`}>
							<PriceTag text="20 zł" w={360} size={120} fill={C.yellow} seed={1681} />
						</g>
					)}
					<G x={250} y={20}>
						<Arrow x0={0} y0={60} x1={0} y1={-90} draw={prog(f, T(24, 'górę') - 4, 10)} color={C.red} w={12} seed={1682} />
					</G>
				</G>
			)}
			{bask > 0 && (
				<G x={pv(v, 1320, 1260)} y={pv(v, 860, 880)} s={bask * pv(v, 1.3, 1.05)}>
					<Basket w={280}>
						<G x={-30} y={-110} s={0.35} r={-12}>
							<Dress />
						</G>
					</Basket>
				</G>
			)}
			{f >= T(26, 'decydować') && <Txt text="sam decydujesz" x={pv(v, 1300, 1060)} y={pv(v, 620, 450)} size={pv(v, 84, 70)} color={C.red} draw={prog(f, T(26, 'decydować'), 12)} seed={1685} />}
		</g>
	);
};

// ---------- montaż ----------
const SHOTS = (v: boolean): Shot[] => [
	[0, 0, [60, -20, 1.06], [0, 0, 1.04]],
	[T(1, 'trójkę') + 8, 0, [80, -40, 1.14], [0, -60, 1.1], 18],
	[T(2), 0, [0, 0, 1.0], [0, 0, 1.0], 16],
	[T(4) + 2, 1, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(5) + 4, 1, [0, 20, 1.04], [0, 20, 1.0], 14],
	[T(6) + 2, 2, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(10) + 2, 2, [0, 0, 1.04], [0, -20, 1.04], 18],
	[T(11, 'losowo') + 8, 2, [0, 80, 1.0], [0, 60, 1.0], 22],
	[T(12) + 2, 3, [0, 0, 1.0], [0, 20, 1.0], 14],
	[T(14) + 10, 3, [0, 40, 1.08], [0, 40, 1.04], 24],
	[T(16) + 2, 3, [100, 0, 1.0], [0, 0, 1.0], 18],
	[T(17) + 2, 4, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(20) + 2, 5, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(22) + 2, 5, [0, 40, 1.06], [0, 20, 1.04], 18],
	[T(23) + 2, 6, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(25, 'koszyka'), 6, [80, 0, 1.04], [0, 40, 1.0], 22],
];
const ROOMS: [number, number, React.FC<{f: number; v: boolean}>][] = [
	[0, T(4), R0],
	[T(4) - 14, T(6), R1],
	[T(6) - 14, T(12), R2],
	[T(12) - 14, T(17), R3],
	[T(17) - 14, T(20), R4],
	[T(20) - 14, T(23), R5],
	[T(23) - 14, 99999, R6],
];
const HITS = [T(1, 'trójkę'), T(5, 'mniejsza'), T(13, 'inaczej'), T(14, '39 dolarów'), T(16, 'trzecią'), T(20, 'okazję'), T(22, 'efekt'), T(23, 'rozpoznać'), T(25, '20')].map((t) => [t, 0.75] as [number, number]);

const Scene: React.FC<{v?: boolean}> = ({v = false}) => (
	<Stage v={v} lines={LINES} vo="sk1_vo.wav" keys={shots(v, SHOTS(v))} hits={hitsAt(HITS)} head={<VHead i={0} />}>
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

export const SkS1: React.FC = () => (
	<WithCard card={<TrickCard i={0} />}>
		<Scene />
	</WithCard>
);
export const S1_KEEP = keepFrom(LINES, [17, 18, 19], null, S1_FRAMES);
export const S1S_SCENE = keepLen(S1_KEEP);
export const SkS1S: React.FC = () => (
	<ShortWithCta sceneFrames={S1S_SCENE} i={0}>
		<CutShort keep={S1_KEEP}>
			<Scene v />
		</CutShort>
	</ShortWithCta>
);
