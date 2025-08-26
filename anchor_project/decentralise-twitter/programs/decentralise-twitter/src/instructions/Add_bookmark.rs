use anchor_lang::prelude::*;
use crate::constant::{BOOKMARK_SEED, TWEET_SEED};
use crate::instructions::AddTweet::Tweet;
use crate::error::ErrorCode;

#[account]
#[derive(InitSpace)]
pub struct BookMark{
    #[max_len(80)]
    pub tweet_id : String , 
    pub tweet_key : Pubkey , 
    pub owner_key : Pubkey , 
    pub is_active : bool , 
}




#[derive(Accounts)]
#[instruction(tweet_id : String)]
pub struct  AddBookmarkI<'info> {
    #[account(mut)]
    pub signer : Signer<'info> , 
    #[account(
        init_if_needed,
        payer = signer , 
        space = 8 + BookMark::INIT_SPACE , 
        seeds = [BOOKMARK_SEED , tweet_id.as_bytes() , signer.key().as_ref()],
        bump
    )]
    pub bookmark : Account<'info , BookMark> , 
    #[account(
        mut,
        seeds = [TWEET_SEED , tweet_id.as_bytes()],
        bump
    )]
    pub tweet : Account<'info , Tweet> , 

    pub system_program : Program<'info , System> , 

}

pub fn AddBookmarkF(ctx : Context<AddBookmarkI>, tweet_id : String) -> Result<()> {

    require!(!ctx.accounts.bookmark.is_active , ErrorCode::AlreadyBookmarked);

    ctx.accounts.bookmark.tweet_id = tweet_id ; 
    ctx.accounts.bookmark.tweet_key = ctx.accounts.tweet.key() ; 
    ctx.accounts.bookmark.owner_key = ctx.accounts.signer.key() ; 
    ctx.accounts.tweet.bookmark += 1 ; 
    ctx.accounts.bookmark.is_active = true ; 
    Ok(())
}