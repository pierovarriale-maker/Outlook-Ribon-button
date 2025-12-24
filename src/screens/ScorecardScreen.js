import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, Button, Alert } from 'react-native';
import { courseData } from '../data/courseData';
import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';

const ScorecardScreen = () => {
  const [scores, setScores] = useState({});

  const handleScoreChange = (hole, score) => {
    setScores(prevScores => ({
      ...prevScores,
      [hole]: parseInt(score, 10) || 0,
    }));
  };

  const handleSaveScorecard = async () => {
    const user = auth().currentUser;
    if (!user) {
      Alert.alert('Errore', 'Devi essere loggato per salvare uno scorecard.');
      return;
    }

    const totalScore = Object.values(scores).reduce((acc, score) => acc + score, 0);

    if (Object.keys(scores).length !== courseData.holes.length) {
      Alert.alert('Errore', 'Per favore, inserisci un punteggio per ogni buca.');
      return;
    }

    try {
      await firestore()
        .collection('users')
        .doc(user.uid)
        .collection('scorecards')
        .add({
          scores,
          totalScore,
          date: firestore.FieldValue.serverTimestamp(),
        });
      Alert.alert('Successo', 'Scorecard salvato con successo!');
      setScores({}); // Reset scores
    } catch (error) {
      Alert.alert('Errore', 'Impossibile salvare lo scorecard.');
      console.error(error);
    }
  };

  const renderHole = ({ item }) => (
    <View style={styles.holeContainer}>
      <Text style={styles.holeText}>Buca {item.hole} (Par {item.par})</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        onChangeText={text => handleScoreChange(item.hole, text)}
        value={scores[item.hole] ? scores[item.hole].toString() : ''}
        placeholder="Punti"
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Segnapunti</Text>
      <FlatList
        data={courseData.holes}
        renderItem={renderHole}
        keyExtractor={item => item.hole.toString()}
        ListFooterComponent={<Button title="Salva Partita" onPress={handleSaveScorecard} />}
      />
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
  holeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  holeText: {
    fontSize: 18,
  },
  input: {
    width: 60,
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    textAlign: 'center',
    borderRadius: 5,
  },
});

export default ScorecardScreen;
