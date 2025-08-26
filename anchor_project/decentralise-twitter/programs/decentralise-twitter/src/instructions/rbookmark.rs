use anchor_lang::prelude::*;

use crate::{  instructions::{BookMark, Tweet}};
use crate::constant::*;
use crate::error::ErrorCode;


#[derive(Accounts)]
#[instruction(tweet_id : String)]
pub struct RemoveBookmarkI<'info> {

    #[account(mut)]
    pub signer : Signer<'info> , 
    #[account(
        mut,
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


}

pub fn remove_bookmark_f(ctx : Context<RemoveBookmarkI>, tweet_id : String) -> Result<()> {

    require!(ctx.accounts.bookmark.is_active , ErrorCode::BookmarkNotFound);
    require!(ctx.accounts.bookmark.owner_key == ctx.accounts.signer.key() , ErrorCode::Unauthorized);

    ctx.accounts.tweet.bookmark -= 1 ; 

    ctx.accounts.bookmark.close(ctx.accounts.signer.to_account_info())?;


    Ok(())
}