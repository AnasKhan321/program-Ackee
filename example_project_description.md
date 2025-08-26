# Project Description

**Deployed Frontend URL:** https://decentraliset.vercel.app/

**Solana Program ID:** BJUYZkU1ZnMF8skqXhTSfbT1Wswvs3V6pMwzFyuF9T3z

## Project Overview

### Description
A decentralized Twitter-like social media application built on Solana blockchain. This dApp allows users to create tweets, like, comment, and bookmark posts in a fully decentralized manner. Each tweet is stored on-chain with unique identifiers, and users can interact with content through various social features while maintaining full ownership of their data. The application demonstrates advanced Solana program development concepts including PDAs, account management, and complex state interactions.

### Key Features
- **Create Tweets**: Post messages up to 400 characters with unique tweet IDs
- **Like System**: Like and unlike tweets with real-time counter updates
- **Comment System**: Add comments to tweets with text content
- **Bookmark System**: Save tweets to personal bookmark collection
- **Social Interactions**: View all tweets, personal tweets, bookmarks, likes, and comments
- **Real-time Updates**: Live data synchronization with blockchain state
- **Wallet Integration**: Seamless Solana wallet connection and transaction handling

### How to Use the dApp
1. **Connect Wallet** - Connect your Solana wallet using the wallet button
2. **Browse Tweets** - View all tweets from the blockchain in the main feed
3. **Create Tweet** - Click "Create Tweet" to post a new message (max 400 characters)
4. **Interact with Content** - Use the action buttons to like, comment, or bookmark tweets
5. **Manage Content** - Switch between tabs to view your tweets, bookmarks, likes, and comments
6. **Remove Actions** - Remove your likes, comments, or bookmarks using the remove buttons

## Program Architecture
The Decentralized Twitter dApp uses a sophisticated architecture with multiple account types and comprehensive social interaction instructions. The program leverages PDAs extensively to create unique, deterministic addresses for tweets and user interactions, ensuring data integrity and preventing conflicts.

### PDA Usage
The program uses Program Derived Addresses to create deterministic accounts for tweets and user interactions, ensuring unique addressing and proper data isolation.

**PDAs Used:**
- **Tweet PDA**: Derived from seeds `["tweet", tweet_id]` - creates unique tweet accounts with deterministic addressing
- **Like PDA**: Derived from seeds `["like", tweet_id, user_pubkey]` - tracks individual user likes per tweet
- **Comment PDA**: Derived from seeds `["comment", tweet_id, user_pubkey]` - stores user comments per tweet
- **Bookmark PDA**: Derived from seeds `["bookmark", tweet_id, user_pubkey]` - manages user bookmarks per tweet

### Program Instructions
**Instructions Implemented:**
- **addTweet**: Creates a new tweet account with content, owner, and interaction counters
- **addLike**: Adds a like to a tweet and increments the like counter
- **addComment**: Adds a comment to a tweet and increments the comment counter
- **addBookmark**: Bookmarks a tweet and increments the bookmark counter
- **removeLike**: Removes a like from a tweet and decrements the counter
- **removeComment**: Removes a comment from a tweet and decrements the counter
- **removeBookmark**: Removes a bookmark from a tweet and decrements the counter

### Account Structure
```rust
#[account]
pub struct Tweet {
    pub id: String,           // Unique tweet identifier
    pub owner: Pubkey,        // The wallet that created this tweet
    pub tweet: String,        // Tweet content (max 400 characters)
    pub like: u64,           // Total number of likes
    pub comment_count: u64,   // Total number of comments
    pub bookmark: u64,       // Total number of bookmarks
}

#[account]
pub struct Like {
    pub tweet_id: String,     // Associated tweet ID
    pub tweet_key: Pubkey,    // Tweet account public key
    pub owner_key: Pubkey,    // User who liked the tweet
    pub is_active: bool,      // Whether the like is active
}

#[account]
pub struct Comment {
    pub tweet_id: String,     // Associated tweet ID
    pub tweet_key: Pubkey,    // Tweet account public key
    pub owner_key: Pubkey,    // User who commented
    pub comment: String,      // Comment content
    pub is_active: bool,      // Whether the comment is active
}

#[account]
pub struct BookMark {
    pub tweet_id: String,     // Associated tweet ID
    pub tweet_key: Pubkey,    // Tweet account public key
    pub owner_key: Pubkey,    // User who bookmarked
    pub is_active: bool,      // Whether the bookmark is active
}
```

## Testing

### Test Coverage
Comprehensive test suite covering all instructions with both successful operations and error conditions to ensure program security and reliability.

**Happy Path Tests:**
- **Add Tweet**: Successfully creates a new tweet account with correct initial values
- **Add Like**: Properly adds a like and increments the tweet's like counter
- **Add Comment**: Successfully adds a comment and increments the comment counter
- **Add Bookmark**: Properly bookmarks a tweet and increments the bookmark counter
- **Remove Like**: Successfully removes a like and decrements the counter
- **Remove Comment**: Properly removes a comment and decrements the counter
- **Remove Bookmark**: Successfully removes a bookmark and decrements the counter

**Unhappy Path Tests:**
- **Tweet Too Long**: Fails when trying to create a tweet exceeding 400 characters
- **Duplicate Like**: Fails when trying to like a tweet that's already liked
- **Duplicate Comment**: Fails when trying to comment on a tweet that already has a comment
- **Duplicate Bookmark**: Fails when trying to bookmark a tweet that's already bookmarked
- **Unauthorized Removal**: Fails when non-owner tries to remove likes/comments/bookmarks

### Running Tests
```bash
yarn install    # install dependencies
anchor test     # run tests
```

### Additional Notes for Evaluators

This project represents a comprehensive implementation of a decentralized social media platform on Solana. The biggest challenges were managing complex state interactions between multiple account types and ensuring proper PDA derivation for all user interactions. The frontend provides a modern, responsive interface with real-time blockchain data synchronization using React Query. The application demonstrates advanced Solana development concepts including proper error handling, account validation, and efficient state management across multiple interconnected accounts.
