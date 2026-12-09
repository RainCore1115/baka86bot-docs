---
title: Phigros
description: "baka86bot Phigros 查分使用帮助"
---

## 绑定与存档

| 指令 | 说明 |
| :--- | :--- |
| `#phi (cn\|gb)?(bind\|绑定) <sessionToken>` | 绑定 Phigros 查分器 sessionToken；`cn` 为国服（默认），`gb` 为国际服 |
| `#phi bind qrcode` | 使用二维码方式获取并绑定 sessionToken |
| `#phi (unbind\|解绑)` | 解绑并清除本地保存的 sessionToken、API ID、存档与历史（需二次确认，不影响 API 平台绑定） |
| `#phi clean` | 删除所有本地记录 |
| `#phi (update\|更新存档)` | 手动更新 Bot 端存储的成绩（`#phi pgr` 也会自动更新） |
| `#phi tk help` | sessionToken 相关帮助文档 |

## 成绩查询与统计

| 指令 | 说明 |
| :--- | :--- |
| `#phi (pgr\|rks\|b30) [背景]` | 获取 B30 成绩图，可指定背景曲绘 |
| `#phi p30 [背景]` | 获取 P30（All Perfect）成绩图 |
| `#phi (b\|p\|x\|fc)<N>` | 显示指定数量的成绩图，如 `#phi b60`、`#phi p30`、`#phi x30`、`#phi fc30` |
| `#phi info[1\|2]` | 查看个人统计信息 |
| `#phi (score\|单曲成绩) <曲目> [-dif 难度] [-or acc\|score\|fc\|time] [-unrank]` | 查询单曲成绩与推分建议；`-unrank` 关闭排名成绩，`-dif` 指定排名难度，`-or` 指定排序方式 |
| `#phi (lvsco(re)\|scolv) <定数范围> [难度]` | 获取指定区间成绩统计图，如 `#phi lvsco 12-15 IN` |
| `#phi chap <章节名称\|help>` | 查询章节成绩，`#phi chap help` 查看支持的章节 |
| `#phi (ahv\|achievement) <定数> [-v 版本]` | 查询定数成绩表，可指定版本号 |
| `#phi list [-dif 定数范围] [-acc ACC范围] [难度] [评级]` | 列出所有匹配的成绩，如 `#phi list -dif 11.1-12.2 -acc 98.5-100 IN FC` |
| `#phi hisb30` | 根据历史记录计算 B30 变化情况 |
| `#phi lmtacc <0-100>` | 计算筛去低于指定 ACC 成绩后的 RKS |
| `#phi best<N>` | 文字版 B&lt;N&gt; 成绩（最高 99），建议私聊获取完整版 |
| `#phi (suggest\|推分) [定数] [难度] [评级]` | 推分建议（使游戏内显示数值 +0.01） |
| `#phi data` | 获取 data 数量 |

## 图鉴与曲库

| 指令 | 说明 |
| :--- | :--- |
| `#phi (ranklist\|排行榜) [名次]` | 放榜 |
| `#phi (rankfind\|查询排名) [rks]` | 查询 RKS 排名 |
| `#phi (song\|曲) <曲目> [-comment] [-p 页码]` | 查询曲目图鉴，`-comment` 展示评论，`-p` 翻页 |
| `#phi chart <曲名> <难度>` | 查询谱面详情 |
| `#phi tag <曲名> [难度=IN]` | 查看谱面标签，难度默认为 IN |
| `#phi settag <曲名> [难度=IN] <标签>` | 给谱面打标签，建议先用 `#phi tag` 查询标签列表 |
| `#phi (cmt\|comment\|评论\|评价) <曲名> [难度=IN](换行)<内容>` | 评论曲目，难度默认为 IN |
| `#phi mycmt` | 查看自己的云端评论 |
| `#phi recmt <评论ID>` | 查看并确认是否删评（仅发送者与主人权限） |
| `#phi (table\|定数表) <定数> [-v 版本]` | 查询定数表，可指定版本号 |
| `#phi (ill\|曲绘) <曲目>` | 查询曲目曲绘 |
| `#phi (rand\|随机) [定数] [难度]` | 随机谱面，难度可多选，定数以 `-` 分隔 |
| `#phi randclg [课题总值] [难度] ([定数范围])` | 随机课题，如 `#phi randclg 40+ IN` |
| `#phi (search\|查询\|检索) [bpm N-N] [dif N-N] [cmb N-N]` | 按 BPM / 定数 / 物量检索曲目，建议私聊 |
| `#phi alias <id或别名>` | 查询曲目别名 |
| `#phi (com\|计算) <定数> <ACC>` | 计算等效 RKS，如 `#phi com 15.9 99.50` |
| `#phi tips` | 随机 tips |

## 别名提案

| 指令 | 说明 |
| :--- | :--- |
| `#phi (alias submit\|别名 提案) <曲目> \| <别名> \| [私密备注]` | 提交别名提案，仅限私聊且需绑定 sessionToken |
| `#phi (alias mine\|别名 我的)` | 查询自己提交的别名提案及审核状态 |
| `#phi (alias public\|别名 公审)` | 查看正在公开投票的提案、理由与票数 |
| `#phi (alias appeal\|别名 申诉) <提案ID> \| <理由>` | 为被私密拒绝的提案申请公开评审（仅私聊） |
| `#phi (alias vote\|别名 投票) <提案ID> <赞成\|反对>` | 参与公开投票，也支持 `yes/no`、`1/-1` |
| `#phi (alias unvote\|别名 撤票) <提案ID>` | 撤回自己对指定提案的投票 |

## phi-api 账号与权限

| 指令 | 说明 |
| :--- | :--- |
| `#phi apihelp` | 查看 phi-api 绑定、权限与账号管理的详细帮助 |
| `#phi bind <查分ID>` | 将当前平台账号绑定到已有 phi-api 查分账号 |
| `#phi auth <API Token>` | 用 API Token 验证账号并获取、保存对应的 Phigros sessionToken |
| `#phi setApiToken <新Token>` | 设置或更新 phi-api 的 API Token（需本地已绑定 SSTK） |
| `#phi (tkls\|lstk)` | 查看 phi-api 账号当前绑定的全部平台账号 |
| `#phi apiset [设置项] [开\|关]` | 查看或修改数据收集、排行榜、数据聚合、搜索权限，如 `#phi apiset 排行榜 关` |
| `#phi clearApiData` | 永久注销 phi-api 账号并清除云端数据（需二次确认） |

## 娱乐与个人设定

| 指令 | 说明 |
| :--- | :--- |
| `#phi (ltr\|开字母)` | 开字母小游戏：`#出 A` / `#open A` 开字母，`#第n个` / `#nX.xxx` 回答，`#ans` 看答案 |
| `#phi (guess\|猜曲绘)` | 猜曲绘，直接回复曲名，`#ans` 结束 |
| `#phi (tipgame\|提示猜曲)` | 提示猜歌，`#tip` 获取下一条提示，`#ans` 看答案 |
| `#phi (theme\|主题) [0-3]` | 切换绘图主题 |
| `#phi market` | 浏览主题市场：`#phi market list [关键词] [页码]`、`#phi market detail <slug>` |
| `#phi (myset\|个人设置) [字段] [值]` | 查看或修改个人设置，值支持序号选择 |
| `#phi (sign\|签到)` | 签到获取 Notes 与任务卡 |
| `#phi (send\|送\|转) @目标 <数量>` | 转账 Notes，会扣除部分手续费 |
| `#phi (task\|我的任务)` | 查看自己的任务 |
| `#phi (retask\|刷新任务)` | 花费 Notes 重置任务，每日首次免费 |
| `#phi jrrp` | 查询今日人品（仅供娱乐） |

***

<a name="rizline"></a>

#  Rizline（riz-plugin）插件使用帮助

> 命令头由配置项 `cmdhead` 决定，**默认值为 `r`**，可用 `#` 或 `/` 触发，即 `#r 曲 xxx` 与 `/r song xxx` 等价。下文统一以默认的 `#r` 书写；若你修改了 `cmdhead`，请把 `r` 换成自己的命令头。

