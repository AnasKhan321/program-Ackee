use anchor_lang::prelude::*;

use crate::{  instructions::{ Comment, Tweet}};
use crate::constant::*;
use crate::error::ErrorCode;


#[derive(Accounts)]
#[instruction(tweet_id : String)]
pub struct RemoveCommentI<'info> {

    #[account(mut)]
    pub signer : Signer<'info> , 
    #[account(
        mut,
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


}

pub fn remove_comment_f(ctx : Context<RemoveCommentI>, tweet_id : String) -> Result<()> {

    require!(ctx.accounts.comment.is_active , ErrorCode::CommentNotFound);
    require!(ctx.accounts.comment.owner_key == ctx.accounts.signer.key() , ErrorCode::Unauthorized);

    ctx.accounts.tweet.comment_count -= 1 ; 

    ctx.accounts.comment.close(ctx.accounts.signer.to_account_info())?;


    Ok(())
}