import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import { AppStoreTokenDto } from '../types/dto';
import { v4 as uuidv4 } from 'uuid';

export const compareStringWithHash = async (
  incomingString: string,
  hash: string,
) => {
  try {
    const result = await bcrypt.compare(incomingString, hash);

    return result;
  } catch (error) {
    return false;
  }
};

export const generateHashFromString = async (code: string, salt = 4) => {
  const hashPassword = await bcrypt.hash(code, salt);
  return hashPassword;
};

export const generateAppleToken = function ({
  keyId,
  issuerId,
  privateKey,
}: AppStoreTokenDto) {
  return jwt.sign(
    {
      iss: issuerId,
      exp: Math.floor(Date.now() / 1000) + 1200,
      aud: 'appstoreconnect-v1',
    },
    privateKey,
    {
      algorithm: 'ES256',
      header: {
        alg: 'ES256',
        kid: keyId,
        typ: 'JWT',
      },
    },
  );
};

export const generateKeyV4 = () => {
  return uuidv4().replace(/-/g, '');
};

// scope: [
//   'appstoreconnect.read', // Example of a read scope
//   'appstoreconnect.write', // Example of a write scope
//   'appstoreconnect.all', // Scope for all operations
// ],
