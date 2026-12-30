import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Blockchain } from '@ton/sandbox';
import { beginCell, toNano } from '@ton/core';
import { globSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const generated = globSync('build/**/*AuroraJetton.ts');
assert.equal(generated.length, 1, 'Expected exactly one generated AuroraJetton wrapper');
const { AuroraJetton, AuroraWallet } = await import(pathToFileURL(resolve(generated[0])).href);

test('one-time fixed supply, non-mintable, transfer and burn', async () => {
  const chain = await Blockchain.create();
  const treasury = await chain.treasury('treasury');
  const recipient = await chain.treasury('recipient');
  const content = beginCell().storeUint(1, 8).storeStringTail('ipfs://REPLACE_WITH_VERIFIED_CID').endCell();
  const master = chain.openContract(await AuroraJetton.fromInit(treasury.address, content));

  // The master is activated by the first internal message, which issues the supply once.
  await master.send(treasury.getSender(), { value: toNano('0.2') }, null);
  let data = await master.getGetJettonData();
  assert.equal(data.totalSupply, 100000000000000000n);
  assert.equal(data.mintable, false);
  assert.equal(data.adminAddress, null);

  const treasuryWalletAddress = await master.getGetWalletAddress(treasury.address);
  const recipientWalletAddress = await master.getGetWalletAddress(recipient.address);
  const tw = chain.openContract(AuroraWallet.fromAddress(treasuryWalletAddress));
  const rw = chain.openContract(AuroraWallet.fromAddress(recipientWalletAddress));
  assert.equal((await tw.getGetWalletData()).balance, data.totalSupply);

  // Repeated public initialization must not issue a second supply.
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
