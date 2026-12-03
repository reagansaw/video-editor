// 内容 11-24 A / B / C 首页海报：固定模板 SuyenPoster，只换内容（Reagan 11-21）
import React from 'react';
import { SuyenPoster } from './poster';

const R = '#B8162C';
// 红色实心剪影图示（约 150×120）
const IconFactory: React.FC = () => (
  <svg width={150} height={124} viewBox="0 0 150 124">
    <path fill={R} d="M6 118 V60 L42 40 V60 L78 40 V60 L114 40 V14 H134 V118 Z" />
    {[22, 58, 94].map((x) => <rect key={x} x={x} y={76} width={18} height={18} fill="#F6DDB4" />)}
  </svg>
);
const IconDoor: React.FC = () => (
  <svg width={120} height={136} viewBox="0 0 120 136">
    <rect x={10} y={6} width={100} height={124} rx={6} fill={R} />
    <rect x={24} y={20} width={72} height={110} fill="#E15A6A" />
    <circle cx={84} cy={78} r={6} fill="#FFF1EA" />
  </svg>
);
const IconBook: React.FC = () => (
  <svg width={150} height={124} viewBox="0 0 150 124">
    <path fill={R} d="M8 18 C34 8 60 10 73 22 V118 C60 106 34 104 8 112 Z" />
    <path fill={R} d="M142 18 C116 8 90 10 77 22 V118 C90 106 116 104 142 112 Z" />
    <path d="M20 40 C36 34 50 35 62 42 M20 58 C36 52 50 53 62 60 M88 42 C100 35 114 34 130 40 M88 60 C100 53 114 52 130 58" stroke="#F6DDB4" strokeWidth={4} fill="none" />
  </svg>
);

export const CoverN24A: React.FC = () => (
  <SuyenPoster l1="选厂房" l2="风水最好" brush="也可能是" big="错的" bigTail="！"
    icon={<IconFactory />} card={['先看生意所需 ·', '天地人要对齐', '木生火才会旺']} />
);
export const CoverN24B: React.FC = () => (
  <SuyenPoster l1="店门" l2="开左开右" brush="其实不重要" big="方向" bigTail="！"
    icon={<IconDoor />} card={['门要开在旺位 ·', '看得到大路的', '做成展示厅']} />
);
export const CoverN24C: React.FC = () => (
  <SuyenPoster l1="2027" l2="运势书" brush="学员这样用" big="4招" bigTail="！"
    icon={<IconBook />} card={['老师预测 ·', '生肖 · 家里风水', '每天看充电日历']} />
);
