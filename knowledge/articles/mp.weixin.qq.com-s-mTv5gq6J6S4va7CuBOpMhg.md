![cover_image](https://mmbiz.qpic.cn/sz_mmbiz_jpg/jYxj5KGf5FoupTZUDYeD0iblvjX9RWicPKhkbJMahT4g0ygcdQ0YQibuegOnWOPGUV2cZ3YXHSL0M8JS2IBdaKEuib8dCT0TBfMictVI0C7Vpjag/0?wx_fmt=jpeg)

# 能帮你找漏洞的 AI，也能帮别人利用漏洞

逆向空熵

_2026年6月27日 12:47_

在小说阅读器读本章

去阅读

在小说阅读器中沉浸阅读

上周，美国参议院听证会上曝出一件事：

Anthropic 的 AI 模型 Mythos，在测试中用几小时攻入了美国几乎所有的机密系统。

次日，政府紧急下令封禁。

然后，100 多名网络安全专家联名要求解封——理由是，这恰恰是防御者最需要的工具。

发现漏洞的工具被关了。漏洞还在。想利用漏洞的人也还在。

这件事比「AI 很危险」复杂得多。

* * *

## 一个被打破的假设

![Image](https://mmbiz.qpic.cn/mmbiz_png/jYxj5KGf5Fod421cjkj8VltcePqvs9W4KJMX68j9rZNTpSGv818NFiaBibKETyiaUK8x1bwkcBGEgicfYFTEPy240Vv1aerlKc3MusMmbst8450/640?wx_fmt=png&from=appmsg&watermark=1#imgIndex=0)

在 Mythos 之前，行业对 AI 做安全有一个默认共识：AI 是辅助。扫描快一点、筛查多一点，但真正的攻防判断还得靠人。

这个共识不是没道理。过去几年的 AI 安全工具，本质上是把已知模式匹配得更快。有经验的工程师能找到的漏洞，AI 也能找到，只是更快更不知疲倦。

Mythos 打破的不是「能不能」，是「天花板在哪」。

它在 1000 多个开源项目中发现了超过 23,000 个漏洞，确认率超 90%。其中包括一个在 OpenBSD 中藏了 27 年、从未被任何人发现的漏洞。

在对美国机密系统的测试中，它几小时就找到了几乎所有系统的弱点。

27 年没人发现的漏洞，不是模式匹配能找到的。几小时扫穿机密系统，不是「辅助工具」干得出来的。

这不是量变，是质变信号——AI 在安全领域从「加速器」变成了「独立能力体」。

* * *

## 为什么「刀也能杀人」这个类比不管用

![Image](https://mmbiz.qpic.cn/mmbiz_png/jYxj5KGf5FrzoCwAQgIWII4ibRE1gDd7zxeNqVFZhf3MjOgrpp2QYIJibW1QKBvAfJlIiaN8tXZZDicJxyDH08UiaQhncL3eYtTibKWI7eVC4FjIU/640?wx_fmt=png&from=appmsg&watermark=1#imgIndex=1)

说到 AI 危险，一定有人搬出标准话术：任何强技术都有两面性。刀能切菜也能伤人，核能能发电也能造弹，关键看谁用。

这套话术在 AI 安全领域不成立。

原因是一个结构性区别： **AI 的攻防能力在技术上不可分割。**

菜刀和匕首，设计上可以区分。核电站和核武器，工程路径差异巨大——「能造核电站」远不等于「能造核弹」。

但 AI 发现安全漏洞的能力，和利用安全漏洞的能力，是同一种能力。

Mythos 能几小时内找到机密系统的弱点，靠的是它对代码逻辑、系统架构、交互边界的深层理解。这种理解既是防御的前提——你得先找到漏洞才能修补它——也是攻击的前提——你得先找到漏洞才能利用它。

你造不出一个「只能防御不能进攻」的 Mythos。

不是 Anthropic 不想，是技术层面做不到。发现漏洞这个动作本身，就同时完成了攻击的第一步。

这才是真正棘手的地方。这不是「好人用就好、坏人用就坏」的工具问题，而是能力本身无法按用途拆分的结构性困境。

* * *

## 封禁暴露了什么

![Image](https://mmbiz.qpic.cn/sz_mmbiz_png/jYxj5KGf5Fqq9uW7uDG3bJxVib2mS36oibeGoXHsD8QWj55BYibFaL5mU15gbsmLry2XNicbmoZCicTF9vZ93cMcRjcFsHxAVTID2VbJe4dOZYe0/640?wx_fmt=png&from=appmsg&watermark=1#imgIndex=2)

理解了攻防不可分割，再看政府的反应就清楚了。

Mythos 攻破系统 → 限制仅美国公民可用 → 没法实时验证国籍 → 全球下线 → 防御者也用不了 → 专家联名要求解封。

这条链暴露的不是某个政策失误。面对这种能力级别的工具，紧急限制是本能反应，不能说它错了。

它暴露的是一个更深的问题： **我们没有治理「攻防一体」AI 的机制。**

现有管制思路只有一个动作——封。限制谁能用、在哪能用、用什么版本。

但封的逻辑在这里撞墙了。你封掉的攻击能力和防御能力是同一个东西。把 Mythos 锁进保险柜，防御者修补漏洞的速度跟着降下来了，而漏洞本身并没有消失。

打个比方：你发现一把万能钥匙能打开所有的锁。你的应对是把钥匙锁起来。但会开锁的人并不会因此变少——他们会找别的钥匙、别的方法。而真正需要这把钥匙的人——锁匠——反而被你挡在了门外。

100 多名安全专家联名要求解封，说的就是这个意思。

更麻烦的是，这个困境不会自动解决。模型越来越强，「封」的副作用也越来越大。当下一个比 Mythos 更强的模型出来时，我们面对的是同一道无解题——赌注更高了而已。

* * *

## 这件事和我们的关系

![Image](https://mmbiz.qpic.cn/sz_mmbiz_png/jYxj5KGf5Fr4eZE8oUMKgA56n2ZUDKDIKbWm79fSBU18Ch4gY1WHx0FIziaBp6E4p3CL2RUChy8XMdXgFX1micfqe6qGS6FRhsEHWVeuoBOyE/640?wx_fmt=png&from=appmsg&watermark=1#imgIndex=3)

如果你不是安全从业者，可能觉得这事很远。

但关系比你想的直接： **它正在决定你未来能用到多强的 AI。**

Mythos 事件后，白宫签署了行政令，核心思路是建立 AI 安全协调机制、加固国家系统。这是一个信号——前沿 AI 正在从「商业产品」滑向「管制品」。

一旦某个 AI 模型被证明有战略级攻防能力，它就不只是你花 20 美元/月订阅的生产力工具了。它变成了需要出口管制、使用许可、国籍审查的敏感技术。

对你来说，一条分界线正在形成：

**AI 的能力天花板，不再只由技术进步决定，还由政策博弈决定。**

未来你能用到的最强 AI，可能不是技术上最强的那个，而是政策允许你用的那个。

这不是一个关于「AI 会不会毁灭人类」的远景预言——那种讨论太大太远，不可证伪。

这是一场正在发生的、关于能力边界和准入规则的具体博弈。

博弈的结果，决定了你手里的 AI 是一把完整的瑞士军刀，还是一把被拆掉了几个刀片的阉割版。

预览时标签不可点

Close

更多

Name cleared

**微信扫一扫赞赏作者**

Like the AuthorOther Amount

赞赏后展示我的头像

作品

暂无作品

Like the Author

Other Amount

¥

最低赞赏 ¥0

OK

Back

**Other Amount**

更多

赞赏金额

¥

最低赞赏 ¥0

1

2

3

4

5

6

7

8

9

0

.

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

![跳转二维码](https://mp.weixin.qq.com/s/mTv5gq6J6S4va7CuBOpMhg)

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

wxa-pcopensdk