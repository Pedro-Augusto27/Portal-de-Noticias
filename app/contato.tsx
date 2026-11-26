import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Header } from "../components/Header";
import { COLORS, FONTS } from "../styles/theme";

export default function ContactScreen() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!nome.trim() || !email.trim() || !telefone.trim() || !mensagem.trim()) {
      Alert.alert("Campos obrigatórios", "Preencha todos os campos antes de enviar.");
      return;
    }

    setSubmitted(true);
    setNome("");
    setEmail("");
    setTelefone("");
    setMensagem("");
    Alert.alert("Mensagem enviada", "Obrigado por entrar em contato com o FocusNews!");
  };

  return (
    <View style={styles.body}>
      <Header />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.card}>
            <Text style={styles.heading}>Nos Contate!</Text>

            {submitted && (
              <View style={styles.successBanner}>
                <Text style={styles.successText}>
                  Sua mensagem foi enviada com sucesso.
                </Text>
              </View>
            )}

            <View style={styles.formGroup}>
              <Text style={styles.label}>Nome Completo:</Text>
              <TextInput
                style={styles.input}
                value={nome}
                onChangeText={setNome}
                placeholder="Digite seu nome completo"
                placeholderTextColor="#999"
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Email:</Text>
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="seu@email.com"
                placeholderTextColor="#999"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Telefone:</Text>
              <TextInput
                style={styles.input}
                value={telefone}
                onChangeText={setTelefone}
                placeholder="(00) 00000-0000"
                placeholderTextColor="#999"
                keyboardType="phone-pad"
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Mensagem:</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={mensagem}
                onChangeText={setMensagem}
                placeholder="Escreva sua mensagem aqui..."
                placeholderTextColor="#999"
                multiline
                numberOfLines={5}
                maxLength={500}
                textAlignVertical="top"
              />
              <Text style={styles.counter}>{mensagem.length}/500</Text>
            </View>

            <TouchableOpacity
              style={styles.submitButton}
              onPress={handleSubmit}
              activeOpacity={0.85}
            >
              <Text style={styles.submitButtonText}>Enviar Mensagem</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
    maxWidth: 700,
    width: "100%",
    alignSelf: "center",
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 8,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 18,
    fontFamily: FONTS.serif,
  },
  successBanner: {
    backgroundColor: "#d4edda",
    borderColor: "#c3e6cb",
    borderWidth: 1,
    padding: 12,
    borderRadius: 6,
    marginBottom: 16,
  },
  successText: {
    color: "#155724",
    fontSize: 14,
    fontWeight: "600",
  },
  formGroup: {
    marginBottom: 14,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: 6,
    fontFamily: FONTS.serif,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: COLORS.white,
    color: COLORS.text,
    fontSize: 15,
  },
  textArea: {
    minHeight: 110,
  },
  counter: {
    fontSize: 12,
    color: COLORS.textMuted,
    textAlign: "right",
    marginTop: 4,
  },
  submitButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: "center",
    marginTop: 8,
  },
  submitButtonText: {
    color: COLORS.white,
    fontWeight: "bold",
    fontSize: 16,
  },
});
