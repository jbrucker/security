I agree with your assessment. I think this should influence the recommended architecture rather than simply appear as a minor observation in the threat assessment.

An Internet-facing router is a particularly important security component. If its manufacturer no longer provides firmware updates, there is no reliable way to address newly discovered vulnerabilities in its firmware.

## **Revised design decision**

I propose the following:



Preferred approach

**Replace the D-Link DSL-226 rather than invest further in it.**



The rationale is:

1. **Security maintenance:** We want a router with an actively maintained firmware and a clear security-update policy.
2. **Network segmentation:** We need proper support for VLANs, multiple SSIDs and inter-zone firewall rules.
3. **Firewall capabilities:** We need stateful firewalling and configurable policies controlling traffic between zones.
4. **Wireless security:** We want modern Wi-Fi security and wireless client isolation capabilities.
5. **Long-term maintainability:** We should be able to update firmware and maintain the configuration without depending on an unsupported product.

## **Revised equipment options**

I will evaluate two architectures:

| Architecture           | Description                                                                                                  |
| ---------------------- | ------------------------------------------------------------------------------------------------------------ |
| A. Integrated solution | Replace the D-Link with a supported DSL modem/router providing firewall, VLAN and Wi-Fi capabilities.        |
| B. Separate components | Use a suitable DSL modem or bridge, a dedicated security router/firewall, and a separate Wi-Fi access point. |

Architecture B may offer greater flexibility, but it also introduces additional equipment and configuration complexity.

I will not assume that the D-Link can safely serve as a bridge or that AIS permits arbitrary modem replacement. Those points need verification.

## **Changes to the security model**

I will update the following:

- **Asset inventory:** D-Link DSL-226 marked as legacy, unsupported equipment scheduled for replacement.
- **Security requirements:** Add a requirement for maintained network infrastructure and timely firmware security updates.
- **Security architecture:** Base the recommended architecture on replacement equipment.
- **Threat model:** Include exploitation of unsupported router firmware and the consequences of compromising the network gateway.
- **Risk assessment:** Treat continued use of the D-Link as the primary security gateway as an unacceptable long-term design choice.
- **Implementation plan:** Include router replacement and secure initial configuration.

I would also explicitly document the rationale for not recommending OpenWrt or FreshTomato installation on the existing D-Link.

**This is now an architectural design decision, not merely an optional improvement.**

I'll use this as the baseline when developing the Security Model and Threat Model.
