import { useCallback, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { postTwinChat } from '@/api/twin';
import { colors, radii, spacing } from '@/core/theme/tokens';
import { Button } from '@/components/ui/Button';
import { Text } from '@/components/ui/Text';

import { getTwinFallbackReply } from '../lib/fallbackReply';
import type { TwinChatMessage } from '../types';

const WELCOME_ID = 'welcome';

function bubbleStyle(role: TwinChatMessage['role']) {
  return role === 'user' ? styles.bubbleUser : styles.bubbleAssistant;
}

function MessageRow({ item }: { item: TwinChatMessage }) {
  return (
    <View
      style={[styles.row, item.role === 'user' ? styles.rowUser : styles.rowAssistant]}
      accessibilityRole="text">
      <View style={[styles.bubble, bubbleStyle(item.role)]}>
        <Text variant="body" color={item.role === 'user' ? colors.onAccent : colors.text}>
          {item.content}
        </Text>
        {item.usedFallback ? (
          <Text variant="caption" color={colors.textSecondary} style={styles.fallbackTag}>
            Offline tip — connect API for RAG replies.
          </Text>
        ) : null}
      </View>
    </View>
  );
}

const MAX_TURNS = 24;

export function TwinChatScreen() {
  const [messages, setMessages] = useState<TwinChatMessage[]>([
    {
      id: WELCOME_ID,
      role: 'assistant',
      content:
        "I'm your OmniSkin Twin. Ask about routines, scans, SPF, or visit prep. With the API connected I'll use RAG over your data; otherwise you'll get concise offline guidance.",
    },
  ]);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const listRef = useRef<FlatList<TwinChatMessage>>(null);

  const send = useCallback(async () => {
    const text = draft.trim();
    if (!text || sending) return;

    const userMsg: TwinChatMessage = {
      id: `u_${Date.now()}`,
      role: 'user',
      content: text,
    };

    setDraft('');
    setSending(true);
    setMessages((prev) => [...prev, userMsg]);

    const turns = [...messages, userMsg]
      .filter((m) => m.id !== WELCOME_ID)
      .slice(-MAX_TURNS)
      .map((m) => ({ role: m.role, content: m.content }));

    try {
      const apiReply = await postTwinChat(turns);
      const usedFallback = apiReply == null;
      const body = apiReply ?? getTwinFallbackReply(text);

      const assistantMsg: TwinChatMessage = {
        id: `a_${Date.now()}`,
        role: 'assistant',
        content: body,
        usedFallback,
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } finally {
      setSending(false);
      requestAnimationFrame(() => listRef.current?.scrollToEnd({ animated: true }));
    }
  }, [draft, messages, sending]);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 8 : 0}>
        <View style={styles.header}>
          <Text variant="h1">Digital Twin</Text>
          <Text variant="caption" color={colors.textSecondary} style={styles.disclaimer}>
            Not medical advice — for education and coaching only.
          </Text>
        </View>

        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={(m) => m.id}
          renderItem={({ item }) => <MessageRow item={item} />}
          contentContainerStyle={styles.list}
          onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
        />

        <View style={styles.composer}>
          <TextInput
            value={draft}
            onChangeText={setDraft}
            placeholder="Message your Twin…"
            placeholderTextColor={colors.textSecondary}
            style={styles.input}
            multiline
            maxLength={2000}
            editable={!sending}
          />
          {sending ? (
            <ActivityIndicator color={colors.accent} style={styles.sending} />
          ) : (
            <Button label="Send" onPress={() => void send()} disabled={!draft.trim()} />
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.backgroundAlt },
  flex: { flex: 1 },
  header: { paddingHorizontal: spacing.base, paddingBottom: spacing.sm },
  disclaimer: { marginTop: spacing.xs },
  list: { paddingHorizontal: spacing.base, paddingBottom: spacing.md },
  row: { marginBottom: spacing.md, flexDirection: 'row' },
  rowUser: { justifyContent: 'flex-end' },
  rowAssistant: { justifyContent: 'flex-start' },
  bubble: {
    maxWidth: '88%',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.base,
    borderRadius: radii.lg,
  },
  bubbleUser: { backgroundColor: colors.accentSolid },
  bubbleAssistant: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  fallbackTag: { marginTop: spacing.sm },
  composer: {
    padding: spacing.base,
    gap: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
  },
  input: {
    minHeight: 44,
    maxHeight: 120,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
    fontSize: 16,
    color: colors.text,
    backgroundColor: colors.backgroundAlt,
  },
  sending: { alignSelf: 'center', paddingVertical: spacing.sm },
});
