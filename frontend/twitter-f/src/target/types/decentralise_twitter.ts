/**
 * Program IDL in camelCase format in order to be used in JS/TS.
 *
 * Note that this is only a type helper and is not the actual IDL. The original
 * IDL can be found at `target/idl/decentralise_twitter.json`.
 */
export type DecentraliseTwitter = {
  "address": "BJUYZkU1ZnMF8skqXhTSfbT1Wswvs3V6pMwzFyuF9T3z",
  "metadata": {
    "name": "decentraliseTwitter",
    "version": "0.1.0",
    "spec": "0.1.0",
    "description": "Created with Anchor"
  },
  "instructions": [
    {
      "name": "addBookmark",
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
                "path": "tweetId"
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
                "path": "tweetId"
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "tweetId",
          "type": "string"
        }
      ]
    },
    {
      "name": "addComment",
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
                "path": "tweetId"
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
                "path": "tweetId"
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "tweetId",
          "type": "string"
        },
        {
          "name": "comment",
          "type": "string"
        }
      ]
    },
    {
      "name": "addLike",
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
                "path": "tweetId"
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
                "path": "tweetId"
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "tweetId",
          "type": "string"
        }
      ]
    },
    {
      "name": "addTweet",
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
          "name": "systemProgram",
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
      "name": "removeBookmark",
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
                "path": "tweetId"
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
                "path": "tweetId"
              }
            ]
          }
        }
      ],
      "args": [
        {
          "name": "tweetId",
          "type": "string"
        }
      ]
    },
    {
      "name": "removeComment",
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
                "path": "tweetId"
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
                "path": "tweetId"
              }
            ]
          }
        }
      ],
      "args": [
        {
          "name": "tweetId",
          "type": "string"
        }
      ]
    },
    {
      "name": "removeLike",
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
                "path": "tweetId"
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
                "path": "tweetId"
              }
            ]
          }
        }
      ],
      "args": [
        {
          "name": "tweetId",
          "type": "string"
        }
      ]
    }
  ],
  "accounts": [
    {
      "name": "bookMark",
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
      "name": "comment",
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
      "name": "like",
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
      "name": "tweet",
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
      "name": "tweetTooLong",
      "msg": "Tweet is too long"
    },
    {
      "code": 7001,
      "name": "alreadyBookmarked",
      "msg": "Already Bookmarked"
    },
    {
      "code": 7002,
      "name": "alreadyLiked",
      "msg": "Already Liked"
    },
    {
      "code": 7003,
      "name": "alreadyCommented",
      "msg": "Already Commented"
    },
    {
      "code": 7004,
      "name": "commentTooLong",
      "msg": "Comment is too long"
    },
    {
      "code": 7005,
      "name": "bookmarkNotFound",
      "msg": "Bookmark not found"
    },
    {
      "code": 7006,
      "name": "unauthorized",
      "msg": "unauthorized"
    },
    {
      "code": 7007,
      "name": "commentNotFound",
      "msg": "Comment not found"
    },
    {
      "code": 7008,
      "name": "likeNotFound",
      "msg": "Like not found"
    }
  ],
  "types": [
    {
      "name": "bookMark",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "tweetId",
            "type": "string"
          },
          {
            "name": "tweetKey",
            "type": "pubkey"
          },
          {
            "name": "ownerKey",
            "type": "pubkey"
          },
          {
            "name": "isActive",
            "type": "bool"
          }
        ]
      }
    },
    {
      "name": "comment",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "tweetId",
            "type": "string"
          },
          {
            "name": "tweetKey",
            "type": "pubkey"
          },
          {
            "name": "ownerKey",
            "type": "pubkey"
          },
          {
            "name": "comment",
            "type": "string"
          },
          {
            "name": "isActive",
            "type": "bool"
          }
        ]
      }
    },
    {
      "name": "like",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "tweetId",
            "type": "string"
          },
          {
            "name": "tweetKey",
            "type": "pubkey"
          },
          {
            "name": "ownerKey",
            "type": "pubkey"
          },
          {
            "name": "isActive",
            "type": "bool"
          }
        ]
      }
    },
    {
      "name": "tweet",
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
            "name": "commentCount",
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
};
