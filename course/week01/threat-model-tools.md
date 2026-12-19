---
title: Threat Modeling Tools
order: 3
---

> [!NOTE] Exercise: Perform Threat Modeling
> Perform manual threat modeling for a simple system you are familiar with, like a home network or simply a home router.
> Use a method like PASTA (7 steps) or STRIDE and create a threat model document.

How much confidence do you have in the completeness or accuracy of your threat assessment?

How effective do you think these techniques are?

(I'll give you my own view after the class shares theirs.)

## List of Alternatives

| Tool      | Use         |
|-----------|-------------|
| Dread Dragon | (**Non-AI**) Create visual model, identify actors, threats, mitigations |
| Model+LLM | Invoke an LLM directly with your artifacts to produce a threat model |
| Paranoid-cli | Iterative AI-assisted tool in Python applies threat frameworks and knowledge base |
| Precogly  | Like Precogly but more enterprise focus and comprehensive. Web-based UI but some learning curve. |

Other tools are briefly described at the end of this document.


## Workflow for AI-enabled Threat Modeling Tools

The tools I looked at take a similar approach:

**You**

- describe the system. Use a diagram showing assets and connectivity and/or a textual desciption
- define a goal or goals
- identify the assets and known users

**Tool does**

- identify threats
- assess risks
- suggest mitigations or counter-measures
- map threats to taxonomies such as CWE, Mit

## A Case Against AI-Assisted Threat Modeling

"*Why AI Can't do Threat Modeling*", presentation at 2025 OWASP Germany conference.

The presentation slides:OWASP Presentation: 
<https://god.owasp.de/2025/assets/docs/Sebastien%20Deleersnyder,%20Georges%20Bolssens%20-%20The%20Automation%20Illusion.pdf>

---

## OWASP [Threat Dragon][threat-dragon]

A non-AI tool.
Use [Threat Dragon][threat-dragon] to construct data-flow diagrams including system components and trust boundary.
Threats and mitigations are added either:

- manually
- Threat Dragon's rule-based engine, which identifies threats based on your flow diagram

Threat Dragon can be used as a desktop application or self-hosted web app (runs in a docker container).

Threat Dragon is popular and there are many good Youtube videos on how to use it.

[threat-dragon]: https://owasp.org/www-project-threat-dragon/

## OWASP [Precogly][Precogly]

[Precogly.org][Precogly] is an open-source threat modeling platform (tool and framework)
that supports multiple threat modeling techniques.  It can be tailored by adding
available library packs (like Mitre ATT&CK, STRIDE, AWS Azure).  It uses LLMs
to build a threat model from your system description or data flow diagram. You can run it
locally in Docker or on their web platform.

[Precogly]: https://www.precogly.org/
[Precogly-docs]: https://precogly.github.io/precogly/
[Precogly-AI-TM-generation]: https://precogly.github.io/precogly/guides/ai-threat-model-generation/

[Youtube Video](https://youtu.be/iSDU88X0XMw?si=RA40EyQtI4DBPpu6) is good description of what it does, and you'll learn some threat modeling concepts.

[Precogly documentation][Precogly-docs]  has an example [prompt Claude to generate a threat model][Precogly-AI-TM-generation] for input to Precogly.

> [!NOTE] [Precogly AI Model Generation][Precogly-AI-TM-generation] is a useful guide (with explanations) of what to include in your system description when using AI to create a threat model.

## Paranoid

[Paranoid](https://pypi.org/project/paranoid-cli/) is a self-hosted tool written in Python.  It uses an LLM as backend.

- Paranoid accepts architecture diagrams (PNG, JPG, Mermaid, maybe others) and text descriptions as input. 

- Local LLM: Can use a locally installed Ollama instance, so the entire process can run locally.

### Use an LLM Directly

Based on a system description and security goals, a chat assistant like Claude can do a lot of threat modeling work.

Example Prompt (I think Procogly example prompt is better):

1. Give the system description, components, data flows, trust boundaries, and security goals.
2. Ask it to follow PASTA stage by stage (objectives, technical scope, decomposition, threat analysis, vulnerability analysis, attack modeling, risk and impact), rather than producing everything at once.
3. Ask it to state its assumptions and list questions about anything ambiguous.
4. Ask for a data flow diagram in Mermaid or a table of components and data flows, so you can check that the decomposition is right.
5. Run a second pass with a different framework (STRIDE, say) and compare the results to find gaps.

#### What to write in your system description?

[Precogly AI Model Generation][Precogly-AI-TM-generation] is a useful guide to what to include in your system description for AI-assisted threat modeling.

#### Caveats on Using an LLM For Threat Modeling

Strengths

- LLMs are good at breadth (they rarely forget threat classes)
- they can incorporate large corpuses like MITRE ATT&CK and CWE

Weaknesses

- weak at knowing your real architecture
- may not infer unstated goals, or misinterpret your stated goals
- tend to invent plausible components
- miss business-logic abuse cases
- risk ratings that look precise but are not so precise. 

Red Hat's own write-up makes the same point, saying an AI-generated threat model is a starting point for a conversation and an initial diagnostic to review, not a final solution. The best use is to have the AI generate a draft and checklist, then have someone who knows the system validate the data flow diagram, assumptions, and ratings.

---

## Other Good AI-Assisted Tools

These are all good and worth knowing about.
Depending on the system and desired output, some of them may be better than the one's above.  But there are too many to cover in this course.

### STRIDE-GPT

To be added.  Good for agent-based analysis of code repositories and 
identifying threats to web applications. For a system with multiple
components and networking, STRIDE-GPT appears less useful than Precogly
or Paranoid.

### [Threat Shield][threat-shield]

An open-source, AI-assisted tool from Germany.
Run [Threat Shield][threat-shield] in a Docker container on your own machine.  Requires an OpenAI API key.  Seems very text-based.

[threat-shield]: https://threatshield.eu/

### AI-Powered Threat Modeling (AITM)

[AITM][AITM] looks similar in approach to Threat Shield.

You describe your system architecture and the tool will:

- Identify assets: components, services, databases, external dependencies
- Map data flows: communication paths, protocols, encryption status
- Discovers threats: using STRIDE methodology with CWE mapping
- Score risks: 5-level matrix (Critical → Minimal)
- Recommend mitigation: specific, actionable fixes for each threat

Your choice of OpenAI, Amazon Bedrock, or Ollama as backend.
The [Github repo][AITM] has a [cost comparison](https://github.com/aisecuritytools-ai/ai-powered-threat-modeling#%EF%B8%8F-supported-models)

[AITM]: https://github.com/aisecuritytools-ai/ai-powered-threat-modeling

### Red Hat Agentic-threat-modeling (Red Hat Product Security)

A free module for Claude Code, Cursor, and Gemini CLI. 

It profiles who is likely to attack a feature or service, then writes narrative attack scenarios.  Appears to be intended to analyze software assets (code).

Code is checked against six structured threat modeling frameworks. It has an interactive mode (`/threat-model`) and a fast autopilot mode (`/threat-model-quick`).

 It works best if you have code to point it at. The tool itself is free, but you'll need access to one of those AI assistants.

