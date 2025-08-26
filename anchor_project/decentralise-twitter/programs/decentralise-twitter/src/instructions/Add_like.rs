use anchor_lang::prelude::*;
use crate::constant::{LIKE_SEED, TWEET_SEED};
use crate::instructions::AddTweet::Tweet;
use crate::error::ErrorCode;

#[account]
#[derive(InitSpace)]
pub struct Like{
    #[max_len(80)]
    pub tweet_id : String , 
    pub tweet_key : Pubkey , 
    pub owner_key : Pubkey , 
    pub is_active : bool , 
}



#[derive(Accounts)]
#[instruction(tweet_id : String)]
pub struct AddLikeI<'info> {

    #[account(mut)]
    pub signer : Signer<'info > , 
    #[account(
        init_if_needed,
        payer = signer , 
        space = 8 + Like::INIT_SPACE , 
        seeds = [LIKE_SEED , tweet_id.as_bytes() , signer.key().as_ref()],
        bump
    )]
    pub like : Account<'info , Like> , 
    #[account(
        mut,
        seeds = [TWEET_SEED , tweet_id.as_bytes()],
        bump
    )]
    pub tweet : Account<'info , Tweet> , 
    pub system_program : Program<'info , System> , 
}

pub fn AddLikeF(ctx : Context<AddLikeI>, tweet_id : String) -> Result<()> {
    require!(!ctx.accounts.like.is_active , ErrorCode::AlreadyLiked);
    ctx.accounts.like.tweet_id = tweet_id ; 
    ctx.accounts.like.tweet_key = ctx.accounts.tweet.key() ; 
    ctx.accounts.like.owner_key = ctx.accounts.signer.key() ; 
    ctx.accounts.like.is_active = true ; 
    ctx.accounts.tweet.like += 1 ; 
    Ok(())
}