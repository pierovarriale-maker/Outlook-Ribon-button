import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

const HoleDetailScreen = ({ route }) => {
  const { hole } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Buca {hole.hole}</Text>
      <Image source={{ uri: hole.imageUrl }} style={styles.image} />
      <Text style={styles.description}>{hole.description}</Text>
      <View style={styles.detailsContainer}>
        <Text>Par: {hole.par}</Text>
        <Text>HCP: {hole.handicap}</Text>
        <Text>Distanza Giallo: {hole.distances.giallo}m</Text>
        <Text>Distanza Rosso: {hole.distances.rosso}m</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  image: {
    width: '100%',
    height: 200,
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    marginBottom: 16,
  },
  detailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
});

export default HoleDetailScreen;
