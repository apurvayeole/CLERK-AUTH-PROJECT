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

Why users cannot modify roles or identity?
Although users can read the token, they cannot change it.
Any modification breaks the signature, and the backend rejects the request.

Why backend does not store sessions?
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
Authorization & Role-Based Access Control
After authentication, the backend applies authorization rules.
Authorization is handled separately from authentication using role-based middleware.

Each protected route:
Requires a verified identity
Checks whether the user’s role permits access
Authenticated users can still be denied access if they lack required permissions.

This separation ensures:
Clear security boundaries
Easier reasoning
Safer scaling of access rules.

The backend does not need the private key because it should not be able to mint or modify identity. Identity is issued by an identity provider using a private key. The backend only verifies that identity using a public key, ensuring strong separation of trust and minimizing security risk.

User logs in
↓
Clerk verifies credentials (email/password, OAuth, etc.)
↓
Clerk internally uses its PRIVATE KEY to sign a JWT
↓
Clerk gives JWT to the FRONTEND
↓
Frontend sends JWT to BACKEND in Authorization header
↓
Backend verifies JWT using PUBLIC KEY
↓
Backend allows or denies access