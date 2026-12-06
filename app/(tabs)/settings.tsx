import { useState } from 'react';
import { Alert, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Check, Crown, Info, Lock, RefreshCw, Search, Sparkles, Star, Phone, EyeOff, X } from 'lucide-react-native';
import { useStore } from '@/lib/StoreContext';
import { DAILY_STAR_LIMIT, formatResetTime, formatStars, formatPhone, PREMIUM_FEATURES, PREMIUM_NFT_REQUIREMENT } from '@/lib/store';
import { TELEGRAM } from '@/lib/theme';

export default function SettingsScreen() {
  const { data, updateProfile, resetAll } = useStore();
  const { profile } = data;
  const [showPremium, setShowPremium] = useState(false);
  const [showAuthors, setShowAuthors] = useState(false);
  const canActivate = profile.nftGiftsSent >= PREMIUM_NFT_REQUIREMENT;
  const nftLeft = Math.max(0, PREMIUM_NFT_REQUIREMENT - profile.nftGiftsSent);
  const starsProgress = profile.premium ? 100 : Math.max(0, Math.min(100, (profile.balance / DAILY_STAR_LIMIT) * 100));

  const handleActivate = () => {
    if (!canActivate) return;
    updateProfile({ premium: true, premiumActivatedAt: Date.now() });
    setShowPremium(true);
  };

  const handleReset = () => {
    Alert.alert('Сбросить прогресс?', 'Вы уверены, что хотите сбросить весь прогресс? Профиль, подарки, контакты и Premium будут удалены безвозвратно.', [
      { text: 'Отмена', style: 'cancel' },
      { text: 'Сбросить', style: 'destructive', onPress: resetAll },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Настройки</Text>
        <Pressable style={styles.headerIcon}><Search size={21} color={TELEGRAM.text} strokeWidth={2} /></Pressable>
      </View>
      <View style={styles.accountRow}>
        <View style={styles.accountAvatar}><Text style={styles.accountEmoji}>{profile.emoji}</Text></View>
        <View style={styles.accountCopy}><Text style={styles.accountName}>{profile.name}</Text><Text style={styles.accountPhone}>Gift Gram · оффлайн</Text></View>
        {profile.premium && <Crown size={20} color={TELEGRAM.gold} strokeWidth={2} />}
      </View>

      <View style={styles.settingRow}>
        <View style={[styles.settingIcon, styles.phoneIcon]}><Phone size={19} color={TELEGRAM.blue} strokeWidth={2} /></View>
        <View style={styles.settingCopy}><Text style={styles.settingTitle}>{formatPhone(profile.phone, profile.hidePhone)}</Text><Text style={styles.settingSubtitle}>{profile.hidePhone ? 'Номер скрыт' : 'Твой номер в Gift Gram'}</Text></View>
        <Pressable onPress={() => updateProfile({ hidePhone: !profile.hidePhone })} style={[styles.hideToggle, profile.hidePhone && styles.hideToggleActive]}>
          <EyeOff size={16} color={profile.hidePhone ? '#FFFFFF' : TELEGRAM.textMuted} strokeWidth={2} />
          <Text style={[styles.hideToggleText, profile.hidePhone && styles.hideToggleTextActive]}>{profile.hidePhone ? 'Скрыт' : 'Скрыть'}</Text>
        </Pressable>
      </View>

      <Text style={styles.sectionTitle}>Winter Update</Text>
      <View style={styles.winterCard}>
        <Pressable style={styles.winterRow} onPress={() => updateProfile({ winterMode: !profile.winterMode })}>
          <View style={styles.winterIcon}><Text style={styles.winterEmoji}>❄</Text></View>
          <View style={styles.settingCopy}><Text style={styles.settingTitle}>Зимний режим</Text><Text style={styles.settingSubtitle}>{profile.winterMode ? 'Снег включён · Снежинка получена' : 'Снег, шапочки и зимняя атмосфера'}</Text></View>
          <View style={[styles.switchTrack, profile.winterMode && styles.switchTrackActive]}><View style={[styles.switchThumb, profile.winterMode && styles.switchThumbActive]} /></View>
        </Pressable>
        <Pressable disabled={!profile.winterMode} style={[styles.winterRow, !profile.winterMode && styles.winterRowDisabled]} onPress={() => updateProfile({ musicEnabled: !profile.musicEnabled })}>
          <View style={styles.musicIcon}><Text style={styles.winterEmoji}>♫</Text></View>
          <View style={styles.settingCopy}><Text style={styles.settingTitle}>Музыка</Text><Text style={styles.settingSubtitle}>{profile.winterMode ? 'Snow trac' : 'Доступна только в зимнем режиме'}</Text></View>
          <View style={[styles.switchTrack, profile.musicEnabled && profile.winterMode && styles.switchTrackActive]}><View style={[styles.switchThumb, profile.musicEnabled && profile.winterMode && styles.switchThumbActive]} /></View>
        </Pressable>
      </View>

      <Text style={styles.sectionTitle}>Звёзды</Text>
      <View style={styles.starsCard}>
        <View style={styles.starsTopLine}>
          <View style={styles.starsIcon}><Star size={20} color={TELEGRAM.gold} fill={TELEGRAM.gold} strokeWidth={2} /></View>
          <View style={styles.starsCopy}><Text style={styles.starsTitle}>{formatStars(profile.balance)} звёзд</Text><Text style={styles.starsSubtitle}>{profile.premium ? 'Без ограничений с Premium' : `из ${DAILY_STAR_LIMIT.toLocaleString('ru')} на сегодня`}</Text></View>
          <Text style={styles.starsValue}>{profile.premium ? '∞' : `${Math.round(starsProgress)}%`}</Text>
        </View>
        <View style={styles.starsTrack}><View style={[styles.starsFill, { width: `${starsProgress}%` }]} /></View>
        <Text style={styles.resetText}>{profile.premium ? 'Лимит отключён' : `Новый лимит в ${formatResetTime(profile.starsResetAt)}`}</Text>
      </View>

      <Text style={styles.sectionTitle}>Подписка</Text>
      <Pressable style={styles.settingRow} onPress={() => setShowPremium((current) => !current)}>
        <View style={[styles.settingIcon, profile.premium ? styles.premiumIcon : styles.lockIcon]}>{profile.premium ? <Crown size={20} color={TELEGRAM.background} strokeWidth={2} /> : <Lock size={19} color={TELEGRAM.gold} strokeWidth={2} />}</View>
        <View style={styles.settingCopy}><Text style={styles.settingTitle}>Telegram Premium</Text><Text style={styles.settingSubtitle}>{profile.premium ? 'Все возможности активны' : `Нужно ещё ${nftLeft} NFT-подарков`}</Text></View>
        <Sparkles size={18} color={profile.premium ? TELEGRAM.gold : TELEGRAM.textMuted} strokeWidth={2} />
      </Pressable>

      {(showPremium || profile.premium) && <View style={styles.premiumPanel}>
        <View style={styles.panelHeader}><View><Text style={styles.panelTitle}>Возможности Premium</Text><Text style={styles.panelSubtitle}>{profile.premium ? 'Активно в Gift Gram' : `Откроются после ${PREMIUM_NFT_REQUIREMENT} NFT`}</Text></View><Crown size={22} color={TELEGRAM.gold} strokeWidth={2} /></View>
        {!profile.premium && <><View style={styles.progressTrack}><View style={[styles.progressFill, { width: `${Math.min(100, (profile.nftGiftsSent / PREMIUM_NFT_REQUIREMENT) * 100)}%` }]} /></View><Text style={styles.progressText}>{profile.nftGiftsSent} из {PREMIUM_NFT_REQUIREMENT} NFT подарено</Text></>}
        <View style={styles.featureList}>{PREMIUM_FEATURES.map((feature) => <View key={feature.id} style={styles.featureRow}><View style={[styles.featureIcon, !profile.premium && styles.featureIconLocked]}><Text style={styles.featureIconText}>{feature.icon}</Text></View><View style={styles.featureCopy}><Text style={styles.featureTitle}>{feature.title}</Text><Text style={styles.featureDescription}>{feature.description}</Text></View>{profile.premium ? <Check size={17} color={TELEGRAM.online} strokeWidth={2.5} /> : <Lock size={15} color={TELEGRAM.textSubtle} strokeWidth={2} />}</View>)}</View>
        {!profile.premium && <Pressable onPress={handleActivate} disabled={!canActivate} style={[styles.activateBtn, !canActivate && styles.disabledBtn]}><Text style={[styles.activateText, !canActivate && styles.disabledText]}>{canActivate ? 'Открыть Premium' : 'Пока недоступно'}</Text></Pressable>}
        <Pressable onPress={() => setShowPremium(false)} style={styles.closeBtn}><Text style={styles.closeText}>Свернуть</Text></Pressable>
      </View>}

      <Text style={[styles.sectionTitle, styles.infoSection]}>О приложении</Text>
      <View style={styles.infoCard}><Info size={17} color={TELEGRAM.textMuted} strokeWidth={2} /><Text style={styles.infoText}>Gift Gram имитирует интерфейс Telegram. Настоящий Telegram Premium не активируется, а все возможности работают только внутри этого оффлайн-симулятора.</Text></View>
      <Pressable style={styles.authorsButton} onPress={() => setShowAuthors(true)}><Text style={styles.authorsButtonText}>Авторы</Text></Pressable>
      <Pressable style={styles.resetButton} onPress={handleReset}><RefreshCw size={16} color={TELEGRAM.danger} strokeWidth={2} /><Text style={styles.resetButtonText}>Сбросить прогресс</Text></Pressable>

      <Modal visible={showAuthors} transparent animationType="fade" onRequestClose={() => setShowAuthors(false)}>
        <View style={styles.authorsBackdrop}>
          <View style={styles.authorsCard}>
            <View style={styles.authorsHeader}><Text style={styles.authorsTitle}>Авторы</Text><Pressable onPress={() => setShowAuthors(false)} style={styles.closeAuthors}><X size={20} color={TELEGRAM.textMuted} strokeWidth={2} /></Pressable></View>
            <Text style={styles.authorsText}>Приложение: Gift Gram{`\n`}Автор: AnonyM{`\n`}Тестер: куз{`\n`}Sound дизайн: Yoong DEEMA{`\n`}Создано с помощью: Bolt.new AI</Text>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: TELEGRAM.background },
  content: { paddingBottom: 40 },
  header: { height: 62, paddingTop: 8, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', backgroundColor: TELEGRAM.header },
  headerIcon: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { flex: 1, color: '#FFFFFF', fontSize: 19, fontWeight: '700', paddingLeft: 10 },
  accountRow: { flexDirection: 'row', alignItems: 'center', padding: 16, backgroundColor: TELEGRAM.surface, borderBottomWidth: 1, borderBottomColor: TELEGRAM.divider },
  accountAvatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: TELEGRAM.blueDark, alignItems: 'center', justifyContent: 'center' },
  accountEmoji: { fontSize: 26 },
  accountCopy: { flex: 1, marginLeft: 12 },
  accountName: { color: TELEGRAM.text, fontSize: 17, fontWeight: '700' },
  accountPhone: { color: TELEGRAM.textMuted, fontSize: 13, marginTop: 3 },
  sectionTitle: { color: TELEGRAM.textMuted, fontSize: 12, fontWeight: '700', textTransform: 'uppercase', marginHorizontal: 16, marginTop: 24, marginBottom: 8, letterSpacing: 0.4 },
  infoSection: { marginTop: 26 },
  winterCard: { marginHorizontal: 12, borderRadius: 12, overflow: 'hidden', backgroundColor: TELEGRAM.surface },
  winterRow: { minHeight: 76, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, borderBottomWidth: 1, borderBottomColor: TELEGRAM.divider },
  winterRowDisabled: { opacity: 0.55 },
  winterIcon: { width: 43, height: 43, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#24485D' },
  musicIcon: { width: 43, height: 43, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#314B61' },
  winterEmoji: { color: '#E5FAFF', fontSize: 23 },
  switchTrack: { width: 44, height: 26, borderRadius: 14, padding: 3, justifyContent: 'center', backgroundColor: TELEGRAM.surfaceRaised },
  switchTrackActive: { backgroundColor: TELEGRAM.blue },
  switchThumb: { width: 20, height: 20, borderRadius: 10, backgroundColor: TELEGRAM.textMuted },
  switchThumbActive: { alignSelf: 'flex-end', backgroundColor: '#FFFFFF' },
  starsCard: { marginHorizontal: 12, padding: 15, borderRadius: 12, backgroundColor: TELEGRAM.surface },
  starsTopLine: { flexDirection: 'row', alignItems: 'center' },
  starsIcon: { width: 43, height: 43, borderRadius: 12, backgroundColor: '#3B3320', alignItems: 'center', justifyContent: 'center' },
  starsCopy: { flex: 1, marginLeft: 12 },
  starsTitle: { color: TELEGRAM.text, fontSize: 16, fontWeight: '700' },
  starsSubtitle: { color: TELEGRAM.textMuted, fontSize: 12, marginTop: 3 },
  starsValue: { color: TELEGRAM.gold, fontSize: 14, fontWeight: '800' },
  starsTrack: { height: 7, borderRadius: 4, overflow: 'hidden', backgroundColor: TELEGRAM.background, marginTop: 15 },
  starsFill: { height: '100%', backgroundColor: TELEGRAM.gold },
  resetText: { color: TELEGRAM.textSubtle, fontSize: 11, marginTop: 7 },
  settingRow: { minHeight: 73, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, backgroundColor: TELEGRAM.surface, borderBottomWidth: 1, borderBottomColor: TELEGRAM.divider },
  settingIcon: { width: 43, height: 43, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  phoneIcon: { backgroundColor: '#1E3549' },
  premiumIcon: { backgroundColor: TELEGRAM.gold },
  lockIcon: { backgroundColor: '#3B3320' },
  settingCopy: { flex: 1, marginLeft: 12 },
  settingTitle: { color: TELEGRAM.text, fontSize: 15, fontWeight: '600' },
  settingSubtitle: { color: TELEGRAM.textMuted, fontSize: 12, marginTop: 3 },
  hideToggle: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, paddingVertical: 7, borderRadius: 16, backgroundColor: TELEGRAM.surfaceRaised },
  hideToggleActive: { backgroundColor: TELEGRAM.blue },
  hideToggleText: { color: TELEGRAM.textMuted, fontSize: 12, fontWeight: '600' },
  hideToggleTextActive: { color: '#FFFFFF' },
  premiumPanel: { margin: 12, padding: 16, borderRadius: 12, backgroundColor: TELEGRAM.surfaceRaised },
  panelHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  panelTitle: { color: TELEGRAM.text, fontSize: 17, fontWeight: '700' },
  panelSubtitle: { color: TELEGRAM.textMuted, fontSize: 12, marginTop: 4 },
  progressTrack: { height: 7, borderRadius: 4, overflow: 'hidden', backgroundColor: TELEGRAM.background, marginTop: 16 },
  progressFill: { height: '100%', backgroundColor: TELEGRAM.gold },
  progressText: { color: TELEGRAM.textMuted, fontSize: 12, marginTop: 6 },
  featureList: { marginTop: 14 },
  featureRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 9, borderTopWidth: 1, borderTopColor: TELEGRAM.divider },
  featureIcon: { width: 30, height: 30, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: '#324B3F' },
  featureIconLocked: { backgroundColor: TELEGRAM.surface },
  featureIconText: { color: TELEGRAM.gold, fontSize: 15, fontWeight: '800' },
  featureCopy: { flex: 1, marginLeft: 10, marginRight: 8 },
  featureTitle: { color: TELEGRAM.text, fontSize: 13, fontWeight: '600' },
  featureDescription: { color: TELEGRAM.textMuted, fontSize: 11, marginTop: 2 },
  activateBtn: { marginTop: 16, alignItems: 'center', paddingVertical: 12, borderRadius: 9, backgroundColor: TELEGRAM.blue },
  activateText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  disabledBtn: { backgroundColor: TELEGRAM.surface },
  disabledText: { color: TELEGRAM.textSubtle },
  closeBtn: { alignItems: 'center', paddingVertical: 10, marginTop: 3 },
  closeText: { color: TELEGRAM.textMuted, fontSize: 13 },
  infoCard: { flexDirection: 'row', gap: 10, marginHorizontal: 16, padding: 14, borderRadius: 10, backgroundColor: TELEGRAM.surface },
  infoText: { flex: 1, color: TELEGRAM.textMuted, fontSize: 13, lineHeight: 19 },
  authorsButton: { alignItems: 'center', paddingVertical: 13, marginHorizontal: 16, marginTop: 24, borderRadius: 9, backgroundColor: TELEGRAM.surface },
  authorsButtonText: { color: TELEGRAM.blue, fontWeight: '700', fontSize: 14 },
  authorsBackdrop: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: 'rgba(0,0,0,0.7)' },
  authorsCard: { width: '100%', borderRadius: 18, padding: 20, backgroundColor: TELEGRAM.surfaceRaised, borderWidth: 1, borderColor: TELEGRAM.blue },
  authorsHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  authorsTitle: { color: TELEGRAM.text, fontSize: 20, fontWeight: '800' },
  closeAuthors: { padding: 4 },
  authorsText: { color: TELEGRAM.textMuted, fontSize: 15, lineHeight: 27 },
  resetButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, margin: 16, paddingVertical: 13, borderRadius: 9, borderWidth: 1, borderColor: TELEGRAM.danger },
  resetButtonText: { color: TELEGRAM.danger, fontWeight: '600', fontSize: 14 },
});
