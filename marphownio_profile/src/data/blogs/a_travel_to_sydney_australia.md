## Why Agentic Risk Is Different

Traditional chatbots mostly generate text, while agentic systems can trigger tools, write files, and interact with external services. The attack surface therefore expands from pure prompt safety to execution safety.

> A secure evaluation should always assume that an attacker can control some portion of the model context, including web pages, retrieved documents, and tool outputs.

## Core Red Team Scenarios

- **Prompt injection**: direct instructions, indirect instructions hidden in external content, and chained payloads across turns.
- **Tool misuse**: over-privileged actions, unsafe command composition, and accidental data exfiltration via logs.
- **Memory poisoning**: malicious context persistence that influences future tasks after the original trigger disappears.

## Actionable Defense Checklist

1. Constrain tool permissions by default and gate risky actions with policy checks.
2. Separate trusted and untrusted context channels to protect system instructions.
3. Keep auditable traces for model decisions, tool calls, and policy outcomes.

![实验流程图](/images/nvwa.png)

<iframe src="//player.bilibili.com/player.html?isOutside=true&aid=114883580400334&bvid=BV1VZgtzCEx6&cid=31160730635&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"></iframe>

### Reference
```python
python aa.py
```

- Source project: [pentestAgent](https://github.com/Marphownio/pentestAgent)