export interface ChecklistItem {
  id: string
  name: string
  /** 使用者自訂的項目 */
  custom?: boolean
}

export interface Category {
  id: string
  title: string
  emoji: string
  /** 顏色主題，用於漸層與強調色 */
  gradient: string
  items: ChecklistItem[]
}

/** 隨機 id，用在使用者新增的項目 */
export const uid = () =>
  'u_' + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4)

/** 預設項目使用穩定 id：`<category>-<index>`，避免 localStorage 對不上 */
const build = (
  categoryId: string,
  names: string[]
): ChecklistItem[] =>
  names.map((name, i) => ({ id: `${categoryId}-${i}`, name }))

export const DEFAULT_CATEGORIES: Category[] = [
  {
    id: 'toiletry',
    title: '盥洗用具',
    emoji: '🧴',
    gradient: 'from-pink-400 to-rose-400',
    items: build('toiletry', [
      '牙刷',
      '牙膏',
      '漱口杯',
      '洗面乳',
      '洗髮精',
      '潤髮乳',
      '沐浴乳 / 香皂',
      '刮鬍刀',
      '梳子',
      '棉花棒 / 化妝棉',
      '護膚保養品',
      '防曬乳',
      '衛生棉 / 護墊',
      '指甲剪',
    ]),
  },
  {
    id: 'towel',
    title: '毛巾寢具',
    emoji: '🛁',
    gradient: 'from-sky-400 to-cyan-400',
    items: build('towel', [
      '浴巾',
      '毛巾',
      '洗臉巾',
      '枕頭',
      '枕頭套',
      '棉被 / 涼被',
      '床單',
      '睡衣',
      '眼罩',
      '耳塞',
    ]),
  },
  {
    id: 'clothes',
    title: '衣物穿搭',
    emoji: '👕',
    gradient: 'from-violet-400 to-fuchsia-400',
    items: build('clothes', [
      '上衣 (短袖 / 長袖)',
      '褲子 / 裙子',
      '外套 / 大衣',
      '內衣褲',
      '襪子',
      '運動服',
      '正式服裝',
      '拖鞋',
      '球鞋 / 皮鞋',
      '雨傘 / 雨衣',
      '帽子',
      '衣架',
      '收納袋 / 壓縮袋',
    ]),
  },
  {
    id: 'electronics',
    title: '3C 電子',
    emoji: '💻',
    gradient: 'from-indigo-400 to-blue-500',
    items: build('electronics', [
      '筆記型電腦 + 充電器',
      '手機充電器',
      '行動電源',
      '傳輸線 (USB-C / Lightning)',
      '延長線 / 電源轉接頭',
      '耳機',
      '藍牙音響',
      '滑鼠 / 鍵盤',
      '記憶卡 / 隨身碟',
      'Wi-Fi 分享器 (若自備網路)',
    ]),
  },
  {
    id: 'kitchen',
    title: '廚房餐具',
    emoji: '🍽️',
    gradient: 'from-amber-400 to-orange-400',
    items: build('kitchen', [
      '碗',
      '盤子',
      '筷子 / 湯匙 / 叉子',
      '馬克杯 / 水杯',
      '保溫瓶',
      '電鍋 / 快煮壺',
      '調味料',
      '洗碗精',
      '菜瓜布 / 抹布',
      '保鮮盒',
      '垃圾袋',
    ]),
  },
  {
    id: 'cleaning',
    title: '打掃清潔',
    emoji: '🧹',
    gradient: 'from-lime-400 to-emerald-400',
    items: build('cleaning', [
      '掃把 / 畚箕',
      '拖把',
      '除塵紙',
      '清潔劑 (浴廁 / 廚房)',
      '酒精 / 消毒液',
      '衛生紙 / 抽取衛生紙',
      '洗衣精 / 洗衣袋',
      '除濕盒',
      '除臭劑',
      '殺蟲劑',
    ]),
  },
  {
    id: 'documents',
    title: '重要文件',
    emoji: '📄',
    gradient: 'from-yellow-400 to-amber-500',
    items: build('documents', [
      '身分證 / 健保卡',
      '駕照 / 護照',
      '印章',
      '銀行存摺 / 提款卡',
      '租屋合約影本',
      '房東聯絡資訊',
      '緊急聯絡人資料',
      '學生證 / 工作證',
    ]),
  },
  {
    id: 'medical',
    title: '醫療保健',
    emoji: '💊',
    gradient: 'from-rose-400 to-red-400',
    items: build('medical', [
      '常備藥 (感冒 / 腸胃 / 止痛)',
      'OK 繃 / 醫療膠帶',
      '優碘 / 生理食鹽水',
      '體溫計',
      '維他命 / 保健食品',
      '口罩',
      '護膝 / 護腕',
    ]),
  },
  {
    id: 'tools',
    title: '生活小工具',
    emoji: '🧰',
    gradient: 'from-teal-400 to-cyan-500',
    items: build('tools', [
      '剪刀',
      '美工刀',
      '膠帶 / 雙面膠',
      '小螺絲起子',
      '手電筒 / 頭燈',
      '打火機 / 火柴',
      '針線包',
      '掛鉤 / 無痕貼',
      '延長插座',
    ]),
  },
  {
    id: 'others',
    title: '其他隨身',
    emoji: '🎒',
    gradient: 'from-purple-400 to-pink-400',
    items: build('others', [
      '錢包 + 現金 + 悠遊卡',
      '鑰匙 (新家 / 機車 / 汽車)',
      '眼鏡 / 隱形眼鏡 + 藥水',
      '小背包 / 環保袋',
      '書籍 / Kindle',
      '相框 / 裝飾品',
      '植栽',
      '心愛的娃娃 🧸',
    ]),
  },
]
