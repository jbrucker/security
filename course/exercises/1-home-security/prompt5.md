The answers to your questions about the Smart TV are:

7.1 TV network connectivity: yes, it is connected to the wi-fi network

7.2 Preferred security model for smartphone - TV interactions
     - [x] Allow smartphones to control TV, subject to appropriate firewall restrictions.  **In addition**, document how to disable this via the firewall configuration.

    For references, the other choices you offered were:
    - [ ] Prohibit smartphone control of TV, unless explicitly enabled later. 
          *Rationale: other people in the house wouldn't know this and be confused by inability to access the TV*
    - [ ] Leave this undecided and document it as a future requirement. 
          *Rationale: that means revisiting this task later. I prefer to finalize it now, but also note how to disable smartphone access if its not needed.*

7.3 Samsung Account: I agree to treat it as optional and not required for the network design.

7.4 Router Replacement:
    - I previously stated that I am willing to replace the router if it provides a meaningful improvement in security.
    - I would also *consider* a separate wi-fi access point, if it provides better support for VLANs, multiple SSIDs, and wireless isolation.
    - **In addition**: I would also consider installing open-source firmware on the DLink router to improve security, such as OpenWRT or FreshTomato.

## Prompt

Above are my answers to your questions.

- Please try to make a clean separation between the **security model** plus related artifacts, and the **threat model** along with its artifacts.  

- It is OK if some artifacts apply to both.  You don't need to duplicate diagrams, but it is OK to duplicate some information between the security model and threat model.

- Please include your rationale for decisions.
