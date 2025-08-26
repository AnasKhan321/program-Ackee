# Decentralized Twitter - Solana Blockchain Project

A comprehensive Solana-based decentralized Twitter clone built with the Anchor framework. This project demonstrates how to build a fully decentralized social media platform on the Solana blockchain with features like tweets, likes, comments, and bookmarks.

## 🚀 **LIVE ON SOLANA DEVNET**
**Program ID**: `BJUYZkU1ZnMF8skqXhTSfbT1Wswvs3V6pMwzFyuF9T3z`  
**Status**: ✅ **DEPLOYED AND TESTED**

## 🌐 **LIVE DEMO**
**🔗 Frontend Application**: [https://decentraliset.vercel.app/](https://decentraliset.vercel.app/)  
**📱 Test the dApp**: Connect your wallet and start tweeting!

## 📋 Project Overview

This project implements a decentralized Twitter-like platform where:
- All data is stored as Program Derived Addresses (PDAs) on the Solana blockchain
- Users can create tweets, like them, comment on them, and bookmark them
- All interactions are secured through blockchain-based ownership validation
- The platform is completely decentralized with no central authority

## 🌟 Key Features

### Core Functionality
- **Tweet Creation**: Create tweets with up to 400 characters
- **Like System**: Like and unlike tweets with real-time count updates
- **Comment System**: Add comments (up to 280 characters) to tweets
- **Bookmark System**: Bookmark tweets for later reference
- **Remove Operations**: Remove likes, comments, and bookmarks

### Technical Features
- **PDA-based Architecture**: Enhanced security through Program Derived Addresses
- **Ownership Validation**: Only authorized users can perform specific actions
- **Duplicate Prevention**: Built-in checks prevent duplicate interactions
- **Input Validation**: Strict character limits and data validation
- **Gas Optimization**: Efficient storage and rent refund mechanisms

## 📁 Project Structure

```
anchor_project/
├── decentralise-twitter/          # Main project directory
│   ├── programs/
│   │   └── decentralise-twitter/
│   │       ├── src/
│   │       │   ├── lib.rs         # Main program entry point
│   │       │   ├── constant.rs    # PDA seeds constants
│   │       │   ├── error.rs       # Custom error definitions
│   │       │   └── instructions/  # All instruction implementations
│   │       │       ├── AddTweet.rs
│   │       │       ├── Add_like.rs
│   │       │       ├── Add_comment.rs
│   │       │       ├── Add_bookmark.rs
│   │       │       ├── rlike.rs
│   │       │       ├── rcomment.rs
│   │       │       └── rbookmark.rs
│   │       └── Cargo.toml
│   ├── tests/
│   │   └── decentralise-twitter.ts # Comprehensive test suite
│   ├── Anchor.toml                # Anchor configuration
│   ├── package.json               # Dependencies
│   └── README.md                  # Detailed documentation
└── README.md                      # This file
```

## 🏗️ Architecture

### Smart Contract Design
- **Program ID**: `BJUYZkU1ZnMF8skqXhTSfbT1Wswvs3V6pMwzFyuF9T3z`
- **Network**: Solana Devnet
- **Framework**: Anchor (Rust-based Solana development framework)

### Account Structures
- **Tweet Accounts**: Store tweet content, owner, and engagement metrics
- **Like Accounts**: Track user likes with PDA-based security
- **Comment Accounts**: Store user comments with ownership validation
- **Bookmark Accounts**: Manage user bookmarks with duplicate prevention

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- Rust (latest stable)
- Solana CLI tools
- Anchor CLI

### Installation & Setup

1. **Clone the repository**
```bash
git clone <repository-url>
cd anchor_project
```

2. **Navigate to the project directory**
```bash
cd decentralise-twitter
```

3. **Install dependencies**
```bash
yarn install
```

4. **Build the program**
```bash
anchor build
```

5. **Run tests**
```bash
anchor test
```

## 📚 Documentation

For detailed documentation, implementation details, and usage examples, please refer to:

**[📖 Detailed Documentation](./decentralise-twitter/README.md)**

The detailed README includes:
- Complete API documentation
- Code examples for all operations
- Error handling guide
- Security considerations
- Deployment instructions
- Comprehensive test coverage

## 🧪 Testing

The project includes a comprehensive test suite covering:

### Positive Test Cases ✅
- Tweet creation and validation
- Like/unlike functionality
- Comment addition and removal
- Bookmark management
- Count verification

### Negative Test Cases ❌
- Input validation (character limits)
- Duplicate prevention
- Unauthorized access attempts
- Error handling scenarios

## 🔒 Security Features

1. **PDA-based Security**: All accounts use Program Derived Addresses
2. **Ownership Validation**: Strict permission checks
3. **Duplicate Prevention**: Built-in safeguards against duplicate interactions
4. **Input Validation**: Comprehensive data validation
5. **Account Management**: Proper account closure and rent refund

## 🌐 Deployment

### Current Status
- **Network**: Solana Devnet
- **Program ID**: `BJUYZkU1ZnMF8skqXhTSfbT1Wswvs3V6pMwzFyuF9T3z`
- **Status**: ✅ Live and tested

### Deployment Commands
```bash
# For devnet deployment
anchor deploy --provider.cluster devnet

# For mainnet deployment
anchor deploy --provider.cluster mainnet-beta
```

## 🛠️ Development

### Key Technologies
- **Anchor Framework**: Solana smart contract development
- **Rust**: Core programming language
- **TypeScript**: Testing and client-side code
- **Solana**: Blockchain platform

### Development Workflow
1. Make changes to the Rust program in `programs/decentralise-twitter/src/`
2. Update tests in `tests/decentralise-twitter.ts`
3. Run `anchor build` to compile
4. Run `anchor test` to verify functionality
5. Deploy with `anchor deploy`

## 📊 Performance & Optimization

- **Gas Efficiency**: Optimized account sizes and operations
- **Storage Optimization**: Efficient use of Solana account space
- **Rent Management**: Proper account closure and rent refund
- **PDA Optimization**: Strategic use of Program Derived Addresses


## 🙏 Acknowledgments

- Built with the [Anchor Framework](https://www.anchor-lang.com/)
- Powered by [Solana](https://solana.com/)
- Inspired by decentralized social media concepts
---

**Built with ❤️ using Anchor Framework and Solana**

For detailed implementation information, please see the [comprehensive documentation](./decentralise-twitter/README.md) in the decentralise-twitter folder.