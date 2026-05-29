// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Token {

    mapping(address => uint256) public balance;

    function mint(address to, uint256 amount) public {
        balance[to] += amount;
    }

    function transfer(address to, uint256 amount) public {
        require(balance[msg.sender] >= amount, "Low balance");

        balance[msg.sender] -= amount;
        balance[to] += amount;
    }

    function getBalance(address user) public view returns (uint256) {
        return balance[user];
    }
}