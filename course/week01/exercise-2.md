---
title: Exercise - Secure a Home Network
order: 6
---

**DRAFT**

The goal is to improve the security of a home network.

We will follow the procedure described in class.

Write a description of your home network and your security goals, in a Markdown file.  Initially the description can omit some details (model numbers) and may not be complete (you'll discover more as you work on the model).

Use an AI Chatbot to perform *threat modeling*, construct a *security plan*, and a *security architecture*.  The result should be text, a network (architecture) diagram, and dataflow diagram.

Each time the Chatbot asks you questions, put your answers, clarfications, and
additional input in a Markdown file. Then attach the file to your next prompt.

Don't answer the chatbot by simply typing into the prompt dialog (unless its a short clarification or general question).
The purpose is to create a record that you can review or reuse later.

In your prompt files, include enough info that someone will know what question your are answering. You may choose to include the question.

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

- Create a file in Markdown format.
- **Don't** use a **numbered list** because the chatbot may *copy* your numbering and use it as the format of the Security Model.  We want the chatbot to choose the format itself, so we can learn.
- Start with a realistic description of your own home network, but not too complex.
- Include a few common device types:
    - a computer or two or more
    - smartphones
    - network appliance, e.g., printer or NAS
    - an IoT device such as smart TV, Alexa, security cameras (and NVR) if you have these
- If a device needs access to the Internet, staee what access and why.  Examples:
    - Security cameras or NVR need Internet access so you can view them remotely.
    - Alexa needs access to Amazon's cloud for speech recognition and answer generation.
    - A printer usually does *not* need Internet access.
- Don't make the network too complex or try to be 100% complete!

> - Let's see if the chatbot is smart enough to *ask* for missing information.
> - The more it asks, the more you will learn.
> - In real modeling, *more details are useful* (of course).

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
5. The threat model
6. A security plan and security architecture.  Whatever we don't finish in class will be homework.
7. Diagrams (these may be in one markdown file or two):
   - System architecture diagram.
   - Data flow diagram
