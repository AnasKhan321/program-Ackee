import {type AnchorWallet } from '@solana/wallet-adapter-react';
import "@solana/wallet-adapter-react-ui/styles.css"
import { useState, useEffect } from 'react';
import { get_tweets, add_tweet, get_my_bookmarks, get_my_likes, get_my_comments, like_tweet, AddBookmark, AddComment, remove_bookmark, remove_like, remove_comment } from '../instructions/instruction';
import { useWallet } from '@solana/wallet-adapter-react';
import { PublicKey } from '@solana/web3.js';
import { useAnchorWallet } from '@solana/wallet-adapter-react';
import { useConnection } from '@solana/wallet-adapter-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast, { Toaster } from 'react-hot-toast';

// TypeScript interfaces
interface Tweet {
    id: number;
    content: string;
    likes: number;
    bookmarks: number;
    comments: number;
    timestamp: string;
    author?: string;
    tweetId?: string;
  }
  
  interface BlockchainTweet {
    publicKey: PublicKey;
    account: {
      id: string;
      owner: PublicKey;
      tweet: string;
      like: any; // BN type from anchor
      commentCount: any; // BN type from anchor
      bookmark: any; // BN type from anchor
    };
  }

  interface BlockchainBookmark {
    publicKey: PublicKey;
    account: {
      tweetId: string;
      tweetKey: PublicKey;
      ownerKey: PublicKey;
      isActive: boolean;
    };
  }

     interface BlockchainLike {
     publicKey: PublicKey;
     account: {
       tweetId: string;
       tweetKey: PublicKey;
       ownerKey: PublicKey;
       isActive: boolean;
     };
   }

   interface BlockchainComment {
     publicKey: PublicKey;
     account: {
       tweetId: string;
       tweetKey: PublicKey;
       ownerKey: PublicKey;
       comment: string;
       isActive: boolean;
     };
   }
const Home = () => {
    const [activeTab, setActiveTab] = useState('tweets');
    const [showTweetDialog, setShowTweetDialog] = useState(false);
    const [showCommentDialog, setShowCommentDialog] = useState(false);
    const [tweetContent, setTweetContent] = useState('');
    const [commentContent, setCommentContent] = useState('');
    const [actionLoading, setActionLoading] = useState<string | null>(null);
    const [selectedTweetId, setSelectedTweetId] = useState<string>('');
    const { publicKey } = useWallet();
    const wallet = useAnchorWallet();
    const { connection } = useConnection();
    const { sendTransaction } = useWallet();
    const queryClient = useQueryClient();

    // Loading Spinner Component
    const LoadingSpinner = ({ size = "w-6 h-6", color = "border-white" }: { size?: string, color?: string }) => (
      <div className={`animate-spin rounded-full border-2 border-gray-300 border-t-2 ${size} ${color}`}></div>
    );

    // Skeleton Loading Component
    const SkeletonLoader = () => (
      <div className="animate-pulse">
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-12 h-12 bg-gray-700 rounded-full"></div>
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-700 rounded w-1/4"></div>
            <div className="h-3 bg-gray-700 rounded w-1/2"></div>
          </div>
        </div>
        <div className="space-y-3">
          <div className="h-4 bg-gray-700 rounded"></div>
          <div className="h-4 bg-gray-700 rounded w-5/6"></div>
          <div className="h-4 bg-gray-700 rounded w-4/6"></div>
        </div>
        <div className="flex items-center space-x-6 mt-4">
          <div className="flex items-center space-x-2">
            <div className="w-5 h-5 bg-gray-700 rounded"></div>
            <div className="h-3 bg-gray-700 rounded w-8"></div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-5 h-5 bg-gray-700 rounded"></div>
            <div className="h-3 bg-gray-700 rounded w-8"></div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-5 h-5 bg-gray-700 rounded"></div>
            <div className="h-3 bg-gray-700 rounded w-8"></div>
          </div>
        </div>
      </div>
    );
         const tabs = [
       { id: 'tweets', label: 'Tweets', icon: '🐦' },
       { id: 'my-tweets', label: 'My Tweets', icon: '👤' },
       { id: 'bookmarks', label: 'Bookmarks', icon: '🔖' },
       { id: 'likes', label: 'Likes', icon: '❤️' },
       { id: 'my-comments', label: 'My Comments', icon: '💬' },
     ];
  
         // React Query hooks for data fetching
     const { data: blockchainTweets = [], isLoading: tweetsLoading, refetch: refetchTweets, error: tweetsError } = useQuery({
       queryKey: ['tweets', publicKey?.toString()],
       queryFn: async () => {
         if (!publicKey || !wallet) return [];
         return await get_tweets(wallet as AnchorWallet);
       },
       enabled: !!publicKey && !!wallet,
     });

     // Show success toast when tweets load
     useEffect(() => {
       if (blockchainTweets.length > 0 && publicKey) {
         toast.success(`🐦 Loaded ${blockchainTweets.length} tweets!`, {
           duration: 2000,
         });
       }
     }, [blockchainTweets.length, publicKey]);

     // Show error toast when tweets fail to load
     useEffect(() => {
       if (tweetsError) {
         toast.error('❌ Failed to load tweets. Please try again.', {
           duration: 4000,
         });
       }
     }, [tweetsError]);

    const { data: blockchainBookmarks = [], refetch: refetchBookmarks } = useQuery({
      queryKey: ['bookmarks', publicKey?.toString()],
      queryFn: async () => {
        if (!publicKey || !wallet) return [];
        return await get_my_bookmarks(wallet as AnchorWallet, publicKey);
      },
      enabled: !!publicKey && !!wallet,
    });

         const { data: blockchainLikes = [], refetch: refetchLikes } = useQuery({
       queryKey: ['likes', publicKey?.toString()],
       queryFn: async () => {
         if (!publicKey || !wallet) return [];
         return await get_my_likes(wallet as AnchorWallet, publicKey);
       },
       enabled: !!publicKey && !!wallet,
     });

     const { data: blockchainComments = [], refetch: refetchComments } = useQuery({
       queryKey: ['comments', publicKey?.toString()],
       queryFn: async () => {
         if (!publicKey || !wallet) return [];
         return await get_my_comments(wallet as AnchorWallet, publicKey);
       },
       enabled: !!publicKey && !!wallet,
     });
  
    // Convert blockchain tweets to display format
    const convertBlockchainTweets = (tweets: BlockchainTweet[]): Tweet[] => {
      return tweets.map((tweet, index) => ({
        id: index + 1,
        content: tweet.account.tweet,
        author: tweet.account.owner.toString().slice(0, 8) + '...',
        likes: tweet.account.like.toNumber() || 0,
        bookmarks: tweet.account.bookmark.toNumber() || 0,
        comments: tweet.account.commentCount.toNumber() || 0,
        timestamp: new Date().toLocaleDateString(), // Using current date as timestamp not available
        tweetId: tweet.account.id, // Add tweet ID for actions
      }));
    };
  
    // Get my tweets (filtered by current user)
    const getMyTweets = (): Tweet[] => {
      if (!publicKey) return [];
      return convertBlockchainTweets(
        blockchainTweets.filter(tweet => 
          tweet.account.owner.toString() === publicKey.toString()
        )
      );
    };

    // Convert blockchain bookmarks to display format
    const convertBlockchainBookmarks = (bookmarks: BlockchainBookmark[]): Tweet[] => {
      return bookmarks.map((bookmark, index) => {
        // Find the actual tweet content from blockchainTweets
        const originalTweet = blockchainTweets.find(tweet => tweet.account.id === bookmark.account.tweetId);
        
        return {
          id: index + 1,
          content: originalTweet ? originalTweet.account.tweet : `Tweet ID: ${bookmark.account.tweetId}`,
          author: originalTweet ? originalTweet.account.owner.toString().slice(0, 8) + '...' : bookmark.account.ownerKey.toString().slice(0, 8) + '...',
          likes: originalTweet ? originalTweet.account.like.toNumber() || 0 : 0,
          bookmarks: originalTweet ? originalTweet.account.bookmark.toNumber() || 0 : 0,
          comments: originalTweet ? originalTweet.account.commentCount.toNumber() || 0 : 0,
          timestamp: new Date().toLocaleDateString(),
          tweetId: bookmark.account.tweetId,
        };
      });
    };

         // Convert blockchain likes to display format
     const convertBlockchainLikes = (likes: BlockchainLike[]): Tweet[] => {
       return likes.map((like, index) => {
         // Find the actual tweet content from blockchainTweets
         const originalTweet = blockchainTweets.find(tweet => tweet.account.id === like.account.tweetId);
         
         return {
           id: index + 1,
           content: originalTweet ? originalTweet.account.tweet : `Tweet ID: ${like.account.tweetId}`,
           author: originalTweet ? originalTweet.account.owner.toString().slice(0, 8) + '...' : like.account.ownerKey.toString().slice(0, 8) + '...',
           likes: originalTweet ? originalTweet.account.like.toNumber() || 0 : 0,
           bookmarks: originalTweet ? originalTweet.account.bookmark.toNumber() || 0 : 0,
           comments: originalTweet ? originalTweet.account.commentCount.toNumber() || 0 : 0,
           timestamp: new Date().toLocaleDateString(),
           tweetId: like.account.tweetId,
         };
       });
     };

                       // Convert blockchain comments to display format
       const convertBlockchainComments = (comments: BlockchainComment[]): Tweet[] => {
         return comments.map((comment, index) => {
           // Find the actual tweet content from blockchainTweets
           const originalTweet = blockchainTweets.find(tweet => tweet.account.id === comment.account.tweetId);
           
           return {
             id: index + 1,
             content: originalTweet 
               ? `🐦 Original tweet: "${originalTweet.account.tweet}"\n\n💬 Your comment: "${comment.account.comment}"`
               : `💬 Your comment: "${comment.account.comment}"\n\n(Original tweet not found)`,
             author: originalTweet ? originalTweet.account.owner.toString().slice(0, 8) + '...' : comment.account.ownerKey.toString().slice(0, 8) + '...',
             likes: originalTweet ? originalTweet.account.like.toNumber() || 0 : 0,
             bookmarks: originalTweet ? originalTweet.account.bookmark.toNumber() || 0 : 0,
             comments: originalTweet ? originalTweet.account.commentCount.toNumber() || 0 : 0,
             timestamp: new Date().toLocaleDateString(),
             tweetId: comment.account.tweetId,
           };
         });
       };
  
         const getTableData = () => {
       switch (activeTab) {
         case 'tweets': return convertBlockchainTweets(blockchainTweets);
         case 'my-tweets': return getMyTweets();
         case 'bookmarks': return convertBlockchainBookmarks(blockchainBookmarks);
         case 'likes': return convertBlockchainLikes(blockchainLikes);
         case 'my-comments': return convertBlockchainComments(blockchainComments);
         default: return convertBlockchainTweets(blockchainTweets);
       }
     };
  
         // Create tweet mutation
     const createTweetMutation = useMutation({
       mutationFn: async () => {
         if (!publicKey || !wallet || !tweetContent.trim()) throw new Error('Missing required data');
         const transaction = await add_tweet(tweetContent, publicKey, wallet);
         return await sendTransaction(transaction, connection);
       },
       onSuccess: () => {
         setTweetContent('');
         setShowTweetDialog(false);
         toast.success('🐦 Tweet created successfully!', {
           duration: 4000,
           style: {
             background: '#10B981',
             color: '#fff',
           },
           iconTheme: {
             primary: '#fff',
             secondary: '#10B981',
           },
         });
         // Delay 2 seconds before refreshing data
         setTimeout(() => {
           queryClient.invalidateQueries({ queryKey: ['tweets'] });
         }, 2000);
       },
       onError: (error) => {
         console.error('Error creating tweet:', error);
         toast.error('❌ Failed to create tweet. Please try again.', {
           duration: 5000,
           style: {
             background: '#EF4444',
             color: '#fff',
           },
         });
       },
     });

    const createTweet = () => {
      createTweetMutation.mutate();
    };

         // Like tweet mutation
     const likeTweetMutation = useMutation({
       mutationFn: async (tweetId: string) => {
         if (!publicKey || !wallet) throw new Error('Wallet not connected');
         const transaction = await like_tweet(tweetId, publicKey, wallet);
         return await sendTransaction(transaction, connection);
       },
       onSuccess: () => {
         toast.success('❤️ Tweet liked successfully!', {
           duration: 3000,
           style: {
             background: '#10B981',
             color: '#fff',
           },
           iconTheme: {
             primary: '#fff',
             secondary: '#10B981',
           },
         });
         // Delay 2 seconds before refreshing data
         setTimeout(() => {
           queryClient.invalidateQueries({ queryKey: ['tweets'] });
           queryClient.invalidateQueries({ queryKey: ['likes'] });
         }, 2000);
       },
       onError: (error) => {
         console.error('Error liking tweet:', error);
         toast.error('❌ Failed to like tweet. Please try again.', {
           duration: 4000,
           style: {
             background: '#EF4444',
             color: '#fff',
           },
         });
       },
     });

    const handleLike = (tweetId: string) => {
      setActionLoading(`like-${tweetId}`);
      likeTweetMutation.mutate(tweetId, {
        onSettled: () => setActionLoading(null),
      });
    };

         // Bookmark tweet mutation
     const bookmarkTweetMutation = useMutation({
       mutationFn: async (tweetId: string) => {
         if (!publicKey || !wallet) throw new Error('Wallet not connected');
         const transaction = await AddBookmark(tweetId, publicKey, wallet);
         return await sendTransaction(transaction, connection);
       },
       onSuccess: () => {
         toast.success('🔖 Tweet bookmarked successfully!', {
           duration: 3000,
           style: {
             background: '#10B981',
             color: '#fff',
           },
           iconTheme: {
             primary: '#fff',
             secondary: '#10B981',
           },
         });
         // Delay 2 seconds before refreshing data
         setTimeout(() => {
           queryClient.invalidateQueries({ queryKey: ['tweets'] });
           queryClient.invalidateQueries({ queryKey: ['bookmarks'] });
         }, 2000);
       },
       onError: (error) => {
         console.error('Error bookmarking tweet:', error);
         toast.error('❌ Failed to bookmark tweet. Please try again.', {
           duration: 4000,
           style: {
             background: '#EF4444',
             color: '#fff',
           },
         });
       },
     });

    const handleBookmark = (tweetId: string) => {
      setActionLoading(`bookmark-${tweetId}`);
      bookmarkTweetMutation.mutate(tweetId, {
        onSettled: () => setActionLoading(null),
      });
    };

         // Comment mutation
     const commentMutation = useMutation({
       mutationFn: async () => {
         if (!publicKey || !wallet || !commentContent.trim() || !selectedTweetId) {
           throw new Error('Missing required data');
         }
         const transaction = await AddComment(selectedTweetId, publicKey, commentContent, wallet);
         return await sendTransaction(transaction, connection);
       },
       onSuccess: () => {
         setCommentContent('');
         setShowCommentDialog(false);
         setSelectedTweetId('');
         toast.success('💬 Comment added successfully!', {
           duration: 3000,
           style: {
             background: '#10B981',
             color: '#fff',
           },
           iconTheme: {
             primary: '#fff',
             secondary: '#10B981',
           },
         });
         // Delay 2 seconds before refreshing data
         setTimeout(() => {
           queryClient.invalidateQueries({ queryKey: ['tweets'] });
           queryClient.invalidateQueries({ queryKey: ['comments'] });
         }, 2000);
       },
       onError: (error) => {
         console.error('Error adding comment:', error);
         toast.error('❌ Failed to add comment. Please try again.', {
           duration: 4000,
           style: {
             background: '#EF4444',
             color: '#fff',
           },
         });
       },
     });

    const handleComment = () => {
      setActionLoading(`comment-${selectedTweetId}`);
      commentMutation.mutate(undefined, {
        onSettled: () => setActionLoading(null),
      });
    };

    // Open comment dialog
    const openCommentDialog = (tweetId: string) => {
      setSelectedTweetId(tweetId);
      setShowCommentDialog(true);
    };

         // Remove bookmark mutation
     const removeBookmarkMutation = useMutation({
       mutationFn: async (tweetId: string) => {
         if (!publicKey || !wallet) throw new Error('Wallet not connected');
         const transaction = await remove_bookmark(tweetId, publicKey, wallet);
         return await sendTransaction(transaction, connection);
       },
       onSuccess: () => {
         toast.success('🗑️ Bookmark removed successfully!', {
           duration: 3000,
           style: {
             background: '#10B981',
             color: '#fff',
           },
           iconTheme: {
             primary: '#fff',
             secondary: '#10B981',
           },
         });
         // Delay 2 seconds before refreshing data
         setTimeout(() => {
           queryClient.invalidateQueries({ queryKey: ['tweets'] });
           queryClient.invalidateQueries({ queryKey: ['bookmarks'] });
         }, 2000);
       },
       onError: (error) => {
         console.error('Error removing bookmark:', error);
         toast.error('❌ Failed to remove bookmark. Please try again.', {
           duration: 4000,
           style: {
             background: '#EF4444',
             color: '#fff',
           },
         });
       },
     });

    const handleRemoveBookmark = (tweetId: string) => {
      setActionLoading(`remove-bookmark-${tweetId}`);
      removeBookmarkMutation.mutate(tweetId, {
        onSettled: () => setActionLoading(null),
      });
    };

         // Remove like mutation
     const removeLikeMutation = useMutation({
       mutationFn: async (tweetId: string) => {
         if (!publicKey || !wallet) throw new Error('Wallet not connected');
         const transaction = await remove_like(tweetId, publicKey, wallet);
         return await sendTransaction(transaction, connection);
       },
       onSuccess: () => {
         toast.success('💔 Like removed successfully!', {
           duration: 3000,
           style: {
             background: '#10B981',
             color: '#fff',
           },
           iconTheme: {
             primary: '#fff',
             secondary: '#10B981',
           },
         });
         // Delay 2 seconds before refreshing data
         setTimeout(() => {
           queryClient.invalidateQueries({ queryKey: ['tweets'] });
           queryClient.invalidateQueries({ queryKey: ['likes'] });
         }, 2000);
       },
       onError: (error) => {
         console.error('Error removing like:', error);
         toast.error('❌ Failed to remove like. Please try again.', {
           duration: 4000,
           style: {
             background: '#EF4444',
             color: '#fff',
           },
         });
       },
     });

         const handleRemoveLike = (tweetId: string) => {
       setActionLoading(`remove-like-${tweetId}`);
       removeLikeMutation.mutate(tweetId, {
         onSettled: () => setActionLoading(null),
       });
     };

     // Remove comment mutation
     const removeCommentMutation = useMutation({
       mutationFn: async (tweetId: string) => {
         if (!publicKey || !wallet) throw new Error('Wallet not connected');
         const transaction = await remove_comment(tweetId, publicKey, wallet);
         return await sendTransaction(transaction, connection);
       },
       onSuccess: () => {
         toast.success('🗑️ Comment removed successfully!', {
           duration: 3000,
           style: {
             background: '#10B981',
             color: '#fff',
           },
           iconTheme: {
             primary: '#fff',
             secondary: '#10B981',
           },
         });
         // Delay 2 seconds before refreshing data
         setTimeout(() => {
           queryClient.invalidateQueries({ queryKey: ['tweets'] });
           queryClient.invalidateQueries({ queryKey: ['comments'] });
         }, 2000);
       },
       onError: (error) => {
         console.error('Error removing comment:', error);
         toast.error('❌ Failed to remove comment. Please try again.', {
           duration: 4000,
           style: {
             background: '#EF4444',
             color: '#fff',
           },
         });
       },
     });

     const handleRemoveComment = (tweetId: string) => {
       setActionLoading(`remove-comment-${tweetId}`);
       removeCommentMutation.mutate(tweetId, {
         onSettled: () => setActionLoading(null),
       });
     };
  
  return (
    <div className="relative">
      {/* Toast Notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#1F2937',
            color: '#fff',
            border: '1px solid #374151',
            borderRadius: '12px',
            fontSize: '14px',
            fontWeight: '500',
          },
          success: {
            duration: 4000,
            style: {
              background: '#10B981',
              color: '#fff',
              border: '1px solid #059669',
            },
          },
          error: {
            duration: 5000,
            style: {
              background: '#EF4444',
              color: '#fff',
              border: '1px solid #DC2626',
            },
          },
        }}
      />

      {/* Global Loading Overlay */}
      {tweetsLoading && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800 flex flex-col items-center space-y-4">
            <div className="relative">
              <LoadingSpinner size="w-12 h-12" color="border-blue-500" />
              <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-purple-500 animate-spin"></div>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-semibold text-white mb-2">Loading Web3 Social Hub</h3>
              <p className="text-gray-400">Fetching data from the blockchain...</p>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-6">
                             {/* Tab Navigation */}
               <div className="flex space-x-1 bg-gray-900 p-1 rounded-xl mb-8">
                 {tabs.map((tab) => {
                   const isLoading = tweetsLoading && (tab.id === 'tweets' || tab.id === 'my-tweets');
                                       const itemCount = tab.id === 'tweets' ? blockchainTweets.length :
                                    tab.id === 'my-tweets' ? blockchainTweets.filter(t => t.account.owner.toString() === publicKey?.toString()).length :
                                    tab.id === 'bookmarks' ? blockchainBookmarks.length :
                                    tab.id === 'likes' ? blockchainLikes.length :
                                    tab.id === 'my-comments' ? blockchainComments.length : 0;
                   
                   return (
                     <button
                       key={tab.id}
                       onClick={() => setActiveTab(tab.id)}
                       className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all duration-200 relative ${
                         activeTab === tab.id
                           ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                           : 'text-gray-400 hover:text-white hover:bg-gray-800'
                       }`}
                     >
                       <span className="text-lg">{tab.icon}</span>
                       <span>{tab.label}</span>
                       {isLoading && (
                         <div className="absolute -top-1 -right-1">
                           <LoadingSpinner size="w-4 h-4" color="border-blue-400" />
                         </div>
                       )}
                       {!isLoading && itemCount > 0 && (
                         <span className="bg-gray-700 text-gray-300 text-xs px-2 py-1 rounded-full ml-1">
                           {itemCount}
                         </span>
                       )}
                     </button>
                   );
                 })}
               </div>

              {/* Table Container */}
              <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden shadow-2xl">
                <div className="p-6 border-b border-gray-800 flex justify-between items-center">
                  <div>
                    <h2 className="text-xl font-semibold text-white">
                      {tabs.find(tab => tab.id === activeTab)?.label}
                    </h2>
                    <p className="text-gray-400 mt-1">
                      {getTableData().length} items found
                    </p>
                  </div>
                  <div className="flex space-x-3">
                    {publicKey && (
                      <button
                        onClick={() => setShowTweetDialog(true)}
                        className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors duration-200 flex items-center space-x-2"
                      >
                        <span>✏️</span>
                        <span>Create Tweet</span>
                      </button>
                    )}
                                                              {publicKey && (
                        <button 
                                                     onClick={() => {
                             refetchTweets();
                             refetchBookmarks();
                             refetchLikes();
                             refetchComments();
                             toast.success('🔄 Data refreshed successfully!', {
                               duration: 2000,
                             });
                           }}
                          disabled={tweetsLoading}
                          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white rounded-lg transition-all duration-200 flex items-center space-x-2 hover:scale-105 disabled:hover:scale-100"
                        >
                          {tweetsLoading ? (
                            <>
                              <LoadingSpinner size="w-4 h-4" color="border-white" />
                              <span>Refreshing...</span>
                            </>
                          ) : (
                            <>
                              <span className="text-lg">🔄</span>
                              <span>Refresh</span>
                            </>
                          )}
                        </button>
                      )}
                  </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                  <table className="w-full">
                                         <thead className="bg-gray-800">
                       <tr>
                         <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                           Content
                         </th>
                         <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                           Author
                         </th>
                         {activeTab !== 'my-comments' && (
                           <>
                             <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                               Likes
                             </th>
                             <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                               Bookmarks
                             </th>
                           </>
                         )}
                         <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                           Comments
                         </th>
                         <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                           Time
                         </th>
                         <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                           Actions
                         </th>
                       </tr>
                     </thead>
                    <tbody className="divide-y divide-gray-800">
                      {getTableData().map((item) => (
                        <tr key={item.id} className="hover:bg-gray-800 transition-colors duration-150">
                          <td className="px-6 py-4">
                            <div className="max-w-md">
                              <p className="text-white text-sm leading-relaxed">
                                {item.content}
                              </p>
                            </div>
                          </td>
                                                     <td className="px-6 py-4">
                             <span className="text-blue-400 font-medium text-sm">
                               {item.author || 'You'}
                             </span>
                           </td>
                           {activeTab !== 'my-comments' && (
                             <>
                               <td className="px-6 py-4">
                                 <div className="flex items-center space-x-1">
                                   <span className="text-red-400">❤️</span>
                                   <span className="text-white text-sm">{item.likes}</span>
                                 </div>
                               </td>
                               <td className="px-6 py-4">
                                 <div className="flex items-center space-x-1">
                                   <span className="text-blue-400">🔖</span>
                                   <span className="text-white text-sm">{item.bookmarks}</span>
                                 </div>
                               </td>
                             </>
                           )}
                           <td className="px-6 py-4">
                             <div className="flex items-center space-x-1">
                               <span className="text-green-400">💬</span>
                               <span className="text-white text-sm">{item.comments}</span>
                             </div>
                           </td>
                           <td className="px-6 py-4">
                             <span className="text-gray-400 text-sm">
                               {item.timestamp}
                             </span>
                           </td>
                                                     <td className="px-6 py-4">
                             {activeTab === 'tweets' || activeTab === 'my-tweets' ? (
                               <div className="flex space-x-2">
                                 <button 
                                   onClick={() => item.tweetId && handleLike(item.tweetId)}
                                   disabled={actionLoading === `like-${item.tweetId}`}
                                   className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all duration-200 action-button disabled:opacity-50"
                                   title="Like"
                                 >
                                                                      {actionLoading === `like-${item.tweetId}` ? (
                                      <LoadingSpinner size="w-4 h-4" color="border-red-400" />
                                    ) : (
                                      '❤️'
                                    )}
                                 </button>
                                 <button 
                                   onClick={() => item.tweetId && openCommentDialog(item.tweetId)}
                                   disabled={actionLoading === `comment-${item.tweetId}`}
                                   className="p-2 text-gray-400 hover:text-green-400 hover:bg-green-400/10 rounded-lg transition-all duration-200 action-button disabled:opacity-50"
                                   title="Comment"
                                 >
                                                                      {actionLoading === `comment-${item.tweetId}` ? (
                                      <LoadingSpinner size="w-4 h-4" color="border-green-400" />
                                    ) : (
                                      '💬'
                                    )}
                                 </button>
                                 <button 
                                   onClick={() => item.tweetId && handleBookmark(item.tweetId)}
                                   disabled={actionLoading === `bookmark-${item.tweetId}`}
                                   className="p-2 text-gray-400 hover:text-blue-400 hover:bg-blue-400/10 rounded-lg transition-all duration-200 action-button disabled:opacity-50"
                                   title="Bookmark"
                                 >
                                                                      {actionLoading === `bookmark-${item.tweetId}` ? (
                                      <LoadingSpinner size="w-4 h-4" color="border-blue-400" />
                                    ) : (
                                      '🔖'
                                    )}
                                 </button>
                               </div>
                             ) : activeTab === 'bookmarks' ? (
                               <div className="flex space-x-2">
                                 <button 
                                   onClick={() => item.tweetId && handleRemoveBookmark(item.tweetId)}
                                   disabled={actionLoading === `remove-bookmark-${item.tweetId}`}
                                   className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all duration-200 action-button disabled:opacity-50"
                                   title="Remove Bookmark"
                                 >
                                                                      {actionLoading === `remove-bookmark-${item.tweetId}` ? (
                                      <LoadingSpinner size="w-4 h-4" color="border-red-500" />
                                    ) : (
                                      '🗑️'
                                    )}
                                 </button>
                               </div>
                             ) : activeTab === 'likes' ? (
                               <div className="flex space-x-2">
                                 <button 
                                   onClick={() => item.tweetId && handleRemoveLike(item.tweetId)}
                                   disabled={actionLoading === `remove-like-${item.tweetId}`}
                                   className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all duration-200 action-button disabled:opacity-50"
                                   title="Remove Like"
                                 >
                                                                      {actionLoading === `remove-like-${item.tweetId}` ? (
                                      <LoadingSpinner size="w-4 h-4" color="border-red-500" />
                                    ) : (
                                      '💔'
                                    )}
                                 </button>
                               </div>
                                                                                                                       ) : activeTab === 'my-comments' ? (
                                 <div className="flex space-x-2">
                                   <button 
                                     onClick={() => item.tweetId && handleRemoveComment(item.tweetId)}
                                     disabled={actionLoading === `remove-comment-${item.tweetId}`}
                                     className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all duration-200 action-button disabled:opacity-50"
                                     title="Remove Comment"
                                   >
                                     {actionLoading === `remove-comment-${item.tweetId}` ? (
                                       <LoadingSpinner size="w-4 h-4" color="border-red-500" />
                                     ) : (
                                       '🗑️'
                                     )}
                                   </button>
                                 </div>
                               ) : (
                                <span className="text-gray-500 text-sm">View only</span>
                              )}
                           </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                                 {/* Loading State */}
                 {tweetsLoading ? (
                   <div className="p-6">
                     <div className="space-y-6">
                       {[...Array(5)].map((_, index) => (
                         <div key={index} className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                           <SkeletonLoader />
                         </div>
                       ))}
                     </div>
                   </div>
                 ) : (
                   <>
                     {/* Empty State */}
                     {!publicKey ? (
                       <div className="p-12 text-center">
                         <div className="text-6xl mb-4 animate-bounce">🔗</div>
                         <h3 className="text-xl font-semibold text-white mb-2">Connect Your Wallet</h3>
                         <p className="text-gray-400">Please connect your Solana wallet to view tweets from the blockchain.</p>
                       </div>
                     ) : getTableData().length === 0 ? (
                       <div className="p-12 text-center">
                         <div className="text-6xl mb-4 animate-pulse">📭</div>
                         <h3 className="text-xl font-semibold text-white mb-2">No items found</h3>
                         <p className="text-gray-400">There are no {activeTab} to display at the moment.</p>
                       </div>
                     ) : null}
                   </>
                 )}
              </div>
            </main>

            {/* Tweet Dialog Modal */}
            {showTweetDialog && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-gray-900 rounded-2xl p-6 w-full max-w-md mx-4 border border-gray-800">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-semibold text-white">Create New Tweet</h3>
                    <button
                      onClick={() => setShowTweetDialog(false)}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      ✕
                    </button>
                  </div>
                  
                  <div className="mb-4">
                                         <textarea
                       value={tweetContent}
                       onChange={(e) => setTweetContent(e.target.value)}
                       placeholder="What's happening in the Web3 world? 🚀"
                       className="w-full h-32 bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-400 resize-none focus:outline-none focus:border-blue-500"
                       maxLength={400}
                     />
                     <div className="flex justify-between items-center mt-2">
                       <span className="text-gray-400 text-sm">
                         {tweetContent.length}/400 characters
                       </span>
                     </div>
                  </div>
                  
                  <div className="flex space-x-3">
                    <button
                      onClick={() => setShowTweetDialog(false)}
                      className="flex-1 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
                    >
                      Cancel
                    </button>
                                         <button
                       onClick={createTweet}
                       disabled={!tweetContent.trim() || createTweetMutation.isPending}
                       className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white rounded-lg transition-colors flex items-center justify-center space-x-2"
                     >
                       {createTweetMutation.isPending ? (
                         <>
                           <LoadingSpinner size="w-4 h-4" color="border-white" />
                           <span>Creating...</span>
                         </>
                       ) : (
                         <>
                           <span>🐦</span>
                           <span>Tweet</span>
                         </>
                       )}
                     </button>
                  </div>
                </div>
              </div>
            )}

            {/* Comment Dialog Modal */}
            {showCommentDialog && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-gray-900 rounded-2xl p-6 w-full max-w-md mx-4 border border-gray-800">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-semibold text-white">Add Comment</h3>
                    <button
                      onClick={() => {
                        setShowCommentDialog(false);
                        setCommentContent('');
                        setSelectedTweetId('');
                      }}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      ✕
                    </button>
                  </div>
                  
                  <div className="mb-4">
                    <textarea
                      value={commentContent}
                      onChange={(e) => setCommentContent(e.target.value)}
                      placeholder="Write your comment... 💬"
                      className="w-full h-32 bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-400 resize-none focus:outline-none focus:border-green-500"
                      maxLength={280}
                    />
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-gray-400 text-sm">
                        {commentContent.length}/280 characters
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex space-x-3">
                    <button
                      onClick={() => {
                        setShowCommentDialog(false);
                        setCommentContent('');
                        setSelectedTweetId('');
                      }}
                      className="flex-1 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleComment}
                      disabled={!commentContent.trim() || actionLoading === `comment-${selectedTweetId}`}
                      className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white rounded-lg transition-colors flex items-center justify-center space-x-2"
                    >
                                             {actionLoading === `comment-${selectedTweetId}` ? (
                         <>
                           <LoadingSpinner size="w-4 h-4" color="border-white" />
                           <span>Commenting...</span>
                         </>
                       ) : (
                        <>
                          <span>💬</span>
                          <span>Comment</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}
    </div>
  )
}

export default Home
