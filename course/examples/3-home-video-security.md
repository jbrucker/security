# Security for a Home Video System

## Description

A home network contains IP cameras and a Network Video Recorder.
An "IP camera" performs image recognition and alerting in the device and connects to the network via TCP/IP using wired ethernet or wi-fi.

To save video from the security cameras you have 3 options:

- a memory card in the camera (typically 64GB - 256GB)
- a Network Video Recorder (NVR) with a "surveillance grade" disk that records images from multiple cameras
- a cloud service that records video

Flash memory cards can be the cheapest option, but if a thief steals or destroys the camera then you lose the video.  A cloud service provides unlimited storage, but can be expensive and requires a high-speed connection. If a thief can cut your internet connection then you not have video during that time.

## Live View from the Internet

Many people want to monitor their home surveillance system from the Internet.
But, a home router acts as a firewall and does not allow inbound connections.
Even worse, your ISP (AIS or True) is probably giving your home router a **private IP address** like 10.1.x.y which cannot be accessed from the Internet.

So, how to establish a connection?

Here are some common techniques:

1. "Open a port" on your router to allow inbound connections on a specific port.  For a system with an NVR, allow access to the NVR on port 443 (web interface) and API port for mobile app connections.
2. Configure OpenVPN on your router (assuming the router supports it). Install OpenVPN on your smartphone and establish a VPN connection to your router (and use "split tunneling" so you use the VPN *only* for accessing your home network).  Then you can connect to any home device directly.
3. Use a "P2P" service provided by the manufacturer of the NVR or cameras.  Hivsion, Dahua, and TP-Link all provide such a service.

## Questions

1. Compare the security of these 3 connection methods.

    - what is the attack surface
    - describe possible attacks
    - search the web or ask a Chatbot for known, reported security incidents

2. For P2P, what is the security threat?  

    - what potential attackers could access your home video or devices?
    - describe how the attack would occur

3. Hivision and Dahua have the largest global marketshare of video surveillance equipment.  Compare the P2P services of Hikvision and Dahua for security. You can ask a chatbot, but summarize the answer in your own words.

    - are their known, reported security breaches?
    - has the vendor fixed the security defects in their P2P service?
    - compare the two for security


