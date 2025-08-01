# Simplified EventBadge Contract Guide

## 📋 Contract Overview

The contract is now ultra-simplified with minimal gas consumption while maintaining essential security features:

### Key Features:

- ✅ **Hardcoded Supply**: Maximum 500 badges (easily changeable)
- ✅ **One Badge Per Address**: Simple mapping prevents double claims
- ✅ **Gas Optimized**: Uses `_mint` instead of `_safeMint`, custom errors
- ✅ **No Owner Functions**: Fully decentralized, no admin controls
- ✅ **Minimal Dependencies**: Only uses basic ERC721

### Contract Stats:

- **Max Supply**: 500 badges (hardcoded)
- **Gas Cost**: ~50,000-70,000 gas per claim
- **Token Name**: "Web3 Conference Badge"
- **Token Symbol**: "WCB"

## 🎨 NFT Metadata Setup

### 1. Metadata Structure

Each NFT needs a JSON metadata file. Here's the standard format:

```json
{
  "name": "Web3 Conference Badge #1",
  "description": "Proof of attendance for Web3 Conference 2024 in San Francisco",
  "image": "https://api.example.com/images/1.png",
  "attributes": [
    {
      "trait_type": "Event",
      "value": "Web3 Conference 2024"
    },
    {
      "trait_type": "Date",
      "value": "March 15, 2024"
    },
    {
      "trait_type": "Location",
      "value": "San Francisco"
    },
    {
      "trait_type": "Badge Type",
      "value": "Attendance"
    },
    {
      "trait_type": "Rarity",
      "value": "Common"
    }
  ],
  "external_url": "https://yourwebsite.com"
}
```

### 2. Hosting Options

#### Option A: IPFS (Recommended - Decentralized)

```bash
# Upload to IPFS and get hash
# Example: QmYourImageHash
BASE_URI = "ipfs://QmYourMetadataFolderHash/"
```

#### Option B: Traditional Web Hosting

```bash
BASE_URI = "https://api.yourapp.com/metadata/"
```

#### Option C: Arweave (Permanent Storage)

```bash
BASE_URI = "https://arweave.net/your-transaction-id/"
```

### 3. File Structure Setup

```
metadata/
├── 0.json          # For token ID 0
├── 1.json          # For token ID 1
├── 2.json          # For token ID 2
├── ...
└── 499.json        # For token ID 499

images/
├── 0.png           # Badge image for token 0
├── 1.png           # Badge image for token 1
├── ...
└── 499.png         # Badge image for token 499
```

### 4. Updating Base URI in Contract

To change the metadata URL, update line 9 in the contract:

```solidity
string private constant BASE_URI = "https://your-new-api.com/metadata/";
```

## 🚀 Deployment Instructions

### 1. Deploy Contract

```solidity
// No constructor parameters needed!
EventBadge badge = new EventBadge();
```

### 2. Frontend Integration

```typescript
// Example with wagmi
import { useWriteContract } from "wagmi";

const { writeContract } = useWriteContract();

const claimBadge = () => {
  writeContract({
    address: "YOUR_CONTRACT_ADDRESS",
    abi: eventBadgeABI,
    functionName: "claimBadge",
  });
};
```

## 🔧 Creating Metadata Files

### Script to Generate Metadata (Node.js)

```javascript
const fs = require("fs");

const generateMetadata = () => {
  for (let i = 0; i < 500; i++) {
    const metadata = {
      name: `Web3 Conference Badge #${i}`,
      description: "Proof of attendance for Web3 Conference 2024",
      image: `https://api.example.com/images/${i}.png`,
      attributes: [
        {
          trait_type: "Event",
          value: "Web3 Conference 2024",
        },
        {
          trait_type: "Token ID",
          value: i.toString(),
        },
        {
          trait_type: "Batch",
          value: Math.floor(i / 100).toString(),
        },
      ],
    };

    fs.writeFileSync(`metadata/${i}.json`, JSON.stringify(metadata, null, 2));
  }
};

generateMetadata();
```

### Using Next.js API Routes

```typescript
// pages/api/metadata/[id].ts
export default function handler(req, res) {
  const { id } = req.query;

  const metadata = {
    name: `Web3 Conference Badge #${id}`,
    description: "Proof of attendance for Web3 Conference 2024",
    image: `https://yourdomain.com/images/${id}.png`,
    attributes: [
      {
        trait_type: "Event",
        value: "Web3 Conference 2024",
      },
      {
        trait_type: "Date",
        value: "March 15, 2024",
      },
    ],
  };

  res.status(200).json(metadata);
}
```

## 🎯 Badge Design Ideas

### Image Variations

1. **Same Design**: All badges look identical
2. **Different Colors**: Vary colors based on token ID
3. **Rarity Tiers**: Different designs for different batches
4. **Dynamic**: Generate images based on claim time/order

### Attribute Ideas

- Event name and date
- Location
- Claim order (Early Bird, Regular, etc.)
- Wallet tier (based on wallet activity)
- Special achievements

## 💡 Best Practices

### 1. Metadata Hosting

- Use IPFS for decentralization
- Have backup hosting options
- Keep metadata immutable after mint

### 2. Image Optimization

- Use 512x512 or 1024x1024 resolution
- Optimize file sizes (< 1MB recommended)
- Support multiple formats (PNG, SVG, GIF)

### 3. Gas Optimization

- The current contract is already optimized
- Consider batching if needed in future
- Monitor gas prices for deployment

## 🔍 Contract Functions

### User Functions

```solidity
claimBadge()          // Claim one badge per address
totalSupply()         // Get current number of minted badges
remainingSupply()     // Get remaining badges available
hasClaimed(address)   // Check if address has claimed
```

### View Functions

```solidity
tokenURI(tokenId)     // Get metadata URL for token
balanceOf(address)    // Get badge count for address
ownerOf(tokenId)      // Get owner of specific token
```

## 🚨 Security Features

✅ **No Reentrancy**: Simple function, no external calls
✅ **Custom Errors**: Gas efficient error handling  
✅ **Supply Cap**: Hardcoded maximum prevents infinite minting
✅ **One Per Address**: Prevents spam and double claims
✅ **No Owner**: Fully decentralized, no admin privileges

This simplified contract provides everything needed for a basic POAP system with minimal gas costs and maximum security!
