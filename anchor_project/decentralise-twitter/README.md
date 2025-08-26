# Decentralized Twitter Smart Contract

A Solana-based decentralized Twitter clone built with Anchor framework that allows users to create tweets, like them, comment on them, and bookmark them. All data is stored as Program Derived Addresses (PDAs) on the Solana blockchain.

## 🌐 **DEPLOYMENT STATUS**
**✅ DEPLOYED ON SOLANA DEVNET**  
**Program ID**: `BJUYZkU1ZnMF8skqXhTSfbT1Wswvs3V6pMwzFyuF9T3z`

## 🚀 Features

### Core Functionality
- **Create Tweets**: Users can create tweets with up to 400 characters
- **Like Tweets**: Users can like/unlike tweets
- **Comment on Tweets**: Users can add comments (up to 280 characters) to tweets
- **Bookmark Tweets**: Users can bookmark/unbookmark tweets for later reference

### Security Features
- **PDA-based Architecture**: All accounts are Program Derived Addresses for enhanced security
- **Ownership Validation**: Only tweet owners can perform certain actions
- **Duplicate Prevention**: Users cannot like, comment, or bookmark the same tweet multiple times
- **Input Validation**: Tweet and comment length restrictions enforced

## 📁 Project Structure

```
decentralise-twitter/
├── programs/decentralise-twitter/src/
│   ├── lib.rs                 # Main program entry point
│   ├── constant.rs            # PDA seeds constants
│   ├── error.rs               # Custom error definitions
│   └── instructions/
│       ├── mod.rs             # Instruction module exports
│       ├── AddTweet.rs        # Tweet creation logic
│       ├── Add_like.rs        # Like functionality
│       ├── Add_comment.rs     # Comment functionality
│       ├── Add_bookmark.rs    # Bookmark functionality
│       ├── rlike.rs           # Remove like functionality
│       ├── rcomment.rs        # Remove comment functionality
│       └── rbookmark.rs       # Remove bookmark functionality
├── tests/
│   └── decentralise-twitter.ts # Comprehensive test suite
├── Anchor.toml                # Anchor configuration
└── package.json               # Dependencies
```

## 🏗️ Architecture

### Program ID & Deployment
```
Program ID: BJUYZkU1ZnMF8skqXhTSfbT1Wswvs3V6pMwzFyuF9T3z
Network: Solana Devnet
Status: ✅ LIVE
```

### PDA Seeds
- **Tweet**: `["tweet", tweet_id]`
- **Like**: `["like", tweet_id, user_public_key]`
- **Comment**: `["comment", tweet_id, user_public_key]`
- **Bookmark**: `["bookmark", tweet_id, user_public_key]`

### Account Structures

#### Tweet Account
```rust
pub struct Tweet {
    pub id: String,           // Tweet ID (max 80 chars)
    pub owner: Pubkey,        // Tweet owner's public key
    pub tweet: String,        // Tweet content (max 400 chars)
    pub like: u64,           // Number of likes
    pub comment_count: u64,   // Number of comments
    pub bookmark: u64,       // Number of bookmarks
}
```

#### Like Account
```rust
pub struct Like {
    pub tweet_id: String,     // Associated tweet ID
    pub tweet_key: Pubkey,    // Tweet account public key
    pub owner_key: Pubkey,    // User who liked
    pub is_active: bool,      // Like status
}
```

#### Comment Account
```rust
pub struct Comment {
    pub tweet_id: String,     // Associated tweet ID
    pub tweet_key: Pubkey,    // Tweet account public key
    pub owner_key: Pubkey,    // User who commented
    pub comment: String,      // Comment content (max 280 chars)
    pub is_active: bool,      // Comment status
}
```

#### Bookmark Account
```rust
pub struct BookMark {
    pub tweet_id: String,     // Associated tweet ID
    pub tweet_key: Pubkey,    // Tweet account public key
    pub owner_key: Pubkey,    // User who bookmarked
    pub is_active: bool,      // Bookmark status
}
```

## 🧪 Test Suite

The project includes comprehensive tests covering both positive and negative scenarios:

### Positive Test Cases ✅

1. **Add Tweet**: Creates a new tweet and verifies all fields
2. **Add Bookmark**: Bookmarks a tweet and verifies bookmark count
3. **Add Like**: Likes a tweet and verifies like count
4. **Add Comment**: Comments on a tweet and verifies comment count
5. **Remove Like**: Removes a like and verifies count decrease
6. **Remove Comment**: Removes a comment and verifies count decrease
7. **Remove Bookmark**: Removes a bookmark and verifies count decrease

### Negative Test Cases ❌

1. **Tweet Too Long**: Attempts to create a tweet exceeding 400 characters
2. **Duplicate Bookmark**: Attempts to bookmark the same tweet twice
3. **Duplicate Like**: Attempts to like the same tweet twice
4. **Duplicate Comment**: Attempts to comment on the same tweet twice
5. **Unauthorized Like Removal**: Attempts to remove another user's like
6. **Unauthorized Comment Removal**: Attempts to remove another user's comment
7. **Unauthorized Bookmark Removal**: Attempts to remove another user's bookmark

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- Rust (latest stable)
- Solana CLI tools
- Anchor CLI

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd decentralise-twitter
```

2. **Install dependencies**
```bash
yarn install
```

3. **Build the program**
```bash
anchor build
```

4. **Run tests**
```bash
anchor test
```

### Configuration

The project is configured for Solana devnet. Update `Anchor.toml` for different networks:

```toml
[provider]
cluster = "devnet"  # Change to "mainnet-beta" for production
wallet = "~/.config/solana/id.json"
```

## 📋 Instructions

### Creating a Tweet
```typescript
await program.methods.addTweet(tweetId, "Hello, world!")
  .accounts({
    signer: user.publicKey,
    tweet: tweetPda,
    systemProgram: anchor.web3.SystemProgram.programId,
  })
  .signers([user])
  .rpc();
```

### Liking a Tweet
```typescript
await program.methods.addLike(tweetId)
  .accounts({
    signer: user.publicKey,
    like: likePda,
    tweet: tweetPda,
    systemProgram: anchor.web3.SystemProgram.programId,
  })
  .signers([user])
  .rpc();
```

### Commenting on a Tweet
```typescript
await program.methods.addComment(tweetId, "Great tweet!")
  .accounts({
    signer: user.publicKey,
    comment: commentPda,
    tweet: tweetPda,
    systemProgram: anchor.web3.SystemProgram.programId,
  })
  .signers([user])
  .rpc();
```

### Bookmarking a Tweet
```typescript
await program.methods.addBookmark(tweetId)
  .accounts({
    signer: user.publicKey,
    bookmark: bookmarkPda,
    tweet: tweetPda,
    systemProgram: anchor.web3.SystemProgram.programId,
  })
  .signers([user])
  .rpc();
```

## ⚠️ Error Handling

The contract includes comprehensive error handling:

| Error Code | Message | Description |
|------------|---------|-------------|
| 1000 | "Tweet is too long" | Tweet exceeds 400 character limit |
| 1001 | "Already Bookmarked" | User already bookmarked this tweet |
| 1002 | "Already Liked" | User already liked this tweet |
| 1003 | "Already Commented" | User already commented on this tweet |
| 1004 | "Comment is too long" | Comment exceeds 280 character limit |
| 1005 | "Bookmark not found" | Bookmark doesn't exist |
| 1006 | "Unauthorized" | User not authorized for this action |
| 1007 | "Comment not found" | Comment doesn't exist |
| 1008 | "Like not found" | Like doesn't exist |

## 🔒 Security Considerations

1. **PDA-based Security**: All accounts use PDAs, preventing unauthorized access
2. **Ownership Validation**: Only tweet owners can perform certain actions
3. **Duplicate Prevention**: Built-in checks prevent duplicate interactions
4. **Input Validation**: Strict character limits enforced
5. **Account Closure**: Remove operations properly close accounts and refund rent

## 🚀 Deployment

### Current Deployment
**✅ Already Deployed on Devnet**
```bash
Program ID: BJUYZkU1ZnMF8skqXhTSfbT1Wswvs3V6pMwzFyuF9T3z
Network: Solana Devnet
```

### For Local Development
```bash
anchor deploy --provider.cluster devnet
```

### For Mainnet Deployment
```bash
anchor deploy --provider.cluster mainnet-beta
```

## 📊 Gas Optimization

- **Account Reuse**: Uses `init_if_needed` for like/comment/bookmark accounts
- **Efficient Storage**: Optimized account sizes using `InitSpace`
- **Rent Refund**: Account closure returns rent to users


---

**Built with ❤️ using Anchor Framework and Solana**
