# Pocket Ally - Your Legal Rights Guide

A Next.js Base Mini App providing users with instant access to their legal rights when interacting with law enforcement, state-specific legal information, and communication tools.

## Features

### Core Features
- **Know Your Rights (KYR) Guides**: Mobile-optimized guides detailing user rights during law enforcement interactions
- **State-Specific Legal Summaries**: Tailored legal context for different jurisdictions
- **Real-time Interaction Tools**: Secure recording capabilities and silent alert features
- **Multilingual Scripting**: Pre-written scripts in multiple languages
- **Shareable Card Generation**: Generate and share rights information easily

### Technical Features
- Built with Next.js 15 and App Router
- Base blockchain integration via OnchainKit
- Responsive, mobile-first design
- Real-time recording with IPFS storage
- AI-powered content generation
- Subscription-based business model

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Base wallet for testing

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd pocket-ally
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

Fill in your API keys:
- OnchainKit API key for Base integration
- Supabase credentials for data storage
- OpenAI API key for AI features
- Pinata keys for IPFS storage
- Stripe keys for payments

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Architecture

### Data Model
- **User**: Authentication and subscription management
- **KYRGuide**: Legal rights guides and content
- **StateLawSummary**: State-specific legal information
- **InteractionLog**: User interaction records
- **Script**: Multilingual communication templates

### API Integration
- **Supabase**: User data and interaction logs
- **OpenAI**: AI-powered script generation
- **Pinata**: Decentralized file storage
- **Stripe**: Subscription payments
- **Base RPC**: Blockchain integration

### Components
- **NavHeader**: Navigation and user controls
- **GuideCard**: Rights guide display with sharing
- **SecureRecordButton**: Audio/video recording
- **LanguageSelector**: Multi-language support
- **ActionSheet**: Quick action modals

## Usage

### For Users
1. **Browse Rights Guides**: Access categorized legal rights information
2. **Select Your State**: Get location-specific legal context
3. **Record Interactions**: Securely document encounters
4. **Use Scripts**: Access pre-written communication templates
5. **Share Information**: Generate shareable rights cards

### For Developers
1. **Extend Guides**: Add new legal content via the data model
2. **Add Languages**: Extend multilingual support
3. **Integrate APIs**: Connect additional legal databases
4. **Customize UI**: Modify components for different use cases

## Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms
The app can be deployed to any platform supporting Next.js:
- Netlify
- Railway
- DigitalOcean App Platform

## Business Model

- **Freemium**: Basic rights guides free
- **Pro Subscription**: $4.99/month or $49.99/year
  - Unlimited state-specific content
  - Advanced scripting features
  - AI-powered content generation
  - Priority support

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## Legal Disclaimer

This app provides general legal information and should not be considered legal advice. Users should consult with qualified attorneys for specific legal situations.

## License

MIT License - see LICENSE file for details.

## Support

For support, email support@pocketally.app or visit our documentation at docs.pocketally.app.
