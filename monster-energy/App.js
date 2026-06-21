import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Dimensions,
  TextInput,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';

const { width } = Dimensions.get('window');
const numColumns = 2;

const FAMILIES = [
  'Toutes', 'Original', 'Ultra', 'Juiced', 'Java', 'Reserve',
  'Rehab', 'Nitro', 'Dragon Tea', 'Hydro', 'Superfuel', 'Maxx', 'Spéciales',
];

const allMonsters = [
  { id: '1', name: 'Monster Original', emoji: '💚', color: '#2ecc71', taste: 'Goût sucré et acidulé, notes d\'agrumes et de vanille.', family: 'Original' },
  { id: '2', name: 'Monster Lo-Carb', emoji: '💙', color: '#3498db', taste: 'Moins de sucres, agrumes légers et vanille.', family: 'Original' },
  { id: '3', name: 'Monster Zero Sugar', emoji: '🖤', color: '#2c3e50', taste: 'Original sans sucres, 0 calorie.', family: 'Original' },
  { id: '4', name: 'Monster Assault', emoji: '🔴', color: '#c0392b', taste: 'Cola foncé avec cerise noire et épices.', family: 'Original' },
  { id: '5', name: 'Monster Import', emoji: '💙', color: '#2980b9', taste: 'Version européenne, agrumes subtils.', family: 'Original' },
  { id: '6', name: 'Monster Mule', emoji: '🫚', color: '#e67e22', taste: 'Gingembre épicé et citron vert.', family: 'Original' },
  { id: '7', name: 'Monster Cuba Libre', emoji: '🇨🇺', color: '#e74c3c', taste: 'Cola et citron vert.', family: 'Original' },
  { id: '8', name: 'Ultra White', emoji: '🤍', color: '#ecf0f1', taste: 'Agrume léger, citron vert et pamplemousse.', family: 'Ultra' },
  { id: '9', name: 'Ultra Red', emoji: '❤️', color: '#e74c3c', taste: 'Fruits rouges intenses.', family: 'Ultra' },
  { id: '10', name: 'Ultra Blue', emoji: '💙', color: '#3498db', taste: 'Agrumes bleutés et baies sauvages.', family: 'Ultra' },
  { id: '11', name: 'Ultra Violet', emoji: '💜', color: '#9b59b6', taste: 'Raisin sucré, notes de violette.', family: 'Ultra' },
  { id: '12', name: 'Ultra Sunrise', emoji: '🧡', color: '#f39c12', taste: 'Orange douce et mandarine.', family: 'Ultra' },
  { id: '13', name: 'Ultra Black', emoji: '🖤', color: '#1a1a1a', taste: 'Cerise noire intense.', family: 'Ultra' },
  { id: '14', name: 'Ultra Paradise', emoji: '💚', color: '#27ae60', taste: 'Pomme verte et kiwi.', family: 'Ultra' },
  { id: '15', name: 'Ultra Watermelon', emoji: '🍉', color: '#e74c3c', taste: 'Pastèque rafraîchissante.', family: 'Ultra' },
  { id: '16', name: 'Ultra Fiesta Mango', emoji: '🥭', color: '#f1c40f', taste: 'Mangue tropicale juteuse.', family: 'Ultra' },
  { id: '17', name: 'Ultra Gold', emoji: '💛', color: '#f1c40f', taste: 'Ananas bien mûr.', family: 'Ultra' },
  { id: '18', name: 'Ultra Rosa', emoji: '🩷', color: '#fd79a8', taste: 'Fleurs de cerisier et framboise.', family: 'Ultra' },
  { id: '19', name: 'Ultra Strawberry Dreams', emoji: '🍓', color: '#ff6b81', taste: 'Fraise sucrée et crémeuse.', family: 'Ultra' },
  { id: '20', name: 'Ultra Peachy Keen', emoji: '🍑', color: '#fab1a0', taste: 'Pêche blanche juteuse.', family: 'Ultra' },
  { id: '21', name: 'Ultra Ruby Red', emoji: '❤️', color: '#d63031', taste: 'Pamplemousse rouge vif.', family: 'Ultra' },
  { id: '22', name: 'Ultra Blue Hawaiian', emoji: '🌺', color: '#0077b6', taste: 'Tropical bleu, noix de coco.', family: 'Ultra' },
  { id: '23', name: 'Lewis Hamilton Zero', emoji: '🏎️', color: '#6c5ce7', taste: 'Pêche-abricot vanillé LH44.', family: 'Ultra' },
  { id: '24', name: 'Mango Loco', emoji: '🥭', color: '#ff9f43', taste: 'Mangue juteuse, pointe de piment.', family: 'Juiced' },
  { id: '25', name: 'Pipeline Punch', emoji: '🌺', color: '#e84393', taste: 'Fruit de la passion, orange, goyave.', family: 'Juiced' },
  { id: '26', name: 'Pacific Punch', emoji: '🏝️', color: '#0984e3', taste: 'Cerise, ananas, orange, framboise.', family: 'Juiced' },
  { id: '27', name: 'Monster Ripper', emoji: '🍍', color: '#fdcb6e', taste: 'Fruits tropicaux, base pomme.', family: 'Juiced' },
  { id: '28', name: 'Papillon', emoji: '🦋', color: '#a29bfe', taste: 'Pêche, passion, mangue.', family: 'Juiced' },
  { id: '29', name: 'Khaotic', emoji: '🍊', color: '#f39c12', taste: 'Orange tropicale, mangue, ananas.', family: 'Juiced' },
  { id: '30', name: 'Aussie Lemonade', emoji: '🍋', color: '#ffeaa7', taste: 'Citron jaune frais et acidulé.', family: 'Juiced' },
  { id: '31', name: 'Bad Apple', emoji: '🍎', color: '#e74c3c', taste: 'Pomme rouge croquante.', family: 'Juiced' },
  { id: '32', name: 'Rio Punch', emoji: '🇧🇷', color: '#00b894', taste: 'Acérola, goyave, fruits tropicaux.', family: 'Juiced' },
  { id: '33', name: 'Java Mean Bean', emoji: '☕', color: '#6b4226', taste: 'Café intense et vanille crémeuse.', family: 'Java' },
  { id: '34', name: 'Java Irish Blend', emoji: '☘️', color: '#2d6a4f', taste: 'Café Irish cream.', family: 'Java' },
  { id: '35', name: 'Java Salted Caramel', emoji: '🍯', color: '#d4a574', taste: 'Café caramel salé.', family: 'Java' },
  { id: '36', name: 'Java Mocha', emoji: '🍫', color: '#5d3a1a', taste: 'Café chocolat noir.', family: 'Java' },
  { id: '37', name: 'Java Vanilla Light', emoji: '🌿', color: '#c8d6a0', taste: 'Café vanille allégé.', family: 'Java' },
  { id: '38', name: 'Java Kona Blend', emoji: '🌺', color: '#ff7675', taste: 'Cafés Hawaï, notes noisette.', family: 'Java' },
  { id: '39', name: 'Java Swiss Chocolate', emoji: '🇨🇭', color: '#8b4513', taste: 'Café chocolat suisse.', family: 'Java' },
  { id: '40', name: 'Java Triple Shot', emoji: '💪', color: '#2c1810', taste: 'Triple dose caféine, corsé.', family: 'Java' },
  { id: '41', name: 'Reserve White Pineapple', emoji: '🍍', color: '#fff9c4', taste: 'Ananas blanc délicat.', family: 'Reserve' },
  { id: '42', name: 'Reserve Watermelon', emoji: '🍉', color: '#ff6b6b', taste: 'Pastèque premium.', family: 'Reserve' },
  { id: '43', name: 'Reserve Orange Dreamsicle', emoji: '🍦', color: '#ffa502', taste: 'Orange et crème vanillée.', family: 'Reserve' },
  { id: '44', name: 'Reserve Kiwi Strawberry', emoji: '🥝', color: '#badc58', taste: 'Kiwi acidulé et fraise.', family: 'Reserve' },
  { id: '45', name: 'Rehab Lemonade Tea', emoji: '🍋', color: '#f9ca24', taste: 'Thé noir et limonade.', family: 'Rehab' },
  { id: '46', name: 'Rehab Peach Tea', emoji: '🍑', color: '#f0932b', taste: 'Thé noir à la pêche.', family: 'Rehab' },
  { id: '47', name: 'Rehab Raspberry Tea', emoji: '🍇', color: '#c44569', taste: 'Thé noir framboise.', family: 'Rehab' },
  { id: '48', name: 'Rehab Orangeade', emoji: '🍊', color: '#ff9f43', taste: 'Orange pressée et thé.', family: 'Rehab' },
  { id: '49', name: 'Rehab Strawberry Lemonade', emoji: '🍓', color: '#ff7979', taste: 'Fraise et citron glacé.', family: 'Rehab' },
  { id: '50', name: 'Rehab Green Tea', emoji: '🍵', color: '#78e08f', taste: 'Thé vert nature.', family: 'Rehab' },
  { id: '51', name: 'Rehab Protean', emoji: '🥤', color: '#e55039', taste: 'Thé protéiné fruits rouges.', family: 'Rehab' },
  { id: '52', name: 'Nitro Super Dry', emoji: '💨', color: '#7ed6df', taste: 'Agrumes vifs, texture nitro.', family: 'Nitro' },
  { id: '53', name: 'Nitro Cosmic Peach', emoji: '🚀', color: '#ffbe76', taste: 'Pêche veloutée nitro.', family: 'Nitro' },
  { id: '54', name: 'Nitro Green', emoji: '💚', color: '#6ab04c', taste: 'Agrumes verts nitro.', family: 'Nitro' },
  { id: '55', name: 'Dragon Green Tea', emoji: '🐉', color: '#b8e994', taste: 'Thé vert doux et floral.', family: 'Dragon Tea' },
  { id: '56', name: 'Dragon White Tea', emoji: '🤍', color: '#f5f6fa', taste: 'Thé blanc, notes de pêche.', family: 'Dragon Tea' },
  { id: '57', name: 'Dragon Yerba Mate', emoji: '🌿', color: '#78e08f', taste: 'Yerba maté herbacée.', family: 'Dragon Tea' },
  { id: '58', name: 'Hydro Blue Ice', emoji: '💧', color: '#74b9ff', taste: 'Eau baies bleues hydratante.', family: 'Hydro' },
  { id: '59', name: 'Hydro Tropical Thunder', emoji: '⚡', color: '#fdcb6e', taste: 'Eau tropicale fruits exotiques.', family: 'Hydro' },
  { id: '60', name: 'Hydro Red Dawg', emoji: '🔥', color: '#e74c3c', taste: 'Eau fruitée fruits rouges.', family: 'Hydro' },
  { id: '61', name: 'Hydro Purple Passion', emoji: '💜', color: '#9b59b6', taste: 'Eau baies violettes.', family: 'Hydro' },
  { id: '62', name: 'Superfuel Mean Green', emoji: '⛽', color: '#44bd32', taste: 'Pomme verte acide, citron.', family: 'Superfuel' },
  { id: '63', name: 'Superfuel Watermelon', emoji: '💪', color: '#ff5e57', taste: 'Pastèque intense sport.', family: 'Superfuel' },
  { id: '64', name: 'Superfuel Orange Dream', emoji: '🔥', color: '#ff9f43', taste: 'Orange et crème sucrée.', family: 'Superfuel' },
  { id: '65', name: 'MAXX Eclipse', emoji: '🌑', color: '#2f3640', taste: 'Raisin noir et myrtille.', family: 'Maxx' },
  { id: '66', name: 'MAXX Rad Red', emoji: '💥', color: '#ee5a24', taste: 'Fruits rouges explosifs.', family: 'Maxx' },
  { id: '67', name: 'MAXX Solaris', emoji: '☀️', color: '#ffd32a', taste: 'Agrumes solaires.', family: 'Maxx' },
  { id: '68', name: 'MAXX Mango Matic', emoji: '🥭', color: '#ff9f43', taste: 'Mangue automatique.', family: 'Maxx' },
  { id: '69', name: 'VR46 The Doctor', emoji: '🏍️', color: '#ffde00', taste: 'Agrumes italiens, Valentino Rossi.', family: 'Spéciales' },
  { id: '70', name: 'Mixxd Punch', emoji: '🍒', color: '#e84393', taste: 'Cerise, framboise, fruits rouges.', family: 'Spéciales' },
  { id: '71', name: 'Baller\'s Blend', emoji: '🥊', color: '#d63031', taste: 'Punch fruits tropicaux.', family: 'Spéciales' },
  { id: '72', name: 'Monster Gronk', emoji: '🏈', color: '#0984e3', taste: 'Punch fruits rouges, NFL.', family: 'Spéciales' },
];

function SplashScreen({ onEnter }) {
  React.useEffect(() => {
    const timer = setTimeout(() => { onEnter(); }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <TouchableOpacity style={styles.splashContainer} onPress={onEnter} activeOpacity={1}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      <Image source={{ uri: 'https://i.postimg.cc/Vkg4TXT1/download-(1).gif' }} style={styles.splashGif} resizeMode="cover" />
    </TouchableOpacity>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedFamily, setSelectedFamily] = useState('Toutes');
  const [selectedMonster, setSelectedMonster] = useState(null);
  const [ratings, setRatings] = useState({});
  const [tasted, setTasted] = useState({});
  const [showOnlyTasted, setShowOnlyTasted] = useState(false);
  const [showOnlyNotTasted, setShowOnlyNotTasted] = useState(false);
  const [sortBy, setSortBy] = useState('name-asc');
  const [customPhotos, setCustomPhotos] = useState({});

  const monsters = useMemo(() => {
    let filtered = [...allMonsters];
    if (search.trim()) {
      const s = search.toLowerCase();
      filtered = filtered.filter(m => m.name.toLowerCase().includes(s) || m.taste.toLowerCase().includes(s));
    }
    if (selectedFamily !== 'Toutes') filtered = filtered.filter(m => m.family === selectedFamily);
    if (showOnlyTasted) filtered = filtered.filter(m => tasted[m.id]);
    if (showOnlyNotTasted) filtered = filtered.filter(m => !tasted[m.id]);
    switch (sortBy) {
      case 'name-asc': filtered.sort((a, b) => a.name.localeCompare(b.name)); break;
      case 'name-desc': filtered.sort((a, b) => b.name.localeCompare(a.name)); break;
      case 'rating-desc': filtered.sort((a, b) => (ratings[b.id] || 0) - (ratings[a.id] || 0)); break;
      case 'rating-asc': filtered.sort((a, b) => (ratings[a.id] || 0) - (ratings[b.id] || 0)); break;
      case 'family': filtered.sort((a, b) => a.family.localeCompare(b.family) || a.name.localeCompare(b.name)); break;
    }
    return filtered;
  }, [search, selectedFamily, showOnlyTasted, showOnlyNotTasted, sortBy, ratings, tasted]);

  const takePhoto = async (monsterId) => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') { Alert.alert('Permission refusée'); return; }
    let result = await ImagePicker.launchCameraAsync({ allowsEditing: true, aspect: [1, 1], quality: 0.8 });
    if (!result.canceled) {
      setCustomPhotos(prev => ({ ...prev, [monsterId]: result.assets[0].uri }));
      Alert.alert('📸 Photo ajoutée !');
    }
  };

  const pickFromGallery = async (monsterId) => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') { Alert.alert('Permission refusée'); return; }
    let result = await ImagePicker.launchImageLibraryAsync({ allowsEditing: true, aspect: [1, 1], quality: 0.8 });
    if (!result.canceled) {
      setCustomPhotos(prev => ({ ...prev, [monsterId]: result.assets[0].uri }));
      Alert.alert('🖼️ Photo ajoutée !');
    }
  };

  const renderStars = (monsterId, size = 28) => {
    const r = ratings[monsterId] || 0;
    return (
      <View style={styles.starsRow}>
        {[1,2,3,4,5].map(s => (
          <TouchableOpacity key={s} onPress={() => setRatings(prev => ({...prev, [monsterId]: s}))}>
            <Ionicons name={s <= r ? 'star' : 'star-outline'} size={size} color={s <= r ? '#FFD700' : '#666'} />
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  const renderMonsterImage = (item, size = 'card') => {
    if (customPhotos[item.id]) {
      return <Image source={{ uri: customPhotos[item.id] }} style={size === 'card' ? styles.cardPhoto : styles.modalPhoto} resizeMode="cover" />;
    }
    const cs = size === 'card' ? styles.emojiCircleSmall : styles.emojiCircleLarge;
    const es = size === 'card' ? styles.emojiSmall : styles.emojiLarge;
    return (
      <View style={[cs, { backgroundColor: item.color + '30' }]}>
        <Text style={es}>{item.emoji}</Text>
      </View>
    );
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity style={[styles.card, { borderColor: item.color }]} onPress={() => setSelectedMonster(item)}>
      {renderMonsterImage(item, 'card')}
      <Text style={styles.cardName} numberOfLines={2}>{item.name}</Text>
      <Text style={[styles.cardFamily, { color: item.color }]}>{item.family}</Text>
      {tasted[item.id] && <Ionicons name="checkmark-circle" size={18} color="#76ff03" style={{ marginTop: 3 }} />}
      <View style={{ marginTop: 3 }}>{renderStars(item.id, 12)}</View>
    </TouchableOpacity>
  );

  if (showSplash) {
    return <SplashScreen onEnter={() => setShowSplash(false)} />;
  }

  return (
    <View style={styles.container}>
      <Image source={{ uri: 'https://i.postimg.cc/xTCdMQ2p/Design-sans-titre.png' }} style={styles.backgroundImage} resizeMode="cover" />
      
      <SafeAreaView style={styles.overlay}>
        <StatusBar barStyle="light-content" backgroundColor="#0b0e1a" />
        
        <View style={styles.fixedHeader}>
          <Text style={styles.title}>⚡ Monster Energy List ⚡</Text>
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={18} color="#aaa" style={{ marginRight: 6 }} />
            <TextInput style={styles.searchInput} placeholder="Recherche une saveur..." placeholderTextColor="#777" value={search} onChangeText={setSearch} />
            {search !== '' && (
              <TouchableOpacity onPress={() => setSearch('')}>
                <Ionicons name="close-circle" size={20} color="#aaa" />
              </TouchableOpacity>
            )}
          </View>
        </View>

        <FlatList 
          data={monsters} 
          renderItem={renderItem} 
          keyExtractor={item => item.id} 
          numColumns={numColumns} 
          columnWrapperStyle={styles.row} 
          contentContainerStyle={{ paddingBottom: 30 }}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={styles.scrollHeader}>
              <Text style={styles.subtitle}>72 saveurs • Note et ajoute tes photos</Text>
              <View style={styles.familyGrid}>
                {FAMILIES.map(fam => (
                  <TouchableOpacity key={fam} style={[styles.familyChip, selectedFamily === fam && styles.familyChipActive]} onPress={() => setSelectedFamily(fam)}>
                    <Text style={[styles.familyChipText, selectedFamily === fam && styles.familyChipTextActive]}>{fam}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <View style={styles.filtersRow}>
                <TouchableOpacity style={[styles.filterBtn, showOnlyTasted && styles.filterBtnActive]} onPress={() => { setShowOnlyTasted(!showOnlyTasted); setShowOnlyNotTasted(false); }}>
                  <Ionicons name="checkmark-circle" size={14} color={showOnlyTasted ? '#fff' : '#76ff03'} />
                  <Text style={[styles.filterBtnText, showOnlyTasted && styles.filterBtnTextActive]}>Goûté</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.filterBtn, showOnlyNotTasted && styles.filterBtnNotActive]} onPress={() => { setShowOnlyNotTasted(!showOnlyNotTasted); setShowOnlyTasted(false); }}>
                  <Ionicons name="close-circle" size={14} color={showOnlyNotTasted ? '#fff' : '#ff5252'} />
                  <Text style={[styles.filterBtnText, showOnlyNotTasted && styles.filterBtnTextActive]}>Jamais goûté</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.sortRow}>
                <Text style={styles.sortLabel}>Trier :</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {[{key:'name-asc',label:'A-Z'},{key:'name-desc',label:'Z-A'},{key:'rating-desc',label:'★↓'},{key:'rating-asc',label:'★↑'},{key:'family',label:'Famille'}].map(opt => (
                    <TouchableOpacity key={opt.key} style={[styles.sortChip, sortBy === opt.key && styles.sortChipActive]} onPress={() => setSortBy(opt.key)}>
                      <Text style={[styles.sortChipText, sortBy === opt.key && styles.sortChipTextActive]}>{opt.label}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
              <Text style={styles.countText}>{monsters.length} saveur(s) trouvée(s)</Text>
            </View>
          }
        />
      </SafeAreaView>

      {selectedMonster && (
        <Modal transparent={true} visible={true} animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={[styles.modalContent, { borderColor: selectedMonster.color }]}>
              <TouchableOpacity style={styles.closeButton} onPress={() => setSelectedMonster(null)}>
                <Ionicons name="close-circle" size={34} color="#fff" />
              </TouchableOpacity>
              {renderMonsterImage(selectedMonster, 'modal')}
              <Text style={[styles.modalFamily, { color: selectedMonster.color }]}>{selectedMonster.family}</Text>
              <Text style={styles.modalTitle}>{selectedMonster.name}</Text>
              <Text style={styles.modalTaste}>{selectedMonster.taste}</Text>
              <View style={styles.photoButtonsRow}>
                <TouchableOpacity style={styles.photoBtn} onPress={() => takePhoto(selectedMonster.id)}>
                  <Ionicons name="camera" size={20} color="#fff" /><Text style={styles.photoBtnText}>Prendre photo</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.photoBtn} onPress={() => pickFromGallery(selectedMonster.id)}>
                  <Ionicons name="images" size={20} color="#fff" /><Text style={styles.photoBtnText}>Galerie</Text>
                </TouchableOpacity>
              </View>
              {customPhotos[selectedMonster.id] && (
                <TouchableOpacity style={styles.deletePhotoBtn} onPress={() => { const np = {...customPhotos}; delete np[selectedMonster.id]; setCustomPhotos(np); }}>
                  <Ionicons name="trash" size={16} color="#ff5252" /><Text style={styles.deletePhotoText}>Supprimer photo</Text>
                </TouchableOpacity>
              )}
              <View style={{ marginVertical: 12 }}><Text style={styles.modalSectionTitle}>Ma note</Text>{renderStars(selectedMonster.id, 34)}</View>
              <View style={{ marginBottom: 10 }}>
                <Text style={styles.modalSectionTitle}>Statut</Text>
                <View style={{ flexDirection: 'row', gap: 12, marginTop: 6 }}>
                  <TouchableOpacity style={[styles.tastedBtn, tasted[selectedMonster.id] && styles.tastedBtnActive]} onPress={() => setTasted(prev => ({...prev, [selectedMonster.id]: true}))}>
                    <Ionicons name="checkmark-circle" size={18} color={tasted[selectedMonster.id] ? '#fff' : '#76ff03'} />
                    <Text style={[styles.tastedBtnText, tasted[selectedMonster.id] && styles.tastedBtnTextActive]}>Déjà goûté</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={[styles.tastedBtn, tasted[selectedMonster.id] === false && styles.tastedBtnNotActive]} onPress={() => setTasted(prev => ({...prev, [selectedMonster.id]: false}))}>
                    <Ionicons name="close-circle" size={18} color={tasted[selectedMonster.id] === false ? '#fff' : '#ff5252'} />
                    <Text style={[styles.tastedBtnText, tasted[selectedMonster.id] === false && styles.tastedBtnTextActive]}>Jamais goûté</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  splashContainer: { flex: 1, backgroundColor: '#000' },
  splashGif: { width: '100%', height: '100%', position: 'absolute' },
  container: { flex: 1 },
  backgroundImage: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, width: '100%', height: '100%' },
  overlay: { flex: 1, backgroundColor: 'rgba(11, 14, 26, 0.75)' },
  fixedHeader: { paddingTop: 50, paddingHorizontal: 8, paddingBottom: 6 },
  title: { color: '#76ff03', fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 8 },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(28, 31, 46, 0.8)', borderRadius: 20, paddingHorizontal: 12, height: 40, borderWidth: 1, borderColor: '#333' },
  searchInput: { flex: 1, color: '#fff', fontSize: 14, height: '100%' },
  scrollHeader: { paddingHorizontal: 8 },
  subtitle: { color: '#aaa', textAlign: 'center', marginTop: 8, marginBottom: 8, fontSize: 11 },
  familyGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 6, marginBottom: 10, paddingHorizontal: 4 },
  familyChip: { backgroundColor: 'rgba(28, 31, 46, 0.8)', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 16, borderWidth: 1, borderColor: '#333' },
  familyChipActive: { backgroundColor: '#76ff03', borderColor: '#76ff03' },
  familyChipText: { color: '#aaa', fontSize: 11, fontWeight: '500' },
  familyChipTextActive: { color: '#0b0e1a', fontWeight: 'bold' },
  filtersRow: { flexDirection: 'row', gap: 8, marginBottom: 8, justifyContent: 'center' },
  filterBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(28, 31, 46, 0.8)', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 16, borderWidth: 1, borderColor: '#333' },
  filterBtnActive: { backgroundColor: '#2e7d32', borderColor: '#76ff03' },
  filterBtnNotActive: { backgroundColor: '#7d2e2e', borderColor: '#ff5252' },
  filterBtnText: { color: '#aaa', fontSize: 11, marginLeft: 4 },
  filterBtnTextActive: { color: '#fff', fontWeight: 'bold' },
  sortRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  sortLabel: { color: '#aaa', fontSize: 11, marginRight: 4 },
  sortChip: { backgroundColor: 'rgba(28, 31, 46, 0.8)', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 12, marginRight: 4, borderWidth: 1, borderColor: '#333' },
  sortChipActive: { backgroundColor: '#76ff03', borderColor: '#76ff03' },
  sortChipText: { color: '#aaa', fontSize: 10 },
  sortChipTextActive: { color: '#0b0e1a', fontWeight: 'bold' },
  countText: { color: '#666', fontSize: 10, textAlign: 'center', marginBottom: 6 },
  row: { justifyContent: 'space-around', marginBottom: 12 },
  card: { backgroundColor: 'rgba(28, 31, 46, 0.85)', borderRadius: 14, padding: 8, width: width / 2 - 16, alignItems: 'center', borderWidth: 2 },
  emojiCircleSmall: { width: 80, height: 80, borderRadius: 40, justifyContent: 'center', alignItems: 'center', marginBottom: 6 },
  emojiSmall: { fontSize: 40 },
  cardPhoto: { width: 80, height: 80, borderRadius: 40, marginBottom: 6 },
  cardName: { color: '#eee', fontSize: 11, fontWeight: '600', textAlign: 'center', lineHeight: 14 },
  cardFamily: { fontSize: 9, marginTop: 2, fontWeight: 'bold' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.85)', justifyContent: 'center', alignItems: 'center', padding: 20 },
  modalContent: { backgroundColor: '#1c1f2e', borderRadius: 20, padding: 20, width: '90%', alignItems: 'center', borderWidth: 2 },
  closeButton: { alignSelf: 'flex-end', marginBottom: 6 },
  emojiCircleLarge: { width: 120, height: 120, borderRadius: 60, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  emojiLarge: { fontSize: 65 },
  modalPhoto: { width: 120, height: 120, borderRadius: 60, marginBottom: 8 },
  modalFamily: { fontSize: 13, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 3 },
  modalTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold', marginBottom: 6, textAlign: 'center' },
  modalTaste: { color: '#ddd', fontSize: 15, textAlign: 'center', lineHeight: 20, marginBottom: 4 },
  photoButtonsRow: { flexDirection: 'row', gap: 10, marginTop: 10 },
  photoBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#2a2d3a', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, gap: 6 },
  photoBtnText: { color: '#fff', fontSize: 13 },
  deletePhotoBtn: { flexDirection: 'row', alignItems: 'center', marginTop: 8, gap: 4 },
  deletePhotoText: { color: '#ff5252', fontSize: 12 },
  modalSectionTitle: { color: '#aaa', fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 3, textAlign: 'center' },
  starsRow: { flexDirection: 'row', gap: 3, justifyContent: 'center' },
  tastedBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#2a2d3a', paddingHorizontal: 12, paddingVertical: 7, borderRadius: 16, gap: 5 },
  tastedBtnActive: { backgroundColor: '#2e7d32' },
  tastedBtnNotActive: { backgroundColor: '#7d2e2e' },
  tastedBtnText: { color: '#aaa', fontSize: 12 },
  tastedBtnTextActive: { color: '#fff', fontWeight: 'bold' },
});