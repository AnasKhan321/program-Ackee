import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { DecentraliseTwitter } from "../target/types/decentralise_twitter";
import { assert } from "chai";
import { v4 as uuidv4 } from "uuid";

describe("decentralise-twitter", () => {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);
  const program = anchor.workspace.decentralise_twitter as Program<DecentraliseTwitter>;
  const payer = anchor.web3.Keypair.generate();
  const payer2 = anchor.web3.Keypair.generate();
  const TWEET_SEED: Buffer = Buffer.from("tweet");
  const BOOKMARK_SEED: Buffer = Buffer.from("bookmark");
  const LIKE_SEED: Buffer = Buffer.from("like");
  const COMMENT_SEED: Buffer = Buffer.from("comment");


  let tweetId = uuidv4();

  const shortTweetId = tweetId.replace(/-/g, '').substring(0, 16);
  let tweet_key = anchor.web3.PublicKey.findProgramAddressSync([TWEET_SEED, Buffer.from(shortTweetId)], program.programId)[0];


  before(async () => {
    const tx = await provider.connection.requestAirdrop(payer.publicKey, anchor.web3.LAMPORTS_PER_SOL * 10);
    await provider.connection.confirmTransaction(tx);
    const tx2 = await provider.connection.requestAirdrop(payer2.publicKey, anchor.web3.LAMPORTS_PER_SOL * 10);
    await provider.connection.confirmTransaction(tx2);
  });


  it("Add tweet", async () => {
    const _ = await program.methods.addTweet(shortTweetId, "Hello, world!")
      .accounts({
        signer: payer.publicKey,
        tweet: tweet_key,
        system_program: anchor.web3.SystemProgram.programId,
      }).signers([payer])
      .rpc();


    const tweet_account = await program.account.tweet.fetch(tweet_key);

    assert.equal(tweet_account.id, shortTweetId);
    assert.equal(tweet_account.owner.toBase58(), payer.publicKey.toBase58());
    assert.equal(tweet_account.tweet, "Hello, world!");
    assert.equal(tweet_account.like.toString(), "0");
    assert.equal(tweet_account.commentCount.toString(), "0");
    assert.equal(tweet_account.bookmark.toString(), "0");


  });

  it("Add bookmark", async () => {

    const bookmark_key = anchor.web3.PublicKey.findProgramAddressSync([BOOKMARK_SEED, Buffer.from(shortTweetId), payer.publicKey.toBuffer()], program.programId)[0];
    const bookmark = await program.methods.addBookmark(shortTweetId)
      .accounts({
        signer: payer.publicKey,
        bookmark: bookmark_key,
        tweet: tweet_key,
        system_program: anchor.web3.SystemProgram.programId,
      }).signers([payer])
      .rpc();

    const tweet_account = await program.account.tweet.fetch(tweet_key);
    assert.equal(tweet_account.bookmark.toString(), "1");
    const bookmark_account = await program.account.bookMark.fetch(bookmark_key);
    assert.equal(bookmark_account.tweetId, shortTweetId);
    assert.equal(bookmark_account.ownerKey.toBase58(), payer.publicKey.toBase58());
    assert.equal(bookmark_account.isActive, true);

  });

  it("Add like", async () => {

    const like_key = anchor.web3.PublicKey.findProgramAddressSync([LIKE_SEED, Buffer.from(shortTweetId), payer.publicKey.toBuffer()], program.programId)[0];
    const like = await program.methods.addLike(shortTweetId)
      .accounts({
        signer: payer.publicKey,
        like: like_key,
        tweet: tweet_key,
        system_program: anchor.web3.SystemProgram.programId,
      }).signers([payer])
      .rpc();

    const tweet_account = await program.account.tweet.fetch(tweet_key);
    assert.equal(tweet_account.like.toString(), "1");
    const like_account = await program.account.like.fetch(like_key);
    assert.equal(like_account.tweetId, shortTweetId);
    assert.equal(like_account.ownerKey.toBase58(), payer.publicKey.toBase58());
    assert.equal(like_account.isActive, true);

  });

  it("Add comment", async () => {

    const comment_key = anchor.web3.PublicKey.findProgramAddressSync([COMMENT_SEED, Buffer.from(shortTweetId), payer.publicKey.toBuffer()], program.programId)[0];
    const comment = await program.methods.addComment(shortTweetId, "Great tweet!")
      .accounts({
        signer: payer.publicKey,
        comment: comment_key,
        tweet: tweet_key,
        system_program: anchor.web3.SystemProgram.programId,
      }).signers([payer])
      .rpc();

    const tweet_account = await program.account.tweet.fetch(tweet_key);
    assert.equal(tweet_account.commentCount.toString(), "1");
    const comment_account = await program.account.comment.fetch(comment_key);
    assert.equal(comment_account.tweetId, shortTweetId);
    assert.equal(comment_account.ownerKey.toBase58(), payer.publicKey.toBase58());
    assert.equal(comment_account.isActive, true);
    assert.equal(comment_account.comment, "Great tweet!");

  });


  it("Negative test Add Tweet", async () => {
    try {
      const new_tweet_id = uuidv4();
      let shortTweetId1 = new_tweet_id.replace(/-/g, '').substring(0, 8);

      const new_tweet_key = anchor.web3.PublicKey.findProgramAddressSync([TWEET_SEED, Buffer.from(shortTweetId1)], program.programId)[0];

      const new_tweet = await program.methods.addTweet(shortTweetId1, `Artificial Intelligence (AI) is transforming the world by enabling machines 
        to think, learn, and make decisions like humans. From healthcare and education to business and communication, AI increases 
        efficiency and opens new possibilities. It powers virtual assistants, self-driving cars, and medical diagnostics.
         However, concerns such as job loss, data privacy, and ethical risks remain. If used responsibly, 
         AI can become one of humanity’s greatest tools for innovation and progres`).accounts({
        signer: payer.publicKey,
        tweet: new_tweet_key,
        system_program: anchor.web3.SystemProgram.programId,
      }).signers([payer])
        .rpc();


    } catch (error) {
      let error_logs = anchor.AnchorError.parse(error.logs);
      assert.equal(error_logs.error.errorMessage, "Tweet is too long");
    }

  })

  it("Negative test Add Bookmark", async () => {

    try {
      const bookmark_key = anchor.web3.PublicKey.findProgramAddressSync([BOOKMARK_SEED, Buffer.from(shortTweetId), payer.publicKey.toBuffer()], program.programId)[0];
      const bookmark = await program.methods.addBookmark(shortTweetId)
        .accounts({
          signer: payer.publicKey,
          bookmark: bookmark_key,
          tweet: tweet_key,
          system_program: anchor.web3.SystemProgram.programId,
        }).signers([payer])
        .rpc();

      console.log(bookmark);
    } catch (error) {
      let error_logs = anchor.AnchorError.parse(error.logs);
      assert.equal(error_logs.error.errorMessage, "Already Bookmarked");
    }
  })

  it("Negative test Add Like", async () => {
    try {
      const like_key = anchor.web3.PublicKey.findProgramAddressSync([LIKE_SEED, Buffer.from(shortTweetId), payer.publicKey.toBuffer()], program.programId)[0];
      const like = await program.methods.addLike(shortTweetId)
        .accounts({
          signer: payer.publicKey,
          like: like_key,
          tweet: tweet_key,
          system_program: anchor.web3.SystemProgram.programId,
        }).signers([payer])
        .rpc();

      console.log(like);
    } catch (error) {
      let error_logs = anchor.AnchorError.parse(error.logs);
      assert.equal(error_logs.error.errorMessage, "Already Liked");
    }
  })

  it("Negative test Add Comment", async () => {
    try {
      const comment_key = anchor.web3.PublicKey.findProgramAddressSync([COMMENT_SEED, Buffer.from(shortTweetId), payer.publicKey.toBuffer()], program.programId)[0];
      const comment = await program.methods.addComment(shortTweetId, "Great tweet!")
        .accounts({
          signer: payer.publicKey,
          comment: comment_key,
          tweet: tweet_key,
          system_program: anchor.web3.SystemProgram.programId,
        }).signers([payer])
        .rpc();

      console.log(comment);
    } catch (error) {
      let error_logs = anchor.AnchorError.parse(error.logs);
      assert.equal(error_logs.error.errorMessage, "Already Commented");
    }
  })


  it("Negative test Remove Like", async () => {
    try {
      const like_key = anchor.web3.PublicKey.findProgramAddressSync([LIKE_SEED, Buffer.from(shortTweetId), payer.publicKey.toBuffer()], program.programId)[0];
      const like = await program.methods.removeLike(shortTweetId)
        .accounts({
          signer: payer2.publicKey,
          like: like_key,
          tweet: tweet_key,
        }).signers([payer2])
        .rpc();
    } catch (error) {
      let error_logs = anchor.AnchorError.parse(error.logs);
      assert.equal(error_logs.error.errorMessage, "A seeds constraint was violated");
    }
  })

  it("Negative test Remove Comment", async () => {


    try {
      const comment_key = anchor.web3.PublicKey.findProgramAddressSync([COMMENT_SEED, Buffer.from(shortTweetId), payer.publicKey.toBuffer()], program.programId)[0];
      const comment = await program.methods.removeComment(shortTweetId)
        .accounts({
          signer: payer2.publicKey,
          comment: comment_key,
          tweet: tweet_key,
        }).signers([payer2])
        .rpc();
    } catch (error) {
      let error_logs = anchor.AnchorError.parse(error.logs);
      assert.equal(error_logs.error.errorMessage, "A seeds constraint was violated");
    }
  })


  it("Negative test Remove Bookmark", async () => {
    try {
      const bookmark_key = anchor.web3.PublicKey.findProgramAddressSync([BOOKMARK_SEED, Buffer.from(shortTweetId), payer.publicKey.toBuffer()], program.programId)[0];
      const bookmark = await program.methods.removeBookmark(shortTweetId)
        .accounts({
          signer: payer2.publicKey,
          bookmark: bookmark_key,
          tweet: tweet_key,
        }).signers([payer2])
        .rpc();
    } catch (error) {
      let error_logs = anchor.AnchorError.parse(error.logs);
      assert.equal(error_logs.error.errorMessage, "A seeds constraint was violated");
    }
  })


  it("Remove like", async () => {
    const like_key = anchor.web3.PublicKey.findProgramAddressSync([LIKE_SEED, Buffer.from(shortTweetId), payer.publicKey.toBuffer()], program.programId)[0];
    const like = await program.methods.removeLike(shortTweetId)
      .accounts({
        signer: payer.publicKey,
        like: like_key,
        tweet: tweet_key,
      }).signers([payer])
      .rpc();

    const tweet_account = await program.account.tweet.fetch(tweet_key);
    assert.equal(tweet_account.like.toString(), "0");

  })

  it("Remove comment", async () => {
    const comment_key = anchor.web3.PublicKey.findProgramAddressSync([COMMENT_SEED, Buffer.from(shortTweetId), payer.publicKey.toBuffer()], program.programId)[0];
    const comment = await program.methods.removeComment(shortTweetId)
      .accounts({
        signer: payer.publicKey,
        comment: comment_key,
        tweet: tweet_key,
      }).signers([payer])
      .rpc();

    const tweet_account = await program.account.tweet.fetch(tweet_key);
    assert.equal(tweet_account.commentCount.toString(), "0");;

  })

  it("Remove bookmark", async () => {

    const bookmark_key = anchor.web3.PublicKey.findProgramAddressSync([BOOKMARK_SEED, Buffer.from(shortTweetId), payer.publicKey.toBuffer()], program.programId)[0];
    const bookmark = await program.methods.removeBookmark(shortTweetId)
      .accounts({
        signer: payer.publicKey,
        bookmark: bookmark_key,
        tweet: tweet_key,
      }).signers([payer])
      .rpc();

    const tweet_account = await program.account.tweet.fetch(tweet_key);
    assert.equal(tweet_account.bookmark.toString(), "0");

  })

});
