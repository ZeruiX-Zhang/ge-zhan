![cover_image](https://mmbiz.qpic.cn/mmbiz_jpg/jYxj5KGf5FpNQbb7YcKP01O4fbYPtkt8n9ZhX2oln3GkwwayMWIdetJDISPs2ndicUNR1VKxDASUIO1dAgL5YmzYleWTZpz62gd9aCdib99ss/0?wx_fmt=jpeg)

# 所有人都在说 AI 能"做事"了，但几乎所有人都搞反了原因

Original空熵空熵
逆向空熵

_2026年6月24日 10:27_

在小说阅读器读本章

去阅读

在小说阅读器中沉浸阅读

# 你有没有发现一个变化？

去年你用 AI，还是"问它问题，它给你一段话"。今年打开 Claude 或 ChatGPT，它能帮你改代码、读文件、操作 Slack、甚至直接在你电脑上干活。

整个行业都在说：AI 从"聊天"转向了"做事"。

Gartner 预测，今年年底前 40% 的企业应用会装上 AI agent。去年？不到 5%。一年翻了八倍。

但你大概率听到的解释是这样的——

"用户发现光聊天不够用，提出了更高要求，所以厂商开始让模型做事。"

![Image](https://mmbiz.qpic.cn/sz_mmbiz_png/jYxj5KGf5Fo9pVYvglJfwJiaI81vCnqs206uEWUpHchXliaoyfvaBGl0X8gAkQqVzrDyN4DWen9FGFvR3CqmIRPOvUCvicUOcOznFInaBMP0P8/640?wx_fmt=png&from=appmsg&watermark=1#imgIndex=0)

**这个因果关系是反的。**

* * *

想一个问题：2023 年 ChatGPT 刚火的时候，你想不想让它帮你干活？

当然想。

那为什么当时没人抱怨"ChatGPT 只会聊天"？

因为你根本不知道 AI 还能干别的。

需求不是自己冒出来的。是厂商做出了新能力、在发布会上演示给你看、你摸到之后才产生了期待。

**需求是真实的，但它是被创造出来的。**

* * *

讲具体发生了什么。

2023 年中，OpenAI 给模型加了一个叫"function calling"的能力——让 AI 第一次能调用外部工具。同年又上线了 Code Interpreter，模型自己能写代码、跑代码、看到结果再改。

在这之前，AI 的手脚是被绑着的。它再聪明，也只能给你输出一段文字。

2024 年，这些能力从实验变成了标配。工具调用的准确率跳到接近 100%。Anthropic 让 Claude 能操作电脑桌面。同年底，一个叫 MCP 的开放协议发布，给"AI 连接外部工具"定了统一标准——后来 OpenAI 和 Google 都跟进了。

2025 年产品化。Claude Code 直接操作代码仓库。百万级上下文变成标配。MCP 生态一年长到上万个插件。

2026 年变成消费级。你现在在 Claude 聊天界面里就能直接操作 Slack、Figma，让它读写你本地文件。

![Image](https://mmbiz.qpic.cn/sz_mmbiz_png/jYxj5KGf5Fp4owRciaYeqvUhPSEWly8mKjd8AeRN47esYs5fOYrfl65LkLrxlalw7jqEUUM3Z8a2s7uNNxqnGEEVWAlM7MTLM4GPp9ibEJib0k/640?wx_fmt=png&from=appmsg&watermark=1#imgIndex=1)

**整条线是供给推着需求走，不是反过来。**

跟 iPhone 一个逻辑——2007 年之前没人"需要"触摸屏。乔布斯演示了，你摸到了，然后全行业的标准被永久改写。

* * *

那这个趋势能不能逆转？

不能。原因是棘轮效应。

棘轮就是只能往一个方向转的齿轮，卡住了退不回来。

你体验过 AI 帮你改代码、跑测试、检查结果、发现错了自己重来——再回到"复制问题 → 粘贴到聊天框 → 复制回答 → 粘贴回去"的流程，你会觉得在开倒车。

用过智能手机就回不去功能机。不是功能机坏了，是你的基准线被永久抬高了。

厂商也回不去。Anthropic 演示了 Claude 能直接操作文件，OpenAI 就必须跟——否则在用户眼里，你就是"那个只会聊天的"。

![Image](https://mmbiz.qpic.cn/mmbiz_png/jYxj5KGf5Fo2ia5SlhibOCRh4ueRZzLEgOfiaCziaykOINe6sUF0HdUe7R3z8g0NfYbyXTvsFIFO9zIGLSDLF7jkt5ulKhNsFMLz1Zy96oU5ibUE/640?wx_fmt=png&from=appmsg&watermark=1#imgIndex=2)

**不是某家公司选择了这个方向，是整个市场被锁定在了这个方向上。**

* * *

但先别着急 all in。

79% 的企业说自己在用 AI agent。

实际跑在生产环境的？11%。

这个落差才是真相。

Agent 最大的坑不是"不够聪明"，而是 **它会静默出错**——做错了不告诉你，输出看起来像那么回事，你很可能直接用了。

更麻烦的是它做连锁操作。改了 A，基于 A 改 B，再基于 B 调 C。A 错了，后面全错，你到 C 才发现。

* * *

![Image](https://mmbiz.qpic.cn/sz_mmbiz_png/jYxj5KGf5FrNLNKsOtrWIOFBCpeO5aD2QdgN7V6Xck4e1RYo8F0lXF6YTtVLE2cPmw7KYTxlXVK1LwXls9uiaJv8icZ6PDsGzCyx39aKDQSBs/640?wx_fmt=png&from=appmsg&watermark=1#imgIndex=3)

所以你现在该怎么用？

记住一个判断标准：

**你能不能在 30 秒内判断 AI 做得对不对？**

能——改格式、写初稿、生成模板、跑数据清洗——放心交出去。

不能——需要专业判断、跨系统校验、改完不容易看出改了什么——先别放手。

三条实操建议：

**第一，从已经被大量验证过的场景入手。** 代码辅助和文档处理的 agent 已经被几百万开发者踩过坑了，成熟度远高于其他场景。想体验"AI 做事"，从这里开始风险最低。

**第二，每一步留检查点。** Agent 做连锁操作时，你要的不是最后的"撤销"按钮，而是每一步之间的存档。用版本控制管理代码、用历史版本管理文档、操作前存个快照。

**第三，只交局部，别交整个项目。** 拆成小模块，一个一个交，做完检查再下一个。哪怕某个模块出错，炸的只是一小块，不会连累全局。

* * *

"AI 从聊天到做事"是供给侧技术过线后的结构性转向，方向不可逆。

但方向不可逆 ≠ 现在就该 all in。

弄清楚你哪些工作能被 30 秒验证，从那里开始。这比追发布会和排行榜靠谱得多。

_事实核对至 2026 年 6 月 24 日。三个月后版本号可能过期，但供给创造需求这条因果链不会变。_

预览时标签不可点

Close

更多

搜索「」网络结果

Close

**调整当前正文文字大小**

更多

100%

​

Comment

暂无留言

1 comment(s)

已无更多数据

Send Message

写留言:

Scan to Follow

当前内容可能存在未经审核的第三方商业营销信息，请确认是否继续访问。

继续访问Cancel

[微信公众平台广告规范指引](javacript:;)

Got It

Scan with Weixin to

use this Mini Program

CancelAllow

CancelAllow

CancelAllow

×分析

![跳转二维码](https://mp.weixin.qq.com/s/enRiJt55LZ_aZSd_ZMA6FQ)

![作者头像](http://mmbiz.qpic.cn/mmbiz_png/jYxj5KGf5FpkEg1AbAGeXULUSqGWFrp4Xnic1s2EFGcyu9x2Zoq860mzDaA6fzWIyafEWFE1w22dvuXJp61O4ArG8yvibRJ5smGgYzar7SWBw/0?wx_fmt=png)

微信扫一扫可打开此内容，

使用完整服务

![](https://mmbiz.qpic.cn/mmbiz_png/jYxj5KGf5FpkEg1AbAGeXULUSqGWFrp4Xnic1s2EFGcyu9x2Zoq860mzDaA6fzWIyafEWFE1w22dvuXJp61O4ArG8yvibRJ5smGgYzar7SWBw/300?wx_fmt=png&wxfrom=18)

逆向空熵

已关注

Like

Share

Popular

Comment

: ，，，，，，，，，，，，.VideoMini ProgramLike，轻点两下取消赞Wow，轻点两下取消在看ShareCommentFavorite听过

wxa-pcopensdk

可在「公众号 \> 右上角  \> 划线」找到划线过的内容

![划线引导图](https://res.wx.qq.com/op_res/opqv3ix6k9E4e64ZzO7uIqE3ZblwIojfmt7u70m59yS1ylFK-hTu6Ra8V_LaWQJ1P4OlUJPdXLfVBtrm3TwRrw)

OK

,

,

选择留言身份

**Comment**

暂无留言

1 comment(s)

已无更多数据

Send Message

写留言:

Close

更多

Back

**的内容会推荐给朋友和关注你的人**

更多

对关注你的人展示公众号身份

![](https://res.wx.qq.com/op_res/RCdSzC74aDD_QnWHvT8sNtESWCvezsiPOk6PEvubsj8wv5t3hSJndZcCOdHhYDBlk8xXexSC1CZccFnFO5JCHg)![](https://res.wx.qq.com/op_res/RCdSzC74aDD_QnWHvT8sNnXUvwtSaR2y5wHybXLJy_bhOTBTw97S11whc3dq9C0qRKv2tXjGNhrEXV4-6jYgIQ)

OK

关闭

## 确认提交投诉

你可以补充投诉原因（选填）

确定