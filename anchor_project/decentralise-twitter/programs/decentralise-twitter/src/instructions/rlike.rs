use anchor_lang::prelude::*;

use crate::instructions::{  Like, Tweet};
use crate::constant::*;
use crate::error::ErrorCode;


#[derive(Accounts)]
#[instruction(tweet_id : String)]
pub struct RemoveLikeI<'info> {

    #[account(mut)]
    pub signer : Signer<'info> , 
    #[account(
        mut,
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


}

pub fn remove_like_f(ctx : Context<RemoveLikeI>, tweet_id : String) -> Result<()> {

    require!(ctx.accounts.like.is_active , ErrorCode::LikeNotFound);
    require!(ctx.accounts.like.owner_key == ctx.accounts.signer.key() , ErrorCode::Unauthorized);

    ctx.accounts.tweet.like -= 1 ; 

    ctx.accounts.like.close(ctx.accounts.signer.to_account_info())?;


    Ok(())
}