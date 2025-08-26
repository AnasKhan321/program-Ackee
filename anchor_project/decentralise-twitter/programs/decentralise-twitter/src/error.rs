use anchor_lang::{ error_code};


#[error_code]

pub enum ErrorCode {
    #[msg("Tweet is too long")]
    TweetTooLong = 1000,
    #[msg("Already Bookmarked")]
    AlreadyBookmarked = 1001,
    #[msg("Already Liked")]
    AlreadyLiked = 1002,
    #[msg("Already Commented")]
    AlreadyCommented = 1003,

    #[msg("Comment is too long")]
    CommentTooLong = 1004,

    #[msg("Bookmark not found")]
    BookmarkNotFound = 1005,


    #[msg("Unauthorized")]
    Unauthorized = 1006,

    #[msg("Comment not found")]
    CommentNotFound = 1007,


    #[msg("Like not found")]
    LikeNotFound = 1008,
}




