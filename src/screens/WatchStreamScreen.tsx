import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useVideoPlayer, VideoView } from 'expo-video';

import { StreamHeader } from '../components/stream/StreamHeader';
import { GiveawayBadge } from '../components/stream/GiveawayBadge';
import { CommentsSection, StreamComment } from '../components/stream/CommentsSection';
import { StreamCtasColumn } from '../components/stream/StreamCtasColumn';
import { StreamShopSheet } from '../components/stream/StreamShopSheet';
import { StreamProfileSheet } from '../components/stream/StreamProfileSheet';

import STREAM_URL from '../../assets/video/stream.mp4';

const INITIAL_COMMENTS: StreamComment[] = [
  {
    id: '1',
    username: 'jake.peralta',
    text: 'Tom Conrad is CEO of connected-speakers firm Sonos, but he was also chief technology officer at music-streaming service Pandora for a decade. His views on the current music-streaming landscape are certainly sharp.',
  },
  { id: '2', username: 'jake.peralta', text: 'heyyy' },
];

type Props = { onBack: () => void };

export function WatchStreamScreen({ onBack }: Props) {
  const insets = useSafeAreaInsets();
  const player = useVideoPlayer(STREAM_URL, (p) => {
    p.loop = true;
  });

  useEffect(() => {
    player.play();
  }, [player]);

  const [comments, setComments] = useState<StreamComment[]>(INITIAL_COMMENTS);
  const [inputText, setInputText] = useState('');
  const [shopSheetVisible, setShopSheetVisible] = useState(false);
  const [profileSheetVisible, setProfileSheetVisible] = useState(false);

  const handleSubmit = () => {
    const trimmed = inputText.trim();
    if (!trimmed) return;
    setComments(prev => [{ id: Date.now().toString(), username: 'you', text: trimmed }, ...prev]);
    setInputText('');
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <VideoView
        player={player}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        nativeControls={false}
      />

      <View style={[StyleSheet.absoluteFill, styles.scrim]} pointerEvents="none" />

      <View style={[styles.overlay, { paddingTop: insets.top + 6 }]}>
        <StreamHeader
          streamerName="jake.peralta"
          rating="4.8"
          viewCount={347}
          onProfilePress={() => setProfileSheetVisible(true)}
          onBack={onBack}
        />

        <GiveawayBadge count={648} />

        <View style={{ flex: 1 }} />

        <View style={[styles.bottomArea, { paddingBottom: insets.bottom + 10 }]}>
          <CommentsSection
            comments={comments}
            inputText={inputText}
            onChangeText={setInputText}
            onSubmit={handleSubmit}
          />
          <StreamCtasColumn onShopPress={() => setShopSheetVisible(true)} />
        </View>
      </View>

      <StreamShopSheet visible={shopSheetVisible} onClose={() => setShopSheetVisible(false)} />
      <StreamProfileSheet visible={profileSheetVisible} onClose={() => setProfileSheetVisible(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  scrim: {
    backgroundColor: 'rgba(0,0,0,0.28)',
  },
  overlay: {
    flex: 1,
  },
  bottomArea: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 12,
    gap: 10,
  },
});
