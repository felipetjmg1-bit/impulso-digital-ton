import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { Blockchain } from '@ton/sandbox';
import { beginCell, toNano, Dictionary } from '@ton/core';
import { globSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { buildAuroraMetadata, assertAuroraReleaseMetadata } from '../metadata.ts';

const generated = globSync('build/**/*AuroraJetton.ts');
assert.equal(generated.length, 1, 'Expected exactly one generated AuroraJetton wrapper');
const { AuroraJetton, AuroraWallet } = await import(pathToFileURL(resolve(generated[0])).href);

function readMetadataString(content, key) {
  const slice = content.beginParse();
  assert.equal(slice.loadUint(8), 0, 'Expected TEP-64 on-chain metadata prefix 0x00');
  const dict = slice.loadDict(Dictionary.Keys.Buffer(32), Dictionary.Values.Cell());
  const keyHash = createHash('sha256').update(key).digest();
  const value = dict.get(keyHash);
  assert.ok(value, `Missing TEP-64 metadata field: ${key}`);
  const valueSlice = value.beginParse();
  return valueSlice.loadBuffer(Math.floor(valueSlice.remainingBits / 8)).toString('utf8');
}

test('AURORA metadata release gate requires HTTPS or IPFS logo URI', () => {
  assert.throws(() => assertAuroraReleaseMetadata('data:image/png;base64,invalid'));
  assert.doesNotThrow(() => assertAuroraReleaseMetadata('ipfs://bafybeigdyrzt5sfp7udm7hu76uh6v2g5j5x4r3s2q1p0n9m8l7k6j5i4h3'));
});

test('one-time fixed supply, TEP-64 metadata, transfer and burn', async () => {
  const chain = await Blockchain.create();
  const treasury = await chain.treasury('treasury');
  const recipient = await chain.treasury('recipient');
  const content = buildAuroraMetadata();
  const master = chain.openContract(await AuroraJetton.fromInit(treasury.address, content));

  // The first internal message activates the master and issues the supply once.
  await master.send(treasury.getSender(), { value: toNano('0.2') }, null);
  let data = await master.getGetJettonData();
  assert.equal(data.totalSupply, 100000000000000000n);
  assert.equal(data.mintable, false);
  assert.equal(data.adminAddress, null);
  assert.equal(readMetadataString(data.jettonContent, 'name'), 'AURORA I.D.');
  assert.equal(readMetadataString(data.jettonContent, 'symbol'), 'AURORA');
  assert.equal(readMetadataString(data.jettonContent, 'decimals'), '9');

  const treasuryWalletAddress = await master.getGetWalletAddress(treasury.address);
  const recipientWalletAddress = await master.getGetWalletAddress(recipient.address);
  const tw = chain.openContract(AuroraWallet.fromAddress(treasuryWalletAddress));
  const rw = chain.openContract(AuroraWallet.fromAddress(recipientWalletAddress));
  assert.equal((await tw.getGetWalletData()).balance, data.totalSupply);

  // Repeated initialization must not issue a second supply.
  await master.send(treasury.getSender(), { value: toNano('0.2') }, null);
  assert.equal((await tw.getGetWalletData()).balance, data.totalSupply);
  assert.equal((await master.getGetJettonData()).totalSupply, data.totalSupply);

  await tw.send(treasury.getSender(), { value: toNano('0.3') }, {
    $$type: 'JettonTransfer',
    queryId: 1n,
    amount: 1000000000n,
    destination: recipient.address,
    responseDestination: treasury.address,
    customPayload: null,
    forwardTonAmount: 0n,
    forwardPayload: beginCell().endCell().asSlice()
  });
  assert.equal((await rw.getGetWalletData()).balance, 1000000000n);
  assert.equal((await tw.getGetWalletData()).balance, 99999999000000000n);

  await rw.send(recipient.getSender(), { value: toNano('0.2') }, {
    $$type: 'JettonBurn',
    queryId: 2n,
    amount: 1000000000n,
    responseDestination: recipient.address,
    customPayload: null
  });
  assert.equal((await rw.getGetWalletData()).balance, 0n);
  data = await master.getGetJettonData();
  assert.equal(data.totalSupply, 99999999000000000n);
});
