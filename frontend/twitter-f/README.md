# 🐦 Web3 Twitter - Decentralized Social Platform

A modern, decentralized Twitter-like application built on Solana blockchain with a beautiful React frontend. This project allows users to create tweets, like, bookmark, and comment on posts directly on the blockchain.

## 🌟 Features

### 📱 Core Functionality
- **Create Tweets**: Post messages to the blockchain (400 character limit)
- **Like Tweets**: Show appreciation for posts with heart reactions
- **Bookmark Tweets**: Save interesting posts for later viewing
- **Comment on Tweets**: Engage with posts through comments (280 character limit)
- **Real-time Updates**: Live data synchronization with blockchain

### 🎯 Five Main Tabs
1. **🐦 Tweets** - View all tweets from the community
2. **👤 My Tweets** - See your own posted tweets
3. **🔖 Bookmarks** - Access your saved tweets
4. **❤️ Likes** - View tweets you've liked
5. **💬 My Comments** - See your comment history

### 🎨 User Experience
- **Modern Dark UI**: Sleek, responsive design with dark theme
- **Loading States**: Beautiful skeleton loaders and spinners
- **Toast Notifications**: Real-time feedback for all actions
- **Wallet Integration**: Seamless Solana wallet connection
- **Responsive Design**: Works on desktop and mobile devices

## 🛠️ Tech Stack

### Frontend Framework
- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and development server

### Blockchain Integration
- **Solana Web3.js** - Solana blockchain interaction
- **Anchor Framework** - Smart contract integration
- **@solana/wallet-adapter** - Wallet connection management

### State Management & Data Fetching
- **@tanstack/react-query** - Server state management and caching
- **React Query DevTools** - Development debugging tools

### UI & Styling
- **Tailwind CSS** - Utility-first CSS framework
- **React Hot Toast** - Beautiful toast notifications
- **Custom Components** - Loading spinners and skeleton loaders

### Development Tools
- **ESLint** - Code linting and formatting
- **TypeScript** - Static type checking
- **Vite** - Build tool and development server

## 📦 Dependencies

### Core Dependencies
```json
{
  "@solana/wallet-adapter-react": "^0.15.35",
  "@solana/wallet-adapter-react-ui": "^0.9.34",
  "@solana/web3.js": "^1.87.6",
  "@tanstack/react-query": "^5.8.4",
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-hot-toast": "^2.4.1"
}
```

### Development Dependencies
```json
{
  "@types/react": "^18.2.43",
  "@types/react-dom": "^18.2.17",
  "@vitejs/plugin-react": "^4.2.1",
  "autoprefixer": "^10.4.16",
  "eslint": "^8.55.0",
  "postcss": "^8.4.32",
  "tailwindcss": "^3.3.6",
  "typescript": "^5.2.2",
  "vite": "^5.0.8"
}
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or pnpm
- Solana wallet (Phantom, Solflare, etc.)
- Solana devnet SOL for transactions

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd twitter-f
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start the development server**
   ```bash
   pnpm dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Smart Contract Configuration
The frontend is configured to interact with the smart contract deployed on Solana devnet:
- **Contract Address**: `BJUYZkU1ZnMF8skqXhTSfbT1Wswvs3V6pMwzFyuF9T3z`
- **Network**: Solana Devnet

## 🔧 Project Structure

```
twitter-f/
├── src/
│   ├── components/
│   │   └── Home.tsx          # Main application component
│   ├── instructions/
│   │   └── instruction.ts    # Smart contract interaction functions
│   ├── target/
│   │   └── types/
│   │       └── decentralise_twitter.ts  # Generated contract types
│   ├── App.tsx               # Root application component
│   ├── main.tsx              # Application entry point
│   └── index.css             # Global styles
├── public/                   # Static assets
├── package.json              # Dependencies and scripts
├── vite.config.ts           # Vite configuration
├── tailwind.config.js       # Tailwind CSS configuration
└── tsconfig.json            # TypeScript configuration
```

## 🎯 Key Features Explained

### Tweet Management
- **Create**: Users can post tweets with up to 400 characters
- **View**: All tweets are displayed in a clean, organized table
- **Interact**: Like, bookmark, and comment on any tweet (280 character limit for comments)

### Wallet Integration
- **Connection**: Seamless Solana wallet connection
- **Authentication**: Secure transaction signing
- **Balance**: Automatic SOL balance checking

### Real-time Updates
- **Live Data**: Automatic refresh after transactions
- **Loading States**: Visual feedback during blockchain operations
- **Error Handling**: Graceful error management with user-friendly messages

## 🔐 Security Features

- **Wallet Authentication**: All transactions require wallet signature
- **Input Validation**: Client-side validation for all user inputs
- **Error Boundaries**: Comprehensive error handling
- **Transaction Confirmation**: User confirmation for all blockchain operations

## 🎨 UI/UX Highlights

### Design System
- **Dark Theme**: Modern, eye-friendly dark interface
- **Responsive Layout**: Works perfectly on all screen sizes
- **Smooth Animations**: Subtle transitions and hover effects
- **Loading Indicators**: Beautiful skeleton loaders and spinners

### User Experience
- **Intuitive Navigation**: Clear tab-based interface
- **Real-time Feedback**: Toast notifications for all actions
- **Accessibility**: Keyboard navigation and screen reader support
- **Performance**: Optimized rendering and data fetching

## 🚀 Deployment

### Build for Production
```bash
pnpm build
```

### Preview Production Build
```bash
pnpm preview
```

### Deploy to Vercel/Netlify
The project is configured for easy deployment to popular hosting platforms.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Solana Foundation** for the blockchain infrastructure
- **Anchor Framework** for smart contract development tools
- **React Community** for the amazing frontend ecosystem
- **Tailwind CSS** for the beautiful styling framework

## 📞 Support

If you encounter any issues or have questions:
- Open an issue on GitHub
- Check the documentation
- Join our community discussions

---

**Built with ❤️ using React, TypeScript, and Solana**
