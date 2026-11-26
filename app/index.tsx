import React, { useEffect, useMemo, useState } from "react";
import {
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Header } from "../components/Header";
import {
  CATEGORIES,
  HERO_IMAGE,
  NEWS_ARTICLES,
  TOP_READ_ITEMS,
} from "../data/news";
import { COLORS, FONTS } from "../styles/theme";

export default function HomeScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ q?: string }>();
  const { width } = useWindowDimensions();

  const [searchQuery, setSearchQuery] = useState(params.q ?? "");
  const [selectedCategory, setSelectedCategory] = useState<string>("Todas");

  useEffect(() => {
    if (typeof params.q === "string") {
      setSearchQuery(params.q);
    }
  }, [params.q]);

  const heroArticle = useMemo(
    () => NEWS_ARTICLES.find((item) => item.isHero) ?? NEWS_ARTICLES[0],
    []
  );

  const filteredNews = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return NEWS_ARTICLES.filter((article) => {
      const matchesCategory =
        selectedCategory === "Todas" || article.category === selectedCategory;
      const matchesSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.lead.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const isWide = width >= 768;

  return (
    <View style={styles.body}>
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={setSearchQuery}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* SEÇÃO HERO */}
        <ImageBackground
          source={HERO_IMAGE}
          style={styles.heroSection}
          resizeMode="cover"
        >
          <View style={styles.heroOverlay} />
          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>{heroArticle.title}</Text>
            <Text style={styles.heroSummary}>{heroArticle.lead}</Text>
            <TouchableOpacity
              style={styles.ctaButton}
              onPress={() =>
                router.push({
                  pathname: "/noticia/[id]",
                  params: { id: heroArticle.id },
                })
              }
              activeOpacity={0.85}
            >
              <Text style={styles.ctaButtonText}>Leia Mais</Text>
            </TouchableOpacity>
          </View>
        </ImageBackground>

        {/* GRID DE NOTÍCIAS */}
        <View style={styles.sectionWrapper}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionHeading}>Principais Notícias:</Text>
            {(selectedCategory !== "Todas" || searchQuery.trim() !== "") && (
              <TouchableOpacity
                onPress={() => {
                  setSelectedCategory("Todas");
                  setSearchQuery("");
                }}
              >
                <Text style={styles.clearFilterText}>Limpar filtros</Text>
              </TouchableOpacity>
            )}
          </View>

          {filteredNews.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>
                Nenhuma notícia encontrada para os filtros aplicados.
              </Text>
            </View>
          ) : (
            <View style={[styles.grid, isWide && styles.gridWide]}>
              {filteredNews.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={[styles.card, isWide && styles.cardWide]}
                  onPress={() =>
                    router.push({
                      pathname: "/noticia/[id]",
                      params: { id: item.id },
                    })
                  }
                  activeOpacity={0.85}
                >
                  <Image
                    source={item.image}
                    style={styles.cardImage}
                    resizeMode="cover"
                  />
                  <View style={styles.cardDetails}>
                    <Text style={styles.cardCategory}>{item.category}</Text>
                    <Text style={styles.cardTitle}>{item.title}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* SIDEBAR: CATEGORIAS & MAIS LIDAS */}
        <View style={[styles.sidebarContainer, isWide && styles.sidebarRow]}>
          <View style={[styles.sidebarBox, isWide && styles.sidebarHalf]}>
            <Text style={styles.sidebarHeading}>Categorias:</Text>
            <View style={styles.categoriesList}>
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <TouchableOpacity
                    key={category}
                    style={[
                      styles.categoryChip,
                      active && styles.categoryChipActive,
                    ]}
                    onPress={() => setSelectedCategory(category)}
                  >
                    <Text
                      style={[
                        styles.categoryText,
                        active && styles.categoryTextActive,
                      ]}
                    >
                      {category}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <View style={[styles.sidebarBox, isWide && styles.sidebarHalf]}>
            <Text style={styles.sidebarHeading}>Mais Lidas:</Text>
            <View style={styles.topReadList}>
              {TOP_READ_ITEMS.map((item, idx) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.topReadItem}
                  onPress={() =>
                    item.articleId &&
                    router.push({
                      pathname: "/noticia/[id]",
                      params: { id: item.articleId },
                    })
                  }
                >
                  <Text style={styles.topReadNumber}>{idx + 1}.</Text>
                  <Text style={styles.topReadLink}>{item.title}</Text>
                </TouchableOpacity>
              ))}
            </View>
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
    paddingBottom: 36,
  },
  heroSection: {
    minHeight: 340,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.overlay,
  },
  heroContent: {
    zIndex: 10,
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 28,
    maxWidth: 800,
  },
  heroTitle: {
    fontSize: 26,
    fontWeight: "bold",
    color: COLORS.white,
    textAlign: "center",
    marginBottom: 12,
    fontFamily: FONTS.serif,
  },
  heroSummary: {
    fontSize: 15,
    color: COLORS.white,
    textAlign: "center",
    lineHeight: 22,
  },
  ctaButton: {
    backgroundColor: COLORS.cta,
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderRadius: 5,
    marginTop: 18,
  },
  ctaButtonText: {
    color: COLORS.white,
    fontWeight: "bold",
    fontSize: 15,
  },
  sectionWrapper: {
    paddingHorizontal: 16,
    paddingTop: 24,
    maxWidth: 1200,
    width: "100%",
    alignSelf: "center",
  },
  sectionHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionHeading: {
    fontSize: 22,
    fontWeight: "bold",
    color: COLORS.text,
    fontFamily: FONTS.serif,
  },
  clearFilterText: {
    color: COLORS.primary,
    fontWeight: "600",
    fontSize: 14,
  },
  grid: {
    gap: 16,
  },
  gridWide: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  cardWide: {
    width: "48.5%",
  },
  cardImage: {
    width: "100%",
    height: 200,
  },
  cardDetails: {
    padding: 15,
  },
  cardCategory: {
    fontSize: 12,
    fontWeight: "bold",
    color: COLORS.primary,
    textTransform: "uppercase",
    marginBottom: 6,
  },
  cardTitle: {
    fontSize: 16,
    lineHeight: 22,
    color: COLORS.text,
    fontFamily: FONTS.serif,
  },
  emptyBox: {
    backgroundColor: COLORS.surface,
    padding: 24,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
  },
  emptyText: {
    color: COLORS.textMuted,
    fontSize: 15,
    textAlign: "center",
  },
  sidebarContainer: {
    paddingHorizontal: 16,
    paddingTop: 24,
    gap: 16,
    maxWidth: 1200,
    width: "100%",
    alignSelf: "center",
  },
  sidebarRow: {
    flexDirection: "row",
  },
  sidebarHalf: {
    flex: 1,
  },
  sidebarBox: {
    padding: 18,
    backgroundColor: COLORS.sidebarBg,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  sidebarHeading: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.text,
    borderBottomWidth: 2,
    borderBottomColor: COLORS.border,
    paddingBottom: 6,
    marginBottom: 14,
    fontFamily: FONTS.serif,
  },
  categoriesList: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  categoryChip: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  categoryChipActive: {
    backgroundColor: COLORS.primary,
  },
  categoryText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: "600",
  },
  categoryTextActive: {
    color: COLORS.white,
  },
  topReadList: {
    gap: 12,
  },
  topReadItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
  },
  topReadNumber: {
    fontWeight: "bold",
    color: COLORS.text,
    fontSize: 14,
  },
  topReadLink: {
    flex: 1,
    color: COLORS.primary,
    fontSize: 14,
    lineHeight: 20,
  },
});
