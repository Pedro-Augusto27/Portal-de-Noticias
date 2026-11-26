import React from "react";
import {
  Image,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Header } from "../../components/Header";
import { NEWS_ARTICLES } from "../../data/news";
import { COLORS, FONTS } from "../../styles/theme";

export default function ArticleDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const article =
    NEWS_ARTICLES.find((item) => item.id === id) ?? NEWS_ARTICLES[0];

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${article.title}\n\n${article.lead}\n\nVia FocusNews`,
      });
    } catch {
      // Ignore user cancellation
    }
  };

  return (
    <View style={styles.body}>
      <Header />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.articleCard}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backButtonText}>← Voltar para Home</Text>
          </TouchableOpacity>

          <Text style={styles.categoryBadge}>{article.category}</Text>
          <Text style={styles.title}>{article.title}</Text>
          <Text style={styles.lead}>{article.lead}</Text>

          <View style={styles.meta}>
            <Text style={styles.metaText}>
              Por: {article.author} | Publicado em: {article.publishedAt}
            </Text>
          </View>

          <View style={styles.figure}>
            <Image
              source={article.image}
              style={styles.image}
              resizeMode="cover"
            />
            <Text style={styles.figcaption}>{article.caption}</Text>
          </View>

          <View style={styles.articleBody}>
            {article.sections.map((section, idx) => (
              <View key={idx} style={styles.sectionBlock}>
                {section.heading && (
                  <Text style={styles.subheading}>{section.heading}</Text>
                )}
                {section.paragraphs.map((paragraph, pIdx) => (
                  <Text key={pIdx} style={styles.paragraph}>
                    {paragraph}
                  </Text>
                ))}
              </View>
            ))}
          </View>

          <View style={styles.shareBox}>
            <Text style={styles.shareText}>
              Gostou da notícia? Compartilhe nas redes sociais!
            </Text>
            <TouchableOpacity style={styles.shareButton} onPress={handleShare}>
              <Text style={styles.shareButtonText}>Compartilhar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
    maxWidth: 900,
    width: "100%",
    alignSelf: "center",
  },
  articleCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 8,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  backButton: {
    marginBottom: 12,
  },
  backButtonText: {
    color: COLORS.primary,
    fontWeight: "600",
    fontSize: 14,
  },
  categoryBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#e6f2ff",
    color: COLORS.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
    fontSize: 12,
    fontWeight: "bold",
    textTransform: "uppercase",
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: COLORS.text,
    lineHeight: 31,
    marginBottom: 10,
    fontFamily: FONTS.serif,
  },
  lead: {
    fontSize: 16,
    color: COLORS.textMuted,
    lineHeight: 23,
    marginBottom: 12,
  },
  meta: {
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 8,
    marginBottom: 16,
  },
  metaText: {
    fontSize: 13,
    color: COLORS.textMuted,
  },
  figure: {
    marginBottom: 18,
  },
  image: {
    width: "100%",
    height: 220,
    borderRadius: 6,
  },
  figcaption: {
    fontSize: 12,
    color: COLORS.textMuted,
    fontStyle: "italic",
    marginTop: 6,
  },
  articleBody: {
    gap: 14,
  },
  sectionBlock: {
    gap: 12,
  },
  subheading: {
    fontSize: 19,
    fontWeight: "bold",
    color: COLORS.text,
    marginTop: 6,
    fontFamily: FONTS.serif,
  },
  paragraph: {
    fontSize: 15,
    lineHeight: 24,
    color: COLORS.text,
    fontFamily: FONTS.serif,
  },
  shareBox: {
    marginTop: 24,
    padding: 16,
    backgroundColor: COLORS.sidebarBg,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    gap: 10,
  },
  shareText: {
    fontSize: 14,
    color: COLORS.text,
    textAlign: "center",
    fontWeight: "600",
  },
  shareButton: {
    backgroundColor: COLORS.cta,
    paddingVertical: 9,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  shareButtonText: {
    color: COLORS.white,
    fontWeight: "bold",
    fontSize: 14,
  },
});
