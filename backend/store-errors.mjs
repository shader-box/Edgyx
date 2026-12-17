import {createHash} from 'node:crypto';
export class BackendError extends Error {
  constructor(status, code, message) { super(message); this.status=status; this.code=code; }
}
export const hashToken = token => createHash('sha256').update(token).digest('hex');
