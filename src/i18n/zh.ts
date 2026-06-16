import type { LocaleStrings } from './types';

const zh: LocaleStrings = {
  siteTitle: 'BOCHI 帛驰 — 中高端男装针织制造商',
  siteDescription:
    '专注中高端男装羊毛衫、针织毛衫及多品类服装生产，位于浙江嘉兴毛衫产业集群，服务全球品牌、零售商及成长型服装品牌。',

  nav: {
    capabilities: '生产能力',
    products: '产品品类',
    facility: '工厂设施',
    process: '合作流程',
    contact: '联系询盘',
    langSwitch: 'English',
  },

  hero: {
    title: '中高端针织男装制造，源自嘉兴',
    subtitle:
      '专注男装羊毛衫、针织毛衫及多品类服装的设计与生产，服务全球品牌、零售商和成长型服装品牌。',
    ctaPrimary: '发起生产询盘',
    ctaSecondary: '查看生产能力',
    locationBadge: '中国·嘉兴 • 毛衫产业集群',
  },

  tags: [
    '男装针织',
    '羊毛衫',
    'OEM & ODM',
    '嘉兴毛衫集群',
    '全球合作',
  ],

  serve: {
    eyebrow: '合作伙伴',
    sectionTitle: '服务对象',
    brandsTitle: '品牌及企业客户',
    brandsDescription:
      '我们为品牌方、贸易商、买手店、电商卖家及设计师品牌提供专业、稳定的毛衫及针织服装供应链服务。',
    brandsPoints: [
      '完整 OEM / ODM 代工支持',
      '从打样到大货全流程交付',
      '优质纱线及面料选材',
      '品控稳定、交期可靠',
    ],
    brandsCta: '发起生产询盘',
    consumersTitle: '消费者及品牌关注者',
    consumersDescription:
      '探索 BOCHI 帛驰自有针织男装系列——以嘉兴毛衫传统工艺为根基，精选优质材质，少量精品，品质优先。',
    consumersPoints: [
      '自主设计系列',
      '中高端男装针织精选',
      '精选羊毛及混纺纱线',
      '小批量精品路线',
    ],
    consumersCta: '系列即将上线…',
  },

  products: {
    eyebrow: '产品展示',
    sectionTitle: '产品品类',
    sectionSubtitle:
      '男装针织是我们的核心优势，涵盖多种版型、纱线与工艺，适配现代男装多样化的穿搭需求。',
    categories: [
      { name: '羊毛衫', description: '美利奴、羊绒混纺、羔羊毛——套头衫、圆领等经典款式。' },
      { name: '开衫', description: '细针与中针距针织开衫及针织夹克，质感出众。' },
      { name: '针织 Polo', description: '短袖及长袖针织 Polo，商务休闲必备单品。' },
      { name: '针织外套', description: '针织西装及针织夹克，打造高级层次感。' },
      { name: '梭织上衣 & 下装', description: '夹克、衬衫、裤装等多品类男装，全面覆盖。' },
      { name: '季节性针织', description: '轻薄夏季针织、厚款冬季毛衫、应季过渡款式。' },
    ],
  },

  manufacturing: {
    eyebrow: '从纱线到成品',
    sectionTitle: '制造能力',
    sectionSubtitle:
      '全流程管控：从纱线挑选到整烫包装，成衣完成度直达出货标准。',
    steps: [
      { title: '纱线选材', description: '羊毛、美利奴、羊绒、纯棉及混纺纱线，支持备纱及定制染色。' },
      { title: '打样开发', description: '解读工艺单、织片打样、样衣开发，支持多轮修改。' },
      { title: '针织生产', description: '精密针织机，确保针法与版型的高度一致性。' },
      { title: '缝合车缝', description: '手工缝合与机器车缝结合，针脚平整、尺码精准。' },
      { title: '整烫整理', description: '水洗、蒸汽熨烫、定型整理，使成衣柔软舒适、版型挺括。' },
      { title: '质量检测', description: '多点检验：针脚密度、尺码测量、色差控制、表面质量。' },
      { title: '包装出货', description: '定制包装与吊牌，支持宁波/上海 FOB 出口。' },
    ],
  },

  facility: {
    eyebrow: '工厂园区',
    sectionTitle: '工厂设施',
    sectionSubtitle:
      '位于嘉兴毛衫产业集群的现代化生产园区——设计展厅与生产车间一体化运营。',
    galleryLabels: [
      '展厅 — 当季产品展示',
      '针织车间 — 电脑横机',
      '纱线仓库 — 备纱及定制色纱',
      '打样室 — 工艺单及样衣开发',
      '缝合车缝车间',
      '整理车间 — 整烫与蒸汽定型',
      '质检工位',
      '包装出货区',
      '展厅 — 细节特写',
    ],
    placeholderNote: '占位图片 — 将替换为实际工厂照片',
  },

  process: {
    eyebrow: '协作流程',
    sectionTitle: '合作流程',
    sectionSubtitle:
      '从首次询盘到最终出货，流程清晰透明。支持免费打样。',
    steps: [
      { title: '询盘沟通', description: '告诉我们品牌、品类、数量和交付节奏，24 小时内回复。' },
      { title: '设计与工艺', description: '提供工艺单（Tech Pack），或由我方设计团队协助开发。' },
      { title: '纱线与打样', description: '推荐纱线、织片，出样衣供确认。' },
      { title: '大货生产', description: '样衣确认后开始批量生产，全程进度可追踪。' },
      { title: '整烫质检', description: '按质量标准完成整烫、检验与后整理。' },
      { title: '出货发运', description: '定制包装，宁波或上海 FOB 出口发货。' },
    ],
  },

  vision: {
    eyebrow: 'To C',
    sectionTitle: '品牌愿景',
    description:
      '在 BOCHI，制造经验直接反哺产品设计。我们的自有男装品牌源自数十年毛衫工艺积淀，将工厂级品控与材质把控能力，直接呈现给终端消费者——这是我们的核心，不是附加项。',
    cta: '探索 BOCHI 男装系列',
    ctaNote: '即将推出',
  },

  contact: {
    eyebrow: '开始合作',
    sectionTitle: '联系询盘',
    sectionSubtitle:
      '告诉我们您的项目需求，支持免费打样后再出货大货。',
    freeSampling: {
      title: '免费打样',
      description: '支持免费打样，确认后再出货大货。',
    },
    response: {
      title: '24小时响应',
      description: '所有询盘 24 小时内回复。',
    },
    shipping: {
      title: '宁波/上海 FOB',
      description: '支持宁波/上海 FOB 出口发货。',
    },
    form: {
      company: '公司 / 品牌名称',
      country: '国家 / 地区',
      productType: '产品品类',
      quantity: '预估数量',
      email: '邮箱地址',
      message: '项目详情',
      submit: '发送询盘',
      submitSent: '已发送',
      sending: '发送中...',
      errorMsg: '出错了，请重试。',
      followUp: '我们将在 24 小时内与您取得联系。',
      sendAnother: '发送更多询盘',
    },
  },

  footer: {
    tagline: '中高端毛衫及男装，嘉兴制造。',
    location: '浙江省嘉兴市',
    email: 'inquiry@bochi-knitwear.com',
    copyright: '© 2026 BOCHI 帛驰. All Rights Reserved.',
    subtitle: '中高端针织制造商',
  },
};

export default zh;
