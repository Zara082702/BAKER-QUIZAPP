import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Results() {
  const { finalScore } = useLocalSearchParams();
  const [highScore, setHighScore] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const checkHighScore = async () => {
      try {
        // Load the stored high score
        const savedValue = await AsyncStorage.getItem('highScore') || '0';
        const currentScoreNum = parseInt(finalScore);
        const savedScoreNum = parseInt(savedValue);

        if (currentScoreNum > savedScoreNum) {
          // If current is higher, save it as the new high score
          await AsyncStorage.setItem('highScore', finalScore);
          setHighScore(currentScoreNum);
        } else {
          setHighScore(savedScoreNum);
        }
      } catch (e) {
        console.log("Error handling score storage", e);
      }
    };
    checkHighScore();
  }, [finalScore]);

  return (
    <View style={styles.container}>
      <View style={styles.modalPopUp}>
        <Text style={styles.title}>Quiz Finished!</Text>
        
        <View style={styles.scoreBox}>
          <Text style={styles.label}>Your Score</Text>
          <Text style={styles.scoreValue}>{finalScore}</Text>
        </View>

        <View style={styles.highScoreBox}>
          <Text style={styles.highScoreLabel}>🏆 Highest Score: {highScore}</Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={() => router.replace('/')}>
          <Text style={styles.buttonText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', justifyContent: 'center', alignItems: 'center', padding: 20 },
  modalPopUp: { width: '100%', backgroundColor: '#1e1e1e', borderRadius: 25, padding: 30, alignItems: 'center', elevation: 10 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginBottom: 20 },
  scoreBox: { alignItems: 'center', marginVertical: 20 },
  label: { color: '#aaa', fontSize: 16 },
  scoreValue: { color: '#4CAF50', fontSize: 60, fontWeight: 'bold' },
  highScoreBox: { marginBottom: 30 },
  highScoreLabel: { color: '#FFD700', fontSize: 18, fontWeight: '600' },
  button: { backgroundColor: '#4CAF50', paddingVertical: 15, paddingHorizontal: 40, borderRadius: 30 },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});