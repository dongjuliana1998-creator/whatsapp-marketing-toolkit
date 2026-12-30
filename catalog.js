const catalog = [
  {
    "page": [
      "whatsapp-contact-list-cleaner",
      "clean",
      "TXT",
      [
        [
          "WhatsApp contact list cleaner for Excel",
          "Paste a phone column to remove duplicates and flag rows that need review.",
          "Copy one column as text without the header.",
          "Include the country code on every row.",
          "Save the unique digits and import as text.",
          "Which numbers are merged?",
          "Spaces, brackets, periods, hyphens and an initial + or 00 are removed before matching 7–15 digits.",
          "Does this verify a WhatsApp account?",
          "No. Review national prefixes and consent separately. Digits lost to spreadsheet rounding cannot be recovered."
        ],
        [
          "WhatsApp Excel 客户名单清洗器",
          "从 Excel 复制一列手机号码，统一国际格式、去重并定位需要复核的行。",
          "将号码列设为文本，复制时跳过表头。",
          "每行都要带国家码。",
          "下载去重结果，再以文本列导入。",
          "哪些号码会合并？",
          "去掉空格、括号、点、连字符和开头的 + 或 00，再按 7–15 位数字去重。",
          "能验证 WhatsApp 账号吗？",
          "不能。国内拨号前缀、客户授权需另行核对，表格舍入丢失的数字无法恢复。"
        ],
        [
          "WhatsApp Excel 客戶名單清洗器",
          "從 Excel 複製一列手機號碼，統一國際格式、去重並定位需要複核的行。",
          "將號碼列設為文字，複製時跳過表頭。",
          "每行都要帶國家碼。",
          "下載去重結果，再以文字列匯入。",
          "哪些號碼會合並？",
          "去掉空格、括號、點、連字元和開頭的 + 或 00，再按 7–15 位數字去重。",
          "能驗證 WhatsApp 賬號嗎？",
          "不能。國內撥號字首、客戶授權需另行核對，表格舍入丟失的數字無法恢復。"
        ]
      ]
    ],
    "short": [
      "Contact cleaner",
      "名单清洗",
      "名單清洗"
    ],
    "pair": [
      7,
      10
    ],
    "link": "features/customer-relationship-management",
    "label": [
      "Contact management",
      "客户管理",
      "客戶管理"
    ],
    "fields": {
      "list": [
        "area",
        [
          "Phone column · one per line",
          "号码列 · 每行一个",
          "號碼列 · 每行一個"
        ],
        "+1 202 555 0147\n0012025550147\n+44 7700 900123\nN/A"
      ]
    }
  },
  {
    "page": [
      "whatsapp-bsp-pricing-calculator",
      "bsp",
      "TXT",
      [
        [
          "WhatsApp BSP quote comparison calculator",
          "Compare two monthly bills and see when a lower unit price offsets a higher fixed fee.",
          "Use one currency, market and message category.",
          "Include seats and subscriptions in fixed fees.",
          "Use all-in unit rates including provider markup.",
          "How do I compare quotes?",
          "Monthly cost = fixed fee + billable messages × unit price. At 10,000 messages, 50 + 0.04 each totals 450.",
          "What about tiers?",
          "Run one volume scenario at a time with its blended rate. The crossover assumes constant rates."
        ],
        [
          "WhatsApp BSP 报价对比计算器",
          "比较两家服务商的月账单，算出低单价从多少条计费消息开始抵消月费差。",
          "统一币种、市场和消息类别。",
          "固定费用计入坐席费和订阅费。",
          "单价包含基础消息费及服务商加价。",
          "怎样比较两份报价？",
          "月成本 = 固定费 + 计费条数 × 单价。固定费 50、单价 0.04，发一万条计费消息合计 450。",
          "阶梯价怎么算？",
          "每个发送量使用对应的加权单价分别试算。临界点只适用于单价固定的区间。"
        ],
        [
          "WhatsApp BSP 報價對比計算器",
          "比較兩家服務商的月賬單，算出低單價從多少條計費訊息開始抵消月費差。",
          "統一幣種、市場和訊息類別。",
          "固定費用計入坐席費和訂閱費。",
          "單價包含基礎訊息費及服務商加價。",
          "怎樣比較兩份報價？",
          "月成本 = 固定費 + 計費條數 × 單價。固定費 50、單價 0.04，發一萬條計費訊息合計 450。",
          "階梯價怎麼算？",
          "每個傳送量使用對應的加權單價分別試算。臨界點只適用於單價固定的區間。"
        ]
      ]
    ],
    "short": [
      "BSP costs",
      "BSP 比价",
      "BSP 比價"
    ],
    "pair": [
      8,
      12
    ],
    "link": "pricing",
    "label": [
      "Plan pricing",
      "套餐价格",
      "套餐價格"
    ],
    "fields": {
      "volume": [
        "int",
        [
          "Billable messages per month",
          "每月计费条数",
          "每月計費條數"
        ],
        "10000"
      ],
      "fixedA": [
        "num",
        [
          "A · fixed fee",
          "A · 月固定费",
          "A · 月固定費"
        ],
        "50"
      ],
      "rateA": [
        "num",
        [
          "A · unit price",
          "A · 每条单价",
          "A · 每條單價"
        ],
        "0.04"
      ],
      "fixedB": [
        "num",
        [
          "B · fixed fee",
          "B · 月固定费",
          "B · 月固定費"
        ],
        "0"
      ],
      "rateB": [
        "num",
        [
          "B · unit price",
          "B · 每条单价",
          "B · 每條單價"
        ],
        "0.05"
      ]
    }
  },
  {
    "page": [
      "click-to-whatsapp-roi-calculator",
      "roi",
      "TXT",
      [
        [
          "Click-to-WhatsApp ad ROI calculator",
          "Measure cost per conversation, purchase conversion, ROAS and return after variable costs.",
          "Match spend and revenue to one attribution period.",
          "Count purchasing conversations once.",
          "Enter margin before marketing costs.",
          "Why can ROAS be positive while ROI is negative?",
          "ROAS divides revenue by ad spend. ROI divides gross profit less campaign cost by campaign cost.",
          "What belongs in other costs?",
          "Include incremental messaging and campaign costs once. Exclude anything already in gross margin."
        ],
        [
          "Click-to-WhatsApp 广告 ROI 计算器",
          "按发起会话、成交和毛利计算单次对话成本、成交率、ROAS 与营销 ROI。",
          "统一广告支出和收入的归因周期。",
          "同一会话多次购买只计一次成交会话。",
          "填入扣除营销费用前的毛利率。",
          "为什么 ROAS 有数值，ROI 却为负？",
          "ROAS = 收入 ÷ 广告费。ROI =（毛利额 − 营销总成本）÷ 营销总成本。",
          "其他费用填什么？",
          "计入增量消息费和活动执行费，避免重复扣除毛利中已含的成本。"
        ],
        [
          "Click-to-WhatsApp 廣告 ROI 計算器",
          "按發起會話、成交和毛利計算單次對話成本、成交率、ROAS 與營銷 ROI。",
          "統一廣告支出和收入的歸因週期。",
          "同一會話多次購買只計一次成交會話。",
          "填入扣除營銷費用前的毛利率。",
          "為什麼 ROAS 有數值，ROI 卻為負？",
          "ROAS = 收入 ÷ 廣告費。ROI =（毛利額 − 營銷總成本）÷ 營銷總成本。",
          "其他費用填什麼？",
          "計入增量訊息費和活動執行費，避免重複扣除毛利中已含的成本。"
        ]
      ]
    ],
    "short": [
      "Ad ROI",
      "广告 ROI",
      "廣告 ROI"
    ],
    "pair": [
      7,
      15
    ],
    "link": "features/data-analysis",
    "label": [
      "Conversation analytics",
      "会话数据分析",
      "會話資料分析"
    ],
    "fields": {
      "ads": [
        "pos",
        [
          "Ad spend",
          "广告费",
          "廣告費"
        ],
        "1000"
      ],
      "extra": [
        "num",
        [
          "Other campaign costs",
          "其他营销费用",
          "其他營銷費用"
        ],
        "100"
      ],
      "chats": [
        "int",
        [
          "New conversations",
          "新增会话数",
          "新增會話數"
        ],
        "400"
      ],
      "won": [
        "count",
        [
          "Purchasing conversations",
          "成交会话数",
          "成交會話數"
        ],
        "20"
      ],
      "sales": [
        "num",
        [
          "Attributed revenue",
          "归因收入",
          "歸因收入"
        ],
        "4000"
      ],
      "margin": [
        "pct",
        [
          "Gross margin %",
          "毛利率 %",
          "毛利率 %"
        ],
        "40"
      ]
    }
  },
  {
    "page": [
      "whatsapp-24-hour-window",
      "window",
      "TXT",
      [
        [
          "WhatsApp 24-hour service window countdown",
          "Estimate the deadline for a free-form reply from the last incoming customer message.",
          "Check the device time zone.",
          "Enter the last customer message in device time.",
          "Update the time when a new message arrives.",
          "Does an agent reply restart the timer?",
          "No. Count 24 elapsed hours from the last customer message. After expiry, check approved template requirements.",
          "Is the countdown synced?",
          "No. Check the actual platform status and device clock, especially around daylight saving transitions."
        ],
        [
          "WhatsApp 24 小时客服窗口倒计时",
          "按客户最近一条入站消息推算自由回复截止时间，显示本机时间和 UTC。",
          "确认设备时区。",
          "按本机时间输入客户最后一次发消息的时间。",
          "收到新消息后手动更新时间。",
          "客服回复会刷新窗口吗？",
          "不会。从客户最后一条消息起算 24 小时，过期后请核对获批模板的使用要求。",
          "倒计时会同步账号吗？",
          "不会。请核对平台实际状态和设备时钟，尤其注意夏令时切换时的重复时间。"
        ],
        [
          "WhatsApp 24 小時客服視窗倒數計時",
          "按客戶最近一條入站訊息推算自由回覆截止時間，顯示本機時間和 UTC。",
          "確認裝置時區。",
          "按本機時間輸入客戶最後一次發訊息的時間。",
          "收到新訊息後手動更新時間。",
          "客服回覆會重新整理視窗嗎？",
          "不會。從客戶最後一條訊息起算 24 小時，過期後請核對獲批模板的使用要求。",
          "倒計時會同步賬號嗎？",
          "不會。請核對平臺實際狀態和裝置時鐘，尤其注意夏令時切換時的重複時間。"
        ]
      ]
    ],
    "short": [
      "24h window",
      "24 小时窗口",
      "24 小時視窗"
    ],
    "pair": [
      2,
      4
    ],
    "link": "integrations/whatsApp-business-api",
    "label": [
      "WhatsApp Business API",
      "WhatsApp API 接入",
      "WhatsApp API 接入"
    ],
    "fields": {
      "last": [
        "datetime-local",
        [
          "Last inbound · device time",
          "客户最后消息 · 设备时间",
          "客戶最後訊息 · 裝置時間"
        ],
        "now"
      ]
    }
  },
  {
    "page": [
      "whatsapp-send-time-planner",
      "send",
      "TXT",
      [
        [
          "WhatsApp international send time planner",
          "Convert a recipient’s preferred local hours into a dated sending schedule in your time zone.",
          "Choose the date in the recipient market.",
          "Set local start and end hours.",
          "Check the team date before scheduling.",
          "Is this the best time to send?",
          "The tool converts your preferred window. Compare reply rates from your own campaigns to choose it.",
          "How is summer time handled?",
          "Browser time-zone rules for the chosen date apply. Results use 15-minute intervals and exclude the end time."
        ],
        [
          "WhatsApp 全球发送时间规划器",
          "将客户偏好的当地时段换算为团队所在时区的发送日期与时间，标明跨日情况。",
          "选择客户所在地的日期。",
          "填写客户当地起止整点。",
          "按团队日期核对定时任务。",
          "这是最佳发送时间吗？",
          "工具只换算指定时段。建议用同类活动的历史回复表现选择时段。",
          "如何处理夏令时？",
          "按浏览器中该日期的时区规则换算，以 15 分钟为单位，结束时刻不计入。"
        ],
        [
          "WhatsApp 全球傳送時間規劃器",
          "將客戶偏好的當地時段換算為團隊所在時區的傳送日期與時間，標明跨日情況。",
          "選擇客戶所在地的日期。",
          "填寫客戶當地起止整點。",
          "按團隊日期核對定時任務。",
          "這是最佳傳送時間嗎？",
          "工具只換算指定時段。建議用同類活動的歷史回覆表現選擇時段。",
          "如何處理夏令時？",
          "按瀏覽器中該日期的時區規則換算，以 15 分鐘為單位，結束時刻不計入。"
        ]
      ]
    ],
    "short": [
      "Send time",
      "发送时间",
      "傳送時間"
    ],
    "pair": [
      11,
      10
    ],
    "link": "features/broadcast-messages",
    "label": [
      "Broadcast planning",
      "群发营销",
      "群發營銷"
    ],
    "fields": {
      "day": [
        "date",
        [
          "Recipient date",
          "客户当地日期",
          "客戶當地日期"
        ],
        "today"
      ],
      "dest": [
        "zone",
        [
          "Recipient zone",
          "客户时区",
          "客戶時區"
        ],
        "America/Sao_Paulo"
      ],
      "start": [
        "hour",
        [
          "Start hour (0–23)",
          "开始整点（0–23）",
          "開始整點（0–23）"
        ],
        "9"
      ],
      "end": [
        "end",
        [
          "End hour (1–24)",
          "结束整点（1–24）",
          "結束整點（1–24）"
        ],
        "17"
      ],
      "team": [
        "zone",
        [
          "Team zone",
          "团队时区",
          "團隊時區"
        ],
        "Asia/Shanghai"
      ]
    }
  },
  {
    "page": [
      "whatsapp-broadcast-batch-planner",
      "batch",
      "TXT",
      [
        [
          "WhatsApp broadcast batch planner",
          "Split an opted-in list into timed batches and export the start time and row range for each group.",
          "Exclude opt-outs and duplicates first.",
          "Set a batch size and spacing in minutes.",
          "Match row numbers to the list without its header.",
          "How is the final batch handled?",
          "Round the batch count up. For 530 contacts in groups of 200 the final group has 130.",
          "Does this send messages or change limits?",
          "No. Review consent, local time and account limits before scheduling. Times use the device zone."
        ],
        [
          "WhatsApp 群发分批计划生成器",
          "按客服承接能力拆分已授权名单，导出每批开始时间、人数和行号范围。",
          "先排除退订和重复联系人。",
          "按接待能力填写每批人数和间隔分钟数。",
          "按不含表头的名单核对行号。",
          "最后一批不足怎么办？",
          "批次数向上取整。530 人按每批 200 人拆分，最后一批为 130 人。",
          "能直接发送或提高额度吗？",
          "不能。时间按设备时区显示，执行前需核对授权、客户当地时间和账号额度。"
        ],
        [
          "WhatsApp 群發分批計劃生成器",
          "按客服承接能力拆分已授權名單，匯出每批開始時間、人數和行號範圍。",
          "先排除退訂和重複聯絡人。",
          "按接待能力填寫每批人數和間隔分鐘數。",
          "按不含表頭的名單核對行號。",
          "最後一批不足怎麼辦？",
          "批次數向上取整。530 人按每批 200 人拆分，最後一批為 130 人。",
          "能直接傳送或提高額度嗎？",
          "不能。時間按裝置時區顯示，執行前需核對授權、客戶當地時間和賬號額度。"
        ]
      ]
    ],
    "short": [
      "Batches",
      "群发分批",
      "群發分批"
    ],
    "pair": [
      6,
      9
    ],
    "link": "features/broadcast-messages",
    "label": [
      "Broadcast campaigns",
      "群发任务",
      "群發任務"
    ],
    "fields": {
      "volume": [
        "int",
        [
          "Opted-in contacts",
          "已授权人数",
          "已授權人數"
        ],
        "530"
      ],
      "size": [
        "int",
        [
          "Contacts per batch",
          "每批人数",
          "每批人數"
        ],
        "200"
      ],
      "gap": [
        "int",
        [
          "Minutes between starts",
          "批次间隔（分钟）",
          "批次間隔（分鐘）"
        ],
        "30"
      ],
      "first": [
        "datetime-local",
        [
          "First start · device time",
          "首批开始 · 本机时间",
          "首批開始 · 本機時間"
        ],
        "now"
      ]
    }
  },
  {
    "page": [
      "working-hours-overlap-calculator",
      "overlap",
      "TXT",
      [
        [
          "Working hours overlap calculator",
          "Find shared business hours for sales calls in two time zones, including overnight shifts.",
          "Choose a customer date and zone.",
          "Enter each side’s working hours separately.",
          "Share the matching intervals in both zones.",
          "How do overnight shifts work?",
          "Use 22 to 6 for a shift ending the next morning. Hours repeat daily, including weekends.",
          "What does no overlap mean?",
          "No common 15-minute slot was found. Try a different shift and check local holidays separately."
        ],
        [
          "全球客户工作时间重叠计算器",
          "按两个时区的班次找出双方都在上班的通话时间，支持跨夜班次。",
          "选择客户日期和时区。",
          "分别输入双方的当地工作时间。",
          "将双方时区的重叠区间发给同事。",
          "夜班怎么填？",
          "22 到 6 表示工作到次日早晨。每天重复，不自动排除周末。",
          "没有重叠意味着什么？",
          "所选班次没有共同的 15 分钟时段。可换班次重算，节假日需另行核对。"
        ],
        [
          "全球客戶工作時間重疊計算器",
          "按兩個時區的班次找出雙方都在上班的通話時間，支援跨夜班次。",
          "選擇客戶日期和時區。",
          "分別輸入雙方的當地工作時間。",
          "將雙方時區的重疊區間發給同事。",
          "夜班怎麼填？",
          "22 到 6 表示工作到次日早晨。每天重複，不自動排除週末。",
          "沒有重疊意味著什麼？",
          "所選班次沒有共同的 15 分鐘時段。可換班次重算，節假日需另行核對。"
        ]
      ]
    ],
    "short": [
      "Overlap",
      "时段重叠",
      "時段重疊"
    ],
    "pair": [
      9,
      13
    ],
    "link": "features/collaboration",
    "label": [
      "Team collaboration",
      "团队协作",
      "團隊協作"
    ],
    "fields": {
      "day": [
        "date",
        [
          "Customer shift date",
          "客户班次日期",
          "客戶班次日期"
        ],
        "today"
      ],
      "dest": [
        "zone",
        [
          "Customer zone",
          "客户时区",
          "客戶時區"
        ],
        "Europe/London"
      ],
      "start": [
        "hour",
        [
          "Customer start",
          "客户上班整点",
          "客戶上班整點"
        ],
        "9"
      ],
      "end": [
        "end",
        [
          "Customer end",
          "客户下班整点",
          "客戶下班整點"
        ],
        "17"
      ],
      "team": [
        "zone",
        [
          "Team zone",
          "团队时区",
          "團隊時區"
        ],
        "Asia/Shanghai"
      ],
      "from": [
        "hour",
        [
          "Team start",
          "团队上班整点",
          "團隊上班整點"
        ],
        "9"
      ],
      "until": [
        "end",
        [
          "Team end",
          "团队下班整点",
          "團隊下班整點"
        ],
        "19"
      ]
    }
  },
  {
    "page": [
      "ai-customer-service-savings-calculator",
      "ai",
      "TXT",
      [
        [
          "AI customer service savings calculator",
          "Estimate monthly hours released and the value left after AI fees and review time.",
          "Use verified resolutions only.",
          "Enter active minutes saved per resolved case.",
          "Include monthly review and maintenance time.",
          "Is no handoff a resolution?",
          "No. Use an audited resolution share across all contacts, excluding abandoned sessions from successes.",
          "Is this cash saved?",
          "Net value = (hours avoided − review hours) × hourly cost − AI fees. Payroll may remain unchanged."
        ],
        [
          "AI 客服成本节省计算器",
          "扣除人工复核时间和 AI 月费，估算每月释放工时、净工时价值和盈亏平衡点。",
          "只统计确认解决的会话。",
          "填入每次解决节省的人工操作分钟数。",
          "计入每月复核和维护工时。",
          "未转人工就算解决吗？",
          "不能。按全部会话中经核实的独立解决占比填写，客户中途离开不计成功。",
          "这是实际节省的现金吗？",
          "净价值 =（节省工时 − 复核工时）× 人工时薪 − AI 费用。实际薪资支出可能不变。"
        ],
        [
          "AI 客服成本節省計算器",
          "扣除人工複核時間和 AI 月費，估算每月釋放工時、淨工時價值和盈虧平衡點。",
          "只統計確認解決的會話。",
          "填入每次解決節省的人工操作分鐘數。",
          "計入每月複核和維護工時。",
          "未轉人工就算解決嗎？",
          "不能。按全部會話中經核實的獨立解決佔比填寫，客戶中途離開不計成功。",
          "這是實際節省的現金嗎？",
          "淨價值 =（節省工時 − 複核工時）× 人工時薪 − AI 費用。實際薪資支出可能不變。"
        ]
      ]
    ],
    "short": [
      "AI savings",
      "AI 节省测算",
      "AI 節省測算"
    ],
    "pair": [
      13,
      7
    ],
    "link": "features/ai-agents",
    "label": [
      "AI agents",
      "AI 客服",
      "AI 客服"
    ],
    "fields": {
      "volume": [
        "int",
        [
          "Monthly conversations",
          "月会话数",
          "月會話數"
        ],
        "5000"
      ],
      "share": [
        "pct",
        [
          "Verified AI resolutions %",
          "AI 独立解决占比 %",
          "AI 獨立解決佔比 %"
        ],
        "30"
      ],
      "minutes": [
        "pos",
        [
          "Active minutes saved per case",
          "每次节省分钟数",
          "每次節省分鐘數"
        ],
        "6"
      ],
      "wage": [
        "pos",
        [
          "Loaded hourly cost",
          "每小时人工成本",
          "每小時人工成本"
        ],
        "20"
      ],
      "review": [
        "num",
        [
          "Monthly review hours",
          "每月复核小时",
          "每月複核小時"
        ],
        "10"
      ],
      "fee": [
        "num",
        [
          "Monthly AI fees",
          "AI 月费",
          "AI 月費"
        ],
        "500"
      ]
    }
  },
  {
    "page": [
      "customer-support-staffing-calculator",
      "staff",
      "TXT",
      [
        [
          "Customer support staffing calculator",
          "Estimate agents per shift from workload, occupancy and time away from the queue.",
          "Choose a representative shift.",
          "Exclude customer waiting from active minutes.",
          "Allow for meetings and breaks.",
          "How many agents do I need?",
          "Round workload hours divided by effective hours per agent up. Effective hours = shift hours × availability × occupancy.",
          "Will this guarantee a reply time?",
          "No. This average workload estimate omits arrival spikes. Recalculate for the peak hour before rostering."
        ],
        [
          "跨境客服团队人数计算器",
          "根据班次咨询量、实际处理时长、忙碌率和非接待时间估算单班客服人数。",
          "选取有代表性的班次。",
          "操作时长排除等待客户的时间。",
          "预留会议和休息时间。",
          "客服人数怎么计算？",
          "总工作量小时除以每人有效工时后向上取整。有效工时 = 班次小时 × 可接待比例 × 忙碌率。",
          "能保证首响时长吗？",
          "不能。平均工作量会掩盖高峰，排班前可单独输入最忙一小时的会话量和时长。"
        ],
        [
          "跨境客服團隊人數計算器",
          "根據班次諮詢量、實際處理時長、忙碌率和非接待時間估算單班客服人數。",
          "選取有代表性的班次。",
          "操作時長排除等待客戶的時間。",
          "預留會議和休息時間。",
          "客服人數怎麼計算？",
          "總工作量小時除以每人有效工時後向上取整。有效工時 = 班次小時 × 可接待比例 × 忙碌率。",
          "能保證首響時長嗎？",
          "不能。平均工作量會掩蓋高峰，排班前可單獨輸入最忙一小時的會話量和時長。"
        ]
      ]
    ],
    "short": [
      "Staffing",
      "客服人数",
      "客服人數"
    ],
    "pair": [
      12,
      11
    ],
    "link": "features/collaboration",
    "label": [
      "Agent collaboration",
      "客服协作",
      "客服協作"
    ],
    "fields": {
      "volume": [
        "int",
        [
          "Conversations per shift",
          "每班会话数",
          "每班會話數"
        ],
        "300"
      ],
      "minutes": [
        "pos",
        [
          "Active minutes per conversation",
          "每次实际处理分钟",
          "每次實際處理分鐘"
        ],
        "6"
      ],
      "hours": [
        "pos",
        [
          "Shift hours",
          "班次小时",
          "班次小時"
        ],
        "8"
      ],
      "away": [
        "pct",
        [
          "Breaks and meetings %",
          "非接待时间 %",
          "非接待時間 %"
        ],
        "20"
      ],
      "busy": [
        "pct",
        [
          "Target occupancy %",
          "目标忙碌率 %",
          "目標忙碌率 %"
        ],
        "75"
      ]
    }
  },
  {
    "page": [
      "whatsapp-webhook-parser",
      "hook",
      "JSON",
      [
        [
          "WhatsApp Webhook JSON parser",
          "Inspect inbound messages, referral IDs, delivery events and error codes in a local JSON payload.",
          "Redact the payload before pasting.",
          "Paste the complete entry envelope or the value object.",
          "Match status events by message ID.",
          "How do I identify an ad source?",
          "Inspect messages[].referral.source_id and source_type. A missing referral alone cannot prove organic traffic.",
          "Does this verify the callback?",
          "No signature verification. Exports omit message bodies and phone fields but retain identifiers. Treat them as sensitive."
        ],
        [
          "WhatsApp Webhook 可视化解析器",
          "在本地解析 WhatsApp 回调 JSON，提取入站消息类型、广告来源 ID、送达状态和错误码。",
          "粘贴前先脱敏。",
          "粘贴含 entry 的完整回调或单个 value 对象。",
          "按消息 ID 关联状态事件。",
          "怎么识别广告来源？",
          "查看 messages[].referral.source_id 和 source_type。字段缺失不能证明来自自然流量。",
          "工具能验证回调真伪吗？",
          "不验证签名。导出省略正文和手机号字段，保留事件标识，仍需谨慎分享。"
        ],
        [
          "WhatsApp Webhook 視覺化解析器",
          "在本地解析 WhatsApp 回撥 JSON，提取入站訊息型別、廣告來源 ID、送達狀態和錯誤碼。",
          "貼上前先脫敏。",
          "貼上含 entry 的完整回撥或單個 value 物件。",
          "按訊息 ID 關聯狀態事件。",
          "怎麼識別廣告來源？",
          "檢視 messages[].referral.source_id 和 source_type。欄位缺失不能證明來自自然流量。",
          "工具能驗證回撥真偽嗎？",
          "不驗證簽名。匯出省略正文和手機號欄位，保留事件標識，仍需謹慎分享。"
        ]
      ]
    ],
    "short": [
      "Webhook",
      "回调解析",
      "回撥解析"
    ],
    "pair": [
      8,
      4
    ],
    "link": "integrations/whatsApp-business-api",
    "label": [
      "WhatsApp API integration",
      "WhatsApp API 集成",
      "WhatsApp API 整合"
    ],
    "fields": {
      "payload": [
        "area",
        [
          "Redacted JSON",
          "脱敏 JSON",
          "脫敏 JSON"
        ],
        "hook"
      ]
    }
  }
]
if(typeof module!=='undefined') module.exports=catalog
