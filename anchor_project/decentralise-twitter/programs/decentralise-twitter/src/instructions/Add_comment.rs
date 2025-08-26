use anchor_lang::prelude::*;
use crate::constant::{COMMENT_SEED, TWEET_SEED};
use crate::instructions::AddTweet::Tweet;
use crate::error::ErrorCode;

#[account]
#[derive(InitSpace)]
pub struct Comment {

    #[max_len(80)]
    pub tweet_id : String , 
    pub tweet_key : Pubkey , 
    pub owner_key : Pubkey ,

    #[max_len(280)]
    pub comment : String , 
    pub is_active : bool , 

}


#[derive(Accounts)]
#[instruction(tweet_id : String)]
pub struct AddCommentI<'info> {

    #[account(mut)]
    pub signer : Signer<'info> , 
    #[account(  
        init_if_needed,
        payer = signer , 
        space = 8 + Comment::INIT_SPACE , 
        seeds = [COMMENT_SEED , tweet_id.as_bytes() , signer.key().as_ref()],
        bump
    )]
    pub comment : Account<'info , Comment> , 
    #[account(
        mut,
        seeds = [TWEET_SEED , tweet_id.as_bytes()],
        bump
    )]
    pub tweet : Account<'info , Tweet> , 
    pub system_program : Program<'info , System> , 
}


pub fn AddCommentF(ctx : Context<AddCommentI>, tweet_id : String , comment : String) -> Result<()> {
    require!(!ctx.accounts.comment.is_active , ErrorCode::AlreadyCommented);
    require!((comment.len() <= 280) , ErrorCode::CommentTooLong);
    ctx.accounts.comment.tweet_id = tweet_id ; 
    ctx.accounts.comment.tweet_key = ctx.accounts.tweet.key() ; 
    ctx.accounts.comment.owner_key = ctx.accounts.signer.key() ; 
    ctx.accounts.comment.comment = comment ; 
    ctx.accounts.comment.is_active = true ; 
    ctx.accounts.tweet.comment_count += 1 ; 
    Ok(())
}