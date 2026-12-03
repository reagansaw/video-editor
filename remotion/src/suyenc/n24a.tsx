// 内容 11-24 A：为公司选厂房 · 风水排在最后（20261124_113926，户外，手拿罗盘）
// 钩子【反差】「找到最好的风水，但那地方其实适合做住宅，这样你就不对了」→ 先看生意所需的环境，之后才看风水
// → 天地人 alignment（目录：天 / 人 / 地）→ 地 = 风水：向，旺不旺你行业的五行
// → 例子（B-roll 她看罗盘）：寅位 65°、属木；公司属火 → 木生火 ✓ → 风水怎样带旺事业
import React from 'react';
import { Hero, Cutaway, HandCircle, Seal, Flash, TopBanner, IndexPanel, Chip, Sfx } from '../SuyenContent';
import type { Cam } from '../SuyenContent';
import { EpShell, mkEp, epFrames, subsR, mkYAt, autoZooms } from './kit';
import FACE from '../suyenc-face-n24a.json';
import CUT from '../suyenc-n24a-subs.json';

const { ep, R } = mkEp('n24a', CUT as any, FACE);
export const framesN24A = epFrames(CUT as any);

const SUBS: [string, number, number, number?][] = [
  ['找到最好的风水', 54.24, 56.14], ['但那个地方其实适合做住宅', 56.14, 59.20], ['这样你就不对了嘛', 60.34, 61.78],
  ['你选择风水，肯定是', 30.84, 32.66], ['不要只是看这些风水而已', 32.66, 34.98],
  ['选择你工作所需', 46.02, 48.20], ['生意所需要的环境', 48.20, 49.72], ['我们之后才看风水', 49.72, 50.96],
  ['所以我们一切都要有', 61.78, 63.88], ['天地人做这个 alignment', 63.88, 66.06],
  ['所以天气好啦', 66.06, 67.40, 1], ['那我们要了解人啦', 67.40, 69.08],
  ['你的生意的需要', 69.80, 71.88], ['到底是要怎样的一个环境', 71.88, 73.96], ['你的环境能不能呢', 73.96, 75.74], ['是周围的人可以帮到你', 75.74, 77.62],
  ['然后我就要来看地', 80.36, 82.20], ['地就是风水', 82.20, 83.42], ['我们要看它的向', 83.42, 85.72], ['也要看它向哪里', 85.72, 89.34],
  ['能不能旺你这个生意', 89.34, 91.66], ['这个行业的五行', 91.66, 93.62],
  ['例如这一间', 119.26, 121.74],
  ['刚好它是在寅位', 128.96, 131.12], ['在这个 65 度', 131.12, 132.62],
  ['寅位五行属木', 135.96, 139.52],
  ['所以等一下我要看的', 139.52, 141.42, 1], ['这间公司', 141.42, 142.22], ['它是五行属火的行业', 142.22, 144.60],
  ['所以你可以看到', 151.30, 152.62], ['木生火', 153.40, 154.28], ['所以从方向的角度 OK', 154.28, 156.32],
  ['所以这个就是风水', 166.44, 167.78], ['怎样来带旺我们的', 167.78, 170.66], ['事业、生意、行业', 170.66, 173.46],
];

export const SuyenN24A: React.FC = () => {
  const CUTT = ep.dur, subs = subsR(R, SUBS as any);
  const IDX_OFF = R(93.62) + 1.0;   // 天 / 人 / 地 全部亮完约 1 秒收掉
  const shakes = [R(58.44), R(61.22), R(63.88), R(153.40)];
  const keys = [R(58.44), R(49.72), R(63.88), R(82.20), R(89.84), R(131.12), R(153.40), R(168.56)];
  const cam: Cam = { hits: [0.05, ...keys], pushes: [[R(166.44), R(173.46), 1.05]], zooms: autoZooms(ep.dur, keys) };
  return (
    <EpShell ep={ep} subs={subs} cam={cam} shakes={shakes}
      behind={<>
        <Hero text="最好的风水" at={R(54.24)} until={R(56.14)} x={540} y={430} size={160} tone="cream" />
        <Hero text="不对！" at={R(61.22)} until={R(61.84)} x={540} y={430} size={240} tone="navy" anim="呐喊声波" shake={[R(61.22)]} />
        <Hero text="住宅？" at={R(58.44)} until={R(59.30)} x={540} y={430} size={250} tone="rose" anim="呐喊声波" shake={[R(58.44)]} />
        <Hero text="风水而已？" at={R(33.76)} until={R(34.98)} x={540} y={430} size={180} tone="cream" />
        <Hero text="天地人" at={R(63.88)} until={R(66.06)} x={400} y={450} size={190} tone="rose" anim="呐喊声波" shake={[R(63.88)]} />
        <Hero text="地 = 风水" at={R(82.20)} until={R(83.42)} x={450} y={430} size={190} tone="cream" anim="呐喊声波" />
        <Hero text="旺不旺？" at={R(89.84)} until={R(93.62)} x={450} y={430} size={190} tone="rose" />
        <Hero text="寅位 65°" at={R(131.12)} until={R(132.62)} x={540} y={430} size={200} tone="cream" anim="呐喊声波" />
        <Hero text="木 生 火" at={R(153.40)} until={R(156.32)} x={540} y={430} size={230} tone="rose" anim="呐喊声波" shake={[R(153.40)]} />
        <Hero text="带旺" at={R(168.56)} until={R(173.46)} x={540} y={430} size={250} tone="rose" />
      </>}
      yAt={mkYAt([[R(135.96), R(144.66)], [R(154.28), R(156.38)]], [[R(119.26), R(128.90)]])}
      sfx={<>
        <Sfx at={R(58.44)} s="猛然一惊" /><Sfx at={R(61.22)} s="故障音效" />
        <Sfx at={R(30.84)} s="扫光" /><Sfx at={R(33.76)} s="疑惑" />
        <Sfx at={R(49.72)} s="叮" />
        <Sfx at={R(61.78)} s="扫光音效4" /><Sfx at={R(63.88)} s="综艺咚" />
        <Sfx at={R(66.06, 1)} s="正确" /><Sfx at={R(67.40)} s="正确" /><Sfx at={R(80.36)} s="正确" />
        <Sfx at={R(82.20)} s="咚" /><Sfx at={R(89.84)} s="综艺悬疑不对劲" />
        <Sfx at={R(119.26)} s="回忆-刷一下" /><Sfx at={R(131.12)} s="综艺咚" />
        <Sfx at={R(139.32)} s="拍照声2" /><Sfx at={R(143.36)} s="拍照声2" />
        <Sfx at={R(153.40)} s="咚咚重音心头震" vol={0.35} /><Sfx at={R(155.94)} s="正确" />
        <Sfx at={R(168.56)} s="亮一下" />
      </>}>
      <Flash at={R(58.44)} color="#C8202E" k={0.3} />
      <TopBanner at={R(30.84)} until={R(61.78)} kicker="林舒苑老师 · 公司选厂房" title="风水要排最后？" />
      <HandCircle ep={ep} at={R(49.72)} until={R(51.0)} label="先环境 后风水" labelAt={R(49.9)} />
      <TopBanner at={R(61.78)} until={CUTT} kicker="林舒苑老师 · 公司选厂房" title="天地人 alignment" />
      <IndexPanel at={R(61.78)} until={IDX_OFF} title="三样都要对" width={300}
        slots={[{ label: '天时', at: R(66.06, 1), tag: '天' }, { label: '周围的人', at: R(67.40), tag: '人' }, { label: '风水', at: R(80.36), tag: '地' }]} pulse={[R(61.78), R(66.06, 1)]} />
      <Chip text="周围的人帮到你" at={R(75.74)} until={R(77.62)} x={540} y={880} tone="cream" size={56} />
      {/* 全片唯一的 B-roll：她拿罗盘看方向 */}
      <Cutaway ep={ep} src="n24a_luopan" from={R(119.26)} to={R(128.90)} pipTopAt={R(119.7)} />
      <Seal text="木" at={R(139.32)} until={R(156.32)} x={200} y={760} size={170} />
      <Chip text="寅位 = 木" at={R(137.30)} until={R(144.60)} x={210} y={960} tone="navy" size={50} />
      <Seal text="火" at={R(143.36)} until={R(156.32)} x={880} y={760} size={170} rot={5} />
      <Chip text="公司 = 火" at={R(143.36)} until={R(144.60)} x={870} y={960} tone="rose" size={50} />
      <Chip text="✓ 方向 OK" at={R(155.94)} until={R(156.38)} x={540} y={1000} tone="rose" size={64} />
    </EpShell>
  );
};
