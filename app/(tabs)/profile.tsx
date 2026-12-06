import { ScrollView, StyleSheet, Text, View, Pressable, TextInput } from 'react-native';
import { Crown, Phone, EyeOff, Search } from 'lucide-react-native';
import { useStore } from '@/lib/StoreContext';
import { ACCENT_COLORS, PROFILE_EMOJIS, BANNER_THEMES, PREMIUM_NFT_REQUIREMENT, formatPhone } from '@/lib/store';
import { getGiftById } from '@/lib/gifts';
import { TELEGRAM } from '@/lib/theme';

export default function ProfileScreen() {
  const { data, updateProfile } = useStore();
  const { profile } = data;
  const nftLeft = Math.max(0, PREMIUM_NFT_REQUIREMENT - profile.nftGiftsSent);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Профиль</Text>
        <Pressable style={styles.headerIcon}><Search size={21} color={TELEGRAM.text} strokeWidth={2} /></Pressable>
      </View>
      <View style={styles.profileHero}>
        <View style={[styles.avatar, { borderColor: profile.accent }]}><Text style={styles.avatarEmoji}>{profile.emoji}</Text></View>
        <View style={styles.nameRow}>
          <Text style={styles.name}>{profile.name}</Text>
          {profile.premium && <Crown size={18} color={TELEGRAM.gold} strokeWidth={2} />}
        </View>
        <View style={styles.phoneRow}>
          <Phone size={13} color={TELEGRAM.textMuted} strokeWidth={2} />
          <Text style={styles.phoneText}>{formatPhone(profile.phone, profile.hidePhone)}</Text>
          <Pressable onPress={() => updateProfile({ hidePhone: !profile.hidePhone })} style={styles.phoneToggle}>
            <EyeOff size={14} color={profile.hidePhone ? TELEGRAM.blue : TELEGRAM.textSubtle} strokeWidth={2} />
          </Pressable>
        </View>
        <Text style={styles.bio}>{profile.bio}</Text>
        <View style={styles.statsRow}>
          <Stat value={data.history.length.toString()} label="Подарков" />
          <Stat value={profile.nftGiftsSent.toString()} label="NFT" />
          <Stat value={profile.balance === Infinity ? '∞' : profile.balance.toLocaleString('ru')} label="Звёзд" />
        </View>
        <View style={profile.premium ? styles.premiumBadge : styles.progressBox}>
          {profile.premium ? <Crown size={14} color={TELEGRAM.background} strokeWidth={2} /> : null}
          <Text style={profile.premium ? styles.premiumText : styles.progressText}>
            {profile.premium ? 'Telegram Premium активен' : `Premium: ${profile.nftGiftsSent}/${PREMIUM_NFT_REQUIREMENT} NFT`}
          </Text>
          {!profile.premium && <View style={styles.progressTrack}><View style={[styles.progressFill, { width: `${(profile.nftGiftsSent / PREMIUM_NFT_REQUIREMENT) * 100}%` }]} /></View>}
        </View>
      </View>

      <ProfileSection title="Имя">
        <TextInput style={styles.input} value={profile.name} onChangeText={(name) => updateProfile({ name })} placeholder="Твоё имя" placeholderTextColor={TELEGRAM.textSubtle} />
      </ProfileSection>
      <ProfileSection title="О себе">
        <TextInput style={[styles.input, styles.bioInput]} value={profile.bio} onChangeText={(bio) => updateProfile({ bio })} placeholder="Расскажи о себе" placeholderTextColor={TELEGRAM.textSubtle} multiline />
      </ProfileSection>
      <ProfileSection title="Номер телефона">
        <Text style={styles.hintText}>{profile.hidePhone ? 'Номер скрыт — никто его не увидит' : 'Номер виден в профиле'}</Text>
      </ProfileSection>
      <ProfileSection title="Цвет профиля">
        <View style={styles.colorRow}>{ACCENT_COLORS.map((color) => <Pressable key={color} onPress={() => updateProfile({ accent: color })} style={[styles.colorDot, { backgroundColor: color }, profile.accent === color && styles.colorActive]} />)}</View>
      </ProfileSection>
      <ProfileSection title="Эмодзи">
        <View style={styles.emojiRow}>{PROFILE_EMOJIS.map((emoji) => <Pressable key={emoji} onPress={() => updateProfile({ emoji })} style={[styles.emojiBtn, profile.emoji === emoji && { borderColor: TELEGRAM.blue }]}><Text style={styles.emojiText}>{emoji}</Text></Pressable>)}</View>
      </ProfileSection>
      <ProfileSection title="Тема профиля">
        <View style={styles.emojiRow}>{BANNER_THEMES.map((banner) => <Pressable key={banner} onPress={() => updateProfile({ banner })} style={[styles.bannerBtn, profile.banner === banner && styles.bannerActive]}><Text style={styles.bannerText}>{banner}</Text></Pressable>)}</View>
      </ProfileSection>
      <ProfileSection title="История подарков">
        {data.history.length === 0 && <Text style={styles.emptyText}>Пока нет подарков</Text>}
        {data.history.slice(0, 20).map((history) => {
          const gift = getGiftById(history.giftId);
          return <View key={history.id} style={styles.historyRow}><Text style={styles.historyEmoji}>{gift?.emoji ?? '🎁'}</Text><View style={styles.historyCopy}><Text style={styles.historyName}>{gift?.name ?? 'Подарок'}</Text><Text style={styles.historyTo}>для {history.recipientName}</Text></View>{history.isNft && <Text style={styles.historyNft}>NFT</Text>}</View>;
        })}
      </ProfileSection>
    </ScrollView>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return <View style={styles.stat}><Text style={styles.statValue}>{value}</Text><Text style={styles.statLabel}>{label}</Text></View>;
}

function ProfileSection({ title, children }: { title: string; children: React.ReactNode }) {
  return <View style={styles.section}><Text style={styles.sectionTitle}>{title}</Text>{children}</View>;
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: TELEGRAM.background },
  content: { paddingBottom: 40 },
  header: { height: 62, paddingTop: 8, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', backgroundColor: TELEGRAM.header },
  headerIcon: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { flex: 1, color: '#FFFFFF', fontSize: 19, fontWeight: '700', paddingLeft: 10 },
  profileHero: { alignItems: 'center', paddingHorizontal: 20, paddingVertical: 24, backgroundColor: TELEGRAM.surface, borderBottomWidth: 1, borderBottomColor: TELEGRAM.divider },
  avatar: { width: 84, height: 84, borderRadius: 42, borderWidth: 3, backgroundColor: TELEGRAM.surfaceRaised, alignItems: 'center', justifyContent: 'center' },
  avatarEmoji: { fontSize: 40 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 11 },
  name: { fontSize: 22, fontWeight: '800', color: TELEGRAM.text },
  phoneRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 6 },
  phoneText: { color: TELEGRAM.textMuted, fontSize: 13 },
  phoneToggle: { padding: 3 },
  bio: { color: TELEGRAM.textMuted, fontSize: 14, marginTop: 6, textAlign: 'center' },
  statsRow: { flexDirection: 'row', gap: 34, marginTop: 20 },
  stat: { alignItems: 'center' },
  statValue: { color: TELEGRAM.text, fontSize: 17, fontWeight: '700' },
  statLabel: { color: TELEGRAM.textMuted, fontSize: 12, marginTop: 2 },
  premiumBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 16, backgroundColor: TELEGRAM.gold, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 16 },
  premiumText: { color: TELEGRAM.background, fontWeight: '700', fontSize: 13 },
  progressBox: { width: '100%', marginTop: 17, backgroundColor: TELEGRAM.surfaceRaised, borderRadius: 10, padding: 10 },
  progressText: { color: TELEGRAM.textMuted, fontSize: 12, textAlign: 'center', marginBottom: 7 },
  progressTrack: { height: 5, borderRadius: 3, overflow: 'hidden', backgroundColor: TELEGRAM.background },
  progressFill: { height: '100%', backgroundColor: TELEGRAM.gold },
  section: { marginTop: 21, paddingHorizontal: 16 },
  sectionTitle: { color: TELEGRAM.textMuted, fontSize: 12, fontWeight: '700', textTransform: 'uppercase', marginBottom: 8, letterSpacing: 0.4 },
  input: { backgroundColor: TELEGRAM.surface, borderRadius: 9, paddingHorizontal: 13, paddingVertical: 12, color: TELEGRAM.text, fontSize: 15, borderBottomWidth: 1, borderBottomColor: TELEGRAM.divider },
  bioInput: { minHeight: 68, textAlignVertical: 'top' },
  hintText: { color: TELEGRAM.textSubtle, fontSize: 13 },
  colorRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  colorDot: { width: 36, height: 36, borderRadius: 18 },
  colorActive: { borderWidth: 3, borderColor: '#FFFFFF' },
  emojiRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  emojiBtn: { width: 42, height: 42, borderRadius: 9, backgroundColor: TELEGRAM.surface, borderWidth: 2, borderColor: 'transparent', alignItems: 'center', justifyContent: 'center' },
  emojiText: { fontSize: 21 },
  bannerBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, backgroundColor: TELEGRAM.surface, borderWidth: 1, borderColor: 'transparent' },
  bannerActive: { borderColor: TELEGRAM.blue },
  bannerText: { color: TELEGRAM.text, fontSize: 13 },
  emptyText: { color: TELEGRAM.textSubtle, fontSize: 14 },
  historyRow: { flexDirection: 'row', alignItems: 'center', gap: 11, backgroundColor: TELEGRAM.surface, borderBottomWidth: 1, borderBottomColor: TELEGRAM.divider, padding: 12 },
  historyEmoji: { fontSize: 23 },
  historyCopy: { flex: 1 },
  historyName: { color: TELEGRAM.text, fontSize: 14, fontWeight: '600' },
  historyTo: { color: TELEGRAM.textMuted, fontSize: 12, marginTop: 2 },
  historyNft: { color: TELEGRAM.background, backgroundColor: TELEGRAM.gold, fontSize: 10, fontWeight: '800', paddingHorizontal: 6, paddingVertical: 3, borderRadius: 5, overflow: 'hidden' },
});
