import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { courseData } from '../data/courseData';

const CourseGuideScreen = ({ navigation }) => {
  const renderHole = ({ item }) => (
    <TouchableOpacity
      style={styles.holeContainer}
      onPress={() => navigation.navigate('HoleDetail', { hole: item })}
    >
      <Text style={styles.holeText}>Buca {item.hole}</Text>
      <Text>Par: {item.par}</Text>
      <Text>HCP: {item.handicap}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={courseData.holes}
        renderItem={renderHole}
        keyExtractor={item => item.hole.toString()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  holeContainer: {
    backgroundColor: '#f0f0f0',
    padding: 16,
    marginBottom: 8,
    borderRadius: 8,
  },
  holeText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default CourseGuideScreen;
