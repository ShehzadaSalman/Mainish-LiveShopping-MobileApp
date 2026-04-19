import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export type StreamComment = {
  id: string;
  username: string;
  text: string;
};

type Props = {
  comments: StreamComment[];
  inputText: string;
  onChangeText: (text: string) => void;
  onSubmit: () => void;
};

export function CommentsSection({ comments, inputText, onChangeText, onSubmit }: Props) {
  return (
    <View style={styles.leftContent}>
      <ScrollView
        style={styles.commentsScroll}
        contentContainerStyle={styles.commentsColumn}
        showsVerticalScrollIndicator={false}
      >
        {comments.map((c) => (
          <View key={c.id} style={styles.commentRow}>
            <View style={styles.commentAvatar} />
            <View style={styles.commentBubble}>
              <Text style={styles.commentUsername}>{c.username}</Text>
              <Text style={styles.commentText} numberOfLines={5}>{c.text}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.commentInputWrapper}>
        <TextInput
          style={styles.commentInput}
          placeholder="Say something..."
          placeholderTextColor="#888888"
          value={inputText}
          onChangeText={onChangeText}
          onSubmitEditing={onSubmit}
          returnKeyType="send"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  leftContent: {
    flex: 1,
    gap: 10,
  },
  commentsScroll: {
    maxHeight: 200,
  },
  commentsColumn: {
    gap: 8,
  },
  commentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  commentAvatar: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#888888',
    flexShrink: 0,
    marginTop: 2,
  },
  commentBubble: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.40)',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  commentUsername: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 11,
    color: '#FFFFFF',
    marginBottom: 2,
  },
  commentText: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 11,
    color: 'rgba(255,255,255,0.88)',
    lineHeight: 15,
  },
  commentInputWrapper: {
    height: 48,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
    backgroundColor: 'rgba(0,0,0,0.30)',
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  commentInput: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 14,
    color: '#FFFFFF',
  },
});
