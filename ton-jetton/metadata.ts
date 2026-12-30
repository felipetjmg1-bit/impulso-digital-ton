import { createHash } from 'node:crypto';
import { beginCell, Dictionary, type Cell } from '@ton/core';

export const AURORA_TOKEN_METADATA = Object.freeze({
  name: 'AURORA I.D.',
  symbol: 'AURORA',
  decimals: '9',
  description: 'Token utilitario do ecossistema Impulso Digital.'
});

function metadataKey(name: string): Buffer {
  return createHash('sha256').update(name, 'utf8').digest();
}

function snakeValue(value: string): Cell {
  return beginCell().storeBuffer(Buffer.from(value, 'utf8')).endCell();
}

/** Build TEP-64 on-chain content: 0x00 followed by HashmapE 256. */
export function buildAuroraMetadata(imageUri?: string): Cell {
  if (imageUri !== undefined && !/^(https:\/\/|ipfs:\/\/)/i.test(imageUri)) {
    throw new Error('imageUri must use HTTPS or IPFS');
  }
  const dict = Dictionary.empty(Dictionary.Keys.Buffer(32), Dictionary.Values.Cell());
  for (const [key, value] of Object.entries(AURORA_TOKEN_METADATA)) {
    dict.set(metadataKey(key), snakeValue(value));
  }
  if (imageUri) dict.set(metadataKey('image'), snakeValue(imageUri));
  return beginCell().storeUint(0, 8).storeDict(dict).endCell();
}

/** Release gate: the official logo must be hosted at a stable HTTPS/IPFS URI. */
export function assertAuroraReleaseMetadata(imageUri: string): void {
  if (!/^(https:\/\/|ipfs:\/\/)/i.test(imageUri)) {
    throw new Error('AURORA release requires a stable HTTPS/IPFS logo URI');
  }
}
