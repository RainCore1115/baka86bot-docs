import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/baka86bot-docs/',
  lang: 'zh-CN',
  title: 'baka86bot 帮助',
  description: 'baka86bot 使用帮助文档',
  cleanUrls: true,
  lastUpdated: true,

  themeConfig: {
    logo: '/logo.png',
    outline: { level: [2, 3], label: '本页目录' },

    nav: [
      { text: '首页', link: '/' },
      { text: '查分教程', link: '/查分教程/音游查分总览' },
      { text: '娱乐功能', link: '/娱乐功能/娱乐功能说明' },
      { text: '使用协议', link: '/使用协议/用户协议' }
    ],

    sidebar: {
      '/查分教程/': [
        {
          text: '查分教程',
          items: [
            { text: '总览与通用说明', link: '/查分教程/音游查分总览' },
            { text: '舞萌DX (旧版)', link: '/查分教程/maimaidx' },
            { text: '舞萌DX (NoneBot)', link: '/查分教程/maimai-nonebot' },
            { text: '舞萌DX 成绩同步插件', link: '/查分教程/舞萌DX成绩同步' },
            { text: 'Arcaea', link: '/查分教程/arcaea' },
            { text: '中二节奏', link: '/查分教程/chunithm' },
            { text: 'Phigros', link: '/查分教程/phi' },
            { text: '范式：起源', link: '/查分教程/paradigm' },
            { text: 'Rizline', link: '/查分教程/rizline' },
            { text: '舞立方', link: '/查分教程/dancefeng' },
            { text: 'osu! / osu!mania', link: '/查分教程/osu' }
          ]
        }
      ],
      '/娱乐功能/': [
        {
          text: '娱乐功能',
          items: [{ text: '娱乐功能说明', link: '/娱乐功能/娱乐功能说明' }]
        }
      ],
      '/使用协议/': [
        {
          text: '使用协议',
          items: [{ text: '用户协议', link: '/使用协议/用户协议' }]
        }
      ]
    },

    search: { provider: 'local' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '目录',
    darkModeSwitchLabel: '主题',
    lastUpdatedText: '最后更新于'
  }
})
