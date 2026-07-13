![](https://zhuanlan.zhihu.com/p/2054365536688067456)

![AI 用几小时攻破了国家机密系统，然后被关掉了](https://picx.zhimg.com/v2-ed124befe06119a49fdeede8564151fd_720w.jpg?source=172ae18b)

6 月 11 日，美国参议院听证会上，参议员 [Mark Warner](https://zhida.zhihu.com/search?content_id=277830661&content_type=Article&match_order=1&q=Mark+Warner&zd_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJ6aGlkYV9zZXJ2ZXIiLCJleHAiOjE3ODQwNzU5MjQsInEiOiJNYXJrIFdhcm5lciIsInpoaWRhX3NvdXJjZSI6ImVudGl0eSIsImNvbnRlbnRfaWQiOjI3NzgzMDY2MSwiY29udGVudF90eXBlIjoiQXJ0aWNsZSIsIm1hdGNoX29yZGVyIjoxLCJ6ZF90b2tlbiI6bnVsbH0.Ep_rUTpap9cOIdmByw88okNWHaqW_9Iu8l1n3fNpZeU&zhida_source=entity) 转述了一份来自 NSA 和[网络司令部](https://zhida.zhihu.com/search?content_id=277830661&content_type=Article&match_order=1&q=%E7%BD%91%E7%BB%9C%E5%8F%B8%E4%BB%A4%E9%83%A8&zd_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJ6aGlkYV9zZXJ2ZXIiLCJleHAiOjE3ODQwNzU5MjQsInEiOiLnvZHnu5zlj7jku6Tpg6giLCJ6aGlkYV9zb3VyY2UiOiJlbnRpdHkiLCJjb250ZW50X2lkIjoyNzc4MzA2NjEsImNvbnRlbnRfdHlwZSI6IkFydGljbGUiLCJtYXRjaF9vcmRlciI6MSwiemRfdG9rZW4iOm51bGx9.W_UqcrtYyOgUaK9JSxKiampY2b8PVQJIAaq_P6tVqjg&zhida_source=entity)负责人 Joshua Rudd 将军的报告：Anthropic 的 AI 模型 [Mythos](https://zhida.zhihu.com/search?content_id=277830661&content_type=Article&match_order=1&q=Mythos&zd_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJ6aGlkYV9zZXJ2ZXIiLCJleHAiOjE3ODQwNzU5MjQsInEiOiJNeXRob3MiLCJ6aGlkYV9zb3VyY2UiOiJlbnRpdHkiLCJjb250ZW50X2lkIjoyNzc4MzA2NjEsImNvbnRlbnRfdHlwZSI6IkFydGljbGUiLCJtYXRjaF9vcmRlciI6MSwiemRfdG9rZW4iOm51bGx9.tQzjAT-pkuVkVB8696cHDzjgu6rSliNDKOEbItja6mY&zhida_source=entity)「在几小时内攻入了我们几乎所有的机密系统」。

次日，政府发布限令，将 Mythos 和同系列的 [Fable 5](https://zhida.zhihu.com/search?content_id=277830661&content_type=Article&match_order=1&q=Fable+5&zd_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJ6aGlkYV9zZXJ2ZXIiLCJleHAiOjE3ODQwNzU5MjQsInEiOiJGYWJsZSA1IiwiemhpZGFfc291cmNlIjoiZW50aXR5IiwiY29udGVudF9pZCI6Mjc3ODMwNjYxLCJjb250ZW50X3R5cGUiOiJBcnRpY2xlIiwibWF0Y2hfb3JkZXIiOjEsInpkX3Rva2VuIjpudWxsfQ.-PUlGzM8wX7XMCyvfxlEHIVNTaBvxrJaOTxJCh2WB5Q&zhida_source=entity) 限制为仅美国公民可用。由于没有实时验证国籍的技术手段，这道限令的实际效果是——两个模型在全球范围内直接下线。

然后事情出现了一个反直觉的转折：不到一周，超过 100 名网络安全专家联名签署公开信，要求政府撤回禁令。理由是：这恰恰是防御者最需要的工具。

发现漏洞的工具被关掉了。发现漏洞的需求还在。利用漏洞的人也还在。

这三件事摆在一起，指向一个比「AI 很危险」更值得认真想的问题。

## 这件事到底证明了什么

![](https://pic4.zhimg.com/v2-f8fe720a237ddfefdc6ee758a46ee1df_1440w.jpg)

在 Mythos 之前，行业对 AI 在安全领域的定位有一个隐含的共识：AI 是辅助工具。它可以帮人类安全团队加速扫描、批量筛查、减少重复劳动，但真正的攻防判断——发现深层逻辑漏洞、理解系统间的交互弱点——还得靠人。

这个共识不是没有道理。过去几年，各种 AI 安全扫描工具确实在做的事情，本质上是把已知模式匹配得更快。它们能找到的漏洞，有经验的安全工程师也能找到，只是 AI 更快更不知疲倦。

Mythos 打破的不是「AI 能不能做安全」这个问题——这个问题早就有答案了。它打破的是「天花板在哪」。

几个具体事实摆出来：

在 Project Glasswing 框架下，Anthropic 让大约 200 家合作伙伴——包括 Amazon、Apple、Google、Microsoft、CrowdStrike——用 Mythos 做安全测试。第一个月的成绩单是：在 1000 多个开源项目中发现了 23,019 个漏洞，独立抽样验证确认率超过 90%。其中包括一个在 [OpenBSD](https://zhida.zhihu.com/search?content_id=277830661&content_type=Article&match_order=1&q=OpenBSD&zd_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJ6aGlkYV9zZXJ2ZXIiLCJleHAiOjE3ODQwNzU5MjQsInEiOiJPcGVuQlNEIiwiemhpZGFfc291cmNlIjoiZW50aXR5IiwiY29udGVudF9pZCI6Mjc3ODMwNjYxLCJjb250ZW50X3R5cGUiOiJBcnRpY2xlIiwibWF0Y2hfb3JkZXIiOjEsInpkX3Rva2VuIjpudWxsfQ.bIrdvbULXOO1MXM5lzBglqLyR6t9SLEYilhzeTthjQ4&zhida_source=entity) 中存在了 27 年、从未被任何人发现的漏洞。

然后是参议院听证会上披露的：对美国机密系统的测试中，Mythos 在几小时内就找到了几乎所有系统的弱点。官方后来补充说明：Mythos 是「快速发现了弱点」，并非一定在那个时间窗口内完成了完整的利用链。但即便如此，「几小时发现」这件事本身已经足够改变判断了。

27 年没人发现的漏洞，不是模式匹配能找到的。几小时扫穿机密系统，不是「辅助工具」干得出来的。

这不是量变。这是 AI 在安全领域从「加速器」变成了「独立能力体」的质变信号。我们需要做的不是感慨「AI 真厉害」，而是校准一个认知：AI 在这个领域的天花板，比我们之前假设的高得多。

## 为什么这比「刀也能杀人」更严重

说到这里，一定会有人条件反射地搬出那套标准话术：任何强大技术都有两面性，刀能切菜也能伤人，核能能发电也能造弹，互联网能连接世界也能搞网络攻击——AI 也一样，关键看谁用、怎么用。

这个类比听起来有道理，但在 AI 安全领域，它不成立。

原因在于一个结构性区别： **AI 的安全攻防能力在技术上不可分割。**

拿刀做对比：菜刀和匕首在设计上可以区分，一个用来切菜，一个用来伤人，物理形态不同、使用场景不同、管制方式也不同。

拿核能做对比：核电站和核武器的工程路径差异巨大，从燃料浓缩度到反应堆设计到工程规模，是两条可以在物理层面分开走的路。虽然底层物理原理相同，但「能造核电站」远不等于「能造核弹」。

但 AI 发现安全漏洞的能力，和利用安全漏洞的能力，用的是同一种能力。

Mythos 能在几小时内找到机密系统的弱点，靠的是它对代码逻辑、系统架构、交互边界的深层理解。这种理解既是防御的前提——你得先找到漏洞才能修补它——也是攻击的前提——你得先找到漏洞才能利用它。

你造不出一个「只能防御不能进攻」的 Mythos。不是因为 Anthropic 不想，而是因为在技术层面，这两种能力就是同一种能力的同一个输出。发现漏洞这个动作本身，就同时完成了攻击的第一步。

这才是 Mythos 这件事真正棘手的地方。它不是一个「好人用就好、坏人用就坏」的工具问题。它是一个 **能力本身无法按用途拆分** 的结构性困境。

## 政府的反应暴露了一个更大的问题

![](https://pic2.zhimg.com/v2-7eed3fd6a160b33b5cf4594d097c73f3_1440w.jpg)

理解了攻防不可分割，再看政府的反应就明白问题出在哪了。

Mythos 几小时攻破系统 → 次日限制为仅美国公民可用 → 没法实时验证国籍 → 模型全球下线 → 防御者也用不了了 → 安全专家联名要求解封。

这条反应链暴露的不是某个具体的政策失误——你很难说政府的反应是错的，面对这种能力级别的工具，紧急限制是本能反应。它暴露的是一个更深的结构性问题： **我们没有治理「攻防一体」AI 的机制。**

现有的管制思路本质上只有一个动作：封。限制谁能用、限制在哪能用、限制用什么版本。但封的逻辑在这里撞墙了——因为你封掉的攻击能力和防御能力是同一个东西。把 Mythos 锁进保险柜，防御者修补漏洞的速度也跟着降下来了，而那些漏洞本身并没有消失。

打个比方：你发现一把万能钥匙能打开所有的锁。你的应对是把钥匙锁起来。但会开锁的人并不会因为你锁了钥匙就变少——他们会去找别的钥匙、别的方法。而真正需要这把钥匙的人——锁匠——反而被你挡在了门外。

100 多名安全专家联名要求解封，一并去说：你拿走了我们最好的防御工具，但威胁并没有被一起拿走。

更麻烦的是，这个困境不会随时间自动解决。模型能力只会越来越强，而「封」的副作用也会越来越大。当下一个比 Mythos 更强的模型出现时，我们面对的将是同一个无解的选择题——只是赌注更高了。

## 这件事跟我们有什么关系

![](https://pic2.zhimg.com/v2-f81addf6a2a43460ef704c8758c7fb37_1440w.jpg)

如果你不是安全从业者，可能会觉得这件事离自己很远——国家级攻防、机密系统、Senate 听证会，跟我有什么关系？

关系比你想的直接： **这件事正在决定你未来能用到多强的 AI。**

Mythos 事件之后，[白宫](https://zhida.zhihu.com/search?content_id=277830661&content_type=Article&match_order=1&q=%E7%99%BD%E5%AE%AB&zd_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJ6aGlkYV9zZXJ2ZXIiLCJleHAiOjE3ODQwNzU5MjQsInEiOiLnmb3lrqsiLCJ6aGlkYV9zb3VyY2UiOiJlbnRpdHkiLCJjb250ZW50X2lkIjoyNzc4MzA2NjEsImNvbnRlbnRfdHlwZSI6IkFydGljbGUiLCJtYXRjaF9vcmRlciI6MSwiemRfdG9rZW4iOm51bGx9.53YufiLvc1DCdneKFz_7bL_f30nqIGRj15fjjGv0Eow&zhida_source=entity)在 6 月 2 日签署了行政令「促进先进人工智能创新与安全」，核心思路是建立 AI 网络安全协调机制、优先加固国家安全系统。这是一个信号：前沿 AI 正在从「商业产品」的范畴，逐步滑向「管制品」的范畴。

这不是美国一家的趋势。一旦某个 AI 模型被证明具有战略级的安全攻防能力，它就不再只是一个你花 20 美元/月订阅的生产力工具了。它变成了一种需要「出口管制」「使用许可」「国籍审查」的敏感技术。

对普通人来说，这意味着一条你可能还没意识到的分界线正在形成：AI 的能力天花板不再只由技术进步速度决定，还由政策博弈的结果决定。

换句话说，未来你能用到的最强 AI，可能不是技术上最强的那个，而是政策允许你用的那个。

这就是 Mythos 这件事对你我的真正影响。它不是一个关于「AI 会不会毁灭人类」的远景预言——那种讨论太大太远，不可证伪，除了制造焦虑什么也做不了。它是一个正在此刻发生的、关于能力边界和准入规则的具体博弈。

这场博弈的结果，决定了你手里的 AI 是一把完整的瑞士军刀，还是一把被拆掉了几个刀片的阉割版。

编辑于 2026-06-27 12:53・广东

[![图片](https://pic2.zhimg.com/v2-4c5e37664ba8e10ebaec2db740a1f51a_bh.webp?source=d6434cab)\\
\\
懒人必备！豆包AI一句话生成PPT，思路清晰超专业\\
\\
查看详情输入主题，豆包一键生成PPT！支持在线编辑、生图换图，让你告别加班熬夜！ 查看详情\\
\\
![用户头像](https://pic3.zhimg.com/v2-e7769e27743e7b0bce6c1d6ffd256277_xl.webp?source=d6434cab)\\
\\
豆包的广告](http://www.doubao.com/download/desktop?ug_apk_token=NkJEo&ad_platform_id=zhihu_feed_lead&ug_callback_url=https%3A%2F%2Fsugar.zhihu.com%2Fplutus_adreaper_callback%3Fsi%3D4606b3eb-90a3-46ab-a68a-e336e92a519d%26os%3D3%26zid%3D1629%26zaid%3D3762874%26zcid%3D3762066%26cid%3D3762066%26event%3D__EVENTTYPE__%26value%3D__EVENTVALUE__%26ts%3D__TIMESTAMP__%26cts%3D__TS__%26mh%3D__MEMBERHASHID__%26adv%3D791278%26ocg%3D10%26cp%3D30000%26ocs%3D0%26aic%3D0%26atp%3D0%26ct%3D2%26ed%3DGiBNJgVzfCMmUW9XFyEvRA8xBGxJICwkOhh0FlwxKw1Gdx87VSAsMi9Cb0oDdj1dByRedwllKy0iVm9XFyU5WQ94CH0Kcmt5eRFmUQVheANYdx8lViYzJHMVdAtEbXypO-etgy6PgA%3D%3D&cb=https%3A%2F%2Fsugar.zhihu.com%2Fplutus_adreaper_callback%3Fsi%3D4606b3eb-90a3-46ab-a68a-e336e92a519d%26os%3D3%26zid%3D1629%26zaid%3D3762874%26zcid%3D3762066%26cid%3D3762066%26event%3D__EVENTTYPE__%26value%3D__EVENTVALUE__%26ts%3D__TIMESTAMP__%26cts%3D__TS__%26mh%3D__MEMBERHASHID__%26adv%3D791278%26ocg%3D10%26cp%3D30000%26ocs%3D0%26aic%3D0%26atp%3D0%26ct%3D2%26ed%3DGiBNJgVzfCMmUW9XFyEvRA8xBGxJICwkOhh0FlwxKw1Gdx87VSAsMi9Cb0oDdj1dByRedwllKy0iVm9XFyU5WQ94CH0Kcmt5eRFmUQVheANYdx8lViYzJHMVdAtEbXypO-etgy6PgA%3D%3D&ug_semver=v1.0.0&spu=biz%3D0%26ci%3D3762066%26si%3D6100adc5-a6d0-482d-82c2-8909447bf4e8%26ts%3D1783903125%26zid%3D1629)

​赞同 1​​1 条评论​收藏​喜欢

​分享

​申请转载​

​

暂无评论

关于作者

[![空熵](https://pic1.zhimg.com/v2-ceecbc28bad84379ae770f2686e68bc0_l.jpg?source=172ae18b)](https://www.zhihu.com/people/zui-ai-bao-zhilian)

[空熵](https://www.zhihu.com/people/zui-ai-bao-zhilian) ​![](https://pic1.zhimg.com/v2-4812630bc27d642f7cafcd6cdeca3d7a.jpg?source=88ceefae)

[回答](https://www.zhihu.com/people/zui-ai-bao-zhilian/answers) [文章](https://www.zhihu.com/people/zui-ai-bao-zhilian/posts) [关注者](https://www.zhihu.com/people/zui-ai-bao-zhilian/followers)

​关注他​发私信

大家都在搜

换一换

[6月新增新冠确诊7.9万例528 万](https://www.zhihu.com/search?q=6%E6%9C%88%E6%96%B0%E5%A2%9E%E6%96%B0%E5%86%A0%E7%A1%AE%E8%AF%8A7.9%E4%B8%87%E4%BE%8B&search_source=Trending&utm_content=search_hot&utm_medium=organic&utm_source=zhihu&type=content) 热

[鹿晗 司晓迪403 万](https://www.zhihu.com/search?q=%E9%B9%BF%E6%99%97+%E5%8F%B8%E6%99%93%E8%BF%AA&search_source=Trending&utm_content=search_hot&utm_medium=organic&utm_source=zhihu&type=content) 热

[沈阳暴雨366 万](https://www.zhihu.com/search?q=%E6%B2%88%E9%98%B3%E6%9A%B4%E9%9B%A8&search_source=Trending&utm_content=search_hot&utm_medium=organic&utm_source=zhihu&type=content) 新

[台风巴威深入内陆348 万](https://www.zhihu.com/search?q=%E5%8F%B0%E9%A3%8E%E5%B7%B4%E5%A8%81%E6%B7%B1%E5%85%A5%E5%86%85%E9%99%86&search_source=Trending&utm_content=search_hot&utm_medium=organic&utm_source=zhihu&type=content) 热

[隋坡差评餐厅老板逆天回怼338 万](https://www.zhihu.com/search?q=%E9%9A%8B%E5%9D%A1%E5%B7%AE%E8%AF%84%E9%A4%90%E5%8E%85%E8%80%81%E6%9D%BF%E9%80%86%E5%A4%A9%E5%9B%9E%E6%80%BC&search_source=Trending&utm_content=search_hot&utm_medium=organic&utm_source=zhihu&type=content) 热

[阿根廷3-1瑞士进4强329 万](https://www.zhihu.com/search?q=%E9%98%BF%E6%A0%B9%E5%BB%B73-1%E7%91%9E%E5%A3%AB%E8%BF%9B4%E5%BC%BA&search_source=Trending&utm_content=search_hot&utm_medium=organic&utm_source=zhihu&type=content)

[台风巴威登陆329 万](https://www.zhihu.com/search?q=%E5%8F%B0%E9%A3%8E%E5%B7%B4%E5%A8%81%E7%99%BB%E9%99%86&search_source=Trending&utm_content=search_hot&utm_medium=organic&utm_source=zhihu&type=content)

[长沙通报体育局员工恶意霸占车位302 万](https://www.zhihu.com/search?q=%E9%95%BF%E6%B2%99%E9%80%9A%E6%8A%A5%E4%BD%93%E8%82%B2%E5%B1%80%E5%91%98%E5%B7%A5%E6%81%B6%E6%84%8F%E9%9C%B8%E5%8D%A0%E8%BD%A6%E4%BD%8D&search_source=Trending&utm_content=search_hot&utm_medium=organic&utm_source=zhihu&type=content)

[英格兰2-1淘汰挪威296 万](https://www.zhihu.com/search?q=%E8%8B%B1%E6%A0%BC%E5%85%B02-1%E6%B7%98%E6%B1%B0%E6%8C%AA%E5%A8%81&search_source=Trending&utm_content=search_hot&utm_medium=organic&utm_source=zhihu&type=content)

[长征十号乙火箭回收成功285 万](https://www.zhihu.com/search?q=%E9%95%BF%E5%BE%81%E5%8D%81%E5%8F%B7%E4%B9%99%E7%81%AB%E7%AE%AD%E5%9B%9E%E6%94%B6%E6%88%90%E5%8A%9F&search_source=Trending&utm_content=search_hot&utm_medium=organic&utm_source=zhihu&type=content)

_想来知乎工作？请发送邮件到 jobs@zhihu.com_

打开知乎App

在「我的页」右上角打开扫一扫

其他扫码方式：微信

下载知乎App

无障碍模式

验证码登录

密码登录

[开通机构号](https://zhuanlan.zhihu.com/org/signup)

获取短信验证码

忘记密码

登录/注册

其他方式登录

未注册手机验证后自动登录，注册即代表同意 [《知乎协议》](https://www.zhihu.com/term/zhihu-terms) [《隐私保护指引》](https://www.zhihu.com/term/privacy)

扫码下载知乎 App

关闭二维码

打开知乎App

在「我的页」右上角打开扫一扫

其他扫码方式：微信

下载知乎App

无障碍模式

验证码登录

密码登录

[开通机构号](https://zhuanlan.zhihu.com/org/signup)

获取短信验证码

忘记密码

登录/注册

其他方式登录

未注册手机验证后自动登录，注册即代表同意 [《知乎协议》](https://www.zhihu.com/term/zhihu-terms) [《隐私保护指引》](https://www.zhihu.com/term/privacy)

扫码下载知乎 App

关闭二维码