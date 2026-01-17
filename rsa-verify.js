import fs from "fs";
import jwt from "jsonwebtoken";

const publicKey = fs.readFileSync("./fake-public.key");

// paste token here for testing
const token = "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyXzEyMyIsInJvbGUiOiJhZG1pbiIsImlhdCI6MTc2NzM3MjUzOSwiZXhwIjoxNzY3MzcyNTk5fQ.duig3uJ8emNRwotVbkCiPoEZcbJ4ao5hMONF2uu0B0iHLeRo9pajiMK948_XtwPQbANH3LJmKOWH2VGjGVfKjI2BnWQXDRLc-HVUb_mbs0zuOoMuol1lW1stFCL6tcmC9qPZomsY3OFo2JUqe9yqU8UhOEP65DLALDTyARx0OqhTxqvKfOYTkdVOk3PSZ8I5y4sETSPuszw1XHpRG4PbgJe0cToMFRmQy0SiOL3wjPH6hpF8ombi6b3C8XG3WK3yLHeig7ZeFKFpQvU12j0sPE_Z6s96DJpmEzRmrtpj_rWb8JdKqbnwDlbj3qu7TxFNlve4KoAXVN-3rUdNq7aneQ";

try {
  const decoded = jwt.verify(token, publicKey, {
    algorithms: ["RS256"],
  });

  console.log("\nVerified payload:\n", decoded);
} catch (err) {
  console.error("\nVerification failed:\n", err.message);
}
