# Video Idea PDF Generator

A professional web application for creating beautiful PDF deliverables for YouTube video ideas. Perfect for content strategists who want to deliver video concepts in a premium, polished format.

## Features

- **Clean Form Interface**: Easy-to-use form for inputting all video idea components
- **Professional PDF Generation**: Creates beautifully formatted PDFs with your branding
- **Image Support**: Upload screenshots, thumbnail examples, and proof images
- **Flexible Structure**: Supports multiple title variations, thumbnail suggestions, and comprehensive video structure
- **Minimalistic Design**: Clean black, dark green, and brown color scheme
- **Instant Download**: Generate and download PDFs instantly

## Tech Stack

- **Next.js 15**: Modern React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **@react-pdf/renderer**: Professional PDF generation
- **Inter Font**: Clean, modern typography

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd video-idea-delivery
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## How to Use

1. **Fill in the form** with your video idea details:
   - Overview: Why this video idea is good
   - Proof/References: Examples of successful similar videos
   - Video Titles: Multiple title variations
   - Thumbnail Suggestions: Text descriptions or visual ideas
   - Video Structure:
     - Hook: Opening ideas or sentences
     - Value: Main content structure notes
     - CTA: Closing and call-to-action

2. **Upload images**: Add screenshots, thumbnail examples, or proof images (supports multiple uploads)

3. **Generate PDF**: Click the "Generate PDF" button

4. **Download**: Click the download link to save your professional PDF

## Deploying to Vercel

Vercel is the easiest way to deploy your Next.js application. Follow these steps:

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Push your code to GitHub**:
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Go to [Vercel](https://vercel.com)**:
   - Sign up or log in with your GitHub account

3. **Import your project**:
   - Click "Add New..." → "Project"
   - Select your GitHub repository
   - Vercel will automatically detect it's a Next.js project

4. **Configure (if needed)**:
   - Framework Preset: Next.js (auto-detected)
   - Root Directory: `./` (default)
   - Build Command: `next build` (auto-detected)
   - Output Directory: `.next` (auto-detected)

5. **Deploy**:
   - Click "Deploy"
   - Wait for the build to complete (usually 1-2 minutes)
   - Your app will be live at `https://your-project.vercel.app`

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel
   ```

3. **Follow the prompts**:
   - Login to your Vercel account
   - Confirm project settings
   - Deploy!

### Custom Domain (Optional)

1. Go to your project in Vercel Dashboard
2. Navigate to Settings → Domains
3. Add your custom domain
4. Follow DNS configuration instructions

## Environment Variables

No environment variables are required for basic functionality. The app runs entirely client-side.

## Customization

### Branding Colors

Edit `tailwind.config.ts` to change the brand colors:

```typescript
colors: {
  brand: {
    green: '#1a4d2e',      // Dark green
    brown: '#6b4423',       // Brown
    darkGreen: '#0f2818',   // Darker green
  }
}
```

### PDF Styling

Edit `components/VideoIdeaPDF.tsx` to customize the PDF layout and styling.

### Form Fields

Edit `app/page.tsx` to add, remove, or modify form fields as needed.

## Project Structure

```
video-idea-delivery/
├── app/
│   ├── layout.tsx          # Root layout with Inter font
│   ├── page.tsx            # Main form interface
│   └── globals.css         # Global styles
├── components/
│   └── VideoIdeaPDF.tsx    # PDF generation component
├── types/
│   └── videoIdea.ts        # TypeScript interfaces
├── public/                 # Static assets
├── tailwind.config.ts      # Tailwind configuration
├── next.config.ts          # Next.js configuration
└── package.json            # Dependencies
```

## Tips for Best Results

1. **Be Detailed**: The more context you provide, the more valuable the PDF
2. **Use Multiple Titles**: Show different angles/approaches for the video
3. **Add Visual Proof**: Screenshots of successful videos add credibility
4. **Structure Matters**: Clear hook, value, and CTA sections help your client execute
5. **Save Your Content**: Store your video ideas in Notion or elsewhere for reuse

## Troubleshooting

### Build Errors

If you encounter build errors:

```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
npm run build
```

### PDF Not Generating

- Ensure all required fields have content
- Check browser console for errors
- Try refreshing the page

### Deployment Issues

- Verify all dependencies are in `package.json`
- Check Vercel build logs for specific errors
- Ensure Node.js version compatibility (18+)

## Support

For issues or questions:
- Check the [Next.js Documentation](https://nextjs.org/docs)
- Review [Vercel Deployment Docs](https://vercel.com/docs)
- Check [@react-pdf/renderer docs](https://react-pdf.org/)

## License

MIT License - feel free to use this for your content strategy business!

---

Built with ❤️ for content strategists who deliver premium video ideas.
