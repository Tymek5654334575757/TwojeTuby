// Hak, przerywnik (subskrypcja) i finał filmu „Historia Nokii” (tylko 16:9).
import React from 'react';
import {LINES as L0} from './nk0.gen';
import {LINES as LZ} from './nkz.gen';
import {LINES as L7} from './nk7.gen';
import {makeT, endOf, ip, pk, live, swing, EIO, P, G, FText, prog, Room, Tag, Stamp, Pie, StockChart, FinFlag, Mill, Boot, Tv, Brick, Mast, NBLUE, Stage, type Hit} from './nkit';

const FL = 800;
const Crown: React.FC<{s?: number}> = ({s = 1}) => (
	<path transform={`scale(${s})`} d="M -80 0 L -90 -90 L -40 -40 L 0 -110 L 40 -40 L 90 -90 L 80 0 Z" fill={P.gold} stroke={P.navy} strokeWidth={6} strokeLinejoin="round" />
);

// =================== HAK ===================
const T0 = makeT(L0);
export const HAK_FRAMES = endOf(L0) + 30;
export const NkHak: React.FC = () => {
	const hits: Hit[] = [T0(0, 'Europie'), T0(3, 'ułamek'), T0(4, 'Nokia')].map((t) => ({t: t / 30, kind: 'punch', amp: 0.6}));
	return (
		<Stage
			lines={L0}
			vo="nk0_vo.wav"
			keys={[
				{f: 0, x: 960, y: 470, z: 1.1},
				{f: T0(1), x: 960, y: 470, z: 1.02},
				{f: T0(4), x: 960, y: 470, z: 1.0},
				{f: T0(4) + 20, x: 960, y: 440, z: 1.1},
				{f: T0(5) + 10, x: 960, y: 470, z: 1.0},
				{f: HAK_FRAMES, x: 960, y: 470, z: 1.05},
			]}
			hits={hits}
		>
			{(f) => {
				const s1 = live(f, 0, T0(4) - 2, 8);
				const shrink = ip(f, T0(3, 'ułamek') - 10, T0(3, 'ułamek') + 20, 1, 0.03, EIO);
				const logo = live(f, T0(4) - 4, T0(5) + 4, 8);
				const story = [T0(5, 'papieru'), T0(5, 'kalosze'), T0(5, 'telewizory'), T0(5, 'imperium'), T0(5, 'straciła')];
				const q = prog(f, T0(6) - 4, 12);
				return (
					<g>
						<Room w={1920} h={1080} floor={FL} tone="#E4DACB" />
						{s1 > 0 && (
							<g opacity={s1}>
								<G x={300} y={180} s={pk(f, 4)}>
									<FText text="2000" x={0} y={0} size={110} fill={P.navy} />
								</G>
								<G x={960} y={360} s={pk(f, T0(0, 'Europie') - 6) * shrink}>
									<Crown s={1.6} />
									<FText text="najcenniejsza w Europie" x={0} y={80} size={60} />
								</G>
								{f >= T0(1, '4%') - 8 && (
									<G x={420} y={560} s={pk(f, T0(1, '4%') - 8)}>
										<FinFlag w={180} />
										<FText text="≈ 4% gospodarki" x={0} y={140} size={52} fill={NBLUE} />
									</G>
								)}
								{f >= T0(2, 'trzeci') - 8 && (
									<G x={1500} y={560} s={pk(f, T0(2, 'trzeci') - 8)}>
										<Pie r={110} parts={[[0.34, NBLUE], [0.66, P.grey]]} pullI={0} pull={1} />
										<FText text="co 3. telefon" x={0} y={180} size={52} fill={NBLUE} />
									</G>
								)}
								{f >= T0(3) - 6 && (
									<G x={960} y={560} s={pk(f, T0(3) - 6)}>
										<Tag text="13 lat później: ułamek" w={460} color={P.red} />
									</G>
								)}
							</g>
						)}
						{logo > 0 && (
							<G x={960} y={470} s={pk(f, T0(4) - 4) * 1.4} o={logo}>
								<FText text="NOKIA" x={0} y={40} size={220} fill={NBLUE} stroke={P.bg} sw={8} />
							</G>
						)}
						{f >= story[0] - 6 && (
							<g opacity={1 - q * 0.6}>
								{story.map((a, k) =>
									f >= a - 6 ? (
										<G key={k} x={260 + k * 350} y={FL - 40} s={pk(f, a - 6)}>
											{k === 0 && <Mill w={240} f={f} smoke={0} />}
											{k === 1 && <Boot w={110} />}
											{k === 2 && (
												<G s={0.45}>
													<Tv w={300} />
												</G>
											)}
											{k === 3 && (
												<G y={-160} s={0.6}>
													<Brick w={200} shell={NBLUE} />
												</G>
											)}
											{k === 4 && (
												<G x={-160} y={0}>
													<StockChart w={320} h={260} pts={[0.9, 0.95, 0.6, 0.2]} p={prog(f, a - 6, 20)} color={P.red} />
												</G>
											)}
										</G>
									) : null,
								)}
							</g>
						)}
						{q > 0 && (
							<G x={960} y={330} s={q} r={swing(f, T0(6), 6)}>
								<FText text="a potem?" x={0} y={0} size={140} fill={P.red} />
							</G>
						)}
					</g>
				);
			}}
		</Stage>
	);
};

// =================== PRZERYWNIK ===================
const TZ = makeT(LZ);
export const Z_FRAMES = endOf(LZ) + 20;
export const NkZ: React.FC = () => (
	<Stage lines={LZ} vo="nkz_vo.wav" keys={[{f: 0, x: 960, y: 470, z: 1.05}, {f: Z_FRAMES, x: 960, y: 470, z: 1}]} hits={[{t: (TZ(0, 'zasubskrybuj') + 12) / 30, kind: 'punch', amp: 0.6}]}>
		{(f) => {
			const click = TZ(0, 'zasubskrybuj') + 12;
			const clicked = f >= click;
			const cur = ip(f, TZ(0, 'zasubskrybuj') - 6, click, 0, 1);
			return (
				<g>
					<Room w={1920} h={1080} floor={FL} dark />
					<FText text="krótka przerwa" x={960} y={200} size={90} fill={P.bg} opacity={prog(f, 2, 10)} />
					<G x={960} y={460} s={pk(f, TZ(0, 'zasubskrybuj') - 6) * (clicked && f < click + 6 ? 0.92 : 1)}>
						<rect x={-300} y={-80} width={600} height={160} rx={20} fill={clicked ? P.slate : P.red} />
						<FText text={clicked ? 'subskrybujesz ✓' : 'SUBSKRYBUJ'} x={0} y={26} size={76} fill={P.white} />
					</G>
					{f < TZ(1) + 20 && f >= TZ(0, 'zasubskrybuj') - 6 && (
						<G x={1460 - cur * 440} y={860 - cur * 360}>
							<path d="M 0 0 L 0 70 L 18 54 L 32 84 L 44 78 L 30 50 L 54 50 Z" fill={P.white} stroke={P.navy} strokeWidth={5} strokeLinejoin="round" />
						</G>
					)}
					{f >= TZ(1, 'powstają') - 6 && (
						<G x={960} y={FL - 30} s={pk(f, TZ(1, 'powstają') - 6)}>
							<G x={-200} y={0}>
								<StockChart w={400} h={260} pts={[0.2, 0.5, 0.9, 0.6, 0.3]} p={prog(f, TZ(1, 'powstają') - 6, 40)} color={P.gold} />
							</G>
						</G>
					)}
				</g>
			);
		}}
	</Stage>
);

// =================== FINAŁ ===================
const T7 = makeT(L7);
export const FINAL_FRAMES = Math.max(endOf(L7) + 30, T7(2) + 640);
const SHELLS = [NBLUE, P.red, P.gold, P.green, '#7A4A86', P.slate];
export const NkFinal: React.FC = () => (
	<Stage lines={L7} vo="nk7_vo.wav" keys={[{f: 0, x: 960, y: 470, z: 1.04}, {f: T7(2) + 10, x: 960, y: 470, z: 1}, {f: FINAL_FRAMES, x: 960, y: 470, z: 1}]}>
		{(f) => {
			const end = prog(f, T7(2) + 10, 16);
			const breathe = Math.sin(f / 30) * 6;
			return (
				<g>
					<Room w={1920} h={1080} floor={FL} tone="#E4DACB" />
					{end < 1 && (
						<g opacity={1 - end}>
							<FText text="Jaki był twój pierwszy telefon?" x={960} y={180} size={90} opacity={prog(f, 2, 12)} />
							{SHELLS.map((c, k) => (
								<G key={k} x={360 + k * 240} y={480} s={pk(f, 6 + k * 4) * 0.6} r={Math.sin((f + k * 20) / 12) * 4}>
									<Brick w={200} shell={c} />
								</G>
							))}
							{f >= T7(1) - 4 && (
								<G x={960} y={760} s={pk(f, T7(1) - 4)}>
									<rect x={-360} y={-60} width={720} height={110} rx={50} fill={P.white} stroke={P.navy} strokeWidth={6} />
									<FText text="napisz w komentarzu" x={0} y={18} size={56} />
								</G>
							)}
						</g>
					)}
					{end > 0 && (
						<g opacity={end}>
							<FText text="Historia CD Projektu →" x={560} y={240} size={64} />
							<rect x={180} y={300} width={760} height={428} rx={10} fill="none" stroke={P.slate} strokeWidth={6} strokeDasharray="20 14" />
							<circle cx={1400} cy={514} r={165} fill="none" stroke={P.slate} strokeWidth={6} strokeDasharray="20 14" />
							<FText text="subskrybuj" x={1400} y={760} size={70} fill={P.red} />
							<FText text="Szczęście Pieniędzy Nie Daje" x={1400} y={170} size={50} fill={P.slate} />
							<G x={1720} y={300 + breathe} s={0.35}>
								<Brick w={200} shell={NBLUE} />
							</G>
						</g>
					)}
				</g>
			);
		}}
	</Stage>
);
