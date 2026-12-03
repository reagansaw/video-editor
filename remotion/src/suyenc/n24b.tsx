// 内容 11-24 B：门开左边右边，其实不重要（20261124_115428，户外 · 餐车展示厅门口）
// 钩子【反差】「门要在左边右边、靠龙靠虎，其实不重要」→ 重要的是门开在旺的方向
// → 这边本来可以做门，他放另一边：放这里没有旺 / 那里旺到不得了 → 看得到大路的地方做 showroom（B-roll 走进展示厅）
// → 门放错边：人家看到的是门、作品被遮住 → 不一定要向着大路，看情况
import React from 'react';
import { Hero, Cutaway, HandCircle, Flash, TopBanner, Chip, Checklist, Sfx } from '../SuyenContent';
import type { Cam } from '../SuyenContent';
import { EpShell, mkEp, epFrames, subsR, mkYAt, autoZooms } from './kit';
import FACE from '../suyenc-face-n24b.json';
import CUT from '../suyenc-n24b-subs.json';

const { ep, R } = mkEp('n24b', CUT as any, FACE);
export const framesN24B = epFrames(CUT as any);

const SUBS: [string, number, number, number?][] = [
  ['门要在左边右边', 9.74, 10.86], ['有靠龙、靠虎', 11.32, 12.62], ['其实不重要', 12.80, 13.78],
  ['重要的是', 14.60, 15.38], ['那一个门是不是开在', 15.62, 17.04], ['对的、旺的方向', 17.04, 19.72],
  ['这边本来可以做门的', 3.76, 5.34], ['他没有做门', 5.44, 6.08], ['门在另一边', 6.26, 7.76],
  ['如果你放在这里', 20.16, 21.10], ['没有旺', 21.26, 22.40],
  ['这个地方就旺到不得了了', 26.76, 29.60],
  ['所以这个看得到大路的地方', 29.60, 33.70, 1], ['其实我们把它变成 showroom', 33.70, 36.62], ['display show unit', 36.62, 38.62],
  ['会更加的吸引人家来', 38.62, 40.76, 1], ['吸引人家来了', 40.76, 42.82], ['从这一边进门也是非常的棒', 42.82, 46.42], ['直接可以 showcase 你的 work', 46.42, 49.16],
  ['如果你门在那边', 49.16, 51.30, 1], ['人家看到的是门', 51.30, 52.30], ['你展示的地方在那边', 52.30, 53.78], ['东西遮住了，看不到', 53.78, 55.38], ['反而不能够吸引人进来', 55.38, 57.88],
  ['所以有些时候', 57.88, 58.96, 1], ['我们不一定要向着大路', 58.96, 60.42], ['看情况的', 60.42, 61.64],
];

export const SuyenN24B: React.FC = () => {
  const CUTT = ep.dur, subs = subsR(R, SUBS as any);
  const shakes = [R(12.80), R(17.04), R(26.76), R(60.42)];
  const keys = [R(10.28), R(17.04), R(21.26), R(26.76), R(42.82), R(53.78), R(60.42)];
  const cam: Cam = { hits: [0.05, ...keys], pushes: [[R(57.88, 1), R(61.64), 1.05]], zooms: autoZooms(ep.dur, keys) };
  return (
    <EpShell ep={ep} subs={subs} cam={cam} shakes={shakes}
      behind={<>
        <Hero text="不重要" at={R(12.80)} until={R(13.84)} x={540} y={430} size={240} tone="navy" anim="呐喊声波" shake={[R(12.80)]} />
        <Hero text="左？右？" at={R(9.74)} until={R(12.70)} x={540} y={430} size={230} tone="cream" anim="呐喊声波" />
        <Hero text="旺的方向" at={R(17.04)} until={R(19.72)} x={540} y={430} size={200} tone="rose" anim="呐喊声波" shake={[R(17.04)]} />
        <Hero text="旺到不得了" at={R(26.76)} until={R(29.60)} x={540} y={430} size={170} tone="rose" anim="呐喊声波" shake={[R(26.76)]} />
        <Hero text="看情况" at={R(60.42)} until={R(61.64)} x={540} y={430} size={240} tone="rose" anim="呐喊声波" shake={[R(60.42)]} />
      </>}
      yAt={mkYAt([[R(42.82), R(49.22)]], [[R(33.70), R(40.70)]])}
      sfx={<>
        <Sfx at={R(10.28)} s="疑惑" /><Sfx at={R(12.80)} s="故障音效" />
        <Sfx at={R(14.60)} s="扫光" /><Sfx at={R(17.04)} s="综艺咚" />
        <Sfx at={R(3.76)} s="拍照声2" /><Sfx at={R(21.26)} s="猛然一惊" /><Sfx at={R(26.76)} s="综艺咚" />
        <Sfx at={R(33.70)} s="回忆-刷一下" />
        <Sfx at={R(42.82)} s="正确" /><Sfx at={R(44.66)} s="正确" /><Sfx at={R(47.10)} s="正确" />
        <Sfx at={R(53.78)} s="综艺悬疑不对劲" /><Sfx at={R(58.96)} s="扫光音效4" /><Sfx at={R(60.42)} s="咚" />
      </>}>
      <TopBanner at={R(14.60)} until={CUTT} kicker="林舒苑老师 · 店面风水" title="门要开在哪里？" />
      <Chip text="本来的门位" at={R(3.76)} until={R(7.82)} x={300} y={900} tone="navy" size={52} />
      <Chip text="✗ 没有旺" at={R(21.26)} until={R(22.46)} x={300} y={900} tone="navy" size={64} rot={-4} />
      <Flash at={R(26.76)} k={0.35} />
      {/* 全片唯一的 B-roll：走进展示厅，餐车就摆在看得到大路的地方 */}
      <Cutaway ep={ep} src="n24b_showroom" from={R(33.70)} to={R(40.70)} pipTopAt={R(34.1)} />
      <Checklist at={R(42.82)} until={R(49.22)} title="门开对了" items={[{ text: '吸引人家进来', at: R(42.82) }, { text: '进门就看到作品', at: R(44.66) }, { text: '直接 showcase', at: R(47.10) }]} />
      <HandCircle ep={ep} at={R(53.78)} until={R(57.94)} label="遮住了" labelAt={R(54.3)} />
    </EpShell>
  );
};
