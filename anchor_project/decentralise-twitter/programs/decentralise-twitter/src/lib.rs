use anchor_lang::prelude::*;
use crate::instructions::*;

declare_id!("BJUYZkU1ZnMF8skqXhTSfbT1Wswvs3V6pMwzFyuF9T3z");

pub mod instructions;
pub mod error;
pub mod constant;


#[program]
pub mod decentralise_twitter {
    use super::*;

    pub fn add_tweet(ctx : Context<AddTweetI>, id : String , tweet : String) -> Result<()> {
        return AddTweetF(ctx, id, tweet);
        
     }
      
     pub fn add_like(ctx : Context<AddLikeI>, tweet_id : String) -> Result<()> {
       return AddLikeF(ctx, tweet_id);
 
     }
 
     pub fn add_comment(ctx : Context<AddCommentI>, tweet_id : String , comment : String) -> Result<()> {
        return AddCommentF(ctx, tweet_id, comment);
 
     }
 
 
     pub fn add_bookmark(ctx : Context<AddBookmarkI>, tweet_id : String) -> Result<()> {
        return AddBookmarkF(ctx, tweet_id);
 
     }
 
     pub fn remove_like(ctx : Context<RemoveLikeI>, tweet_id : String) -> Result<()> {
       return remove_like_f(ctx, tweet_id);
 
     }
 
     pub fn remove_comment(ctx : Context<RemoveCommentI>, tweet_id : String) -> Result<()> {
       return remove_comment_f(ctx, tweet_id);
 
     }
 
     pub fn remove_bookmark(ctx : Context<RemoveBookmarkI>, tweet_id : String) -> Result<()> {
       return remove_bookmark_f(ctx, tweet_id);
     }
}


