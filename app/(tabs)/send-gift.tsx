import { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  Pressable,
  Modal,
  TextInput,
  FlatList,
  Animated,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ChevronLeft, X, Send, Sparkles } from 'lucide-react-native';
import { useStore } from '@/lib/StoreContext';
import { ALL_GIFTS, Gift, GiftCategory, getGiftById } from '@/lib/gifts';
import { ChatMessage, Contact } from '@/lib/store';
import { TELEGRAM } from '@/lib/theme';

const { width: SCREEN_W } = Dimensions.get('window');

export default function SendGiftScreen({ contact, onClose }: { contact: Contact; onClose: () => void }) {
  const { data, sendGift } = useStore();
  const [category, setCategory] = useState<GiftCategory>('regular');
  const [selected, setSelected] = useState<Gift | null>(null);
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<Gift | null>(null);

  const scale = useRef(new Animated.Value(1)).current;
  const rotate = useRef(new Animated.Value(0)).current;
  const revealOpacity = useRef(new Animated.Value(0)).current;
  const revealScale = useRef(new Animated.Value(0.7)).current;
  const revealY = useRef(new Animated.Value(24)).current;
  const confettiValues = useRef(Array.from({ length: 8 }, () => new Animated.Value(0))).current;

  const gifts = ALL_GIFTS.filter((g) => g.category === category);
  const thread: ChatMessage[] = data.messages.filter((m) => m.contactId === contact.id).slice(-8).reverse();
  const canAfford = selected ? (!selected.premiumOnly || data.profile.premium) && (data.profile.premium || data.profile.balance >= selected.price) : false;

  useEffect(() => {
    if (sending) {
      rotate.setValue(0);
      Animated.loop(
        Animated.sequence([
          Animated.timing(rotate, { toValue: 1, duration: 300, useNativeDriver: true }),
          Animated.timing(rotate, { toValue: -1, duration: 300, useNativeDriver: true }),
        ]),
        { iterations: 5 }
      ).start();
    }
  }, [sending, rotate]);

  const spin = rotate.interpolate({ inputRange: [-1, 1], outputRange: ['-8deg', '8deg'] });

  const handleSelect = (gift: Gift) => {
    if (gift.premiumOnly && !data.profile.premium) return;
    setSelected(gift);
    scale.setValue(0.92);
    Animated.spring(scale, { toValue: 1, friction: 5, useNativeDriver: true }).start();
  };

  const handleSend = () => {
    if (!selected || !canAfford) return;
    setSending(true);
    setTimeout(() => {
      const delivered = sendGift(selected, contact, message);
      if (!delivered) {
        setSending(false);
        return;
      }
      setResult(selected);
      setSending(false);
      revealOpacity.setValue(0);
      revealScale.setValue(0.7);
      revealY.setValue(24);
      confettiValues.forEach((value) => value.setValue(0));
      Animated.parallel([
        Animated.timing(revealOpacity, { toValue: 1, duration: 220, useNativeDriver: true }),
        Animated.spring(revealScale, { toValue: 1, friction: 5, useNativeDriver: true }),
        Animated.timing(revealY, { toValue: 0, duration: 520, useNativeDriver: true }),
        ...confettiValues.map((value) => Animated.timing(value, { toValue: 1, duration: 900, useNativeDriver: true })),
      ]).start();
    }, 900);
  };

  const closeResult = () => {
    setResult(null);
    setSelected(null);
    setMessage('');
    scale.setValue(1);
    revealOpacity.setValue(0);
    revealScale.setValue(0.7);
    revealY.setValue(24);
  };

  return (
    <Modal visible transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.header}>
          <Pressable onPress={onClose} style={styles.backButton}><ChevronLeft size={27} color="#FFFFFF" strokeWidth={2.2} /></Pressable>
          <View style={[styles.avatar, { borderColor: contact.accent }]}>
            <Text style={styles.avatarEmoji}>{contact.emoji}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.contactName}>{contact.name}</Text>
            <Text style={styles.contactTheme}>{contact.theme}</Text>
          </View>
          <Pressable onPress={onClose} style={styles.closeBtn}>
            <X size={22} color="#E4ECF5" strokeWidth={2} />
          </Pressable>
        </View>

        <View style={styles.threadPreview}>
          {thread.length === 0 ? (
            <Text style={styles.emptyThread}>Здесь появятся подарки для {contact.name}</Text>
          ) : (
            thread.map((message) => {
              const gift = message.giftId ? getGiftById(message.giftId) : null;
              return (
                <View key={message.id} style={[styles.messageBubble, !message.sentByMe && styles.messageBubbleIncoming]}>
                  {gift && <Text style={styles.messageEmoji}>{gift.emoji}</Text>}
                  <View>
                    <Text style={styles.messageTitle}>{message.text}</Text>
                    <Text style={styles.messageTime}>{message.sentByMe ? 'отправлено' : 'получено'}</Text>
                  </View>
                </View>
              );
            })
          )}
        </View>

        <View style={styles.tabs}>
          {(['regular', 'nft'] as GiftCategory[]).map((c) => (
            <Pressable
              key={c}
              onPress={() => { setCategory(c); setSelected(null); }}
              style={[styles.tabBtn, category === c && (c === 'nft' ? styles.tabBtnNft : styles.tabBtnActive)]}
            >
              <View style={styles.tabInner}>
                {c === 'nft' && <Sparkles size={14} color={category === 'nft' ? TELEGRAM.background : TELEGRAM.gold} strokeWidth={2} />}
                <Text style={[styles.tabText, category === c && styles.tabTextActive]}>
                  {c === 'nft' ? 'NFT' : 'Обычные'}
                </Text>
              </View>
            </Pressable>
          ))}
        </View>

        <FlatList
          data={gifts}
          keyExtractor={(g) => g.id}
          numColumns={3}
          contentContainerStyle={styles.grid}
          style={styles.giftList}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            const isSel = selected?.id === item.id;
            const unlocked = !item.premiumOnly || data.profile.premium;
            const afford = unlocked && (data.profile.premium || data.profile.balance >= item.price);
            return <AnimatedGiftCard key={item.id} item={item} selected={isSel} afford={afford} unlocked={unlocked} onSelect={handleSelect} />;
          }}
        />

        {selected && (
          <View style={styles.sendBar}>
            <TextInput
              style={styles.msgInput}
              placeholder="Сообщение к подарку..."
              placeholderTextColor={TELEGRAM.textSubtle}
              value={message}
              onChangeText={setMessage}
              multiline
            />
            <Pressable
              onPress={handleSend}
              disabled={!canAfford || sending}
              style={[styles.sendBtn, (!canAfford || sending) && styles.sendBtnDisabled]}
            >
              {sending ? (
                <Animated.Text style={[styles.sendBtnText, { transform: [{ rotate: spin }] }]}>🎁</Animated.Text>
              ) : (
                <>
                  <Send size={16} color={canAfford ? TELEGRAM.background : TELEGRAM.textSubtle} strokeWidth={2} />
                  <Text style={[styles.sendBtnText, !canAfford && { color: TELEGRAM.textSubtle }]}>
                    {canAfford ? `Подарить ${selected.price}⭐` : 'Мало звёзд'}
                  </Text>
                </>
              )}
            </Pressable>
          </View>
        )}

        <Modal visible={result !== null} transparent animationType="fade" onRequestClose={closeResult}>
          <View style={styles.resultOverlay}>
            <View style={styles.confettiLayer} pointerEvents="none">
              {confettiValues.map((value, index) => (
                <Animated.Text
                  key={index}
                  style={[
                    styles.confetti,
                    { left: `${10 + index * 11}%`, opacity: value.interpolate({ inputRange: [0, 1], outputRange: [0, 1] }), transform: [{ translateY: value.interpolate({ inputRange: [0, 1], outputRange: [20, -150 - (index % 3) * 20] }) }, { rotate: `${index % 2 === 0 ? '-' : ''}${index * 18}deg` }, { scale: value.interpolate({ inputRange: [0, 0.4, 1], outputRange: [0.4, 1.2, 0.8] }) }] },
                  ]}
                >
                  {index % 2 === 0 ? '✦' : '✧'}
                </Animated.Text>
              ))}
            </View>
            {result && (
              <Animated.View style={[styles.resultCard, { opacity: revealOpacity, transform: [{ translateY: revealY }, { scale: revealScale }] }]}>
                <Text style={styles.resultTitle}>Подарок отправлен!</Text>
                <Animated.View style={{ transform: [{ scale }] }}>
                  <LinearGradient colors={result.colors} style={styles.resultBg}>
                    <Text style={styles.resultEmoji}>{result.emoji}</Text>
                  </LinearGradient>
                </Animated.View>
                <Text style={styles.resultName}>{result.name}</Text>
                <Text style={styles.resultModel}>{result.model}</Text>
                {result.category === 'nft' && <Text style={styles.resultNft}>NFT подарок!</Text>}
                <Pressable onPress={closeResult} style={styles.resultBtn}>
                  <Text style={styles.resultBtnText}>Отлично</Text>
                </Pressable>
              </Animated.View>
            )}
          </View>
        </Modal>
      </View>
    </Modal>
  );
}

function AnimatedGiftCard({ item, selected, afford, unlocked, onSelect }: { item: Gift; selected: boolean; afford: boolean; unlocked: boolean; onSelect: (gift: Gift) => void }) {
  const scale = useRef(new Animated.Value(1)).current;

  const pressIn = () => Animated.spring(scale, { toValue: 0.94, friction: 5, useNativeDriver: true }).start();
  const pressOut = () => Animated.spring(scale, { toValue: 1, friction: 5, useNativeDriver: true }).start();

  return (
    <Animated.View style={[styles.cardWrap, { transform: [{ scale }] }]}>
      <Pressable onPress={() => onSelect(item)} onPressIn={pressIn} onPressOut={pressOut} disabled={!unlocked} style={[styles.card, selected && styles.cardSelected, item.category === 'nft' && styles.cardNft, !unlocked && styles.cardLocked]}>
        <LinearGradient colors={item.colors} style={styles.cardBg}>
          <View style={styles.artGlow} />
          <View style={[styles.artOrb, item.category === 'nft' && styles.artOrbNft]}>
            {item.image ? <Image source={item.image} style={styles.giftImage} /> : <Text style={styles.cardEmoji}>{item.emoji}</Text>}
          </View>
          <View style={styles.artHighlight} />
          {!unlocked && <View style={styles.lockBadge}><Text style={styles.lockText}>🔒</Text></View>}
        </LinearGradient>
        <Text style={styles.cardName} numberOfLines={1}>{item.name}</Text>
        <Text style={[styles.cardPrice, !afford && { color: TELEGRAM.danger }]}>{unlocked ? `${item.price}⭐` : 'Premium'}</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: TELEGRAM.background, paddingTop: 34 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 20,
    paddingBottom: 12,
    paddingTop: 8,
    backgroundColor: TELEGRAM.header,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    backgroundColor: TELEGRAM.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEmoji: { fontSize: 22 },
  contactName: { color: '#FFFFFF', fontSize: 17, fontWeight: '700' },
  contactTheme: { color: '#D8F2FF', fontSize: 13, marginTop: 2 },
  backButton: { padding: 3, marginLeft: -8 },
  closeBtn: { padding: 8 },
  threadPreview: { minHeight: 72, paddingHorizontal: 16, paddingVertical: 10, justifyContent: 'flex-end', backgroundColor: '#111B24' },
  emptyThread: { alignSelf: 'center', color: TELEGRAM.textSubtle, fontSize: 12, paddingVertical: 10 },
  messageBubble: { alignSelf: 'flex-end', flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#2B5278', borderRadius: 12, borderBottomRightRadius: 4, paddingHorizontal: 10, paddingVertical: 7, marginTop: 5 },
  messageEmoji: { fontSize: 22 },
  messageTitle: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  messageTime: { color: '#B6D5EC', fontSize: 10, marginTop: 2 },
  tabs: { flexDirection: 'row', paddingHorizontal: 16, gap: 8, paddingVertical: 12, backgroundColor: TELEGRAM.background },
  tabBtn: { flex: 1, paddingVertical: 9, borderRadius: 12, backgroundColor: TELEGRAM.surface, alignItems: 'center' },
  tabBtnActive: { backgroundColor: TELEGRAM.blue },
  tabBtnNft: { backgroundColor: TELEGRAM.gold },
  tabInner: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  tabText: { color: TELEGRAM.textMuted, fontWeight: '600', fontSize: 14 },
  tabTextActive: { color: TELEGRAM.background, fontWeight: '700' },
  giftList: { flex: 1 },
  grid: { paddingHorizontal: 16, gap: 10, paddingBottom: 20 },
  cardWrap: { flex: 1 / 3, margin: 5 },
  card: { borderRadius: 14, backgroundColor: TELEGRAM.surface, overflow: 'hidden', borderWidth: 1, borderColor: TELEGRAM.divider },
  cardSelected: { borderWidth: 2, borderColor: TELEGRAM.blue },
  cardNft: { borderWidth: 1.5, borderColor: TELEGRAM.gold },
  cardBg: { alignItems: 'center', justifyContent: 'center', height: 78, overflow: 'hidden' },
  artGlow: { position: 'absolute', width: 72, height: 72, borderRadius: 36, backgroundColor: 'rgba(255,255,255,0.18)' },
  artOrb: { width: 50, height: 50, borderRadius: 25, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(10,20,35,0.26)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.42)' },
  artOrbNft: { width: 54, height: 54, borderRadius: 27, backgroundColor: 'rgba(10,20,35,0.34)', borderColor: TELEGRAM.gold },
  artHighlight: { position: 'absolute', width: 16, height: 8, borderRadius: 8, backgroundColor: 'rgba(255,255,255,0.5)', top: 14, left: '34%', transform: [{ rotate: '-22deg' }] },
  cardEmoji: { fontSize: 27 }, 
  cardName: { color: TELEGRAM.text, fontSize: 11, fontWeight: '600', marginTop: 6, textAlign: 'center', paddingHorizontal: 4 },
  cardPrice: { color: TELEGRAM.textMuted, fontSize: 10, marginBottom: 6, marginTop: 1 },
  sendBar: {
    marginTop: 8,
    backgroundColor: TELEGRAM.surfaceRaised,
    borderRadius: 16,
    padding: 14,
    gap: 10,
  },
  messageBubbleIncoming: { alignSelf: 'flex-start', borderBottomRightRadius: 12, borderBottomLeftRadius: 4, backgroundColor: TELEGRAM.surfaceRaised },
  msgInput: {
    backgroundColor: TELEGRAM.surface,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: TELEGRAM.text,
    fontSize: 14,
    minHeight: 60,
    textAlignVertical: 'top',
  },
  sendBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: TELEGRAM.gold,
    paddingVertical: 13,
    borderRadius: 12,
  },
  sendBtnDisabled: { backgroundColor: TELEGRAM.surface },
  sendBtnText: { color: TELEGRAM.background, fontWeight: '700', fontSize: 15 },
  confettiLayer: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 },
  confetti: { position: 'absolute', top: '50%', color: TELEGRAM.gold, fontSize: 26, fontWeight: '800' },
  resultOverlay: {
    flex: 1,
    backgroundColor: 'rgba(6,12,20,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  resultCard: {
    width: SCREEN_W - 60,
    backgroundColor: TELEGRAM.surfaceRaised,
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
  },
  resultTitle: { color: '#FFFFFF', fontSize: 20, fontWeight: '800' },
  resultBg: {
    width: 140,
    height: 140,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  resultEmoji: { fontSize: 70 },
  resultName: { color: TELEGRAM.text, fontSize: 17, fontWeight: '700', marginTop: 16 },
  resultModel: { color: TELEGRAM.textMuted, fontSize: 13, marginTop: 4 },
  resultNft: {
    color: TELEGRAM.background,
    backgroundColor: TELEGRAM.gold,
    fontSize: 12,
    fontWeight: '800',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    overflow: 'hidden',
    marginTop: 10,
  },
  resultBtn: {
    marginTop: 20,
    backgroundColor: TELEGRAM.blue,
    paddingHorizontal: 40,
    paddingVertical: 12,
    borderRadius: 12,
  },
  resultBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
});
