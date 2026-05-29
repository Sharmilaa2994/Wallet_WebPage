from web3 import Web3
import json
import os

# ✅ Connect (Ganache)
w3 = Web3(Web3.HTTPProvider("https://sepolia.infura.io/v3/908971d238954ed7986be92e4b493c18"))

if not w3.is_connected():
    raise Exception("❌ Blockchain not connected")

# ✅ Contract address
contract_address = Web3.to_checksum_address("0x22Dcbb65317f2D8EEA03A7d78FD579a088d93b1D")

# ✅ Load ABI safely
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
abi_path = os.path.join(BASE_DIR, "abi.json")

with open(abi_path) as f:
    abi = json.load(f)

contract = w3.eth.contract(address=contract_address, abi=abi)

# ✅ Wallet config
account = Web3.to_checksum_address("0xD3fc09481fE00325e13e83b27F53b9512c8c2773")
private_key = "c57edaaa55524bb9a8ac1fde8be5f37ca17df2936e28e0702de5a9535fb0ebd2"


# 🔹 Get balance
def get_balance(address):
    address = Web3.to_checksum_address(address)
    return contract.functions.getBalance(address).call()


# 🔹 Transfer tokens
def transfer(to, amount):
    to = Web3.to_checksum_address(to)

    nonce = w3.eth.get_transaction_count(account)

    tx = contract.functions.transfer(to, amount).build_transaction({
        "from": account,
        "nonce": nonce,
        "gas": 2000000,
        "gasPrice": w3.to_wei("20", "gwei")
    })

    signed_tx = w3.eth.account.sign_transaction(tx, private_key)

    tx_hash = w3.eth.send_raw_transaction(signed_tx.raw_transaction)

    return w3.to_hex(tx_hash)