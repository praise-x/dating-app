import { router } from "expo-router";
import React, { useState } from "react";

import {
  ImageBackground,
  Pressable,
  Text,
  View,
} from "react-native";
import styles from '../../style'

export default function HomeScreen() {
  return (
    <ImageBackground
      source={require("../../assets/images/Couples.jpg")}
      resizeMode="cover"
      style={styles.background}
    >
      <View style={styles.overlay} />
      <View style={styles.content}>
        <Text style={styles.displayText}>Find Your Perfect Match Today</Text>

        <Pressable
          style={styles.primaryButton}
          onPress={() => router.push("./LoginUI")}
        >
          <Text style={styles.primaryButtonText}>Login</Text>
        </Pressable>

        <Pressable
          style={styles.secondaryButton}
          onPress={() => router.push("./signUp")}
        >
          <Text style={styles.secondaryButtonText}>Signup</Text>
        </Pressable>

        <Pressable
          onPress={() => router.push("./ProfileUI")}
        >
          <Text style={styles.linkText}>Continue as Guest</Text>
        </Pressable>

      </View>
    </ImageBackground>
    
  );
}
/*
import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  FlatList,
  Dimensions,
  Modal,
  StatusBar,
  SafeAreaView,
  ScrollView,
} from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_GAP = 10;
const CARD_SIZE = (SCREEN_WIDTH - 32 - CARD_GAP) / 2;

// --- Color Palette ---
const COLORS = {
  bg: '#F7F5F2',
  white: '#FFFFFF',
  pink: '#E8385A',
  pinkLight: '#FDEDF0',
  pinkMid: '#F5A8B8',
  text: '#1A1A1A',
  textMuted: '#9B9B9B',
  overlay: 'rgba(0,0,0,0.65)',
  cardOverlay: 'rgba(0,0,0,0.35)',
};

// --- Sample Profiles ---
const PROFILES = [
  { id: '1', name: 'Katty Pary',  role: 'Student',  color: '#C9847A', matchChance: 0.3 },
  { id: '2', name: 'Shakira',     role: 'Student',  color: '#7A9EC9', matchChance: 0.95 },
  { id: '3', name: 'Katty Pary',  role: 'Student',  color: '#8DC97A', matchChance: 0.2 },
  { id: '4', name: 'Shakira',     role: 'Student',  color: '#C9A87A', matchChance: 0.4 },
  { id: '5', name: 'Katty Pary',  role: 'Student',  color: '#A07AC9', matchChance: 0.15 },
  { id: '6', name: 'Shakira',     role: 'Student',  color: '#7AC9B8', matchChance: 0.35 },
];

// --- HeartBurst Component ---
function HeartBurst({ visible }: { visible: boolean }) {
  const scale = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    if (visible) {
      scale.setValue(0);
      opacity.setValue(1);
      translateY.setValue(0);

      Animated.parallel([
        Animated.sequence([
          Animated.spring(scale, {
            toValue: 1.3,
            friction: 4,
            tension: 120,
            useNativeDriver: true,
          }),
          Animated.spring(scale, {
            toValue: 1,
            friction: 5,
            tension: 100,
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.delay(350),
          Animated.parallel([
            Animated.timing(opacity, { toValue: 0, duration: 280, useNativeDriver: true }),
            Animated.timing(translateY, { toValue: -20, duration: 280, useNativeDriver: true }),
          ]),
        ]),
      ]).start();
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.heartBurst,
        { transform: [{ scale }, { translateY }], opacity },
      ]}
    >
      <Text style={styles.heartEmoji}>❤️</Text>
    </Animated.View>
  );
}

// --- Profile Card Component ---
function ProfileCard({
  profile,
  onLike,
}: {
  profile: (typeof PROFILES)[0];
  onLike: (profile: (typeof PROFILES)[0]) => void;
}) {
  const [liked, setLiked] = useState(false);
  const [showBurst, setShowBurst] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const badgeScale = useRef(new Animated.Value(0)).current;

  const handlePress = () => {
    if (liked) return;

    // Press scale feedback
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.94, duration: 80, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, friction: 5, useNativeDriver: true }),
    ]).start();

    setShowBurst(true);
    setLiked(true);

    // Badge pop in
    Animated.spring(badgeScale, {
      toValue: 1,
      friction: 5,
      tension: 120,
      useNativeDriver: true,
    }).start();

    setTimeout(() => setShowBurst(false), 700);
    onLike(profile);
  };

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.9}>
      <Animated.View
        style={[
          styles.card,
          { transform: [{ scale: scaleAnim }] },
          liked && styles.cardLiked,
        ]}
      >
        {/* Photo placeholder with gradient feel }
        <View style={[styles.cardPhoto, { backgroundColor: profile.color }]}>
          <Text style={styles.cardPhotoIcon}>◉</Text>
        </View>

        {/* Gradient overlay }
        <View style={styles.cardGradient} />

        {/* Name / role }
        <View style={styles.cardInfo}>
          <Text style={styles.cardName}>{profile.name}</Text>
          <Text style={styles.cardRole}>{profile.role}</Text>
        </View>

        {/* Liked badge }
        {liked && (
          <Animated.View style={[styles.likedBadge, { transform: [{ scale: badgeScale }] }]}>
            <Text style={styles.likedBadgeText}>♥</Text>
          </Animated.View>
        )}

        {/* Heart burst }
        <HeartBurst visible={showBurst} />
      </Animated.View>
    </TouchableOpacity>
  );
}

// --- Confetti Piece ---
function ConfettiPiece({ x, delay, color }: { x: number; delay: number; color: string }) {
  const translateY = useRef(new Animated.Value(-10)).current;
  const opacity = useRef(new Animated.Value(1)).current;
  const rotate = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(translateY, { toValue: 260, duration: 1100, delay, useNativeDriver: true }),
      Animated.timing(opacity, { toValue: 0, duration: 1100, delay, useNativeDriver: true }),
      Animated.timing(rotate, { toValue: 6, duration: 1100, delay, useNativeDriver: true }),
    ]).start();
  }, []);

  const spin = rotate.interpolate({ inputRange: [0, 6], outputRange: ['0deg', '540deg'] });

  return (
    <Animated.View
      style={{
        position: 'absolute',
        left: x,
        top: 80,
        width: 8,
        height: 8,
        borderRadius: 2,
        backgroundColor: color,
        transform: [{ translateY }, { rotate: spin }],
        opacity,
      }}
    />
  );
}

// --- Match Modal ---
function MatchModal({
  visible,
  profile,
  onMessage,
  onDismiss,
}: {
  visible: boolean;
  profile: (typeof PROFILES)[0] | null;
  onMessage: () => void;
  onDismiss: () => void;
}) {
  const scale = useRef(new Animated.Value(0.7)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(scale, { toValue: 1, friction: 6, tension: 100, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 1, duration: 250, useNativeDriver: true }),
      ]).start();
    } else {
      scale.setValue(0.7);
      opacity.setValue(0);
    }
  }, [visible]);

  const confettiColors = [COLORS.pink, '#FFD166', '#fff', '#A8DADC', '#F4A261'];
  const confettiPieces = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * (SCREEN_WIDTH - 20),
    delay: Math.random() * 300,
    color: confettiColors[i % confettiColors.length],
  }));

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onDismiss}>
      <View style={styles.matchBackdrop}>
        {confettiPieces.map(p => (
          <ConfettiPiece key={p.id} x={p.x} delay={p.delay} color={p.color} />
        ))}

        <Animated.View style={[styles.matchCard, { transform: [{ scale }], opacity }]}>
          <Text style={styles.matchEmoji}>💘</Text>
          <Text style={styles.matchTitle}>It's a Match!</Text>
          <Text style={styles.matchSub}>
            You and {profile?.name} liked each other
          </Text>

          <View style={styles.matchAvatars}>
            <View style={[styles.matchAvatar, { backgroundColor: '#C9847A' }]}>
              <Text style={styles.matchAvatarText}>You</Text>
            </View>
            <View style={styles.matchHeartBadge}>
              <Text style={{ fontSize: 14 }}>♥</Text>
            </View>
            <View style={[styles.matchAvatar, { backgroundColor: profile?.color }]}>
              <Text style={styles.matchAvatarText}>{profile?.name?.split(' ')[0]?.[0]}</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.matchMsgBtn} onPress={onMessage} activeOpacity={0.85}>
            <Text style={styles.matchMsgBtnText}>Send a Message</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={onDismiss} style={styles.matchSkip}>
            <Text style={styles.matchSkipText}>Keep Browsing</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  );
}

// --- Main Screen ---
export default function DiscoveryScreen() {
  const [matchedProfile, setMatchedProfile] = useState<(typeof PROFILES)[0] | null>(null);
  const [showMatch, setShowMatch] = useState(false);
  const matchPending = useRef(false);

  const handleLike = (profile: (typeof PROFILES)[0]) => {
    if (matchPending.current) return;

    if (Math.random() < profile.matchChance) {
      matchPending.current = true;
      setTimeout(() => {
        setMatchedProfile(profile);
        setShowMatch(true);
      }, 650);
    }
  };

  const closeMatch = () => {
    setShowMatch(false);
    matchPending.current = false;
  };

  const renderCard = ({ item }: { item: (typeof PROFILES)[0] }) => (
    <ProfileCard profile={item} onLike={handleLike} />
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.bg} />

      {/* Nav }
      <View style={styles.navbar}>
        <TouchableOpacity style={styles.navBack}>
          <Text style={styles.navBackText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.navTitle}>Discover</Text>
        <View style={styles.navIcons}>
          <TouchableOpacity style={styles.navIconBtn}>
            <Text style={styles.navIcon}>♡</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navIconBtn}>
            <Text style={styles.navIcon}>≡</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Grid }
      <FlatList
        data={PROFILES}
        keyExtractor={item => item.id}
        renderItem={renderCard}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.grid}
        scrollEnabled
        showsVerticalScrollIndicator={false}
      />

      {/* Match Modal }
      <MatchModal
        visible={showMatch}
        profile={matchedProfile}
        onMessage={closeMatch}
        onDismiss={closeMatch}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },

  // Navbar
  navbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: COLORS.bg,
  },
  navBack: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navBackText: {
    fontSize: 28,
    color: COLORS.textMuted,
    lineHeight: 32,
  },
  navTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    letterSpacing: -0.3,
  },
  navIcons: {
    flexDirection: 'row',
    gap: 4,
  },
  navIconBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navIcon: {
    fontSize: 20,
    color: COLORS.textMuted,
  },

  // Grid
  grid: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    paddingTop: 4,
  },
  row: {
    gap: CARD_GAP,
    marginBottom: CARD_GAP,
  },

  // Card
  card: {
    width: CARD_SIZE,
    height: CARD_SIZE * 1.35,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#ccc',
  },
  cardLiked: {
    borderWidth: 2,
    borderColor: COLORS.pinkMid,
  },
  cardPhoto: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardPhotoIcon: {
    fontSize: 48,
    opacity: 0.2,
    color: '#fff',
  },
  cardGradient: {
   position: 'absolute',
  bottom: 0,
  left: 0,
  right: 0,
  height: '55%',
  borderBottomLeftRadius: 18,
  borderBottomRightRadius: 18,
  backgroundColor: 'rgba(0,0,0,0.38)',
  },
  cardInfo: {
    position: 'absolute',
    bottom: 10,
    left: 10,
  },
  cardName: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  cardRole: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 10,
    fontWeight: '500',
  },

  // Liked badge
  likedBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: COLORS.pink,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.pink,
    shadowOpacity: 0.5,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  likedBadgeText: {
    fontSize: 12,
    color: '#fff',
  },

  // Heart burst
  heartBurst: {
    position: 'absolute',
    top: '35%',
    left: '50%',
    marginLeft: -24,
    marginTop: -24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartEmoji: {
    fontSize: 48,
  },

  // Match Modal
  matchBackdrop: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    alignItems: 'center',
    justifyContent: 'center',
  },
  matchCard: {
    width: SCREEN_WIDTH * 0.82,
    backgroundColor: COLORS.white,
    borderRadius: 28,
    padding: 28,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 12,
  },
  matchEmoji: {
    fontSize: 44,
    marginBottom: 8,
  },
  matchTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.8,
    marginBottom: 6,
  },
  matchSub: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginBottom: 24,
    textAlign: 'center',
  },
  matchAvatars: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 28,
  },
  matchAvatar: {
    width: 68,
    height: 68,
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: COLORS.white,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  matchAvatarText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
  matchHeartBadge: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.pink,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: -8,
    zIndex: 2,
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  matchMsgBtn: {
    width: '100%',
    backgroundColor: COLORS.pink,
    borderRadius: 50,
    paddingVertical: 15,
    alignItems: 'center',
    marginBottom: 12,
  },
  matchMsgBtnText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  matchSkip: {
    paddingVertical: 6,
  },
  matchSkipText: {
    color: COLORS.textMuted,
    fontSize: 13,
    fontWeight: '500',
  },
});*/