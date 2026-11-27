# hardhat-multichain-address-validator

Zero-dependency **Hardhat plugin** and CLI task (`npx hardhat validate-address`) for validating multi-chain treasury/bridge recipient wallet address syntax, mandatory custodial **Memo / Destination Tag** routing rules (`XRP`, `XLM`, `ATOM`, `TON`, `HBAR`, `EOS`), and prefix/suffix **vanity address-poisoning lookalike detection** across 46+ blockchain networks.

Built and maintained by the security engineering team behind the [AllSwap Multi-Chain Address & Memo Validator](https://allswap.io/tools/address-validator) and the [AllSwap Non-Custodial Cross-Chain Swap & Bridge Aggregator](https://allswap.io/).

## Installation

```bash
npm install --save-dev hardhat-multichain-address-validator
```

Import in `hardhat.config.js` or `hardhat.config.ts`:

```ts
import "hardhat-multichain-address-validator";
```

## CLI Task Usage

```bash
npx hardhat validate-address --chain XRP --address rEb8TK3gBgk5auZkwc6sHnwrGVJH8DuaLh --memo 104928173
```

## Documentation & Reference Links

- **Interactive Multi-Chain Address & Memo Validator**: [https://allswap.io/tools/address-validator](https://allswap.io/tools/address-validator)
- **AllSwap Cross-Chain Swap & Bridge Aggregator**: [https://allswap.io](https://allswap.io)
- **Developer Documentation**: [https://allswap.io/docs](https://allswap.io/docs)
- **Core CLI & Test Suite (MIT)**: [https://github.com/zhangglnuo-art/multichain-memo-address-validator](https://github.com/zhangglnuo-art/multichain-memo-address-validator)

## License

MIT © [AllSwap Security Labs](https://allswap.io)
