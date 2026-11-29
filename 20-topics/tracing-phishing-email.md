Someone I know received this email:




The email message itself looks very fake. 
   - the wording is odd
   - no name of person sending it, just "Omni Agent Solutions"
   - no address or phone number to contact
   - "Copyright 2025 Omni Agent Solutions" makes no sense in an email msg
   - vague about the "claim". A real claim notice would tell you
     very specifically what case is being referred you and what account
     or property of yours it is related to, a reference number,
     and your name.
   - there would always be an address and telephone number to contact.
   - the email address this message was *apparently* sent from is:
     DonaAnaCtyNM@public.govdelivery.com
     The domain is "govdelivery.com" not the company name.

Obviously, they want you to click on the hyperlink in the email.

I carefully traced the link and found that it was an attempt to deliver
malware to the receiver's computer (via a web browser), but the malicious 
page has been removed (good)!  

For my own benefit, I wrote the details in a file and posted it online.


So I analyzed the link.  I right-clicked and chose "copy link".
Here is what it is:

https://links-2.govdelivery.com/CL0/https:%2F%2Ft.co%2FKhmb9qWFUZ%3Futm_medium=email%26utm_source=govdelivery/1/010101968b5aa4f8-8cdb5a05-bca0-46d7-ba5b-280a7e2a1c9b-000000/-thCWv5H6Ca0007i8o9rOgIWDvr3WYmKWl5rdHHKWGA=403

The "unsubscribe" link (fake) at bottom also contains this hyperlink.

So, first I looked up "https://links-2.govdelivery.com".  It is a
link tracking and redirection service used by some government communications.
Somehow the spammers figured out how to use links-2.govdelivery.com
to *redirect your browser* to someplace else.

Where is the someplace else?
We have to decode the rest of the long string:

https:%2F%2Ft.co%2FKhmb9qWFUZ%3Futm_medium=email%26utm_source=govdelivery/1/010101968b5aa4f8-8cdb5a05-bca0-46d7-ba5b-280a7e2a1c9b-000000/-thCWv5H6Ca0007i8o9rOgIWDvr3WYmKWl5rdHHKWGA=403

I decoded it using Python (easy). The Python command is:
> from urllib.parse import unquote
> unquote(" write the long string here ")

The result is:

https://t.co/Khmb9qWFUZ?utm_medium=email&utm_source=govdelivery/1/010101968b5aa4f8-8cdb5a05-bca0-46d7-ba5b-280a7e2a1c9b-000000/-thCWv5H6Ca0007i8o9rOgIWDvr3WYmKWl5rdHHKWGA=403

The important part is "https://t.co/Khmb9qWFUZ".

I found that "https://t.co" is *another* link redirection service
operated by Twitter.
So the spammers first send your browser to links-2.govdelivery.com,
then to https://t.co/Khmb9qWFUZ.

Next I used a command named "curl" to follow this link (I'm writing
this so I'll remember the command next time I want to do this):

curl -Ls -o /dev/null -w '%{url_effective}\n' https://t.co/Khmb9qWFUZ

and found that this redirects to:

https://ipfs.io/ipfs/QmXm7F2nGe72y5vqZiHWpJyDix6GETqzoRUePax1PiKc5K

So what is "ipfs.io"?  

It is the gateway to "***Interplanetary Filesystem***", which is a network
of servers identified by cryptographic links instead of common URLs.
So, the spammer is **again** redirecting the browser to someplace else.

I followed the link using "curl" (safer than using a web browser)
and got this response:

---

 410 Gone

The content that you requested has been blocked because of legal, abuse, malware or security reasons. 
---





