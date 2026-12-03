// 内容 11-24 C：学员分享《2027 运势大破解》怎么用（IMG_5232，学员在餐厅，粉红「精彩人生」T 恤）
// 钩子【证明】「2026 年北方很凶，我赶快把龙龟布局下去」→ 运势大破解出炉、两天看完（B-roll 书）
// → 目录 4 个用法：① 老师的预测 → 找对客户群 ② 生肖神煞 → 健康 ③ 家里风水化煞（北方故事：一整年顺利）④ 充电日历 → 气势满满
// → 收「一本可以改变你人生的书」
// 注意：讲话的是学员，不是林舒苑 → 不放林舒苑名牌，标题写「学员真实分享」
import React from 'react';
import { Hero, Cutaway, HandCircle, Seal, Flash, TopBanner, IndexPanel, Chip, Sfx } from '../SuyenContent';
import type { Cam } from '../SuyenContent';
import { EpShell, mkEp, epFrames, subsR, mkYAt, autoZooms, QuoteCard } from './kit';
import FACE from '../suyenc-face-n24c.json';
import CUT from '../suyenc-n24c-subs.json';

const { ep, R } = mkEp('n24c', CUT as any, FACE);
export const framesN24C = epFrames(CUT as any);

const SUBS: [string, number, number, number?][] = [
  ['去年北方很凶', 62.38, 64.00], ['2026 年北方很凶', 64.00, 65.90], ['我就会赶快的', 65.90, 68.10], ['把这一个龙龟布局下去', 68.10, 69.92],
  ['2027 年运势大破解', 0.00, 1.98], ['终于出炉', 1.98, 2.84], ['每一年的运势大破解', 3.06, 4.96], ['我都会花两天的时间', 4.96, 6.90], ['来把整本书看完', 6.90, 8.72],
  ['首先我会翻阅老师的预测', 9.34, 12.24],
  ['我就知道接下来', 20.54, 21.92], ['我应该找怎样的客户群', 21.92, 23.82],
  ['那么第二点呢', 27.70, 29.14], ['就是我会翻阅我的生肖', 29.14, 32.62],
  ['会面对怎么样的一些神煞', 37.80, 39.76], ['它会影响我的身体健康吗', 39.76, 42.82],
  ['那么第三个章节呢', 46.22, 48.00], ['我会看我家的风水', 48.00, 49.54],
  ['应该要怎么样的去化煞布局', 57.52, 59.74],
  ['我就担心说', 69.92, 71.40, 1], ['我家面对这一个方向', 71.40, 73.30], ['会出问题', 73.30, 74.52], ['所以我快快的去把它化煞先', 74.52, 77.10],
  ['那么我接下来一整年', 77.10, 78.88, 1], ['现在一整年差不多过完了', 78.88, 80.30], ['我就过得非常的顺利', 80.30, 82.06],
  ['那么第四点呢', 94.20, 95.62], ['我会看老师书里面的日历', 95.62, 99.18], ['充电日历', 99.34, 100.50],
  ['我根据 calendar', 108.24, 110.52], ['充电的方向', 110.52, 111.80], ['能够帮助我提升', 111.80, 113.58], ['每一天的能量都气势满满', 113.58, 116.62],
  ['这是一本可以', 164.18, 165.60], ['改变你人生的书', 165.60, 167.06],
];

export const SuyenN24C: React.FC = () => {
  const CUTT = ep.dur, subs = subsR(R, SUBS as any);
  const IDX_ON = R(9.34), IDX_OFF = R(100.50) + 1.0;
  const shakes = [R(63.52), R(80.80), R(115.82)];
  const keys = [R(63.52), R(68.80), R(21.92), R(39.28), R(58.88), R(80.80), R(99.34), R(115.82), R(165.60)];
  const cam: Cam = { hits: [0.05, ...keys], pushes: [[R(164.18), R(167.06), 1.06]], zooms: autoZooms(ep.dur, keys) };
  return (
    <EpShell ep={ep} subs={subs} cam={cam} shakes={shakes} cta={{ x: 50, y: 330 }}
      behind={<>
        <Hero text="北方很凶" at={R(62.38)} until={R(65.90)} x={540} y={430} size={220} tone="rose" anim="呐喊声波" shake={[R(63.52)]} />
        <Hero text="龙龟布局" at={R(68.10)} until={R(69.92)} x={540} y={430} size={210} tone="cream" anim="呐喊声波" />
        <Hero text="客户群" at={R(21.92)} until={R(23.82)} x={290} y={560} size={150} tone="cream" />
        <Hero text="神煞" at={R(37.80)} until={R(42.82)} x={250} y={560} size={180} tone="navy" anim="呐喊声波" />
        <Hero text="化煞" at={R(58.88)} until={R(59.74)} x={250} y={560} size={180} tone="rose" anim="呐喊声波" />
        <Hero text="一整年顺利" at={R(80.80)} until={R(82.06)} x={400} y={560} size={140} tone="rose" anim="呐喊声波" shake={[R(80.80)]} />
        <Hero text="充电日历" at={R(99.34)} until={R(100.50)} x={360} y={560} size={160} tone="cream" anim="呐喊声波" />
        <Hero text="气势满满" at={R(115.82)} until={R(116.62)} x={540} y={430} size={210} tone="rose" anim="呐喊声波" shake={[R(115.82)]} />
      </>}
      yAt={mkYAt([], [[R(0.00), R(8.72)]])}
      sfx={<>
        <Sfx at={R(63.52)} s="猛然一惊" /><Sfx at={R(68.80)} s="综艺咚" />
        <Sfx at={R(0.00)} s="回忆-刷一下" /><Sfx at={R(4.96)} s="纸张抖动声" />
        <Sfx at={R(9.34)} s="扫光" /><Sfx at={R(21.92)} s="叮" />
        <Sfx at={R(27.70)} s="正确" /><Sfx at={R(39.28)} s="咚" /><Sfx at={R(41.44)} s="疑惑" />
        <Sfx at={R(46.22)} s="正确" /><Sfx at={R(58.88)} s="综艺咚" />
        <Sfx at={R(71.40) - 0.55} s="综艺悬疑不对劲" /><Sfx at={R(80.80)} s="亮一下" />
        <Sfx at={R(94.20)} s="正确" /><Sfx at={R(99.34)} s="综艺咚" /><Sfx at={R(115.82)} s="咚咚重音心头震" vol={0.3} />
        <Sfx at={R(164.18)} s="扫光音效4" />
      </>}>
      <Flash at={R(63.52)} color="#C8202E" k={0.3} />
      <Chip text="学员真实分享" at={R(62.6)} until={R(69.92)} x={260} y={900} tone="cream" size={50} />
      {/* 全片唯一的 B-roll：《2027 运势大破解》实书 */}
      <Cutaway ep={ep} src="n24c_book" from={R(0.00)} to={R(8.72)} pipTopAt={R(0.4)} />
      <TopBanner at={R(9.34)} until={CUTT} kicker="学员真实分享 · 2027 运势大破解" title="这本书我这样用" />
      <IndexPanel at={IDX_ON} until={IDX_OFF} title="4 个用法" width={330}
        slots={[{ label: '老师预测', at: R(9.34) }, { label: '生肖神煞', at: R(27.70) }, { label: '家里风水', at: R(46.22) }, { label: '充电日历', at: R(94.20) }]} pulse={[IDX_ON, IDX_ON + 0.8]} />
      <Chip text="健康？事业？" at={R(41.44)} until={R(42.88)} x={300} y={900} tone="navy" size={52} />
      <HandCircle ep={ep} at={R(71.40) - 0.55} until={R(74.52)} label="北方出问题？" labelAt={R(71.40)} />
      <Seal text="顺利" at={R(80.80)} until={R(82.12)} x={190} y={820} size={180} />
      <QuoteCard at={R(164.18)} until={R(167.12)} text="一本可以改变你人生的书" by="学员分享" y={760} size={64} typeDur={1.2} />
    </EpShell>
  );
};
