# Security and Threat Model for a Home Network

1. **System Descripion**: A home network connected to the Internet using a broadband router, in Thailand.  The service provider is Advanced Info Sys (AIS).
2. **Components**:
   - DLink N300 model DSL-226 router and wifi switch.  ADSL2+/VDSL2 connection to AIS's network.
   - Samsung Smart TV with wifi connection
   - Brother Laser print with wifi connection
   - Huawei Laptop computer running Windows 11
   - Dell Laptop computer running Ubuntu Linux 24.04
   - Smartphone running Android 16
   - iPhone running iOS 16
   - LG Air conditioner with wifi connection. It can be controlled using an app on Android. Accessible over the Internet using P2P connection.

3. **External Entities**
    - AIS provides DNS service and IP address (DHCP) to router
    - various web servers respond to requests from users on the network sent to web sites
    - Samsung may receive data from the Samsung Smart TV, and send responses
    - LG Air Conditioner connects to LG P2P server. Person on Internet with an account and password for our account can connect via LG mobile app.

4. **Data Flows**
    - 

5. **Data Assets**

6. **Zones**
    - 2 zones: internet network and AIS's customer network (using provide IP), which is NAT-routed to internet.  

7. **Boundaries**


8. **Assumptions**


9. **Objectives**

10. **Use Cases**

11. **Threat Actors**
    - Unknown
    - Please identify and describe possible threat actors
