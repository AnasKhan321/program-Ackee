use anchor_lang::prelude::*;
use crate::error::ErrorCode;
use crate::constant::TWEET_SEED;
#[account]
#[derive(InitSpace)]
pub struct Tweet{
    #[max_len(80)]
    pub id : String ,
    pub owner : Pubkey , 
    #[max_len(400)]
    pub tweet : String , 
    pub like : u64 , 
    pub comment_count : u64 , 
    pub bookmark : u64 ,
    

}

#[derive(Accounts)]
#[instruction(id : String)]
pub struct  AddTweetI<'info>{
    #[account(mut)]
    pub signer : Signer<'info >   , 
    #[account(
        init,
        payer = signer , 
        space = 8 + Tweet::INIT_SPACE , 
        seeds = [TWEET_SEED , id.as_bytes()],
        bump
    )]
    pub tweet : Account<'info , Tweet> , 
    pub system_program : Program<'info , System> , 
}


pub fn AddTweetF(ctx : Context<AddTweetI>, id : String , tweet : String) -> Result<()> {
    require!((tweet.len() <= 400) , ErrorCode::TweetTooLong);
    ctx.accounts.tweet.id = id ; 
    ctx.accounts.tweet.owner = ctx.accounts.signer.key() ; 
    ctx.accounts.tweet.tweet = tweet ; 
    ctx.accounts.tweet.like = 0 ; 
    ctx.accounts.tweet.comment_count = 0 ; 
    ctx.accounts.tweet.bookmark = 0 ; 
    Ok(())
}
