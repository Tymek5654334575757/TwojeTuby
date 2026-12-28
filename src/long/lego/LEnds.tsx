// Hak, przerywnik (subskrypcja) i finał filmu „Historia LEGO” (tylko 16:9).
import React from 'react';
import {LINES as L0} from './lg0.gen';
import {LINES as LZ} from './lgz.gen';
import {LINES as L8} from './lg8.gen';
import {makeT, endOf, ip, pk, live, swing, EIO, P, G, FText, prog, Room, Tag, Stamp, StockChart, Gamepad, Tv, Stage, Adult, type Hit} from './lkit';
import {Brick2, Stack, Duck, OLE, BRICKS, LRED, LYEL, LGRN} from './lkit';

const FL = 800;
const Crown: React.FC<{s?: number}> = ({s = 1}) => (
	<path transform={`scale(${s})`} d="M -80 0 L -90 -90 L -40 -40 L 0 -110 L 40 -40 L 90 -90 L 80 0 Z" fill={P.gold} stroke={P.navy} strokeWidth={6} strokeLinejoin="round" />
);

// =================== HAK ===================
const T0 = makeT(L0);
export const HAK_FRAMES = endOf(L0) + 36;
export const LHak: React.FC = () => {
	const hits: Hit[] = [T0(0, 'milion'), T0(2, 'największym'), T0(4, 'LEGO')].map((t) => ({t: t / 30, kind: 'punch', amp: 0.6}));
	return (
		<Stage
			beat
			lines={L0}
			vo="lg0_vo.wav"
			keys={[
				{f: 0, x: 960, y: 470, z: 1.1},
				{f: T0(1), x: 960, y: 470, z: 1.02},
				{f: T0(4), x: 960, y: 470, z: 1.0},
				{f: HAK_FRAMES, x: 960, y: 450, z: 1.08},
			]}
			hits={hits}
		>
			{(f) => {
				const loss = Math.round(ip(f, T0(0, 'milion') - 10, T0(1), 0, 1000000, EIO));
				const s1 = live(f, 0, T0(2) - 2, 8);
				const s2 = live(f, T0(2) - 4, T0(3) - 2, 8);
				const s3 = live(f, T0(3) - 4, T0(4) - 2, 8);
				const title = prog(f, T0(4, 'LEGO') - 8, 10);
				return (
					<g>
						<Room w={1920} h={1080} floor={FL} tone="#E4DACB" />
						{s1 > 0 && (
							<g opacity={s1}>
								<FText text="na początku lat 2000." x={960} y={150} size={64} fill={P.slate} />
								<G x={960} y={360} s={pk(f, 4)}>
									<FText text={`−${loss.toLocaleString('pl-PL')} $`} x={0} y={0} size={150} fill={P.red} />
									<FText text="dziennie" x={0} y={90} size={64} fill={P.navy} />
								</G>
								{f >= T0(1) - 4 && (
									<G x={560} y={640} s={pk(f, T0(1) - 4)}>
										<Tag text="banki liczą długi" w={380} color={P.slate} />
									</G>
								)}
								{f >= T0(1, 'kupić') - 6 && (
									<G x={1360} y={640} s={pk(f, T0(1, 'kupić') - 6)}>
										<Tag text="przejmie ją konkurent?" w={460} color={P.red} />
									</G>
								)}
							</g>
						)}
						{s2 > 0 && (
							<g opacity={s2}>
								<FText text="10 lat później" x={960} y={180} size={80} fill={P.slate} />
								<G x={960} y={FL} s={pk(f, T0(2) - 2)}>
									<Stack n={Math.min(6, 1 + Math.floor((f - T0(2)) / 4))} w={220} />
								</G>
								{f >= T0(2, 'największym') - 4 && (
									<G x={1420} y={420} s={pk(f, T0(2, 'największym') - 4)}>
										<Crown s={1.2} />
										<FText text="nr 1 na świecie" x={0} y={90} size={60} fill={P.navy} />
									</G>
								)}
							</g>
						)}
						{s3 > 0 && (
							<g opacity={s3}>
								<G x={700} y={FL} s={pk(f, T0(3) - 4)}>
									<Adult look={OLE} mood="sad" />
								</G>
								<G x={1160} y={FL} s={pk(f, T0(3, 'duńskiej') - 4) * 0.9}>
									<Duck w={220} />
								</G>
								<FText text="stolarz z duńskiej wioski" x={960} y={200} size={72} fill={P.navy} opacity={prog(f, T0(3, 'stolarza') - 4, 8)} />
							</g>
						)}
						{title > 0 && (
							<G x={960} y={460} s={0.7 + 0.3 * title}>
								<FText text="Historia" x={0} y={-130} size={80} fill={P.slate} opacity={prog(f, T0(4) - 4, 8)} />
								<FText text="LEGO" x={0} y={60} size={240} fill={LYEL} stroke={P.navy} sw={16} opacity={title} />
								<G x={0} y={FL - 460} s={0.8}>
									<Brick2 w={300} studs={4} color={LRED} />
								</G>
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
export const Z_FRAMES = endOf(LZ) + 24;
export const LZb: React.FC = () => (
	<Stage lines={LZ} vo="lgz_vo.wav" keys={[{f: 0, x: 960, y: 470, z: 1.05}, {f: Z_FRAMES, x: 960, y: 470, z: 1}]} hits={[{t: (TZ(1, 'zasubskrybuj') + 12) / 30, kind: 'punch', amp: 0.6}]}>
		{(f) => {
			const click = TZ(1, 'zasubskrybuj') + 12;
			const clicked = f >= click;
			const cur = ip(f, TZ(1, 'zasubskrybuj') - 6, click, 0, 1);
			return (
				<g>
					<Room w={1920} h={1080} floor={FL} dark />
					<FText text="krótka przerwa" x={960} y={200} size={90} fill={P.bg} opacity={prog(f, 2, 10)} />
					<G x={960} y={460} s={pk(f, TZ(1, 'zasubskrybuj') - 6) * (clicked && f < click + 6 ? 0.92 : 1)}>
						<rect x={-300} y={-80} width={600} height={160} rx={20} fill={clicked ? P.slate : P.red} />
						<FText text={clicked ? 'subskrybujesz ✓' : 'SUBSKRYBUJ'} x={0} y={26} size={76} fill={P.white} />
					</G>
					{f >= TZ(1, 'zasubskrybuj') - 6 && f < TZ(2) + 10 && (
						<G x={1460 - cur * 440} y={860 - cur * 360}>
							<path d="M 0 0 L 0 70 L 18 54 L 32 84 L 44 78 L 30 50 L 54 50 Z" fill={P.white} stroke={P.navy} strokeWidth={5} strokeLinejoin="round" />
						</G>
					)}
					{f >= TZ(2) - 6 && (
						<G x={960} y={FL + 120} s={0.7}>
							<Stack n={Math.min(7, 1 + Math.floor((f - TZ(2) + 6) / 4))} w={220} />
						</G>
					)}
					{f >= TZ(2) - 6 && <FText text="co tydzień nowa historia" x={960} y={680} size={60} fill={P.gold} opacity={prog(f, TZ(2) - 6, 8)} />}
				</g>
			);
		}}
	</Stage>
);

// =================== FINAŁ ===================
const T8 = makeT(L8);
export const FINAL_FRAMES = Math.max(endOf(L8) + 30, T8(6) + 640);
const Shirt: React.FC = () => <path d="M -40 -70 L -80 -50 L -70 -10 L -50 -20 L -50 60 L 50 60 L 50 -20 L 70 -10 L 80 -50 L 40 -70 Q 0 -40 -40 -70 Z" fill="#2F5D9A" stroke={P.navy} strokeWidth={6} strokeLinejoin="round" />;
export const LFinal: React.FC = () => (
	<Stage beat lines={L8} vo="lg8_vo.wav" keys={[{f: 0, x: 960, y: 470, z: 1.04}, {f: T8(6) + 10, x: 960, y: 470, z: 1}, {f: FINAL_FRAMES, x: 960, y: 470, z: 1}]}>
		{(f) => {
			const end = prog(f, T8(6) + 10, 16);
			const many = live(f, T8(1) - 4, T8(3) + 10, 8);
			const scatter = prog(f, T8(3) - 6, 20);
			const one = prog(f, T8(3) + 8, 12);
			const breathe = Math.sin(f / 30) * 6;
			const items = [0, 1, 2, 3, 4, 5, 6, 7];
			return (
				<g>
					<Room w={1920} h={1080} floor={FL} tone="#E4DACB" />
					{end < 1 && (
						<g opacity={1 - end}>
							<FText text="morał" x={960} y={170} size={90} fill={P.navy} opacity={live(f, 2, T8(1) + 10, 8)} />
							{many > 0 &&
								items.map((k) => {
									const a = (k / items.length) * Math.PI * 2;
									const r = 300 + scatter * 900;
									return (
										<G key={k} x={960 + Math.cos(a) * r} y={470 + Math.sin(a) * r * 0.55} s={pk(f, T8(1) + k * 3) * 0.6} o={many}>
											{k % 4 === 0 && <Gamepad w={240} />}
											{k % 4 === 1 && <Shirt />}
											{k % 4 === 2 && (
												<G y={100} s={0.5}>
													<Tv w={300} />
												</G>
											)}
											{k % 4 === 3 && <FText text="?" x={0} y={30} size={120} fill={P.red} />}
										</G>
									);
								})}
							{f >= T8(2, 'dużo') - 4 && f < T8(3) + 10 && <FText text="za dużo pomysłów" x={960} y={180} size={84} fill={LRED} opacity={prog(f, T8(2, 'dużo') - 4, 8)} />}
							{one > 0 && f < T8(4) && (
								<G x={960} y={620} s={one * 1.6}>
									<circle cx={0} cy={-60} r={170} fill={P.gold} opacity={0.25} />
									<Brick2 w={260} color={LRED} />
								</G>
							)}
							{one > 0 && f < T8(4) && <FText text="jeden klocek, który pasuje do każdego" x={960} y={200} size={70} fill={P.navy} opacity={prog(f, T8(3, 'klocek') - 6, 8)} />}
							{f >= T8(4) - 4 && (
								<g>
									<FText text="która firma powinna" x={960} y={200} size={80} fill={P.navy} opacity={prog(f, T8(4) - 4, 8)} />
									<FText text="wrócić do jednej rzeczy?" x={960} y={300} size={80} fill={LRED} opacity={prog(f, T8(4, 'wrócić') - 4, 8)} />
									<G x={960} y={FL} s={0.9}>
										<Stack n={4} w={220} />
									</G>
								</g>
							)}
							{f >= T8(5) - 4 && (
								<G x={1450} y={600} s={pk(f, T8(5) - 4) * 0.8}>
									<rect x={-360} y={-60} width={720} height={110} rx={50} fill={P.white} stroke={P.navy} strokeWidth={6} />
									<FText text="napisz w komentarzu" x={0} y={18} size={56} />
								</G>
							)}
						</g>
					)}
					{end > 0 && (
						<g opacity={end}>
							<FText text="Historia Nokii →" x={560} y={240} size={64} />
							<rect x={180} y={300} width={760} height={428} rx={10} fill="none" stroke={P.slate} strokeWidth={6} strokeDasharray="20 14" />
							<circle cx={1400} cy={514} r={165} fill="none" stroke={P.slate} strokeWidth={6} strokeDasharray="20 14" />
							<FText text="subskrybuj" x={1400} y={760} size={70} fill={P.red} />
							<FText text="Szczęście Pieniędzy Nie Daje" x={1400} y={170} size={50} fill={P.slate} />
							<G x={1720} y={330 + breathe} s={0.5}>
								<Brick2 w={200} color={LYEL} />
							</G>
						</g>
					)}
				</g>
			);
		}}
	</Stage>
);
