![](https://zhuanlan.zhihu.com/p/2053508509988345838)

![AI 的"注意力"也会涣散？一个心理学实验揭开了大模型的结构性短板](https://picx.zhimg.com/v2-c7a7ad3fb012090e2501b407cd1b9691_720w.jpg?source=172ae18b)

> 你有没有遇到过这种情况——
>
> 和 AI 聊了十几轮之后，它突然开始说废话、丢掉你之前给的指令、甚至前后矛盾。你可能觉得是自己 prompt 没写好，或者「对话太长了，该开个新的了」。
>
> 你的直觉是对的。但原因比你想的更根本。
>
> **它不是「累了」，而是从一开始就没装那个零件。**

## 「[上下文窗口](https://zhida.zhihu.com/search?content_id=277667505&content_type=Article&match_order=1&q=%E4%B8%8A%E4%B8%8B%E6%96%87%E7%AA%97%E5%8F%A3&zd_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJ6aGlkYV9zZXJ2ZXIiLCJleHAiOjE3ODQwNzU5MjUsInEiOiLkuIrkuIvmlofnqpflj6MiLCJ6aGlkYV9zb3VyY2UiOiJlbnRpdHkiLCJjb250ZW50X2lkIjoyNzc2Njc1MDUsImNvbnRlbnRfdHlwZSI6IkFydGljbGUiLCJtYXRjaF9vcmRlciI6MSwiemRfdG9rZW4iOm51bGx9.Wy0VFrxW7rN-WWcQfxj6NmUWmUanMBmCuQMjMCMwV0U&zhida_source=entity) 100 万 token」 ≠ 它真能用好这么长

![](https://pic2.zhimg.com/v2-365be668e0f786890bc3b315ebf1240f_1440w.jpg)

「上下文窗口 100 万 token」是今年所有大模型厂商的核心卖点。窗口越大，AI 就越强——对吗？

不对。窗口大，只代表它装得下这么多信息。 **装得下和用得好，是两件完全不同的事。**

2026 年 6 月，纽约城市大学的研究者 Suketu Patel 等人做了一件简单又残忍的事：给 GPT-4o、Claude 3.5 Sonnet 等顶级模型做了一个心理学实验。

这个实验叫 **[Stroop 测试](https://zhida.zhihu.com/search?content_id=277667505&content_type=Article&match_order=1&q=Stroop+%E6%B5%8B%E8%AF%95&zd_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJ6aGlkYV9zZXJ2ZXIiLCJleHAiOjE3ODQwNzU5MjUsInEiOiJTdHJvb3Ag5rWL6K-VIiwiemhpZGFfc291cmNlIjoiZW50aXR5IiwiY29udGVudF9pZCI6Mjc3NjY3NTA1LCJjb250ZW50X3R5cGUiOiJBcnRpY2xlIiwibWF0Y2hfb3JkZXIiOjEsInpkX3Rva2VuIjpudWxsfQ.xa6R3-tIcOS6N_lz5Q89Ur2k50BZp6c4RPCq_e-GbUE&zhida_source=entity)**，在人类心理学里已经用了 90 年。它专门测一个能力： **当你的自动反应和你该做的事情打架时，你能不能压住反射，坚持执行指令。**

方法很简单：给模型看一张图，上面写着颜色词——比如「红」「蓝」「绿」——但这些字的 **墨水颜色** 和词义不一样。比如「红」这个字是用蓝色墨水写的。任务是：说出墨水的颜色，不要读那个字。

人做这个测试会慢一拍，但基本能做对。AI 呢？

<!\-\- 配图：Stroop 测试准确率崩塌曲线 -->

**5 个词的时候，GPT-4o 准确率 91%。正常。**

**10 个词，57%。开始崩。**

**40 个词，15%。几乎全错。**

Claude 3.5 Sonnet 稍好一点，20 个词以内都还稳定，但到了 40 个词，一样崩到 24%。

注意一个关键事实： **40 个 token 对这些模型来说根本不算什么**——它们日常处理十万级 token。这个崩溃发生在连「算力不够」这个借口都用不上的量级。

那问题到底出在哪？

## 人脑有个「刹车」，[Transformer](https://zhida.zhihu.com/search?content_id=277667505&content_type=Article&match_order=1&q=Transformer&zd_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJ6aGlkYV9zZXJ2ZXIiLCJleHAiOjE3ODQwNzU5MjUsInEiOiJUcmFuc2Zvcm1lciIsInpoaWRhX3NvdXJjZSI6ImVudGl0eSIsImNvbnRlbnRfaWQiOjI3NzY2NzUwNSwiY29udGVudF90eXBlIjoiQXJ0aWNsZSIsIm1hdGNoX29yZGVyIjoxLCJ6ZF90b2tlbiI6bnVsbH0.tzMEERJoNJaNuj2h7_RY1-ENFeP53PvXVBeCzotHTcE&zhida_source=entity) 没有

![](https://pic3.zhimg.com/v2-cbcc6bd9286dd9d25a6757d2e1f2438c_1440w.jpg)

要理解这件事，你只需要知道一个关键区别。

### 人脑怎么做到的

心理学里有个概念叫 **[执行控制](https://zhida.zhihu.com/search?content_id=277667505&content_type=Article&match_order=1&q=%E6%89%A7%E8%A1%8C%E6%8E%A7%E5%88%B6&zd_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJ6aGlkYV9zZXJ2ZXIiLCJleHAiOjE3ODQwNzU5MjUsInEiOiLmiafooYzmjqfliLYiLCJ6aGlkYV9zb3VyY2UiOiJlbnRpdHkiLCJjb250ZW50X2lkIjoyNzc2Njc1MDUsImNvbnRlbnRfdHlwZSI6IkFydGljbGUiLCJtYXRjaF9vcmRlciI6MSwiemRfdG9rZW4iOm51bGx9.auqeAwsTuMhOcCumdCYYfS6XsF1Ou--YrsXR2J7ddWI&zhida_source=entity)**（executive control）。简单说，当你的自动反应（读那个字）和当前任务（说墨水颜色）打架时，大脑有专门的一套机制来做三件事：

1. **发现冲突**——「我想读的字和我该报的颜色不一样」
2. **压住自动反应**——「忍住，别读」
3. **把注意力强制拉回正确任务**——「报颜色」

你越练越好。这就是为什么成年人做 Stroop 测试比小孩强——刹车系统是可以越练越灵的。

### Transformer 缺了什么

Transformer 的 [attention 机制](https://zhida.zhihu.com/search?content_id=277667505&content_type=Article&match_order=1&q=attention+%E6%9C%BA%E5%88%B6&zd_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJ6aGlkYV9zZXJ2ZXIiLCJleHAiOjE3ODQwNzU5MjUsInEiOiJhdHRlbnRpb24g5py65Yi2IiwiemhpZGFfc291cmNlIjoiZW50aXR5IiwiY29udGVudF9pZCI6Mjc3NjY3NTA1LCJjb250ZW50X3R5cGUiOiJBcnRpY2xlIiwibWF0Y2hfb3JkZXIiOjEsInpkX3Rva2VuIjpudWxsfQ.DewunQJyZVkkRPkBRGsfD-diHCwsmc11QIiiNfVxl30&zhida_source=entity)——就是你每天在用的 ChatGPT、Claude、Gemini 背后的核心引擎—— **没有上面这个刹车**。

它的注意力本质上是一束 **总亮度固定的聚光灯**。需要「注意」的东西越多，这束光就摊得越薄。

- 照 5 个 token 时，96% 的光能集中在对的那个上。清晰、准确。
- 照 5000 个 token 时，几千个无关信息每个偷一点点光，有效信号就被淹没了。

更要命的是：它 **没有一个独立的零件** 负责说「我这个自动反应和指令冲突了，得压住它」。

所以当负载上来、指令信号被稀释，训练数据里更强的习惯——「读词」在训练数据里出现的频率远远高于「认颜色」——就直接盖过了指令。

这里有一个非常戳的细节。在实验中，模型在没有收到任何指令的情况下，能 **自己认出**「这是 Stroop 范式」，还能准确描述任务规则。但同一份 10 词的列表，照样做错。

**「认得这是什么任务」 ≠ 「能调动控制把它做对」。**

知道规则和执行规则，是两个完全不同的能力。后者需要一个 Transformer 至今没有装上的零件。

## 「绕过」和「修好」是两件事——而这个区别会长期存在

你可能会问：那现在那些让 AI 「一步一步想」的技巧、把大任务拆成小步骤的 Agent 编排、各种记忆模块——这些不就是在补这个缺件吗？

是的。但有一个关键区别： **这些方法全部「住在盒子外面」。**

它们没有改动 attention 内部怎么算——softmax 还是那个 softmax，聚光灯还是那束聚光灯。它们只是在输入输出层做了重新安排：把大问题拆小、把步骤摊开、把中间结果存起来。

它们确实能把问题「补」到够用。但有三个尾巴甩不掉：

1. **有延迟和成本**——拆步骤意味着多次调用，耗时耗钱。
2. **不能泛化**——对「可拆」的任务好使；碰到需要在长程维持一条约束的全局性冲突（比如保持人设一致、在整篇文章里守住某个立场），拆不开。
3. **自信地错**——模型在这种失败模式下不会举手说「我不确定」。它会自信地给你一个错误答案。你没法靠它自己报不确定来过滤。

**为什么不从根上改？不是不能，是换不动。**

学术界确实有方向——让 softmax 在长序列里保持尖锐、在模型内部加入冲突监控模块、打破固定计算深度。但整条产业链——NVIDIA 的 [CUDA 生态](https://zhida.zhihu.com/search?content_id=277667505&content_type=Article&match_order=1&q=CUDA+%E7%94%9F%E6%80%81&zd_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJ6aGlkYV9zZXJ2ZXIiLCJleHAiOjE3ODQwNzU5MjUsInEiOiJDVURBIOeUn-aAgSIsInpoaWRhX3NvdXJjZSI6ImVudGl0eSIsImNvbnRlbnRfaWQiOjI3NzY2NzUwNSwiY29udGVudF90eXBlIjoiQXJ0aWNsZSIsIm1hdGNoX29yZGVyIjoxLCJ6ZF90b2tlbiI6bnVsbH0.pU75kbtMi0WlbMQbp4Fl8066EUGh5EDa7Hd31fpnkRE&zhida_source=entity)、所有训练框架的底层优化、几十万张卡的集群调度——全是围着当前 Transformer 架构长出来的。

这是千亿美元级别的沉没成本。不是技术上改不了，是产业上换不动。小修（在已有架构上微调）能做；大改（换一套根本不同的注意力机制）要推倒重来，而且现有的权重数据也无法直接复用。

所以在可预见的未来， **「补」是主旋律，「修」是远期赌注**。

## 知道了机制，今天就能改三个习惯

![](https://picx.zhimg.com/v2-a4552d9687d1380192820ac547dee541_1440w.jpg)

下面三条不是「注意一下」的建议，而是直接从机制推出来的操作规则。

### 规则一：一个 prompt 只放一个目标

你给的方向越多，聚光灯摊得越薄。「帮我分析竞品 \+ 写文案 \+ 做预算」塞在一个 prompt 里，就是在要求一束固定亮度的光同时照三面墙。

**拆开问。每个 prompt 一个明确目标。**

### 规则二：方向一变，就开新对话

旧上下文里的指令残留会和新指令打架——这就是 Stroop 效应的日常版。你在第 5 轮说「要正式一点」，第 15 轮又说「轻松口语化」，对模型来说，两条互相矛盾的指令同时在上下文里竞争它的注意力。

**别在旧对话里打补丁。换一个干净的上下文。**

### 规则三：前 3–5 轮用来对焦，别急着要长输出

你和 AI 的前几轮对话，不是在「用」它，是在帮它 **对焦聚光灯**。先用短回合把你到底要什么锁死——确认主题、定好范围、敲定口径——然后再让它写长输出。

**先对焦，再展开。**

## 写在最后

下次 AI 在长对话里「变傻」的时候，别急着怪自己 prompt 没写好。

它确实有一个结构性的短板——一个从架构设计那天起就没装上的零件。好消息是，知道了机制，你今天就能绕过它。坏消息是，「绕过」和「修好」是两件事。

而这个区别，会在很长一段时间内存在。

**参考文献**

Patel, S. C., Wang, H., & Fan, J. (2026). Deficient executive control in transformer attention. _PNAS Nexus_, 5(6), pgag149. DOI: 10.1093/pnasnexus/pgag149

编辑于 2026-06-25 04:09・广东

[注意力](https://www.zhihu.com/topic/19569283)

[AI技术](https://www.zhihu.com/topic/20106982)

[![图片](https://pic2.zhimg.com/v2-4c5e37664ba8e10ebaec2db740a1f51a_bh.webp?source=d6434cab)\\
\\
懒人必备！豆包AI一句话生成PPT，思路清晰超专业\\
\\
输入主题，豆包一键生成PPT！支持在线编辑、生图换图，让你告别加班熬夜！查看详情输入主题，豆包一键生成PPT！支持在线编辑、生图换图，让你告别加班熬夜！ 查看详情\\
\\
![用户头像](https://pic3.zhimg.com/v2-e7769e27743e7b0bce6c1d6ffd256277_xl.webp?source=d6434cab)\\
\\
豆包的广告](http://www.doubao.com/download/desktop?ug_apk_token=NkJEo&ad_platform_id=zhihu_feed_lead&ug_callback_url=https%3A%2F%2Fsugar.zhihu.com%2Fplutus_adreaper_callback%3Fsi%3Dc51910bc-97a8-41b3-acf3-507fad2b3b37%26os%3D3%26zid%3D1629%26zaid%3D3762874%26zcid%3D3762066%26cid%3D3762066%26event%3D__EVENTTYPE__%26value%3D__EVENTVALUE__%26ts%3D__TIMESTAMP__%26cts%3D__TS__%26mh%3D__MEMBERHASHID__%26adv%3D791278%26ocg%3D10%26cp%3D30000%26ocs%3D0%26aic%3D0%26atp%3D0%26ct%3D2%26ed%3DGiBNJgVzfCMmUW9XFyEvRA8xBGxJICwkOhh0FlwxKw1Gdx87VSAsMi9Cb0oDdj1dByRedw1lKy0iVm9XFyU5WQ94CH0Kcmt5eRFmUQVheANYdx8lViYzJHMVdAtEbXxvRzrn_Wf9Yg%3D%3D&cb=https%3A%2F%2Fsugar.zhihu.com%2Fplutus_adreaper_callback%3Fsi%3Dc51910bc-97a8-41b3-acf3-507fad2b3b37%26os%3D3%26zid%3D1629%26zaid%3D3762874%26zcid%3D3762066%26cid%3D3762066%26event%3D__EVENTTYPE__%26value%3D__EVENTVALUE__%26ts%3D__TIMESTAMP__%26cts%3D__TS__%26mh%3D__MEMBERHASHID__%26adv%3D791278%26ocg%3D10%26cp%3D30000%26ocs%3D0%26aic%3D0%26atp%3D0%26ct%3D2%26ed%3DGiBNJgVzfCMmUW9XFyEvRA8xBGxJICwkOhh0FlwxKw1Gdx87VSAsMi9Cb0oDdj1dByRedw1lKy0iVm9XFyU5WQ94CH0Kcmt5eRFmUQVheANYdx8lViYzJHMVdAtEbXxvRzrn_Wf9Yg%3D%3D&ug_semver=v1.0.0&spu=biz%3D0%26ci%3D3762066%26si%3De34d4c51-d24f-44ba-a98b-4e7c616c86ca%26ts%3D1783903126%26zid%3D1629)

​赞同 2​​添加评论​收藏​喜欢

​分享

​申请转载​

​

![](https://pic1.zhimg.com/v2-d41c2ceaed8f51999522f903672a521f_l.jpeg)

未登录用户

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

[![广告](https://pica.zhimg.com/v2-d969dbf984d10b87e0e5602c4da93629_720w.webp?source=d6434cab)](https://click.aliyun.com/m/20000000464/?spu=biz%3D0%26ci%3D3770691%26si%3Da50a16f2-194b-4b1e-90d3-bdf9344d4bd4%26ts%3D1783903127%26zid%3D6001)

### 推荐阅读

[**注意力是你所需要的一切** \\
\\
最近我正在把学习 AI 编程过程中的一些经历和思考整理成一本书。（ https://cocode.qizhen.xyz/）写到最后，分享一下我的感想。 《Attention Is All You Need (注意力是你所需要的一切)》原…\\
\\
牛栓柱](https://zhuanlan.zhihu.com/p/2051214222093296951) [![AI大觉醒：图灵奖得主Bengio称AI将产生意识，未来机器学习核心是注意力机制](https://pic1.zhimg.com/v2-166a40d4de720d1a7dc1a63a32613518_250x0.jpg?source=172ae18b)**AI大觉醒：图灵奖得主Bengio称AI将产生意识，未来机器学习核心是注意力机制** \\
\\
新智元发表于新智元](https://zhuanlan.zhihu.com/p/137263779) [**如何洞晓深度学习中记忆与注意力机制？这份Deakin大学212页博士论文给您做解答** \\
\\
智能需要记忆。没有记忆，人类就无法完成各种重要的任务，比如读小说、玩游戏或解决数学问题。机器学习的最终目标是开发出像人类一样自动学习和行动的智能系统，因此机器的记忆构建是必然的…\\
\\
专知](https://zhuanlan.zhihu.com/p/540943130) [**Google发布最新模型架构Titans（泰坦），结合注意力机制和神经长期记忆的混合架构** \\
\\
谷歌在新年伊始发布了一篇重磅论文，它引入了一种革命性的 “长期记忆”概念，为AI模型配备了犹如“泰坦”般强大的记忆力，让它们不仅能“记住当下”，更能“回溯过去”。这篇论文的核心突…\\
\\
唐国梁Tommy](https://zhuanlan.zhihu.com/p/16835837305)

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