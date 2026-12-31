const work = [
  {
    name:['DockMate','DockMate'], category:1, tech:['Python','LangGraph','RAG'],
    summary:['帮你查 Docker 文档、定位容器问题，回答附上可核对的原文。','Search Docker docs and troubleshoot containers with answers linked to source passages.'],
    detail:[
      ['容器明明在运行，为什么浏览器打不开 8080 端口？把问题交给 DockMate，它可以查阅文档、检索案例，再展开相关章节。每一步找到的内容都能在界面里查看。','Why is port 8080 unreachable when the container is running? DockMate can search docs and cases, then read relevant sections. You can inspect the results at each step.'],
      ['工具只读取资料，不会执行命令或更改容器。离线时可以直接查关键词。配置模型后，还能比较普通检索问答和由模型自主选择工具的效果。','The tools only read documents. They cannot run commands or change containers. Keyword search works offline. With a model connected, you can compare a fixed retrieval flow with one that picks its own tools.']
    ],
    title:['Docker 排查助手为什么要保存原文片段？','Why keep the original passages in a Docker assistant?'],
    notes:[
      [['先看问题里的具体词','Start with the exact terms'],['“容器在运行，但浏览器打不开 8080”里，端口号值得原样保留。关键词检索能找到写着 8080 的例子，向量检索则有机会找回只讨论端口映射、没有这个数字的段落。DockMate 把两路结果按排名合并，供后续查阅。','In “the container runs but port 8080 is unreachable,” the number matters. Keyword search finds examples using 8080. Vector search can find passages about port mapping that omit the number. DockMate combines the two rankings.']],
      [['让引用能回到原文','Make citations traceable'],['切分文档时，每一段都带着标题、来源和稳定的片段编号。回答生成后，程序会拿引用编号和本轮查到的片段逐一比对，移除凭空出现的编号。读者可以直接展开保留下来的引用。','Each chunk keeps its heading, source and a stable ID. After generation, the app checks citation IDs against the passages retrieved for this turn and removes unfamiliar ones. Readers can open the remaining citations.']],
      [['还需要人判断的一步','What still needs a reader'],['假设引用只解释了端口如何映射，它能帮人检查配置，却证明不了这次故障就出在映射上。把原文放在建议旁边，读者就能判断还缺哪些信息。','A passage on port mapping helps you inspect the configuration. It cannot prove what caused this particular outage. Showing the passage next to the advice makes that gap easier to spot.']]
    ]
  },
  {
    name:['RemindME','RemindME'],category:2,tech:['Next.js','Capacitor','Android'],repo:'RemindME',
    summary:['离线也能用的待办和提醒应用，按时间轴安排每天的小事。','An offline Android planner for everyday tasks, recurring reminders and timelines.'],
    detail:[
      ['“周五之前还书”和“周五下午四点去取快递”都能放进时间轴。前一件事只需要一个日期，后一件事才需要手机准时响起。','“Return a book by Friday” and “pick up a parcel at 4 pm Friday” belong on the same timeline. Only the second needs an alarm.'],
      ['RemindME 把任务存在设备本地，支持自定义铃声。对于重复事项，可以单独完成或跳过某一天，也可以一次删掉整条规则。','RemindME stores tasks locally and supports custom ringtones. You can complete or skip one occurrence of a recurring task or remove the entire schedule.']
    ],
    title:['每周跑三次，怎么只取消今天的提醒？','How do you skip just one recurring reminder?'],
    notes:[
      [['一条规则，多个日期','One rule, many dates'],['假设跑步计划是每周一、三、五晚上八点。要是周三下雨，删掉整条规则，周五的提醒也会一起消失。更合适的做法是保留每周的计划，单独记录这个周三的变化。','Imagine a run at 8 pm each Monday, Wednesday and Friday. If rain cancels Wednesday, deleting the whole rule loses Friday too. Keep the weekly plan and record an exception for this Wednesday.']],
      [['先排日期，再决定是否响铃','Separate dates from alarms'],['RemindME 先根据规则在时间轴里展开各天的事项。没有具体时间的任务放在“全天”一栏，设了时间的提醒才交给 Android。这样，“每周三读书”可以只在列表出现。','RemindME expands the rule into dated entries on the timeline. Untimed items sit under All day. Only timed reminders go to Android, so “read every Wednesday” can stay silent.']],
      [['验证下一次','Check what comes next'],['测试时，先划掉周一，再删除周三这一次。重新打开应用，检查周一的完成状态、周三的空位和周五的提醒是否都符合预期。最后再试一次删除整条规则。','Complete Monday and delete Wednesday only. Reopen the app, then check that Monday stays complete, Wednesday stays empty and Friday still has a reminder. Finally test deleting the whole rule.']]
    ]
  },
  {
    name:['睿算 · RuiSuan','RuiSuan'],category:1,tech:['Python','FastAPI','LLM'],repo:'DeepCloud-Oracle',
    summary:['把传统符号和语言模型放在一起，用轻松的方式梳理当下的想法。','A playful reflection tool that pairs traditional symbols with a language model.'],
    detail:[
      ['输入一个问题，规则引擎会整理问题类型和相关符号，再交给语言模型写成一段解读。同样的输入和规则版本，可以重现相同的符号结果。','Enter a question and the rule engine selects a category and symbols. A language model turns them into a reading. The same input and rule version reproduce the same symbols.'],
      ['这是一个娱乐性质的创作实验。解读帮助人换个角度看眼前的问题，不预测未来。','This is an experiment for entertainment and reflection. It offers another angle on the present without predicting the future.']
    ],
    title:['同一个输入，怎样让符号结果可以复现？','How can a symbolic reading be reproducible?'],
    notes:[
      [['先确定哪些结果应该相同','Define what should match'],['如果同一天打开两次“今日解读”，读者会希望看到同一组符号。至于解读里的第一句话用什么语气，那是另一个问题。把两者分别处理，测试时就有了明确的比较对象。','Opening a daily reading twice should produce the same symbols. The tone of the first sentence is a separate concern. Testing them separately makes it clear what to compare.']],
      [['保留生成条件','Keep track of the inputs'],['睿算用可控的随机种子和规则引擎生成中间结果。以每日解读为例，用户和日期参与生成。固定这些输入和规则版本后，就可以检查重复运行得到的符号是否一致。','RuiSuan uses a seed and a rule engine to create an intermediate result. Daily readings depend on the user and date. Hold those inputs and the rule version fixed, then compare symbols across runs.']],
      [['最后再写成文字','Write the prose last'],['语言模型拿到结构化结果，再组织成自然的表达。这样，文案改写后仍然可以单独检查符号有没有变，也可以检查文字有没有把一种可能说成必然。','The model receives the structured result and writes the reading. After a rewrite, you can check the symbols independently and see whether the wording turns a possibility into a certainty.']]
    ]
  }
]

