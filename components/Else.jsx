import React from 'react';
import { View, Image, StyleSheet, Text, ScrollView, TouchableOpacity } from 'react-native';


const popularProducts = [
  {
    id: 1,
    name: 'Game Controller',
    image: 'https://cdn.mos.cms.futurecdn.net/MMwRCjVEaoJPP4dBBugWFY.jpg'
  },
  {
    id: 2,
    name: 'Gamepad Pro',
    image: 'https://www.shutterstock.com/image-vector/power-play-dynamic-gaming-controller-260nw-2321548437.jpg'
  },
  {
    id: 3,
    name: ' Gaming Set',
    image: 'https://media.wired.com/photos/62feb60bcea7c0581e825cb0/3:2/w_2560%2Cc_limit/Fate-of-Game-Preservation-Games-GettyImages-1170073827.jpg'
  },
  {
    id: 4,
    name: 'ROG Gaming',
    image: 'https://tse2.mm.bing.net/th/id/OIP.8_PD_YV7I4ftZueFsyb4MAHaFG?pid=Api&P=0&h=180'
  },
  {
    id: 5,
    name: 'Ps5',
    image: 'https://media.istockphoto.com/id/1324673294/photo/video-gaming-console-man-playing-rpg-strategy-game.jpg?s=612x612&w=0&k=20&c=hTsYdDLbNKnE5gxeY8Yc4-5drqzsK2DiYzu1vdkMAOI='
  },
  {
    id: 6,
    name: 'Zenbook Pro',
    image: 'https://tse3.mm.bing.net/th/id/OIP.s8Wx9iJ4_513w_bYhqQMSwHaFE?pid=Api&P=0&h=180'
  }
];


const featuredProducts = [
  {
    id: 1,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXn8BNx6JAauM_mcWo9Ykmg9YRdglXdnXK-g&s'
  },
  {
    id: 2,
    image: 'https://us.v-cdn.net/6036147/uploads/AAUNPYE8B73H/game-7.jpg'
  },
  {
    id: 3,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXn8BNx6JAauM_mcWo9Ykmg9YRdglXdnXK-g&s'
  },
  {
    id: 4,
    image: 'https://cdn2.unrealengine.com/egs-battlefield-6-redsec-carousel-mobile-1200x1600-d0b0994bdf3b.jpg?resize=1&w=640&h=854&quality=medium'
  }
];


const ProductCircle = ({ name, image, onPress }) => (
  <TouchableOpacity style={styles.circleContainer} onPress={onPress}>
    <View style={styles.circle}>
      <Image 
        style={styles.circleImage}
        source={{ uri: image }}
        resizeMode="cover"
      />
    </View>
    <Text style={styles.brandText}>{name}</Text>
  </TouchableOpacity>
);


const GridItem = ({ image, onPress }) => (
  <TouchableOpacity style={styles.box} onPress={onPress}>
    <Image
      source={{ uri: image }}
      style={styles.image}
    />
  </TouchableOpacity>
);

const Other = () => {
  const handleProductPress = (productName) => {
    console.log(`Selected product: ${productName}`);
   
  };

  return (
    <View>
      <View style={styles.contain}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {popularProducts.map((product) => (
            <ProductCircle
              key={product.id}
              name={product.name}
              image={product.image}
              onPress={() => handleProductPress(product.name)}
            />
          ))}
        </ScrollView>
      </View>

      <View style={styles.container}>
        <View style={styles.row}>
          {featuredProducts.slice(0, 2).map((product) => (
            <GridItem
              key={product.id}
              image={product.image}
              onPress={() => handleProductPress(`Featured Product ${product.id}`)}
            />
          ))}
        </View>
        <View style={styles.row}>
          {featuredProducts.slice(2, 4).map((product) => (
            <GridItem
              key={product.id}
              image={product.image}
              onPress={() => handleProductPress(`Featured Product ${product.id}`)}
            />
          ))}
        </View>
      </View>
    </View>
  );
};

export default Other;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#0b1120',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 20,
    justifyContent: 'center',
  },
  box: {
    width: 140,
    height: 140,
    backgroundColor: '#1e293b',
    borderRadius: 12,
    marginHorizontal: 10,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  contain: {
    backgroundColor: '#0b1120', 
    paddingVertical: 15,
  },
  scrollContent: {
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  circleContainer: {
    alignItems: 'center',
    marginRight: 20,
  },
  circle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#1e293b',
    marginBottom: 6,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  circleImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  brandText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
    marginTop: 4,
  },
});
