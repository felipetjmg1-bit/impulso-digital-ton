// AURORA I.D. - one-time fixed supply issuance, no public mint/admin/upgrade.
const MAX_SUPPLY: Int = 100000000000000000;
const WALLET_FUND: Int = 50000000;

message(0x4d494e54) JettonMint {
    queryId: Int as uint64;
    amount: Int as coins;
}
message(0x0f8a7ea5) JettonTransfer {
    queryId: Int as uint64;
    amount: Int as coins;
    destination: Address;
    responseDestination: Address;
    customPayload: Cell?;
    forwardTonAmount: Int as coins;
    forwardPayload: Slice as remaining;
}
message(0x178d4519) JettonInternalTransfer {
    queryId: Int as uint64;
    amount: Int as coins;
    from: Address;
    responseDestination: Address;
    forwardTonAmount: Int as coins;
    forwardPayload: Slice as remaining;
}
message(0x7362d09c) JettonTransferNotification {
    queryId: Int as uint64;
    amount: Int as coins;
    sender: Address;
    forwardPayload: Slice as remaining;
}
message(0xd53276db) JettonExcesses { queryId: Int as uint64; }
message(0x595f07bc) JettonBurn {
    queryId: Int as uint64;
    amount: Int as coins;
    responseDestination: Address;
    customPayload: Cell?;
}
message(0x7bdd97de) JettonBurnNotification {
    queryId: Int as uint64;
    amount: Int as coins;
    sender: Address;
    responseDestination: Address;
}
struct JettonData {
    totalSupply: Int;
    mintable: Bool;
    adminAddress: Address?;
    jettonContent: Cell;
    jettonWalletCode: Cell;
}
struct JettonWalletData {
    balance: Int;
    owner: Address;
    jetton: Address;
    jettonWalletCode: Cell;
}
contract AuroraJetton {
    treasury: Address;
    content: Cell;
    totalSupply: Int;
    supplyIssued: Bool;
    init(treasury: Address, content: Cell) {
        self.treasury = treasury;
        self.content = content;
        self.totalSupply = 0;
        self.supplyIssued = false;
    }
    receive() {
        require(!self.supplyIssued, "initial supply already issued");
        require(context().value >= ton("0.1"), "insufficient deployment funds");
        self.supplyIssued = true;
        self.totalSupply = MAX_SUPPLY;
        let init: StateInit = initOf AuroraWallet(self.treasury, myAddress(), self.treasury);
        send(SendParameters{
            to: contractAddress(init),
            value: WALLET_FUND,
            bounce: true,
            mode: SendPayGasSeparately,
            code: init.code,
            data: init.data,
            body: JettonMint{queryId: 0, amount: MAX_SUPPLY}.toCell()
        });
    }
    bounced(msg: bounced<JettonMint>) {
        self.supplyIssued = false;
        self.totalSupply = 0;
    }
    receive(msg: JettonBurnNotification) {
        let init: StateInit = initOf AuroraWallet(msg.sender, myAddress(), self.treasury);
        require(sender() == contractAddress(init), "unauthorized burn");
        require(msg.amount > 0 && msg.amount <= self.totalSupply, "invalid burn");
        self.totalSupply -= msg.amount;
        send(SendParameters{
            to: msg.responseDestination,
            value: 0,
            bounce: false,
            mode: SendRemainingValue,
            body: JettonExcesses{queryId: msg.queryId}.toCell()
        });
    }
    get fun get_jetton_data(): JettonData {
        let init: StateInit = initOf AuroraWallet(self.treasury, myAddress(), self.treasury);
        return JettonData{
            totalSupply: self.totalSupply,
            mintable: false,
            adminAddress: null,
            jettonContent: self.content,
            jettonWalletCode: init.code
        };
    }
    get fun get_wallet_address(owner: Address): Address {
        return contractAddress(initOf AuroraWallet(owner, myAddress(), self.treasury));
    }
}
contract AuroraWallet {
    balance: Int;
    owner: Address;
    master: Address;
    treasury: Address;
    init(owner: Address, master: Address, treasury: Address) {
        self.owner = owner;
        self.master = master;
        self.treasury = treasury;
        self.balance = 0;
    }
    receive() { require(sender() == self.master, "only master may deploy"); }
    receive(msg: JettonMint) {
        require(sender() == self.master, "only master may issue initial supply");
        require(self.owner == self.treasury, "initial supply only belongs to treasury");
        require(self.balance == 0 && msg.amount == MAX_SUPPLY, "invalid initial supply");
        self.balance = msg.amount;
    }
    receive(msg: JettonTransfer) {
        require(sender() == self.owner, "not owner");
        require(msg.amount > 0 && msg.amount <= self.balance, "insufficient jettons");
        require(context().value > msg.forwardTonAmount + ton("0.1"), "insufficient TON");
        self.balance -= msg.amount;
        let init: StateInit = initOf AuroraWallet(msg.destination, self.master, self.treasury);
        send(SendParameters{
            to: contractAddress(init),
            value: msg.forwardTonAmount + WALLET_FUND,
            bounce: true,
            mode: SendPayGasSeparately,
            code: init.code,
            data: init.data,
            body: JettonInternalTransfer{
                queryId: msg.queryId,
                amount: msg.amount,
                from: self.owner,
                responseDestination: msg.responseDestination,
                forwardTonAmount: msg.forwardTonAmount,
                forwardPayload: msg.forwardPayload
            }.toCell()
        });
    }
    receive(msg: JettonInternalTransfer) {
        let init: StateInit = initOf AuroraWallet(msg.from, self.master, self.treasury);
        require(sender() == contractAddress(init), "invalid sender wallet");
        require(msg.amount > 0, "invalid amount");
        self.balance += msg.amount;
        if (msg.forwardTonAmount > 0) {
            send(SendParameters{
                to: self.owner,
                value: msg.forwardTonAmount,
                bounce: false,
                mode: SendPayGasSeparately,
                body: JettonTransferNotification{
                    queryId: msg.queryId,
                    amount: msg.amount,
                    sender: msg.from,
                    forwardPayload: msg.forwardPayload
                }.toCell()
            });
        }
        send(SendParameters{
            to: msg.responseDestination,
            value: 0,
            bounce: false,
            mode: SendRemainingValue,
            body: JettonExcesses{queryId: msg.queryId}.toCell()
        });
    }
    receive(msg: JettonBurn) {
        require(sender() == self.owner, "not owner");
        require(msg.amount > 0 && msg.amount <= self.balance, "insufficient jettons");
        require(context().value > ton("0.1"), "insufficient TON");
        self.balance -= msg.amount;
        send(SendParameters{
            to: self.master,
            value: WALLET_FUND,
            bounce: true,
            mode: SendPayGasSeparately,
            body: JettonBurnNotification{
                queryId: msg.queryId,
                amount: msg.amount,
                sender: self.owner,
                responseDestination: msg.responseDestination
            }.toCell()
        });
    }
    bounced(msg: bounced<JettonInternalTransfer>) { self.balance += msg.amount; }
    bounced(msg: bounced<JettonBurnNotification>) { self.balance += msg.amount; }
    get fun get_wallet_data(): JettonWalletData {
        let init: StateInit = initOf AuroraWallet(self.owner, self.master, self.treasury);
        return JettonWalletData{
            balance: self.balance,
            owner: self.owner,
            jetton: self.master,
            jettonWalletCode: init.code
        };
    }
}
