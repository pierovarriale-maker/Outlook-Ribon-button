import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Button, Alert } from 'react-native';
import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';

const PerformanceScreen = () => {
  const [loading, setLoading] = useState(true);
  const [scorecards, setScorecards] = useState([]);
  const [kpis, setKpis] = useState({
    averageScore: 0,
    bestScore: null,
    roundsPlayed: 0,
  });

  useEffect(() => {
    const user = auth().currentUser;
    if (!user) {
      setLoading(false);
      return;
    }

    const subscriber = firestore()
      .collection('users')
      .doc(user.uid)
      .collection('scorecards')
      .orderBy('date', 'desc')
      .onSnapshot(querySnapshot => {
        const fetchedScorecards = [];
        querySnapshot.forEach(documentSnapshot => {
          fetchedScorecards.push({
            ...documentSnapshot.data(),
            id: documentSnapshot.id,
          });
        });

        if (fetchedScorecards.length > 0) {
          const totalScores = fetchedScorecards.reduce((acc, card) => acc + card.totalScore, 0);
          const best = fetchedScorecards.reduce((min, card) => (card.totalScore < min ? card.totalScore : min), fetchedScorecards[0].totalScore);

          setKpis({
            averageScore: (totalScores / fetchedScorecards.length).toFixed(2),
            bestScore: best,
            roundsPlayed: fetchedScorecards.length,
          });
        }

        setScorecards(fetchedScorecards);
        setLoading(false);
      });

    return () => subscriber();
  }, []);

  const handleLogout = () => {
    auth()
      .signOut()
      .then(() => console.log('User signed out!'));
  };

  if (loading) {
    return <ActivityIndicator />;
  }

  const user = auth().currentUser;

  return (
    <View style={styles.container}>
      {user ? (
        <>
          <Text style={styles.title}>Le tue Performance</Text>
          <View style={styles.kpiContainer}>
            <Text style={styles.kpiText}>Partite Giocate: {kpis.roundsPlayed}</Text>
            <Text style={styles.kpiText}>Miglior Punteggio: {kpis.bestScore || 'N/A'}</Text>
            <Text style={styles.kpiText}>Punteggio Medio: {kpis.averageScore}</Text>
          </View>
          <Text style={styles.historyTitle}>Storico Partite</Text>
          <FlatList
            data={scorecards}
            renderItem={({ item }) => (
              <View style={styles.scorecardContainer}>
                <Text>Data: {new Date(item.date?.toDate()).toLocaleDateString()}</Text>
                <Text style={styles.scoreText}>Punteggio Totale: {item.totalScore}</Text>
              </View>
            )}
            keyExtractor={item => item.id}
            ListEmptyComponent={<Text>Non hai ancora salvato nessuna partita.</Text>}
            ListFooterComponent={<Button title="Logout" onPress={handleLogout} color="#c00" />}
          />
        </>
      ) : (
        <Text>Effettua il login per vedere le tue performance.</Text>
      )}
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
      kpiContainer: {
        backgroundColor: '#e0e0e0',
        padding: 16,
        borderRadius: 8,
        marginBottom: 24,
      },
      kpiText: {
        fontSize: 18,
        marginBottom: 8,
      },
      historyTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 12,
      },
      scorecardContainer: {
        backgroundColor: '#f0f0f0',
        padding: 16,
        marginBottom: 8,
        borderRadius: 8,
      },
      scoreText: {
        fontSize: 16,
        fontWeight: 'bold',
      },
});

export default PerformanceScreen;
