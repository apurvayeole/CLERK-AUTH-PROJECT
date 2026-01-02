JWT Fundamentals (Phase 1 — Manual Understanding)

This project starts by understanding JWTs without using any authentication provider.

What is a JWT?
A JSON Web Token (JWT) is a compact string that contains user claims and a cryptographic signature. It is commonly used to prove identity between a client and a server.

Is JWT data secret?
No. JWT payload data is not encrypted.
Anyone who has the token can decode and read its contents.
JWT security does not come from hiding data, but from preventing tampering.

What makes a JWT secure?
JWTs are signed using a secret (or private key).
The backend verifies this signature to ensure:
The token was created by a trusted source
The data inside the token was not modified
If even one character is changed, verification fails.

Why users cannot modify roles or identity
Although users can read the token, they cannot change it.
Any modification breaks the signature, and the backend rejects the request.

Why backend does not store sessions
JWTs are self-contained.
Each request carries all required information and proof.
The backend verifies the token on every request without storing session data.

Why expiration is enforced by the backend
Frontend checks cannot be trusted.
Only the backend can securely enforce token expiration.
Expired tokens are always rejected server-side.

**Backend Authentication Middleware**

The backend uses middleware to enforce authentication.

Each incoming request:
Extracts the JWT from the Authorization header
Verifies the token signature and expiration
Rejects the request if verification fails
Attaches verified user data to req.user

Authentication is stateless.
Trust is established per request using cryptographic verification.
The backend does not store sessions or login state.