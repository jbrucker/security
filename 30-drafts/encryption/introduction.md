---
title: Encryption
---

**Encryption** is used to preverse **confidentiality** (secrecy) of
information.

## Uses of Encryption

In addition to directly encryption a digital document, encryption
is also used for:

- Key Exchange. Create a "session key" for an encrypted session.  This is done both for security and to use a *faster* encryption algorithm for session data.
- Digital Signatures


A **digital signatures** proves that a digital document is authentic 
(the claimed sender attests that he/she endorses it) 
and has not been modified (integrity).

Encryption algorithms for digital signatures are mainly:
- RSA (both encrypt and sign a document)
- DSA
- ECDSA 
- Dilithium
- Ed25519

## Familites of Encryption Algorithms

### 1. Linear Factorization (RSA)

Choose two very large prime numbers *p* and *q*, typically 2,000 bits (600+ digits) long.  Compute the product *n = b x q* which is used as a modulus.  The public key is (e, n).

Security: relies on fact that factoring a very large integer *n* is currently infeasible.  Common sizes are 2048 or 4096 bits.

Weaknesses:

1. Quantum computers may be able to quickly factor *n*.
2. Weak choices of *p* and *q* that that can be readily guessed.  This has been a problem in home appliances like routers and IoT devices.
3. Reusing one of the factors.  
4. *Very slow*.  Hence typically used only for key exchange, digital signatures, or encrypting small amounts of data.

### 2. Discrete Logarithms


### 3. Elliptic Curves over Finite Fields

An ECC consists of points on a curve consists of integer-valued points on a curve satisfying the equation:

**y² ≡ x³ + ax + b (mod p)**

where *p* is a large prime number.  
All arithmetic (addition, multiplication) is done using modular arithmetic with modulus *p*.

This field is denoted as **GF(p)** or **F<sub>p</sub>** (Galois Field of order *p*). 

*p* must also have some special properties to be secure: 


- the total number of points on the curve (called the "order" of the curve, denoted as *n*) must have a very large prime factor. 
- *p* must **not** be equal to 1 modulo the curve's order *n*, to prevent the "anomalous" attacks, 
- the curve must be non-singular,meaning its discriminant`4a³ + 27b² ≠ 0 mod p` 


**Use in Bitcoin:**  Bitcoin uses the (now famous) curve **secp256k1**, where
- *p* = `2²⁵⁶ − 2³² − 977`
- *a = 0* and *b = 7*
- formula: y² = x³ + 7
. Every single point on that curve has x and y coordinates that are integers between 0 and that massive 78-digit prime.

---

### 2. Binary Fields (A less common variant)
This is denoted as **GF(2<sup>m</sup>)**. 

- Instead of integers modulo a prime, the coordinates are polynomials with binary coefficients (bits), and arithmetic is done using polynomial division modulo an irreducible binary polynomial.
- Curves over these fields (like the old NIST B-233 curve) were once popular because they were very efficient in hardware. 
- **However:** They have fallen out of favor because they are more susceptible to certain side-channel attacks, and recent research (particularly the 2022 "thorough" attacks on binary curves) has made cryptographers wary of them. The NSA and NIST have largely deprecated binary curves for new systems, recommending a shift entirely to prime fields.

---

### A quick correction to my previous answer
In my previous response, I said ECC relies on the **Elliptic Curve Discrete Logarithm Problem (ECDLP)**. 

Now that you've pointed out the finite field, I can be more precise: The ECDLP asks: *Given two points **P** and **Q** on the curve (both with integer coordinates in \[0, p−1\]), where **Q = k·P** (meaning the point P added to itself k times using modular arithmetic), find the integer **k**.* 

Because we are working in a finite field, the curve is not a continuous loop; it is a **scattered cloud of discrete points**. Because it's discrete, you cannot use calculus or gradient descent to find *k*. You can only guess and check, which is what makes it cryptographically hard.

### The visual difference
- **Real-number elliptic curve:** A smooth, continuous line that gracefully loops horizontally.
- **Finite-field elliptic curve (F<sub>p</sub>):** A seemingly random scatterplot of dots across a square grid. It looks like static on a TV screen. 

Despite looking completely different, the algebraic rules for "adding" two points together still work perfectly on this discrete dot-cloud, which is the mathematical miracle that makes ECC possible!
