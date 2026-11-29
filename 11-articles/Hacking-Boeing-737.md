## Hack a Boeing 737 using Externally Attached Device

> Question: What fundamental technique could we apply to the design
> of software and firmware for this system to prevent this sort of attack?
>
> The answer is something other than blocking the port or preventing
> access (physical access controls).
>
> Hint: article in theengineer.co.uk *briefly* mentions it, without detail.

- Wired Magazine: [This Coin-Sized Device Can Hack a Boeing 737](https://www.wired.com/story/this-coin-sized-device-can-hack-a-boeing-737/) (**pay-walled**) by Andy Greenberg, 12 August 2026

- [Companion Video](https://www.wired.com/video/watch/this-tiny-100-device-can-hack-a-boeing-737)

- Video by the Researchers: <https://www.youtube.com/watch?v=t1_Xd9n0dGY>


### Research Overview

Researchers at UC San Diego and Oberlin College presented their findings at the USENIX 2026 Security Symposium. A coin-sized, Wi-Fi-enabled device costing under $100 can be attached to an external maintenance port on a Boeing 737 in less than 60 seconds. This port is located in the aircraft's electronics bay and is typically only protected by a dust cap.

Once installed, the device can interfere with the communication between the Flight Management Computer (FMC) and the cockpit display unit, allowing an attacker to:

-  **Tamper with critical flight data:** Alter values like aircraft weight and outside air temperature, which are crucial for takeoff calculations and could potentially lead to unsafe performance.
-  **Spoof navigation:** Change the flight plan or subtly alter the autopilot's course, potentially diverting the aircraft without the pilots' immediate awareness.

### Researcher's Original Publication

While the article itself provides extensive details, the researchers' original academic paper that underpins this work was presented at the USENIX Security Symposium. It is authored by the UC San Diego and Oberlin College team, with co-senior author Aaron Schulman . The paper's abstract notes that all authors are regular passengers on Boeing 737s and intend to continue flying on them, emphasizing they want to alert the aviation community to this risk rather than cause panic .

The researchers disclosed their findings to Boeing in 2020 and had the opportunity to demonstrate the attack in a Boeing test lab . Boeing responded that they are confident in the existing "layers of protection" on the aircraft to mitigate the risk of such a real-world attack .
