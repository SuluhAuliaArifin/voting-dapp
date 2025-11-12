// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Voting {
    address public owner;

    struct Proposal {
        string description;
        uint voteCount;
    }

    mapping(address => bool) public hasVoted;
    Proposal[] public proposals;

    constructor() {
        owner = msg.sender; // otomatis akun deployer (Suluh) jadi owner
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Hanya owner (Suluh) yang bisa melakukan ini");
        _;
    }

    // ✅ hanya Suluh (owner) yang boleh tambah proposal
    function addProposal(string memory _description) public onlyOwner {
        proposals.push(Proposal({description: _description, voteCount: 0}));
    }

    // ✅ semua orang boleh vote, tapi hanya sekali
    function vote(uint _proposalIndex) public {
        require(!hasVoted[msg.sender], "Kamu sudah memilih!");
        require(_proposalIndex < proposals.length, "Proposal tidak valid");

        hasVoted[msg.sender] = true;
        proposals[_proposalIndex].voteCount += 1;
    }

    // ✅ ambil semua proposal
    function getProposals() public view returns (Proposal[] memory) {
        return proposals;
    }
}
