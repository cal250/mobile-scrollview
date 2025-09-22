import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Image, 
  ScrollView, 
  TouchableOpacity, 
  Dimensions, 
  Platform,
  SafeAreaView
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { width } = Dimensions.get('window');
const isWeb = Platform.OS === 'web';

const luxuryCars = [
  {
    id: 1,
    name: 'Rolls-Royce Phantom',
    price: '$450,000',
    year: '2023',
    horsepower: '563 HP',
    image: 'https://www.rolls-roycemotorcars.com/content/dam/rollsroyce-website/phantom/phantom-series-ii/overview/phantom-sii-og.jpg',
  },
  {
    id: 2,
    name: 'Bentley Continental GT',
    price: '$220,000',
    year: '2023',
    horsepower: '542 HP',
    image: 'https://www.bentleymotors.com/content/dam/bentley/Master/World%20of%20Bentley/Models/Continental%20GT/Models/Continental%20GT%20Mulliner/1.0%20-%20Overview/GT-21-Exterior-1.jpg',
  },
  {
    id: 3,
    name: 'Mercedes-Maybach S-Class',
    price: '$200,000',
    year: '2023',
    horsepower: '496 HP',
    image: 'https://www.mbusa.com/content/dam/mb-nafta/us/myco/my23/maybach/s-class/overview/2023-MAYBACH-S-CLASS-OVERVIEW-HERO-DR.jpg',
  },
  {
    id: 4,
    name: 'Porsche 911 Turbo S',
    price: '$205,000',
    year: '2023',
    horsepower: '640 HP',
    image: 'https://files.porsche.com/filestore/image/multimedia/none/992-911-tus-modelimage-sideshot/model/765dfc51-51bc-11eb-80d1-005056bbdc38/porsche-model.png',
  },
  {
    id: 5,
    name: 'Aston Martin DBS Superleggera',
    price: '$316,000',
    year: '2023',
    horsepower: '715 HP',
    image: 'https://www.astonmartin.com/-/media/astonmartin/model/dbs-superleggera/dbs-superleggera-hero-01.jpg',
  },
];

const CarCard = ({ car }) => {
  const handlePress = () => {
    // Handle card press
    console.log(`Selected: ${car.name}`);
  };

  return (
    <TouchableOpacity 
      style={styles.card} 
      onPress={handlePress}
      activeOpacity={0.9}
    >
      <Image 
        source={{ uri: car.image }} 
        style={styles.image} 
        resizeMode="cover" 
        accessibilityLabel={car.name}
      />
      <View style={styles.detailsContainer}>
        <View style={styles.headerContainer}>
          <Text style={styles.carName} numberOfLines={1} ellipsizeMode="tail">
            {car.name}
          </Text>
          <Text style={styles.carPrice}>{car.price}</Text>
        </View>
        <View style={styles.specsContainer}>
          <View style={styles.specItem}>
            <Icon name="calendar-today" size={16} color="#666" />
            <Text style={styles.specText}>{car.year}</Text>
          </View>
          <View style={styles.specItem}>
            <Icon name="speed" size={16} color="#666" />
            <Text style={styles.specText}>{car.horsepower}</Text>
          </View>
        </View>
        <TouchableOpacity 
          style={styles.button}
          onPress={(e) => {
            e.stopPropagation();
            handlePress();
          }}
        >
          <Text style={styles.buttonText}>View Details</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const CarListScreen = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Luxury Collection</Text>
          <Text style={styles.subtitle}>Discover the finest automobiles</Text>
        </View>
        
        <View style={styles.carList}>
          {luxuryCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </View>
        
        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2023 Luxury Cars App</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Responsive styles
const cardWidth = isWeb ? Math.min(400, width * 0.9) : '100%';
const cardMargin = isWeb ? 10 : 0;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: isWeb ? 20 : 16,
    paddingBottom: 32,
    alignItems: 'center',
  },
  header: {
    width: '100%',
    maxWidth: 800,
    marginBottom: 24,
    alignSelf: 'center',
  },
  title: {
    fontSize: isWeb ? 36 : 28,
    fontWeight: 'bold',
    color: '#333',
    marginTop: isWeb ? 16 : 8,
    marginBottom: 4,
    textAlign: isWeb ? 'center' : 'left',
  },
  subtitle: {
    fontSize: isWeb ? 18 : 16,
    color: '#666',
    marginBottom: isWeb ? 32 : 24,
    textAlign: isWeb ? 'center' : 'left',
  },
  carList: {
    width: '100%',
    maxWidth: 1200,
    flexDirection: isWeb ? 'row' : 'column',
    flexWrap: isWeb ? 'wrap' : 'nowrap',
    justifyContent: isWeb ? 'center' : 'flex-start',
    alignItems: 'flex-start',
  },
  card: {
    width: isWeb ? cardWidth : '100%',
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 20,
    marginHorizontal: isWeb ? cardMargin : 0,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    ...(isWeb && {
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      ':hover': {
        transform: 'translateY(-5px)',
        boxShadow: '0 8px 16px rgba(0,0,0,0.15)',
      },
    }),
  },
  image: {
    width: '100%',
    height: isWeb ? 240 : 200,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  detailsContainer: {
    padding: 16,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    alignItems: 'center',
  },
  carName: {
    fontSize: isWeb ? 20 : 18,
    fontWeight: '600',
    color: '#222',
    flex: 1,
    marginRight: 10,
  },
  carPrice: {
    fontSize: isWeb ? 20 : 18,
    fontWeight: 'bold',
    color: '#1a73e8',
  },
  specsContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  specItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 24,
  },
  specText: {
    marginLeft: 6,
    color: '#666',
    fontSize: isWeb ? 15 : 14,
  },
  button: {
    backgroundColor: '#1a73e8',
    paddingVertical: isWeb ? 14 : 12,
    borderRadius: 8,
    alignItems: 'center',
    ...(isWeb && {
      transition: 'background-color 0.2s ease',
      ':hover': {
        backgroundColor: '#1557b0',
      },
    }),
  },
  buttonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: isWeb ? 16 : 15,
  },
  footer: {
    marginTop: 40,
    padding: 20,
    alignItems: 'center',
    width: '100%',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  footerText: {
    color: '#999',
    fontSize: isWeb ? 14 : 12,
  },
});

export default CarListScreen;
