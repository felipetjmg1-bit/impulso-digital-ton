// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";

/// @title AURORA I.D.
/// @notice Fixed-supply ERC-20 baseline. No mint, owner, proxy, tax or pause controls.
/// @dev The working ticker "AURID" must be confirmed before any deployment.
contract AuroraID is ERC20 {
    uint8 public constant TOKEN_DECIMALS = 9;
    uint256 public constant MAX_SUPPLY = 100_000_000 * 10 ** TOKEN_DECIMALS;

    constructor() ERC20("AURORA I.D.", "AURID") {
        _mint(msg.sender, MAX_SUPPLY);
    }

    function decimals() public pure override returns (uint8) {
        return TOKEN_DECIMALS;
    }
}
