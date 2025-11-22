import {
  IIeOutlined,
  IGithubOutlined,
  IGitlabOutlined,
} from '@ngfed/icons-tpl';
// 个人简介
export const website: any = [
  {
    name: 'Mysite',
    linkUrl: '',
    iconVal: IIeOutlined,
    iconClr: 'rgb(39,116,194)',
  },
  {
    name: 'GitHub',
    linkUrl: '',
    iconVal: IGithubOutlined,
    iconClr: 'rgb(31,34,39)',
  },
  {
    name: 'gitee',
    linkUrl: '',
    iconVal: IGitlabOutlined,
    iconClr: 'rgb(226,67,41)',
  },
];
// 项目作品
export const project: any = [
  {
    sortNo: 1,
    keywords: 'jdkz',
    title: '积点客租',
    subTitle: '整租|合租|地图找房|去出租',
    instructions:
      '1.首页轮播图，租房小组，咨询。2.获取城市列表数据，热门城市，根据城市名称查询该城市信息，获取子级城市列表。3.小区关键词查询，查询房源数据，根据条件查询房屋，查询房屋具体信息，获取房屋查询条件，发布房屋所需条件。4.用户注册，登录，登出，获取用户的信息资料，更新用户数据。5.查看收藏列表，房屋是否收藏，添加收藏，删除收藏。6.管理员退出，注册，登录，获取用户列表，获取房屋列表。7.禁用或启用用户，上下架房屋，发布房源，查看已发布房源列表，房屋图像上传。',
    category: '居家生活',
    framework: 'React',
    component: 'Antd Mobile',
    platform: ['移动网站'],
    matrixCd: [],
    picUrl: '',
    picClr: '',
    picBgClr: '',
    linkUrl: '',
    poster: 'lALPJu1c9EKbp-HNAajNAu4_750_424.png',
    albums: [
      'lALPKFCibKCE6o7NBUbNAvw_764_1350.png',
      'lALPKE0U7fu-t6rNBTbNAvQ_756_1334.png',
      'lALPJt8m-a_hEOfNBTDNAu4_750_1328.png',
      'lALPD0eJ-3m3zejNBTLNAvQ_756_1330.png',
      'lALPJvgFcDFOkPLNBTzNAvg_760_1340.png',
      'lALPJtuZewsbG2TNBSbNAtQ_724_1318.png',
      'lALPJvDqcufBxljNBT7NAvI_754_1342.png',
    ],
    timeSize: [
      {
        time: '2021-07-05',
        size: '537kb',
        info: '项目介绍 技术栈 项目准备 项目整体布局 首页实现',
      },
      {
        time: '2021-07-06',
        size: '527kb',
        info: '首页模块 导航菜单 租房小组 最新资讯 顶部导航功能 定位相关',
      },
      {
        time: '2021-07-18',
        size: '422kb',
        info: '城市选择模块',
      },
      {
        time: '2021-07-18',
        size: '352kb',
        info: '渲染城市列表 地图找房模块 组件之间样式覆盖问题',
      },
      {
        time: '2021-07-18',
        size: '596kb',
        info: '地图找房模块',
      },
      {
        time: '2021-07-18',
        size: '670kb',
        info: 'axios优化&环境变量 列表找房功能',
      },
      {
        time: '2021-07-18',
        size: '342kb',
        info: '条件筛选 完善FilterTitle FilterMore组件 获取房屋列表数据',
      },
      {
        time: '2021-07-18',
        size: '349kb',
        info: '房屋列表 吸顶功能 优化 react-spring动画库',
      },
      {
        time: '2021-07-18',
        size: '467kb',
        info: '房屋详情模块 登录模块 formik',
      },
      {
        time: '2021-07-18',
        size: '777kb',
        info: '房源发布模块 项目打包',
      },
      {
        time: '2021-07-18',
        size: '357kb',
        info: '我的页面 登录访问控制 我的收藏模块',
      },
    ],
  },
  {
    sortNo: 2,
    keywords: 'jdpyg+',
    title: '积点品优购+',
    subTitle: '分类|秒杀拍|超市购|母婴品',
    instructions:
      '1.获取首页轮播图数据，获取首页分类选项数据，获取首页楼层数据。2.商品列表搜索，搜索建议查询，商品详情。3.获取分类数据。4.微信登录换取 Token。5.创建订单，订单支付，订单支付状态查询，订单查询。',
    category: '时尚购物',
    framework: 'Vue.js',
    component: 'uni-ui',
    platform: ['移动网站', '安卓', '小程序'],
    matrixCd: [
      '1_1024931680_171_85_3_913669449_625d838555d61c0d313d3e01ed7d4f00.png',
    ],
    picUrl: '',
    picClr: '',
    picBgClr: '',
    linkUrl: '',
    poster: 'lALPJvDqcudhVA3NAVTNAu4_750_340.png',
    albums: [
      'lADPJvDqcufJgC3NBQDNAto_730_1280.jpg',
      'lADPJuK0eFSvOlPNBQDNAs0_717_1280.jpg',
      'lALPJunPdZ486fDNA0jNAdQ_468_840.png',
      'lADPJvDqcufJLtDNBQDNAt0_733_1280.jpg',
      'lADPJu1c9EMCulbNBQDNAto_730_1280.jpg',
      'lADPJunPdZ48k2fNBQDNAsM_707_1280.jpg',
    ],
    timeSize: [
      {
        time: '2021-06-26',
        size: '1600kb',
        info: '起步 tabBar 首页',
      },
      {
        time: '2021-06-26',
        size: '632kb',
        info: '分类 搜索',
      },
      {
        time: '2021-06-26',
        size: '950kb',
        info: '商品列表 商品详情 加入购物车',
      },
      {
        time: '2021-06-26',
        size: '682kb',
        info: '购物车页面',
      },
      {
        time: '2021-08-31',
        size: '2100kb',
        info: '购物车页面 登录与支付 发布小程序',
      },
    ],
  },
  {
    sortNo: 3,
    keywords: 'jdbdb+',
    title: '积点本地宝+',
    subTitle: '美食|洗浴足疗|结婚啦|卡拉OK|找工作|辅导班|汽车保养|租房|装修',
    instructions:
      '1.获取轮播图数据列表，获取九宫格数据列表。2.分页加载分类商铺列表，公式证明没有下一页。3.自定义 tabBar 3大步骤。',
    category: '新闻资讯',
    framework: 'Vue.js',
    component: 'Vant Weapp',
    platform: ['移动网站', '安卓', '小程序'],
    matrixCd: [
      '1_1024931680_171_85_3_913666358_63c6a22ee9046dfe0893f01674e345a2.png',
    ],
    picUrl: '',
    picClr: '',
    picBgClr: '',
    linkUrl: '',
    poster: 'lADPD1za81Z3BCbNAWrNArI_690_362.jpg',
    albums: [
      'lADPJuK0eFSqcFvNAuTNAaE_417_740.jpg',
      'lADPJuK0eFSqXT_NAubNAaQ_420_742.jpg',
      'lADPJunPdZ42xz7NAuPNAaI_418_739.jpg',
      'lADPJunPdZ43F5DNAubNAaE_417_742.jpg',
      'lADPJuZB9vlwl4DNAuPNAaQ_420_739.jpg',
      'lADPJvR38YyKFVbNAuTNAaI_418_740.jpg',
    ],
    timeSize: [
      {
        time: '2021-06-13',
        size: '4800kb',
        info: '起步 简介 第一个小程序 代码构成 宿主环境 协同工作和发布',
      },
      {
        time: '2021-06-13',
        size: '1900kb',
        info:
          '模板与配置 WXML模板语法 WXSS模板样式 全局配置 页面配置 网络数据请求',
      },
      {
        time: '2021-06-17',
        size: '1700kb',
        info: '视图与逻辑 页面导航 页面事件 扩展 生命周期 WXS脚本',
      },
      {
        time: '2021-06-17',
        size: '2300kb',
        info: '基础加强 自定义组件 使用npm包 全局数据共享 分包 案例',
      },
    ],
  },
  {
    sortNo: 4,
    keywords: 'jdzdm',
    title: '积点值得买',
    subTitle: '好价|社区|达人|百科|品牌',
    instructions: '',
    category: '时尚购物',
    framework: 'Laravel',
    component: 'Bootstrap',
    platform: ['移动网站'],
    matrixCd: [],
    picUrl: '',
    picClr: '',
    picBgClr: '',
    linkUrl: '',
    poster: '',
    albums: [''],
    timeSize: [
      {
        time: '',
        size: '',
        info: '',
      },
    ],
  },
  {
    sortNo: 5,
    keywords: 'jdszdp',
    title: '积点数字大屏',
    subTitle:
      '销量趋势|分布与销量排行|销售金额占比统计|销售量统计|销售排行|销售量',
    instructions:
      '1.利用线形图line获取趋势。2.利用柱状图bar获取销量。3.利用柱状图bar获取排行。4.利用饼图pie获取热销。5.利用饼图pie获取库存。6.利用散点图和地图scatter+map获取地图。',
    category: '效率办公',
    framework: 'Vue.js',
    component: 'Element',
    platform: ['PC网站'],
    matrixCd: [],
    picUrl: '',
    picClr: '',
    picBgClr: '',
    linkUrl: '',
    poster: 'lADPJunPdZ5Tsy7NB4DNC0A_2880_1920.jpg',
    albums: [
      'lALPJuZB9vlribXNA3DNB4A_1920_880.png',
      'lALPKFe9aeoOltrNA3DNB4A_1920_880.png',
    ],
    timeSize: [
      {
        time: '2021-05-12',
        size: '422kb',
        info: '模块化的分类 babel webpack Vue单文件组件 Vue脚手架 Element-UI',
      },
      {
        time: '2021-05-19',
        size: '3700kb',
        info: '前端项目的准备 单独图表组件的开发 WebSocket的引入 其他细节',
      },
    ],
  },
  {
    sortNo: 6,
    keywords: 'jdnbgl',
    title: '积点内部管理',
    subTitle: '用户管理|权限管理|商品管理|订单管理|数据统计',
    instructions:
      '1.登录验证。2.用户数据列表，添加用户，修改用户状态，根据 ID 查询用户信息，编辑用户提交，删除单个用户，分配用户角色。3.所有权限列表，左侧菜单权限。4.角色列表，添加角色，根据 ID 查询角色，编辑提交角色，删除角色，角色授权，删除角色指定权限。5.商品分类数据列表，添加分类，根据 id 查询分类，编辑提交分类，删除分类。6.参数列表，添加动态参数或者静态属性，删除参数，根据 ID 查询参数，编辑提交参数。7.商品列表数据，添加商品，根据 ID 查询商品，编辑提交商品，删除商品，同步商品图片，同步商品属性，GraphicsMagick。8.图片上传-1。9.订单数据列表，修改订单状态，查看订单详情，修改地址，查看物流信息。10.基于时间统计的折线图。',
    category: '效率办公',
    framework: 'Vue.js',
    component: 'Element',
    platform: ['PC网站'],
    matrixCd: [],
    picUrl: '',
    picClr: '',
    picBgClr: '',
    linkUrl: '',
    poster: 'lALPKF7YZzM954PNA8TNB4A_1920_964.png',
    albums: [
      'lALPJunPdZ40RNzNBL7NCHA_2160_1214.png',
      'lALPKE0U7fu-UHfNBLnNCHA_2160_1209.png',
      'lALPJvuS7tYUNfLNAnDNBTI_1330_624.png',
      'lALPJu1c9EL60GfNAjXNBFg_1112_565.png',
      'lALPJvuS7tYUMjDNAmDNBUI_1346_608.png',
      'lALPJvR38YyHZF_NAmTNBUA_1344_612.png',
      'lALPJuZB9vluG2DNAkjNBDU_1077_584.png',
    ],
    timeSize: [
      {
        time: '2021-05-26',
        size: '375kb',
        info:
          '电商业务概述 项目初始化 码云相关操作 配置后台项目 实现登录功能 登录成功之后的操作',
      },
      {
        time: '2021-05-29',
        size: '436kb',
        info:
          '后台首页基本 顶部 侧边栏布局 axios请求拦截器 请求侧边栏数据 制作伸缩 设置激活子菜单样式 添加子级路由 请求用户列表数据 数据展示 完成主体区域 绘制基本结构 分页 实现搜索功能 更新用户状态 添加用户',
      },
      {
        time: '2021-06-05',
        size: '382kb',
        info:
          '修改用户信息 删除用户 推送代码 权限列表 角色列表 分配角色 将代码推送到码云',
      },
      {
        time: '2021-06-07',
        size: '367kb',
        info: '商品分类 参数管理',
      },
      {
        time: '2021-06-10',
        size: '373kb',
        info: '参数管理 推送代码到码云 商品列表 添加商品',
      },
      {
        time: '2021-06-10',
        size: '376kb',
        info: '添加商品 订单列表 数据统计',
      },
      {
        time: '2021-06-10',
        size: '364kb',
        info:
          '项目优化 添加进度条 根据报错修改代码 执行build 生成打包报告 webpack 加载外部CDN 定制首页内容 路由懒加载 项目上线',
      },
    ],
  },
  {
    sortNo: 7,
    keywords: 'jdpyg',
    title: '积点品优购',
    subTitle: '服装城|美妆馆|品优超市|全球购|闪购|团购|有趣',
    instructions:
      '1.快捷导航栏，头部，标志，购物车，搜索，热点词。2.导航，导航左侧，导航右侧。3.页面底部，服务模块，帮助模块，版权模块。',
    category: '时尚购物',
    framework: 'H5web',
    component: 'H5标签',
    platform: ['PC网站'],
    matrixCd: [],
    picUrl: '',
    picClr: '',
    picBgClr: '',
    linkUrl: '',
    poster: 'lALPJvDqcudgrW_NAebNBFs_1115_486.png',
    albums: [
      'lADPJuK0eFS0tOPNArDNBMc_1223_688.jpg',
      'lADPJvuS7tYiZzvNAtDNBQA_1280_720.jpg',
      'lADPJvR38YyV1x3NAtDNBQA_1280_720.jpg',
      'lADPJuZB9vl7Z0rNAtDNBQA_1280_720.jpg',
      'lADPD0P8fNT-nGXNAtDNBQA_1280_720.jpg',
      'lADPKFe9aeofrNvNAtDNBQA_1280_720.jpg',
    ],
    timeSize: [
      {
        time: '2021-05-10',
        size: '459kb',
        info: '代码规范 概述 HTML规范 图片规范 CSS规范 命名规范',
      },
      {
        time: '2021-05-10',
        size: '1900kb',
        info:
          '项目 目标 项目规划 网站优化三大标签 网站ico图标 字体图标 pc页面制作',
      },
    ],
  },
];
// 博客笔记
export const course: any = [
  {
    sortNo: 1,
    keywords: 'html',
    title: 'HTML¹',
    subTitle: '超文本标记语言',
    instructions: '是标准通用标记语言下的一个应用/规范/标准',
    category: '知识梳理',
    technology: '前端语言',
    reference: '熟练级',
    document: 'Word',
    linkUrl: '',
    poster: 'lQLPD3rNrPeqr3nNDyzNA3Swaicf84pzv-EIc-kzeLSeAA_884_3884.png',
    albums: [
      '第01周/day01_html.pdf',
      '第06周/day01_html5c3.pdf',
      '第08周/day38_kbshop01.pdf',
      '第15周/day04_html01.pdf',
      '第15周/day04_html02.pdf',
      '第15周/day04_html03.pdf',
    ],
    timeSize: [
      {
        time: '2021-03-29',
        size: '3486kb',
        info:
          '认识网页 常见浏览器介绍 Web标准 HTML初识 开发工具 文档类型 字符集 HTML标签的语义化 HTML标签 路径 列表标签 总结 表格 table 表单标签 HTML5新标签与特性 总结',
      },
      {
        time: '2021-04-06',
        size: '1242kb',
        info:
          '概述 HTML5的发展 html5概念 语义化标签 多媒体标签 新增的表单元素 CSS3的现状 CSS3新增选择器 盒子模型 其他特性 CSS3过渡',
      },
      {
        time: '2021-05-10',
        size: '242kb',
        info:
          '为什么要HTML5 HTML5支持检测 HTML5语法结构与页面结构 HTML5元素的变化 HTML5属性的变化 总结',
      },
      {
        time: '2021-03-27',
        size: '384kb',
        info:
          'HTML5input元素 input元素公共属性 HTML5多媒体元素 HTML5视频格式与浏览器支持 HTML5对媒体支持性检测 多媒体元素事件 总结',
      },
      {
        time: '2021-03-27',
        size: '176kb',
        info: 'canvas元素 canvas坐标系 canvas绘制 总结',
      },
      {
        time: '2021-03-27',
        size: '448kb',
        info: '代码规范 概述 HTML规范 图片规范 CSS规范 命名规范',
      },
    ],
  },
  {
    sortNo: 2,
    keywords: 'css',
    title: 'CSS¹',
    subTitle: '叠层样式表',
    instructions: '是一种用来表现HTML或XML等文件样式的计算机语言',
    category: '知识梳理',
    technology: '前端语言',
    reference: '精通级',
    document: 'Word',
    linkUrl: '',
    poster: 'lQLPD35kQ-rjz3nNEpvNBDiw6tNmxW-Nd4UIc-kzf-uuAA_1080_4763.png',
    albums: [
      '第01周/day02_css01.pdf',
      '第01周/day05_section.pdf',
      '第02周/day06_layout01.pdf',
      '第02周/day06_layout02.pdf',
      '第02周/day07_position.pdf',
      '第02周/day08_css02.pdf',
      '第14周/day66_layout03.pdf',
      '第15周/day04_css01.pdf',
      '第13周/通用管理端界面交互设计.pdf',
    ],
    timeSize: [
      {
        time: '2021-03-29',
        size: '7732kb',
        info:
          'CSS的发展历程 CSS初识 CSS样式规则 CSS字体样式属性 开发者工具 选择器 CSS注释 CSS外观属性 引入CSS样式表 标签显示模式 CSS复合选择器 CSS背景 CSS三大特性 盒子模型 浮动 清除浮动 版心和布局流程 定位 四种定位总结 定位模式转换 元素的显示与隐藏 CSS高级技巧',
      },
      {
        time: '2021-03-25',
        size: '250kb',
        info: 'Photoshop切图',
      },
      {
        time: '2021-03-25',
        size: '5005kb',
        info: '浮动 清除浮动 Photoshop切图',
      },
      {
        time: '2021-03-25',
        size: '1578kb',
        info: '盒子模型 CSS书写规范',
      },
      {
        time: '2021-03-26',
        size: '10413kb',
        info: '定位',
      },
      {
        time: '2021-03-29',
        size: '1283kb',
        info:
          '元素的显示与隐藏 CSS用户界面样式 vertical-align垂直对齐 溢出的文字省略号显示 CSS精灵技术重点 滑动门',
      },
      {
        time: '2021-06-16',
        size: '350kb',
        info: 'flex布局',
      },
      {
        time: '2021-03-27',
        size: '256kb',
        info: 'CSS3 CSS3属性选择器 CSS3控制页面样式 CSS3高级应用 总结',
      },
      {
        time: '2021-08-25',
        size: '1924kb',
        info: '通用管理端界面通用视觉设计 通用管理段界面交互设计',
      },
    ],
  },
  {
    sortNo: 3,
    keywords: 'javascript',
    title: 'JavaScript¹',
    subTitle: 'Java脚本语言',
    instructions: '是一种轻量级、解释型或者说即时编译型的编程语言',
    category: '知识梳理',
    technology: '前端语言',
    reference: '精通级',
    document: 'Typora',
    linkUrl: '',
    poster: 'lQLPM51b-unUL3nNE0rNBDiw4tAEMjInnT8Ic-kzd0gwAA_1080_4938.png',
    albums: [
      '第03周/day01_variable.pdf',
      '第03周/day02_function.pdf',
      '第04周/day01_object01.pdf',
      '第04周/day03_dom.pdf',
      '第05周/day01_bom01.pdf',
      '第05周/day03_bom02.pdf',
      '第06周/day03_bom03.pdf',
      '第07周/day04_object02.pdf',
      '第17周/day84_javascript02.pdf',
    ],
    timeSize: [
      {
        time: '2021-03-29',
        size: '1419kb',
        info:
          '编程语言 计算机基础 初始JavaScript JavaScript注释 JavaScript输入输出语句 变量的概念 变量的使用 数据类型 解释型语言和编译型语言 关键字和保留字 运算符 流程控制',
      },
      {
        time: '2021-03-29',
        size: '559kb',
        info: '循环 代码规范 数组 函数',
      },
      {
        time: '2021-04-06',
        size: '1380kb',
        info:
          '作用域 变量的作用域 作用域链 预解析 对象 内置对象 数组对象 简单数据类型和复杂数据类型',
      },
      {
        time: '2021-03-29',
        size: '802kb',
        info:
          'WebAPI介绍 DOM 介绍 获取元素 事件基础 操作元素 排他操作 自定义属性操作 节点操作',
      },
      {
        time: '2021-03-29',
        size: '1481kb',
        info: '节点操作 事件高级 常用鼠标事件 常用的键盘事件 BOM JS执行机制',
      },
      {
        time: '2021-03-29',
        size: '772kb',
        info:
          '元素偏移量offset系列 元素可视区client系列 元素滚动scroll系列 三大系列总结 mouseenter和mouseover的区别 动画函数封装 动画函数封装 常见网页特效案例',
      },
      {
        time: '2021-03-29',
        size: '317kb',
        info: '轮播图 仿淘宝返回顶部 筋斗云导航栏',
      },
      {
        time: '2021-04-06',
        size: '405kb',
        info: '正则表达式概述 正则表达式在js中的使用 正则表达式中的特殊字符',
      },
      {
        time: '2021-07-08',
        size: '579kb',
        info:
          '执行上下文与执行上下文栈 作用域与作用域链 闭包 线程机制与事件机制',
      },
    ],
  },
  {
    sortNo: 4,
    keywords: 'jquery',
    title: 'jQuery¹',
    subTitle: 'JS查询框架',
    instructions: '是一个快速、简洁的JavaScript框架',
    category: '知识梳理',
    technology: '脚手架',
    reference: '入门级',
    document: 'Typora',
    linkUrl: '',
    poster: 'lQLPM54kEaet73nNElPNBDiwR-p8jnsRhI4Ic-kziF-cAA_1080_4691.png',
    albums: ['第07周/day03_jquery.pdf'],
    timeSize: [
      {
        time: '2021-04-06',
        size: '481kb',
        info: 'jQuery特殊属性操作 jQuery事件机制',
      },
    ],
  },
  {
    sortNo: 5,
    keywords: 'php',
    title: 'PHP¹',
    subTitle: '超文本预处理器',
    instructions: '是一种广泛用于Web开发的开源服务器端脚本语言',
    category: '知识梳理',
    technology: '后端语言',
    reference: '精通级',
    document: 'Typora',
    linkUrl: '',
    poster: 'lQLPD3Opl1-rD3nNDf3NA3Ww1ABTlZZm0vkIc-kzckVWAA_885_3581.png',
    albums: [
      '第05周/day21_php01.pdf',
      '第05周/day22_php02.pdf',
      '第05周/day23_php03.pdf',
      '第05周/day24_php04.pdf',
      '第05周/day25_php05.pdf',
      '第06周/day27_ajax02.pdf',
    ],
    timeSize: [
      {
        time: '2021-04-12',
        size: '1506kb',
        info:
          '服务器 客户端 软件架构 搭建HTTP服务器 动态网站与静态网站 网络基础 PHP基础',
      },
      {
        time: '2021-04-12',
        size: '343kb',
        info:
          '字符串函数 include文件引入 页面动态渲染 PHP数据读写到文件 表单处理 表单标签的使用',
      },
      {
        time: '2021-04-13',
        size: '615kb',
        info: '学生信息管理系统 HTTP协议 Mysql数据库技术',
      },
      {
        time: '2021-04-13',
        size: '321kb',
        info: 'SQL高级 PHP操作数据库 学生管理系统2.0基本功能',
      },
      {
        time: '2021-04-18',
        size: '187kb',
        info: '公共文件conn.php getUserList.php',
      },
      {
        time: '2021-04-20',
        size: '206kb',
        info: 'conn.php getBookList.php 图书管理 机器人',
      },
    ],
  },
  {
    sortNo: 6,
    keywords: 'ajax&json',
    title: 'Ajax&Json¹',
    subTitle: '异步JS和XML',
    instructions: '是一种独立于Web服务器软件的浏览器技术',
    category: '知识梳理',
    technology: '服务器',
    reference: '熟练级',
    document: 'PowerPoint',
    linkUrl: '',
    poster: 'lQLPM5XvIt4_j3nNDnPNA3WwSG_E6J6O3vgIc-kzfYV-AA_885_3699.png',
    albums: [
      '第06周/day26_ajax01.pdf',
      '第06周/day28_art-template.pdf',
      '第06周/day29_ajax03.pdf',
      '第08周/day36_axios.pdf',
      '第18周/day87_corb.pdf',
    ],
    timeSize: [
      {
        time: '2021-04-20',
        size: '1731kb',
        info:
          '客户端与服务器 URL地址 分析网页的打开过程 服务器对外提供了哪些资源 Ajax jQuery中的Ajax 接口 图书管理 聊天机器人',
      },
      {
        time: '2021-04-22',
        size: '1018kb',
        info:
          'form表单的基本使用 通过Ajax提交表单数据 评论列表 模板引擎的基本概念 art-template模板引擎 模板引擎的实现原理',
      },
      {
        time: '2021-04-22',
        size: '623kb',
        info:
          'XMLHttpRequest的基本使用 数据交换格式 封装自己的Ajax函数 XMLHttpRequestLevel2的新特性 jQuery高级用法 axios',
      },
      {
        time: '2021-04-30',
        size: '249kb',
        info:
          'axios的配置 axios基本使用 axios其他使用 axios默认配置 axios创建实例对象 拦截器 请求取消',
      },
      {
        time: '2021-07-13',
        size: '103kb',
        info:
          'JSONP实现原理1 JSONP实现原理2 getdata.js api.js apiRouter.js index.html',
      },
    ],
  },
  {
    sortNo: 7,
    keywords: 'node.js',
    title: 'Node.js¹',
    subTitle: '结点JS语言',
    instructions: '是一个基于Chrome V8引擎的JavaScript运行环境',
    category: '知识梳理',
    technology: '后端语言',
    reference: '熟练级',
    document: 'Typora',
    linkUrl: '',
    poster: 'lQLPM4jA6S4hr3nNEsTNBDiwtGLHgzM1HMkIc-kzeEU7AA_1080_4804.png',
    albums: [
      '第06周/day28_es601.pdf',
      '第06周/day30_es602.pdf',
      '第07周/day35_es603.pdf',
      '第07周/day35_module.pdf',
      '第08周/day40_vuecli01.pdf',
    ],
    timeSize: [
      {
        time: '2021-04-20',
        size: '589kb',
        info:
          'Node简介 使用Node执行js代码的两种方式 Nvm的安装和初步使用 VScode中执行js代码 Node的注意事项 ES6语法的简介 var的弊端及let关键字 用const定义常量 解构语法 模板字符串 es6对象的简化写法 ES6其他注意事项',
      },
      {
        time: '2021-04-23',
        size: '781kb',
        info:
          'ES6中函数形参的默认值 函数参数的解构赋值 解构赋值指定参数的默认值 rest参数/剩余参数 扩展运算符 箭头函数 箭头函数中的this 面向对象 关于继承 静态属性和静态方法 全局对象 模块的使用 npm简介 npm体验 小练习 nodemon包的使用',
      },
      {
        time: '2021-04-29',
        size: '514kb',
        info:
          '常用npm命令镜像源介绍 npminstall项目协同 yarn安装与使用 nodejs不支持ES6模块化规范的解决方案 ES6模块化规范语法 Promise的基本使用 使用promise实现之前文件读取的案例 Promise的常用其他方法',
      },
      {
        time: '2021-04-29',
        size: '810kb',
        info:
          '模块的使用 模块里面this的指向问题 nodejs常用内置模块 path内置模块 Buffer数据类型 fs文件系统模块 http模块 npm简介 npm体验 小练习 nodemon包的使用',
      },
      {
        time: '2021-05-12',
        size: '412kb',
        info:
          '模块化的分类 在NodeJS中安装babel 设置默认导入/导出 设置按需导入/导出 直接导入并执行代码 webpack的概念 webpack的基本使用 设置webpack的打包入口/出口 设置webpack的自动打包 配置html-webpack-plugin webpack中的加载器 Vue单文件组件 在webpack中使用vue 使用webpack打包发布项目 Vue脚手架 Vue脚手架的自定义配置 Element-UI的基本使用',
      },
    ],
  },
  {
    sortNo: 8,
    keywords: 'echarts',
    title: 'ECharts¹',
    subTitle: '企业级数据图表',
    instructions: '是一款基于JavaScript的数据可视化图表库',
    category: '知识梳理',
    technology: '组件库',
    reference: '熟练级',
    document: 'Typora',
    linkUrl: '',
    poster: '',
    albums: [
      '第07周/day31_echarts.pdf',
      '第09周/day41_echarts02.pdf',
      '第09周/day42_echarts03.pdf',
      '第09周/day42_echarts04.pdf',
    ],
    timeSize: [
      {
        time: '2021-04-26',
        size: '2268kb',
        info: '数据可视化前言 ECharts的基本使用 ECharts常用图表 配置项小结',
      },
      {
        time: '2021-05-11',
        size: '433kb',
        info:
          'ECharts的快速上手 配置项的讲解和使用 柱状图的实现 通用配置01 通用配置02 通用配置03 折线图的实现 折线图的常见效果 折线图的常见效果 折线图的常见效果_堆叠图 散点图的实现 散点图的常见效果 直角坐标系的常用配置_grid 直角坐标系的常用配置_axis 直角坐标系的常用配置dataZoom 饼图的实现 饼图的常见效果 地图的实现 地图的常见效果_显示某个省份的数据 地图的常见效果_不同城市的颜色不同 地图常见效果_地图和散点图结合 雷达图的实现 仪表盘的实现',
      },
      {
        time: '2021-05-11',
        size: '618kb',
        info: '显示相关 动画的使用 交互API',
      },
      {
        time: '2021-05-11',
        size: '309kb',
        info:
          '内置主题的使用 自定义主题的使用 调色盘的使用 颜色渐变的使用 样式的使用 图表自适应的实现 图表的加载动画 增量动画的实现 动画相关的配置项 全局echarts对象常见的方法 echartsInstance对象常见的方法',
      },
    ],
  },
  {
    sortNo: 9,
    keywords: 'vue.js',
    title: 'Vue.js¹',
    subTitle: '视图JS框架',
    instructions: '是一款用于构建用户界面的渐进式JavaScript框架',
    category: '知识梳理',
    technology: '脚手架',
    reference: '精通级',
    document: 'PowerPoint',
    linkUrl: '',
    poster: 'lQLPD2sr5iKnr3nNDv_NA3SwsEWRRxbJqlYIc-kzdYVdAA_884_3839.png',
    albums: [
      '第07周/day31_vue01.pdf',
      '第07周/day32_vue02.pdf',
      '第07周/day33_vue03.pdf',
      '第08周/day39_vue-router.pdf',
      '第10周/day48_es604.pdf',
      '第10周/day49_vuex01.pdf',
      '第10周/day49_vuex02.pdf',
      '第11周/day01_vue.pdf',
      '第18周/day86_vuex03.pdf',
    ],
    timeSize: [
      {
        time: '2021-04-27',
        size: '460kb',
        info:
          'Vue是什么 使用Vue将helloworld渲染到页面上 指令 v-cloak v-text v-html v-pre v-once 双向数据绑定 mvvm v-on v-on事件函数中传入参数 事件修饰符 按键修饰符 自定义按键修饰符别名 v-bind 分支结构 循环结构 案例选项卡',
      },
      {
        time: '2021-04-27',
        size: '804kb',
        info:
          '表单基本操作 表单修饰符 自定义指令 计算属性computed 侦听器watch 过滤器 生命周期 find和findIndex filter forEach some和every map reduce 替换数组 动态数组响应式数据 图书列表案例 常用特性应用场景',
      },
      {
        time: '2021-04-27',
        size: '414kb',
        info: '组件 组件注册 Vue调试工具 Vue组件之间传值 组件插槽 购物车案例',
      },
      {
        time: '2021-06-29',
        size: '479kb',
        info:
          '路由的概念 前端路由的初体验 VueRouter简介 VueRouter的使用步骤 嵌套路由&动态路由的实现方式 命名路由以及编程式导航 实现后台管理案例',
      },
      {
        time: '2021-05-19',
        size: '679kb',
        info:
          'vue生命周期和各个阶段数据 vue组件传值 find和findIndex this的指向问题 call&apply&bind区别 闭包 原型链',
      },
      {
        time: '2021-05-21',
        size: '376kb',
        info:
          '父组件向子组件传值-基本使用 父组件向子组件传值-props命名规则 父组件向子组件传值-props属性值类型 子组件向父组件传值 子组件向父组件传值-携带参数 兄弟组件之间数据交互 Vuex概述 Vuex的基本使用 使用Vuex完成计数器案例 Vuex中的核心特性 vuex案例',
      },
      {
        time: '2021-05-21',
        size: '120kb',
        info: 'App.js store.js Add.vue Sub.vue',
      },
      {
        time: '2021-05-24',
        size: '380kb',
        info:
          '组件基本使用 组件注册注意事项-上 组件注册注意事项-下 局部组件用法 Vue调试工具测试 插槽基本用法 具名插槽用法 作用域插槽用法 购物车案例-组件化布局 购物车案例-完成标题和结算组件功能 购物车案例-完成列表组件删除商品功能 购物车案例-完成列表组件更新商品数量-上 购物车案例-完成列表组件更新商品数量-下',
      },
      {
        time: '2021-07-12',
        size: '420kb',
        info: 'Vuex概述 Vuex的基本使用 Vuex核心概念概述 基于Vuex的案例-Todos',
      },
    ],
  },
  {
    sortNo: 10,
    keywords: 'koa',
    title: 'KOA¹',
    subTitle: '相思木框架',
    instructions: '是基于Node.js平台的下一代web开发框架',
    category: '知识梳理',
    technology: '脚手架',
    reference: '熟练级',
    document: 'Typora',
    linkUrl: '',
    poster: '',
    albums: [
      '第09周/day43_koa201.pdf',
      '第09周/day43_koa202.pdf',
      '第10周/day46_websocket.pdf',
    ],
    timeSize: [
      {
        time: '2021-05-12',
        size: '680kb',
        info: 'KOA2的介绍 KOA2的快速上手 KOA2中间件的特点 后台项目的开发',
      },
      {
        time: '2021-05-12',
        size: '220kb',
        info: '创建koa_study目录',
      },
      {
        time: '2021-05-21',
        size: '170kb',
        info:
          'app.js web_socket_service.js websocket_demo.html socket_service.js',
      },
    ],
  },
  {
    sortNo: 11,
    keywords: 'github',
    title: 'GitHub¹',
    subTitle: '代码托管平台',
    instructions: '是一项基于云的服务，为软件开发和Git版本控制提供Internet托管',
    category: '知识梳理',
    technology: '服务器',
    reference: '熟练级',
    document: 'Typora',
    linkUrl: '',
    poster: 'lQLPD3yLU_ubT3nNDnPNA3SwAetoFjUwNqwIc-kzdQKAAA_884_3699.png',
    albums: ['第11周/day51_git.pdf'],
    timeSize: [
      {
        time: '2021-05-24',
        size: '1550kb',
        info:
          '版本管理 Git是什么 Git安装 Git基本工作流程 Git的使用 分支 暂时保存更改 注册 多人协作开发流程 创建仓库 拉取操作 解决冲突 跨团队协作 ssh免登陆 GIT忽略清单',
      },
    ],
  },
  {
    sortNo: 12,
    keywords: 'miniprogram',
    title: 'MiniProgram¹',
    subTitle: '微信小程序',
    instructions: '是一种不需要下载安装即可使用的应用',
    category: '知识梳理',
    technology: '脚手架',
    reference: '熟练级',
    document: 'PowerPoint',
    linkUrl: '',
    poster: 'lQLPM4hl9h2nb3nNEdrNBDiwxgIw86rUzsEIc-kzd4S4AA_1080_4570.png',
    albums: [
      '第13周/day65_miniprogram01.pdf',
      '第13周/day65_miniprogram02.pdf',
      '第14周/day67_miniprogram03.pdf',
      '第14周/day68_miniprogram04.pdf',
    ],
    timeSize: [
      {
        time: '2021-06-13',
        size: '4647kb',
        info:
          '小程序简介 第一个小程序 小程序代码的构成 小程序的宿主环境 协同工作和发布',
      },
      {
        time: '2021-06-13',
        size: '1898kb',
        info:
          'WXML模板语法 WXSS模板样式 全局配置 页面配置 网络数据请求 案例-本地生活',
      },
      {
        time: '2021-06-17',
        size: '1672kb',
        info: '页面导航 页面事件 扩展 生命周期 WXS脚本 案例-本地生活',
      },
      {
        time: '2021-06-17',
        size: '2232kb',
        info: '自定义组件 使用npm包 全局数据共享 分包 案例-自定义tabBar',
      },
    ],
  },
  {
    sortNo: 13,
    keywords: 'express',
    title: 'Express¹',
    subTitle: '特快车框架',
    instructions: '是基于Node.js平台，快速&开放&极简的Web开发框架',
    category: '知识梳理',
    technology: '脚手架',
    reference: '熟练级',
    document: 'PowerPoint',
    linkUrl: '',
    poster: '',
    albums: [
      '第14周/day69_express01.pdf',
      '第14周/day69_express02.pdf',
      '第14周/day70_mysql.pdf',
    ],
    timeSize: [
      {
        time: '2021-06-17',
        size: '1832kb',
        info: '初识Express Express路由 Express中间件 使用Express写接口',
      },
      {
        time: '2021-06-17',
        size: '161kb',
        info: 'express.js session.js jsonwebtoken.js mysql.js',
      },
      {
        time: '2021-06-21',
        size: '2962kb',
        info:
          '数据库的基本概念 安装并配置MySQL MySQL的基本使用 在项目中操作MySQL 前后端的身份认证',
      },
    ],
  },
  {
    sortNo: 14,
    keywords: 'ecmascript',
    title: 'ECMAScript¹',
    subTitle: 'ECMA脚本语言',
    instructions: '是一种由Ecma国际通过ECMA-262标准化的脚本程序设计语言',
    category: '知识梳理',
    technology: '前端语言',
    reference: '精通级',
    document: 'Word',
    linkUrl: '',
    poster: 'lQLPM4Gc05YiD3nNDDDNA3Wwc9BbJfJLp5EIc-kzcg7FAA_885_3120.png',
    albums: [
      '第06周/day02_prototype.pdf',
      '第10周/day50_es605.pdf',
      '第11周/day52_prototype.pdf',
      '第12周/day56_prototype.pdf',
      '第13周/开发规范.pdf',
    ],
    timeSize: [
      {
        time: '2021-03-29',
        size: '585kb',
        info: '基本概念复习 JavaScript面向对象编程',
      },
      {
        time: '2021-05-21',
        size: '254kb',
        info:
          'javascript中set与get方法详解 直接在对象内使用 使用Object.defineProperty',
      },
      {
        time: '2021-05-25',
        size: '339kb',
        info:
          '面向对象与面向过程 面向对象&&面向过程的比较 创建对象的方式 自定义构造函数创建对象的问题 解决构造函数创建对象的问题 原型 原型三角关系01 proto constructor属性 原型链 绘制内置对象的原型链 属性查找原则',
      },
      {
        time: '2021-06-04',
        size: '404b',
        info:
          '原型及原型链 原型的指向是否可以改变 原型最终指向了哪里 原型指向改变如何添加方法和访问 实例对象的属性和原型对象中的属性重名问题 一个很神奇的原型链 原型链继承 继承案例 借用构造函数 组合继承 拷贝继承 总结继承 逆推继承看原型 函数的角色 函数声明和函数表达式的区别 函数中的this指向的问题 函数的不同的调用方式 函数也是对象 数组的函数调用 递归 递归的案例',
      },
      {
        time: '2022-03-07',
        size: '901kb',
        info:
          '命名风格 常量定义 代码格式 OOP规约 集合处理 并发处理 控制语句 注释规约 异常处理 其它',
      },
    ],
  },
  {
    sortNo: 15,
    keywords: 'react',
    title: 'React¹',
    subTitle: '反应JS框架',
    instructions: '是用于构建用户界面的JavaScript库',
    category: '知识梳理',
    technology: '脚手架',
    reference: '精通级',
    document: 'PowerPoint',
    linkUrl: '',
    poster: 'lQLPM37FOxJQD3nNE6HNBDiwAWG0v6v1Hh0Ic-kzcvQRAA_1080_5025.png',
    albums: [
      '第16周/day76_react01.pdf',
      '第16周/day77_react02.pdf',
      '第16周/day78_react03.pdf',
      '第16周/day80_react04.pdf',
    ],
    timeSize: [
      {
        time: '2021-06-29',
        size: '236kb',
        info:
          'react快速入门 react使用到的api的详解 react的小练习 jsx初体验 jsx的详解解释 jsx语法-详解2 jsx的计时器案例 react核心-虚拟DOM react组件-函数组件 函数组件与props 函数组件-props是只读的 函数组件案例-计时器 函数组件的缺点 es6-extends继承 react中类组件 类组件与函数组件的区别 类组件-创建计时器 类组件-计时器',
      },
      {
        time: '2021-06-29',
        size: '238kb',
        info:
          '函数组件和类组件的基本使用 类组件的状态 类组件修改状态 组件传参 使用state修改定时器 函数组件&类组件 函数组件和类组件的最后总结区别 事件的注册 事件中的this处理 react事件 react事件-this的问题 事件中的this处理总结 react事件-传参的问题 点击事件传参 获取事件对象 条件渲染 评论案例 react条件渲染 react列表渲染 案例-评论列表 react表单 react表单-受控组件 react非受控组件 图书管理案例-列表',
      },
      {
        time: '2021-07-02',
        size: '1065kb',
        info:
          '组件通讯介绍 组件的props 组件通讯的三种方式 Context props深入 组件的生命周期 render-props和高阶组件',
      },
      {
        time: '2021-07-02',
        size: '378kb',
        info:
          'React路由介绍 路由的基本使用 路由的执行过程 编程式导航 默认路由 匹配模式 ',
      },
    ],
  },
  {
    sortNo: 16,
    keywords: 'html',
    title: 'HTML²',
    subTitle: '超文本标记语言',
    instructions: '是标准通用标记语言下的一个应用/规范/标准',
    category: '实操演练',
    technology: '前端语言',
    reference: '熟练级',
    document: 'Typora',
    linkUrl: '',
    poster: 'lQLPD3rNrPeqr3nNDyzNA3Swaicf84pzv-EIc-kzeLSeAA_884_3884.png',
    albums: ['第08周/day38_kbshop02.pdf'],
    timeSize: [
      {
        time: '2021-05-10',
        size: '1843kb',
        info:
          '目标 快吧商城项目规划 网站优化三大标签 网站ico图标 字体图标 项目结构 快吧商城首页制作 main模块',
      },
    ],
  },
  {
    sortNo: 17,
    keywords: 'echarts',
    title: 'ECharts²',
    subTitle: '企业级数据图表',
    instructions: '是一款基于JavaScript的数据可视化图表库',
    category: '实操演练',
    technology: '组件库',
    reference: '熟练级',
    document: 'Typora',
    linkUrl: '',
    poster: '',
    albums: ['第09周/day44_vuecli02.pdf'],
    timeSize: [
      {
        time: '2021-05-12',
        size: '3613kb',
        info: '前端项目的准备 单独图表组件的开发 WebSocket的引入 其他细节',
      },
    ],
  },
  {
    sortNo: 18,
    keywords: 'vue.js',
    title: 'Vue.js²',
    subTitle: '视图JS框架',
    instructions: '是一款用于构建用户界面的渐进式JavaScript框架',
    category: '实操演练',
    technology: '脚手架',
    reference: '精通级',
    document: 'Typora',
    linkUrl: '',
    poster: 'lQLPD2sr5iKnr3nNDv_NA3SwsEWRRxbJqlYIc-kzdYVdAA_884_3839.png',
    albums: [
      '第11周/day53_kbshop02.pdf',
      '第11周/day55_kbshop03.pdf',
      '第12周/day60_kbshop04.pdf',
      '第13周/day61_kbshop05.pdf',
      '第13周/day62_kbshop06.pdf',
      '第13周/day63_kbshop07.pdf',
      '第13周/day64_kbshop08.pdf',
    ],
    timeSize: [
      {
        time: '2021-05-26',
        size: '367kb',
        info:
          '电商业务概述 项目初始化 码云相关操作 配置后台项目 实现登录功能 登录成功之后的操作',
      },
      {
        time: '2021-05-29',
        size: '427kb',
        info:
          '后台首页基本 顶部 侧边栏布局 axios请求拦截器 请求侧边栏数据 制作伸缩 设置激活子菜单样式 添加子级路由 请求用户列表数据 数据展示 完成主体区域 绘制基本结构 分页 实现搜索功能 更新用户状态 添加用户',
      },
      {
        time: '2021-06-05',
        size: '374kb',
        info:
          '修改用户信息 删除用户 推送代码 权限列表 角色列表 分配角色 将代码推送到码云',
      },
      {
        time: '2021-06-07',
        size: '359kb',
        info: '商品分类 参数管理',
      },
      {
        time: '2021-06-10',
        size: '365kb',
        info: '参数管理 推送代码到码云 商品列表 添加商品',
      },
      {
        time: '2021-06-10',
        size: '367kb',
        info: '添加商品 订单列表 数据统计',
      },
      {
        time: '2021-06-10',
        size: '356kb',
        info:
          '项目优化 添加进度条 根据报错修改代码 执行build 生成打包报告 webpack 加载外部CDN 定制首页内容 路由懒加载 项目上线',
      },
    ],
  },
  {
    sortNo: 19,
    keywords: 'express',
    title: 'Express²',
    subTitle: '特快车框架',
    instructions: '是基于Node.js平台，快速&开放&极简的Web开发框架',
    category: '实操演练',
    technology: '脚手架',
    reference: '熟练级',
    document: 'Typora',
    linkUrl: '',
    poster: '',
    albums: ['第15周/day71_express03.pdf'],
    timeSize: [
      {
        time: '2021-06-23',
        size: '636kb',
        info: '初始化 登录注册 个人中心 文章分类管理 文章管理',
      },
    ],
  },
  {
    sortNo: 20,
    keywords: 'uni-app',
    title: 'uni-app²',
    subTitle: '统一APP框架',
    instructions: '是由DCloud团队开发的跨平台前端框架',
    category: '实操演练',
    technology: '脚手架',
    reference: '精通级',
    document: 'Typora',
    linkUrl: '',
    poster: 'lQDPJyKMrxILbwnNEWbNAu6wvYBhBI_vNTMIc_s7p3YrAA_750_4454.jpg',
    albums: [
      '第15周/day72_uni-app02.pdf',
      '第15周/day73_uni-app03.pdf',
      '第15周/day74_uni-app04.pdf',
      '第15周/day75_uni-app05.pdf',
      '第15周/day75_uni-app06.pdf',
    ],
    timeSize: [
      {
        time: '2021-06-26',
        size: '1538kb',
        info: '起步 tabBar 首页',
      },
      {
        time: '2021-06-26',
        size: '617kb',
        info: '分类 搜索',
      },
      {
        time: '2021-06-26',
        size: '928kb',
        info: '商品列表 商品详情 加入购物车',
      },
      {
        time: '2021-06-26',
        size: '667kb',
        info: '购物车页面',
      },
      {
        time: '2021-08-31',
        size: '2033kb',
        info: '购物车页面 登录与支付 发布小程序',
      },
    ],
  },
  {
    sortNo: 21,
    keywords: 'react',
    title: 'React²',
    subTitle: '反应JS框架',
    instructions: '是用于构建用户界面的JavaScript库',
    category: '实操演练',
    technology: '脚手架',
    reference: '精通级',
    document: 'Typora',
    linkUrl: '',
    poster: 'lQLPM37FOxJQD3nNE6HNBDiwAWG0v6v1Hh0Ic-kzcvQRAA_1080_5025.png',
    albums: [
      '第17周/day81_kbrent01.pdf',
      '第17周/day82_kbrent02.pdf',
      '第18周/day88_kbrent03.pdf',
      '第18周/day88_kbrent04.pdf',
      '第18周/day88_kbrent05.pdf',
      '第18周/day88_kbrent06.pdf',
      '第18周/day88_kbrent07.pdf',
      '第18周/day88_kbrent08.pdf',
      '第18周/day88_kbrent09.pdf',
      '第18周/day88_kbrent10.pdf',
      '第18周/day88_kbrent11.pdf',
    ],
    timeSize: [
      {
        time: '2021-07-05',
        size: '525kb',
        info: '项目介绍 技术栈 项目准备 项目整体布局 首页实现',
      },
      {
        time: '2021-07-06',
        size: '515kb',
        info: '首页模块 导航菜单 租房小组 最新资讯 顶部导航功能 定位相关',
      },
      {
        time: '2021-07-18',
        size: '412kb',
        info: '城市选择模块',
      },
      {
        time: '2021-07-18',
        size: '344kb',
        info: '渲染城市列表 地图找房模块 组件之间样式覆盖问题',
      },
      {
        time: '2021-07-18',
        size: '583kb',
        info: '地图找房模块',
      },
      {
        time: '2021-07-18',
        size: '655kb',
        info: 'axios优化&环境变量 列表找房功能',
      },
      {
        time: '2021-07-18',
        size: '335kb',
        info: '条件筛选 完善FilterTitle FilterMore组件 获取房屋列表数据',
      },
      {
        time: '2021-07-18',
        size: '342kb',
        info: '房屋列表 吸顶功能 优化 react-spring动画库',
      },
      {
        time: '2021-07-18',
        size: '457kb',
        info: '房屋详情模块 登录模块 formik',
      },
      {
        time: '2021-07-18',
        size: '760kb',
        info: '房源发布模块 项目打包',
      },
      {
        time: '2021-07-18',
        size: '349kb',
        info: '我的页面 登录访问控制 我的收藏模块',
      },
    ],
  },
  {
    sortNo: 22,
    keywords: 'html',
    title: 'HTML³',
    subTitle: '超文本标记语言',
    instructions: '是标准通用标记语言下的一个应用/规范/标准',
    category: '面试问答',
    technology: '前端语言',
    reference: '熟练级',
    document: 'Word',
    linkUrl: '',
    poster: 'lQLPD3rNrPeqr3nNDyzNA3Swaicf84pzv-EIc-kzeLSeAA_884_3884.png',
    albums: [
      '第13周/web面试宝典.pdf',
      '第13周/web前端面试100题.pdf',
      '第13周/web前端面试题-笔试部分.pdf',
    ],
    timeSize: [
      {
        time: '2021-06-11',
        size: '1883kb',
        info:
          'HTML和CSS JS基础 HTML5CSS3 移动web开发 Ajax JS高级 流行框架 移动APP开发 NodeJs 前端概括性问题',
      },
      {
        time: '2021-06-11',
        size: '719kb',
        info:
          '一些开放性题目 XML和JSON的区别 XSS与CSRF区别 Doctype作用 严格模式与混杂模式区分和意义 Doctype文档类型 HTML与XHTML区别',
      },
      {
        time: '2021-06-11',
        size: '109kb',
        info:
          '两个div的样式 网页的顶部导航 输出今天的日期 提交按钮的处理事件 复选框全选或取消全选&被选中个数 数组信息相同分组&升序排序',
      },
    ],
  },
  {
    sortNo: 23,
    keywords: 'css',
    title: 'CSS³',
    subTitle: '叠层样式表',
    instructions: '是一种用来表现HTML或XML等文件样式的计算机语言',
    category: '面试问答',
    technology: '前端语言',
    reference: '精通级',
    document: 'Word',
    linkUrl: '',
    poster: 'lQLPD35kQ-rjz3nNEpvNBDiw6tNmxW-Nd4UIc-kzf-uuAA_1080_4763.png',
    albums: ['第17周/day85_faq02.pdf'],
    timeSize: [
      {
        time: '2021-07-12',
        size: '251kb',
        info:
          '浮动&清除浮动 浏览器常见兼容性问题 BFC 网页布局种类&区别 四种定位的区别 网页存储区别 html5新特性 css3新特性 ajax过程 解决跨域问题 创建/调用函数this的区别 new操作符 SPA 事件委托 事件委派 闭包 阻止事件冒泡 阻止默认事件 深浅复制 javascript继承方法 JavaScript设计模式 MVVM Vue的双向数据绑定 父子组件传值 vuex基本的对象&属性 v-show和v-if指令的异同点 生命周期 首次页面加载触发钩子 使用key Sass&LESS',
      },
    ],
  },
  {
    sortNo: 24,
    keywords: 'miniprogram',
    title: 'MiniProgram³',
    subTitle: '微信小程序',
    instructions: '是一种不需要下载安装即可使用的应用',
    category: '面试问答',
    technology: '脚手架',
    reference: '熟练级',
    document: 'Typora',
    linkUrl: '',
    poster: 'lQLPM4hl9h2nb3nNEdrNBDiwxgIw86rUzsEIc-kzd4S4AA_1080_4570.png',
    albums: ['第18周/day90_faq03.pdf'],
    timeSize: [
      {
        time: '2021-07-18',
        size: '225kb',
        info:
          '微信的小程序的主要文件 小程序内的页面跳转 小程序和Vue写法的区别 小程序的双向绑定和vue区别 小程序的优缺点 提高小程序的应用速度的方法 微信小程序与H5的区别 前端性能优化手段 单多页面应用的区别及优缺点 小程序与原生App 微信小程序主要目录和文件的作用 小程序的生命周期函数 wxml与标准的html的异同 WXSS和CSS的异同 封装微信小程序的数据请求 简述微信小程序原理 原生开发小程序&wepy&uni-app&mpvue的对比 小程序的发布流程 小程序授权登录流程 小程序支付 bindtap和catchtap的区别 下拉刷新 小程序的路由方式 小程序页面间传递数据的方法',
      },
    ],
  },
  {
    sortNo: 25,
    keywords: 'html',
    title: 'HTML⁴',
    subTitle: '超文本标记语言',
    instructions: '是标准通用标记语言下的一个应用/规范/标准',
    category: '作业答辩',
    technology: '前端语言',
    reference: '熟练级',
    document: 'PowerPoint',
    linkUrl: '',
    poster: 'lQLPD3rNrPeqr3nNDyzNA3Swaicf84pzv-EIc-kzeLSeAA_884_3884.png',
    albums: ['第13周/作业答辩jdreply.pdf'],
    timeSize: [
      {
        time: '2021-05-06',
        size: '3078kb',
        info:
          '网站目录与跳转 网页结构与排版 网页样式与要素 疑难杂症与解决 结束语',
      },
    ],
  },
  {
    sortNo: 26,
    keywords: 'vue.js',
    title: 'Vue.js⁴',
    subTitle: '视图JS框架',
    instructions: '是一款用于构建用户界面的渐进式JavaScript框架',
    category: '作业答辩',
    technology: '脚手架',
    reference: '精通级',
    document: 'PowerPoint',
    linkUrl: '',
    poster: 'lQLPD2sr5iKnr3nNDv_NA3SwsEWRRxbJqlYIc-kzdYVdAA_884_3839.png',
    albums: [''],
    timeSize: [
      {
        time: '',
        size: '',
        info: '',
      },
    ],
  },
];
// 宣传广告
export const adverts: any = [
  {
    sortNo: 1,
    title: '业务流程表述',
    instructions: '业务流程',
  },
  {
    sortNo: 2,
    title: '技能特长词云图',
    instructions: '技能特长',
  },
  {
    sortNo: 3,
    title: '编程工具气泡图',
    instructions: '编程工具',
  },
  {
    sortNo: 4,
    title: '组件UI矩形树图',
    instructions: '组件UI',
  },
];
// 筛选条件1
export const filter1: any = [
  {
    label: '专题分类',
    field: 'category',
    value: ['全部', '居家生活', '时尚购物', '新闻资讯', '效率办公'],
  },
  {
    label: '语言框架',
    field: 'framework',
    value: ['全部', 'Vue.js', 'React', 'Laravel', 'H5web'],
  },
  {
    label: '布局排版',
    field: 'component',
    value: [
      '全部',
      'Bootstrap',
      'Element',
      'uni-ui',
      'Antd Mobile',
      'Vant Weapp',
      'H5标签',
    ],
  },
  {
    label: '系统平台',
    field: 'platform',
    value: [
      '全部',
      '移动网站',
      'PC网站',
      '安卓',
      '鸿蒙',
      'IOS',
      '小程序',
      '快应用',
    ],
  },
  {
    label: '规则排序',
    field: 'ruleSort',
    value: ['综合', '更新时间', '占用存储'],
  },
  {
    label: '筛选结果',
    field: '',
    value: [],
  },
];
// 筛选条件2
export const filter2: any = [
  {
    label: '专题分类',
    field: 'category',
    value: ['全部', '知识梳理', '实操演练', '面试问答', '作业答辩'],
  },
  {
    label: '编程技术',
    field: 'technology',
    value: [
      '全部',
      '前端语言',
      '后端语言',
      '脚手架',
      '组件库',
      '服务器',
      '数据库',
      '运维测试',
    ],
  },
  {
    label: '行业基准',
    field: 'reference',
    value: ['全部', '入门级', '熟练级', '精通级'],
  },
  {
    label: '资料类型',
    field: 'document',
    value: ['全部', 'Typora', 'Word', 'Excel', 'PowerPoint', '文本'],
  },
  {
    label: '规则排序',
    field: 'ruleSort',
    value: ['综合', '更新时间', '占用存储'],
  },
  {
    label: '筛选结果',
    field: '',
    value: [],
  },
];
// 教育背景&工作经验
export const career: any = [
  {
    id: '6828',
    title: '广东机电职业技术学院 计算机与设计学院 软件1808班',
    node: [
      {
        nodeTitle: '20180908-20190110',
        nodeContent: 'JAVA程序设计 计算机应用基础 网页设计基础 职业规划',
      },
      {
        nodeTitle: '20190216-20190703',
        nodeContent:
          'JavaSE编程 PHP和MySQLWeb应用开发 SQL与移动数据库 移动应用开发',
      },
      {
        nodeTitle: '20190906-20200115',
        nodeContent:
          'PHP和MySQLWeb高级编程 python程序设计 平面设计基础 网页脚本技术 学期项目A(swift程序设计) 移动商务网站开发 软件创新创业课程',
      },
      {
        nodeTitle: '20200228-20200709',
        nodeContent:
          '就业指导 人工智能基础 软件综合测试与代码安全 微信公众平台开发 学期项目B(ios应用开发) 手机游戏开发 游戏开发项目开发综合',
      },
      {
        nodeTitle: '20200906-20210115',
        nodeContent:
          '应用软件职业技能训练 应用软件综合项目实践 应用运维综合项目实践',
      },
    ],
  },
  {
    id: '25475',
    title: '广州市中软卓越教育科技有限公司 开发部 软工18web相思湖',
    node: [
      {
        nodeTitle: '20210315-20210715',
        nodeContent:
          'Web前端开发培训包含理论知识和项目实战 移动网站 PC网站 小程序',
      },
    ],
  },
  {
    id: '25476',
    title: '创瀛科技（广州）有限公司 人事部 程序员',
    node: [
      {
        nodeTitle: '20210813-20210930',
        nodeContent:
          '小毛孩网络推销平台 买手客户端 商家后台 推广员后台 技术员后台管理系统',
      },
    ],
  },
  {
    id: '25488',
    title: '北京易诚互动网络技术股份有限公司 交付2分区 初级前端工程师',
    node: [
      {
        nodeTitle: '20211021-20220501',
        nodeContent:
          '个人手机银行(查询-我的账户,账户总览,明细查询,我的-注册/登录,遇到问题,助手-历史明细打印) 基座-新互金内部管理平台(千人千面-模板配置)',
      },
      {
        nodeTitle: '20220501-20221101',
        nodeContent:
          '个人手机银行(扫码付款,安全中心-支付管理,助手-网点预约,预填单,数字人民币) 个人网上银行外链(开户预填单)',
      },
      {
        nodeTitle: '20221101-20230201',
        nodeContent:
          '个人手机银行(贷款-法律文本签订) 个人网上银行(贷款服务-贷款管理,贷款申请,其他)',
      },
      {
        nodeTitle: '20230201-20230801',
        nodeContent:
          '个人手机银行(消息中心,信用卡-产品指南,安全中心-顺支付支付管理,我的-我的权益,助手-客户满意度调查) 个人手机银行外链(事件活动,任务活动,老带新裂变营销)',
      },
      {
        nodeTitle: '20230801-20240208',
        nodeContent:
          '基座-新互金内部管理平台(广告管理-页签气泡管理,广告投放策略,公共业务管理-线上功能开关管理,消息管理-营销公告管理) 个人手机银行外链(短链接转长链接,抽奖营销活动)',
      },
      {
        nodeTitle: '20240208-20240613',
        nodeContent:
          '基座-新互金内部管理平台(产品管理-可售产品,千人千面-素材管理,模板配置) 个人手机银行外链(H5模板配置,知识专区,问卷调查,渠道引流活动,分享-微信好友,复制口令)',
      },
      {
        nodeTitle: '20240613-20240926',
        nodeContent:
          '基座-新互金内部管理平台(产品管理-产品发布管理,权益管理-库存管理,营销管理-事件管理) 基座-普通商户管理平台(报表管理-商户工商登记信息比对结果查询)',
      },
      {
        nodeTitle: '20240926-20250320',
        nodeContent:
          '个人手机银行(贷款-贷款产品,我的贷款,我要用款) 网联/银联清算收银台(顺商付信用卡分期 顺支付信用卡分期)',
      },
      {
        nodeTitle: '20250320-20250822',
        nodeContent:
          '个人手机银行外链(产品详情,持仓详情,营销任务-活动列表,金融专区-产品超市) 网联/银联清算收银台(顺商付收款码,扣费签约) 平板顺银智管(商户进件-主界面)',
      },
      {
        nodeTitle: '20250822-20260101',
        nodeContent: '基座-新互金内部管理平台(支付管理-支付交易明细报表)',
      },
    ],
  },
];
// 荣誉证书
export const diploma: any = [
  {
    time: '2019-09-17',
    title: '信息技术水平考试技术水平证书(Android)',
    interestPayable:
      'lQDPJxv6Hn28tsnNBP_NA4mw0gi_hHcKmd0IllcaRZ4OAA_905_1279.jpg',
  },
  {
    time: '2019-12-21',
    title: 'Web前端开发职业技能等级证书(中级)',
    interestPayable:
      'lQDPKIUL4n2Cl8nNBP_NA4mwJhKeDIb0Tf8Illcbq6NIAA_905_1279.jpg',
  },
  {
    time: '2021-06-30',
    title: '广东机电职业技术学院毕业证书',
    interestPayable:
      'lQDPKGMulM0gqUnNA4XNBP-woa6ETuskdyEIlqYvg1f2AQ_1279_901.jpg',
  },
  {
    time: '2021-07-15',
    title: '中软卓越Web项目实训结业证书',
    interestPayable:
      'lQDPKGUQnRDRqknNA4nNBP-wBxlsm51qd1sIlqYwmxngAA_1279_905.jpg',
  },
  {
    time: '2021-12-21',
    title: '钉钉阿里巴巴认证低代码开发师(初级)',
    interestPayable:
      'lQDPKGM_3JnnS8nNAwLNBEKwn4sPtA0wd-IIlvDXtThxAA_1090_770.jpg',
  },
  {
    time: '2021-12-29',
    title: '中商学数字化会计师资格证书(初级)',
    interestPayable:
      'lQDPJwdxPVMZhrnNBU3NA8CwYBVXUmeqf6MIlrNpvd3tAA_960_1357.jpg',
  },
  {
    time: '2024-01-09',
    title: '华为开发者学堂鸿蒙OS应用高级认证',
    interestPayable:
      'lQDPJxWwUDqcB7nNBtrNBNiwWB9ZMtrc804IlrNq3ittAA_1240_1754.jpg',
  },
  {
    time: '2024-09-15',
    title: '华为开发者学堂鲸鸿动能广告初级认证',
    interestPayable:
      'lQDPJwZWYuF22UnNBNjNBtqwHI4nzM4jCU4IlvDZKl4mAA_1754_1240.jpg',
  },
  {
    time: '2024-09-15',
    title: '华为开发者学堂用户增长服务初级认证',
    interestPayable:
      'lQDPKdHjttei2knNBNjNBtqwdN9_mluQAl0IlvDZ30rfAA_1754_1240.jpg',
  },
  {
    time: '2024-09-16',
    title: '腾讯云开发者认证微服务平台TSF',
    interestPayable:
      'lQDPJwL_dh-ck1nNByjNCniwRrYmcThTkCwIlq6EmPfhAA_2680_1832.jpg',
  },
  {
    time: '2024-09-18',
    title: '阿里云开发者学堂训练营培训证书',
    interestPayable:
      'lQDPJwuYcEenG0nNAvrNBDiwkDS8xcMVyEoIlvDbGdKpAA_1080_762.jpg',
  },
  {
    time: '2025-07-16',
    title: '银行工作优秀外包人员奖荣誉证书',
    interestPayable:
      'lQDPKdU7jHXYN8nNA4fNBP-wvhFDRQEwIPMIlqYxsf36AA_1279_903.jpg',
  },
];
