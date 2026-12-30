// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import {Test} from "forge-std/Test.sol";
import {AuroraID} from "../contracts/AuroraID.sol";

contract AuroraIDTest is Test {
    AuroraID internal token;
    address internal deployer = address(this);
    address internal alice = address(0xA11CE);
    address internal bob = address(0xB0B);

    uint256 internal constant EXPECTED_SUPPLY = 100_000_000 * 10 ** 9;

    function setUp() public {
        token = new AuroraID();
    }

    function testMetadataAndPrecision() public view {
        assertEq(token.name(), "AURORA I.D.");
        assertEq(token.symbol(), "AURID");
        assertEq(token.decimals(), 9);
    }

    function testFixedSupplyMintedOnceToDeployer() public view {
        assertEq(token.MAX_SUPPLY(), EXPECTED_SUPPLY);
        assertEq(token.totalSupply(), EXPECTED_SUPPLY);
        assertEq(token.balanceOf(deployer), EXPECTED_SUPPLY);
        assertEq(token.balanceOf(alice), 0);
    }

    function testTransferPreservesSupply() public {
        uint256 amount = 125_000 * 10 ** 9;
        token.transfer(alice, amount);

        assertEq(token.balanceOf(alice), amount);
        assertEq(token.balanceOf(deployer), EXPECTED_SUPPLY - amount);
        assertEq(token.totalSupply(), EXPECTED_SUPPLY);
    }

    function testTransferFromSucceedsWithAllowance() public {
        uint256 amount = 3 * 10 ** 9;
        token.approve(alice, amount);

        vm.prank(alice);
        token.transferFrom(deployer, bob, amount);

        assertEq(token.balanceOf(bob), amount);
        assertEq(token.balanceOf(deployer), EXPECTED_SUPPLY - amount);
        assertEq(token.allowance(deployer, alice), 0);
        assertEq(token.totalSupply(), EXPECTED_SUPPLY);
    }

    function testTransferFromRevertsWithoutAllowance() public {
        uint256 amount = 3 * 10 ** 9;

        vm.prank(alice);
        vm.expectRevert();
        token.transferFrom(deployer, bob, amount);

        assertEq(token.balanceOf(bob), 0);
        assertEq(token.totalSupply(), EXPECTED_SUPPLY);
    }

    function testFuzzTransfersCannotChangeTotalSupply(uint96 rawAmount) public {
        uint256 amount = bound(uint256(rawAmount), 0, EXPECTED_SUPPLY);
        token.transfer(alice, amount);
        assertEq(token.totalSupply(), EXPECTED_SUPPLY);
        assertEq(token.balanceOf(alice), amount);
    }
}
