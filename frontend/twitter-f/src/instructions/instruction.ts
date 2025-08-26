import { Buffer } from "buffer";
import type { DecentraliseTwitter } from "../target/types/decentralise_twitter";

import { AnchorProvider, Program } from "@coral-xyz/anchor";
import { Connection, PublicKey, SystemProgram, Transaction } from "@solana/web3.js";
import {v4 as uuidv4} from "uuid";

import type { AnchorWallet } from "@solana/wallet-adapter-react";


const TWEET_SEED: Buffer = Buffer.from("tweet");
const BOOKMARK_SEED: Buffer = Buffer.from("bookmark");
const LIKE_SEED: Buffer = Buffer.from("like");
const COMMENT_SEED: Buffer = Buffer.from("comment");
const RPC_URL = "https://api.devnet.solana.com";

;
const IDL = {
  "address": "BJUYZkU1ZnMF8skqXhTSfbT1Wswvs3V6pMwzFyuF9T3z",
  "metadata": {
    "name": "decentralise_twitter",
    "version": "0.1.0",
    "spec": "0.1.0",
    "description": "Created with Anchor"
  },
  "instructions": [
    {
      "name": "add_bookmark",
      "discriminator": [
        41,
        59,
        61,
        115,
        120,
        13,
        177,
        147
      ],
      "accounts": [
        {
          "name": "signer",
          "writable": true,
          "signer": true
        },
        {
          "name": "bookmark",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  98,
                  111,
                  111,
                  107,
                  109,
                  97,
                  114,
                  107
                ]
              },
              {
                "kind": "arg",
                "path": "tweet_id"
              },
              {
                "kind": "account",
                "path": "signer"
              }
            ]
          }
        },
        {
          "name": "tweet",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  116,
                  119,
                  101,
                  101,
                  116
                ]
              },
              {
                "kind": "arg",
                "path": "tweet_id"
              }
            ]
          }
        },
        {
          "name": "system_program",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "tweet_id",
          "type": "string"
        }
      ]
    },
    {
      "name": "add_comment",
      "discriminator": [
        59,
        175,
        193,
        236,
        134,
        214,
        75,
        141
      ],
      "accounts": [
        {
          "name": "signer",
          "writable": true,
          "signer": true
        },
        {
          "name": "comment",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  109,
                  109,
                  101,
                  110,
                  116
                ]
              },
              {
                "kind": "arg",
                "path": "tweet_id"
              },
              {
                "kind": "account",
                "path": "signer"
              }
            ]
          }
        },
        {
          "name": "tweet",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  116,
                  119,
                  101,
                  101,
                  116
                ]
              },
              {
                "kind": "arg",
                "path": "tweet_id"
              }
            ]
          }
        },
        {
          "name": "system_program",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "tweet_id",
          "type": "string"
        },
        {
          "name": "comment",
          "type": "string"
        }
      ]
    },
    {
      "name": "add_like",
      "discriminator": [
        242,
        150,
        92,
        133,
        94,
        167,
        190,
        137
      ],
      "accounts": [
        {
          "name": "signer",
          "writable": true,
          "signer": true
        },
        {
          "name": "like",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  108,
                  105,
                  107,
                  101
                ]
              },
              {
                "kind": "arg",
                "path": "tweet_id"
              },
              {
                "kind": "account",
                "path": "signer"
              }
            ]
          }
        },
        {
          "name": "tweet",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  116,
                  119,
                  101,
                  101,
                  116
                ]
              },
              {
                "kind": "arg",
                "path": "tweet_id"
              }
            ]
          }
        },
        {
          "name": "system_program",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "tweet_id",
          "type": "string"
        }
      ]
    },
    {
      "name": "add_tweet",
      "discriminator": [
        56,
        216,
        223,
        55,
        142,
        29,
        175,
        30
      ],
      "accounts": [
        {
          "name": "signer",
          "writable": true,
          "signer": true
        },
        {
          "name": "tweet",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  116,
                  119,
                  101,
                  101,
                  116
                ]
              },
              {
                "kind": "arg",
                "path": "id"
              }
            ]
          }
        },
        {
          "name": "system_program",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "id",
          "type": "string"
        },
        {
          "name": "tweet",
          "type": "string"
        }
      ]
    },
    {
      "name": "remove_bookmark",
      "discriminator": [
        160,
        239,
        50,
        219,
        158,
        217,
        140,
        219
      ],
      "accounts": [
        {
          "name": "signer",
          "writable": true,
          "signer": true
        },
        {
          "name": "bookmark",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  98,
                  111,
                  111,
                  107,
                  109,
                  97,
                  114,
                  107
                ]
              },
              {
                "kind": "arg",
                "path": "tweet_id"
              },
              {
                "kind": "account",
                "path": "signer"
              }
            ]
          }
        },
        {
          "name": "tweet",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  116,
                  119,
                  101,
                  101,
                  116
                ]
              },
              {
                "kind": "arg",
                "path": "tweet_id"
              }
            ]
          }
        }
      ],
      "args": [
        {
          "name": "tweet_id",
          "type": "string"
        }
      ]
    },
    {
      "name": "remove_comment",
      "discriminator": [
        163,
        33,
        247,
        159,
        142,
        140,
        137,
        109
      ],
      "accounts": [
        {
          "name": "signer",
          "writable": true,
          "signer": true
        },
        {
          "name": "comment",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  109,
                  109,
                  101,
                  110,
                  116
                ]
              },
              {
                "kind": "arg",
                "path": "tweet_id"
              },
              {
                "kind": "account",
                "path": "signer"
              }
            ]
          }
        },
        {
          "name": "tweet",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  116,
                  119,
                  101,
                  101,
                  116
                ]
              },
              {
                "kind": "arg",
                "path": "tweet_id"
              }
            ]
          }
        }
      ],
      "args": [
        {
          "name": "tweet_id",
          "type": "string"
        }
      ]
    },
    {
      "name": "remove_like",
      "discriminator": [
        157,
        253,
        117,
        197,
        249,
        233,
        164,
        228
      ],
      "accounts": [
        {
          "name": "signer",
          "writable": true,
          "signer": true
        },
        {
          "name": "like",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  108,
                  105,
                  107,
                  101
                ]
              },
              {
                "kind": "arg",
                "path": "tweet_id"
              },
              {
                "kind": "account",
                "path": "signer"
              }
            ]
          }
        },
        {
          "name": "tweet",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  116,
                  119,
                  101,
                  101,
                  116
                ]
              },
              {
                "kind": "arg",
                "path": "tweet_id"
              }
            ]
          }
        }
      ],
      "args": [
        {
          "name": "tweet_id",
          "type": "string"
        }
      ]
    }
  ],
  "accounts": [
    {
      "name": "BookMark",
      "discriminator": [
        206,
        114,
        158,
        75,
        105,
        107,
        71,
        26
      ]
    },
    {
      "name": "Comment",
      "discriminator": [
        150,
        135,
        96,
        244,
        55,
        199,
        50,
        65
      ]
    },
    {
      "name": "Like",
      "discriminator": [
        10,
        133,
        129,
        201,
        87,
        218,
        203,
        222
      ]
    },
    {
      "name": "Tweet",
      "discriminator": [
        229,
        13,
        110,
        58,
        118,
        6,
        20,
        79
      ]
    }
  ],
  "errors": [
    {
      "code": 7000,
      "name": "TweetTooLong",
      "msg": "Tweet is too long"
    },
    {
      "code": 7001,
      "name": "AlreadyBookmarked",
      "msg": "Already Bookmarked"
    },
    {
      "code": 7002,
      "name": "AlreadyLiked",
      "msg": "Already Liked"
    },
    {
      "code": 7003,
      "name": "AlreadyCommented",
      "msg": "Already Commented"
    },
    {
      "code": 7004,
      "name": "CommentTooLong",
      "msg": "Comment is too long"
    },
    {
      "code": 7005,
      "name": "BookmarkNotFound",
      "msg": "Bookmark not found"
    },
    {
      "code": 7006,
      "name": "Unauthorized",
      "msg": "Unauthorized"
    },
    {
      "code": 7007,
      "name": "CommentNotFound",
      "msg": "Comment not found"
    },
    {
      "code": 7008,
      "name": "LikeNotFound",
      "msg": "Like not found"
    }
  ],
  "types": [
    {
      "name": "BookMark",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "tweet_id",
            "type": "string"
          },
          {
            "name": "tweet_key",
            "type": "pubkey"
          },
          {
            "name": "owner_key",
            "type": "pubkey"
          },
          {
            "name": "is_active",
            "type": "bool"
          }
        ]
      }
    },
    {
      "name": "Comment",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "tweet_id",
            "type": "string"
          },
          {
            "name": "tweet_key",
            "type": "pubkey"
          },
          {
            "name": "owner_key",
            "type": "pubkey"
          },
          {
            "name": "comment",
            "type": "string"
          },
          {
            "name": "is_active",
            "type": "bool"
          }
        ]
      }
    },
    {
      "name": "Like",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "tweet_id",
            "type": "string"
          },
          {
            "name": "tweet_key",
            "type": "pubkey"
          },
          {
            "name": "owner_key",
            "type": "pubkey"
          },
          {
            "name": "is_active",
            "type": "bool"
          }
        ]
      }
    },
    {
      "name": "Tweet",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "id",
            "type": "string"
          },
          {
            "name": "owner",
            "type": "pubkey"
          },
          {
            "name": "tweet",
            "type": "string"
          },
          {
            "name": "like",
            "type": "u64"
          },
          {
            "name": "comment_count",
            "type": "u64"
          },
          {
            "name": "bookmark",
            "type": "u64"
          }
        ]
      }
    }
  ]
}

const connection = new Connection(RPC_URL, "confirmed");
// const wallet = new Wallet(Keypair.generate() as any);

function createProviderAndProgram(wallet: AnchorWallet) {
  const provider = new AnchorProvider(connection as any, wallet as any, {
    commitment: "confirmed",
    preflightCommitment: "confirmed",
  });

const program = new Program<DecentraliseTwitter>(IDL, provider);

return {provider, program};
}



export const add_tweet = async(tweet:string  , publicKey:PublicKey , wallet: AnchorWallet) : Promise<Transaction>  =>{
    const {program} = createProviderAndProgram(wallet);
    let tweetId = uuidv4();

    const shortTweetId = tweetId.replace(/-/g, '').substring(0, 16);
    let tweet_key = PublicKey.findProgramAddressSync([TWEET_SEED, Buffer.from(shortTweetId)], program.programId)[0];


    const tx = await program.methods.addTweet(shortTweetId , tweet).accounts({
        //@ts-ignore
        tweet: tweet_key,
        signer: publicKey,
    }).transaction();

    return tx ; 

}


export const add_bookmark = async(tweetId:string , payer:PublicKey , wallet: AnchorWallet) : Promise<Transaction>  =>{
    const {program} = createProviderAndProgram(wallet);
    const tweet_key = PublicKey.findProgramAddressSync([TWEET_SEED, Buffer.from(tweetId)], program.programId)[0];
    const bookmark_key = PublicKey.findProgramAddressSync([BOOKMARK_SEED, Buffer.from(tweetId), payer.toBuffer()], program.programId)[0];
    const bookmarktx = await program.methods.addBookmark(tweetId)
      .accounts({
        signer: payer,
        //@ts-ignore
        bookmark: bookmark_key,
        tweet: tweet_key,
        system_program: SystemProgram.programId,
      }).transaction() ; 

      return bookmarktx ; 

}


export const add_like = async(tweetId:string , payer:PublicKey , wallet: AnchorWallet) : Promise<Transaction>  =>{
    const {program} = createProviderAndProgram(wallet);
    const tweet_key = PublicKey.findProgramAddressSync([TWEET_SEED, Buffer.from(tweetId)], program.programId)[0];
    const like_key = PublicKey.findProgramAddressSync([LIKE_SEED, Buffer.from(tweetId), payer.toBuffer()], program.programId)[0];
    const like_tx = await program.methods.addLike(tweetId)
      .accounts({
        signer: payer,
        //@ts-ignore
        like: like_key,
        tweet: tweet_key,
        system_program: SystemProgram.programId,
      }).transaction() ; 

    return like_tx ; 

}


export const add_comment = async(tweetId:string , payer:PublicKey  , comment:string , wallet: AnchorWallet) : Promise<Transaction>  =>{
    const {program} = createProviderAndProgram(wallet);
    const tweet_key = PublicKey.findProgramAddressSync([TWEET_SEED, Buffer.from(tweetId)], program.programId)[0];
    const comment_key = PublicKey.findProgramAddressSync([COMMENT_SEED, Buffer.from(tweetId), payer.toBuffer()], program.programId)[0];
    const comment_tx = await program.methods.addComment(tweetId, comment)
      .accounts({
        signer: payer,
        //@ts-ignore
        comment: comment_key,
        tweet: tweet_key,
        system_program: SystemProgram.programId,
      }).transaction() ; 

    return comment_tx ; 
    }
      


export const get_tweets = async(wallet: AnchorWallet)  =>{
    const {program} = createProviderAndProgram(wallet);
   
    const alltweets = await program.account.tweet.all();
    return alltweets;
}


export const get_my_bookmarks = async(wallet: AnchorWallet  , user : PublicKey)  =>{

  const {program}  = createProviderAndProgram(wallet);

  const bookmarks = await program.account.bookMark.all();
  const mybookmarks = bookmarks.filter((bookmark) => bookmark.account.ownerKey.equals(user));
  return mybookmarks;

}


export const get_my_likes = async(wallet: AnchorWallet  , user : PublicKey)  =>{

  const {program}  = createProviderAndProgram(wallet);
  const likes = await program.account.like.all();
  const mylikes = likes.filter((like) => like.account.ownerKey.equals(user));
  return mylikes;
}



export const get_my_comments = async(wallet: AnchorWallet  , user : PublicKey)  =>{
  const {program}  = createProviderAndProgram(wallet);
  const comments = await program.account.comment.all();
  const mycomments = comments.filter((comment) => comment.account.ownerKey.equals(user));
  return mycomments;
}

export const get_my_tweets = async(wallet: AnchorWallet  , user : PublicKey)  =>{
  const {program}  = createProviderAndProgram(wallet);
  const tweets = await program.account.tweet.all();
  const mytweets = tweets.filter((tweet) => tweet.account.owner.equals(user));
  return mytweets;
}



export const like_tweet = async(tweetId:string , payer:PublicKey , wallet: AnchorWallet) : Promise<Transaction>  =>{

  const {program}  = createProviderAndProgram(wallet);
  const tweet_key = PublicKey.findProgramAddressSync([TWEET_SEED, Buffer.from(tweetId)], program.programId)[0];
  const like_key = PublicKey.findProgramAddressSync([LIKE_SEED, Buffer.from(tweetId), payer.toBuffer()], program.programId)[0];
  const like_tx = await program.methods.addLike(tweetId)
    .accounts({
      signer: payer,
      //@ts-ignore
      like: like_key,
      tweet: tweet_key,
      system_program: SystemProgram.programId,
    }).transaction() ; 

  return like_tx ; 

}


export const AddBookmark = async(tweetId:string , payer:PublicKey , wallet: AnchorWallet) : Promise<Transaction>  =>{

  const {program}  = createProviderAndProgram(wallet);
  const tweet_key = PublicKey.findProgramAddressSync([TWEET_SEED, Buffer.from(tweetId)], program.programId)[0];
  const bookmark_key = PublicKey.findProgramAddressSync([BOOKMARK_SEED, Buffer.from(tweetId), payer.toBuffer()], program.programId)[0];
  const bookmark_tx = await program.methods.addBookmark(tweetId)
    .accounts({
      signer: payer,
      //@ts-ignore
      bookmark: bookmark_key,
      tweet: tweet_key,
      system_program: SystemProgram.programId,
    }).transaction() ; 

  return bookmark_tx ; 
}


export const AddComment = async(tweetId:string , payer:PublicKey , comment:string , wallet: AnchorWallet) : Promise<Transaction>  =>{

  const {program}  = createProviderAndProgram(wallet);
  const tweet_key = PublicKey.findProgramAddressSync([TWEET_SEED, Buffer.from(tweetId)], program.programId)[0];
  const comment_key = PublicKey.findProgramAddressSync([COMMENT_SEED, Buffer.from(tweetId), payer.toBuffer()], program.programId)[0];
  const comment_tx = await program.methods.addComment(tweetId, comment)
    .accounts({
      signer: payer,
      //@ts-ignore
      comment: comment_key,
      tweet: tweet_key,
      system_program: SystemProgram.programId,
    }).transaction() ;
    return comment_tx ; 
}


export const remove_bookmark = async(tweetId:string , payer:PublicKey , wallet: AnchorWallet) : Promise<Transaction>  =>{

  const {program}  = createProviderAndProgram(wallet);
  const tweet_key = PublicKey.findProgramAddressSync([TWEET_SEED, Buffer.from(tweetId)], program.programId)[0];
  const bookmark_key = PublicKey.findProgramAddressSync([BOOKMARK_SEED, Buffer.from(tweetId), payer.toBuffer()], program.programId)[0];
  const bookmark_tx = await program.methods.removeBookmark(tweetId)
    .accounts({
      signer: payer,
      //@ts-ignore
      bookmark: bookmark_key,
      tweet: tweet_key,
      system_program: SystemProgram.programId,
    }).transaction() ;
    return bookmark_tx ; 
}

export const remove_like = async(tweetId:string , payer:PublicKey , wallet: AnchorWallet) : Promise<Transaction>  =>{

  const {program}  = createProviderAndProgram(wallet);
  const tweet_key = PublicKey.findProgramAddressSync([TWEET_SEED, Buffer.from(tweetId)], program.programId)[0];
  const like_key = PublicKey.findProgramAddressSync([LIKE_SEED, Buffer.from(tweetId), payer.toBuffer()], program.programId)[0];
  const like_tx = await program.methods.removeLike(tweetId)
    .accounts({
      signer: payer,
      //@ts-ignore
      like: like_key,
      tweet: tweet_key,
      system_program: SystemProgram.programId,
    }).transaction() ;
    return like_tx ; 
}


export const remove_comment = async(tweetId:string , payer:PublicKey , wallet: AnchorWallet) : Promise<Transaction>  =>{
  const {program}  = createProviderAndProgram(wallet);
  const tweet_key = PublicKey.findProgramAddressSync([TWEET_SEED, Buffer.from(tweetId)], program.programId)[0];
  const comment_key = PublicKey.findProgramAddressSync([COMMENT_SEED, Buffer.from(tweetId), payer.toBuffer()], program.programId)[0];
  const comment_tx = await program.methods.removeComment(tweetId)
    .accounts({
      signer: payer,
      //@ts-ignore
      comment: comment_key,
      tweet: tweet_key,
      system_program: SystemProgram.programId,
    }).transaction() ;
    return comment_tx ; 
}