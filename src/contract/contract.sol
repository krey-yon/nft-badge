// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";

contract EventBadge is ERC721 {
    uint256 private _tokenIdCounter;
    mapping(address => bool) public hasClaimed;
    
    uint256 public constant MAX_SUPPLY = 500;
    string private constant BASE_URI = "https://ipfs-two-chi.vercel.app/nft-badge/";

    // Events
    event BadgeClaimed(address indexed claimant, uint256 indexed tokenId);

    // Custom errors for gas efficiency
    error AlreadyClaimed();
    error MaxSupplyReached();

    constructor() ERC721("Web3 Conference Badge", "WCB") {}

    function claimBadge() external {
        if (hasClaimed[msg.sender]) revert AlreadyClaimed();
        if (_tokenIdCounter >= MAX_SUPPLY) revert MaxSupplyReached();

        uint256 tokenId = _tokenIdCounter;
        _mint(msg.sender, tokenId);
        
        _tokenIdCounter++;
        hasClaimed[msg.sender] = true;

        emit BadgeClaimed(msg.sender, tokenId);
    }

    // View functions
    function totalSupply() external view returns (uint256) {
        return _tokenIdCounter;
    }

    function remainingSupply() external view returns (uint256) {
        return MAX_SUPPLY - _tokenIdCounter;
    }

    function _baseURI() internal pure override returns (string memory) {
        return BASE_URI;
    }
}
