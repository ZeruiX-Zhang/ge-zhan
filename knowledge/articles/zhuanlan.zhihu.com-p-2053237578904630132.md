![](https://zhuanlan.zhihu.com/p/2053237578904630132)

> "AI 从聊天转向做事"——2026 年你几乎在每篇行业文章里都能读到这句话。[Gartner](https://zhida.zhihu.com/search?content_id=277611145&content_type=Article&match_order=1&q=Gartner&zd_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJ6aGlkYV9zZXJ2ZXIiLCJleHAiOjE3ODQwNzU5MDQsInEiOiJHYXJ0bmVyIiwiemhpZGFfc291cmNlIjoiZW50aXR5IiwiY29udGVudF9pZCI6Mjc3NjExMTQ1LCJjb250ZW50X3R5cGUiOiJBcnRpY2xlIiwibWF0Y2hfb3JkZXIiOjEsInpkX3Rva2VuIjpudWxsfQ.EWriID8_0anyyPti-V1xYMBb6wuHEFyy3uTaV67zac8&zhida_source=entity) 预测年底前 40% 的企业应用会集成任务型 AI agent，而 2025 年这个数字还不到 5%。一年八倍，速度惊人。

但几乎所有人都把因果搞反了。

主流叙事是这样的：用户发现 AI 光聊天不够用 → 提出更高要求 → 厂商响应需求 → 模型开始"做事"。听上去很合理，也很符合"市场驱动创新"的直觉。

问题是，2023 年的用户也想让 AI 帮自己干活。那时候为什么没人嫌 ChatGPT "只会聊天"？不是因为用户没需求，而是因为他们根本不知道 AI 还能干别的。 **需求不是自己长出来的，是被演示出来的。**

![](https://picx.zhimg.com/v2-65173b3edcf5d184893f4fbbe99072e3_1440w.jpg)

### 到底是谁先动的

把过去三年的技术发布按时间排，答案很清楚：是供给侧先完成了一组关键能力的突破，用户才产生了"AI 应该帮我做事"的期待。

2023 年 6 月，[OpenAI](https://zhida.zhihu.com/search?content_id=277611145&content_type=Article&match_order=1&q=OpenAI&zd_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJ6aGlkYV9zZXJ2ZXIiLCJleHAiOjE3ODQwNzU5MDQsInEiOiJPcGVuQUkiLCJ6aGlkYV9zb3VyY2UiOiJlbnRpdHkiLCJjb250ZW50X2lkIjoyNzc2MTExNDUsImNvbnRlbnRfdHlwZSI6IkFydGljbGUiLCJtYXRjaF9vcmRlciI6MSwiemRfdG9rZW4iOm51bGx9.Wqg2U80qO5pnsmtJyI0uC6c5jjY8uqCWicFueEQfFqk&zhida_source=entity) 上线 function calling——模型第一次能调用外部函数，不再只是生成文字。同年 7 月，[Code Interpreter](https://zhida.zhihu.com/search?content_id=277611145&content_type=Article&match_order=1&q=Code+Interpreter&zd_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJ6aGlkYV9zZXJ2ZXIiLCJleHAiOjE3ODQwNzU5MDQsInEiOiJDb2RlIEludGVycHJldGVyIiwiemhpZGFfc291cmNlIjoiZW50aXR5IiwiY29udGVudF9pZCI6Mjc3NjExMTQ1LCJjb250ZW50X3R5cGUiOiJBcnRpY2xlIiwibWF0Y2hfb3JkZXIiOjEsInpkX3Rva2VuIjpudWxsfQ.BxrVQcBWPCVi9O9sw9rMs_9gd-Vmp2sNe5its0EFzl0&zhida_source=entity) 开放：模型能自己写代码、跑代码、看结果、发现错了再改。11 月 DevDay，[Assistants API](https://zhida.zhihu.com/search?content_id=277611145&content_type=Article&match_order=1&q=Assistants+API&zd_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJ6aGlkYV9zZXJ2ZXIiLCJleHAiOjE3ODQwNzU5MDQsInEiOiJBc3Npc3RhbnRzIEFQSSIsInpoaWRhX3NvdXJjZSI6ImVudGl0eSIsImNvbnRlbnRfaWQiOjI3NzYxMTE0NSwiY29udGVudF90eXBlIjoiQXJ0aWNsZSIsIm1hdGNoX29yZGVyIjoxLCJ6ZF90b2tlbiI6bnVsbH0.xl74P71gxfvmjooC-2ir6HmlnjQaN9EY_bWz38US0qw&zhida_source=entity) 把 function calling、代码执行、文件检索打包成一套开发工具。

注意这个节点。2023 年底之前，"AI 做事"在技术上是不可能的。不是模型不想做，是手脚被绑着——没有调用外部工具的能力，没有执行代码的沙箱，没有读取文件的接口。

2024 年是这些能力从"实验室"走向"可用"的一年。[Claude](https://zhida.zhihu.com/search?content_id=277611145&content_type=Article&match_order=1&q=Claude&zd_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJ6aGlkYV9zZXJ2ZXIiLCJleHAiOjE3ODQwNzU5MDQsInEiOiJDbGF1ZGUiLCJ6aGlkYV9zb3VyY2UiOiJlbnRpdHkiLCJjb250ZW50X2lkIjoyNzc2MTExNDUsImNvbnRlbnRfdHlwZSI6IkFydGljbGUiLCJtYXRjaF9vcmRlciI6MSwiemRfdG9rZW4iOm51bGx9.4XIxDen1JnrLKBMsqOkByWv7HnhTbVg8rhHIsOTs2Zo&zhida_source=entity) 的 tool use 在全系列正式可用；OpenAI 的 Structured Outputs 让工具调用的参数准确率跳到了接近 100%；[Anthropic](https://zhida.zhihu.com/search?content_id=277611145&content_type=Article&match_order=1&q=Anthropic&zd_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJ6aGlkYV9zZXJ2ZXIiLCJleHAiOjE3ODQwNzU5MDQsInEiOiJBbnRocm9waWMiLCJ6aGlkYV9zb3VyY2UiOiJlbnRpdHkiLCJjb250ZW50X2lkIjoyNzc2MTExNDUsImNvbnRlbnRfdHlwZSI6IkFydGljbGUiLCJtYXRjaF9vcmRlciI6MSwiemRfdG9rZW4iOm51bGx9.KRBbcN9GAB1ibxY_jma3nwIBf4lQHVQYbyYYwn7k2D8&zhida_source=entity) 发布了 Computer Use，模型开始能直接操作桌面；同年 11 月，[Model Context Protocol](https://zhida.zhihu.com/search?content_id=277611145&content_type=Article&match_order=1&q=Model+Context+Protocol&zd_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJ6aGlkYV9zZXJ2ZXIiLCJleHAiOjE3ODQwNzU5MDQsInEiOiJNb2RlbCBDb250ZXh0IFByb3RvY29sIiwiemhpZGFfc291cmNlIjoiZW50aXR5IiwiY29udGVudF9pZCI6Mjc3NjExMTQ1LCJjb250ZW50X3R5cGUiOiJBcnRpY2xlIiwibWF0Y2hfb3JkZXIiOjEsInpkX3Rva2VuIjpudWxsfQ.kINFBnIF_HAlM0478Yj5hZZ7s33g5XDVp49Vo_VY1kQ&zhida_source=entity)（MCP）开源，给 AI 连接外部工具建立了一个统一标准。

2025 年这些能力开始产品化。Claude Code 让模型能直接操作代码仓库；OpenAI 宣布全面支持 MCP；百万级 token 上下文成为标配。截至年底，MCP 生态已有超过一万个第三方服务器，被主流 IDE 和 AI 产品集成。

2026 年，"做事"从开发者工具变成消费级产品。Claude 的 Connectors 让普通用户在聊天界面内直接操作 Slack、Figma；Cowork 让模型读写你电脑上的文件；[GPT-5.5](https://zhida.zhihu.com/search?content_id=277611145&content_type=Article&match_order=1&q=GPT-5.5&zd_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJ6aGlkYV9zZXJ2ZXIiLCJleHAiOjE3ODQwNzU5MDQsInEiOiJHUFQtNS41IiwiemhpZGFfc291cmNlIjoiZW50aXR5IiwiY29udGVudF9pZCI6Mjc3NjExMTQ1LCJjb250ZW50X3R5cGUiOiJBcnRpY2xlIiwibWF0Y2hfb3JkZXIiOjEsInpkX3Rva2VuIjpudWxsfQ.XV657DV6rWX7FJddnNa6km19LNw1yYmuZym1BXwd650&zhida_source=entity) 把百万上下文、function calling、MCP、computer use 全部打包进一个模型。

这条时间线的因果方向只有一个： **先有技术能力过线，然后厂商演示给用户看，用户才意识到"原来 AI 可以这样"，最后这个期待变成了对所有厂商的新要求。**

这跟 iPhone 是一个逻辑。2007 年之前没有人"需要"一块能滑动的触摸屏。乔布斯在发布会上演示了它，用户摸到之后才产生了期待，然后这个期待变成了整个手机行业的最低标准。需求是真实的，但它是被供给创造出来的。

![](https://pic3.zhimg.com/v2-4bb1517a2509193628958aeb5fc507c2_1440w.jpg)

### 回不去了

这个转向不是潮流，是棘轮。

棘轮效应的意思是：齿轮只能往一个方向转，卡住就退不回来了。用在这里：用户一旦体验过 agent 级别的能力——模型帮你改代码、跑测试、调 API、改完之后自己检查——再回到"你提问题，AI 给你一段文字"的模式，体验上是降级。就像用过智能手机的人不会主动回去用功能机，不是功能机坏了，而是你的期望基准线被永久抬高了。

厂商端也一样。当 Anthropic 演示了 Claude 能直接操作电脑上的文件，OpenAI 就不可能不跟进——否则在用户眼里你就是"那个只会聊天的"。一旦有一家把"做事"变成了产品，其他家不跟就等于承认自己是上一代。这是竞争动力学层面的锁定：不是某家公司的战略选择，而是整个市场的结构性力量。

Gartner 的五阶段演进路线也指向同一个结论：2025 年几乎所有企业应用会内置 AI 助手，2026 年 40% 进化到任务型 agent，2027 年 agent 之间开始协作，2028 年跨应用的 agent 生态形成，2029 年一半知识工作者需要掌握管理 agent 的新技能。每一级都建立在上一级之上，没有哪一级能独立退回。

![](https://pic4.zhimg.com/v2-60280e8f14b7dcced62fe8ffb1746245_1440w.jpg)

## 但别被数字骗了

79% 的企业声称已经在用 AI agent。听上去很普及。

实际跑在生产环境的只有 11%。

这个落差才是你需要关注的。"用 AI agent"可以是在官网挂了个聊天机器人，也可以是让 agent 自动处理客户退款流程。前者叫"贴了个标签"，后者才叫"落地了"。大多数企业还在前者。

Agent 落地难，核心原因不是模型不够聪明，而是 agent 的失败模式跟传统软件不一样： **它会静默失败**。传统软件出错会报错、崩溃、停下来。Agent 不会。它会很自信地把错误的结果交给你，而且因为它的输出看起来"像那么回事"，你很可能不会发现。

更要命的是 agent 做的是连锁操作。它改了文件 A，基于 A 的结果去改 B，再基于 B 去调 C。如果 A 就错了，B 和 C 都在错误基础上继续，而你可能到 C 才反应过来。

## 这对你意味着什么

如果你现在想把 AI 从"聊天工具"升级成"做事工具"，最关键的判断标准不是"这个任务简不简单"，而是：

**你能不能在 30 秒内判断它做得对不对？**

能快速验证的任务——改格式、写初稿、跑数据清洗脚本、生成模板——放心外包。不能快速验证的——涉及专业判断的决策、需要跨系统校验的操作、改完之后不容易发现改了什么的文件——暂时别放手。

与其追"哪个模型最强"，不如在你的工作流里找到那些"AI 做、我 30 秒内验证"的环节,把它们一个一个交出去。这比一次性切换到最贵的 agent 产品更安全，也更可持续。

另外三条实操原则：

**找领域内已经被验证过的产品，不要当第一批小白鼠。** Agent 在代码领域（Claude Code、Cursor）已经被大量开发者验证过，成熟度远高于其他场景。如果你想体验"AI 做事"，从代码辅助或文档处理入手，风险最低。

**确保每一步可回滚。** Agent 做连锁操作时，你需要的不是最后能"撤销"，而是在每一步之间有检查点。用 Git 管理代码变更、用版本历史管理文档修改、在 agent 修改之前手动保存一份快照——这些不是多余的，是必须的。

**让 AI 只改局部,别一次性交出整个项目。** 把大任务拆成小的独立模块，每个模块单独交给 agent，做完检查再进入下一个。这样即使某个模块出错，影响范围可控，不会污染整个项目。

![](https://picx.zhimg.com/v2-089680abec2dab01c3f90214f1de1d25_1440w.jpg)

### 最后

"AI 从聊天转向做事"不是一句行业口号，而是供给侧技术能力过线之后的结构性转向。这个方向是单行道。

但"方向不可逆"不等于"现在就该 all in"。79% 采用率和 11% 生产率之间的鸿沟说明，大多数人还没搞清楚怎么用。弄清楚你的哪些工作环节能被 30 秒验证，从那里开始，比追着发布会和排行榜跑要靠谱得多。

_本文事实核对至 2026 年 6 月 24 日，技术发布节点均基于官方来源。三个月后部分版本号可能过期，但供给创造需求的因果链不会变。_

编辑于 2026-06-24 10:10・广东

[![图片](https://pic2.zhimg.com/v2-4c5e37664ba8e10ebaec2db740a1f51a_bh.webp?source=d6434cab)\\
\\
懒人必备！豆包AI一句话生成PPT，思路清晰超专业\\
\\
输入主题，豆包一键生成PPT！支持在线编辑、生图换图，让你告别加班熬夜！查看详情输入主题，豆包一键生成PPT！支持在线编辑、生图换图，让你告别加班熬夜！ 查看详情\\
\\
![用户头像](https://pic3.zhimg.com/v2-e7769e27743e7b0bce6c1d6ffd256277_xl.webp?source=d6434cab)\\
\\
豆包的广告](http://www.doubao.com/download/desktop?ug_apk_token=NkJEo&ad_platform_id=zhihu_feed_lead&ug_callback_url=https%3A%2F%2Fsugar.zhihu.com%2Fplutus_adreaper_callback%3Fsi%3D277af0a9-58cd-444a-ba44-1ff6eed83b69%26os%3D3%26zid%3D1629%26zaid%3D3762874%26zcid%3D3762066%26cid%3D3762066%26event%3D__EVENTTYPE__%26value%3D__EVENTVALUE__%26ts%3D__TIMESTAMP__%26cts%3D__TS__%26mh%3D__MEMBERHASHID__%26adv%3D791278%26ocg%3D10%26cp%3D30000%26ocs%3D0%26aic%3D0%26atp%3D0%26ct%3D2%26ed%3DGiBNJgVzfCMmUW9XFyEvRA8xBGxJICwkOhh0FlwxKw1Gdx87VSAsMi9Cb0oDdj1dByRedwllKy0iVm9XFyU5WQ94CH0Kcmt5eRFmUQVheANYdx8lViYzJHMVdAtEbXypO-etgy6PgA%3D%3D&cb=https%3A%2F%2Fsugar.zhihu.com%2Fplutus_adreaper_callback%3Fsi%3D277af0a9-58cd-444a-ba44-1ff6eed83b69%26os%3D3%26zid%3D1629%26zaid%3D3762874%26zcid%3D3762066%26cid%3D3762066%26event%3D__EVENTTYPE__%26value%3D__EVENTVALUE__%26ts%3D__TIMESTAMP__%26cts%3D__TS__%26mh%3D__MEMBERHASHID__%26adv%3D791278%26ocg%3D10%26cp%3D30000%26ocs%3D0%26aic%3D0%26atp%3D0%26ct%3D2%26ed%3DGiBNJgVzfCMmUW9XFyEvRA8xBGxJICwkOhh0FlwxKw1Gdx87VSAsMi9Cb0oDdj1dByRedwllKy0iVm9XFyU5WQ94CH0Kcmt5eRFmUQVheANYdx8lViYzJHMVdAtEbXypO-etgy6PgA%3D%3D&ug_semver=v1.0.0&spu=biz%3D0%26ci%3D3762066%26si%3Df0fba6d3-f885-430c-8dcc-8fbd2f286508%26ts%3D1783903105%26zid%3D1629)

​赞同 1​​添加评论​收藏​喜欢

​分享

​申请转载​

​

![](https://pic1.zhimg.com/v2-d41c2ceaed8f51999522f903672a521f_l.jpeg)

未登录用户

​​

![爱](https://pic1.zhimg.com/v2-0942128ebfe78f000e84339fbb745611.png)![害羞](https://pic4.zhimg.com/v2-52f8c87376792e927b6cf0896b726f06.png)![酷](https://pic4.zhimg.com/v2-c96dd18b15beb196b2daba95d26d9b1c.png)![大笑](https://pic1.zhimg.com/v2-3ac403672728e5e91f5b2d3c095e415a.png)![发呆](https://pic2.zhimg.com/v2-7f09d05d34f03eab99e820014c393070.png)

​同时发布到想法

发布

还没有评论，发表第一个评论吧

关于作者

[![空熵](https://picx.zhimg.com/v2-ceecbc28bad84379ae770f2686e68bc0_l.jpg?source=32738c0c&needBackground=1)](https://www.zhihu.com/people/zui-ai-bao-zhilian)

[空熵](https://www.zhihu.com/people/zui-ai-bao-zhilian) ​![](https://pic1.zhimg.com/v2-4812630bc27d642f7cafcd6cdeca3d7a.jpg?source=88ceefae)

[回答\\
\\
**18**](https://www.zhihu.com/people/zui-ai-bao-zhilian/answers) [文章\\
\\
**8**](https://www.zhihu.com/people/zui-ai-bao-zhilian/posts) [关注者\\
\\
**2**](https://www.zhihu.com/people/zui-ai-bao-zhilian/followers)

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

[![广告](https://pica.zhimg.com/v2-d969dbf984d10b87e0e5602c4da93629_720w.webp?source=d6434cab)](https://click.aliyun.com/m/20000000464/?spu=biz%3D0%26ci%3D3770691%26si%3D40b2abfa-bb38-4755-9b61-10dbac980cf8%26ts%3D1783903106%26zid%3D6001)

### 推荐阅读

[**AI发展到最后人类该怎么办？** \\
\\
先说结论，人类这个物种将会彻底退出历史舞台。就像当年恐龙灭绝给哺乳动物（人类）让出生存空间一样。人类将会彻底成为地球文明历史中的一笔辉煌。但是将来，地球将由AI主导，走向下一个文…\\
\\
NicolasGUO](https://zhuanlan.zhihu.com/p/24118864646) [**你是被AI平均掉，还是被AI放大？** \\
\\
你比我更了解我——这是我对AI的认识转变的关键，AI与人的关系是互补而非替代。这几天集中和AI讨论了一些个人问题，包括工作、学习、投资。 过去，我对AI带有防御心理。我感觉AI的发展会带…\\
\\
未名IAMF](https://zhuanlan.zhihu.com/p/2018388175983228167) [![AI将把人类带向何方？](https://picx.zhimg.com/v2-73e4028f48f676a556be4acec588e4d3_250x0.jpg?source=172ae18b)**AI将把人类带向何方？** \\
\\
醉卧CBD](https://zhuanlan.zhihu.com/p/2036492019527328796) [**AI时代，留给我们准备的时间只剩3到5年了** \\
\\
最近看《预测之书》和菜头老师提出了一个概念，叫 AI 缓冲期。他说，未来 3 到 5 年，也就是大约 1000 天到 1500 天之内，AI 会给我们的工作和生活带来实质性的重大改变。 听起来有点抽象？…\\
\\
非著名程序员](https://zhuanlan.zhihu.com/p/1992227209692353205)

_想来知乎工作？请发送邮件到 jobs@zhihu.com_

打开知乎App

在「我的页」右上角打开扫一扫

![](https://picx.zhimg.com/v2-9e41ea16bdfbe9cf4896617ecad5b4ca.png)

其他扫码方式：微信

下载知乎App

无障碍模式

验证码登录

密码登录

[开通机构号](https://zhuanlan.zhihu.com/org/signup)

中国 +86

获取短信验证码

忘记密码

登录/注册

其他方式登录

未注册手机验证后自动登录，注册即代表同意 [《知乎协议》](https://www.zhihu.com/term/zhihu-terms) [《隐私保护指引》](https://www.zhihu.com/term/privacy)

扫码下载知乎 App

关闭二维码

打开知乎App

在「我的页」右上角打开扫一扫

![](https://picx.zhimg.com/v2-9e41ea16bdfbe9cf4896617ecad5b4ca.png)

其他扫码方式：微信

下载知乎App

无障碍模式

验证码登录

密码登录

[开通机构号](https://zhuanlan.zhihu.com/org/signup)

中国 +86

获取短信验证码

忘记密码

登录/注册

其他方式登录

未注册手机验证后自动登录，注册即代表同意 [《知乎协议》](https://www.zhihu.com/term/zhihu-terms) [《隐私保护指引》](https://www.zhihu.com/term/privacy)

扫码下载知乎 App

关闭二维码