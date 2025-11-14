import React from 'react';
import { Document, Page, Text, View, StyleSheet, Image } from '@react-pdf/renderer';
import { VideoIdea } from '@/types/videoIdea';

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: 'Helvetica',
    backgroundColor: '#FFFFFF',
  },
  header: {
    marginBottom: 30,
    borderLeftWidth: 4,
    borderLeftColor: '#1a4d2e',
    paddingLeft: 15,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 12,
    color: '#666666',
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1a4d2e',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
    paddingBottom: 5,
    borderBottomWidth: 2,
    borderBottomColor: '#1a4d2e',
  },
  text: {
    fontSize: 11,
    lineHeight: 1.6,
    color: '#333333',
  },
  listItem: {
    fontSize: 11,
    lineHeight: 1.6,
    color: '#333333',
    marginBottom: 8,
    paddingLeft: 15,
  },
  badge: {
    backgroundColor: '#6b4423',
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: 'bold',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
    marginBottom: 8,
    alignSelf: 'flex-start',
  },
  structureContainer: {
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  structureTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#6b4423',
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  image: {
    width: '100%',
    maxHeight: 200,
    objectFit: 'contain',
    marginBottom: 15,
    borderRadius: 8,
  },
  imageContainer: {
    marginBottom: 15,
  },
  imageCaption: {
    fontSize: 9,
    color: '#666666',
    fontStyle: 'italic',
    marginTop: 5,
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 40,
    right: 40,
    textAlign: 'center',
    fontSize: 9,
    color: '#999999',
  },
  divider: {
    height: 2,
    backgroundColor: '#e0e0e0',
    marginVertical: 20,
  },
});

interface VideoIdeaPDFProps {
  videoIdea: VideoIdea;
}

const VideoIdeaPDF: React.FC<VideoIdeaPDFProps> = ({ videoIdea }) => {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Video Idea</Text>
          <Text style={styles.subtitle}>Professional YouTube Content Strategy</Text>
        </View>

        {/* Overview Section */}
        {videoIdea.overview && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Overview</Text>
            <Text style={styles.text}>{videoIdea.overview}</Text>
          </View>
        )}

        {/* Proof Section */}
        {videoIdea.proof && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Proof & References</Text>
            <Text style={styles.text}>{videoIdea.proof}</Text>
          </View>
        )}

        {/* Video Titles Section */}
        {videoIdea.titles.filter(t => t.trim()).length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Video Title Options</Text>
            {videoIdea.titles.filter(t => t.trim()).map((title, index) => (
              <View key={index} style={{ marginBottom: 8 }}>
                <Text style={styles.badge}>Option {index + 1}</Text>
                <Text style={styles.listItem}>{title}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Thumbnail Suggestions Section */}
        {videoIdea.thumbnailSuggestions.filter(s => s.content.trim()).length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Thumbnail Suggestions</Text>
            {videoIdea.thumbnailSuggestions.filter(s => s.content.trim()).map((suggestion, index) => (
              <Text key={index} style={styles.listItem}>
                • {suggestion.content}
              </Text>
            ))}
          </View>
        )}

        <View style={styles.divider} />

        {/* Video Structure Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Video Structure</Text>

          {/* Hook */}
          {videoIdea.hook && (
            <View style={styles.structureContainer}>
              <Text style={styles.structureTitle}>🎣 Hook</Text>
              <Text style={styles.text}>{videoIdea.hook}</Text>
            </View>
          )}

          {/* Value */}
          {videoIdea.value && (
            <View style={styles.structureContainer}>
              <Text style={styles.structureTitle}>💎 Value / Education</Text>
              <Text style={styles.text}>{videoIdea.value}</Text>
            </View>
          )}

          {/* CTA */}
          {videoIdea.cta && (
            <View style={styles.structureContainer}>
              <Text style={styles.structureTitle}>📢 Call to Action</Text>
              <Text style={styles.text}>{videoIdea.cta}</Text>
            </View>
          )}
        </View>

        {/* Images Section */}
        {videoIdea.images.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Reference Images</Text>
            {videoIdea.images.map((image, index) => (
              <View key={index} style={styles.imageContainer}>
                <Image src={image.data} style={styles.image} />
                {image.caption && (
                  <Text style={styles.imageCaption}>{image.caption}</Text>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Footer */}
        <View style={styles.footer}>
          <Text>Professional YouTube Content Strategy • {new Date().toLocaleDateString()}</Text>
        </View>
      </Page>
    </Document>
  );
};

export default VideoIdeaPDF;
