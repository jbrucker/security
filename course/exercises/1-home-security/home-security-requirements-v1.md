# Security Model for a Home Network

> This file specifies the AI's role, task, desired result,
> and describes the system we want to secure.

## Your Role

- You are a security expert.
- Your task is to create a security model for the home network described below.
- Ask me for any information that you need or any questions you have. Do not guess or infer things about the home network.
- Include reasons and explanations of important observations and decisions related to security, so I can understand better.

## Task & Output

Create a security model for this home network. Include:

- text document covering typical aspects of a security model relevant to a home network
- a network diagram of your recommended configuration
- a data flow diagram, based on your understanding of the network
- diagrams should use [Mermaid](https://mermaid.live) format in Markdown, if possible.
- for a network diagram, prefer a Mermaid "Architecture" or "C4" diagram
- a Threat Model will be created later as separate document(s), so do not include items specific to a Threat Model here.  If something is important to both the Security Model and Threat Model, e.g. network diagram, then include it in the security model, too.

## Description of the Home Network

> Note to students: don't use numbered items here because it may bias
> the AI chatbot toward a certain format (it will copy your numbered items).  
> We want the AI to suggest an appropriate format itself.

- **Purpose**:  Secure a home network that is connected to the Internet via a broadband router.  The network includes the router, personal computers, other devices connected to the local network, and the people who use the network.

- **Security Objectives**
    - maintain privacy in the home and privacy of information on the connected devices
    - prevent corruption of information or software on devices
    - prevent unauthorized access to any device
    - avoid unauthorized attempts to change the state or behavior of any connected devices, cause them to be unavailable, or cause them to fail
    - prevent unauthorized use of any device

- **Components**
   - A broadband router with fiber-optic WAN port, wired ethernet port, and Wifi. The router is provided by the ISP (Advanced Info Services) and is a Huawei OptiXstar HG8045.
   - Brother Laser printer with wi-fi connection
   - Lenovo Laptop computer running Windows 11
   - Dell Laptop computer running Ubuntu Linux 24.04
   - Smartphone running Android 16
   - iPhone running iOS 16
   - Samsung Smart TV with wifi connection, model Crystal UHD U8500H 43"

- **External Entities**
    - The Internet service provider is Advanced Info Service (AIS)
    - AIS provides DNS service and IP address (using DHCP) to the router
    - smartphone apps connect to services on the Internet as needed, e.g. a podcast player connects to RSS feed servers

- **Uses**
    - local users access multiple Internet services, including web sites, SSMTP mail servers, and more
    - the Lenovo laptop uses Dropbox, MEGA, and Google Drive for backups
    - please identify and clarify other relevant use scenarios

- **Important Data Assets**
    - computers and smartphones contain personal data, documents, spreadsheets, tax information, and images
