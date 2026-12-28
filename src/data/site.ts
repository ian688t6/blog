/**
 * 站点信息与全站文案 —— 改这里即可更新整站内容
 * 标注「占位」的字段请替换成真实信息
 */

export const SITE = {
  // 占位:工作室名称与口号
  name: '宇嘉工作室',
  slogan: '把想法做成可靠的产品',
  description:
    '宇嘉工作室承接嵌入式/硬件、上位机/自动化、Web/应用软件工程开发项目,从需求分析到交付上线,提供一站式开发服务。',
  // 占位:联系方式
  email: 'your-email@example.com',
  wechat: 'your-wechat-id',
  qq: '',
  gitee: 'https://gitee.com/moon_sixpence',
  // 占位:建站年份(页脚版权用)
  founded: 2026,
};

/** 带部署子路径的链接生成(Gitee Pages 部署在 /blog/ 下) */
export const url = (path = '') => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (path === '/') return `${base}/`;
  return `${base}${path}`;
};

export const NAV = [
  { href: '/', label: '首页' },
  { href: '/services', label: '服务能力' },
  { href: '/projects', label: '案例展示' },
  { href: '/blog', label: '博客' },
  { href: '/about', label: '关于我们' },
];

export type CategoryKey = 'embedded' | 'desktop' | 'web';

export interface CategoryInfo {
  label: string;
  icon: string;
  /** 卡片渐变背景(Tailwind 类) */
  gradient: string;
  tagline: string;
  description: string;
  /** 擅长内容 */
  capabilities: string[];
  /** 技术栈 */
  tech: string[];
  /** 典型场景 */
  scenarios: string[];
}

export const CATEGORIES: Record<CategoryKey, CategoryInfo> = {
  embedded: {
    label: '嵌入式 / 硬件',
    icon: '🔌',
    gradient: 'from-sky-500 to-blue-600',
    tagline: '从原理图到固件,交付能跑的设备',
    description:
      '面向智能硬件与工业场景,提供 MCU 选型、电路设计、嵌入式固件开发与调试的全流程服务,交付可直接量产或投入使用的完整方案。',
    capabilities: [
      '单片机固件开发(裸机 / RTOS)',
      '原理图与 PCB 设计、打样跟进',
      '传感器选型与信号调理',
      '常用通信协议:UART / I2C / SPI / CAN / Modbus / BLE',
      '低功耗设计与量产烧录方案',
    ],
    tech: ['STM32', 'ESP32', 'Keil / STM32CubeIDE', 'KiCad / 立创EDA', 'FreeRTOS', 'C / C++'],
    scenarios: [
      '工业数据采集与监测设备',
      '智能传感器与物联网终端',
      '定制化控制板与驱动开发',
    ],
  },
  desktop: {
    label: '上位机 / 自动化',
    icon: '🖥️',
    gradient: 'from-emerald-500 to-teal-600',
    tagline: '让设备、仪器和产线听话的软件',
    description:
      '开发与硬件打交道的桌面软件和自动化工具:设备控制、数据采集分析、测试工装、批处理脚本,把重复劳动交给程序。',
    capabilities: [
      '上位机软件与仪器控制界面',
      '串口 / 网口 / USB 设备通信',
      '自动化测试工装与产线工具',
      '数据采集、存储与报表生成',
      '办公与工程流程自动化脚本',
    ],
    tech: ['Python / PyQt', 'C# / WPF', 'PySerial / VISA', 'SQLite / MySQL', 'Pandas'],
    scenarios: [
      '产线测试与校准工装',
      '实验室仪器自动化控制',
      '批量数据处理与报表工具',
    ],
  },
  web: {
    label: 'Web / 应用软件',
    icon: '🌐',
    gradient: 'from-violet-500 to-purple-600',
    tagline: '好用的管理系统与在线服务',
    description:
      '从企业内部管理系统到对外服务网站,负责前后端开发、数据库设计与部署上线,交付可长期维护的完整应用。',
    capabilities: [
      '管理后台与业务系统开发',
      '官网、产品介绍站与小程序',
      'RESTful API 设计与开发',
      '数据库设计与性能优化',
      '云服务器部署与运维支持',
    ],
    tech: ['Vue / React', 'Node.js / Python', 'MySQL / PostgreSQL', 'Docker', 'Nginx'],
    scenarios: [
      '企业内部管理与审批系统',
      '设备数据可视化平台',
      '产品官网与内容站点',
    ],
  },
};

/** 供下拉/遍历使用 */
export const CATEGORY_LIST = Object.entries(CATEGORIES).map(
  ([key, value]) => ({ key: key as CategoryKey, ...value })
);

/** 服务页:合作流程 */
export const PROCESS = [
  { step: '01', title: '需求沟通', desc: '免费沟通项目需求,明确功能范围、指标与预算区间。' },
  { step: '02', title: '方案与报价', desc: '输出技术方案与开发计划,给出透明报价与交付节点。' },
  { step: '03', title: '开发与演示', desc: '按里程碑推进,阶段性提交可运行的版本,及时同步进度。' },
  { step: '04', title: '验收交付', desc: '提供完整源码、文档与烧录/部署说明,协助现场验收。' },
  { step: '05', title: '后续支持', desc: '交付后提供约定期限的缺陷修复与技术支持服务。' },
];
