import { useMemo, useState } from 'react';
import { Alert, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { CheckCheck, Check, Gift, Plus, Search, Sparkles, Star, Trash2, UserPlus, X } from 'lucide-react-native';
import { getGiftById } from '@/lib/gifts';
import { useStore } from '@/lib/StoreContext';
import { Contact } from '@/lib/store';
import { TELEGRAM } from '@/lib/theme';
import SendGiftScreen from './send-gift';

const CONTACT_EMOJIS = ['🙂', '😎', '🥳', '🐱', '🦊', '🐼', '🦄', '🔥', '⭐', '💎'];
type ChatFilter = 'all' | 'unread' | 'custom';

export default function GiftsScreen() {
  const { data, createContact, removeContact, markRead } = useStore();
  const [filter, setFilter] = useState<ChatFilter>('all');
  const [query, setQuery] = useState('');
  const [searchActive, setSearchActive] = useState(false);
  const [activeContact, setActiveContact] = useState<Contact | null>(null);
  const [showCreateContact, setShowCreateContact] = useState(false);
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [bio, setBio] = useState('');
  const [emoji, setEmoji] = useState('🙂');

  const lastActivity = useMemo(() => {
    const map = new Map<string, { text: string; emoji: string; at: number }>();
    for (const contact of data.contacts) {
      const msgs = data.messages.filter((m) => m.contactId === contact.id);
      const last = msgs[msgs.length - 1];
      if (last) {
        const gift = last.giftId ? getGiftById(last.giftId) : null;
        map.set(contact.id, { text: last.text, emoji: gift?.emoji ?? '💬', at: last.sentAt });
      } else {
        map.set(contact.id, { text: contact.username ? `@${contact.username}` : contact.bio, emoji: '', at: 0 });
      }
    }
    return map;
  }, [data.contacts, data.messages]);

  const contacts = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = data.contacts;
    if (filter === 'unread') list = list.filter((contact) => contact.unreadCount > 0);
    if (filter === 'custom') list = list.filter((contact) => contact.isCustom);
    if (q) {
      list = list.filter((contact) => {
        const inContact =
          contact.name.toLowerCase().includes(q) ||
          (contact.username ?? '').toLowerCase().includes(q) ||
          contact.bio.toLowerCase().includes(q);
        const inMessages = data.messages.some((m) => m.contactId === contact.id && m.text.toLowerCase().includes(q));
        return inContact || inMessages;
      });
    }
    return list.sort((a, b) => (lastActivity.get(b.id)?.at ?? 0) - (lastActivity.get(a.id)?.at ?? 0));
  }, [data.contacts, data.messages, filter, query, lastActivity]);

  const resetContactForm = () => {
    setName('');
    setUsername('');
    setBio('');
    setEmoji('🙂');
    setShowCreateContact(false);
  };

  const handleCreateContact = () => {
    const cleanName = name.trim();
    if (!cleanName) return;
    createContact({
      name: cleanName,
      username: username.trim().replace(/^@/, '') || undefined,
      emoji,
      bio: bio.trim() || 'Новый контакт в Gift Gram',
      accent: TELEGRAM.blue,
      theme: 'Новая тема',
      customEmoji: '🎁',
      online: true,
    });
    resetContactForm();
  };

  const handleRemoveContact = (contact: Contact) => {
    Alert.alert('Удалить контакт?', `${contact.name} исчезнет из списка чатов.`, [
      { text: 'Отмена', style: 'cancel' },
      { text: 'Удалить', style: 'destructive', onPress: () => removeContact(contact.id) },
    ]);
  };

  const openChat = (contact: Contact) => {
    if (contact.unreadCount > 0) markRead(contact.id);
    setActiveContact(contact);
  };

  return (
    <View style={styles.container}>
      <View style={styles.telegramHeader}>
        {searchActive ? (
          <View style={styles.searchWrap}>
            <Search size={17} color={TELEGRAM.textSubtle} strokeWidth={2} />
            <TextInput
              style={styles.searchInput}
              value={query}
              onChangeText={setQuery}
              placeholder="Поиск чатов и сообщений"
              placeholderTextColor={TELEGRAM.textSubtle}
              autoFocus
            />
            <Pressable onPress={() => { setQuery(''); setSearchActive(false); }} style={styles.searchClose}>
              <X size={19} color={TELEGRAM.textMuted} strokeWidth={2} />
            </Pressable>
          </View>
        ) : (
          <>
            <View style={styles.headerTitleWrap}><Text style={styles.headerTitle}>Чаты</Text><Text style={styles.headerStatus}>Gift Gram</Text></View>
            <Pressable style={styles.headerIcon} onPress={() => setSearchActive(true)}><Search size={22} color={TELEGRAM.text} strokeWidth={2} /></Pressable>
          </>
        )}
      </View>
      <View style={styles.filterBar}>
        <FilterButton label="Все" active={filter === 'all'} onPress={() => setFilter('all')} />
        <FilterButton label="Непрочитанные" active={filter === 'unread'} onPress={() => setFilter('unread')} />
        <FilterButton label="Мои" active={filter === 'custom'} onPress={() => setFilter('custom')} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.profileRow}>
          <View style={styles.profileAvatar}><Text style={styles.profileEmoji}>{data.profile.emoji}</Text></View>
          <View style={styles.profileCopy}><Text style={styles.profileName}>{data.profile.name}</Text><Text style={styles.profileStatus}>{data.profile.premium ? 'Premium · без лимита' : 'Звёзды на сегодня'}</Text></View>
          <View style={styles.balancePill}><Star size={14} color={TELEGRAM.gold} fill={TELEGRAM.gold} strokeWidth={2} /><Text style={styles.balanceText}>{formatStarsSafe(data.profile.balance)}</Text></View>
        </View>

        <View style={styles.sectionHeader}><Text style={styles.sectionTitle}>{query.trim() ? 'Результаты поиска' : 'Личные чаты'}</Text><Text style={styles.contactCount}>{contacts.length}</Text></View>
        <View style={styles.chatList}>
          {contacts.map((contact) => {
            const activity = lastActivity.get(contact.id);
            const unread = contact.unreadCount;
            const lastMine = data.messages.filter((m) => m.contactId === contact.id && m.sentByMe).length > 0;
            return (
              <View key={contact.id} style={styles.chatRow}>
                <Pressable style={styles.chatPressable} onPress={() => openChat(contact)}>
                  <View style={[styles.chatAvatar, { borderColor: contact.accent }]}><Text style={styles.chatEmoji}>{contact.emoji}</Text>{contact.online && <View style={styles.onlineDot} />}</View>
                  <View style={styles.chatContent}>
                    <View style={styles.chatTopLine}><Text style={styles.chatName}>{contact.name}</Text><Text style={styles.chatTime}>{activity?.at ? 'сейчас' : 'новый'}</Text></View>
                    <View style={styles.chatBottomLine}>
                      <Text style={styles.chatPreview} numberOfLines={1}>{activity?.emoji ? `${activity.emoji} ${activity.text}` : activity?.text}</Text>
                      {unread > 0 ? (
                        <View style={styles.unreadBadge}><Text style={styles.unreadText}>{unread}</Text></View>
                      ) : lastMine ? (
                        <CheckCheck size={16} color={TELEGRAM.blue} strokeWidth={2.3} />
                      ) : null}
                    </View>
                  </View>
                </Pressable>
                <Pressable onPress={() => handleRemoveContact(contact)} style={styles.deleteContact}><Trash2 size={16} color={TELEGRAM.textSubtle} strokeWidth={2} /></Pressable>
              </View>
            );
          })}
          {contacts.length === 0 && (
            <View style={styles.emptyChats}>
              <Text style={styles.emptyTitle}>{query.trim() ? 'Ничего не найдено' : 'Здесь пока пусто'}</Text>
              <Text style={styles.emptyText}>{query.trim() ? 'Попробуй другой запрос' : 'Создай контакт и отправь ему подарок'}</Text>
            </View>
          )}
        </View>

        <Pressable style={styles.infoBanner} onPress={() => setShowCreateContact(true)}><View style={styles.infoIcon}><Sparkles size={17} color={TELEGRAM.blue} strokeWidth={2} /></View><View style={styles.infoCopy}><Text style={styles.infoTitle}>Подарки для близких</Text><Text style={styles.infoText}>Открой чат и выбери обычный подарок или NFT</Text></View><Plus size={19} color={TELEGRAM.blue} strokeWidth={2} /></Pressable>
      </ScrollView>

      <Pressable style={styles.fab} onPress={() => setShowCreateContact(true)}><UserPlus size={22} color="#FFFFFF" strokeWidth={2.2} /></Pressable>
      {activeContact && <SendGiftScreen contact={activeContact} onClose={() => setActiveContact(null)} />}

      <Modal visible={showCreateContact} transparent animationType="slide" onRequestClose={resetContactForm}>
        <View style={styles.modalBackdrop}><View style={styles.contactModal}>
          <View style={styles.modalHeader}><View><Text style={styles.modalTitle}>Новый контакт</Text><Text style={styles.modalSubtitle}>Создай отдельный чат для подарка</Text></View><Pressable onPress={resetContactForm} style={styles.closeButton}><X size={21} color={TELEGRAM.textMuted} strokeWidth={2} /></Pressable></View>
          <Text style={styles.fieldLabel}>Имя</Text><TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Например, Маша" placeholderTextColor={TELEGRAM.textSubtle} autoFocus />
          <Text style={styles.fieldLabel}>Username</Text><TextInput style={styles.input} value={username} onChangeText={setUsername} placeholder="username" placeholderTextColor={TELEGRAM.textSubtle} autoCapitalize="none" />
          <Text style={styles.fieldLabel}>Описание</Text><TextInput style={styles.input} value={bio} onChangeText={setBio} placeholder="Коротко о человеке" placeholderTextColor={TELEGRAM.textSubtle} />
          <Text style={styles.fieldLabel}>Аватар</Text><View style={styles.emojiPicker}>{CONTACT_EMOJIS.map((item) => <Pressable key={item} onPress={() => setEmoji(item)} style={[styles.emojiButton, item === emoji && styles.emojiButtonActive]}><Text style={styles.emojiText}>{item}</Text></Pressable>)}</View>
          <Pressable onPress={handleCreateContact} disabled={!name.trim()} style={[styles.createButton, !name.trim() && styles.disabledButton]}><Plus size={18} color={name.trim() ? '#FFFFFF' : TELEGRAM.textSubtle} strokeWidth={2.5} /><Text style={[styles.createButtonText, !name.trim() && styles.disabledButtonText]}>Создать контакт</Text></Pressable>
        </View></View>
      </Modal>
    </View>
  );
}

function formatStarsSafe(balance: number): string {
  return balance === Infinity ? '∞' : balance.toLocaleString('ru');
}

function FilterButton({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  return <Pressable onPress={onPress} style={[styles.filterButton, active && styles.filterButtonActive]}><Text style={[styles.filterText, active && styles.filterTextActive]}>{label}</Text></Pressable>;
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: TELEGRAM.background },
  telegramHeader: { height: 62, paddingTop: 8, paddingHorizontal: 12, backgroundColor: TELEGRAM.header, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: TELEGRAM.divider },
  headerIcon: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center' },
  headerTitleWrap: { flex: 1, paddingLeft: 10 },
  headerTitle: { color: TELEGRAM.text, fontSize: 20, fontWeight: '700' },
  headerStatus: { color: TELEGRAM.textMuted, fontSize: 12, marginTop: 1 },
  searchWrap: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: TELEGRAM.surfaceRaised, borderRadius: 10, paddingHorizontal: 10, height: 40 },
  searchInput: { flex: 1, color: TELEGRAM.text, fontSize: 14, paddingVertical: 0 },
  searchClose: { padding: 4 },
  filterBar: { flexDirection: 'row', paddingHorizontal: 12, paddingVertical: 9, gap: 7, backgroundColor: TELEGRAM.surface },
  filterButton: { paddingHorizontal: 13, paddingVertical: 7, borderRadius: 16, backgroundColor: TELEGRAM.surfaceRaised },
  filterButtonActive: { backgroundColor: TELEGRAM.blue },
  filterText: { color: TELEGRAM.textMuted, fontSize: 12, fontWeight: '600' },
  filterTextActive: { color: '#FFFFFF' },
  content: { paddingBottom: 110 },
  profileRow: { flexDirection: 'row', alignItems: 'center', padding: 14, backgroundColor: TELEGRAM.surfaceRaised },
  profileAvatar: { width: 43, height: 43, borderRadius: 22, backgroundColor: TELEGRAM.blueDark, alignItems: 'center', justifyContent: 'center' },
  profileEmoji: { fontSize: 22 },
  profileCopy: { flex: 1, marginLeft: 11 },
  profileName: { color: TELEGRAM.text, fontSize: 15, fontWeight: '700' },
  profileStatus: { color: TELEGRAM.textMuted, fontSize: 12, marginTop: 2 },
  balancePill: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: '#3B3320', borderRadius: 16, paddingHorizontal: 10, paddingVertical: 7 },
  balanceText: { color: TELEGRAM.gold, fontSize: 12, fontWeight: '700' },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 7, paddingHorizontal: 16, marginTop: 20, marginBottom: 8 },
  sectionTitle: { color: TELEGRAM.textMuted, fontSize: 12, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.4 },
  contactCount: { color: TELEGRAM.textSubtle, fontSize: 12 },
  chatList: { backgroundColor: TELEGRAM.surface },
  chatRow: { flexDirection: 'row', alignItems: 'center', minHeight: 76, paddingLeft: 16, paddingRight: 6 },
  chatPressable: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  chatAvatar: { width: 52, height: 52, borderRadius: 26, borderWidth: 2, backgroundColor: TELEGRAM.surfaceRaised, alignItems: 'center', justifyContent: 'center' },
  chatEmoji: { fontSize: 26 },
  onlineDot: { position: 'absolute', width: 13, height: 13, borderRadius: 7, right: -1, bottom: 0, backgroundColor: TELEGRAM.online, borderWidth: 2, borderColor: TELEGRAM.surface },
  chatContent: { flex: 1, marginLeft: 12, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: TELEGRAM.divider },
  chatTopLine: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  chatName: { color: TELEGRAM.text, fontSize: 16, fontWeight: '600' },
  chatTime: { color: TELEGRAM.blue, fontSize: 11, marginRight: 8 },
  chatBottomLine: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  chatPreview: { color: TELEGRAM.textMuted, fontSize: 13, flex: 1 },
  unreadBadge: { minWidth: 21, height: 21, borderRadius: 11, backgroundColor: TELEGRAM.blue, alignItems: 'center', justifyContent: 'center', marginLeft: 8, paddingHorizontal: 6 },
  unreadText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  deleteContact: { padding: 12 },
  emptyChats: { paddingVertical: 36, alignItems: 'center' },
  emptyTitle: { color: TELEGRAM.text, fontSize: 15, fontWeight: '700' },
  emptyText: { color: TELEGRAM.textMuted, fontSize: 13, marginTop: 5 },
  infoBanner: { flexDirection: 'row', alignItems: 'center', margin: 16, padding: 13, borderRadius: 12, backgroundColor: '#1E3549' },
  infoIcon: { width: 34, height: 34, borderRadius: 10, backgroundColor: '#294D68', alignItems: 'center', justifyContent: 'center' },
  infoCopy: { flex: 1, marginLeft: 10 },
  infoTitle: { color: TELEGRAM.text, fontSize: 13, fontWeight: '700' },
  infoText: { color: '#B5D5E8', fontSize: 11, marginTop: 3 },
  fab: { position: 'absolute', right: 18, bottom: 78, width: 54, height: 54, borderRadius: 27, backgroundColor: TELEGRAM.blue, alignItems: 'center', justifyContent: 'center', elevation: 5, shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 8, shadowOffset: { width: 0, height: 3 } },
  modalBackdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.65)' },
  contactModal: { backgroundColor: TELEGRAM.surface, borderTopLeftRadius: 22, borderTopRightRadius: 22, padding: 20, paddingBottom: 32 },
  modalHeader: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 18 },
  modalTitle: { color: TELEGRAM.text, fontSize: 20, fontWeight: '800' },
  modalSubtitle: { color: TELEGRAM.textMuted, fontSize: 13, marginTop: 4 },
  closeButton: { padding: 4 },
  fieldLabel: { color: TELEGRAM.textMuted, fontSize: 12, fontWeight: '700', marginBottom: 6, marginTop: 10, textTransform: 'uppercase' },
  input: { height: 45, borderRadius: 9, backgroundColor: TELEGRAM.surfaceRaised, color: TELEGRAM.text, paddingHorizontal: 13, fontSize: 14 },
  emojiPicker: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  emojiButton: { width: 38, height: 38, borderRadius: 9, alignItems: 'center', justifyContent: 'center', backgroundColor: TELEGRAM.surfaceRaised, borderWidth: 2, borderColor: 'transparent' },
  emojiButtonActive: { borderColor: TELEGRAM.blue },
  emojiText: { fontSize: 20 },
  createButton: { height: 47, borderRadius: 10, backgroundColor: TELEGRAM.blue, flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'center', marginTop: 20 },
  createButtonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  disabledButton: { backgroundColor: TELEGRAM.surfaceRaised },
  disabledButtonText: { color: TELEGRAM.textSubtle },
});
