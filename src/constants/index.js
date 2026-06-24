import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  corporate_web,
  mobile_marketing,
  user_interactive,
  financial_security,
  faq_pc_cover,
  faq_mobile_cover,
  daily_signin_cover,
  anniversary_event_cover,
  promotion_landing_cover,
  viral_invite_cover,
  about_us_cover,
  gjtp_cover,
  yyy_cover,
  maibei_mall_cover,
  miniprogram_cover,
  maimang_cover,
  mobile_chat_cover,
  data_visualization_cover,
  vending_machine_cover,
  threejs,
} from "../assets";

export const navLinks = [
  { id: "about", title: "About" },
  { id: "work", title: "Work" },
  { id: "contact", title: "Contact" },
];

const services = [
  { title: "Codex", icon: "/oldporject/ai/Snipaste_2026-06-24_21-50-29.png" },
  { title: "Antigravity", icon: "/oldporject/ai/Snipaste_2026-06-24_21-51-22.png" },
  { title: "Claude code", icon: "/oldporject/ai/Snipaste_2026-06-24_21-52-14.png" },
  { title: "Cursor ", icon: "/oldporject/ai/Snipaste_2026-06-24_21-52-31.png" },
];

const technologies = [
  { name: "HTML 5", icon: html },
  { name: "CSS 3", icon: css },
  { name: "JavaScript", icon: javascript },
  { name: "TypeScript", icon: typescript },
  { name: "React JS", icon: reactjs },
  { name: "Redux Toolkit", icon: redux },
  { name: "Tailwind CSS", icon: tailwind },
  { name: "Node JS", icon: nodejs },
  { name: "MongoDB", icon: mongodb },
  { name: "Three JS", icon: threejs },
  { name: "git", icon: git },
  { name: "figma", icon: figma },
  { name: "docker", icon: docker },
];

const experiences = [
  {
    title: "前端开发",
    company_name: "湖南晚8点科技服务有限公司",
    icon: mobile,
    iconBg: "#383E56",
    date: "2025.07 - 至今",
    points: [
      "负责「PM.8 同城交友订台」与「PM.8」系列小程序的核心页面和主要业务功能开发（首页、组局、交友、消息、订单、预约等）。",
      "实现组局活动、订台预约、套餐下单、订单支付、优惠券、红包、用户动态等完整业务流程的前端闭环，并与后端联调接口。",
      "完成微信授权、流转、分页加载、页面缓存、图片优化、支付提现等功能，把控项目整体开发进度。",
      "基于 Websocket 开发即时消息、组局互动页面，深度优化用户在酒吧、剧本杀等实体场景下的社交与消费体验。",
    ],
  },
  {
    title: "前端开发组长",
    company_name: "湖南麦芒科技有限公司",
    icon: web,
    iconBg: "#E6DEDD",
    date: "2021.12 - 2025.07",
    points: [
      "主导「麦芒互娱系统 (PC端/移动端)」、「巴斯收银系统」、「巴斯艺人管理小程序」、「商场抽奖游戏」等多个核心系统的前端架构与开发。",
      "作为前端组长，负责给团队人员分配任务、合并代码、主导核心功能开发，排查修复生产环境问题，保证项目高可用性与线上稳定运行。",
      "独立完成商家端收银托管系统，实现上墙消息、点歌记录、收益打赏管理等前后端分离管理模块。",
      "解决异形屏兼容、Websocket 多人实时通信高并发排队等技术难点，实现大屏端与移动端的无缝跨端互动。",
    ],
  },
  {
    title: "前端开发",
    company_name: "信书文化传媒有限公司",
    icon: creator,
    iconBg: "#383E56",
    date: "2021.09 - 2021.12",
    points: [
      "负责公司内部业务系统及面向用户的 Web 前端项目开发与维护。",
      "根据 UI 设计图和产品需求，高质量还原页面交互，提升整体用户体验。",
      "配合后端开发人员完成数据接口的对接与联调，优化页面加载速度与渲染性能。",
    ],
  },
  {
    title: "前端开发",
    company_name: "湖南凯狐技术有限公司",
    icon: backend,
    iconBg: "#E6DEDD",
    date: "2019.09 - 2021.06",
    points: [
      "参与公司各类企业级前端项目的开发，涵盖 PC 管理后台及移动端 H5 页面。",
      "使用现代前端框架构建组件化、可复用的 UI 组件库，提高团队开发效率。",
      "深入参与业务需求讨论与系统功能设计，持续优化已有项目的代码质量与业务逻辑。",
    ],
  },
  {
    title: "前端开发",
    company_name: "上海奕铢互联网金融信息服务有限责任公司",
    icon: shopify,
    iconBg: "#383E56",
    date: "2015.12 - 2018.06",
    points: [
      "负责企业级金融信息官网开发与维护，实现良好的响应式适配与复杂的 CSS3 动效，树立专业可靠的企业形象。",
      "主导开发用户注册转化页、资金保障体系页，深度优化表单验证逻辑与数据安全性，降低用户注册流失率。",
      "参与月度主题营销活动、三周年庆典、每日签到等各类高并发运营 H5 活动开发，利用各类动画与交互特效助力平台引流裂变。",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "麦呗商城 (H5)",
    description: "2018年开发的大型在线 B2C 综合电商商城。包含完整的商品分类、购物车、订单结算、支付全流程。极大提升了移动端购物体验。",
    tags: [
      { name: "vue2", color: "blue-text-gradient" },
      { name: "vuex", color: "pink-text-gradient" },
      { name: "h5-mall", color: "green-text-gradient" },
    ],
    image: maibei_mall_cover,
    source_code_link: "/mobile-preview.html?url=/oldporject/2018/maibei/index.html",
  },
  {
    name: "上海奕铢官网",
    description:
      "企业级官方网站 (上海奕铢)。全面展示公司业务、核心产品、企业文化与最新动态，包含丰富的 CSS 动画和响应式布局，树立专业可靠的企业形象。",
    tags: [
      { name: "html5", color: "blue-text-gradient" },
      { name: "css3", color: "pink-text-gradient" },
      { name: "jquery", color: "green-text-gradient" },
    ],
    image: corporate_web,
    source_code_link: "/oldporject/2018/上海奕铢官网/index.html",
  },
  {
    name: "资金保障体系页",
    description:
      "为平台设计的资金保障体系介绍页面 (baozhang)。通过图文并茂的排版和 CSS 动画，直观展示平台的风控能力与合规性，提升用户对平台的信任度。",
    tags: [
      { name: "html", color: "blue-text-gradient" },
      { name: "css-animation", color: "pink-text-gradient" },
    ],
    image: financial_security,
    source_code_link: "/mobile-preview.html?url=/oldporject/2018/baozhang/index.html",
  },
  {
    name: "常见问题中心 (PC)",
    description:
      "平台 PC 端的帮助与常见问题解答系统 (faq)。设计了清晰的分类导航和手风琴折叠效果，方便用户快速定位并解决在使用过程中遇到的各类问题。",
    tags: [
      { name: "javascript", color: "blue-text-gradient" },
      { name: "ui-design", color: "green-text-gradient" },
    ],
    image: faq_pc_cover,
    source_code_link: "/mobile-preview.html?url=/oldporject/2018/faq/index.html",
  },
  {
    name: "移动端常见问题",
    description:
      "针对移动端设备单独优化的常见问题解答页面 (faq_hand)。着重优化了触摸滑动体验和字体排版，确保在各种手机屏幕尺寸下都能提供良好的阅读体验。",
    tags: [
      { name: "mobile-web", color: "blue-text-gradient" },
      { name: "responsive", color: "pink-text-gradient" },
    ],
    image: faq_mobile_cover,
    source_code_link: "/mobile-preview.html?url=/oldporject/2018/faq_hand/index.html",
  },
  {
    name: "月度主题营销活动",
    description:
      "平台每个月定期推出的月度福利活动页面 (month)。开发了倒计时、进度条、活动规则弹窗等前端交互组件，配合生动的视觉设计吸引用户参与。",
    tags: [
      { name: "javascript", color: "blue-text-gradient" },
      { name: "landing-page", color: "green-text-gradient" },
    ],
    image: mobile_marketing,
    source_code_link: "/mobile-preview.html?url=/oldporject/2018/month/index.html",
  },
  {
    name: "用户注册转化页",
    description:
      "平台核心的新用户注册引导页面 (register)。内置了完善的表单验证逻辑（手机号、密码强度、验证码），优化了错误提示交互，极大降低了用户注册流失率。",
    tags: [
      { name: "forms", color: "blue-text-gradient" },
      { name: "jquery", color: "pink-text-gradient" },
      { name: "validation", color: "green-text-gradient" },
    ],
    image: user_interactive,
    source_code_link: "/mobile-preview.html?url=/oldporject/2018/register/index.html",
  },
  {
    name: "每日签到领奖系统",
    description:
      "旨在提升平台用户日活的每日签到页面 (sign_in)。实现了日历打卡展示、连续签到动画特效以及积分领取弹窗，增强了用户粘性与趣味性。",
    tags: [
      { name: "javascript", color: "blue-text-gradient" },
      { name: "css-animation", color: "pink-text-gradient" },
    ],
    image: daily_signin_cover,
    source_code_link: "/mobile-preview.html?url=/oldporject/2018/sign_in/index.html",
  },
  {
    name: "三周年庆典活动",
    description:
      "为企业三周年庆典专门开发的系列推广页面 (three)。应用了复杂的页面动效与卷轴视觉差效果，渲染浓厚的节日氛围，并引导用户参与周年福利。",
    tags: [
      { name: "html5", color: "blue-text-gradient" },
      { name: "parallax", color: "pink-text-gradient" },
      { name: "events", color: "green-text-gradient" },
    ],
    image: anniversary_event_cover,
    source_code_link: "/mobile-preview.html?url=/oldporject/2018/three/index.html",
  },
  {
    name: "核心推广落地页",
    description:
      "用于各大广告渠道投放的主力推广落地页 (tuiguang)。结构高度精简，注重首屏加载速度与首屏文案展示，旨在以最快速度吸引目标受众并引导注册下载。",
    tags: [
      { name: "landing-page", color: "blue-text-gradient" },
      { name: "optimization", color: "green-text-gradient" },
    ],
    image: promotion_landing_cover,
    source_code_link: "/mobile-preview.html?url=/oldporject/2018/tuiguang/index.html",
  },
  {
    name: "邀请有礼裂变页",
    description:
      "主打老带新裂变营销的“邀请有礼”活动页 (yaoqing)。包含专属邀请码生成、好友注册进度展示、奖励发放明细等功能交互，助力平台实现社交裂变增长。",
    tags: [
      { name: "viral-marketing", color: "blue-text-gradient" },
      { name: "javascript", color: "pink-text-gradient" },
    ],
    image: viral_invite_cover,
    source_code_link: "/mobile-preview.html?url=/oldporject/2018/yaoqing/index.html",
  },
  {
    name: "走进我们(企业介绍)",
    description:
      "全方位展示企业背景、团队风采与发展历程的品牌介绍页 (zjwm)。采用优雅的排版和图片轮播组件，向投资者与用户传达平台可靠的品牌形象。",
    tags: [
      { name: "corporate", color: "blue-text-gradient" },
      { name: "html5", color: "pink-text-gradient" },
      { name: "css3", color: "green-text-gradient" },
    ],
    image: about_us_cover,
    source_code_link: "/mobile-preview.html?url=/oldporject/2018/zjwm/index.html",
  },
];

const projects_2015 = [
  {
    name: "高级投票评选活动",
    description:
      "针对微信生态开发的移动端投票评选活动页 (gjtp)。支持倒计时、选手搜索、实时排行榜以及一键投票，界面适配各类手机屏幕大小，有效促进裂变传播。",
    tags: [
      { name: "mobile-web", color: "blue-text-gradient" },
      { name: "swiper", color: "pink-text-gradient" },
      { name: "events", color: "green-text-gradient" },
    ],
    image: gjtp_cover,
    source_code_link: "/mobile-preview.html?url=/oldporject/2015/gjtp/index.html",
  },
  {
    name: "摇一摇抽奖互动页",
    description:
      "结合 H5 摇一摇功能的互动抽奖与信息收集页面 (yyy)。配备音效与摇动动画，并在抽奖后引导填写信息表单进行转化，互动性极强。",
    tags: [
      { name: "h5-interaction", color: "blue-text-gradient" },
      { name: "javascript", color: "pink-text-gradient" },
      { name: "forms", color: "green-text-gradient" },
    ],
    image: yyy_cover,
    source_code_link: "/mobile-preview.html?url=/oldporject/2015/yyy/index.html",
  },
];

const projects_mini = [
  {
    name: "各种小程序",
    description:
      "由于本人做的小程序太多 这里只展示小程序截图了。。。。。",
    tags: [
      { name: "wechat-mini", color: "blue-text-gradient" },
      { name: "vue2", color: "pink-text-gradient" },
      { name: "websocket", color: "green-text-gradient" },
    ],
    image: miniprogram_cover,
    source_code_link: "/oldporject/miniproject/index.html",
  },
];

const projects_data = [
  {
    name: "大屏可视化平台",
    description:
      "数据可视化大屏管理系统，主要用于监控数据的实时展示和管理。",
    tags: [
      { name: "echarts", color: "blue-text-gradient" },
      { name: "vue2", color: "pink-text-gradient" },
      { name: "websocket", color: "green-text-gradient" },
    ],
    image: data_visualization_cover,
    source_code_link: "/oldporject/miniproject/dist/index.html",
  },
];

const projects_maimang = [
  {
    name: "麦芒互娱系统 (PC端)",
    description:
      "2021.09 - 2025.7 期间作为前端开发负责人主导的娱乐系统。用户手机扫码进入 H5 可以下单、聊天、点生日祝福歌曲、打赏歌手。系统主要用于演唱会、酒吧、清吧等场景的现场互动。",
    tags: [
      { name: "vue2/vuex", color: "blue-text-gradient" },
      { name: "websocket", color: "pink-text-gradient" },
      { name: "css3-animation", color: "green-text-gradient" },
    ],
    image: maimang_cover,
    source_code_link: "/oldporject/jiuba/index.html",
  },
  {
    name: "麦芒互娱 (移动端聊天室)",
    description:
      "配合麦芒互娱 PC 端大屏系统运行的移动端 H5 聊天室应用。用户扫码后即可在手机端实时点歌、发起互动、畅聊交友、打赏艺人。体验流畅，实时同步。",
    tags: [
      { name: "mobile-web", color: "blue-text-gradient" },
      { name: "websocket", color: "pink-text-gradient" },
      { name: "vue2", color: "green-text-gradient" },
    ],
    image: mobile_chat_cover,
    source_code_link: "/oldporject/jiuba/mobile_chat.html",
  },

  {
    name: "智能售货机 (H5端)",
    description:
      "基于 H5 开发的智能售货机移动端购物系统。用户使用手机扫码即可进入商品选购页面，支持快捷下单、购物车管理与在线支付，界面简洁，操作流畅，打通了线下零售与线上支付的完整商业链路。",
    tags: [
      { name: "h5-mall", color: "blue-text-gradient" },
      { name: "vue2", color: "pink-text-gradient" },
      { name: "e-commerce", color: "green-text-gradient" },
    ],
    image: vending_machine_cover,
    source_code_link: "/oldporject/jiuba/vending_machine.html",
  },
];

const projects_2026 = [
  {
    name: "同城交友预约订台系统",
    description:
      "最新开发的同城交友与实体店预约订台小程序。用户可以在线上进行同城匹配、互动交友，并直接在线下门店（如酒吧、剧本杀、餐厅）进行座位预约与服务预订，实现了社交到线下的商业闭环。",
    tags: [
      { name: "wechat-mini", color: "blue-text-gradient" },
      { name: "vue3", color: "pink-text-gradient" },
      { name: "o2o-social", color: "green-text-gradient" },
    ],
    image: viral_invite_cover,
    source_code_link: "/oldporject/2026/index.html",
  },
  {
    name: "移动端业务管理系统",
    description:
      "为提升办公效率打造的移动端业务管理系统。支持企业员工随时随地在手机端处理核心业务，包含数据统计、业务审批、信息管理等模块，提供高效便捷的管理体验。",
    tags: [
      { name: "mobile-admin", color: "blue-text-gradient" },
      { name: "vue3", color: "pink-text-gradient" },
      { name: "dashboard", color: "green-text-gradient" },
    ],
    image: daily_signin_cover,
    source_code_link: "/oldporject/2026/mobile_admin.html",
  },
];

export { services, technologies, experiences, testimonials, projects, projects_2015, projects_mini, projects_data, projects_maimang, projects_2026 };
