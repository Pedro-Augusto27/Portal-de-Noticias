import React, { useState } from "react";
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { usePathname, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LOGO_IMAGE } from "../data/news";
import { COLORS, FONTS } from "../styles/theme";

interface HeaderProps {
  searchQuery?: string;
  onSearchChange?: (text: string) => void;
  onSearchSubmit?: (text: string) => void;
}

export function Header({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
}: HeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const [localQuery, setLocalQuery] = useState(searchQuery ?? "");

  const currentQuery = searchQuery !== undefined ? searchQuery : localQuery;

  const handleChangeText = (text: string) => {
    if (onSearchChange) {
      onSearchChange(text);
    } else {
      setLocalQuery(text);
    }
  };

  const handleSubmit = () => {
    if (onSearchSubmit) {
      onSearchSubmit(currentQuery);
    } else {
      router.push({ pathname: "/", params: { q: currentQuery } });
    }
  };

  return (
    <View style={[styles.header, { paddingTop: Math.max(insets.top, 12) + 6 }]}>
      <TouchableOpacity
        style={styles.brandRow}
        onPress={() => router.push("/")}
        activeOpacity={0.8}
      >
        <Image source={LOGO_IMAGE} style={styles.logo} resizeMode="contain" />
        <Text style={styles.title}>FocusNews</Text>
      </TouchableOpacity>

      <View style={styles.nav}>
        <TouchableOpacity onPress={() => router.push("/")}>
          <Text style={[styles.navLink, pathname === "/" && styles.navLinkActive]}>
            Home
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() =>
            router.push({
              pathname: "/noticia/[id]",
              params: { id: "ir-5mil" },
            })
          }
        >
          <Text
            style={[
              styles.navLink,
              pathname.startsWith("/noticia") && styles.navLinkActive,
            ]}
          >
            Notícias
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push("/contato")}>
          <Text
            style={[
              styles.navLink,
              pathname === "/contato" && styles.navLinkActive,
            ]}
          >
            Contato
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.searchGroup}>
        <TextInput
          style={styles.input}
          placeholder="Buscar..."
          placeholderTextColor="#888"
          value={currentQuery}
          onChangeText={handleChangeText}
          onSubmitEditing={handleSubmit}
          returnKeyType="search"
        />
        <TouchableOpacity style={styles.searchButton} onPress={handleSubmit}>
          <Text style={styles.searchButtonText}>Buscar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: COLORS.headerBg,
    paddingBottom: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 2,
    borderBottomColor: "#cccccc",
    alignItems: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 10,
  },
  logo: {
    width: 32,
    height: 32,
    borderRadius: 6,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: COLORS.white,
    fontFamily: FONTS.serif,
  },
  nav: {
    flexDirection: "row",
    gap: 22,
    marginBottom: 12,
  },
  navLink: {
    color: COLORS.white,
    fontWeight: "bold",
    fontSize: 15,
  },
  navLinkActive: {
    textDecorationLine: "underline",
    color: "#e6f2ff",
  },
  searchGroup: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    maxWidth: 500,
  },
  input: {
    flex: 1,
    height: 38,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderTopLeftRadius: 4,
    borderBottomLeftRadius: 4,
    backgroundColor: COLORS.white,
    color: COLORS.text,
    fontSize: 14,
  },
  searchButton: {
    height: 38,
    paddingHorizontal: 14,
    backgroundColor: COLORS.primary,
    borderTopRightRadius: 4,
    borderBottomRightRadius: 4,
    justifyContent: "center",
    alignItems: "center",
  },
  searchButtonText: {
    color: COLORS.white,
    fontWeight: "bold",
    fontSize: 14,
  },
});
