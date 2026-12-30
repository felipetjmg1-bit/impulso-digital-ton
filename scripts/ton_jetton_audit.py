#!/usr/bin/env python3
"""Read-only TON Jetton Master audit. No keys, signing, or deployment."""
import argparse
import base64
import json
import re
import sys
import urllib.error
import urllib.request

RAW = re.compile(r"^(-?\\d+):([0-9a-fA-F]{64})$")

def crc16(data):
    crc = 0
    for byte in data:
        crc ^= byte << 8
        for _ in range(8):
            crc = ((crc << 1) ^ 0x1021) & 0xffff if crc & 0x8000 else (crc << 1) & 0xffff
    return crc.to_bytes(2, "big")

def raw_address(value, network):
    m = RAW.fullmatch(value)
    if m:
        wc = int(m.group(1))
        if not -128 <= wc <= 127:
            raise ValueError("workchain outside int8 range")
        return f"{wc}:{m.group(2).lower()}"
    try:
        data = base64.b64decode(value + "=" * (-len(value) % 4), altchars=b"-_", validate=True)
    except (ValueError, TypeError) as exc:
        raise ValueError("invalid friendly address") from exc
    if len(data) != 36 or crc16(data[:34]) != data[34:]:
        raise ValueError("invalid friendly address checksum")
    tag = data[0]
    if (tag & 0x7f) not in (0x11, 0x51):
        raise ValueError("invalid friendly address tag")
    if bool(tag & 0x80) != (network == "testnet"):
        raise ValueError("friendly address network flag does not match selected network")
    return f"{int.from_bytes(data[1:2], 'big', signed=True)}:{data[2:34].hex()}"

def number(item):
    if not isinstance(item, list) or len(item) != 2 or item[0] not in ("num", "int"):
        raise ValueError("unexpected numeric stack entry")
    value = item[1]
    if not isinstance(value, (str, int)) or isinstance(value, bool):
        raise ValueError("invalid stack number")
    return int(value, 0) if isinstance(value, str) and value.startswith(("0x", "-0x")) else int(value)

def rpc(endpoint, address, api_key=None):
    body = json.dumps({"id": 1, "jsonrpc": "2.0", "method": "runGetMethod",
                       "params": {"address": address, "method": "get_jetton_data", "stack": []}}).encode()
    headers = {"Content-Type": "application/json"}
    if api_key:
        headers["X-API-Key"] = api_key
    req = urllib.request.Request(endpoint, data=body, headers=headers)
    with urllib.request.urlopen(req, timeout=20) as response:
        data = json.load(response)
    if not isinstance(data, dict) or data.get("error") or data.get("ok") is False:
        raise ValueError("RPC error")
    result = data.get("result", data)
    if result.get("exit_code") != 0:
        raise ValueError("get_jetton_data failed")
    stack = result.get("stack")
    if not isinstance(stack, list) or len(stack) != 5:
        raise ValueError("unexpected Jetton stack shape")
    return stack

def format_units(value, decimals):
    scale = 10 ** decimals
    whole, fraction = divmod(value, scale)
    return str(whole) if decimals == 0 else f"{whole}.{fraction:0{decimals}d}"

def inspect_stack(stack, expected_cap_base_units, decimals, expected_closed=False):
    if not 0 <= decimals <= 18:
        raise ValueError("decimals must be between 0 and 18")
    if expected_cap_base_units <= 0:
        raise ValueError("expected cap must be positive")
    supply, mintable = number(stack[0]), number(stack[1])
    if supply < 0 or mintable not in (0, -1, 1):
        raise ValueError("invalid Jetton data")
    return {
        "total_supply_base_units": str(supply),
        "total_supply_tokens": format_units(supply, decimals),
        "decimals_assumed_for_display": decimals,
        "expected_cap_base_units": str(expected_cap_base_units),
        "within_cap": supply <= expected_cap_base_units,
        "mintable": mintable != 0,
        "expected_closed_matches": (mintable == 0) if expected_closed else None,
        "admin_stack_type": stack[2][0],
        "content_stack_type": stack[3][0],
        "wallet_code_stack_type": stack[4][0],
        "cap_proven_by_this_query": False,
        "decimals_proven_by_this_query": False
    }

def self_test():
    cap = 100_000_000_000_000_000
    decimals = 9
    assert raw_address("0:" + "AB"*32, "mainnet") == "0:" + "ab"*32
    payload = bytes([0x91, 0]) + bytes(32)
    friendly = base64.urlsafe_b64encode(payload + crc16(payload)).decode().rstrip("=")
    assert raw_address(friendly, "testnet") == "0:" + "00"*32
    try:
        raw_address(friendly, "mainnet")
        raise AssertionError("network mismatch accepted")
    except ValueError:
        pass
    stack = [["num", hex(cap)], ["num", "0x0"], ["slice", ""], ["cell", ""], ["cell", ""]]
    report = inspect_stack(stack, cap, decimals, True)
    assert report["expected_closed_matches"] and report["within_cap"]
    assert report["total_supply_tokens"] == "100000000.000000000"
    stack[0] = ["num", hex(cap + 1)]
    assert not inspect_stack(stack, cap, decimals)["within_cap"]
    print("self-test passed")

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--self-test", action="store_true")
    parser.add_argument("--network", choices=("mainnet", "testnet"))
    parser.add_argument("--address")
    parser.add_argument("--endpoint", help="trusted Toncenter-compatible JSON-RPC endpoint")
    parser.add_argument("--expected-cap-base-units", type=int)
    parser.add_argument("--decimals", type=int)
    parser.add_argument("--expect-closed", action="store_true")
    args = parser.parse_args()
    if args.self_test:
        self_test()
        return
    if not all((args.network, args.address, args.endpoint, args.expected_cap_base_units is not None, args.decimals is not None)):
        parser.error("--network, --address, --endpoint, --expected-cap-base-units and --decimals are required")
    address = raw_address(args.address, args.network)
    stack = rpc(args.endpoint, address)
    report = {"network": args.network, "master": address,
              **inspect_stack(stack, args.expected_cap_base_units, args.decimals, args.expect_closed),
              "limitations": "Getter output does not prove hard cap in bytecode, metadata decimals, or authenticity of endpoint. Verify code, admin, TEP-64 metadata and independent explorer separately."}
    print(json.dumps(report, indent=2, ensure_ascii=False))
    if not report["within_cap"] or report["expected_closed_matches"] is False:
        sys.exit(2)

if __name__ == "__main__":
    try:
        main()
    except (ValueError, OSError, urllib.error.URLError, json.JSONDecodeError) as exc:
        print(f"Audit failed: {exc}", file=sys.stderr)
        sys.exit(1)
