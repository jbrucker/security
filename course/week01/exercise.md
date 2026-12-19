---
title: Exercise: Create a Security Model for a Home Network
order: 4
---

In class, create a security model for a home network.

You will write an initial description of your home network and your security goals, in a Markdown file.  You will also write instructions to an AI Chatbot (example provided).

Then, iteratively work this an AI Chatbot to create a **security model** for the home network, including text, network diagram, and dataflow diagram.

Each time the Chatbot asks you questions, put your answers, clarfications, and
additional remarks in a Markdown file. Then attach the file to your next prompt.
The purpose is to provide a record that you can review or reuse later.

Include enough info that someone will know what question your are answering (or include the questions).
For example:

> Chatbot: please answer these questions.
> 1.1 What is the make and model number of the router?
> 1.2 Does the router receive automatic firmware updates?

Your answer file might be:

> The answers to your questions are:
> 1.1 The router is a Huawei OptiXstar HG8045.
> 1.2 The router does not receive automatic updates. I occasionally login as admin and download them manually.

---

## Steps

### 1. Write an initial description of your home network, components, data assets, services you use, and security goals

- Use Markdown format.
- **Don't** use a **numbered list** because the chatbot may *copy* your numbering and use it as the format of the Security Model.  We want the chatbot to choose the format itself, so we can learn.
- Start with a realistic description of your own home network, but not too complicated.
- Don't try to include too many details or be 100% complete!
    - Let's see if the chatbot is smart enough to *ask* for missing information.
    - The more it asks, the more you will learn.
    - In a real modeling situation, *more details are useful* (of course).
- Include a few common device types:
    - a computer or two or more
    - smartphones
    - network appliance, e.g., printer or NAS
    - an IoT device such as smart TV, Alexa, security cameras (and NVR if you have one)
- If a device needs access to/from the Internet, describe what access and why.  
    - Security cameras or NVR need Internet access so you can view them remotely.
    - Alexa needs access to Amazon's cloud for speech recognition and answer generation.
    - A printer usually does *not* need Internet access.
- Don't make the network too complex.
- As part of the "task", ask the chatbot to explain its reasoning and rationale for choices.

**Elaboration**

- In this week's homework, you you can add more devices to make your network more complete.

### 2. Input your instructions and system description into an AI chatbot

- be sure to instruct the chatbot to ask you for additional information and clarifications it needs

**Example Prompt with File Attached:**

> I need your help for an important task.  Please read the attached document carefully.
> Ask me questions about anything that will help you perform the task.
> Ask me rather than guessing or inferring missing information.
>
> ATTACHMENT: home-security-requirements-v1.md

### 3. Iterate

Each time the chatbot asks questions, write your answers **in a Markdown file**
and attach the file to your next prompt. (I name them `prompt2.md`, `prompt3.md`, ...)

### 4. Review

When the chatbot provides a security model, do this:

- review it critically and ask for explanations.  
- Make sure the model does not omit any important aspects.
- Check the diagrams for accuracy.
- Pushback against text that seem too generic or too bureaucratic for a home network.

When you agree with the revised model, save it in Markdown.

### 5. Learning

Does this model make use of any well-known *Security Principles*?

You are not expected to know any "*security principles*" yet, but probably you have heard some.

Ask the chatbot and we will summarize them in class.


## Deliverables

Create a local git repo and a Github repository (details to be added).

Commit and push these artifacts:

1. `README.md` - brief description of the project
2. Your initial network description, e.g. `home-network-requirements.md`
3. Your prompts in markdown files, e.g. `prompt1.md`, ...
4. (Optional) Any important replies from the chatbot you keep.
5. The final security model, named `home-security-model.md` or (if versioning) `home-security-model-v{N}.md`
6. Diagrams (these may be in one markdown file or two):
   - System architecture diagram.
   - Data flow diagram
