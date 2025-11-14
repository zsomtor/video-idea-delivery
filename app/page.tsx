'use client';

import { useState } from 'react';
import { VideoIdea, ImageData } from '@/types/videoIdea';
import { PDFDownloadLink } from '@react-pdf/renderer';
import dynamic from 'next/dynamic';

// Dynamically import the PDF component to avoid SSR issues
const VideoIdeaPDF = dynamic(() => import('@/components/VideoIdeaPDF'), {
  ssr: false,
});

export default function Home() {
  const [videoIdea, setVideoIdea] = useState<VideoIdea>({
    overview: '',
    proof: '',
    titles: [''],
    thumbnailSuggestions: [{ type: 'text', content: '' }],
    hook: '',
    value: '',
    cta: '',
    images: [],
  });

  const [isReady, setIsReady] = useState(false);

  const handleInputChange = (field: keyof VideoIdea, value: string) => {
    setVideoIdea((prev) => ({ ...prev, [field]: value }));
  };

  const handleTitleChange = (index: number, value: string) => {
    const newTitles = [...videoIdea.titles];
    newTitles[index] = value;
    setVideoIdea((prev) => ({ ...prev, titles: newTitles }));
  };

  const addTitle = () => {
    setVideoIdea((prev) => ({
      ...prev,
      titles: [...prev.titles, ''],
    }));
  };

  const removeTitle = (index: number) => {
    setVideoIdea((prev) => ({
      ...prev,
      titles: prev.titles.filter((_, i) => i !== index),
    }));
  };

  const handleThumbnailChange = (index: number, value: string) => {
    const newSuggestions = [...videoIdea.thumbnailSuggestions];
    newSuggestions[index] = { type: 'text', content: value };
    setVideoIdea((prev) => ({ ...prev, thumbnailSuggestions: newSuggestions }));
  };

  const addThumbnailSuggestion = () => {
    setVideoIdea((prev) => ({
      ...prev,
      thumbnailSuggestions: [...prev.thumbnailSuggestions, { type: 'text', content: '' }],
    }));
  };

  const removeThumbnailSuggestion = (index: number) => {
    setVideoIdea((prev) => ({
      ...prev,
      thumbnailSuggestions: prev.thumbnailSuggestions.filter((_, i) => i !== index),
    }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newImages: ImageData[] = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const reader = new FileReader();

      await new Promise<void>((resolve) => {
        reader.onload = (event) => {
          if (event.target?.result) {
            newImages.push({
              name: file.name,
              data: event.target.result as string,
            });
          }
          resolve();
        };
        reader.readAsDataURL(file);
      });
    }

    setVideoIdea((prev) => ({
      ...prev,
      images: [...prev.images, ...newImages],
    }));
  };

  const removeImage = (index: number) => {
    setVideoIdea((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleGenerate = () => {
    setIsReady(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="border-l-4 border-brand-green pl-6 mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Video Idea PDF Generator
            </h1>
            <p className="text-gray-600">
              Create professional video idea deliverables for your clients
            </p>
          </div>

          <form className="space-y-8">
            {/* Overview Section */}
            <div className="space-y-2">
              <label htmlFor="overview" className="block text-sm font-semibold text-gray-900 uppercase tracking-wide">
                Overview
              </label>
              <p className="text-sm text-gray-500">Why is this video idea good?</p>
              <textarea
                id="overview"
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-green focus:border-transparent transition-all"
                value={videoIdea.overview}
                onChange={(e) => handleInputChange('overview', e.target.value)}
                placeholder="Explain why this video concept will resonate with the audience..."
              />
            </div>

            {/* Proof Section */}
            <div className="space-y-2">
              <label htmlFor="proof" className="block text-sm font-semibold text-gray-900 uppercase tracking-wide">
                Proof / References
              </label>
              <p className="text-sm text-gray-500">Reference videos or proof that this concept works</p>
              <textarea
                id="proof"
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-green focus:border-transparent transition-all"
                value={videoIdea.proof}
                onChange={(e) => handleInputChange('proof', e.target.value)}
                placeholder="Add YouTube links or describe successful examples..."
              />
            </div>

            {/* Video Titles Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 uppercase tracking-wide">
                    Video Titles
                  </label>
                  <p className="text-sm text-gray-500">Multiple title variations</p>
                </div>
                <button
                  type="button"
                  onClick={addTitle}
                  className="px-4 py-2 text-sm bg-brand-green text-white rounded-lg hover:bg-brand-darkGreen transition-colors"
                >
                  + Add Title
                </button>
              </div>
              {videoIdea.titles.map((title, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-green focus:border-transparent transition-all"
                    value={title}
                    onChange={(e) => handleTitleChange(index, e.target.value)}
                    placeholder={`Title variation ${index + 1}`}
                  />
                  {videoIdea.titles.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeTitle(index)}
                      className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Thumbnail Suggestions Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 uppercase tracking-wide">
                    Thumbnail Suggestions
                  </label>
                  <p className="text-sm text-gray-500">Text descriptions or upload images below</p>
                </div>
                <button
                  type="button"
                  onClick={addThumbnailSuggestion}
                  className="px-4 py-2 text-sm bg-brand-green text-white rounded-lg hover:bg-brand-darkGreen transition-colors"
                >
                  + Add Suggestion
                </button>
              </div>
              {videoIdea.thumbnailSuggestions.map((suggestion, index) => (
                <div key={index} className="flex gap-2">
                  <textarea
                    rows={2}
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-green focus:border-transparent transition-all"
                    value={suggestion.content}
                    onChange={(e) => handleThumbnailChange(index, e.target.value)}
                    placeholder={`Thumbnail suggestion ${index + 1}`}
                  />
                  {videoIdea.thumbnailSuggestions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeThumbnailSuggestion(index)}
                      className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Video Structure Section */}
            <div className="border-t-2 border-gray-200 pt-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Video Structure</h2>

              {/* Hook */}
              <div className="space-y-2 mb-6">
                <label htmlFor="hook" className="block text-sm font-semibold text-gray-900 uppercase tracking-wide">
                  Hook
                </label>
                <p className="text-sm text-gray-500">Opening of the video - ideas or actual sentences</p>
                <textarea
                  id="hook"
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-green focus:border-transparent transition-all"
                  value={videoIdea.hook}
                  onChange={(e) => handleInputChange('hook', e.target.value)}
                  placeholder="How should the video begin? Add hook ideas or actual opening lines..."
                />
              </div>

              {/* Value */}
              <div className="space-y-2 mb-6">
                <label htmlFor="value" className="block text-sm font-semibold text-gray-900 uppercase tracking-wide">
                  Value / Education
                </label>
                <p className="text-sm text-gray-500">Main content - structure notes and what to cover</p>
                <textarea
                  id="value"
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-green focus:border-transparent transition-all"
                  value={videoIdea.value}
                  onChange={(e) => handleInputChange('value', e.target.value)}
                  placeholder="Notes on how to structure the main content, key points to cover..."
                />
              </div>

              {/* CTA */}
              <div className="space-y-2">
                <label htmlFor="cta" className="block text-sm font-semibold text-gray-900 uppercase tracking-wide">
                  Call to Action (CTA)
                </label>
                <p className="text-sm text-gray-500">End of video - script help or notes</p>
                <textarea
                  id="cta"
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-green focus:border-transparent transition-all"
                  value={videoIdea.cta}
                  onChange={(e) => handleInputChange('cta', e.target.value)}
                  placeholder="How should the video end? What action should viewers take?"
                />
              </div>
            </div>

            {/* Image Upload Section */}
            <div className="border-t-2 border-gray-200 pt-8 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-900 uppercase tracking-wide mb-2">
                  Images
                </label>
                <p className="text-sm text-gray-500 mb-4">
                  Upload screenshots, thumbnail examples, or proof images
                </p>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="block w-full text-sm text-gray-500
                    file:mr-4 file:py-3 file:px-6
                    file:rounded-lg file:border-0
                    file:text-sm file:font-semibold
                    file:bg-brand-green file:text-white
                    hover:file:bg-brand-darkGreen
                    file:cursor-pointer cursor-pointer
                    transition-all"
                />
              </div>
              {videoIdea.images.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {videoIdea.images.map((image, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={image.data}
                        alt={image.name}
                        className="w-full h-32 object-cover rounded-lg border-2 border-gray-200"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute top-2 right-2 p-2 bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        ×
                      </button>
                      <p className="text-xs text-gray-600 mt-1 truncate">{image.name}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Generate Button */}
            <div className="border-t-2 border-gray-200 pt-8">
              <button
                type="button"
                onClick={handleGenerate}
                className="w-full py-4 bg-gradient-to-r from-brand-green to-brand-brown text-white font-bold rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
              >
                Generate PDF
              </button>
            </div>

            {/* Download PDF Link */}
            {isReady && (
              <div className="flex items-center justify-center p-6 bg-green-50 rounded-xl border-2 border-brand-green">
                <PDFDownloadLink
                  document={<VideoIdeaPDF videoIdea={videoIdea} />}
                  fileName="video-idea.pdf"
                  className="text-lg font-semibold text-brand-green hover:text-brand-darkGreen transition-colors"
                >
                  {({ loading }) =>
                    loading ? 'Preparing PDF...' : '📄 Download Your Video Idea PDF'
                  }
                </PDFDownloadLink>
              </div>
            )}
          </form>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-600 text-sm">
          <p>Professional video idea deliverables for YouTube content creators</p>
        </div>
      </div>
    </div>
  );
}
